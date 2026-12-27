import React, { useEffect, useRef, useState } from 'react';
import { Scene3DLoader } from './Scene3DLoader';
import { VisualSiblingNav } from './VisualSiblingNav';

export type Scene3DSlug =
  | 'pip'
  | 'great-white'
  | 'canyon-run'
  | 'borg-diamond'
  | 't-6-jedi-shuttle'
  | 'n-1-starfighter'
  | 'clawdia';

interface Scene3DMeta {
  index: string;
  title: string;
  iframeTitle: string;
  subtitle: string;
  githubUrl: string;
  accent: string;
  darkOnly: boolean;
  darkBackdrop: string;
  lightBackdrop: string;
}

const sceneRegistry: Record<Scene3DSlug, Scene3DMeta> = {
  pip: {
    index: '01',
    title: 'PIP',
    iframeTitle: 'Pip 3D Scene',
    subtitle: 'Generating pufferfish aquarium, caustics & puff physics',
    githubUrl: 'https://github.com/alaric-visi/pip-a-very-round-little-fish',
    accent: '#38bdf8',
    darkOnly: false,
    darkBackdrop: '#06131c',
    lightBackdrop: '#e8f4f8',
  },
  'great-white': {
    index: '02',
    title: 'GREAT WHITE',
    iframeTitle: 'Great White 3D Scene',
    subtitle: 'Generating kelp forest, pelagic light & shark kinematics',
    githubUrl: 'https://github.com/alaric-visi/great-white',
    accent: '#2dd4bf',
    darkOnly: false,
    darkBackdrop: '#051218',
    lightBackdrop: '#e4eff2',
  },
  'canyon-run': {
    index: '03',
    title: 'CANYON RUN',
    iframeTitle: 'Canyon Run 3D Scene',
    subtitle: 'Generating desert mesa circuit, courier hull & synth soundtrack',
    githubUrl: 'https://github.com/alaric-visi/wayfarer-canyon-run',
    accent: '#e89b48',
    darkOnly: false,
    darkBackdrop: '#15130f',
    lightBackdrop: '#e6dccd',
  },
  'borg-diamond': {
    index: '04',
    title: 'BORG DIAMOND',
    iframeTitle: 'Borg Diamond 3D Scene',
    subtitle: 'Generating faceted hull, emerald plasma & 172 BPM audio engine',
    githubUrl: 'https://github.com/alaric-visi/borg-diamond',
    accent: '#34d399',
    darkOnly: true,
    darkBackdrop: '#020403',
    lightBackdrop: '#020403',
  },
  't-6-jedi-shuttle': {
    index: '05',
    title: 'T-6 JEDI SHUTTLE',
    iframeTitle: 'T-6 Jedi Shuttle 3D Scene',
    subtitle: 'Generating rotating wing, ring-gear cutaway & cabin interior',
    githubUrl: 'https://github.com/alaric-visi/t-6-jedi-shuttle',
    accent: '#e05a47',
    darkOnly: true,
    darkBackdrop: '#0d1014',
    lightBackdrop: '#0d1014',
  },
  'n-1-starfighter': {
    index: '06',
    title: 'N-1 STARFIGHTER',
    iframeTitle: 'N-1 Starfighter 3D Scene',
    subtitle: 'Generating Naboo hull, twin turbines & chrome reflections',
    githubUrl: 'https://github.com/alaric-visi/n-1-starfighter',
    accent: '#f5c542',
    darkOnly: true,
    darkBackdrop: '#0d1014',
    lightBackdrop: '#0d1014',
  },
  clawdia: {
    index: '07',
    title: 'CLAWDIA',
    iframeTitle: 'Clawdia 3D Scene',
    subtitle: 'Generating coral reef, snappy claws & tetrapod walking gait',
    githubUrl: 'https://github.com/alaric-visi/clawdia-a-snappy-little-lobster',
    accent: '#fb7185',
    darkOnly: false,
    darkBackdrop: '#07131a',
    lightBackdrop: '#e8f2f5',
  },
};

export interface Scene3DViewerProps {
  slug: Scene3DSlug;
}

const isDocumentFullscreen = () =>
  typeof document !== 'undefined' &&
  !!(document.fullscreenElement || (document as any).webkitFullscreenElement);

