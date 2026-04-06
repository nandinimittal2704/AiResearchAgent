import React, { useState, useEffect } from 'react';
import { 
  Search, FileText, 
  Brain, Activity, Zap
} from 'lucide-react';
import { SourcesList } from '../components/SourcesList';
import ReportDisplay from '../components/ReportDisplay';
import { useResearch } from '../contexts/ResearchContext';
import AIChatAssistant from '../components/AIChatAssistant';
import '../styles/modern-theme.css';

const Dashboard: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [maxResults, setMaxResults] = useState(10);
  const [reportLength, setReportLength] = useState<'short' | 'medium' | 'long'>('medium');
  const [currentSearchId, setCurrentSearchId] = useState<string | null>(null);
  
  const { 
    isLoading, sources, report, 
    isVerified, startResearch, clearResearch, updateReport
  } = useResearch();

  // Update search history when report is completed
  useEffect(() => {
    const updateCompletedSearch = async () => {
      if (report && sources && Array.isArray(sources) && sources.length > 0 && currentSearchId) {
        console.log('🔄 Dashboard - updating search history status to completed via API');

        try {
          const token = localStorage.getItem('authToken');
          const formattedSources = sources.map((s: any) => {
            if (typeof s === 'string') {
              return {
                title: s,
                url: s,
                domain: new URL(s).hostname
              };
            }
            return {
              title: s.title || s.url,
              url: s.url,
              domain: s.domain || new URL(s.url).hostname
            };
          });

          const response = await fetch('http://localhost:5000/api/search-history/' + currentSearchId, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
              status: 'completed',
              report: report,
              sources: formattedSources,
              wordCount: report.split(' ').length
            })
          });

          if (!response.ok) {
            console.error('❌ Failed to update search history');
          } else {
            console.log('✅ Search history updated successfully');
            setCurrentSearchId(null); // Clear current search ID
          }
        } catch (error) {
          console.error('❌ Error updating search history:', error);
        }
      }
    };

    updateCompletedSearch();
  }, [report, sources, isVerified, currentSearchId]);

  // Clear saved report data when starting a new search
  const handleSearch = async (e?: React.FormEvent, manualQuery?: string) => {
    e?.preventDefault();
    const query = manualQuery || searchQuery;
    if (query.trim()) {
      // Clear research state when starting new search
      clearResearch();
      
      try {
        // First, save the search to MongoDB
        const token = localStorage.getItem('authToken');
        const createResponse = await fetch('http://localhost:5000/api/search-history', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            query: query.trim(),
            status: 'in_progress',
            reportLength: reportLength
          })
        });

        if (createResponse.ok) {
          const createData = await createResponse.json();
          setCurrentSearchId(createData.data._id); // Store the search ID for later updates
          console.log('✅ Search history entry created:', createData.data._id);
        } else {
          console.error('❌ Failed to create search history entry');
        }
      } catch (error) {
        console.error('❌ Error creating search history entry:', error);
      }

      // Start the research
      startResearch({ 
        query: query.trim(), 
        max_results: maxResults,
        report_length: reportLength
      });
      
      setSearchQuery('');
    }
  };

  const trendingTopics = [
    { title: "AI in 2026", desc: "Neural network breakthroughs", icon: <Brain className="text-amber-400 w-5 h-5"/>, color: "from-amber-500/20" },
    { title: "Quantum Computing", desc: "Post-quantum cryptography", icon: <Zap className="text-purple-400 w-5 h-5"/>, color: "from-purple-500/20" },
    { title: "Renewable Tech", desc: "Next-gen solar efficiency", icon: <Activity className="text-sky-400 w-5 h-5"/>, color: "from-sky-500/20" }
  ];

  const hasReport = report && report.length > 0;

  return (
    <div className="min-h-screen text-gray-100 selection:bg-indigo-500/30 font-['Inter'] bg-[#050505] flex flex-col mt-1 px-4">
      {/* Background Aesthetic */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-[20%] left-[30%] w-[50%] h-[50%] rounded-full bg-cyan-500/5 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[30%] h-[30%] rounded-full bg-blue-500/5 blur-[100px]" />
      </div>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-1 relative z-10 flex flex-col mb-8 overflow-visible">
        <div className="bg-gray-900/30 backdrop-blur-xl border border-gray-700/60 rounded-3xl p-8 shadow-2xl h-auto overflow-visible">
        {!hasReport && !isLoading ? (
          /* --- CENTERED HERO SEARCH (Empty State) --- */
          <div className="flex-1 flex flex-col items-center justify-center px-6 animate-in fade-in zoom-in-95 duration-700">
            <div className="w-full max-w-4xl text-center">
              <h1 className="text-5xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                What will you discover today?
              </h1>
              <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
                Autonomous agents researching the web in real-time. Get comprehensive, accurate reports instantly.
              </p>

              {/* Search Bar */}
              <form onSubmit={handleSearch} className="relative group mb-12 max-w-5xl mx-auto">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur opacity-0 group-focus-within:opacity-100 transition duration-500" />
                <div className="relative bg-slate-800/60 border border-slate-600/60 rounded-2xl overflow-hidden shadow-2xl focus-within:border-cyan-500/60 transition-all backdrop-blur-sm">
                  {/* Search Icon */}
                  <div className="absolute left-6 top-1/2 transform -translate-y-1/2 z-10">
                    <Search className="w-6 h-6 text-slate-400 group-focus-within:text-cyan-400 transition-colors duration-300" />
                  </div>
                  
                  {/* Input Field */}
                  <input 
                    type="text"
                    placeholder="Ask anything..."
                    className="w-full bg-transparent py-5 pl-16 pr-80 text-lg focus:outline-none placeholder:text-slate-400 text-white font-medium"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  
                  {/* Controls Container */}
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
                    {/* Report Length Selector */}
                    <div className="hidden md:flex items-center gap-1">
                      <label className="text-xs font-medium text-slate-300 whitespace-nowrap">Length:</label>
                      <select 
                        value={reportLength}
                        onChange={(e) => {
                          setReportLength(e.target.value as 'short' | 'medium' | 'long');
                        }}
                        className="bg-slate-700/80 border border-slate-600/60 rounded-md px-2 py-1.5 text-white text-xs focus:outline-none focus:ring-2 focus:ring-cyan-500/50 hover:bg-slate-600/80 transition-colors min-w-0"
                      >
                        <option value="short">Short</option>
                        <option value="medium">Medium</option>
                        <option value="long">Long</option>
                      </select>
                    </div>
                    
                    {/* Sources Selector */}
                    <div className="hidden lg:flex items-center gap-1">
                      <label className="text-xs font-medium text-slate-300 whitespace-nowrap">Sources:</label>
                      <select 
                        value={maxResults}
                        onChange={(e) => {
                          const newMaxResults = parseInt(e.target.value);
                          setMaxResults(newMaxResults);
                        }}
                        className="bg-slate-700/80 border border-slate-600/60 rounded-md px-2 py-1.5 text-white text-xs focus:outline-none focus:ring-2 focus:ring-cyan-500/50 hover:bg-slate-600/80 transition-colors min-w-0"
                      >
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={15}>15</option>
                        <option value={20}>20</option>
                      </select>
                    </div>
                    
                    {/* Research Button */}
                    <button 
                      type="submit"
                      className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white px-4 py-1.5 rounded-lg font-bold text-sm transition-all active:scale-95 shadow-lg hover:shadow-cyan-500/25 transform hover:scale-105 whitespace-nowrap"
                    >
                      Research
                    </button>
                  </div>
                </div>
                
                {/* Mobile Controls */}
                <div className="flex md:hidden justify-center gap-4 mt-4">
                  <div className="flex items-center gap-2">
                    <label className="text-sm font-medium text-slate-300">Length:</label>
                    <select 
                      value={reportLength}
                      onChange={(e) => {
                        setReportLength(e.target.value as 'short' | 'medium' | 'long');
                      }}
                      className="bg-slate-700/80 border border-slate-600/60 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                    >
                      <option value="short">Short</option>
                      <option value="medium">Medium</option>
                      <option value="long">Long</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="text-sm font-medium text-slate-300">Sources:</label>
                    <select 
                      value={maxResults}
                      onChange={(e) => {
                        const newMaxResults = parseInt(e.target.value);
                        setMaxResults(newMaxResults);
                      }}
                      className="bg-slate-700/80 border border-slate-600/60 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                    >
                      <option value={5}>5</option>
                      <option value={10}>10</option>
                      <option value={15}>15</option>
                      <option value={20}>20</option>
                    </select>
                  </div>
                </div>
                
                {/* Mobile Button */}
                <div className="flex md:hidden justify-center mt-4">
                  <button 
                    type="submit"
                    className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white px-8 py-3 rounded-xl font-bold transition-all active:scale-95 shadow-lg w-full max-w-xs"
                  >
                    Research
                  </button>
                </div>
              </form>

              {/* Trending Topics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
                {trendingTopics.map((topic, i) => (
                  <button 
                    key={i} 
                    onClick={() => handleSearch(undefined, topic.title)}
                    className="group bg-slate-800/50 border border-slate-600/50 rounded-2xl p-6 text-left hover:bg-slate-700/50 hover:border-cyan-500/30 transition-all backdrop-blur-sm"
                  >
                    <div className="mb-4 text-cyan-400 group-hover:text-cyan-300 transition-colors">
                      {topic.icon}
                    </div>
                    <h3 className="font-bold text-white group-hover:text-cyan-200 transition-colors text-lg mb-2">
                      {topic.title}
                    </h3>
                    <p className="text-slate-400 group-hover:text-slate-300 transition-colors text-sm">
                      {topic.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : isLoading && !hasReport ? (
          /* --- AGENT THINKING STATE --- */
          <div className="flex-1 flex items-center justify-center px-6">
            <div className="w-full max-w-3xl">
              <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-600/50 rounded-2xl p-8 text-center shadow-xl">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4 animate-pulse">
                    <Brain className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">Agent Thinking</h2>
                  <p className="text-slate-400 mb-6">Researching and analyzing sources to generate your report...</p>
                  
                  {/* Progress indicator */}
                  <div className="flex items-center justify-center gap-2 mb-6">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
                  </div>
                </div>
                
                {/* Sources integrated within the thinking card */}
                {sources && sources.length > 0 && (
                  <div className="text-left border-t border-slate-600/50 pt-6">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-blue-400" />
                      Sources Found ({sources.length})
                    </h3>
                    <div className="max-h-48 overflow-y-auto">
                      <SourcesList sources={sources} thinkingMode={true} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* --- REPORT STATE --- */
          <div className="flex-1 transition-all duration-500 flex flex-col px-6">
            {/* Report Toolbar / Header */}
            <div className="flex items-center justify-between mb-6">
              <button 
                onClick={() => clearResearch()}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 hover:bg-slate-700/50 border border-slate-600/50 rounded-xl text-slate-300 hover:text-white transition-all active:scale-95 group"
              >
                <Search className="w-4 h-4 group-hover:text-cyan-400 transition-colors" />
                <span className="text-sm font-semibold">New Research</span>
              </button>
              
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
                  <Activity className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Live Report</span>
                </div>
              </div>
            </div>

            {/* Main Report Content */}
            <div className="w-full">
              <ReportDisplay 
                report={report} 
                isVerified={isVerified} 
                isLoading={isLoading && !hasReport} 
                onUpdate={(newReport) => updateReport(newReport)}
              />
            </div>
            
            {/* AI Assistant Chatbot */}
            <AIChatAssistant />
            
            {/* Sources Section Below Report */}
            {sources && sources.length > 0 && (
              <div className="mt-8 mb-8">
                <div className="bg-slate-800/30 backdrop-blur-xl border border-slate-600/50 rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2.5 rounded-xl shadow-lg">
                      <FileText className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white">Research Sources ({sources.length})</h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    <SourcesList sources={sources} />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        </div>
      </main>
    </div>
  );
};

export default Dashboard;
