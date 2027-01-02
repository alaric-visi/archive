import { useEffect, useRef } from 'react';
import type { FrequencyData } from '../../../hooks/useAudioVisualizer';

interface LiquidPoint {
  x: number;
  y: number;
  baseY: number;
  vy: number;
}

interface LiquidVisualizerProps {
  frequencyData: FrequencyData;
  intensity: number;
}

// Color palette for liquid layers
const LIQUID_COLORS = [
  { h: 200, s: 80, l: 50 }, // Cyan
  { h: 260, s: 70, l: 55 }, // Purple
  { h: 320, s: 75, l: 50 }, // Pink
  { h: 180, s: 70, l: 45 }, // Teal
];

export function LiquidVisualizer({ frequencyData, intensity }: LiquidVisualizerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointsRef = useRef<LiquidPoint[][]>([[], [], []]);
  const timeRef = useRef(0);
  const lastBassRef = useRef(0);
  const sizeRef = useRef({ width: 0, height: 0 });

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
        pointsRef.current = [[], [], []]; // Reset points on resize
      }
    };

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);
    updateSize();

    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const width = canvas.width;
    const height = canvas.height;
    if (width === 0 || height === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { frequencyData: freqData, bassLevel, midLevel, trebleLevel } = frequencyData;
    const bufferLength = freqData.length;

    // Initialize points for 3 layers
    const pointCount = 80;
    for (let layer = 0; layer < 3; layer++) {
      if (pointsRef.current[layer].length !== pointCount + 1) {
        pointsRef.current[layer] = [];
        const baseY = height * (0.4 + layer * 0.12);
        for (let i = 0; i <= pointCount; i++) {
          pointsRef.current[layer].push({
            x: (i / pointCount) * width,
            y: baseY,
            baseY: baseY,
            vy: 0,
          });
        }
      }
    }

    timeRef.current += 0.02;
    const time = timeRef.current;

    // Detect bass hits
    const bassHit = bassLevel > 0.5 && bassLevel > lastBassRef.current + 0.1;
    lastBassRef.current = bassLevel;

    // Clear with dark gradient background
    const bgGradient = ctx.createLinearGradient(0, 0, 0, height);
    bgGradient.addColorStop(0, '#050515');
    bgGradient.addColorStop(0.5, '#0a0a20');
    bgGradient.addColorStop(1, '#0f0f25');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, width, height);

    // Update points for each layer with different characteristics
    pointsRef.current.forEach((points, layerIndex) => {
      const layerSpeed = 1 + layerIndex * 0.5;
      const layerPhase = layerIndex * 0.3;

      points.forEach((point, i) => {
        const freqIndex = Math.floor((i / points.length) * bufferLength * 0.6);
        const value = (freqData[freqIndex] || 0) / 255;

        // Much stronger frequency response
        const freqWave = value * 180 * intensity;

        // Multiple overlapping waves
        const bassWave = Math.sin(time * 2.5 * layerSpeed + i * 0.08 + layerPhase) * bassLevel * 120 * intensity;
        const midWave = Math.sin(time * 4 * layerSpeed + i * 0.12 + layerPhase) * midLevel * 80 * intensity;
        const trebleWave = Math.sin(time * 7 * layerSpeed + i * 0.2 + layerPhase) * trebleLevel * 50 * intensity;

        // Ripple effect on bass hit
        const ripple = bassHit ? Math.sin(i * 0.3) * 40 : 0;

        const targetY = point.baseY - freqWave - bassWave - midWave - trebleWave - ripple;

        // Faster, bouncier spring physics
        const springStrength = 0.15 + bassLevel * 0.1;
        const damping = 0.85;
        point.vy += (targetY - point.y) * springStrength;
        point.vy *= damping;
        point.y += point.vy;
      });
    });

    // Draw liquid layers back to front
    const drawLiquidLayer = (
      points: LiquidPoint[],
      layerIndex: number,
      alpha: number
    ) => {
      const color = LIQUID_COLORS[layerIndex % LIQUID_COLORS.length];
      const hueShift = Math.sin(time * 0.5 + layerIndex) * 20 + bassLevel * 30;
      const hue = color.h + hueShift;
      const sat = Math.min(100, color.s + midLevel * 20);
      const light = Math.min(70, color.l + trebleLevel * 15);

      ctx.beginPath();
      ctx.moveTo(-10, height + 10);
      ctx.lineTo(-10, points[0].y);

      // Draw smooth curve through points
      for (let i = 0; i < points.length; i++) {
        const point = points[i];
        if (i === 0) {
          ctx.lineTo(point.x, point.y);
        } else {
          const prev = points[i - 1];
          const cpX = (prev.x + point.x) / 2;
          const cpY = (prev.y + point.y) / 2;
          ctx.quadraticCurveTo(prev.x, prev.y, cpX, cpY);
        }
      }

      ctx.lineTo(width + 10, points[points.length - 1].y);
      ctx.lineTo(width + 10, height + 10);
      ctx.closePath();

      // Colorful gradient fill
      const gradient = ctx.createLinearGradient(0, height * 0.2, 0, height);
      gradient.addColorStop(0, `hsla(${hue}, ${sat}%, ${light + 15}%, ${alpha * 0.9})`);
      gradient.addColorStop(0.3, `hsla(${hue + 20}, ${sat}%, ${light}%, ${alpha * 0.7})`);
      gradient.addColorStop(0.6, `hsla(${hue + 40}, ${sat - 10}%, ${light - 10}%, ${alpha * 0.5})`);
      gradient.addColorStop(1, `hsla(${hue + 60}, ${sat - 20}%, ${light - 20}%, ${alpha * 0.3})`);

      ctx.fillStyle = gradient;
      ctx.fill();

      // Glowing surface line
      ctx.beginPath();
      for (let i = 0; i < points.length; i++) {
        const point = points[i];
        if (i === 0) {
          ctx.moveTo(point.x, point.y);
        } else {
          const prev = points[i - 1];
          const cpX = (prev.x + point.x) / 2;
          const cpY = (prev.y + point.y) / 2;
          ctx.quadraticCurveTo(prev.x, prev.y, cpX, cpY);
        }
      }

      const lineAlpha = 0.6 + midLevel * 0.4;
      ctx.strokeStyle = `hsla(${hue - 10}, ${sat + 10}%, ${light + 25}%, ${lineAlpha})`;
      ctx.lineWidth = 2 + bassLevel * 2;
      ctx.shadowBlur = 15 + bassLevel * 20;
      ctx.shadowColor = `hsla(${hue}, ${sat}%, ${light + 10}%, 0.7)`;
      ctx.stroke();
      ctx.shadowBlur = 0;
    };

    // Draw layers back to front
    drawLiquidLayer(pointsRef.current[2], 2, 0.4);
    drawLiquidLayer(pointsRef.current[1], 1, 0.6);
    drawLiquidLayer(pointsRef.current[0], 0, 0.85);

    // Floating particles
    const particleCount = 40;
    for (let i = 0; i < particleCount; i++) {
      const baseX = (i / particleCount) * width;
      const floatX = Math.sin(time * 0.8 + i * 0.5) * 30;
      const floatY = Math.sin(time * 1.2 + i * 0.3) * 20;

      // Get height of liquid at this x position
      const pointIndex = Math.floor((i / particleCount) * pointsRef.current[0].length);
      const surfaceY = pointsRef.current[0][pointIndex]?.y || height * 0.5;

      const freqIndex = Math.floor((i / particleCount) * Math.min(freqData.length, 64));
      const freqValue = (freqData[freqIndex] || 0) / 255;

      const particleY = surfaceY - 20 - floatY - freqValue * 60;
      const particleX = baseX + floatX;
      const particleSize = 2 + freqValue * 4 + bassLevel * 3;
      const particleHue = 200 + (i / particleCount) * 120 + bassLevel * 40;
      const particleAlpha = 0.4 + freqValue * 0.5;

      ctx.beginPath();
      ctx.arc(particleX, particleY, particleSize, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${particleHue}, 80%, 70%, ${particleAlpha})`;
      ctx.shadowBlur = 8 + freqValue * 10;
      ctx.shadowColor = `hsla(${particleHue}, 90%, 60%, 0.6)`;
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    // Draw frequency spectrum reflection at top
    const barCount = 64;
    const barWidth = width / barCount;

    for (let i = 0; i < barCount; i++) {
      const index = Math.floor((i / barCount) * bufferLength * 0.5);
      const value = (freqData[index] || 0) / 255;
      const barHeight = value * 100 * intensity;
      const barHue = 200 + (i / barCount) * 140;

      const barGradient = ctx.createLinearGradient(0, 0, 0, barHeight);
      barGradient.addColorStop(0, `hsla(${barHue}, 80%, 60%, ${0.4 + value * 0.4})`);
      barGradient.addColorStop(1, `hsla(${barHue}, 70%, 50%, 0)`);

      ctx.fillStyle = barGradient;
      ctx.fillRect(i * barWidth, 0, barWidth - 1, barHeight);

      if (value > 0.5) {
        ctx.shadowBlur = 10;
        ctx.shadowColor = `hsla(${barHue}, 90%, 60%, 0.6)`;
        ctx.fillRect(i * barWidth, 0, barWidth - 1, barHeight);
        ctx.shadowBlur = 0;
      }
    }

    // Bass hit flash
    if (bassHit) {
      ctx.fillStyle = `hsla(260, 80%, 70%, 0.1)`;
      ctx.fillRect(0, 0, width, height);
    }

    // Subtle vignette
    const vignette = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, width * 0.7);
    vignette.addColorStop(0, 'transparent');
    vignette.addColorStop(1, 'rgba(0, 0, 0, 0.3)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);

  }, [frequencyData, intensity]);

  return (
    <div ref={containerRef} className="w-full h-full relative overflow-hidden bg-black">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />
    </div>
  );
}
