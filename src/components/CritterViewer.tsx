import React, { useRef } from 'react';
import { getVisualPiece } from '../data/visualPieces';
import { useFirstFrame } from '../hooks/useFirstFrame';
import { CritterLoader } from './CritterLoader';
import { GitHubAction } from './PieceBar';
import { VisualOverlay } from './VisualOverlay';

/** What each critter's loading screen says, and its colours. */
const critters: Record<string, { subtitle: string; accent: string; backdrop: string }> = {
  locust: { subtitle: 'Generating sandy terrain, hind legs & fan-folded wings', accent: '#c8a855', backdrop: '#0b0a08' },
  butterfly: { subtitle: 'Generating iridescent wing scales & coneflower', accent: '#4fd8ff', backdrop: '#070a10' },
  cockroach: { subtitle: 'Generating chitin carapace & worn ceramic tile', accent: '#c97b42', backdrop: '#0d0a08' },
  'brazilian-treehopper': { subtitle: 'Generating pronotum globes & plant stem', accent: '#7cd964', backdrop: '#060c07' },
  bumblebee: { subtitle: 'Generating fur pile, mossy nest & honey pots', accent: '#ffc21a', backdrop: '#050302' },
  wasp: { subtitle: 'Generating banded abdomen & weathered fence', accent: '#f5c731', backdrop: '#05070d' },
  'giraffe-weevil': { subtitle: 'Generating elongated neck & rolled leaf cradle', accent: '#e05a3a', backdrop: '#090b08' },
  'trilobite-beetle': { subtitle: 'Generating armoured plates & mossy log', accent: '#d4863c', backdrop: '#080a06' },
  spider: { subtitle: 'Weaving reactive orb web & silk strands', accent: '#d8e4ff', backdrop: '#05070c' },
  scorpion: { subtitle: 'Generating moonlit clay pan & articulated stinger', accent: '#7c9eff', backdrop: '#02030a' },
  tardigrade: { subtitle: 'Generating dark-field optics & moss leaf', accent: '#7de2d1', backdrop: '#04090a' },
  diatoms: { subtitle: 'Generating silica frustules & sunlit ocean drift', accent: '#49c6ff', backdrop: '#020a16' },
  'hammerhead-worm': { subtitle: 'Generating rain-soaked garden bed & sheen shaders', accent: '#d6a44b', backdrop: '#020305' },
  dragon: { subtitle: 'Generating rock pinnacle, cloud sea & wing rig', accent: '#ff7b47', backdrop: '#1a1420' },
};

/** A 3D critter, behind its loading screen until it has drawn. */
export const CritterViewer: React.FC<{ slug: string }> = ({ slug }) => {
  const critter = critters[slug];
  const { heading, number, url } = getVisualPiece('critter-models-02', slug);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const { isReady, onLoad } = useFirstFrame(frameRef);

  return (
    <>
      <CritterLoader
        slug={slug}
        title={heading.toUpperCase()}
        index={number}
        visible={!isReady}
        {...critter}
      />
      <iframe
        ref={frameRef}
        src={url}
        onLoad={onLoad}
        className={`fixed inset-0 z-0 h-full w-full border-none transition-opacity duration-500 ${isReady ? 'opacity-100' : 'opacity-0'}`}
        style={{ backgroundColor: critter.backdrop }}
        allow="autoplay; fullscreen"
        title={`${heading} 3D model`}
      />
      <VisualOverlay collection="critter-models-02" slug={slug} actions={<GitHubAction href={`https://github.com/alaric-visi/3d-critters/tree/main/${slug}`} />} />
    </>
  );
};
