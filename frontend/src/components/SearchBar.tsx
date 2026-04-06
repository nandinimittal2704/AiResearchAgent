import React from 'react';
import { Search, Send, Loader2 } from 'lucide-react';

interface SearchBarProps {
  onSearch: (request: { query: string; max_results: number }) => void;
  isLoading: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [query, setQuery] = React.useState('');
  const [maxResults, setMaxResults] = React.useState(10);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !isLoading) {
      onSearch({ query: query.trim(), max_results: maxResults });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter your research topic (e.g., 'Future of AI in 2026')"
          className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/30 rounded-xl text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:border-transparent backdrop-blur-sm transition-all duration-200"
          disabled={isLoading}
        />
        <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
          {isLoading ? (
            <Loader2 className="h-5 w-5 text-yellow-300 animate-spin" />
          ) : (
            <button
              type="submit"
              disabled={!query.trim() || isLoading}
              className="p-2 bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 disabled:from-gray-500 disabled:to-gray-600 rounded-lg transition-all duration-200"
            >
              <Send className="h-4 w-4 text-white" />
            </button>
          )}
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <label className="text-sm text-gray-200">Sources:</label>
          <select
            value={maxResults}
            onChange={(e) => setMaxResults(Number(e.target.value))}
            className="bg-white/20 border border-white/30 rounded-lg px-3 py-1 text-white text-sm focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:border-transparent backdrop-blur-sm"
            disabled={isLoading}
          >
            <option value={5}>5 Sources</option>
            <option value={10}>10 Sources</option>
            <option value={15}>15 Sources</option>
            <option value={20}>20 Sources</option>
          </select>
        </div>
        
        <div className="text-xs text-gray-200">
          {isLoading ? (
            <span className="flex items-center gap-2 text-yellow-300">
              <Loader2 className="h-3 w-3 animate-spin" />
              Research in progress...
            </span>
          ) : (
            <span>Press Enter or click send to start</span>
          )}
        </div>
      </div>
    </form>
  );
};
