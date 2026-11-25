import React, { useState, useRef } from 'react';
import rawT6JediShuttleHtml from '../data/t-6-jedi-shuttle.html?raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { VisualSiblingNav } from './VisualSiblingNav';

export interface T6JediShuttleViewerProps {
  code?: string;
}

export const T6JediShuttleViewer: React.FC<T6JediShuttleViewerProps> = ({ code }) => {
  const [viewMode, setViewMode] = useState<'animation' | 'code'>('animation');
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const activeCode = code || rawT6JediShuttleHtml;

  return (
    <>
      {/* Full Screen Isolated T-6 Jedi Shuttle ThreeJS Scene */}
      <iframe
        ref={iframeRef}
        srcDoc={activeCode}
        className="fixed inset-0 w-full h-full border-none z-0 pointer-events-auto bg-[#0d1014]"
        allow="autoplay; fullscreen"
        title="T-6 Jedi Shuttle 3D Scene"
      />

      {/* OBYS Navigation Bar Overlay */}
      <div className="absolute inset-0 z-[100] pointer-events-none flex flex-col justify-between px-edge-margin-mobile md:px-edge-margin-desktop pt-4 pb-5 dark text-on-primary">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3 pointer-events-auto">
            <a
              href="/visuals/3d-scenes"
              className="group inline-flex items-center justify-center w-7 h-7 border transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] bg-white text-black border-white hover:bg-black hover:text-white hover:border-black"
              title="Back to 3D Scenes"
            >
              <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </a>
            <h2 className="font-label-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 border bg-white text-black border-white">
              T-6 JEDI SHUTTLE
            </h2>
          </div>

          <div className="flex gap-4 pointer-events-auto">
            {viewMode === 'code' && (
              <button
                onClick={() => navigator.clipboard.writeText(activeCode)}
                className="bg-white text-black border border-white hover:bg-black hover:text-white hover:border-black px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer"
              >
                Copy
              </button>
            )}
            <button
              onClick={() => setViewMode((v) => (v === 'animation' ? 'code' : 'animation'))}
              className="bg-white text-black border border-white hover:bg-black hover:text-white hover:border-black px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer"
            >
              {viewMode === 'animation' ? 'View Code' : 'Hide Code'}
            </button>
          </div>
        </div>
        <VisualSiblingNav collection="3d-scenes" current="t-6-jedi-shuttle" variant="dark" />
      </div>

      {/* Code View Overlay */}
      {viewMode === 'code' && (
        <div className="absolute inset-0 pt-16 px-edge-margin-mobile md:px-edge-margin-desktop pb-20 z-[80] pointer-events-auto bg-black/70 backdrop-blur-lg overflow-hidden">
          <div className="w-full h-full overflow-y-auto overflow-x-hidden font-label-mono text-[10px] pr-2">
            <SyntaxHighlighter
              language="html"
              style={vscDarkPlus}
              showLineNumbers={true}
              wrapLines={true}
              wrapLongLines={true}
              customStyle={{
                margin: 0,
                padding: '1.5rem',
                backgroundColor: 'transparent',
                minHeight: '100%',
                border: 'none',
                boxShadow: 'none',
                overflowX: 'hidden',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
                overflowWrap: 'anywhere',
                textShadow: 'none',
              }}
              codeTagProps={{
                style: {
                  fontFamily: 'inherit',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  overflowWrap: 'anywhere',
                  textShadow: 'none',
                },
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
