import React, { useState, useRef } from 'react';
import rawRetroscopicGalaxyHtml from '../data/retroscopic-galaxy.html?raw';
import rawRetroscopicOceanHtml from '../data/retroscopic-ocean.html?raw';
import rawRetroscopicSlimeHtml from '../data/retroscopic-slime.html?raw';
import rawRetroscopic24CellHtml from '../data/retroscopic-24-cell.html?raw';
import rawRetroscopicUnicornHtml from '../data/retroscopic-unicorn.html?raw';
import rawPolypHtml from '../data/retroscopic-polyp.html?raw';
import rawOneiric1Html from '../data/retroscopic-oneiric-1.html?raw';
import rawOneiric2Html from '../data/retroscopic-oneiric-2.html?raw';
import rawNodeHtml from '../data/retroscopic-node.html?raw';
import rawTorusKnotHtml from '../data/retroscopic-torus-knot.html?raw';
import rawGlslGridHtml from '../data/retroscopic-glsl-grid.html?raw';
import rawLiquidCrystalHtml from '../data/retroscopic-liquid-crystal.html?raw';
import rawSilkyHtml from '../data/retroscopic-silky.html?raw';
import rawButterflyHtml from '../data/retroscopic-butterfly.html?raw';
import rawOcean2Html from '../data/retroscopic-ocean-2.html?raw';
import rawIcosahedronHtml from '../data/retroscopic-icosahedron.html?raw';
import rawLumaHtml from '../data/retroscopic-luma.html?raw';
import rawSwarmHtml from '../data/retroscopic-swarm.html?raw';
import rawBrokenSolidHtml from '../data/retroscopic-broken-solid.html?raw';
import rawHypersphereHtml from '../data/retroscopic-hypersphere.html?raw';
import rawConstraintsHtml from '../data/retroscopic-constraints.html?raw';
import rawPsychoKillerHtml from '../data/retroscopic-psycho-killer.html?raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

export interface RetroscopicViewerProps {
  item: string;
  code?: string;
}

const RETROSCOPIC_ITEMS: { name: string; slug: string }[] = [
  { name: 'Galaxy', slug: 'galaxy' },
  { name: 'Ocean', slug: 'ocean' },
  { name: 'Slime', slug: 'slime' },
  { name: '24-Cell', slug: '24-cell' },
  { name: 'Unicorn', slug: 'unicorn' },
  { name: 'Polyp', slug: 'polyp' },
  { name: 'Oneiric 1', slug: 'oneiric-1' },
  { name: 'Oneiric 2', slug: 'oneiric-2' },
  { name: 'Node', slug: 'node' },
  { name: 'Torus Knot', slug: 'torus-knot' },
  { name: 'GLSL Grid', slug: 'glsl-grid' },
  { name: 'Liquid Crystal', slug: 'liquid-crystal' },
  { name: 'Silky', slug: 'silky' },
  { name: 'Butterfly', slug: 'butterfly' },
  { name: 'Ocean 2', slug: 'ocean-2' },
  { name: 'Icosahedron', slug: 'icosahedron' },
  { name: 'Luma', slug: 'luma' },
  { name: 'Swarm', slug: 'swarm' },
  { name: 'Broken Solid', slug: 'broken-solid' },
  { name: 'Hypersphere', slug: 'hypersphere' },
  { name: 'Constraints', slug: 'constraints' },
  { name: 'Psycho Killer', slug: 'psycho-killer' },
];

