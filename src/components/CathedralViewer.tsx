import React, { useState, useRef } from 'react';
import rawLatticeHtml from '../data/cathedral-lattice.html?raw';
import rawLostHtml from '../data/cathedral-lost.html?raw';
import rawLucentHtml from '../data/cathedral-lucent.html?raw';
import rawLumenHtml from '../data/cathedral-lumen.html?raw';
import rawGlassHtml from '../data/cathedral-glass.html?raw';
import rawDiscoHtml from '../data/cathedral-disco.html?raw';
import rawHyperionHtml from '../data/cathedral-hyperion.html?raw';
import rawLatentHtml from '../data/cathedral-latent.html?raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { VisualSiblingNav } from './VisualSiblingNav';

export interface CathedralViewerProps {
  item: string;
  code?: string;
}

export const CathedralViewer: React.FC<CathedralViewerProps> = ({ item, code }) => {
  const [viewMode, setViewMode] = useState<'animation' | 'code'>('animation');
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const cathedralMap: Record<string, string> = {
    lattice: rawLatticeHtml,
    lost: rawLostHtml,
    lucent: rawLucentHtml,
    lumen: rawLumenHtml,
    glass: rawGlassHtml,
    disco: rawDiscoHtml,
    hyperion: rawHyperionHtml,
    latent: rawLatentHtml,
  };
  const activeCode = code || cathedralMap[item] || rawLatticeHtml;

  return (
    <>
      {/* Full Screen Isolated Cathedral WebGL Shader Background */}
      <iframe
        ref={iframeRef}
        srcDoc={activeCode}
        className="fixed inset-0 w-full h-full border-none z-0 pointer-events-auto bg-black"
        title={`Cathedrals ${item.toUpperCase()} WebGL Shader`}
      />

      {/* OBYS Navigation Bar Overlay inside Right Section */}
      <div className="absolute inset-0 z-[100] pointer-events-none flex flex-col justify-between px-edge-margin-mobile md:px-edge-margin-desktop pt-4 pb-5 dark text-on-primary">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3 pointer-events-auto">
            <a
              href="/visuals/cathedrals"
              className="group inline-flex items-center justify-center w-7 h-7 border transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] bg-white text-black border-white hover:bg-black hover:text-white hover:border-black"
              title="Back to Cathedrals"
            >
              <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </a>
            <h2 className="font-label-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 border bg-white text-black border-white">
              {item.toUpperCase()}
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
              onClick={() => setViewMode(v => v === 'animation' ? 'code' : 'animation')}
              className="bg-white text-black border border-white hover:bg-black hover:text-white hover:border-black px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer"
            >
              {viewMode === 'animation' ? 'View Code' : 'Hide Code'}
            </button>
          </div>
        </div>
        <VisualSiblingNav collection="cathedrals" current={item} variant="dark" />
      </div>

      {/* Code View Overlay */}
      {viewMode === 'code' && (
        <div className="absolute inset-0 pt-16 px-edge-margin-mobile md:px-edge-margin-desktop pb-20 z-[80] pointer-events-auto bg-[#e6ebef]/60 dark:bg-black/60 backdrop-blur-lg overflow-hidden">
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
