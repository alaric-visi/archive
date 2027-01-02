import { useEffect, useRef } from 'react';
import type { FrequencyData } from '../../../hooks/useAudioVisualizer';

interface WaveformVisualizerProps {
  frequencyData: FrequencyData;
  intensity: number;
}

export function WaveformVisualizer({ frequencyData, intensity }: WaveformVisualizerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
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
    const centerY = canvasHeight / 2;
    const { timeData, bassLevel, trebleLevel } = frequencyData;
    const bufferLength = timeData.length;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    // Draw waveform layers - always centered, intensity affects amplitude not position
    const drawWaveformLayer = (yOffset: number, alpha: number, amplitudeScale: number, hueOffset: number) => {
      ctx.beginPath();

      // Color based on hue offset - cyan to pink range
      const hue = 200 + hueOffset + bassLevel * 30;
      ctx.strokeStyle = `hsla(${hue}, ${50 + bassLevel * 25}%, ${60 + trebleLevel * 20}%, ${alpha})`;
      ctx.lineWidth = 1 + bassLevel * 1.5;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      const sliceWidth = canvasWidth / bufferLength;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const v = (timeData[i] / 128.0) - 1; // Normalize to -1 to 1
        // Amplitude scales with intensity, but wave stays centered
        const amplitude = v * canvasHeight * 0.25 * amplitudeScale * intensity;
        const y = centerY + yOffset + amplitude;

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }

        x += sliceWidth;
      }

      ctx.stroke();
    };

    // Main waveform - centered, cyan
    drawWaveformLayer(0, 0.9, 0.6, 0);

    // Subtle ghost layers - reduced offset and opacity
    drawWaveformLayer(3, 0.2, 0.4, 40);
    drawWaveformLayer(-3, 0.2, 0.4, 80);

    // Draw subtle frequency bars at the bottom
    const barCount = 48;
    const barWidth = canvasWidth / barCount;
    const barData = frequencyData.frequencyData;

    for (let i = 0; i < barCount; i++) {
      const index = Math.floor((i / barCount) * barData.length);
      const value = barData[index] / 255;
      // Reduced bar height, intensity affects height but bars stay at bottom
      const barHeight = value * canvasHeight * 0.15 * intensity;

      // Color gradient across bars
      const barHue = 200 + (i / barCount) * 80;
      ctx.fillStyle = `hsla(${barHue}, ${45 + value * 30}%, ${50 + value * 25}%, ${0.15 + value * 0.25})`;
      ctx.fillRect(i * barWidth, canvasHeight - barHeight, barWidth - 2, barHeight);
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
