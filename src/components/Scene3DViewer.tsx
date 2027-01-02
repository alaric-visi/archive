import React, { useEffect, useRef } from 'react';
import { getVisualPiece } from '../data/visualPieces';
import { useFirstFrame } from '../hooks/useFirstFrame';
import { useIsDark } from '../hooks/useIsDark';
import { GitHubAction } from './PieceBar';
import { Scene3DLoader } from './Scene3DLoader';
import { VisualOverlay } from './VisualOverlay';

interface Scene {
  /** Shown while it loads. */
  subtitle: string;
  github: string;
  accent: string;
  backdrop: { dark: string; light: string };
}

const scenes: Record<string, Scene> = {
  pip: {
    subtitle: 'Generating pufferfish aquarium, caustics & puff physics',
    github: 'https://github.com/alaric-visi/pip-a-very-round-little-fish',
    accent: '#38bdf8',
    backdrop: { dark: '#06131c', light: '#e8f4f8' },
  },
  'great-white': {
    subtitle: 'Generating kelp forest, pelagic light & shark kinematics',
    github: 'https://github.com/alaric-visi/great-white',
    accent: '#2dd4bf',
    backdrop: { dark: '#051218', light: '#e4eff2' },
  },
  'canyon-run': {
    subtitle: 'Generating desert mesa circuit, courier hull & synth soundtrack',
    github: 'https://github.com/alaric-visi/wayfarer-canyon-run',
    accent: '#e89b48',
    backdrop: { dark: '#15130f', light: '#e6dccd' },
  },
  'borg-diamond': {
    subtitle: 'Generating faceted hull, emerald plasma & 172 BPM audio engine',
    github: 'https://github.com/alaric-visi/borg-diamond',
    accent: '#34d399',
    backdrop: { dark: '#020403', light: '#020403' },
  },
  't-6-jedi-shuttle': {
    subtitle: 'Generating rotating wing, ring-gear cutaway & cabin interior',
    github: 'https://github.com/alaric-visi/t-6-jedi-shuttle',
    accent: '#e05a47',
    backdrop: { dark: '#0d1014', light: '#0d1014' },
  },
  'n-1-starfighter': {
    subtitle: 'Generating Naboo hull, twin turbines & chrome reflections',
    github: 'https://github.com/alaric-visi/n-1-starfighter',
    accent: '#f5c542',
    backdrop: { dark: '#0d1014', light: '#0d1014' },
  },
  clawdia: {
    subtitle: 'Generating coral reef, snappy claws & tetrapod walking gait',
    github: 'https://github.com/alaric-visi/clawdia-a-snappy-little-lobster',
    accent: '#fb7185',
    backdrop: { dark: '#07131a', light: '#e8f2f5' },
  },
};

/** A 3D scene, behind its loading screen until it has drawn. */
export const Scene3DViewer: React.FC<{ slug: string }> = ({ slug }) => {
  const { subtitle, github, accent, backdrop } = scenes[slug];
  const { heading, number, url, darkPage } = getVisualPiece('3d-scenes', slug);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const { isReady, onLoad } = useFirstFrame(frameRef);
  const isSiteDark = useIsDark();
  const theme = darkPage || isSiteDark ? 'dark' : 'light';

  const syncTheme = () => {
    const scene = frameRef.current?.contentDocument?.documentElement;
    if (scene && !darkPage) scene.dataset.theme = theme;
  };
  useEffect(syncTheme, [theme]);

  return (
    <>
      <div className="fixed inset-0" style={{ backgroundColor: backdrop[theme] }}>
        <Scene3DLoader
          slug={slug}
          title={heading.toUpperCase()}
          index={number}
          subtitle={subtitle}
          accent={accent}
          backdrop={backdrop[theme]}
          light={theme === 'light'}
          visible={!isReady}
        />
        <iframe
          ref={frameRef}
          src={url}
          onLoad={() => {
            syncTheme();
            onLoad();
          }}
          className={`absolute inset-0 h-full w-full border-none transition-opacity duration-500 ${isReady ? 'opacity-100' : 'opacity-0'}`}
          style={{ backgroundColor: backdrop[theme] }}
          allow="autoplay; fullscreen"
          title={`${heading} 3D scene`}
        />
      </div>
      <VisualOverlay collection="3d-scenes" slug={slug} actions={<GitHubAction href={github} />} />
    </>
  );
};
