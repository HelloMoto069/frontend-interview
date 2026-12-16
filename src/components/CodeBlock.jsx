import React, { useState } from 'react';

export default function CodeBlock({ code, language = 'js' }) {
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {}
  };
  return (
    <div style={{ position: 'relative' }}>
      <button
        onClick={onCopy}
        aria-label="Copy code"
        style={{
          position: 'absolute',
          top: 8,
          right: 8,
          fontSize: 11,
          padding: '4px 8px',
          borderRadius: 6,
          border: '1px solid var(--chip-border)',
          background: 'var(--card-bg)',
          color: 'var(--text-muted)',
        }}
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
      <pre className="code" data-lang={language}><code>{code}</code></pre>
    </div>
  );
}
