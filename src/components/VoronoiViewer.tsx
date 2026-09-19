import React, { useState, useRef } from 'react';
import rawVoronoi001Html from '../data/voronoi-001.html?raw';
import rawVoronoi002Html from '../data/voronoi-002.html?raw';
import rawVoronoi003Html from '../data/voronoi-003.html?raw';
import rawVoronoi004Html from '../data/voronoi-004.html?raw';
import rawVoronoi005Html from '../data/voronoi-005.html?raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus, prism } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useEffect } from 'react';

export interface VoronoiViewerProps {
  item: string;
  code?: string;
}

export const VoronoiViewer: React.FC<VoronoiViewerProps> = ({ item, code }) => {
  const [viewMode, setViewMode] = useState<'animation' | 'code'>('animation');
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const checkDark = () => document.documentElement.classList.contains('dark');
      setIsDark(checkDark());

      const observer = new MutationObserver(() => {
        setIsDark(checkDark());
      });
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
      
      return () => observer.disconnect();
    }
  }, []);

  const voronoiMap: Record<string, string> = {
    '001': rawVoronoi001Html,
    '002': rawVoronoi002Html,
    '003': rawVoronoi003Html,
    '004': rawVoronoi004Html,
    '005': rawVoronoi005Html,
  };
  const activeCode = code || voronoiMap[item] || rawVoronoi001Html;

  return (
    <>
      {/* Full Screen Isolated Voronoi WebGL Shader Background */}
      <iframe
        ref={iframeRef}
        srcDoc={activeCode}
        className="fixed inset-0 w-full h-full border-none z-0 pointer-events-auto bg-transparent"
        title={`Voronoi ${item.toUpperCase()} WebGL Shader`}
      />

      {/* OBYS Navigation Bar Overlay inside Right Section */}
      <div className="absolute inset-0 z-[100] pointer-events-none flex flex-col justify-between p-8 pt-10 dark:text-on-primary text-primary">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3 pointer-events-auto">
            <a
              href="/notes/voronoi"
              className="group inline-flex items-center justify-center w-7 h-7 border transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] bg-transparent text-primary dark:text-on-primary border-primary dark:border-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary"
              title="Back to Voronoi"
            >
              <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </a>
            <h2 className="font-label-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 border bg-transparent text-primary dark:text-on-primary border-primary dark:border-on-primary">
              {item.toUpperCase()}
            </h2>
          </div>

          <div className="flex gap-4 pointer-events-auto">
            {viewMode === 'code' && (
              <button 
                onClick={() => navigator.clipboard.writeText(activeCode)}
                className="bg-transparent text-primary dark:text-on-primary border border-primary dark:border-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer"
              >
                Copy
              </button>
            )}
            <button 
              onClick={() => setViewMode(v => v === 'animation' ? 'code' : 'animation')}
              className="bg-transparent text-primary dark:text-on-primary border border-primary dark:border-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer"
            >
              {viewMode === 'animation' ? 'View Code' : 'Hide Code'}
            </button>
          </div>
        </div>
      </div>

      {/* Code View Overlay */}
      {viewMode === 'code' && (
        <div className="absolute inset-0 pt-24 px-8 pb-8 z-[80] pointer-events-auto bg-[#e6ebef]/90 dark:bg-black/90 backdrop-blur-md overflow-hidden">
          <div className="w-full h-full overflow-y-auto overflow-x-hidden font-label-mono text-[10px] pr-2">
            <SyntaxHighlighter
              language="html"
              style={isDark ? vscDarkPlus : prism}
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
                textShadow: isDark ? '0px 1px 3px rgba(0,0,0,0.9), 0px 2px 6px rgba(0,0,0,0.7)' : '0px 1px 3px rgba(255,255,255,0.9), 0px 2px 6px rgba(255,255,255,0.9)',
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
                  textShadow: isDark ? '0px 1px 3px rgba(0,0,0,0.9), 0px 2px 6px rgba(0,0,0,0.7)' : '0px 1px 3px rgba(255,255,255,0.9), 0px 2px 6px rgba(255,255,255,0.9)',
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
