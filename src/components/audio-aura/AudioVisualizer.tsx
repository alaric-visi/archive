import "./audio-aura.css";

import { useState, useEffect, useCallback, useRef } from 'react';
import { useAudioVisualizer, FrequencyData } from '../../hooks/useAudioVisualizer';
import { AudioControls } from './AudioControls';
import { WaveformVisualizer } from './visualizations/WaveformVisualizer';
import { CircularVisualizer } from './visualizations/CircularVisualizer';
import { TunnelVisualizer } from './visualizations/TunnelVisualizer';
import { ParticleVisualizer } from './visualizations/ParticleVisualizer';
import { LiquidVisualizer } from './visualizations/LiquidVisualizer';
import { OscilloscopeVisualizer } from './visualizations/OscilloscopeVisualizer';
import { GalaxyVisualizer } from './visualizations/GalaxyVisualizer';
import { KaleidoscopeVisualizer } from './visualizations/KaleidoscopeVisualizer';
import { MatrixVisualizer } from './visualizations/MatrixVisualizer';
import { AuroraVisualizer } from './visualizations/AuroraVisualizer';
import { MorphTunnelVisualizer } from './visualizations/MorphTunnelVisualizer';
import { Settings, Eye, EyeOff } from 'lucide-react';

type VisualizationMode = 'waveform' | 'circular' | 'tunnel' | 'morph-tunnel' | 'particles' | 'liquid' | 'oscilloscope' | 'galaxy' | 'kaleidoscope' | 'matrix' | 'aurora';

interface AudioVisualizerProps {
  showUI?: boolean;
  onToggleUI?: () => void;
  initialAlbum?: string;
  initialTrack?: string;
}

