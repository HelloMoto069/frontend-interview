import React from 'react';
import MarkdownText from './MarkdownText.jsx';
import CodeBlock from './CodeBlock.jsx';
import { getDifficulty } from '../App.jsx';

export default function AnswerPanel({ item, categoryLabel }) {
  if (!item) {
    return (
      <div className="empty">
        Select a question from the list to see the answer here.
      </div>
    );
  }
  const diff = getDifficulty(item);
  const diffClass = `diff-${diff.toLowerCase()}`;
  const badgeClass = diff.toLowerCase();
  return (
    <article className={`answer-card ${diffClass}`}>
      {categoryLabel && <div className="meta">{categoryLabel}</div>}
      <h3 className="q">
        {item.question}
        <span className={`diff-badge ${badgeClass}`}>{diff}</span>
      </h3>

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
