import React, { useState } from 'react';

const SearchBar = ({ onSearch, placeholder = 'Search recipes...' }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const handleClear = () => {
    setQuery('');
    onSearch('');
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
      />
      {query && (
        <button type="button" onClick={handleClear} style={{ background: '#e2e8f0', color: '#333' }}>
          ✕
        </button>
      )}
      <button type="submit">🔍</button>
    </form>
  );
};

export default SearchBar;