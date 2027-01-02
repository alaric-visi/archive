import { useRef, useEffect, useCallback, useMemo } from 'react';
import type { FrequencyData } from '../../../hooks/useAudioVisualizer';

interface GalaxyVisualizerProps {
  frequencyData: FrequencyData;
  intensity: number;
}

interface Star {
  x: number;
  y: number;
  z: number;
  speed: number;
  hue: number;
}

export function GalaxyVisualizer({ frequencyData, intensity }: GalaxyVisualizerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | undefined>(undefined);
  const timeRef = useRef(0);
  const lastBassRef = useRef(0);
  const sizeRef = useRef({ width: 0, height: 0 });

  const { bassLevel, midLevel, trebleLevel, frequencyData: freqArray } = frequencyData;

  // Pre-generate stars once
  const stars = useMemo<Star[]>(() => {
    return Array.from({ length: 200 }, () => ({
      x: (Math.random() - 0.5) * 2,
      y: (Math.random() - 0.5) * 2,
      z: Math.random(),
      speed: 0.3 + Math.random() * 0.7,
      hue: Math.random() > 0.7 ? 200 + Math.random() * 60 : -1, // -1 = white
    }));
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
    const centerX = canvasWidth / 2;
    const centerY = canvasHeight / 2;

    timeRef.current += 0.016;
    const time = timeRef.current;

    // Detect bass hits
    const bassHit = bassLevel > 0.5 && bassLevel > lastBassRef.current + 0.15;
    lastBassRef.current = bassLevel;

    // Clear with trail effect
    ctx.fillStyle = `rgba(0, 0, 0, ${0.2 + (1 - bassLevel) * 0.15})`;
    ctx.fillRect(0, 0, width, height);

    // Warp speed based on bass
    const warpSpeed = 1 + bassLevel * intensity * 6;

    // Draw stars
    for (let i = 0; i < stars.length; i++) {
      const star = stars[i];

      // Update z position (move towards viewer)
      star.z -= 0.005 * warpSpeed * star.speed;
      if (star.z <= 0) {
        star.z = 1;
        star.x = (Math.random() - 0.5) * 2;
        star.y = (Math.random() - 0.5) * 2;
      }

      // Project to 2D
      const scale = 1 / star.z;
      const x = centerX + star.x * scale * 300;
      const y = centerY + star.y * scale * 300;

      // Skip if off screen
      if (x < 0 || x > width || y < 0 || y > height) continue;

      // Size based on depth and bass
      const size = Math.max(0.5, (1 - star.z) * 4 * (1 + bassLevel * intensity));

      // Opacity based on depth
      const opacity = Math.min(1, (1 - star.z) * 1.5);

      // Get frequency value for this star
      const freqIndex = Math.floor((i / stars.length) * Math.min(freqArray.length, 64));
      const freqValue = (freqArray[freqIndex] || 0) / 255;

      // Color
      let color: string;
      if (star.hue === -1) {
        color = `rgba(255, 255, 255, ${opacity})`;
      } else {
        const hue = star.hue + midLevel * 40 + freqValue * 30;
        color = `hsla(${hue}, 70%, 70%, ${opacity})`;
      }

      // Draw star
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      // Draw trail when moving fast
      if (bassLevel > 0.3) {
        const trailX = centerX + star.x * (1 / (star.z + 0.1)) * 300;
        const trailY = centerY + star.y * (1 / (star.z + 0.1)) * 300;

        const gradient = ctx.createLinearGradient(trailX, trailY, x, y);
        gradient.addColorStop(0, 'transparent');
        gradient.addColorStop(1, color);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = size * 0.5;
        ctx.beginPath();
        ctx.moveTo(trailX, trailY);
        ctx.lineTo(x, y);
        ctx.stroke();
      }

      // Glow on loud frequencies
      if (freqValue > 0.5) {
        ctx.shadowBlur = 10 + freqValue * 15;
        ctx.shadowColor = color;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    // Central core with color
    const coreSize = 30 + bassLevel * 60;
    const coreHue = (time * 20) % 360;

    const coreGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, coreSize);
    coreGradient.addColorStop(0, `hsla(${coreHue}, 60%, 95%, ${0.95})`);
    coreGradient.addColorStop(0.2, `hsla(${coreHue + 20}, 70%, 80%, 0.8)`);
    coreGradient.addColorStop(0.5, `hsla(${coreHue + 40}, 60%, 60%, 0.4)`);
    coreGradient.addColorStop(1, 'transparent');

    ctx.beginPath();
    ctx.arc(centerX, centerY, coreSize, 0, Math.PI * 2);
    ctx.fillStyle = coreGradient;
    ctx.shadowBlur = 50 + bassLevel * 80;
    ctx.shadowColor = `hsla(${coreHue}, 70%, 60%, 0.8)`;
    ctx.fill();
    ctx.shadowBlur = 0;

    // Spiral arms
    const numArms = 4;
    for (let arm = 0; arm < numArms; arm++) {
      const armAngle = (arm / numArms) * Math.PI * 2 + time * 0.3;
      const armHue = coreHue + arm * 30;

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(armAngle);

      // Draw spiral
      ctx.beginPath();
      for (let r = 50; r < 300 + midLevel * 100; r += 5) {
        const spiralAngle = r * 0.015 + time * 0.5;
        const freqIndex = Math.floor((r / 400) * Math.min(freqArray.length, 64));
        const freqValue = (freqArray[freqIndex] || 0) / 255;
        const wobble = Math.sin(time * 2 + r * 0.05) * 10 * freqValue;

        const sx = Math.cos(spiralAngle) * (r + wobble);
        const sy = Math.sin(spiralAngle) * (r + wobble) * 0.3; // Flatten for perspective

        if (r === 50) {
          ctx.moveTo(sx, sy);
        } else {
          ctx.lineTo(sx, sy);
        }
      }

      const armOpacity = 0.15 + midLevel * 0.2 + bassLevel * 0.1;
      ctx.strokeStyle = `hsla(${armHue}, 60%, 60%, ${armOpacity})`;
      ctx.lineWidth = 3 + bassLevel * 4;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.restore();
    }

    // Burst effect on bass hit
    if (bassHit) {
      const burstRadius = 100 + bassLevel * 150;
      const burstGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, burstRadius);
      burstGradient.addColorStop(0, `hsla(${coreHue}, 70%, 70%, 0.5)`);
      burstGradient.addColorStop(0.5, `hsla(${coreHue + 30}, 60%, 60%, 0.2)`);
      burstGradient.addColorStop(1, 'transparent');

      ctx.beginPath();
      ctx.arc(centerX, centerY, burstRadius, 0, Math.PI * 2);
      ctx.fillStyle = burstGradient;
      ctx.fill();
    }

    // Frequency ring around center
    const ringRadius = 80 + bassLevel * 40;
    const segments = 32;
    for (let i = 0; i < segments; i++) {
      const angle = (i / segments) * Math.PI * 2 - Math.PI / 2;
      const freqIndex = Math.floor((i / segments) * Math.min(freqArray.length, 64));
      const freqValue = (freqArray[freqIndex] || 0) / 255;

      const barLength = 10 + freqValue * 40 * intensity;
      const barHue = coreHue + (i / segments) * 60;

      const x1 = centerX + Math.cos(angle) * ringRadius;
      const y1 = centerY + Math.sin(angle) * ringRadius;
      const x2 = centerX + Math.cos(angle) * (ringRadius + barLength);
      const y2 = centerY + Math.sin(angle) * (ringRadius + barLength);

      ctx.strokeStyle = `hsla(${barHue}, 70%, 65%, ${0.4 + freqValue * 0.6})`;
      ctx.lineWidth = 2 + freqValue * 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      if (freqValue > 0.6) {
        ctx.shadowBlur = 8;
        ctx.shadowColor = `hsla(${barHue}, 80%, 60%, 0.8)`;
        ctx.stroke();
        ctx.shadowBlur = 0;
      }
    }

    animationRef.current = requestAnimationFrame(draw);
  }, [bassLevel, midLevel, trebleLevel, intensity, freqArray, stars]);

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
