import React, { lazy, Suspense, useState } from 'react';
import { Check, Code, Copy } from 'lucide-react';
import type { Source } from '../hooks/useSource';
import { cn } from '../lib/utils';
import { PieceAction } from './PieceBar';

const CodeBlock = lazy(() => import('./CodeBlock'));

/** "View code", joined by "Copy" once there is code to copy. */
export const CodeActions: React.FC<{ source: Source }> = ({ source: { isOpen, toggle, text } }) => {
  const [isCopied, setIsCopied] = useState(false);

  const copy = async () => {
    if (text === null) return;
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (error) {
      console.error('Could not copy the code:', error);
    }
  };

  return (
    <>
      {isOpen && text !== null && <PieceAction icon={isCopied ? Check : Copy} label={isCopied ? 'Copied' : 'Copy'} onClick={() => void copy()} />}
      <PieceAction icon={Code} label="View code" onClick={toggle} pressed={isOpen} />
    </>
  );
};

/** A piece's source, dark in both themes. Long lines scroll sideways, so no word is broken. */
export const CodePanel: React.FC<{ source: Source; language?: 'html' | 'tsx'; className?: string }> = ({ source, language = 'html', className }) => (
  <div
    role="region"
    aria-label="Source code"
    tabIndex={0}
    className={cn('dark scrollbar-custom [&_.linenumber]:!text-muted pointer-events-auto overflow-auto rounded-card border border-line bg-paper text-ink', className)}
  >
    {source.text === null ? (
      <p className="p-6 text-muted">{source.failed ? 'Could not load the source code.' : 'Loading…'}</p>
    ) : (
      <Suspense fallback={<p className="p-6 text-muted">Loading…</p>}>
        <CodeBlock code={source.text} language={language} />
      </Suspense>
    )}
  </div>
);