export const RetroscopicViewer: React.FC<RetroscopicViewerProps> = ({ item, code }) => {
  const [viewMode, setViewMode] = useState<'animation' | 'code'>('animation');
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const retroscopicMap: Record<string, string> = {
    galaxy: rawRetroscopicGalaxyHtml,
    ocean: rawRetroscopicOceanHtml,
    slime: rawRetroscopicSlimeHtml,
    '24-cell': rawRetroscopic24CellHtml,
    'unicorn': rawRetroscopicUnicornHtml,
    'polyp': rawPolypHtml,
    'oneiric-1': rawOneiric1Html,
    'oneiric-2': rawOneiric2Html,
    'node': rawNodeHtml,
    'torus-knot': rawTorusKnotHtml,
    'glsl-grid': rawGlslGridHtml,
    'liquid-crystal': rawLiquidCrystalHtml,
    'silky': rawSilkyHtml,
    'butterfly': rawButterflyHtml,
    'ocean-2': rawOcean2Html,
    'icosahedron': rawIcosahedronHtml,
    'luma': rawLumaHtml,
    'swarm': rawSwarmHtml,
    'broken-solid': rawBrokenSolidHtml,
    'hypersphere': rawHypersphereHtml,
    'constraints': rawConstraintsHtml,
    'psycho-killer': rawPsychoKillerHtml,
  };
  const activeCode = code || retroscopicMap[item] || rawRetroscopicGalaxyHtml;

  return (
    <>
      {/* Full Screen Isolated Retroscopic WebGL CRT Shader Background */}
      <iframe
        ref={iframeRef}
        srcDoc={activeCode}
        className={`fixed inset-0 w-full h-full border-none z-0 pointer-events-auto bg-black transition-opacity duration-500 invert hue-rotate-180 dark:invert-0 dark:hue-rotate-0 ${viewMode === 'code' ? 'opacity-20' : 'opacity-100'}`}
        title={`Retroscopic ${item.toUpperCase()} WebGL Shader`}
      />

      {/* OBYS Navigation Bar Overlay inside Right Section */}
      <div className="absolute inset-0 z-[100] pointer-events-none flex flex-col justify-between px-edge-margin-mobile md:px-edge-margin-desktop pt-4 pb-5 text-primary dark:text-on-primary">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3 pointer-events-auto">
            <a
              href="/visuals/retroscopic"
              className="group inline-flex items-center justify-center w-7 h-7 border transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.3)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] bg-primary text-on-primary border-primary hover:bg-on-primary hover:text-primary dark:bg-on-primary dark:text-primary dark:border-on-primary dark:hover:bg-primary dark:hover:text-on-primary"
              title="Back to Retroscopic"
            >
              <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </a>
            <h2 className="font-label-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 border bg-primary text-on-primary border-primary dark:bg-on-primary dark:text-primary dark:border-on-primary">
              {item.toUpperCase()}
            </h2>
          </div>

          <div className="flex gap-4 pointer-events-auto">
            {viewMode === 'code' && (
              <button 
                onClick={() => navigator.clipboard.writeText(activeCode)}
                className="bg-primary text-on-primary border-primary hover:bg-on-primary hover:text-primary dark:bg-on-primary dark:text-primary dark:border-on-primary dark:hover:bg-primary dark:hover:text-on-primary border px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer"
              >
                Copy
              </button>
            )}
            <button 
              onClick={() => setViewMode(v => v === 'animation' ? 'code' : 'animation')}
              className="bg-primary text-on-primary border-primary hover:bg-on-primary hover:text-primary dark:bg-on-primary dark:text-primary dark:border-on-primary dark:hover:bg-primary dark:hover:text-on-primary border px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer"
            >
              {viewMode === 'animation' ? 'View Code' : 'Hide Code'}
            </button>
          </div>
        </div>

        <nav
          aria-label="Retroscopic shaders"
          className="pointer-events-auto flex flex-wrap gap-1.5 items-center"
        >
          {RETROSCOPIC_ITEMS.map((entry) => {
            const isActive = entry.slug === item;
            return (
              <a
                key={entry.slug}
                href={`/visuals/retroscopic/${entry.slug}`}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label-mono text-[10px] uppercase tracking-wider px-2.5 py-1 border transition-colors ${
                  isActive
                    ? 'bg-primary text-on-primary border-primary dark:bg-on-primary dark:text-primary dark:border-on-primary font-bold'
                    : 'bg-surface-container-lowest/85 dark:bg-black/75 backdrop-blur-sm text-primary dark:text-on-primary border-primary/50 dark:border-on-primary/40 hover:bg-primary hover:text-on-primary hover:border-primary dark:hover:bg-on-primary dark:hover:text-primary dark:hover:border-on-primary'
                }`}
              >
                {entry.name}
              </a>
            );
          })}
        </nav>
      </div>
      {/* Code View Overlay */}
      {viewMode === 'code' && (
        <div className="absolute inset-0 pt-16 px-edge-margin-mobile md:px-edge-margin-desktop pb-24 z-[80] pointer-events-auto bg-[#e6ebef]/60 dark:bg-black/60 backdrop-blur-lg overflow-hidden">
          <div className="w-full h-full overflow-y-auto overflow-x-hidden font-label-mono text-[10px] pr-2 invert hue-rotate-180 dark:invert-0 dark:hue-rotate-0">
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
                }
              }}
            >
              {activeCode}
            </SyntaxHighlighter>
          </div>
        </div>
      )}
    </>
  );
};
