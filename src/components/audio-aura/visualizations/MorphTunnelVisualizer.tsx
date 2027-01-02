import { useEffect, useRef } from 'react';
import type { FrequencyData } from '../../../hooks/useAudioVisualizer';

interface MorphTunnelVisualizerProps {
  frequencyData: FrequencyData;
  intensity: number;
}

export function MorphTunnelVisualizer({ frequencyData, intensity }: MorphTunnelVisualizerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timeRef = useRef(0);
  const sizeRef = useRef({ width: 0, height: 0 });
  // Smoothed audio values for gentle transitions
  const smoothBassRef = useRef(0);
  const smoothMidRef = useRef(0);
  const smoothTrebleRef = useRef(0);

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

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = sizeRef.current;
    if (width === 0 || height === 0) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const centerX = canvasWidth / 2;
    const centerY = canvasHeight / 2;
    const { frequencyData: freqData, bassLevel, trebleLevel, midLevel } = frequencyData;

    // Smooth audio levels for gentle pulsing (lerp toward target)
    const smoothing = 0.08;
    smoothBassRef.current += (bassLevel - smoothBassRef.current) * smoothing;
    smoothMidRef.current += (midLevel - smoothMidRef.current) * smoothing;
    smoothTrebleRef.current += (trebleLevel - smoothTrebleRef.current) * smoothing;

    const smoothBass = smoothBassRef.current;
    const smoothMid = smoothMidRef.current;
    const smoothTreble = smoothTrebleRef.current;

    timeRef.current += 0.004; // Slower time progression
    const time = timeRef.current;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    const layers = 35;
    // Gentle rotation - slow and smooth
    const rotation = time * (0.06 + smoothBass * 0.12);

    ctx.save();
    ctx.translate(centerX, centerY);

    for (let i = layers; i >= 0; i--) {
      const depth = i / layers;
      // Gentle pulse with smoothed bass
      const basePulse = 1 + smoothBass * 0.15;
      const baseRadius = (60 + i * 22) * basePulse;

      // Morphing polygon sides - subtle response to mids
      const baseSides = 3 + depth * 5 + smoothMid * 2;
      const sides = Math.floor(baseSides);
      const morphProgress = baseSides - sides;

      // Gentle, smooth distortions
      const bassDistortion = Math.sin(time * 0.4 + i * 0.08) * smoothBass * 30 * intensity;
      const trebleDistortion = Math.cos(time * 0.6 + i * 0.04) * smoothTreble * 15 * intensity;
      const radius = baseRadius + bassDistortion + trebleDistortion;

      ctx.save();
      // Slow alternating rotation
      const rotDir = i % 2 === 0 ? 1 : -1;
      ctx.rotate(rotation * rotDir + i * 0.06 + depth * Math.PI / 6);

      // Draw current polygon
      drawPolygon(ctx, sides, radius, time, freqData, intensity, i, smoothBass);

      // Draw next polygon with opacity based on morph progress
      if (morphProgress > 0.1) {
        ctx.globalAlpha = morphProgress * 0.4;
        drawPolygon(ctx, sides + 1, radius * 0.98, time, freqData, intensity, i, smoothBass);
        ctx.globalAlpha = 1;
      }

      // Smooth color transitions
      const alpha = (1 - depth) * 0.8;
      const hue = 200 + depth * 100 + time * 2 + smoothBass * 20;
      const saturation = 40 + depth * 40 + smoothBass * 25;
      const lightness = 55 + (1 - depth) * 20 + smoothTreble * 10;
      ctx.strokeStyle = `hsla(${hue}, ${Math.min(saturation, 90)}%, ${Math.min(lightness, 85)}%, ${alpha})`;
      // Gentle line width pulse
      ctx.lineWidth = (1.5 + (1 - depth) * 2) * (1 + smoothBass * 0.4);
      ctx.stroke();

      // Soft glow on inner layers
      if (depth < 0.35) {
        const glowHue = hue + 30;
        const glowIntensity = 0.2 + smoothBass * 0.3;
        ctx.shadowColor = `hsla(${glowHue}, 60%, 60%, ${glowIntensity * (1 - depth * 3)})`;
        ctx.shadowBlur = (12 + smoothBass * 15) * (1 - depth * 3);
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      ctx.restore();
    }

    // Draw connecting lines - subtle and smooth
    const lineCount = 18;
    for (let i = 0; i < lineCount; i++) {
      const angle = (i / lineCount) * Math.PI * 2 + rotation;
      const freqIndex = Math.floor((i / lineCount) * freqData.length * 0.4);
      const value = freqData[freqIndex] / 255;
      // Smooth the individual frequency values too
      const smoothValue = value * 0.6;

      const innerRadius = 60 * (1 + smoothBass * 0.15);
      const outerRadius = 60 + layers * 22 + smoothValue * 60 * intensity + smoothBass * 40;

      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * innerRadius, Math.sin(angle) * innerRadius);
      ctx.lineTo(Math.cos(angle) * outerRadius, Math.sin(angle) * outerRadius);

      const lineHue = (i / lineCount) * 100 + 200 + time * 2;
      ctx.strokeStyle = `hsla(${lineHue}, ${40 + smoothValue * 30}%, ${50 + smoothValue * 25}%, ${0.1 + smoothValue * 0.35})`;
      ctx.lineWidth = 1 + smoothValue;
      ctx.stroke();
    }

    ctx.restore();

    // Vignette effect
    const vignette = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, Math.max(canvasWidth, canvasHeight) * 0.7);
    vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vignette.addColorStop(0.7, 'rgba(0, 0, 0, 0.3)');
    vignette.addColorStop(1, 'rgba(0, 0, 0, 0.85)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  }, [frequencyData, intensity]);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
      />
    </div>
  );
}

function drawPolygon(
  ctx: CanvasRenderingContext2D,
  sides: number,
  radius: number,
  time: number,
  freqData: Uint8Array,
  intensity: number,
  layerIndex: number,
  bassLevel: number
) {
  ctx.beginPath();

  for (let j = 0; j <= sides; j++) {
    const angle = (j / sides) * Math.PI * 2 - Math.PI / 2;
    const freqIndex = Math.floor((j / sides) * freqData.length * 0.25);
    const value = freqData[freqIndex] / 255;

    // Gentle vertex distortion
    const distortion = Math.sin(time * 0.4 + angle * 2 + layerIndex * 0.08) * value * 20 * intensity;
    const bassDistort = bassLevel * 12 * Math.cos(angle * 2 + time * 0.5);
    const r = radius + distortion + bassDistort;

    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;

    if (j === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }

  ctx.closePath();
}
