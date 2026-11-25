import React, { useState, useRef } from 'react';
import rawCritter01WireframeSpiderHtml from '../data/critter01-wireframe-spider.html?raw';
import rawCritter01WireframeFlyHtml from '../data/critter01-wireframe-fly.html?raw';
import rawCritter01WireframeScorpionHtml from '../data/critter01-wireframe-scorpion.html?raw';
import rawCritter01WireframeMosquitoHtml from '../data/critter01-wireframe-mosquito.html?raw';
import rawCritter01WireframeBeeHtml from '../data/critter01-wireframe-bee.html?raw';
import rawCritter01WireframeButterflyHtml from '../data/critter01-wireframe-butterfly.html?raw';
import rawCritter01WireframeLocustHtml from '../data/critter01-wireframe-locust.html?raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { VisualSiblingNav } from './VisualSiblingNav';

export interface Critter01ViewerProps {
  item: string;
  code?: string;
}

export const Critter01Viewer: React.FC<Critter01ViewerProps> = ({ item, code }) => {
  const [viewMode, setViewMode] = useState<'animation' | 'code'>('animation');
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const map: Record<string, string> = {
    'wireframe-spider': rawCritter01WireframeSpiderHtml,
    'wireframe-fly': rawCritter01WireframeFlyHtml,
    'wireframe-scorpion': rawCritter01WireframeScorpionHtml,
    'wireframe-mosquito': rawCritter01WireframeMosquitoHtml,
    'wireframe-bee': rawCritter01WireframeBeeHtml,
    'wireframe-butterfly': rawCritter01WireframeButterflyHtml,
    'wireframe-locust': rawCritter01WireframeLocustHtml,
  };
  const activeCode = code || map[item] || rawCritter01WireframeSpiderHtml;

  return (
    <div className="absolute inset-0 z-10">
      <div className="absolute top-4 inset-x-0 px-edge-margin-mobile md:px-edge-margin-desktop z-[100] flex justify-between items-center pointer-events-none">
        <div className="flex items-center gap-3 pointer-events-auto">
          <a
            href="/visuals/critter-models-01"
            className="group inline-flex items-center justify-center w-7 h-7 border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary text-primary dark:text-on-primary bg-background dark:bg-neutral-950 hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
            title="Back to Critter Models 01"
          >
            <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </a>
          <h2 className="font-label-mono text-[10px] font-bold uppercase text-primary dark:text-on-primary tracking-widest">
            {item.toUpperCase().replace('-', ' ')}
          </h2>
        </div>
        <div className="flex gap-4 pointer-events-auto">
          <a 
            href="/visuals/critter-models-01/about-mesh-insects/"
            className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-black dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer flex items-center justify-center"
          >
            About Mesh Insects
          </a>
          {viewMode === 'code' && (
            <button 
              onClick={() => navigator.clipboard.writeText(activeCode)}
              className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-black dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer"
            >
              Copy
            </button>
          )}
          <button 
            onClick={() => setViewMode(v => v === 'animation' ? 'code' : 'animation')}
            className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-black dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer"
          >
            {viewMode === 'animation' ? 'View Code' : 'View Animation'}
          </button>
        </div>
      </div>
      <div className="absolute bottom-5 inset-x-0 px-edge-margin-mobile md:px-edge-margin-desktop z-[100] pointer-events-none">
        <VisualSiblingNav collection="critter-models-01" current={item} />
      </div>
      {viewMode === 'animation' ? (
        <iframe
          ref={iframeRef}
          srcDoc={activeCode}
          className="fixed inset-0 w-full h-full border-none bg-transparent pointer-events-auto z-0"
          title={`Critter Models 01 ${item.toUpperCase().replace('-', ' ')} WebGL`}
        />
      ) : (
        <div className="w-full h-full pt-16 px-edge-margin-mobile md:px-edge-margin-desktop pb-20 relative z-30 pointer-events-auto overflow-hidden">
          <div className="w-full h-full overflow-y-auto overflow-x-hidden font-label-mono text-[10px]">
            <SyntaxHighlighter
              language="html"
              style={vscDarkPlus}
              showLineNumbers={true}
              wrapLines={true}
              wrapLongLines={true}
              customStyle={{
                backgroundColor: 'transparent',
                background: 'transparent',
                padding: '1rem',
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
