import React, { useEffect, useRef, useState } from 'react';
import { CritterLoader } from './CritterLoader';
import { VisualSiblingNav } from './VisualSiblingNav';

export interface CritterViewerProps {
  critter: string;
}

interface CritterMeta {
  index: string;
  title: string;
  subtitle: string;
  accent: string;
  backdrop: string;
}

const critterRegistry: Record<string, CritterMeta> = {
  locust: {
    index: '01',
    title: 'LOCUST',
    subtitle: 'Generating sandy terrain, hind legs & fan-folded wings',
    accent: '#c8a855',
    backdrop: '#0b0a08',
  },
  butterfly: {
    index: '02',
    title: 'BUTTERFLY',
    subtitle: 'Generating iridescent wing scales & coneflower',
    accent: '#4fd8ff',
    backdrop: '#070a10',
  },
  cockroach: {
    index: '03',
    title: 'COCKROACH',
    subtitle: 'Generating chitin carapace & worn ceramic tile',
    accent: '#c97b42',
    backdrop: '#0d0a08',
  },
  'brazilian-treehopper': {
    index: '04',
    title: 'BRAZILIAN TREEHOPPER',
    subtitle: 'Generating pronotum globes & plant stem',
    accent: '#7cd964',
    backdrop: '#060c07',
  },
  bumblebee: {
    index: '05',
    title: 'BUMBLEBEE',
    subtitle: 'Generating fur pile, mossy nest & honey pots',
    accent: '#ffc21a',
    backdrop: '#050302',
  },
  wasp: {
    index: '06',
    title: 'WASP',
    subtitle: 'Generating banded abdomen & weathered fence',
    accent: '#f5c731',
    backdrop: '#05070d',
  },
  'giraffe-weevil': {
    index: '07',
    title: 'GIRAFFE WEEVIL',
    subtitle: 'Generating elongated neck & rolled leaf cradle',
    accent: '#e05a3a',
    backdrop: '#090b08',
  },
  'trilobite-beetle': {
    index: '08',
    title: 'TRILOBITE BEETLE',
    subtitle: 'Generating armoured plates & mossy log',
    accent: '#d4863c',
    backdrop: '#080a06',
  },
  spider: {
    index: '09',
    title: 'SPIDER',
    subtitle: 'Weaving reactive orb web & silk strands',
    accent: '#d8e4ff',
    backdrop: '#05070c',
  },
  scorpion: {
    index: '10',
    title: 'SCORPION',
    subtitle: 'Generating moonlit clay pan & articulated stinger',
    accent: '#7c9eff',
    backdrop: '#02030a',
  },
  tardigrade: {
    index: '11',
    title: 'TARDIGRADE',
    subtitle: 'Generating dark-field optics & moss leaf',
    accent: '#7de2d1',
    backdrop: '#04090a',
  },
  diatoms: {
    index: '12',
    title: 'DIATOMS',
    subtitle: 'Generating silica frustules & sunlit ocean drift',
    accent: '#49c6ff',
    backdrop: '#020a16',
  },
  'hammerhead-worm': {
    index: '13',
    title: 'HAMMERHEAD WORM',
    subtitle: 'Generating rain-soaked garden bed & sheen shaders',
    accent: '#d6a44b',
    backdrop: '#020305',
  },
  dragon: {
    index: '14',
    title: 'DRAGON',
    subtitle: 'Generating rock pinnacle, cloud sea & wing rig',
    accent: '#ff7b47',
    backdrop: '#1a1420',
  },
};

export const CritterViewer: React.FC<CritterViewerProps> = ({ critter }) => {
  const slug = critter in critterRegistry ? critter : 'locust';
  const data = critterRegistry[slug];
  const pieceUrl = `/pieces/critter-models-02/${slug}/index.html`;
  const githubUrl = `https://github.com/alaric-visi/3d-critters/tree/main/${slug}`;

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setIsReady(false);
    // Safety fallback so the loader can never stay stuck if an animation frame is throttled
    const fallbackTimer = window.setTimeout(() => setIsReady(true), 12000);
    return () => window.clearTimeout(fallbackTimer);
  }, [pieceUrl]);

  const handleIframeLoad = () => {
    const win = iframeRef.current?.contentWindow;
    if (!win) {
      setIsReady(true);
      return;
    }

    // Wait two frames inside the iframe so procedural mesh/texture init + first WebGL draw complete
    // before fading the loading overlay out.
    let cancelled = false;
    const finish = () => {
      if (!cancelled) setIsReady(true);
    };

    try {
      win.requestAnimationFrame(() => {
        win.requestAnimationFrame(finish);
      });
    } catch {
      window.setTimeout(finish, 300);
    }

    return () => {
      cancelled = true;
    };
  };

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

      <CritterLoader
        slug={slug}
        title={data.title}
        index={data.index}
        subtitle={data.subtitle}
        accent={data.accent}
        backdrop={data.backdrop}
        visible={!isReady}
      />

      <iframe
        key={pieceUrl}
        ref={iframeRef}
        src={pieceUrl}
        onLoad={handleIframeLoad}
        className={`fixed inset-0 w-full h-full border-none z-0 pointer-events-auto transition-opacity duration-500 ${isReady ? 'opacity-100' : 'opacity-0'}`}
        style={{ backgroundColor: data.backdrop }}
        allow="autoplay; fullscreen"
        title={`${data.title} 3D Model`}
      />
    </div>
  );
};
