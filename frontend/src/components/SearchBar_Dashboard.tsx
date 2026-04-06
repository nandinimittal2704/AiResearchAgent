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
          className="search-input w-full pl-12 pr-16"
          disabled={isLoading}
        />
        <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
          {isLoading ? (
            <div className="loading-spinner"></div>
          ) : (
            <button
              type="submit"
              disabled={!query.trim() || isLoading}
              className="btn-primary p-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <label className="text-caption font-medium">Sources:</label>
          <select
            value={maxResults}
            onChange={(e) => setMaxResults(Number(e.target.value))}
            className="bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-2 text-gray-200 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 backdrop-blur-sm transition-all duration-300"
            disabled={isLoading}
          >
            <option value={5} className="bg-gray-800">5 Sources</option>
            <option value={10} className="bg-gray-800">10 Sources</option>
            <option value={15} className="bg-gray-800">15 Sources</option>
            <option value={20} className="bg-gray-800">20 Sources</option>
          </select>
        </div>
        
        <div className="text-caption">
          {isLoading ? (
            <span className="status-processing">
              <Loader2 className="h-3 w-3 animate-spin" />
              Research in progress...
            </span>
          ) : (
            <span className="text-gray-500">Press Enter or click send to start</span>
          )}
        </div>
      </div>
    </form>
  );
};