export const Scene3DViewer: React.FC<Scene3DViewerProps> = ({ slug }) => {
  const data = sceneRegistry[slug];
  const pieceUrl = `/pieces/3d-scenes/${slug}/index.html`;

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(isDocumentFullscreen);
  const [isReady, setIsReady] = useState(false);
  const [isDark, setIsDark] = useState(() =>
    data.darkOnly || (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')),
  );

  const syncIframeTheme = () => {
    if (data.darkOnly) return;
    try {
      const dark = document.documentElement.classList.contains('dark');
      const doc = iframeRef.current?.contentDocument;
      if (doc?.documentElement) {
        doc.documentElement.dataset.theme = dark ? 'dark' : 'light';
      }
    } catch {
      // Ignore cross-origin or unmounted iframe access
    }
  };

  useEffect(() => {
    setIsReady(false);
    const fallbackTimer = window.setTimeout(() => setIsReady(true), 12000);
    return () => window.clearTimeout(fallbackTimer);
  }, [pieceUrl]);

  useEffect(() => {
    const onFullscreenChange = () => {
      const active = isDocumentFullscreen();
      setIsFullscreen(active);
      document.documentElement.classList.toggle('scene3d-fullscreen', active);
    };
    onFullscreenChange();
    document.addEventListener('fullscreenchange', onFullscreenChange);
    document.addEventListener('webkitfullscreenchange', onFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', onFullscreenChange);
    };
  }, []);

  useEffect(() => {
    if (data.darkOnly || typeof window === 'undefined') return;
    const checkDark = () => document.documentElement.classList.contains('dark');
    setIsDark(checkDark());
    syncIframeTheme();

    const observer = new MutationObserver(() => {
      setIsDark(checkDark());
      syncIframeTheme();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, [data.darkOnly]);

  const handleIframeLoad = () => {
    syncIframeTheme();
    const win = iframeRef.current?.contentWindow;
    if (!win) {
      setIsReady(true);
      return;
    }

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

  const toggleFullscreen = () => {
    const root = document.documentElement;
    if (!isDocumentFullscreen()) {
      root.classList.add('scene3d-fullscreen');
      const req = root.requestFullscreen?.() || (root as any).webkitRequestFullscreen?.();
      if (req && typeof req.catch === 'function') {
        req.catch(() => root.classList.remove('scene3d-fullscreen'));
      }
    } else {
      document.exitFullscreen?.() || (document as any).webkitExitFullscreen?.();
    }
  };

  const backdrop = data.darkOnly || isDark ? data.darkBackdrop : data.lightBackdrop;

  const backButtonClass = data.darkOnly
    ? 'group inline-flex items-center justify-center w-7 h-7 border transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] bg-white text-black border-white hover:bg-black hover:text-white hover:border-black'
    : 'group inline-flex items-center justify-center w-7 h-7 border transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] bg-transparent text-primary dark:text-on-primary border-primary dark:border-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary';

  const titleClass = data.darkOnly
    ? 'font-label-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 border bg-white text-black border-white'
    : 'font-label-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 border bg-transparent text-primary dark:text-on-primary border-primary dark:border-on-primary';

  const actionButtonClass = data.darkOnly
    ? 'bg-white text-black border border-white hover:bg-black hover:text-white hover:border-black px-3 sm:px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer'
    : 'bg-transparent text-primary dark:text-on-primary border border-primary dark:border-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary px-3 sm:px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer';

  return (
    <div
      className={`fixed inset-0 w-full h-full ${isFullscreen ? 'z-[60]' : ''}`}
      style={{ backgroundColor: backdrop }}
    >
      <Scene3DLoader
        slug={slug}
        title={data.title}
        index={data.index}
        subtitle={data.subtitle}
        accent={data.accent}
        backdrop={backdrop}
        light={!data.darkOnly && !isDark}
        visible={!isReady}
      />

      {/* Full Screen Isolated 3D Scene */}
      <iframe
        key={pieceUrl}
        ref={iframeRef}
        src={pieceUrl}
        onLoad={handleIframeLoad}
        className={`absolute inset-0 w-full h-full border-none z-0 pointer-events-auto transition-opacity duration-500 ${isReady ? 'opacity-100' : 'opacity-0'}`}
        style={{ backgroundColor: backdrop }}
        allow="autoplay; fullscreen"
        title={data.iframeTitle}
      />

      {/* Navigation Bar Overlay */}
      <div
        className={`absolute inset-0 z-[100] pointer-events-none flex flex-col justify-between px-edge-margin-mobile md:px-edge-margin-desktop ${isFullscreen ? 'pt-4' : 'pt-[97px]'} pb-5 ${data.darkOnly ? 'dark text-on-primary' : 'dark:text-on-primary text-primary'}`}
      >
        <div className="flex justify-between items-center gap-2">
          <div className="flex items-center gap-3 pointer-events-auto">
            <a
              href="/visuals/3d-scenes"
              className={backButtonClass}
              title="Back to 3D Scenes"
            >
              <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </a>
            <h2 className={titleClass}>{data.title}</h2>
          </div>

          <div className="flex gap-2 sm:gap-3 pointer-events-auto">
            <button
              type="button"
              onClick={toggleFullscreen}
              className={actionButtonClass}
            >
              {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            </button>
            <a
              href={data.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={actionButtonClass}
            >
              GitHub
            </a>
          </div>
        </div>
        <VisualSiblingNav
          collection="3d-scenes"
          current={slug}
          variant={data.darkOnly ? 'dark' : undefined}
        />
      </div>
    </div>
  );
};
