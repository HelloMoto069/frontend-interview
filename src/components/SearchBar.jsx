import React from 'react';

export default function SearchBar({ value, onChange, placeholder = 'Search...' }) {
  return (
    <div className="search">
      <span className="icon" aria-hidden>🔎</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
      />
      {value && (
        <button className="clear" onClick={() => onChange('')} aria-label="Clear search">✕</button>
      )}
    </div>
  );
}
