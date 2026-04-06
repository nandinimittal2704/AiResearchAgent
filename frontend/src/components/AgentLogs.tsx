import React from 'react';
import { Brain, Search, Globe, FileText, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

interface AgentLog {
  id: string;
  timestamp: string;
  message: string;
  node?: string;
  type: 'status' | 'source' | 'error' | 'complete' | 'verification';
}

interface AgentLogsProps {
  logs: AgentLog[];
}

export const AgentLogs: React.FC<AgentLogsProps> = ({ logs }) => {
  const getIcon = (type: string, node?: string) => {
    switch (type) {
      case 'status':
        switch (node) {
          case 'planner':
            return <Brain className="w-3 h-3 text-yellow-300" />;
          case 'researcher':
            return <Search className="w-3 h-3 text-cyan-300" />;
          case 'extractor':
            return <FileText className="w-3 h-3 text-green-300" />;
          case 'verifier':
            return <CheckCircle className="w-3 h-3 text-orange-300" />;
          case 'writer':
            return <FileText className="w-3 h-3 text-pink-300" />;
          default:
            return <Loader2 className="w-3 h-3 text-gray-300" />;
        }
      case 'source':
        return <Globe className="w-3 h-3 text-blue-300" />;
      case 'error':
        return <AlertCircle className="w-3 h-3 text-red-300" />;
      case 'verification':
        return <CheckCircle className="w-3 h-3 text-green-300" />;
      case 'complete':
        return <CheckCircle className="w-3 h-3 text-green-300" />;
      default:
        return <Loader2 className="w-3 h-3 text-gray-300" />;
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
    <div className="space-y-1">
      {logs.length === 0 ? (
        <div className="text-center py-4">
          <Brain className="w-6 h-6 text-gray-400 mx-auto mb-2" />
          <p className="text-xs text-gray-400">Waiting for agent...</p>
        </div>
      ) : (
        logs.map((log, index) => (
          <div
            key={log.id || index}
            className="flex items-center gap-2 p-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg transition-all duration-200 hover:bg-white/10 group"
          >
            {/* Status Indicator */}
            <div className="relative flex-shrink-0">
              <div className={`w-2 h-2 rounded-full ${log.type === 'error' ? 'bg-red-400' : log.type === 'complete' ? 'bg-green-400' : 'bg-blue-400'} animate-pulse`}></div>
              {log.type === 'status' && (
                <div className="absolute inset-0 w-2 h-2 rounded-full bg-blue-400 animate-ping"></div>
              )}
            </div>
            
            {/* Task Icon */}
            <div className="flex-shrink-0">
              {getIcon(log.type, log.node)}
            </div>
            
            {/* Message */}
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-200 truncate group-hover:text-gray-100 transition-colors">
                {log.message}
              </p>
            </div>
            
            {/* Time */}
            <div className="flex-shrink-0 text-xs text-gray-500">
              {formatTime(log.timestamp)}
            </div>
          </div>
        ))
      )}
    </div>
  );
};
