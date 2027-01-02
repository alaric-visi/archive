import { useEffect, useRef } from 'react';
import type { FrequencyData } from '../../../hooks/useAudioVisualizer';

interface OscilloscopeVisualizerProps {
  frequencyData: FrequencyData;
  intensity: number;
}

export function OscilloscopeVisualizer({ frequencyData, intensity }: OscilloscopeVisualizerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const historyRef = useRef<number[][]>([]);
  const smoothDataRef = useRef<number[]>([]);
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
    const { timeData, frequencyData: freqData, bassLevel, midLevel, trebleLevel } = frequencyData;
    const bufferLength = Math.min(timeData.length, 512); // Limit buffer for smoother line

    // Clear with slight fade for smooth trails
    ctx.fillStyle = 'rgba(5, 5, 15, 0.3)';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // Draw subtle grid
    ctx.strokeStyle = 'rgba(100, 150, 200, 0.08)';
    ctx.lineWidth = 1;

    // Vertical lines
    for (let x = 0; x <= canvasWidth; x += 80) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvasHeight);
      ctx.stroke();
    }

    // Horizontal lines
    for (let y = 0; y <= canvasHeight; y += 80) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvasWidth, y);
      ctx.stroke();
    }

    // Center line with color
    const centerGradient = ctx.createLinearGradient(0, centerY, width, centerY);
    centerGradient.addColorStop(0, 'rgba(80, 200, 255, 0.1)');
    centerGradient.addColorStop(0.5, 'rgba(150, 100, 255, 0.2)');
    centerGradient.addColorStop(1, 'rgba(255, 100, 150, 0.1)');
    ctx.strokeStyle = centerGradient;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    ctx.stroke();

    // Smooth the time data for calmer movement
    if (smoothDataRef.current.length !== bufferLength) {
      smoothDataRef.current = Array.from<number>(timeData).slice(0, bufferLength);
    }
    for (let i = 0; i < bufferLength; i++) {
      smoothDataRef.current[i] += (timeData[i] - smoothDataRef.current[i]) * 0.3;
    }
    const smoothData = smoothDataRef.current;

    // Store history for persistence effect (reduced)
    const currentWave: number[] = [];
    for (let i = 0; i < bufferLength; i += 4) { // Sample every 4th point
      currentWave.push(smoothData[i]);
    }

    historyRef.current.unshift(currentWave);
    if (historyRef.current.length > 5) { // Reduced from 10
      historyRef.current.pop();
    }

    // Draw historical waves with color fade - more visible
    historyRef.current.forEach((wave, histIndex) => {
      const alpha = (1 - histIndex / historyRef.current.length) * 0.35;
      const hue = 200 + histIndex * 25;

      ctx.beginPath();
      ctx.strokeStyle = `hsla(${hue}, 80%, 65%, ${alpha})`;
      ctx.lineWidth = 1.5 + (1 - histIndex / historyRef.current.length);

      const sliceWidth = width / wave.length;
      let x = 0;

      for (let i = 0; i < wave.length; i++) {
        const v = (wave[i] / 128.0 - 1);
        const amplitude = height * 0.38 * intensity;
        const y = centerY + v * amplitude;

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
        x += sliceWidth;
      }

      ctx.stroke();
    });

    // Draw main waveform with gradient color
    const amplitude = height * 0.4 * intensity; // Increased amplitude

    // Create gradient along the wave - more vibrant
    const waveGradient = ctx.createLinearGradient(0, 0, width, 0);
    waveGradient.addColorStop(0, `hsla(180, 100%, 65%, ${0.85 + bassLevel * 0.15})`);
    waveGradient.addColorStop(0.3, `hsla(220, 90%, 70%, ${0.85 + midLevel * 0.15})`);
    waveGradient.addColorStop(0.6, `hsla(280, 85%, 65%, ${0.85 + midLevel * 0.15})`);
    waveGradient.addColorStop(1, `hsla(320, 90%, 65%, ${0.85 + trebleLevel * 0.15})`);

    ctx.beginPath();
    ctx.strokeStyle = waveGradient;
    ctx.lineWidth = 3 + bassLevel * 3;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const sliceWidth = canvasWidth / bufferLength;
    let x = 0;

    for (let i = 0; i < bufferLength; i++) {
      const v = (smoothData[i] / 128.0 - 1);
      const y = centerY + v * amplitude;

      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
      x += sliceWidth;
    }

    ctx.stroke();

    // Add stronger glow effect
    ctx.shadowBlur = 20 + bassLevel * 30;
    ctx.shadowColor = `hsla(220, 100%, 65%, 0.7)`;
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Second glow layer for more intensity
    ctx.shadowBlur = 40 + bassLevel * 40;
    ctx.shadowColor = `hsla(260, 80%, 55%, 0.4)`;
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Draw Lissajous figure in corner - smaller and calmer
    const lissajousSize = Math.min(width, height) * 0.1;
    const lissajousCenterX = width - lissajousSize - 30;
    const lissajousCenterY = lissajousSize + 30;

    // Lissajous border
    ctx.strokeStyle = 'rgba(150, 100, 255, 0.2)';
    ctx.lineWidth = 1;
    ctx.strokeRect(
      lissajousCenterX - lissajousSize - 10,
      lissajousCenterY - lissajousSize - 10,
      lissajousSize * 2 + 20,
      lissajousSize * 2 + 20
    );

    ctx.beginPath();
    const lissGradient = ctx.createRadialGradient(
      lissajousCenterX, lissajousCenterY, 0,
      lissajousCenterX, lissajousCenterY, lissajousSize
    );
    lissGradient.addColorStop(0, 'hsla(280, 70%, 70%, 0.6)');
    lissGradient.addColorStop(1, 'hsla(200, 60%, 60%, 0.3)');
    ctx.strokeStyle = lissGradient;
    ctx.lineWidth = 1.5;

    const lissStep = 8; // Sample less frequently
    for (let i = 0; i < bufferLength - lissStep; i += lissStep) {
      const xVal = ((smoothData[i] / 128.0) - 1) * lissajousSize * 0.8;
      const yVal = ((smoothData[i + lissStep] / 128.0) - 1) * lissajousSize * 0.8;

      if (i === 0) {
        ctx.moveTo(lissajousCenterX + xVal, lissajousCenterY + yVal);
      } else {
        ctx.lineTo(lissajousCenterX + xVal, lissajousCenterY + yVal);
      }
    }
    ctx.stroke();

    // Draw frequency spectrum at bottom with colors - more intense
    const spectrumHeight = 80;
    const barCount = 64;
    const barWidth = (width - 40) / barCount;
    const spectrumY = height - spectrumHeight - 20;

    for (let i = 0; i < barCount; i++) {
      const index = Math.floor((i / barCount) * freqData.length * 0.5);
      const value = (freqData[index] || 0) / 255;
      const barHeight = value * spectrumHeight * intensity;

      // Color based on frequency - more saturated
      const hue = 180 + (i / barCount) * 150;
      const saturation = 80 + value * 20;
      const lightness = 55 + value * 25;

      ctx.fillStyle = `hsla(${hue}, ${saturation}%, ${lightness}%, ${0.5 + value * 0.5})`;
      ctx.fillRect(20 + i * barWidth, spectrumY + spectrumHeight - barHeight, barWidth - 2, barHeight);

      // Add glow on peaks - stronger
      if (value > 0.4) {
        ctx.shadowBlur = 12 + value * 10;
        ctx.shadowColor = `hsla(${hue}, 100%, 60%, 0.8)`;
        ctx.fillRect(20 + i * barWidth, spectrumY + spectrumHeight - barHeight, barWidth - 2, barHeight);
        ctx.shadowBlur = 0;
      }
    }

    // Labels with color
    ctx.font = '11px monospace';

    ctx.fillStyle = 'rgba(200, 150, 255, 0.5)';
    ctx.fillText('XY', lissajousCenterX - lissajousSize - 5, lissajousCenterY - lissajousSize - 15);

    ctx.fillStyle = 'rgba(255, 150, 200, 0.5)';
    ctx.fillText('SPECTRUM', 20, spectrumY - 5);



  }, [frequencyData, intensity]);

  return (
    <div ref={containerRef} className="w-full h-full relative overflow-hidden" style={{ background: 'linear-gradient(to bottom, #050510, #0a0a1a)' }}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />
    </div>
  );
}
