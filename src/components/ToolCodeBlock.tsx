import React from 'react';
import vscDarkPlus from 'react-syntax-highlighter/dist/esm/styles/prism/vsc-dark-plus';
import { SyntaxHighlighter } from '../lib/highlighter';

const WRAP = { whiteSpace: 'pre-wrap', wordBreak: 'break-word', overflowWrap: 'anywhere' } as const;

interface ToolCodeBlockProps {
  code: string;
  language: 'html' | 'tsx';
  style?: React.CSSProperties;
}

/** Wrapped, line-numbered source for a tool's "View Code" panel. */
const ToolCodeBlock: React.FC<ToolCodeBlockProps> = ({ code, language, style }) => (
  <SyntaxHighlighter
    language={language}
    style={vscDarkPlus}
    showLineNumbers={true}
    wrapLines={true}
    wrapLongLines={true}
    customStyle={{ background: 'transparent', padding: 0, margin: 0, border: 'none', boxShadow: 'none', overflowX: 'hidden', ...WRAP, ...style }}
    lineProps={language === 'tsx' ? { style: { ...WRAP, display: 'block' } } : undefined}
    codeTagProps={{ style: { fontFamily: 'inherit', ...WRAP } }}
  >
    {code}
  </SyntaxHighlighter>
);

export default ToolCodeBlock;
