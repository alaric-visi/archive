import React, { useState, useEffect } from 'react';
import rawBinauralHtml from '../data/binaural-protocol.html?raw';

export interface BinauralViewerProps {
  code?: string;
}

export const BinauralViewer: React.FC<BinauralViewerProps> = ({ code }) => {
  const [isMenuHidden, setIsMenuHidden] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const sessionOverride = sessionStorage.getItem('binaural_app_menu_interacted');
      if (sessionOverride) {
        setIsMenuHidden(localStorage.getItem('obys_archive_menu_hidden') === 'true');
      }
    }
  }, []);

  useEffect(() => {
    const handleSync = () => {
      if (typeof window !== 'undefined') {
        const sessionOverride = sessionStorage.getItem('binaural_app_menu_interacted');
        if (!sessionOverride) {
          setIsMenuHidden(true);
        } else {
          setIsMenuHidden(localStorage.getItem('obys_archive_menu_hidden') === 'true');
        }
      }
    };

    handleSync();
    window.addEventListener('archive-menu-toggle', handleSync);
    window.addEventListener('astro:page-load', handleSync);
    return () => {
      window.removeEventListener('archive-menu-toggle', handleSync);
      window.removeEventListener('astro:page-load', handleSync);
    };
  }, []);

  const activeCode = code || rawBinauralHtml;

  return (
    <>
      {/* Animated Full Screen Isolated Binaural Protocol App Background */}
      <iframe
        srcDoc={activeCode}
        className={`fixed top-0 bottom-0 right-0 ${
          isMenuHidden ? 'left-0 w-full' : 'left-0 md:left-[30%] w-full md:w-[70%]'
        } h-full border-none z-0 pointer-events-auto bg-surface-container-lowest dark:bg-primary transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]`}
        allow="autoplay; microphone; fullscreen"
        title="Acoustic Binaural Protocol v2.0"
      />

      {/* OBYS Navigation Overlay: Slides seamlessly across viewport with menu toggle */}
      <div className={`fixed top-0 pt-[135px] bottom-0 right-0 ${
        isMenuHidden ? 'left-0 w-full' : 'left-0 md:left-[30%] w-full md:w-[70%]'
      } z-[100] pointer-events-none flex flex-col justify-between px-8 md:px-12 pb-8 text-primary dark:text-on-primary transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]`}>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3 pointer-events-auto">
            <a
              href="/notes/binaural-protocol"
              onClick={() => {
                if (typeof window !== 'undefined') {
                  localStorage.setItem('obys_archive_menu_hidden', 'false');
                  sessionStorage.removeItem('binaural_app_menu_interacted');
                  window.dispatchEvent(new Event('archive-menu-toggle'));
                }
              }}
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
            <a 
              href="/notes/binaural-protocol/about-binaural-protocol/"
              className="px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] border bg-transparent text-primary border-primary hover:bg-primary hover:text-on-primary dark:text-on-primary dark:border-on-primary dark:hover:bg-on-primary dark:hover:text-primary flex items-center justify-center bg-surface-container-lowest dark:bg-primary"
            >
              About
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
