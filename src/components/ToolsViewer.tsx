import React, { useState, useRef } from 'react';
import rawRobohashHtml from '../data/tools-robohash.html?raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

export interface ToolsViewerProps {
  item: string;
  code?: string;
}

export const ToolsViewer: React.FC<ToolsViewerProps> = ({ item, code }) => {
  const [viewMode, setViewMode] = useState<'app' | 'code'>('app');
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const map: Record<string, string> = {
    'robohash': rawRobohashHtml,
  };
  const activeCode = code || map[item] || rawRobohashHtml;

  return (
    <div className="absolute inset-0 z-10">
      <div className="absolute top-10 left-8 right-8 z-[100] flex justify-between items-center pointer-events-none">
        <div className="flex items-center gap-3 pointer-events-auto">
          <a
            href="/notes/tools"
            className="group inline-flex items-center justify-center w-7 h-7 border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary text-primary dark:text-on-primary bg-background dark:bg-neutral-950 hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
            title="Back to Tools"
          >
            <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </a>
          <h2 className="font-label-mono text-[10px] font-bold uppercase text-primary dark:text-on-primary tracking-widest">
            {item.toUpperCase().replace('-', ' ')}
          </h2>
        </div>
        <div className="flex gap-4 pointer-events-auto">
          {viewMode === 'code' && (
            <button 
              onClick={() => navigator.clipboard.writeText(activeCode)}
              className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-black dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer"
            >
              Copy
            </button>
          )}
          <button 
            onClick={() => setViewMode(v => v === 'app' ? 'code' : 'app')}
            className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-black dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer"
          >
            {viewMode === 'app' ? 'View Code' : 'View App'}
          </button>
        </div>
      </div>
      {viewMode === 'app' ? (
        <iframe
          ref={iframeRef}
          srcDoc={activeCode}
          className="fixed inset-0 w-full h-full border-none bg-transparent pointer-events-auto z-0"
          title={`Tools ${item.toUpperCase().replace('-', ' ')}`}
        />
      ) : (
        <div className="w-full h-full pt-20 px-8 pb-8 relative z-30 overflow-hidden bg-background dark:bg-neutral-950">
          <div className="w-full h-full overflow-y-auto overflow-x-hidden font-label-mono text-[10px]">
            <SyntaxHighlighter
              language="html"
              style={vscDarkPlus}
              showLineNumbers={true}
              wrapLines={true}
              wrapLongLines={true}
              customStyle={{
                backgroundColor: 'transparent',
                background: 'transparent',
                padding: '1rem',
                margin: 0,
                border: 'none',
                boxShadow: 'none',
                overflowX: 'hidden',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
                overflowWrap: 'anywhere',
              }}
              codeTagProps={{
                style: {
                  fontFamily: 'inherit',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  overflowWrap: 'anywhere',
                }
              }}
              lineNumberStyle={{
                minWidth: '2.5em',
                paddingRight: '1em',
                color: 'rgba(255,255,255,0.3)',
                textAlign: 'right',
                userSelect: 'none'
              }}
            >
              {activeCode}
            </SyntaxHighlighter>
          </div>
        </div>
      )}
    </div>
  );
};
