import React from 'react';
import { Globe, ExternalLink, CheckCircle } from 'lucide-react';

interface Source {
  title: string;
  url: string;
  score?: number;
  content?: string;
}

interface SourcesListProps {
  sources: Source[];
}

export const SourcesList: React.FC<SourcesListProps> = ({ sources }) => {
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

  return (
    <div className="space-y-2 max-h-64 overflow-y-auto custom-scrollbar">
      {sources.length === 0 ? (
        <div className="text-center py-6">
          <Globe className="w-6 h-6 text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-400">No sources yet...</p>
        </div>
      ) : (
        sources.map((source, index) => (
          <div
            key={index}
            className="bg-white/5 rounded-lg p-3 border border-white/10 backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:border-white/20"
          >
            <div className="flex items-start gap-2">
              <div className="flex-shrink-0 mt-1">
                <Globe className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-sm font-medium text-white truncate">
                    {source.title}
                  </h4>
                  {source.score && (
                    <div className={`w-2 h-2 rounded-full ${getScoreColor(source.score)}`} />
                  )}
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs text-gray-400">
                    {getDomain(source.url)}
                  </span>
                  {source.score && (
                    <span className="text-xs text-gray-500">
                      {(source.score * 100).toFixed(0)}%
                    </span>
                  )}
                </div>
                {source.content && (
                  <p className="text-xs text-gray-400 line-clamp-2 mb-2">
                    {source.content.substring(0, 100)}...
                  </p>
                )}
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors duration-200"
                >
                  <ExternalLink className="w-3 h-3" />
                  Visit Source
                </a>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};
