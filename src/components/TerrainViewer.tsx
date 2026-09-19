import React, { useState, useRef, useEffect } from 'react';
import rawTerrainSimplePolygonHtml from '../data/terrain-simple-polygon.html?raw';
import rawTerrainCircularHtml from '../data/terrain-circular.html?raw';
import rawTerrainSimpleFlyoverHtml from '../data/terrain-simple-flyover.html?raw';
import rawTerrainInfiniteFlyover01Html from '../data/terrain-infinite-flyover-01.html?raw';
import rawTerrainInfiniteFlyover02Html from '../data/terrain-infinite-flyover-02.html?raw';
import rawTerrainHexagonalPlaneHtml from '../data/terrain-hexagonal-plane.html?raw';
import rawTerrainMountainRidgesHtml from '../data/terrain-mountain-ridges.html?raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus, prism } from 'react-syntax-highlighter/dist/esm/styles/prism';

export interface TerrainViewerProps {
  item: string;
  code?: string;
}

export const TerrainViewer: React.FC<TerrainViewerProps> = ({ item, code }) => {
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

  const terrainMap: Record<string, string> = {
    'simple-polygon': rawTerrainSimplePolygonHtml,
    'circular': rawTerrainCircularHtml,
    'simple-flyover': rawTerrainSimpleFlyoverHtml,
    'infinite-flyover-01': rawTerrainInfiniteFlyover01Html,
    'infinite-flyover-02': rawTerrainInfiniteFlyover02Html,
    'hexagonal-plane': rawTerrainHexagonalPlaneHtml,
    'mountain-ridges': rawTerrainMountainRidgesHtml,
  };
  const activeCode = code || terrainMap[item] || rawTerrainSimplePolygonHtml;

  return (
    <>
      {/* Full Screen Isolated Terrain WebGL Shader Background */}
      <iframe
        ref={iframeRef}
        srcDoc={activeCode}
        className="fixed inset-0 w-full h-full border-none z-0 pointer-events-auto bg-transparent"
        title={`Terrain ${item.toUpperCase().replace('-', ' ')} WebGL Shader`}
      />

      {/* OBYS Navigation Bar Overlay inside Right Section */}
      <div className="absolute inset-0 z-[100] pointer-events-none flex flex-col justify-between p-8 pt-10 dark:text-on-primary text-primary">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3 pointer-events-auto">
            <a
              href="/notes/terrain"
              className="group inline-flex items-center justify-center w-7 h-7 border transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] bg-transparent text-primary dark:text-on-primary border-primary dark:border-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary"
              title="Back to Terrain"
            >
              <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </a>
            <h2 className="font-label-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 border bg-transparent text-primary dark:text-on-primary border-primary dark:border-on-primary">
              {item.toUpperCase().replace('-', ' ')}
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
                margin: 0,
                border: 'none',
                boxShadow: 'none',
                textShadow: 'none',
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
                  textShadow: 'none',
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
