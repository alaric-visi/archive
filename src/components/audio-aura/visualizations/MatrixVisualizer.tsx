import { useRef, useEffect, useCallback } from 'react';
import type { FrequencyData } from '../../../hooks/useAudioVisualizer';

interface MatrixVisualizerProps {
  frequencyData: FrequencyData;
  intensity: number;
}

const MATRIX_CHARS = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ<>*+-=';

interface Drop {
  x: number;
  y: number;
  speed: number;
  chars: string[];
  trailLength: number;
  brightness: number;
}

export function MatrixVisualizer({ frequencyData, intensity }: MatrixVisualizerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | undefined>(undefined);
  const dropsRef = useRef<Drop[]>([]);
  const lastBassRef = useRef(0);
  const burstCooldownRef = useRef(0);
  const sizeRef = useRef({ width: 0, height: 0 });

  const { bassLevel, midLevel, trebleLevel, frequencyData: freqArray } = frequencyData;

  const createDrop = useCallback((x: number, y: number = -50, boosted = false): Drop => {
    const trailLength = boosted ? 25 + Math.random() * 15 : 10 + Math.random() * 15;
    return {
      x,
      y,
      speed: boosted ? 8 + Math.random() * 10 : 2 + Math.random() * 4,
      chars: Array(Math.ceil(trailLength)).fill('').map(() =>
        MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)]
      ),
      trailLength,
      brightness: boosted ? 1.5 : 0.8 + Math.random() * 0.4,
    };
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = sizeRef.current;
    if (width === 0 || height === 0) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const fontSize = 18;
    const columnWidth = fontSize;
    const numColumns = Math.floor(canvasWidth / columnWidth);

    // Initialize drops
    if (dropsRef.current.length === 0) {
      for (let i = 0; i < numColumns; i++) {
        if (Math.random() < 0.6) {
          dropsRef.current.push(createDrop(i * columnWidth, Math.random() * -canvasHeight));
        }
      }
    }

    // BASS HIT DETECTION - spawn burst of new drops
    const bassHit = bassLevel > 0.5 && bassLevel > lastBassRef.current + 0.1;
    lastBassRef.current = bassLevel;
    burstCooldownRef.current = Math.max(0, burstCooldownRef.current - 1);

    if (bassHit && burstCooldownRef.current === 0) {
      burstCooldownRef.current = 5;
      // Spawn many new fast drops on bass hit
      const burstCount = Math.floor(5 + bassLevel * 15);
      for (let i = 0; i < burstCount; i++) {
        const x = Math.floor(Math.random() * numColumns) * columnWidth;
        dropsRef.current.push(createDrop(x, -20, true));
      }
    }

    // Dynamic fade based on music - MORE TRAILS when loud
    const fadeAmount = 0.03 + (1 - (bassLevel + midLevel) / 2) * 0.15;
    ctx.fillStyle = `rgba(0, 0, 0, ${fadeAmount})`;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // Global speed multiplier - VERY reactive to bass
    const globalSpeedMult = 1 + bassLevel * intensity * 8;

    // Process each drop
    const newDrops: Drop[] = [];

    for (const drop of dropsRef.current) {
      // Get frequency for this column
      const colIndex = Math.floor(drop.x / columnWidth);
      const freqIndex = Math.floor((colIndex / numColumns) * Math.min(freqArray.length, 64));
      const freqValue = (freqArray[freqIndex] || 0) / 255;

      // Speed varies dramatically with frequency
      const speedMult = globalSpeedMult * (0.5 + freqValue * 2);
      drop.y += drop.speed * speedMult;

      // Character mutation - MORE on high treble
      if (trebleLevel > 0.3) {
        const mutationChance = trebleLevel * 0.4;
        drop.chars = drop.chars.map(c =>
          Math.random() < mutationChance
            ? MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)]
            : c
        );
      }

      // Dynamic trail length based on mid frequencies
      const dynamicTrail = Math.floor(drop.trailLength * (0.7 + midLevel * 0.8));

      // Draw the drop trail
      for (let j = 0; j < dynamicTrail; j++) {
        const charY = drop.y - j * fontSize;
        if (charY < -fontSize || charY > canvasHeight + fontSize) continue;

        const char = drop.chars[j % drop.chars.length];
        const x = drop.x;

        // Brightness calculation
        const trailFade = 1 - (j / dynamicTrail);
        const freqBoost = 1 + freqValue * 0.5;

        if (j === 0) {
          // HEAD - ultra bright, big glow
          const glowIntensity = 15 + bassLevel * 25 + freqValue * 15;
          ctx.shadowBlur = glowIntensity;
          ctx.shadowColor = `rgba(255, 255, 255, ${0.9 + bassLevel * 0.1})`;
          ctx.fillStyle = '#ffffff';
          ctx.font = `bold ${fontSize + 4}px monospace`;
          ctx.fillText(char, x, charY);

          // Extra glow layer on bass
          if (bassLevel > 0.4) {
            ctx.shadowBlur = glowIntensity * 2;
            ctx.fillStyle = `rgba(255, 255, 255, ${bassLevel * 0.3})`;
            ctx.fillText(char, x, charY);
          }
        } else if (j < 4) {
          // Near head - bright with glow
          const alpha = (1 - j * 0.2) * drop.brightness * freqBoost;
          ctx.shadowBlur = 8 + freqValue * 10;
          ctx.shadowColor = `rgba(255, 255, 255, ${alpha * 0.5})`;
          ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, alpha)})`;
          ctx.font = `bold ${fontSize}px monospace`;
          ctx.fillText(char, x, charY);
        } else {
          // Trail - fading
          const alpha = trailFade * drop.brightness * freqBoost * 0.6;
          ctx.shadowBlur = 2;
          ctx.shadowColor = `rgba(255, 255, 255, ${alpha * 0.2})`;
          ctx.fillStyle = `rgba(180, 180, 180, ${Math.max(0.05, alpha)})`;
          ctx.font = `${fontSize - 2}px monospace`;
          ctx.fillText(char, x, charY);
        }
      }

      // Keep or remove drop
      if (drop.y < canvasHeight + drop.trailLength * fontSize) {
        newDrops.push(drop);
      }
    }

    // Maintain drop density based on audio
    const targetDrops = Math.floor(numColumns * (0.4 + midLevel * 0.4));
    while (newDrops.length < targetDrops) {
      const x = Math.floor(Math.random() * numColumns) * columnWidth;
      newDrops.push(createDrop(x, Math.random() * -100));
    }

    dropsRef.current = newDrops;
    ctx.shadowBlur = 0;

    // BASS FLASH - full screen pulse
    if (bassLevel > 0.6) {
      const flashIntensity = (bassLevel - 0.6) * 0.4;
      ctx.fillStyle = `rgba(255, 255, 255, ${flashIntensity})`;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    }

    // Horizontal scan line that follows bass
    const scanY = (Date.now() * 0.1 * (1 + bassLevel * 2)) % canvasHeight;
    ctx.fillStyle = `rgba(255, 255, 255, ${0.02 + bassLevel * 0.05})`;
    ctx.fillRect(0, scanY, canvasWidth, 2);

    animationRef.current = requestAnimationFrame(draw);
  }, [bassLevel, midLevel, trebleLevel, intensity, freqArray, createDrop]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const updateSize = () => {
      const { width, height } = container.getBoundingClientRect();
      if (sizeRef.current.width !== width || sizeRef.current.height !== height) {
        canvas.width = width * window.devicePixelRatio;
        canvas.height = height * window.devicePixelRatio;
        sizeRef.current = { width, height };
        dropsRef.current = [];
      }
    };

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);
    updateSize();

    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    animationRef.current = requestAnimationFrame(draw);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [draw]);

  return (
    <div ref={containerRef} className="w-full h-full relative overflow-hidden bg-black">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Reactive frequency bars */}
      <div className="absolute bottom-0 left-0 right-0 h-24 flex items-end justify-center gap-[3px] px-4 pointer-events-none">
        {Array.from({ length: 48 }).map((_, i) => {
          const freqIndex = Math.floor((i / 48) * Math.min(freqArray.length, 128));
          const freqValue = (freqArray[freqIndex] || 0) / 255;
          const height = Math.max(3, freqValue * 90);

          return (
            <div
              key={i}
              className="flex-1 max-w-2 transition-all duration-[50ms]"
              style={{
                height: `${height}px`,
                background: freqValue > 0.7
                  ? `rgba(255, 255, 255, ${0.8 + freqValue * 0.2})`
                  : `rgba(255, 255, 255, ${0.3 + freqValue * 0.5})`,
                boxShadow: freqValue > 0.5
                  ? `0 0 ${freqValue * 15}px rgba(255,255,255,${freqValue})`
                  : 'none',
              }}
            />
          );
        })}
      </div>


    </div>
  );
}
