import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function SearchBar({ initialValue = '', onSearch }) {
  const [query, setQuery] = useState(initialValue);
  const navigate = useNavigate();

  // Debounce search if onSearch prop is provided
  useEffect(() => {
    if (!onSearch) return;
    
    const timeoutId = setTimeout(() => {
      onSearch(query);
    }, 500); // 500ms debounce
    
    return () => clearTimeout(timeoutId);
  }, [query, onSearch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(query);
    } else if (query.trim()) {
      // If used globally without onSearch handler, navigate to a category or search page
      // For this app, we'll route to 'All' category with search query
      navigate(`/category/All?search=${encodeURIComponent(query)}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-2xl mx-auto group z-10">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <span className="text-xl">🔍</span>
      </div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for an animal by name, habitat, or diet..."
        className="w-full pl-12 pr-24 py-4 rounded-2xl bg-white/80 dark:bg-dark-900/80 backdrop-blur-xl border-2 border-white/50 dark:border-dark-700/50 shadow-xl focus:outline-none focus:border-primary-500 focus:bg-white dark:focus:bg-dark-900 transition-all text-dark-900 dark:text-dark-100 placeholder-dark-400"
      />
      <div className="absolute inset-y-0 right-2 flex items-center">
        <button
          type="submit"
          className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50"
          disabled={!query.trim()}
        >
          Search
        </button>
      </div>
    </form>
  );
}

export default SearchBar;
