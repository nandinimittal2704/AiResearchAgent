const express = require('express');
const mongoose = require('mongoose');
const { body, validationResult } = require('express-validator');
const SearchHistory = require('../models/SearchHistory');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/search-history
// @desc    Get user's search history
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const status = req.query.status;
    const search = req.query.search;

    // Build query
    const query = { userId: req.user.userId };

    if (status && status !== 'all') {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { query: { $regex: search, $options: 'i' } },
        { report: { $regex: search, $options: 'i' } }
      ];
    }

    // Get total count for pagination
    const total = await SearchHistory.countDocuments(query);

    // Get paginated results
    const searchHistory = await SearchHistory.find(query)
      .sort({ timestamp: -1 })
      .limit(limit)
      .skip((page - 1) * limit)
      .populate('userId', 'name email')
      .select('-__v');

    res.json({
      success: true,
      data: searchHistory,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Get search history error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching search history'
    });
  }
});

// @route   POST /api/search-history
// @desc    Create new search history entry
// @access  Private
router.post('/', auth, [
  body('query')
    .trim()
    .isLength({ min: 1, max: 500 })
    .withMessage('Query must be between 1 and 500 characters'),
  body('status')
    .optional()
    .isIn(['completed', 'failed', 'in_progress'])
    .withMessage('Status must be completed, failed, or in_progress'),
  body('reportLength')
    .optional()
    .isIn(['short', 'medium', 'long'])
    .withMessage('Report length must be short, medium, or long')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const {
      query,
      status = 'in_progress',
      reportLength = 'medium',
      wordCount = 0,
      report = '',
      sources = [],
      metadata = {}
    } = req.body;

    // Create new search history entry
    const searchEntry = new SearchHistory({
      userId: req.user.userId,
      query,
      status,
      reportLength,
      wordCount,
      report,
      sources,
      metadata
    });

    await searchEntry.save();

    // Populate user data
    await searchEntry.populate('userId', 'name email');

    res.status(201).json({
      success: true,
      message: 'Search history entry created successfully',
      data: searchEntry
    });

  } catch (error) {
    console.error('Create search history error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error creating search history entry'
    });
  }
});

// @route   PUT /api/search-history/:id
// @desc    Update search history entry
// @access  Private
router.put('/:id', auth, [
  body('status')
    .optional()
    .isIn(['completed', 'failed', 'in_progress'])
    .withMessage('Status must be completed, failed, or in_progress'),
  body('wordCount')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Word count must be a positive integer'),
  body('report')
    .optional()
    .isLength({ max: 50000 })
    .withMessage('Report cannot exceed 50,000 characters')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { id } = req.params;
    const updates = req.body;

    // Find and update the search history entry (ensure it belongs to the user)
    const searchEntry = await SearchHistory.findOneAndUpdate(
      { _id: id, userId: req.user.userId },
      updates,
      { new: true, runValidators: true }
    ).populate('userId', 'name email');

    if (!searchEntry) {
      return res.status(404).json({
        success: false,
        message: 'Search history entry not found or access denied'
      });
    }

    res.json({
      success: true,
      message: 'Search history entry updated successfully',
      data: searchEntry
    });

  } catch (error) {
    console.error('Update search history error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating search history entry'
    });
  }
});

// @route   DELETE /api/search-history/:id
// @desc    Delete search history entry
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;

    // Find and delete the search history entry (ensure it belongs to the user)
    const searchEntry = await SearchHistory.findOneAndDelete({
      _id: id,
      userId: req.user.userId
    });

    if (!searchEntry) {
      return res.status(404).json({
        success: false,
        message: 'Search history entry not found or access denied'
      });
    }

    res.json({
      success: true,
      message: 'Search history entry deleted successfully'
    });

  } catch (error) {
    console.error('Delete search history error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error deleting search history entry'
    });
  }
});

// @route   GET /api/search-history/stats
// @desc    Get user's search statistics
// @access  Private
router.get('/stats', auth, async (req, res) => {
  try {
    const userId = req.user.userId;

    // Get comprehensive stats
    const stats = await SearchHistory.aggregate([
      { $match: { userId: mongoose.Types.ObjectId(userId) } },
      {
        $group: {
          _id: null,
          totalSearches: { $sum: 1 },
          completedSearches: {
            $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
          },
          failedSearches: {
            $sum: { $cond: [{ $eq: ['$status', 'failed'] }, 1, 0] }
          },
          inProgressSearches: {
            $sum: { $cond: [{ $eq: ['$status', 'in_progress'] }, 1, 0] }
          },
          totalWords: { $sum: '$wordCount' },
          avgWordsPerReport: { $avg: '$wordCount' },
          latestSearch: { $max: '$timestamp' },
          oldestSearch: { $min: '$timestamp' }
        }
      }
    ]);

    const userStats = stats.length > 0 ? stats[0] : {
      totalSearches: 0,
      completedSearches: 0,
      failedSearches: 0,
      inProgressSearches: 0,
      totalWords: 0,
      avgWordsPerReport: 0,
      latestSearch: null,
      oldestSearch: null
    };

    res.json({
      success: true,
      stats: userStats
    });

  } catch (error) {
    console.error('Get search stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching search statistics'
    });
  }
});

module.exports = router;
