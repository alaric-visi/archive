import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
// @ts-ignore
import CLOUDS from 'vanta/dist/vanta.clouds.min';
// @ts-ignore
import WAVES from 'vanta/dist/vanta.waves.min';
import rawCloudsHtml from '../data/vantajs-clouds.html?raw';
import rawWavesHtml from '../data/vantajs-waves.html?raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

export interface VantaViewerProps {
  shader: string;
  code?: string;
}

const CLOUDS_NORMAL = {
  skyColor: 0x1488cc,
  cloudColor: 0x6dd5fa,
  cloudShadowColor: 0x183550,
  sunColor: 0xff9919,
  sunGlareColor: 0xff6633,
  sunlightColor: 0xff9933,
  speed: 1,
};

const CLOUDS_RETRO = {
  skyColor: 0x020805,
  cloudColor: 0x2fae55,
  cloudShadowColor: 0x000000,
  sunColor: 0x8affa0,
  sunGlareColor: 0xffffff,
  sunlightColor: 0x8affa0,
  speed: 0.6,
};

const WAVES_BASE = {
  scale: 1.00,
  scaleMobile: 1.00,
  shininess: 150.00,
  waveHeight: 30.50,
  waveSpeed: 1.65,
  zoom: 1.16,
};

const WAVES_RETRO = {
  color: 0x0d3a1f,
};

