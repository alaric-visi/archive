import React, { useState, useEffect, useRef, useMemo } from 'react';
import rawCloudsHtml from '../data/vantajs-clouds.html?raw';
import rawWavesHtml from '../data/vantajs-waves.html?raw';
import rawCellsHtml from '../data/vantajs-cells.html?raw';
import rawRingsHtml from '../data/vantajs-rings.html?raw';
import rawHaloHtml from '../data/vantajs-halo.html?raw';
import rawGlobeHtml from '../data/vantajs-globe.html?raw';
import rawNetHtml from '../data/vantajs-net.html?raw';
import rawDotsHtml from '../data/vantajs-dots.html?raw';
import rawBirdsHtml from '../data/vantajs-birds.html?raw';
import rawTrunkHtml from '../data/vantajs-trunk.html?raw';
import rawTopologyHtml from '../data/vantajs-topology.html?raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { VisualSiblingNav } from './VisualSiblingNav';

export interface VantaViewerProps {
  shader: string;
  code?: string;
}

export const VantaViewer: React.FC<VantaViewerProps> = ({ shader, code }) => {
  const [viewMode, setViewMode] = useState<'animation' | 'code'>('animation');
  const [isRetro, setIsRetro] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const vantaMap: Record<string, string> = {
    clouds: rawCloudsHtml,
    waves: rawWavesHtml,
    cells: rawCellsHtml,
    rings: rawRingsHtml,
    halo: rawHaloHtml,
    globe: rawGlobeHtml,
    net: rawNetHtml,
    dots: rawDotsHtml,
    birds: rawBirdsHtml,
    trunk: rawTrunkHtml,
    topology: rawTopologyHtml,
  };
  const activeCode = code || vantaMap[shader] || rawCloudsHtml;

  // Hide the internal controls button inside the iframe so our standard React overlay controls handle interactivity
  const srcDoc = useMemo(() => {
    return activeCode.replace('</head>', '<style>.controls { display: none !important; }</style></head>');
  }, [activeCode]);

  useEffect(() => {
    setIsRetro(false);
  }, [shader]);

  const toggleRetro = () => {
    const nextRetro = !isRetro;
    setIsRetro(nextRetro);
    if (iframeRef.current && iframeRef.current.contentWindow) {
      const doc = iframeRef.current.contentWindow.document;
      const internalBtn = doc.getElementById('retro-btn') as HTMLButtonElement;
      if (internalBtn) {
        internalBtn.click();
      }
    }
  };

  return (
    <>
      {/* Full Screen Isolated Vanta Shader Background (Executes Three.js r134 cleanly inside srcDoc iframe) */}
      <iframe
        ref={iframeRef}
        srcDoc={srcDoc}
        className="fixed inset-0 w-full h-full border-none z-0 pointer-events-auto bg-black"
        title={`VantaJS ${shader.toUpperCase()} Shader Animation`}
      />

      {/* OBYS Navigation Bar Overlay inside Right Section */}
      <div className="absolute inset-0 z-[100] pointer-events-none flex flex-col justify-between px-edge-margin-mobile md:px-edge-margin-desktop pt-4 pb-5 dark text-on-primary">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3 pointer-events-auto">
            <a
              href="/visuals/vantajs"
              className="group inline-flex items-center justify-center w-7 h-7 border transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] bg-white text-black border-white hover:bg-black hover:text-white hover:border-black"
              title="Back to VantaJS Shaders"
            >
              <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </a>
            <h2 className="font-label-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 border bg-white text-black border-white">
              {shader.toUpperCase()}
            </h2>
          </div>

          <div className="flex gap-4 pointer-events-auto">
            <a
              href="/visuals/vantajs/about-vantajs/"
              className="bg-white text-black border border-white hover:bg-black hover:text-white hover:border-black px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer flex items-center justify-center"
            >
              About VantaJS
            </a>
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

        <div className="flex flex-col gap-3">
          {/* Retroscope Control Button */}
          {viewMode === 'animation' && (
            <div className="flex justify-end items-end pointer-events-none">
              <button
                onClick={toggleRetro}
                className="bg-white text-black border border-white hover:bg-black hover:text-white hover:border-black px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer flex items-center gap-2 pointer-events-auto"
                type="button"
              >
                <span className={`w-1.5 h-1.5 rounded-full ${isRetro ? 'bg-green-500 shadow-[0_0_6px_#22c55e]' : 'bg-current opacity-40'}`} aria-hidden="true"></span>
                <span>{isRetro ? 'Normal Mode' : 'Retroscope Mode'}</span>
              </button>
            </div>
          )}
          <VisualSiblingNav collection="vantajs" current={shader} variant="dark" />
        </div>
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
