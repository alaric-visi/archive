import React, { useState, useEffect } from 'react';
import rawRobohashHtml from '../data/tools-robohash.html?raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

export interface ToolsViewerProps {
  item: string;
  code?: string;
}

const RobohashApp = () => {
  const [images, setImages] = useState<number[]>([]);

  const generateImages = () => {
    const newImages = Array.from({ length: 10 }, () => Math.floor(Math.random() * 1000000));
    setImages(newImages);
  };

  useEffect(() => {
    generateImages();
  }, []);

  return (
    <div className="w-full mt-12 animate-fade-in">
      <header className="mb-10 text-left">
        <p className="text-body-lg text-secondary dark:text-secondary-fixed max-w-2xl leading-relaxed">
          Generate unique robot avatars instantly. Each robot is created from a hash of random data, ensuring no two are alike.
        </p>
      </header>

      <main>
        <div className="flex justify-start mb-8">
          <button 
            onClick={generateImages}
            className="group relative inline-flex items-center gap-2.5 px-6 py-3 text-[11px] font-label-mono font-medium tracking-widest uppercase bg-transparent text-primary dark:text-on-primary border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary/60 dark:bg-on-primary/60 group-hover:bg-on-primary dark:group-hover:bg-primary transition-colors"></span>
            Generate New Robots
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mb-12">
          {images.map((num, i) => (
            <div 
              key={`${num}-${i}`}
              className="w-full aspect-square bg-surface-container-low dark:bg-surface-container-high rounded-2xl flex items-center justify-center overflow-hidden border border-primary/10 dark:border-on-primary/10 hover:border-primary/40 dark:hover:border-on-primary/40 transition-colors"
            >
              <img 
                src={`https://robohash.org/set_set2/bgset_bg1/${num}?size=300x300`} 
                alt={`Robohash ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement!.innerHTML = '<div class="text-error font-medium text-xs font-label-mono">ERROR</div>';
                }}
              />
            </div>
          ))}
        </div>
      </main>

      <footer>
        <div className="flex justify-start pt-6 border-t border-primary/20 dark:border-on-primary/20">
          <a href="https://robohash.org/" target="_blank" rel="noopener noreferrer" 
             className="group relative inline-flex items-center gap-2 px-4 py-2 text-[10px] font-label-mono font-medium tracking-widest uppercase bg-transparent text-primary dark:text-on-primary border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
            Powered by Robohash
          </a>
        </div>
      </footer>
    </div>
  );
};

export const ToolsViewer: React.FC<ToolsViewerProps> = ({ item, code }) => {
  const [viewMode, setViewMode] = useState<'app' | 'code'>('app');

  const map: Record<string, string> = {
    'robohash': rawRobohashHtml,
  };
  const activeCode = code || map[item] || rawRobohashHtml;

  return (
    <div className="w-full flex flex-col relative z-10">
      <div className="flex justify-between items-center mb-8 pb-4 border-b border-primary/20 dark:border-outline-variant">
        <div className="flex items-center gap-3">
          <a
            href="/notes/tools"
            className="group inline-flex items-center justify-center w-7 h-7 border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary text-primary dark:text-on-primary bg-background dark:bg-neutral-950 hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
            title="Back to Tools"
          >
            <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </a>
          <h2 className="font-label-mono text-[10px] font-bold uppercase text-primary dark:text-on-primary tracking-widest">
            {item.toUpperCase().replace('-', ' ')}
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
      
      {viewMode === 'app' ? (
        item === 'robohash' && <RobohashApp />
      ) : (
        <div className="w-full bg-neutral-100 dark:bg-neutral-900 overflow-hidden rounded-md border border-primary/20 dark:border-on-primary/20">
          <div className="w-full overflow-x-auto font-label-mono text-[10px] p-4">
            <SyntaxHighlighter
              language="html"
              style={vscDarkPlus}
              showLineNumbers={true}
              wrapLines={true}
              wrapLongLines={true}
              customStyle={{
                backgroundColor: 'transparent',
                background: 'transparent',
                padding: 0,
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
    </div>
  );
};
