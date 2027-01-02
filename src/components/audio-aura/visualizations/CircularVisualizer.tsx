import { useEffect, useRef } from 'react';
import type { FrequencyData } from '../../../hooks/useAudioVisualizer';

interface CircularVisualizerProps {
  frequencyData: FrequencyData;
  intensity: number;
}

export function CircularVisualizer({ frequencyData, intensity }: CircularVisualizerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timeRef = useRef(0);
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
    const { frequencyData: freqData, bassLevel } = frequencyData;
    const bufferLength = freqData.length;

    timeRef.current += 0.016;
    const time = timeRef.current;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    const baseRadius = Math.min(canvasWidth, canvasHeight) * 0.15;
    const radiusPulse = bassLevel * 30 * intensity;

    // Draw multiple rings
    for (let ring = 0; ring < 3; ring++) {
      const ringRadius = baseRadius + ring * 60 + radiusPulse;
      const alpha = 1 - ring * 0.3;

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(time * 0.2 * (ring % 2 === 0 ? 1 : -1));

      ctx.beginPath();
      const segments = 180;

      for (let i = 0; i < segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        const freqIndex = Math.floor((i / segments) * bufferLength * 0.5);
        const value = freqData[freqIndex] / 255;

        const barLength = value * 100 * intensity;
        const r = ringRadius + barLength;

        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r;

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      ctx.closePath();
      // Add color based on ring - inner cyan, outer pink
      const ringHue = 200 + ring * 60 + time * 8;
      ctx.strokeStyle = `hsla(${ringHue}, ${50 + bassLevel * 30}%, ${60 + (1 - ring * 0.2) * 15}%, ${alpha * 0.85})`;
      ctx.lineWidth = 1 + bassLevel * 2;
      ctx.stroke();

      // Inner glow with color
      ctx.beginPath();
      ctx.arc(0, 0, ringRadius * 0.8, 0, Math.PI * 2);
      const glowHue = 200 + ring * 60 + time * 8;
      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, ringRadius);
      gradient.addColorStop(0, `hsla(${glowHue}, 60%, 60%, ${0.08 * bassLevel})`);
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.fill();

      ctx.restore();
    }


    // Outer particles
    const particleCount = 50;
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2 + time * 0.5;
      const freqIndex = Math.floor((i / particleCount) * bufferLength * 0.3);
      const value = freqData[freqIndex] / 255;

      const distance = baseRadius * 3 + value * 100 * intensity;
      const x = centerX + Math.cos(angle) * distance;
      const y = centerY + Math.sin(angle) * distance;
      const size = 1 + value * 4;

      // Colored particles based on position
      const particleHue = (i / particleCount) * 120 + 200 + time * 5;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${particleHue}, ${50 + value * 40}%, ${55 + value * 25}%, ${value * 0.85})`;
      ctx.fill();
    }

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
