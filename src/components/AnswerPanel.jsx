import React from 'react';
import MarkdownText from './MarkdownText.jsx';
import CodeBlock from './CodeBlock.jsx';

export default function AnswerPanel({ item, categoryLabel }) {
  if (!item) {
    return (
      <div className="empty">
        Select a question from the list to see the answer here.
      </div>
    );
  }
  return (
    <article className="answer-card">
      {categoryLabel && <div className="meta">{categoryLabel}</div>}
      <h3 className="q">{item.question}</h3>

      <div className="answer-block">
        <h4>Interview Answer (English)</h4>
        <MarkdownText text={item.answer} />
      </div>

      {item.hinglish && (
        <div className="answer-block hinglish-block">
          <h4>Hinglish Explanation</h4>
          <MarkdownText text={item.hinglish} />
        </div>
      )}

      {item.example && item.example.trim().length > 0 && (
        <div className="answer-block">
          <h4>Code Example</h4>
          <CodeBlock code={item.example} language={item.lang || 'js'} />
        </div>
      )}
    </article>
  );
}