export const VantaViewer: React.FC<VantaViewerProps> = ({ shader, code }) => {
  const [viewMode, setViewMode] = useState<'animation' | 'code'>('animation');
  const [isRetro, setIsRetro] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const vantaRef = useRef<HTMLDivElement>(null);
  const effectRef = useRef<any>(null);
  const normalColorRef = useRef<number>(0x005588);

  const activeCode = code || (shader === 'waves' ? rawWavesHtml : rawCloudsHtml);

  useEffect(() => {
    if (!vantaRef.current) return;

    // Ensure THREE is globally available if Vanta expects window.THREE
    if (typeof window !== 'undefined') {
      (window as any).THREE = THREE;
    }

    try {
      if (shader === 'waves') {
        effectRef.current = WAVES({
          el: vantaRef.current,
          THREE: THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.00,
          minWidth: 200.00,
          ...WAVES_BASE
        });
        if (vantaRef.current) {
          vantaRef.current.style.backgroundColor = '#000000';
        }
        if (effectRef.current && effectRef.current.options) {
          normalColorRef.current = effectRef.current.options.color || 0x005588;
        }
      } else {
        effectRef.current = CLOUDS({
          el: vantaRef.current,
          THREE: THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.00,
          minWidth: 200.00,
          ...CLOUDS_NORMAL
        });
        if (vantaRef.current) {
          vantaRef.current.style.backgroundColor = '#1488cc';
        }
      }
    } catch (err) {
      console.error(`[vantajs ${shader}] failed to start:`, err);
      setErrorMessage(`${shader === 'waves' ? 'Waves' : 'Clouds'} couldn't start. Your browser may not support WebGL.`);
    }

    return () => {
      if (effectRef.current && typeof effectRef.current.destroy === 'function') {
        try {
          effectRef.current.destroy();
        } catch (e) {
          console.error(e);
        }
        effectRef.current = null;
      }
    };
  }, [shader]);

  const toggleRetro = () => {
    const nextRetro = !isRetro;
    setIsRetro(nextRetro);
    if (effectRef.current) {
      if (shader === 'waves') {
        effectRef.current.setOptions(nextRetro ? WAVES_RETRO : { color: normalColorRef.current });
        if (vantaRef.current) {
          vantaRef.current.style.backgroundColor = nextRetro ? '#04120a' : '#000000';
        }
      } else {
        effectRef.current.setOptions(nextRetro ? CLOUDS_RETRO : CLOUDS_NORMAL);
        if (vantaRef.current) {
          vantaRef.current.style.backgroundColor = nextRetro ? '#04120a' : '#1488cc';
        }
      }
    }
  };

  return (
    <>
      {/* Scoped Styles for Retroscope & CRT Effects */}
      <style>{`
        .vanta-bg-container {
          position: fixed;
          inset: 0;
          z-index: 0;
          touch-action: none;
          background: #000;
          filter: none;
          transition: filter 0.6s ease, background-color 0.6s ease;
        }
        .vanta-bg-container.retro-mode {
          filter: grayscale(1) sepia(1) hue-rotate(75deg) saturate(6) brightness(0.9) contrast(1.25);
        }
        .crt-overlay {
          position: fixed;
          inset: 0;
          pointer-events: none;
          opacity: 0;
          z-index: 5;
          transition: opacity 0.6s ease;
        }
        .crt-overlay.retro-active {
          opacity: 1;
        }
        .crt-grain {
          position: absolute;
          top: -50%; left: -50%;
          width: 200%; height: 200%;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          opacity: 0.05;
          mix-blend-mode: overlay;
          animation: grainMove 0.5s steps(3) infinite;
        }
        .crt-scanlines {
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            to bottom,
            rgba(0,0,0,0) 0px,
            rgba(0,0,0,0) 1px,
            rgba(0,0,0,0.35) 2px,
            rgba(0,0,0,0.35) 3px
          );
          mix-blend-mode: multiply;
        }
        .crt-beam {
          position: absolute;
          left: 0; right: 0;
          top: -3px;
          height: 3px;
          background: linear-gradient(to right, transparent, rgba(140,255,170,0.55), transparent);
          filter: blur(1px);
          mix-blend-mode: screen;
          animation: sweep 9s linear infinite;
        }
        .crt-vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at center, rgba(0,0,0,0) 50%, rgba(0,0,0,0.7) 100%);
        }
        .crt-flicker {
          position: absolute;
          inset: 0;
          animation: flicker 6s infinite;
        }
        @keyframes sweep { 0% { top: -3px; } 100% { top: 100%; } }
        @keyframes grainMove {
          0% { transform: translate(0, 0); }
          33% { transform: translate(-4%, 5%); }
          66% { transform: translate(3%, -4%); }
          100% { transform: translate(0, 0); }
        }
        @keyframes flicker {
          0%, 100% { background: rgba(0,0,0,0); }
          92% { background: rgba(0,0,0,0); }
          93% { background: rgba(120,255,160,0.05); }
          94% { background: rgba(0,0,0,0.08); }
          95% { background: rgba(120,255,160,0.03); }
          96% { background: rgba(0,0,0,0); }
        }
        }
      `}</style>

      {/* Full Screen Fixed Vanta Shader Background (Overlayed by OBYS lines and menu) */}
      <div 
        ref={vantaRef} 
        className={`vanta-bg-container ${isRetro ? 'retro-mode' : ''} pointer-events-auto`}
      />

      {/* CRT Overlay */}
      <div className={`crt-overlay ${isRetro ? 'retro-active' : ''}`} aria-hidden="true">
        <div className="crt-grain"></div>
        <div className="crt-scanlines"></div>
        <div className="crt-beam"></div>
        <div className="crt-vignette"></div>
        <div className="crt-flicker"></div>
      </div>

      {errorMessage && (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 bg-neutral-900/90 text-white p-6 border border-white/30 rounded-xl text-center font-label-mono">
          {errorMessage}
        </div>
      )}

      {/* OBYS Navigation Bar Overlay inside Right Section */}
      <div className="absolute inset-0 z-[100] pointer-events-none flex flex-col justify-between p-8 pt-10 dark text-on-primary">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3 pointer-events-auto">
            <a
              href="/notes/vantajs"
              className="group inline-flex items-center justify-center w-7 h-7 border transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] bg-white text-black border-white hover:bg-neutral-200 hover:text-black"
              title="Back to VantaJS Shaders"
            >
              <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </a>
            <h2 className="font-label-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 border bg-white text-black border-white">
              {shader.toUpperCase()}
            </h2>
          </div>

          <div className="flex gap-4 pointer-events-auto">
            {viewMode === 'code' && (
              <button 
                onClick={() => navigator.clipboard.writeText(activeCode)}
                className="bg-white text-black border border-white hover:bg-black hover:text-white hover:border-black px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer"
              >
                Copy
              </button>
            )}
            <button 
              onClick={() => setViewMode(v => v === 'animation' ? 'code' : 'animation')}
              className="bg-white text-black border border-white hover:bg-black hover:text-white hover:border-black px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer"
            >
              {viewMode === 'animation' ? 'View Code' : 'View Animation'}
            </button>
          </div>
        </div>

        {/* Retroscope Control Button */}
        {viewMode === 'animation' && (
          <div className="flex justify-end items-end pb-16 md:pb-20 pointer-events-none">
            <button 
              onClick={toggleRetro} 
              className="bg-white text-black border border-white hover:bg-black hover:text-white hover:border-black px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer flex items-center gap-2 pointer-events-auto" 
              type="button"
            >
              <span className={`w-1.5 h-1.5 rounded-full ${isRetro ? 'bg-green-500 shadow-[0_0_6px_#22c55e]' : 'bg-current opacity-40'}`} aria-hidden="true"></span>
              <span>{isRetro ? 'Normal Mode' : 'Retroscope Mode'}</span>
            </button>
          </div>
        )}
      </div>

      {/* Code View Overlay */}
      {viewMode === 'code' && (
        <div className="absolute inset-0 pt-24 px-8 pb-8 z-[80] pointer-events-auto bg-transparent overflow-hidden">
          <div className="w-full h-full overflow-y-auto font-label-mono text-[10px] pr-2">
            <SyntaxHighlighter
              language="html"
              style={vscDarkPlus}
              showLineNumbers={true}
              customStyle={{
                backgroundColor: 'transparent',
                background: 'transparent',
                padding: '1rem',
                margin: 0,
                border: 'none',
                boxShadow: 'none',
              }}
              codeTagProps={{
                style: {
                  fontFamily: 'inherit',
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
