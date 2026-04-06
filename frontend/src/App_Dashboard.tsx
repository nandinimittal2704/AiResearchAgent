import React, { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { AgentLogs } from './components/AgentLogs';
import { SourcesList } from './components/SourcesList';
import { ReportDisplay } from './components/ReportDisplay';
import { useResearchStream } from './hooks/useResearchStream';
import { Brain, Wifi, WifiOff, Activity, Zap, Globe, FileText } from 'lucide-react';
import { ResearchRequest } from './types';

function App() {
  const [apiStatus, setApiStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const { isLoading, logs, sources, report, isVerified, error, startResearch, stopResearch } = useResearchStream();

  // Check API status on mount
  React.useEffect(() => {
    const checkAPI = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/health`);
        if (response.ok) {
          setApiStatus('online');
        } else {
          setApiStatus('offline');
        }
      } catch {
        setApiStatus('offline');
      }
    };

    checkAPI();
    const interval = setInterval(checkAPI, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const handleSearch = (request: ResearchRequest) => {
    startResearch(request);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-md bg-white/5">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Brain className="w-8 h-8 text-blue-400 animate-pulse" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-ping"></div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  AI Research Agent
                </h1>
                <p className="text-sm text-gray-300">Dynamic Dashboard with Real-Time Progress</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {apiStatus === 'checking' ? (
                <div className="flex items-center gap-2 text-yellow-400">
                  <Activity className="w-4 h-4 animate-spin" />
                  <span className="text-sm">Connecting...</span>
                </div>
              ) : apiStatus === 'online' ? (
                <div className="flex items-center gap-2 text-green-400">
                  <Wifi className="w-4 h-4" />
                  <span className="text-sm">API Online</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-red-400">
                  <WifiOff className="w-4 h-4" />
                  <span className="text-sm">API Offline</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - Bento Grid Layout */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Search Bar - Top Card */}
        <div className="mb-6">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 shadow-2xl">
            <SearchBar onSearch={handleSearch} isLoading={isLoading} />
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl backdrop-blur-sm">
            <div className="flex items-center gap-2 text-red-300">
              <Zap className="w-5 h-5" />
              <span className="font-medium">Error: {error}</span>
            </div>
          </div>
        )}

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column - Agent Activity */}
          <div className="lg:col-span-3">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-4 h-96 overflow-hidden">
              <div className="flex items-center gap-2 mb-4">
                <Brain className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-semibold text-white">Agent Activity</h3>
              </div>
              <AgentLogs logs={logs} />
            </div>
          </div>

          {/* Center-Right Columns - Report Display */}
          <div className="lg:col-span-9">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 min-h-[600px]">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-green-400" />
                  <h3 className="text-lg font-semibold text-white">Live Research Report</h3>
                </div>
                <div className="flex items-center gap-2">
                  {isVerified ? (
                    <div className="flex items-center gap-2 text-green-400">
                      <Globe className="w-4 h-4" />
                      <span className="text-sm font-medium">Verified</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-yellow-400">
                      <Activity className="w-4 h-4 animate-pulse" />
                      <span className="text-sm font-medium">Processing...</span>
                    </div>
                  )}
                </div>
              </div>
              <ReportDisplay 
                report={report} 
                isVerified={isVerified} 
                isLoading={isLoading} 
              />
            </div>
          </div>
        </div>

        {/* Bottom Row - Sources */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-3">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-4">
              <div className="flex items-center gap-2 mb-4">
                <Globe className="w-5 h-5 text-blue-400" />
                <h3 className="text-lg font-semibold text-white">Sources Found</h3>
                <span className="text-sm text-gray-300">({sources.length} total)</span>
              </div>
              <SourcesList sources={sources} />
            </div>
          </div>

          {/* Stats Card */}
          <div className="lg:col-span-9">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-blue-400" />
                  <h3 className="text-lg font-semibold text-white">Research Statistics</h3>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-300">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{sources.length}</div>
                    <div className="text-xs text-gray-400">Sources</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{logs.length}</div>
                    <div className="text-xs text-gray-400">Activities</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">
                      {report.length > 0 ? Math.round(report.length / 100) : 0}
                    </div>
                    <div className="text-xs text-gray-400">Words</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 backdrop-blur-md bg-white/5">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between text-center">
            <div className="text-sm text-gray-400">
              © 2026 AI Research Agent - Dynamic Dashboard
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <span>Powered by</span>
              <span className="text-blue-400 font-semibold">LangGraph</span>
              <span>+</span>
              <span className="text-purple-400 font-semibold">Gemini</span>
              <span>+</span>
              <span className="text-green-400 font-semibold">Tavily</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
