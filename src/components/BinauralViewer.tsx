import React, { useState } from 'react';
import rawBinauralHtml from '../data/binaural-protocol.html?raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

export interface BinauralViewerProps {
  code?: string;
}

export const BinauralViewer: React.FC<BinauralViewerProps> = ({ code }) => {
  const [viewMode, setViewMode] = useState<'app' | 'code'>('app');
  const activeCode = code || rawBinauralHtml;

  return (
    <div className="w-full h-full flex flex-col flex-1 relative z-10 min-h-[750px] pt-4">
      {/* Top Controls Overlay / Bar */}
      <div className="w-full flex justify-between items-center mb-6 z-20">
        <div className="flex items-center gap-3">
          <a
            href="/notes/binaural-protocol"
            className="group inline-flex items-center justify-center w-7 h-7 border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary text-primary dark:text-on-primary bg-background dark:bg-neutral-950 hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
            title="Back to Binaural Protocol"
          >
            <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </a>
          <h2 className="font-label-mono text-[10px] font-bold uppercase text-primary dark:text-on-primary tracking-widest">
            BINAURAL PROTOCOL v2.0
          </h2>
        </div>
        <div className="flex gap-4">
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

      {/* Main Viewport Space */}
      <div className="w-full flex-1 relative border border-primary/20 dark:border-outline-variant bg-surface-container-lowest dark:bg-primary overflow-hidden shadow-2xl min-h-[720px] h-[calc(100vh-240px)]">
        {viewMode === 'app' ? (
          <iframe
            srcDoc={activeCode}
            className="w-full h-full border-none bg-transparent"
            allow="autoplay; microphone; fullscreen"
            title="Acoustic Binaural Protocol v2.0"
          />
        ) : (
          <div className="w-full h-full p-6 overflow-y-auto overflow-x-hidden font-label-mono text-[10px] bg-[#1e1e1e]">
            <SyntaxHighlighter
              language="html"
              style={vscDarkPlus}
              showLineNumbers={true}
              wrapLines={true}
              wrapLongLines={true}
              customStyle={{
                backgroundColor: 'transparent',
                background: 'transparent',
                padding: '0.5rem',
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
            >
              {activeCode}
            </SyntaxHighlighter>
          </div>
        )}
      </div>
    </div>
  );
};
