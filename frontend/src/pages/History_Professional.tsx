import React, { useState, useEffect } from 'react';
import { Brain, Search, Calendar, FileText, Globe, Eye, Download, Trash2, X, ExternalLink, Share2, AlertCircle, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/professional-dark-theme.css';

interface ResearchHistory {
  _id: string;
  id?: string; // For backwards compatibility
  title: string;
  query: string;
  date: string;
  status: 'completed' | 'failed' | 'in_progress';
  sourcesCount: number;
  wordCount: number;
  report: string;
  sources: Array<{
    title: string;
    url: string;
    domain: string;
  }>;
}

const History: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'completed' | 'failed' | 'in_progress'>('all');
  const [selectedResearch, setSelectedResearch] = useState<ResearchHistory | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [researchHistory, setResearchHistory] = useState<ResearchHistory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [totalItems, setTotalItems] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const navigate = useNavigate();

  // Check authentication status on mount and fetch data
  useEffect(() => {
    const authStatus = localStorage.getItem('isAuthenticated') === 'true';
    
    if (!authStatus) {
      navigate('/login');
    } else {
      fetchResearchHistory();
    }
  }, [navigate]);

  // Fetch research history from API when filters or page change
  useEffect(() => {
    if (localStorage.getItem('isAuthenticated') === 'true') {
      fetchResearchHistory();
    }
  }, [currentPage, filterStatus, searchTerm]);

  const fetchResearchHistory = async () => {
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
        throw new Error(data.message || 'Failed to fetch research history');
      }

      // Transform API data to match frontend interface
      const transformedData = data.data.map((item: any) => ({
        ...item,
        id: item._id, // Map _id to id for compatibility
        title: item.query,
        date: item.timestamp,
        sourcesCount: item.sources?.length || 0,
        wordCount: item.wordCount || (item.report ? item.report.split(' ').length : 0),
        sources: item.sources?.map((s: any) => ({
          title: s.title || s.url,
          url: s.url,
          domain: s.domain || new URL(s.url).hostname
        })) || []
      }));

      setResearchHistory(transformedData);
      setTotalPages(data.pagination.pages);
      setTotalItems(data.pagination.total);
      setIsLoading(false);

    } catch (error: any) {
      console.error('Fetch research history error:', error);
      setError(error.message || 'Failed to load research history');
      setIsLoading(false);
    }
  };

  const filteredResearch = researchHistory.filter(research => {
    const matchesSearch = research.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         research.query.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || research.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-400';
      case 'failed': return 'text-red-400';
      case 'in_progress': return 'text-yellow-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500/20 border-green-500/30';
      case 'failed': return 'bg-red-500/20 border-red-500/30';
      case 'in_progress': return 'bg-yellow-500/20 border-yellow-500/30';
      default: return 'bg-gray-500/20 border-gray-500/30';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this research entry? This action cannot be undone.')) {
      return;
    }

    try {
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
        throw new Error(data.message || 'Failed to delete research entry');
      }

      // Remove from local state
      setResearchHistory(prev => prev.filter(research => research._id !== id));
      setTotalItems(prev => prev - 1);

      if (selectedResearch?._id === id) {
        setSelectedResearch(null);
        setShowDetails(false);
      }

    } catch (error: any) {
      console.error('Delete research error:', error);
      setError(error.message || 'Failed to delete research entry');
    }
  };

  const handleViewReport = (research: ResearchHistory) => {
    setSelectedResearch(research);
    setShowDetails(true);
  };

  const handleDownloadReport = (research: ResearchHistory) => {
    const blob = new Blob([research.report], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${research.title.replace(/\s+/g, '_')}_report.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleShareReport = async (research: ResearchHistory) => {
    // Include the full report content in the share
    const fullReport = research.report;

    const shareData = {
      title: `Research Report: ${research.title}`,
      text: `Check out this research report on "${research.query}"\n\n📊 Full Report:\n${fullReport}\n\nGenerated by AI Research Agent`,
      url: window.location.origin + '/history'
    };

    try {
      // Check if the content is too long for some sharing platforms
      const totalLength = shareData.title.length + shareData.text.length + shareData.url.length;

      if (totalLength > 10000) { // Very long content
        alert('Report is very long. Sharing full content via clipboard instead.');
        const shareText = `${shareData.title}\n\n${shareData.text}`;
        await navigator.clipboard.writeText(shareText);
        alert('Full report copied to clipboard! Share it via email, messaging apps, or documents.');
        return;
      }

      // Try native Web Share API first
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback to clipboard with full content
        const shareText = `${shareData.title}\n\n${shareData.text}`;
        await navigator.clipboard.writeText(shareText);
        alert('Full report copied to clipboard!');
      }
    } catch (error) {
      console.error('Error sharing:', error);
      // Final fallback - copy to clipboard with full content
      try {
        const shareText = `${shareData.title}\n\n📊 Full Report:\n${fullReport}\n\nGenerated by AI Research Agent`;
        await navigator.clipboard.writeText(shareText);
        alert('Full report copied to clipboard!');
      } catch (clipboardError) {
        alert('Unable to share. The report is too long for some platforms. Please download the report instead.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <main className="p-6">
        <div className="mb-6">
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Brain className="w-8 h-8 text-cyan-400" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-900"></div>
                </div>
                <h1 className="text-2xl font-bold text-white">Research History</h1>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search research..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2 bg-gray-700 border border-gray-600 rounded-md placeholder-gray-400 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
                  />
                </div>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as any)}
                  className="block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
                >
                  <option value="all">All Status</option>
                  <option value="completed">Completed</option>
                  <option value="failed">Failed</option>
                  <option value="in_progress">In Progress</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-6 p-4 bg-red-900/50 border border-red-800 rounded-xl">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
              <p className="text-red-300">{error}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            {isLoading ? (
              <div className="bg-gray-800 p-12 rounded-xl border border-gray-700 shadow-xl text-center">
                <Loader2 className="w-16 h-16 text-cyan-400 animate-spin mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Loading Research History</h3>
                <p className="text-gray-400">Fetching your research data...</p>
              </div>
            ) : researchHistory.length === 0 ? (
              <div className="bg-gray-800 p-12 rounded-xl border border-gray-700 shadow-xl text-center">
                <FileText className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No Research History</h3>
                <p className="text-gray-400 mb-4">
                  {researchHistory.length === 0
                    ? "You haven't completed any research yet. Start your first research to see it here!"
                    : "No research matches your current filters."
                  }
                </p>
                {researchHistory.length === 0 && (
                  <Link to="/dashboard" className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 transform hover:scale-105">
                    <Brain className="w-4 h-4 mr-2" />
                    Start Research
                  </Link>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {/* Results Summary */}
                <div className="text-sm text-gray-400 mb-4">
                  Showing {researchHistory.length} of {totalItems} researches
                </div>
                
                {researchHistory.map((research) => (
                  <div key={research._id} className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-white mb-2">{research.title}</h3>
                        <p className="text-gray-300 text-sm mb-2">Query: {research.query}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-400">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {formatDate(research.date)}
                          </div>
                          <div className="flex items-center gap-1">
                            <FileText className="w-4 h-4" />
                            {research.wordCount} words
                          </div>
                          <div className="flex items-center gap-1">
                            <Globe className="w-4 h-4" />
                            {research.sourcesCount} sources
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(research.status)} ${getStatusBg(research.status)}`}>
                          {research.status.replace('_', ' ').toUpperCase()}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewReport(research)}
                        className="inline-flex items-center px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </button>
                      {research.status === 'completed' && (
                        <>
                          <button
                            onClick={() => handleDownloadReport(research)}
                            className="inline-flex items-center px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </button>
                          <button
                            onClick={() => handleDelete(research._id)}
                            className="inline-flex items-center px-4 py-2 bg-gray-700 hover:bg-red-600 text-white rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4 mr-1" />
                            Delete
                          </button>
                          <button
                            onClick={() => handleShareReport(research)}
                            className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                          >
                            <Share2 className="w-4 h-4 mr-1" />
                            Share
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-xl sticky top-6">
              <h3 className="text-xl font-semibold text-white mb-6">Statistics</h3>
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-400">
                    {totalItems}
                  </div>
                  <p className="text-gray-300">Total Researches</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-400">
                    {researchHistory.filter(r => r.status === 'completed').length}
                  </div>
                  <p className="text-gray-300">Completed</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-400">
                    {researchHistory.filter(r => r.status === 'in_progress').length}
                  </div>
                  <p className="text-gray-300">In Progress</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-400">
                    {researchHistory.filter(r => r.status === 'failed').length}
                  </div>
                  <p className="text-gray-300">Failed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {showDetails && selectedResearch && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-gray-800 max-w-4xl w-full max-h-[80vh] overflow-y-auto rounded-xl border border-gray-700 shadow-xl">
            <div className="flex items-center justify-between mb-6 p-6">
              <h2 className="text-2xl font-bold text-white">
                {selectedResearch.title}
              </h2>
              <button
                onClick={() => setShowDetails(false)}
                className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="px-6 mb-6">
              <div className="flex items-center gap-4 text-sm text-gray-300 mb-4">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {formatDate(selectedResearch.date)}
                </span>
                <span className="flex items-center gap-1">
                  <FileText className="w-4 h-4" />
                  {selectedResearch.wordCount} words
                </span>
                <span className="flex items-center gap-1">
                  <Globe className="w-4 h-4" />
                  {selectedResearch.sourcesCount} sources
                </span>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(selectedResearch.status)} ${getStatusBg(selectedResearch.status)}`}>
                {selectedResearch.status.replace('_', ' ').toUpperCase()}
              </span>
            </div>

            <div className="px-6 mb-6">
              <h3 className="text-lg font-semibold text-white mb-3">Sources</h3>
              <div className="space-y-2">
                {selectedResearch.sources.map((source, index) => (
                  <div key={index} className="bg-gray-700 p-3 rounded-lg border border-gray-600">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-white font-medium">{source.title}</h4>
                        <p className="text-gray-400 text-sm">{source.domain}</p>
                      </div>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan-400 hover:text-cyan-300"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="px-6 mb-6">
              <h3 className="text-lg font-semibold text-white mb-3">Report</h3>
              <div className="bg-gray-700 p-6 rounded-lg border border-gray-600">
                <pre className="text-gray-200 whitespace-pre-wrap font-mono text-sm">
                  {selectedResearch.report}
                </pre>
              </div>
            </div>

            <div className="flex justify-end gap-3 p-6">
              <button
                onClick={() => setShowDetails(false)}
                className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => handleDownloadReport(selectedResearch)}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all duration-300"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default History;
