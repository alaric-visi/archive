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
    <>
      {/* Full Screen Isolated Binaural Protocol App Background */}
      {viewMode === 'app' ? (
        <iframe
          srcDoc={activeCode}
          className="fixed inset-0 w-full h-full border-none z-0 pointer-events-auto bg-surface-container-lowest dark:bg-primary"
          allow="autoplay; microphone; fullscreen"
          title="Acoustic Binaural Protocol v2.0"
        />
      ) : null}

      {/* OBYS Navigation Overlay inside Right Section */}
      <div className="absolute inset-0 z-[100] pointer-events-none flex flex-col justify-between p-8 pt-10 text-primary dark:text-on-primary">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3 pointer-events-auto">
            <a
              href="/notes/binaural-protocol"
              className="group inline-flex items-center justify-center w-7 h-7 border transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] bg-primary text-on-primary border-primary dark:bg-on-primary dark:text-primary dark:border-on-primary hover:bg-background hover:text-primary dark:hover:bg-background dark:hover:text-on-primary"
              title="Back to Binaural Protocol Overview"
            >
              <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </a>
            <h2 className="font-label-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 border border-primary/20 dark:border-outline-variant bg-surface-container-lowest dark:bg-primary">
              BINAURAL PROTOCOL v2.0
            </h2>
          </div>

          <div className="flex gap-4 pointer-events-auto">
            {viewMode === 'code' && (
              <button 
                onClick={() => navigator.clipboard.writeText(activeCode)}
                className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-black dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,0.5)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-none"
              >
                Copy
              </button>
            )}
            <button 
              onClick={() => setViewMode(v => v === 'app' ? 'code' : 'app')}
              className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-black dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,0.5)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-none"
            >
              {viewMode === 'app' ? 'View Code' : 'View App'}
            </button>
          </div>
        </div>
      </div>

      {/* Code View Overlay */}
      {viewMode === 'code' && (
        <div className="fixed inset-0 pt-36 px-12 md:px-24 pb-12 z-[80] pointer-events-auto bg-surface-container-lowest dark:bg-primary overflow-hidden">
          <div className="w-full h-full overflow-y-auto overflow-x-hidden font-label-mono text-[10px] pr-2 border border-primary/20 dark:border-outline-variant p-6 bg-[#1e1e1e]">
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
        </div>
      )}
    </>
  );
};
