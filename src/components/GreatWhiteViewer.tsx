import React, { useEffect, useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { GreatWhiteLoader } from './GreatWhiteLoader';
import { VisualSiblingNav } from './VisualSiblingNav';
import rawGreatWhiteHtml from '../data/great-white.html?raw';

export interface GreatWhiteViewerProps {
  code?: string;
}

export const GreatWhiteViewer: React.FC<GreatWhiteViewerProps> = ({ code }) => {
  const [showLoader, setShowLoader] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [viewMode, setViewMode] = useState<'animation' | 'code'>('animation');
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!(document.fullscreenElement || (document as any).webkitFullscreenElement));
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 4000);
    
    return () => clearTimeout(timer);
  }, []);

  const activeCode = code || rawGreatWhiteHtml;

  const srcDoc = useMemo(() => {
    const injectedCss = `<style>
      @media (min-width: 768px) {
        .bar { padding-left: 80px !important; padding-right: 80px !important; padding-bottom: 44px !important; }
        .hint { margin-bottom: 38px !important; }
      }
    </style>`;
    return activeCode.replace('</head>', `${injectedCss}</head>`);
  }, [activeCode]);

  return (
    <>
      <AnimatePresence>
        {showLoader && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0 z-[1000] flex items-center justify-center pointer-events-none"
          >
            <div className="w-full h-full flex items-center justify-center relative">
              <GreatWhiteLoader />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div ref={containerRef} className="hidden md:flex flex-none w-full pointer-events-auto bg-background relative overflow-hidden selection:bg-foreground selection:text-background h-[calc(100svh-81px)] min-h-[600px]">
        <div className="w-full bg-primary/20 backdrop-blur-sm border-t border-primary/5 dark:border-on-primary/5 overflow-hidden h-full flex flex-col text-foreground relative">
          <header className="absolute top-0 left-0 w-full z-30 flex items-center justify-between border-b border-primary/10 dark:border-on-primary/10 bg-surface-container-low/50 dark:bg-[oklch(0.18_0.02_250)]/50 backdrop-blur-md px-edge-margin-mobile md:px-edge-margin-desktop py-3 pointer-events-auto">
            <div className="flex items-center gap-4">
              <a
                href="/visuals/3d-scenes"
                className="group inline-flex items-center justify-center w-7 h-7 border border-primary/20 dark:border-primary/40 hover:border-primary dark:hover:border-primary text-primary dark:text-primary hover:bg-primary dark:hover:bg-primary hover:text-on-primary dark:hover:text-on-primary transition-all duration-200"
                title="Back to 3D Scenes"
              >
                <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </a>
              <div>
                <h2 className="text-base font-semibold tracking-tight text-primary dark:text-primary leading-none mb-1 drop-shadow-sm">
                  Great White
                </h2>
                <p className="text-[11px] text-primary/80 dark:text-primary/80 leading-none drop-shadow-sm">
                  Interactive Great White Shark Demo.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {viewMode === 'code' && (
                <button
                  onClick={() => navigator.clipboard.writeText(activeCode)}
                  className="px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] border bg-transparent text-primary border-primary hover:bg-primary hover:text-on-primary dark:text-primary dark:border-primary dark:hover:bg-primary dark:hover:text-on-primary flex items-center justify-center"
                >
                  Copy
                </button>
              )}
              <button
                onClick={() => setViewMode((v) => (v === 'animation' ? 'code' : 'animation'))}
                className="px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] border bg-transparent text-primary border-primary hover:bg-primary hover:text-on-primary dark:text-primary dark:border-primary dark:hover:bg-primary dark:hover:text-on-primary flex items-center justify-center"
              >
                {viewMode === 'animation' ? 'View Code' : 'Hide Code'}
              </button>
              <button 
                onClick={() => {
                  if (containerRef.current) {
                    if (!document.fullscreenElement && !(document as any).webkitFullscreenElement) {
                      containerRef.current.requestFullscreen?.() || (containerRef.current as any).webkitRequestFullscreen?.();
                    } else {
                      document.exitFullscreen?.() || (document as any).webkitExitFullscreen?.();
                    }
                  }
                }}
                className="px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] border bg-transparent text-primary border-primary hover:bg-primary hover:text-on-primary dark:text-primary dark:border-primary dark:hover:bg-primary dark:hover:text-on-primary flex items-center justify-center"
              >
               {isFullscreen ? 'Close Fullscreen' : 'Fullscreen'}
              </button>
            </div>
          </header>
          <div className="flex-1 w-full relative">
            <iframe
              ref={iframeRef}
              srcDoc={srcDoc}
              className="absolute inset-0 w-full h-full border-none z-0 pointer-events-auto bg-surface-container-lowest dark:bg-primary"
              allow="autoplay; fullscreen"
              title="Great White"
            />
            {viewMode === 'code' && (
              <div className="absolute inset-0 pt-16 px-edge-margin-mobile md:px-edge-margin-desktop pb-24 z-20 pointer-events-auto bg-[#121212]/90 backdrop-blur-lg overflow-hidden">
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
            <div className="absolute bottom-5 inset-x-0 px-edge-margin-mobile md:px-edge-margin-desktop z-30 pointer-events-none">
              <VisualSiblingNav collection="3d-scenes" current="great-white" />
            </div>
          </div>
        </div>
      </div>
      {/* Mobile Breakpoint Message */}
      <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex md:hidden flex-col items-center justify-center w-full min-h-[calc(100svh-81px)] bg-primary text-center px-6 py-24 gap-8 overflow-hidden relative z-50 pointer-events-auto"
      >
          <div className="flex justify-between text-secondary-fixed font-label-mono text-[14px] uppercase tracking-widest w-full max-w-sm">
              <span>Notice</span>
              <span>Viewport Too Small</span>
          </div>
          
          <h2 className="font-display text-[clamp(2.5rem,10vw,4rem)] leading-[0.9] tracking-tighter uppercase text-on-primary font-extrabold m-0 glitch-text" data-splitting="">
              Access Denied
          </h2>
          
          <div className="flex flex-col gap-2 items-center justify-center">
              <p className="font-body text-[clamp(0.875rem,1.3vw,1rem)] leading-[1.4] text-on-primary max-w-[40ch] m-0 glitch-text" data-splitting="">
                  This application requires a larger viewport.
              </p>
              <p className="font-body text-[clamp(0.875rem,1.3vw,1rem)] leading-[1.4] text-on-primary max-w-[40ch] m-0 glitch-text" data-splitting="">
                  Please try again on a computer.
              </p>
          </div>
      </motion.div>
    </>
  );
};
