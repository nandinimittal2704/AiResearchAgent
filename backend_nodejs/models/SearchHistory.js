const mongoose = require('mongoose');

const searchHistorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required']
  },
  query: {
    type: String,
    required: [true, 'Search query is required'],
    trim: true,
    maxlength: [500, 'Query cannot exceed 500 characters']
  },
  timestamp: {
    type: Date,
    default: Date.now,
    required: true
  },
  status: {
    type: String,
    enum: ['completed', 'failed', 'in_progress'],
    default: 'in_progress',
    required: true
  },
  reportLength: {
    type: String,
    enum: ['short', 'medium', 'long'],
    default: 'medium'
  },
  wordCount: {
    type: Number,
    default: 0,
    min: [0, 'Word count cannot be negative']
  },
  report: {
    type: String,
    default: '',
    maxlength: [50000, 'Report cannot exceed 50,000 characters']
  },
  sources: [{
    title: {
      type: String,
      trim: true,
      maxlength: [200, 'Source title cannot exceed 200 characters']
    },
    url: {
      type: String,
      trim: true,
      validate: {
        validator: function(v) {
          return /^https?:\/\/.+/.test(v);
        },
        message: 'URL must be a valid HTTP/HTTPS URL'
      }
    },
    domain: {
      type: String,
      trim: true,
      lowercase: true
    }
  }],
  metadata: {
    processingTime: {
      type: Number,
      min: [0, 'Processing time cannot be negative']
    },
    apiCalls: {
      type: Number,
      default: 0,
      min: [0, 'API calls cannot be negative']
    },
    sourcesAnalyzed: {
      type: Number,
      default: 0,
      min: [0, 'Sources analyzed cannot be negative']
    },
    errorMessage: {
      type: String,
      maxlength: [500, 'Error message cannot exceed 500 characters']
    }
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true,
    maxlength: [50, 'Tag cannot exceed 50 characters']
  }]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for performance
searchHistorySchema.index({ userId: 1, timestamp: -1 }); // User's history sorted by time
searchHistorySchema.index({ userId: 1, status: 1 }); // Filter by status
searchHistorySchema.index({ userId: 1, query: 'text' }); // Text search on queries
searchHistorySchema.index({ timestamp: -1 }); // Global recent searches
searchHistorySchema.index({ status: 1, timestamp: -1 }); // Status filtering

// Virtual for formatted date
searchHistorySchema.virtual('formattedDate').get(function() {
  return this.timestamp.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
});

// Virtual for report preview
searchHistorySchema.virtual('reportPreview').get(function() {
  if (!this.report) return '';
  return this.report.length > 200 ? this.report.substring(0, 200) + '...' : this.report;
});

// Pre-save middleware to update user stats
searchHistorySchema.pre('save', async function(next) {
  if (this.isNew && this.status === 'completed') {
    try {
      const User = mongoose.model('User');
      await User.findByIdAndUpdate(this.userId, {
        $inc: {
          'stats.totalSearches': 1,
          'stats.totalReportsGenerated': 1,
          'stats.totalWordsGenerated': this.wordCount
        },
        $set: {
          'stats.lastActivity': new Date()
        }
      });
    } catch (error) {
      console.error('Error updating user stats:', error);
    }
  }
  next();
});

// Static method to get user's search statistics
searchHistorySchema.statics.getUserStats = async function(userId) {
  return this.aggregate([
    { $match: { userId: mongoose.Types.ObjectId(userId) } },
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
        totalWords: { $sum: '$wordCount' },
        avgWords: { $avg: '$wordCount' },
        latestSearch: { $max: '$timestamp' }
      }
    }
  ]);
};

module.exports = mongoose.model('SearchHistory', searchHistorySchema);