export function AudioVisualizer({ showUI = true, onToggleUI, initialAlbum, initialTrack }: AudioVisualizerProps) {
  const {
    state,
    settings,
    playlist,
    play,
    pause,
    stop,
    seek,
    playPrev,
    playNext,
    selectTrack,
    updateSettings,
    getFrequencyData,
    loadFile,
  } = useAudioVisualizer(initialAlbum, initialTrack);

  const [mode, setMode] = useState<VisualizationMode>('liquid');
  const [frequencyData, setFrequencyData] = useState<FrequencyData>({
    frequencyData: new Uint8Array(0),
    timeData: new Uint8Array(0),
    bassLevel: 0,
    midLevel: 0,
    trebleLevel: 0,
  });
  const [fps, setFps] = useState(0);
  const [showControls, setShowControls] = useState(true);

  const animationFrameRef = useRef<number>();
  const lastTimeRef = useRef(performance.now());
  const frameCountRef = useRef(0);

  // Animation loop
  const animate = useCallback(() => {
    const data = getFrequencyData();
    setFrequencyData(data);

    // Calculate FPS
    frameCountRef.current++;
    const now = performance.now();
    if (now - lastTimeRef.current >= 1000) {
      setFps(frameCountRef.current);
      frameCountRef.current = 0;
      lastTimeRef.current = now;
    }

    animationFrameRef.current = requestAnimationFrame(animate);
  }, [getFrequencyData]);

  // Start/stop animation based on playing state
  useEffect(() => {
    if (state.isPlaying) {
      animate();
    } else {
      // Keep animating with lower intensity for demo
      const demoAnimate = () => {
        const time = Date.now() * 0.001;
        const demoData: FrequencyData = {
          frequencyData: new Uint8Array(2048).map((_, i) =>
            Math.floor(128 + Math.sin(time * 2 + i * 0.02) * 60 * Math.random())
          ),
          timeData: new Uint8Array(2048).map((_, i) =>
            Math.floor(128 + Math.sin(time * 3 + i * 0.01) * 40)
          ),
          bassLevel: 0.3 + Math.sin(time) * 0.2,
          midLevel: 0.4 + Math.sin(time * 1.5) * 0.1,
          trebleLevel: 0.2 + Math.sin(time * 2) * 0.15,
        };
        setFrequencyData(demoData);

        frameCountRef.current++;
        const now = performance.now();
        if (now - lastTimeRef.current >= 1000) {
          setFps(frameCountRef.current);
          frameCountRef.current = 0;
          lastTimeRef.current = now;
        }

        animationFrameRef.current = requestAnimationFrame(demoAnimate);
      };
      demoAnimate();
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [state.isPlaying, animate]);

  const renderVisualizer = () => {
    const props = { frequencyData, intensity: settings.intensity };

    switch (mode) {
      case 'waveform':
        return <WaveformVisualizer {...props} />;
      case 'circular':
        return <CircularVisualizer {...props} />;
      case 'tunnel':
        return <TunnelVisualizer {...props} />;
      case 'morph-tunnel':
        return <MorphTunnelVisualizer {...props} />;
      case 'particles':
        return <ParticleVisualizer {...props} />;
      case 'liquid':
        return <LiquidVisualizer {...props} />;
      case 'oscilloscope':
        return <OscilloscopeVisualizer {...props} />;
      case 'galaxy':
        return <GalaxyVisualizer {...props} />;
      case 'kaleidoscope':
        return <KaleidoscopeVisualizer {...props} />;
      case 'matrix':
        return <MatrixVisualizer {...props} />;
      case 'aurora':
        return <AuroraVisualizer {...props} />;
      default:
        return <WaveformVisualizer {...props} />;
    }
  };

  const stateWithFps = { ...state, fps };

  return (
    <div className="visualizer-container">
      {/* Global Live Meters - HUD Style */}
      <div className={`absolute top-4 left-4 md:top-8 md:left-6 z-30 flex md:flex-col items-center md:items-start gap-4 md:gap-2 font-sans text-[10px] text-foreground font-bold pointer-events-none transition-all duration-500 ${showUI ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}>
        <div className="hidden md:block text-foreground shadow-sm uppercase tracking-wider opacity-50">System Monitoring</div>

        <div className="flex items-center gap-2">
          <span className="text-foreground w-8 hidden md:inline">BASS</span>
          <div className="w-16 md:w-24 h-1.5 md:h-2 bg-foreground/10 overflow-hidden rounded-full">
            <div
              className="h-full bg-white transition-all duration-75"
              style={{ width: `${Math.min(1, frequencyData.bassLevel) * 100}%`, boxShadow: frequencyData.bassLevel > 0.5 ? '0 0 10px white' : 'none' }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-foreground w-8 hidden md:inline">MID</span>
          <div className="w-16 md:w-24 h-1.5 md:h-2 bg-foreground/10 overflow-hidden rounded-full">
            <div
              className="h-full bg-white/80 transition-all duration-75"
              style={{ width: `${Math.min(1, frequencyData.midLevel) * 100}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-foreground w-8 hidden md:inline">TRB</span>
          <div className="w-16 md:w-24 h-1.5 md:h-2 bg-foreground/10 overflow-hidden rounded-full">
            <div
              className="h-full bg-white/60 transition-all duration-75"
              style={{ width: `${Math.min(1, frequencyData.trebleLevel) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Visualization canvas */}
      <div className="absolute inset-0">
        {renderVisualizer()}
      </div>

      {/* Toggle UI button (mobile) */}
      <button
        className="absolute bottom-4 right-4 z-50 p-3 rounded-full bg-background/20 backdrop-blur-md border border-foreground/10 md:hidden"
        onClick={onToggleUI}
      >
        {showUI ? <EyeOff className="h-5 w-5 text-foreground/70" /> : <Eye className="h-5 w-5 text-foreground/70" />}
      </button>

      {/* Toggle controls button (mobile) */}
      <button
        className={`absolute top-4 right-4 z-50 p-2 rounded-full bg-background/20 backdrop-blur-sm border border-foreground/10 md:hidden transition-all duration-500 ${showUI ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'
          }`}
        onClick={() => setShowControls(!showControls)}
      >
        <Settings className="h-5 w-5 text-foreground/70" />
      </button>

      {/* Controls panel */}
      <div className={`absolute right-0 top-0 bottom-0 md:right-4 md:top-4 md:bottom-4 z-40 w-full md:w-auto transition-transform duration-500 ease-in-out ${showControls && showUI ? 'translate-x-0' : 'translate-x-full'
        } md:translate-x-0`}>
        <AudioControls
          state={stateWithFps}
          settings={settings}
          playlist={playlist}
          visualizationMode={mode}
          onPlay={play}
          onPause={pause}
          onStop={stop}
          onSeek={seek}
          onPrev={playPrev}
          onNext={playNext}
          onSelectTrack={(idx) => void selectTrack(idx, true)}
          onSettingsChange={updateSettings}
          onModeChange={(m) => setMode(m as VisualizationMode)}
          onFileLoad={loadFile}
          onClose={() => setShowControls(false)}
        />
      </div>

      {/* Loading overlay */}
      {state.isLoading && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-foreground/20 border-t-foreground rounded-full animate-spin mx-auto mb-4" />
            <p className="text-sm font-sans text-foreground/70">Loading audio...</p>
          </div>
        </div>
      )}

      {/* Error message */}
      {state.error && (
        <div className="absolute bottom-4 left-4 z-50 p-3 rounded bg-destructive/90 text-destructive-foreground text-sm font-sans">
          {state.error}
        </div>
      )}
    </div>
  );
}
