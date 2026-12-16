import React from 'react';

/**
 * Very small markdown-ish renderer for answer text:
 *  - Paragraph splits on blank lines
 *  - "- item" / "* item" => <ul>
 *  - "1. item" => <ol>
 *  - **bold**, *italic*, `inline code`
 *  - lines starting with "**Heading:**" render as <h4>
 */
function renderInline(text) {
  const nodes = [];
  // tokenize: `code`, **bold**, *italic*
  const regex = /(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*]+\*)/g;
  let last = 0;
  let m;
  let key = 0;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith('`')) {
      nodes.push(<code className="inline" key={`c${key++}`}>{tok.slice(1, -1)}</code>);
    } else if (tok.startsWith('**')) {
      nodes.push(<strong key={`b${key++}`}>{tok.slice(2, -2)}</strong>);
    } else {
      nodes.push(<em key={`i${key++}`}>{tok.slice(1, -1)}</em>);
    }
    last = regex.lastIndex;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

export default function MarkdownText({ text }) {
  if (!text) return null;
  const clean = String(text).replace(/\r\n/g, '\n');
  const blocks = clean.split(/\n\s*\n/);
  const out = [];
  blocks.forEach((raw, bi) => {
    const block = raw.trim();
    if (!block) return;

    // Heading line like "**Heading:**" alone
    const headingMatch = block.match(/^\*\*([^*]+?):\*\*\s*$/);
    if (headingMatch) {
      out.push(<h4 key={`h${bi}`}>{headingMatch[1]}</h4>);
      return;
    }

    const lines = block.split('\n');
    // unordered list
    if (lines.every((l) => /^\s*[-*]\s+/.test(l))) {
      out.push(
        <ul key={`ul${bi}`}>
          {lines.map((l, i) => (
            <li key={i}>{renderInline(l.replace(/^\s*[-*]\s+/, ''))}</li>
          ))}
        </ul>
      );
      return;
    }
    // ordered list
    if (lines.every((l) => /^\s*\d+[.)]\s+/.test(l))) {
      out.push(
        <ol key={`ol${bi}`}>
          {lines.map((l, i) => (
            <li key={i}>{renderInline(l.replace(/^\s*\d+[.)]\s+/, ''))}</li>
          ))}
        </ol>
      );
      return;
    }
    // paragraph (preserve internal line breaks)
    const pNodes = [];
    lines.forEach((l, i) => {
      if (i > 0) pNodes.push(<br key={`br${i}`} />);
      pNodes.push(<React.Fragment key={`t${i}`}>{renderInline(l)}</React.Fragment>);
    });
    out.push(<p key={`p${bi}`}>{pNodes}</p>);
  });
  return <>{out}</>;
}
