import React from 'react';

export default function Header({ title, showBack, onBack, theme, onToggleTheme }) {
  return (
    <header className="header">
      <div className="container header-inner">
        {showBack ? (
          <button className="back-btn" aria-label="Back" onClick={onBack}>‹</button>
        ) : (
          <div style={{ width: 2 }} />
        )}
        <h1 className="header-title">{title}</h1>
        <button className="theme-toggle" onClick={onToggleTheme} aria-label="Toggle theme">
          <span>{theme === 'dark' ? 'Dark' : 'Light'}</span>
          <span className="sw"><span className="knob" /></span>
        </button>
      </div>
    </header>
  );
}
