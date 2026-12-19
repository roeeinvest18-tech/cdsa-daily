import React from 'react';
import { getTextDir, hasHebrew } from '../utils/bidi';

interface BidiTextProps {
  text: string;
  className?: string;
}

// Matches technical English/ASCII tokens (paths, flags, hex, Event IDs, commands, identifiers)
// without swallowing surrounding Hebrew words or trailing sentence punctuation.
const LTR_TOKEN_RE =
  /([A-Za-z]:\\[^\s"'`<>|,;()]+|\\\\[^\s"'`<>|,;()]+|\/(?:[A-Za-z0-9._-]+)(?:\/[A-Za-z0-9._-]+)+|0x[0-9A-Fa-f]+|--?[A-Za-z][A-Za-z0-9_-]*|\$[A-Za-z_][A-Za-z0-9_]*|\b[A-Za-z][A-Za-z0-9_.:/+=-]*(?:\s+[A-Za-z0-9_./:+=-]+)*\b|\b\d+(?:\.\d+)+(?:\/\d+)?\b|\b\d{3,5}\b)/g;

export const BidiText: React.FC<BidiTextProps> = ({ text, className }) => {
  if (!text) return null;

  const isHebrew = hasHebrew(text);
  if (!isHebrew) {
    return (
      <span dir={getTextDir(text)} className={className}>
        {text}
      </span>
    );
  }

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  LTR_TOKEN_RE.lastIndex = 0;

  while ((match = LTR_TOKEN_RE.exec(text)) !== null) {
    const start = match.index;
    const token = match[0];
    if (start > lastIndex) {
      parts.push(text.slice(lastIndex, start));
    }
    // Trim trailing punctuation from token so sentence punctuation stays in RTL flow
    const trimmed = token.replace(/[.,:;!?]+$/, '');
    const trailing = token.slice(trimmed.length);

    if (trimmed.length > 0) {
      parts.push(
        <span key={`${start}-${trimmed}`} dir="ltr" className="bidi-ltr-token">
          {trimmed}
        </span>
      );
    }
    if (trailing) {
      parts.push(trailing);
    }
    lastIndex = start + token.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return (
    <span dir="rtl" className={className}>
      {parts}
    </span>
  );
};
