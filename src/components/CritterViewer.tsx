import React from 'react';
import { VisualSiblingNav } from './VisualSiblingNav';

export interface CritterViewerProps {
  critter: string;
}

const critterRegistry: Record<string, { title: string; backdrop: string }> = {
  locust: { title: 'LOCUST', backdrop: '#000000' },
  butterfly: { title: 'BUTTERFLY', backdrop: '#000000' },
  cockroach: { title: 'COCKROACH', backdrop: '#0d0a08' },
  spider: { title: 'SPIDER', backdrop: '#000000' },
  scorpion: { title: 'SCORPION', backdrop: '#02030a' },
  dragon: { title: 'DRAGON', backdrop: '#1a1420' },
  'brazilian-treehopper': { title: 'BRAZILIAN TREEHOPPER', backdrop: '#000000' },
  tardigrade: { title: 'TARDIGRADE', backdrop: '#000000' },
  diatoms: { title: 'DIATOMS', backdrop: '#020a16' },
  bumblebee: { title: 'BUMBLEBEE', backdrop: '#050302' },
  wasp: { title: 'WASP', backdrop: '#05070d' },
  'hammerhead-worm': { title: 'HAMMERHEAD WORM', backdrop: '#020305' },
  'giraffe-weevil': { title: 'GIRAFFE WEEVIL', backdrop: '#000000' },
  'trilobite-beetle': { title: 'TRILOBITE BEETLE', backdrop: '#000000' },
};

export const CritterViewer: React.FC<CritterViewerProps> = ({ critter }) => {
  const slug = critter in critterRegistry ? critter : 'locust';
  const data = critterRegistry[slug];
  const pieceUrl = `/pieces/critter-models-02/${slug}/index.html`;
  const githubUrl = `https://github.com/alaric-visi/3d-critters/tree/main/${slug}`;

  return (
    <div className="absolute inset-0 z-10 dark text-on-primary">
      <div className="absolute top-4 inset-x-0 px-edge-margin-mobile md:px-edge-margin-desktop z-[100] flex justify-between items-center pointer-events-none">
        <div className="flex items-center gap-3 pointer-events-auto">
          <a
            href="/visuals/critter-models-02"
            className="group inline-flex items-center justify-center w-7 h-7 border transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] bg-white text-black border-white hover:bg-black hover:text-white hover:border-black"
            title="Back to Critter Models"
          >
            <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </a>
          <h2 className="font-label-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 border bg-white text-black border-white">
            {data.title}
          </h2>
        </div>
        <div className="flex gap-4 pointer-events-auto">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-black border border-white hover:bg-black hover:text-white hover:border-black px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer"
          >
            GitHub
          </a>
        </div>
      </div>
      <div className="absolute bottom-5 inset-x-0 px-edge-margin-mobile md:px-edge-margin-desktop z-[100] pointer-events-none">
        <VisualSiblingNav collection="critter-models-02" current={slug} variant="dark" />
      </div>
      <iframe
        key={pieceUrl}
        src={pieceUrl}
        className="fixed inset-0 w-full h-full border-none z-0 pointer-events-auto"
        style={{ backgroundColor: data.backdrop }}
        allow="autoplay; fullscreen"
        title={`${data.title} 3D Model`}
      />
    </div>
  );
};
