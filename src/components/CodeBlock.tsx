import React from 'react';
import vscDarkPlus from 'react-syntax-highlighter/dist/esm/styles/prism/vsc-dark-plus';
import { SyntaxHighlighter } from '../lib/highlighter';

const TEXT = {
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
  fontSize: '13px',
  lineHeight: '1.55',
  whiteSpace: 'pre',
  tabSize: 2,
  textShadow: 'none',
} as const;

/** Coloured, numbered source code. Load it with lazy(): the colouring is a large download. */
const CodeBlock: React.FC<{ code: string; language: 'html' | 'tsx' }> = ({ code, language }) => (
  <SyntaxHighlighter
    language={language}
    style={vscDarkPlus}
    showLineNumbers
    lineNumberStyle={{ minWidth: '3.25em', paddingRight: '1.25em', textAlign: 'right', userSelect: 'none' }}
    customStyle={{ ...TEXT, margin: 0, padding: '1.25rem 1.5rem', background: 'transparent', border: 'none', boxShadow: 'none', overflow: 'visible' }}
    codeTagProps={{ style: TEXT }}
  >
    {code}
  </SyntaxHighlighter>
);

export default CodeBlock;
