import React, { useState, useEffect } from 'react';
import { Clock, FileText, Search, Trash2, ExternalLink, Check, X, Loader2, Download, Share2, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import '../styles/modern-theme.css';

interface SearchHistoryItem {
  _id: string;
  id?: string; // For backwards compatibility
  query: string;
  timestamp: string;
  status: 'completed' | 'failed' | 'in_progress';
  sources: Array<{
    title: string;
    url: string;
    domain?: string;
  }>;
  report?: string;
  wordCount?: number;
  reportLength?: string;
}

const History: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'completed' | 'failed' | 'in_progress'>('all');
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<SearchHistoryItem | null>(null);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  // Fetch search history from API on component mount and when filters change
  useEffect(() => {
    fetchSearchHistory();
  }, [currentPage, filterStatus, searchTerm]);

  const fetchSearchHistory = async () => {
    try {
      setIsLoading(true);
      setError('');

      const token = localStorage.getItem('authToken');
      if (!token) {
        setError('Authentication required. Please log in again.');
        setIsLoading(false);
        return;
      }

      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '20',
        ...(filterStatus !== 'all' && { status: filterStatus }),
        ...(searchTerm && { search: searchTerm })
      });

      const response = await fetch(`http://localhost:5000/api/search-history?${params}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch search history');
      }

      // Transform API data to match frontend interface
      const transformedHistory = data.data.map((item: any) => ({
        ...item,
        id: item._id // Map _id to id for compatibility
      }));

      setSearchHistory(transformedHistory);
      setTotalPages(data.pagination.pages);
      setTotalItems(data.pagination.total);
      setIsLoading(false);

    } catch (error: any) {
      console.error('Fetch search history error:', error);
      setError(error.message || 'Failed to load search history');
      setIsLoading(false);
    }
  };

  // Legacy localStorage handling for backwards compatibility (will be removed)
  // Update localStorage when searchHistory changes
  useEffect(() => {
    if (searchHistory.length > 0) {
      localStorage.setItem('searchHistory', JSON.stringify(searchHistory));
    }
  }, [searchHistory]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-400';
      case 'failed': return 'text-red-400';
      case 'in_progress': return 'text-yellow-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <Check className="w-3.5 h-3.5" />;
      case 'failed': return <X className="w-3.5 h-3.5" />;
      case 'in_progress': return <Loader2 className="w-3.5 h-3.5 animate-spin" />;
      default: return null;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (!confirm('Are you sure you want to delete this search history entry?')) {
      return;
    }

    try {
      setIsDeleting(id);
      setError('');

      const token = localStorage.getItem('authToken');
      if (!token) {
        setError('Authentication required. Please log in again.');
        return;
      }

      const response = await fetch(`http://localhost:5000/api/search-history/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete search history entry');
      }

      // Remove from local state
      setSearchHistory(prev => prev.filter(item => item._id !== id));
      setTotalItems(prev => prev - 1);
      
      if (selectedItem?._id === id) {
        setSelectedItem(null);
      }

      setIsDeleting(null);

    } catch (error: any) {
      console.error('Delete search history error:', error);
      setError(error.message || 'Failed to delete search history entry');
      setIsDeleting(null);
    }
  };

  const handleItemClick = (item: SearchHistoryItem) => {
    setSelectedItem(selectedItem?._id === item._id ? null : item);
  };

  const handleViewReport = (item: SearchHistoryItem, e: React.MouseEvent) => {
    e.stopPropagation();
    if (item.status === 'completed' && item.report) {
      navigate('/dashboard', { state: { searchQuery: item.query } });
    }
  };

  const handleDownloadReport = (item: SearchHistoryItem) => {
    if (!item.report) return;
    
    const blob = new Blob([item.report], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${item.query.replace(/\s+/g, '_')}_report.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleShareReport = async (item: SearchHistoryItem, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!item.report) return;

    const shareData = {
      title: `Research Report: ${item.query}`,
      text: `Check out this research report on "${item.query}"\n\nGenerated by AI Research Agent`,
      url: window.location.origin + '/dashboard'
    };

    try {
      // Try native Web Share API first
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback to clipboard
        const shareText = `${shareData.title}\n\n${shareData.text}\n\n${shareData.url}`;
        await navigator.clipboard.writeText(shareText);
        alert('Report link copied to clipboard!');
      }
    } catch (error) {
      console.error('Error sharing:', error);
      // Final fallback - copy to clipboard
      try {
        const shareText = `${shareData.title}\n\n${shareData.text}\n\n${shareData.url}`;
        await navigator.clipboard.writeText(shareText);
        alert('Report link copied to clipboard!');
      } catch (clipboardError) {
        alert('Unable to share. Please copy the URL manually.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold mb-6 text-white">My Search History</h1>
        
        {/* Error Display */}
        {error && (
          <div className="mb-6 p-4 bg-red-900/50 border border-red-800 rounded-xl">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
              <p className="text-red-300">{error}</p>
            </div>
          </div>
        )}
        
        {/* Search and Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search your history..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm md:text-base"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-400 hidden md:inline">Status:</span>
            <select
              className="bg-gray-800/50 border border-gray-700 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
            >
              <option value="all">All Searches</option>
              <option value="completed">Completed</option>
              <option value="in_progress">In Progress</option>
              <option value="failed">Failed</option>
            </select>
          </div>
        </div>
        
        {/* History List */}
        <div className="space-y-3">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
              <span className="ml-3 text-gray-400">Loading search history...</span>
            </div>
          ) : searchHistory.length === 0 ? (
            <div className="bg-gray-800/30 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-8 text-center">
              <FileText className="w-10 h-10 mx-auto text-gray-500 mb-3" />
              <h3 className="text-lg font-medium text-gray-200">No search history found</h3>
              <p className="text-gray-500 text-sm mt-1">
                {searchTerm || filterStatus !== 'all' 
                  ? 'Try adjusting your search or filters' 
                  : 'Your search history will appear here'
                }
              </p>
            </div>
          ) : (
            <>
              {/* Results Summary */}
              <div className="text-sm text-gray-400 mb-4">
                Showing {searchHistory.length} of {totalItems} searches
              </div>
              
              {searchHistory.map((item) => (
                <div
                  key={item._id}
                  className={`group bg-gray-800/30 backdrop-blur-xl border rounded-2xl p-4 transition-all cursor-pointer hover:border-indigo-500/50 ${
                    selectedItem?._id === item._id ? 'border-indigo-500/50 bg-gray-800/50' : 'border-gray-700/50'
                  }`}
                  onClick={() => handleItemClick(item)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`${getStatusColor(item.status)} flex-shrink-0`}>
                          {getStatusIcon(item.status)}
                        </span>
                        <h3 className="font-medium text-white truncate">{item.query}</h3>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-400 mt-1.5">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {formatDate(item.timestamp)}
                        </span>
                        <span className="flex items-center gap-1">
                          <FileText className="w-3 h-3" />
                          {item.sources?.length || 0} {item.sources?.length === 1 ? 'source' : 'sources'}
                        </span>
                        <span className={`${getStatusColor(item.status)} inline-flex items-center gap-1`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${getStatusColor(item.status).replace('text-', 'bg-')}`}></span>
                          {item.status.replace('_', ' ')}
                        </span>
                      </div>
                      
                      {selectedItem?._id === item._id && (
                        <div className="mt-3 pt-3 border-t border-gray-700/50">
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              onClick={(e) => handleViewReport(item, e)}
                              disabled={item.status !== 'completed' || !item.report}
                              className={`flex-1 min-w-0 py-2 px-3 rounded-lg text-sm font-medium flex items-center justify-center gap-1.5 transition-colors ${
                                item.status === 'completed' && item.report
                                  ? 'bg-indigo-600 hover:bg-indigo-500 text-white'
                                  : 'bg-gray-700/50 text-gray-500 cursor-not-allowed'
                              }`}
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline">View</span>
                            </button>
                            
                            <button
                              onClick={(e) => handleShareReport(item, e)}
                              disabled={item.status !== 'completed' || !item.report}
                              className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-1.5 transition-colors ${
                                item.status === 'completed' && item.report
                                  ? 'bg-green-600 hover:bg-green-500 text-white'
                                  : 'bg-gray-700/50 text-gray-500 cursor-not-allowed'
                              }`}
                              title="Share report"
                            >
                              <Share2 className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline">Share</span>
                            </button>
                            
                            <button
                              onClick={() => handleDownloadReport(item)}
                              disabled={item.status !== 'completed' || !item.report}
                              className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-1.5 transition-colors ${
                                item.status === 'completed' && item.report
                                  ? 'bg-blue-600 hover:bg-blue-500 text-white'
                                  : 'bg-gray-700/50 text-gray-500 cursor-not-allowed'
                              }`}
                              title="Download report"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline">Download</span>
                            </button>
                            
                            <button
                              onClick={(e) => handleDelete(item._id, e)}
                              disabled={isDeleting === item._id}
                              className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors disabled:opacity-50"
                              title="Delete search"
                            >
                              {isDeleting === item._id ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                              ) : (
                                <Trash2 className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                          
                          {item.sources && item.sources.length > 0 && (
                            <div className="mt-4">
                              <h4 className="text-sm font-medium text-gray-300 mb-2">Sources:</h4>
                              <div className="space-y-2">
                                {item.sources.map((source, idx) => (
                                  <div key={idx} className="flex items-center justify-between bg-gray-800/50 p-2 rounded-lg">
                                    <div className="truncate">
                                      <p className="text-sm text-white truncate">{source.title}</p>
                                      <p className="text-xs text-gray-400">{source.domain || new URL(source.url).hostname}</p>
                                    </div>
                                    <a
                                      href={source.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-blue-400 hover:text-blue-300 ml-2"
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      <ExternalLink className="w-3.5 h-3.5" />
                                    </a>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          {item.status === 'completed' && item.report && (
                            <div className="mt-4">
                              <div className="flex justify-between items-center mb-2">
                                <h4 className="text-sm font-medium text-gray-300">Report</h4>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDownloadReport(item);
                                  }}
                                  className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1"
                                >
                                  <Download className="w-3.5 h-3.5" />
                                  Download
                                </button>
                              </div>
                              <div className="bg-gray-800/50 p-3 rounded-lg max-h-40 overflow-y-auto">
                                <pre className="text-xs text-gray-300 whitespace-pre-wrap font-mono">
                                  {item.report.length > 200 ? `${item.report.substring(0, 200)}...` : item.report}
                                </pre>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    
                    {selectedItem?._id !== item._id && (
                      <div className="flex items-center gap-2">
                        {item.status === 'completed' && item.report && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleShareReport(item, e);
                            }}
                            className="opacity-0 group-hover:opacity-100 p-1.5 text-gray-400 hover:text-green-400 hover:bg-green-500/10 rounded-lg transition-all"
                            title="Share report"
                          >
                            <Share2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(item._id, e);
                          }}
                          className="opacity-0 group-hover:opacity-100 p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                          title="Delete search"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              
              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-8 flex items-center justify-between">
                  <div className="text-sm text-gray-400">
                    Page {currentPage} of {totalPages}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      disabled={currentPage === 1}
                      className="px-3 py-1 text-sm bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:text-gray-500 rounded transition-colors"
                    >
                      Previous
                    </button>
                    
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      const pageNum = Math.max(1, Math.min(totalPages, currentPage - 2 + i));
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`px-3 py-1 text-sm rounded transition-colors ${
                            currentPage === pageNum
                              ? 'bg-indigo-600 text-white'
                              : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                    
                    <button
                      onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                      disabled={currentPage === totalPages}
                      className="px-3 py-1 text-sm bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:text-gray-500 rounded transition-colors"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default History;