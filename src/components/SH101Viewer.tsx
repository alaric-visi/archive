import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SH101Loader } from './SH101Loader';

export interface SH101ViewerProps {
  code?: string;
}

export const SH101Viewer: React.FC<SH101ViewerProps> = ({ code }) => {
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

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
            <div className="sh101-loader-container w-full h-[calc(100svh-81px)] flex items-center justify-center relative">
              <SH101Loader />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="hidden md:flex flex-none w-full pointer-events-auto bg-[#0f1011] relative overflow-hidden h-[calc(100svh-81px)] min-h-[600px]">
        <div className="w-full h-full flex flex-col relative z-0">
          <header className="flex items-center justify-between border-b border-white/10 px-5 py-3 shrink-0 relative z-10 bg-[#0f1011]">
            <div className="flex items-center gap-4">
            <a
              href="/creative-instruments-and-explorers" data-astro-reload
              className="group inline-flex items-center justify-center w-7 h-7 border border-white/40 hover:border-white text-white hover:bg-white hover:text-black transition-all duration-200"
              title="Back to Apps"
            >
              <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </a>
            <div>
              <h1 className="text-base font-semibold tracking-tight text-white leading-none mb-1">
                SH-101
              </h1>
              <p className="text-[11px] text-white/50 leading-none">
                Monophonic Synthesizer
              </p>
            </div>
          </div>
        </header>
          <div className="flex-1 w-full relative z-0">
            <iframe 
              srcDoc={code} 
              className="absolute inset-0 w-full h-full border-none pointer-events-auto block" 
              title="SH-101" 
              allow="autoplay; fullscreen"
            />
          </div>
        </div>
      </div>

      <div className="flex md:hidden flex-col items-center justify-center w-full h-[calc(100svh-81px)] bg-primary text-center px-6 gap-8 overflow-hidden relative z-50 pointer-events-auto">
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
          
          <div>
              <a 
                  href="/creative-instruments-and-explorers" data-astro-reload
                  className="group relative inline-flex items-center gap-2.5 px-4 py-2 text-[11px] font-label-mono font-medium tracking-widest uppercase bg-transparent text-on-primary border border-on-primary/40 hover:border-on-primary hover:bg-on-primary hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
              >
                  <span className="w-1 h-1 rounded-full bg-on-primary/60 group-hover:bg-primary transition-colors"></span>
                  RETURN TO APPS
              </a>
          </div>
      </div>
    </>
  );
};
