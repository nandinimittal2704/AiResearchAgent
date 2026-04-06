import React from 'react';
import { Globe } from 'lucide-react';

interface Source {
  title: string;
  url: string;
  score?: number;
  content?: string;
}

interface SourcesListProps {
  sources: Source[] | string[];
  thinkingMode?: boolean; // New prop for thinking mode
}

export const SourcesList: React.FC<SourcesListProps> = ({ sources, thinkingMode = false }) => {
  const getDomain = (url: string) => {
    try {
      return new URL(url).hostname;
    } catch {
      return url;
    }
  };

  const getScoreColor = (score?: number) => {
    if (!score) return 'bg-gray-500';
    if (score >= 0.8) return 'bg-green-500';
    if (score >= 0.6) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  // Normalize sources to handle both string and object formats
  const normalizedSources = sources.map(source => {
    if (typeof source === 'string') {
      return {
        title: getDomain(source),
        url: source,
        score: undefined,
        content: undefined
      };
    }
    return source;
  });

  return (
    <div className="bg-gray-800/50 backdrop-blur-xl border border-gray-700 rounded-2xl p-4 h-full">
      <div className="flex items-center gap-2 mb-4">
        <Globe className="w-4 h-4 text-green-400" />
        <h2 className="text-sm font-semibold text-white">Sources</h2>
        <span className="text-xs text-gray-400">({normalizedSources.length})</span>
      </div>
      
      <div className="space-y-1 max-h-64 overflow-y-auto">
        {normalizedSources.length === 0 ? (
          <div className="text-center py-4">
            <Globe className="w-5 h-5 text-gray-300 mx-auto mb-2" />
            <p className="text-xs text-gray-300">No sources yet...</p>
          </div>
        ) : thinkingMode ? (
          // Show only the latest source in thinking mode
          <div
            className="bg-gray-900/40 border border-gray-700/50 rounded-md p-2 transition-all duration-300 hover:bg-gray-900/60 hover:border-indigo-500/20 animate-in slide-in-from-left duration-300"
          >
            <div className="flex items-center gap-2">
              <div className="flex-shrink-0">
                <Globe className="w-3 h-3 text-cyan-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1 mb-1">
                  <h4 className="text-xs font-medium text-white truncate flex-1">
                    {normalizedSources[normalizedSources.length - 1]?.title}
                  </h4>
                  {normalizedSources[normalizedSources.length - 1]?.score && (
                    <div className={`w-1.5 h-1.5 rounded-full ${getScoreColor(normalizedSources[normalizedSources.length - 1]?.score)}`} />
                  )}
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-xs text-gray-400 font-mono">
                    {getDomain(normalizedSources[normalizedSources.length - 1]?.url || '')}
                  </span>
                  {normalizedSources[normalizedSources.length - 1]?.score && (
                    <span className="text-xs text-gray-500">
                      {(normalizedSources[normalizedSources.length - 1]?.score! * 100).toFixed(0)}%
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          // Show all sources in report mode
          normalizedSources.map((source, index) => (
            <div
              key={index}
              className="bg-gray-900/40 border border-gray-700/50 rounded-md p-2 transition-all duration-300 hover:bg-gray-900/60 hover:border-indigo-500/20 animate-in slide-in-from-left duration-300"
              style={{animationDelay: `${index * 100}ms`}}
            >
              <div className="flex items-center gap-2">
                <div className="flex-shrink-0">
                  <Globe className="w-3 h-3 text-cyan-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1 mb-1">
                    <h4 className="text-xs font-medium text-white truncate flex-1">
                      {source.title}
                    </h4>
                    {source.score && (
                      <div className={`w-1.5 h-1.5 rounded-full ${getScoreColor(source.score)}`} />
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-gray-400 font-mono">
                      {getDomain(source.url)}
                    </span>
                    {source.score && (
                      <span className="text-xs text-gray-500">
                        {(source.score * 100).toFixed(0)}%
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
