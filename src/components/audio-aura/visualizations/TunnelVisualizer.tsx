import { useEffect, useRef } from 'react';
import type { FrequencyData } from '../../../hooks/useAudioVisualizer';

interface TunnelVisualizerProps {
  frequencyData: FrequencyData;
  intensity: number;
}

export function TunnelVisualizer({ frequencyData, intensity }: TunnelVisualizerProps) {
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
    const { frequencyData: freqData, bassLevel, trebleLevel, midLevel } = frequencyData;

    timeRef.current += 0.008; // Slower time progression
    const time = timeRef.current;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    const segments = 40; // More segments for bigger tunnel
    const rotation = time * (0.15 + bassLevel * 0.25); // Slower rotation

    ctx.save();
    ctx.translate(centerX, centerY);

    for (let i = segments; i >= 0; i--) {
      const depth = i / segments;
      const baseRadius = 50 + i * 20; // Bigger base radius and spacing

      const bassDistortion = Math.sin(time * 1.2 + i * 0.15) * bassLevel * 30 * intensity;
      const trebleDistortion = Math.cos(time * 2 + i * 0.08) * trebleLevel * 15 * intensity;
      const radius = baseRadius + bassDistortion + trebleDistortion;

      ctx.save();
      ctx.rotate(rotation + i * 0.05);

      ctx.beginPath();
      const points = 6 + Math.floor(midLevel * 6);

      for (let j = 0; j <= points; j++) {
        const angle = (j / points) * Math.PI * 2;
        const freqIndex = Math.floor((j / points) * freqData.length * 0.3);
        const value = freqData[freqIndex] / 255;

        const distortion = Math.sin(time * 1.5 + angle * 3) * value * 20 * intensity;
        const r = radius + distortion;

        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r;

        if (j === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      ctx.closePath();

      const alpha = (1 - depth) * 0.9;
      // Add color based on depth - outer rings more colorful
      const hue = 200 + depth * 120 + time * 5; // Slower color shift
      const saturation = 30 + depth * 50 + bassLevel * 20;
      ctx.strokeStyle = `hsla(${hue}, ${saturation}%, ${60 + (1 - depth) * 20}%, ${alpha})`;
      ctx.lineWidth = 1 + (1 - depth) * 2;
      ctx.stroke();

      ctx.restore();
    }

    // Draw radial lines
    const lineCount = 24;
    for (let i = 0; i < lineCount; i++) {
      const angle = (i / lineCount) * Math.PI * 2 + rotation;
      const freqIndex = Math.floor((i / lineCount) * freqData.length * 0.5);
      const value = freqData[freqIndex] / 255;

      const innerRadius = 50; // Match bigger inner radius
      const outerRadius = 50 + segments * 20 + value * 60 * intensity; // Match bigger tunnel

      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * innerRadius, Math.sin(angle) * innerRadius);
      ctx.lineTo(Math.cos(angle) * outerRadius, Math.sin(angle) * outerRadius);

      // Color radial lines based on position
      const lineHue = (i / lineCount) * 120 + 200 + time * 3; // Slower color shift
      ctx.strokeStyle = `hsla(${lineHue}, ${40 + value * 40}%, ${55 + value * 25}%, ${0.15 + value * 0.4})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    ctx.restore();

    // Vignette effect
    const vignette = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, Math.max(canvasWidth, canvasHeight) * 0.7);
    vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vignette.addColorStop(0.7, 'rgba(0, 0, 0, 0.3)');
    vignette.addColorStop(1, 'rgba(0, 0, 0, 0.8)');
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
