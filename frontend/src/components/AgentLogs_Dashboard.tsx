import React from 'react';
import { Brain, Search, Globe, FileText, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

interface AgentLog {
  id: string;
  timestamp: string;
  message: string;
  node: string;
  type: 'status' | 'source' | 'error' | 'complete' | 'verification';
}

interface AgentLogsProps {
  logs: AgentLog[];
}

export const AgentLogs: React.FC<AgentLogsProps> = ({ logs }) => {
  const getIcon = (type: string, node: string) => {
    switch (type) {
      case 'status':
        switch (node) {
          case 'planner':
            return <Brain className="w-4 h-4 text-purple-400" />;
          case 'researcher':
            return <Search className="w-4 h-4 text-blue-400" />;
          case 'extractor':
            return <FileText className="w-4 h-4 text-green-400" />;
          case 'verifier':
            return <CheckCircle className="w-4 h-4 text-yellow-400" />;
          case 'writer':
            return <FileText className="w-4 h-4 text-pink-400" />;
          default:
            return <Loader2 className="w-4 h-4 text-gray-400" />;
        }
      case 'source':
        return <Globe className="w-4 h-4 text-cyan-400" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-400" />;
      case 'verification':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'complete':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      default:
        return <Loader2 className="w-4 h-4 text-gray-400" />;
    }
  };

  const getNodeColor = (node: string) => {
    switch (node) {
      case 'planner': return 'text-purple-400';
      case 'researcher': return 'text-blue-400';
      case 'extractor': return 'text-green-400';
      case 'verifier': return 'text-yellow-400';
      case 'writer': return 'text-pink-400';
      default: return 'text-gray-400';
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };

  return (
    <div className="space-y-2 max-h-80 overflow-y-auto custom-scrollbar">
      {logs.length === 0 ? (
        <div className="text-center py-8">
          <Brain className="w-8 h-8 text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-400">Waiting for agent to start...</p>
        </div>
      ) : (
        logs.map((log, index) => (
          <div
            key={log.id || index}
            className="bg-white/5 rounded-lg p-3 border border-white/10 backdrop-blur-sm transition-all duration-200 hover:bg-white/10"
          >
            <div className="flex items-start gap-2">
              <div className="flex-shrink-0 mt-0.5">
                {getIcon(log.type, log.node)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-medium ${getNodeColor(log.node)}`}>
                    {log.node}
                  </span>
                  <span className="text-xs text-gray-500">
                    {formatTime(log.timestamp)}
                  </span>
                </div>
                <p className="text-sm text-gray-300 break-words">
                  {log.message}
                </p>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};
