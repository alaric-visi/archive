import { useRef, useEffect, useCallback } from 'react';
import type { FrequencyData } from '../../../hooks/useAudioVisualizer';

interface KaleidoscopeVisualizerProps {
  frequencyData: FrequencyData;
  intensity: number;
}

// Vibrant color palette
const COLORS = [
  { h: 320, s: 80, l: 60 }, // Pink
  { h: 280, s: 70, l: 55 }, // Purple
  { h: 200, s: 80, l: 55 }, // Blue
  { h: 170, s: 70, l: 50 }, // Teal
  { h: 45, s: 90, l: 55 },  // Gold
  { h: 10, s: 80, l: 55 },  // Orange
];

export function KaleidoscopeVisualizer({ frequencyData, intensity }: KaleidoscopeVisualizerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | undefined>(undefined);
  const timeRef = useRef(0);
  const smoothBassRef = useRef(0);
  const smoothMidRef = useRef(0);
  const smoothTrebleRef = useRef(0);
  const sizeRef = useRef({ width: 0, height: 0 });

  const { bassLevel, midLevel, trebleLevel, frequencyData: freqArray } = frequencyData;

  const draw = useCallback(() => {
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
    const maxRadius = Math.min(canvasWidth, canvasHeight) / 2;

    // Smooth audio values
    smoothBassRef.current += (bassLevel - smoothBassRef.current) * 0.2;
    smoothMidRef.current += (midLevel - smoothMidRef.current) * 0.2;
    smoothTrebleRef.current += (trebleLevel - smoothTrebleRef.current) * 0.2;

    const bass = smoothBassRef.current;
    const mid = smoothMidRef.current;
    const treble = smoothTrebleRef.current;

    timeRef.current += 0.015;
    const time = timeRef.current;

    // Clear with fade trail
    ctx.fillStyle = `rgba(0, 0, 0, ${0.15 + (1 - mid) * 0.1})`;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    const segments = 8;
    const angleStep = (Math.PI * 2) / segments;

    // Rotation based on audio
    const rotation = time * (0.3 + bass * intensity * 0.8);

    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(rotation);

    // Draw kaleidoscope pattern for each segment
    for (let seg = 0; seg < segments; seg++) {
      ctx.save();
      ctx.rotate(seg * angleStep);

      // Mirror every other segment
      if (seg % 2 === 1) {
        ctx.scale(-1, 1);
      }

      // Draw multiple layers of shapes
      const numLayers = 6;
      for (let layer = 0; layer < numLayers; layer++) {
        const freqIndex = Math.floor((layer / numLayers) * Math.min(freqArray.length, 64));
        const freqValue = (freqArray[freqIndex] || 0) / 255;

        const layerRadius = (layer + 1) * (maxRadius / numLayers) * (0.8 + freqValue * 0.4);
        const color = COLORS[layer % COLORS.length];

        // Hue shift with audio
        const hue = color.h + time * 10 + bass * 50 + layer * 5;
        const sat = Math.min(100, color.s + mid * 30);
        const light = Math.min(80, color.l + treble * 20);

        // Draw petals/arcs
        const numPetals = 3;
        for (let p = 0; p < numPetals; p++) {
          const petalAngle = (p / numPetals) * (angleStep / 2);
          const petalFreqIndex = Math.floor(((layer * numPetals + p) / (numLayers * numPetals)) * Math.min(freqArray.length, 128));
          const petalFreq = (freqArray[petalFreqIndex] || 0) / 255;

          const petalSize = (15 + layer * 10) * (1 + petalFreq * intensity * 1.5);
          const petalDist = layerRadius * 0.7;
          const opacity = 0.4 + petalFreq * 0.5 + bass * 0.2;

          ctx.save();
          ctx.rotate(petalAngle + time * (0.2 + layer * 0.1));

          // Gradient for petal
          const gradient = ctx.createRadialGradient(0, -petalDist, 0, 0, -petalDist, petalSize);
          gradient.addColorStop(0, `hsla(${hue}, ${sat}%, ${light + 20}%, ${opacity})`);
          gradient.addColorStop(0.5, `hsla(${hue + 20}, ${sat}%, ${light}%, ${opacity * 0.7})`);
          gradient.addColorStop(1, `hsla(${hue + 40}, ${sat - 10}%, ${light - 10}%, 0)`);

          ctx.beginPath();
          ctx.arc(0, -petalDist, petalSize, 0, Math.PI * 2);
          ctx.fillStyle = gradient;
          ctx.fill();

          // Add glow on bass
          if (bass > 0.4) {
            ctx.shadowBlur = 15 + bass * 20;
            ctx.shadowColor = `hsla(${hue}, ${sat}%, ${light}%, ${bass * 0.5})`;
            ctx.fill();
            ctx.shadowBlur = 0;
          }

          ctx.restore();
        }

        // Draw connecting lines/spokes
        if (layer > 0) {
          const lineOpacity = 0.2 + freqValue * 0.4;
          ctx.strokeStyle = `hsla(${hue + 60}, ${sat}%, ${light}%, ${lineOpacity})`;
          ctx.lineWidth = 1 + freqValue * 2;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(0, -layerRadius);
          ctx.stroke();
        }
      }

      ctx.restore();
    }

    // Central core
    const coreSize = 20 + bass * 40;
    const coreGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, coreSize);
    const coreHue = time * 30 % 360;
    coreGradient.addColorStop(0, `hsla(${coreHue}, 80%, 90%, ${0.9 + bass * 0.1})`);
    coreGradient.addColorStop(0.3, `hsla(${coreHue + 30}, 70%, 70%, 0.7)`);
    coreGradient.addColorStop(0.7, `hsla(${coreHue + 60}, 60%, 50%, 0.3)`);
    coreGradient.addColorStop(1, 'transparent');

    ctx.beginPath();
    ctx.arc(0, 0, coreSize, 0, Math.PI * 2);
    ctx.fillStyle = coreGradient;
    ctx.shadowBlur = 30 + bass * 40;
    ctx.shadowColor = `hsla(${coreHue}, 80%, 70%, 0.8)`;
    ctx.fill();
    ctx.shadowBlur = 0;

    // Outer rings
    for (let ring = 1; ring <= 3; ring++) {
      const ringRadius = maxRadius * (0.5 + ring * 0.2) * (1 + bass * 0.1);
      const ringOpacity = 0.1 + mid * 0.15;
      const ringHue = coreHue + ring * 40;

      ctx.strokeStyle = `hsla(${ringHue}, 60%, 60%, ${ringOpacity})`;
      ctx.lineWidth = 1 + treble * 2;
      ctx.beginPath();
      ctx.arc(0, 0, ringRadius, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();

    // Frequency bars around the edge
    const barCount = 32;
    for (let i = 0; i < barCount; i++) {
      const angle = (i / barCount) * Math.PI * 2 - Math.PI / 2;
      const freqIndex = Math.floor((i / barCount) * Math.min(freqArray.length, 128));
      const freqValue = (freqArray[freqIndex] || 0) / 255;

      const barLength = 10 + freqValue * 50 * intensity;
      const barHue = (i / barCount) * 360;
      const barOpacity = 0.3 + freqValue * 0.7;

      const x1 = centerX + Math.cos(angle) * (maxRadius - 20);
      const y1 = centerY + Math.sin(angle) * (maxRadius - 20);
      const x2 = centerX + Math.cos(angle) * (maxRadius - 20 - barLength);
      const y2 = centerY + Math.sin(angle) * (maxRadius - 20 - barLength);

      ctx.strokeStyle = `hsla(${barHue}, 70%, 60%, ${barOpacity})`;
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      if (freqValue > 0.6) {
        ctx.shadowBlur = 10;
        ctx.shadowColor = `hsla(${barHue}, 80%, 50%, 0.8)`;
        ctx.stroke();
        ctx.shadowBlur = 0;
      }
    }

    animationRef.current = requestAnimationFrame(draw);
  }, [bassLevel, midLevel, trebleLevel, intensity, freqArray]);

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
    animationRef.current = requestAnimationFrame(draw);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [draw]);

  return (
    <div ref={containerRef} className="w-full h-full relative overflow-hidden bg-black">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
