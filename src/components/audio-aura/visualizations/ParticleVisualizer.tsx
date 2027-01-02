import { useEffect, useRef } from 'react';
import type { FrequencyData } from '../../../hooks/useAudioVisualizer';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  hue: number;
  life: number;
  isBurst: boolean;
}

interface ParticleVisualizerProps {
  frequencyData: FrequencyData;
  intensity: number;
}

export function ParticleVisualizer({ frequencyData, intensity }: ParticleVisualizerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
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

    const { frequencyData: freqData, bassLevel, midLevel } = frequencyData;

    timeRef.current += 0.01; // Slower time
    const time = timeRef.current;

    // Bass hit detection - higher threshold
    const bassHit = bassLevel > 0.6 && bassLevel > lastBassRef.current + 0.2;
    lastBassRef.current = bassLevel;

    // Initialize base particles
    const baseCount = 120;
    if (particlesRef.current.filter(p => !p.isBurst).length < baseCount) {
      const angle = Math.random() * Math.PI * 2;
      const dist = 100 + Math.random() * 180;
      particlesRef.current.push({
        x: centerX + Math.cos(angle) * dist,
        y: centerY + Math.sin(angle) * dist,
        vx: 0,
        vy: 0,
        size: 1 + Math.random() * 1.5, // Smaller base size
        hue: Math.random() * 360,
        life: 999,
        isBurst: false,
      });
    }

    // Spawn burst on bass hit - fewer, smaller, slower
    if (bassHit) {
      const burstCount = 10 + Math.floor(bassLevel * 10);
      for (let i = 0; i < burstCount; i++) {
        const angle = (i / burstCount) * Math.PI * 2;
        const speed = 3 + bassLevel * 5; // Much slower
        particlesRef.current.push({
          x: centerX,
          y: centerY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.5 + bassLevel * 1.5, // Smaller
          hue: 280 + Math.random() * 60,
          life: 100, // Longer life for slower fade
          isBurst: true,
        });
      }
    }

    // Clear with slower trail
    ctx.fillStyle = `rgba(5, 5, 15, 0.08)`; // Slower fade = longer trails
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // Central glow - gentler
    const coreSize = 20 + bassLevel * 30 + midLevel * 15;
    const coreHue = (time * 15) % 360; // Slower color rotation
    const coreGrad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, coreSize);
    coreGrad.addColorStop(0, `hsla(${coreHue}, 70%, 75%, ${0.7 + bassLevel * 0.2})`);
    coreGrad.addColorStop(0.5, `hsla(${coreHue + 30}, 60%, 50%, ${0.25 + bassLevel * 0.15})`);
    coreGrad.addColorStop(1, 'transparent');

    ctx.beginPath();
    ctx.arc(centerX, centerY, coreSize, 0, Math.PI * 2);
    ctx.fillStyle = coreGrad;
    ctx.fill();

    // Sample frequency data
    const bassFreq = (freqData[4] || 0) / 255;
    const midFreq = (freqData[32] || 0) / 255;

    // Update particles
    const alive: Particle[] = [];

    for (const p of particlesRef.current) {
      if (p.isBurst) {
        p.vx *= 0.98; // Slower decay
        p.vy *= 0.98;
        p.life--;
        if (p.life <= 0) continue;
      } else {
        const dx = centerX - p.x;
        const dy = centerY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;

        // Slower, gentler orbital motion
        const orbitSpeed = 0.012 + midFreq * 0.02;
        p.vx += (-dy / dist) * orbitSpeed;
        p.vy += (dx / dist) * orbitSpeed;

        // Gentler attraction/repulsion
        const force = (bassLevel - 0.3) * 0.08;
        p.vx += (dx / dist) * force;
        p.vy += (dy / dist) * force;

        // Gentler frequency push
        const pushForce = bassFreq * 1.5 * intensity;
        p.vx -= (dx / dist) * pushForce;
        p.vy -= (dy / dist) * pushForce;
      }

      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.985; // More damping = slower movement
      p.vy *= 0.985;

      // Respawn if out of bounds
      if (!p.isBurst && (p.x < -30 || p.x > width + 30 || p.y < -30 || p.y > height + 30)) {
        const angle = Math.random() * Math.PI * 2;
        const dist = 120 + Math.random() * 120;
        p.x = centerX + Math.cos(angle) * dist;
        p.y = centerY + Math.sin(angle) * dist;
        p.vx = 0;
        p.vy = 0;
      }

      alive.push(p);

      // Smaller sizes with gentle audio response
      const size = p.size * (1 + bassLevel * 0.6 + midFreq * 0.4);
      const alpha = p.isBurst ? (p.life / 100) * 0.7 : 0.5 + bassFreq * 0.2 + midFreq * 0.15;

      // Slower hue shift
      p.hue = (p.hue + bassLevel * 0.3) % 360;

      // Draw particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue}, ${65 + bassLevel * 15}%, ${55 + midFreq * 15}%, ${alpha})`;
      ctx.fill();
    }

    particlesRef.current = alive;

    // Draw connections - subtle
    const maxConnections = 60;
    const connDist = 45 + bassLevel * 20;
    ctx.lineWidth = 0.4 + midLevel * 0.3;

    for (let i = 0; i < Math.min(maxConnections, alive.length); i++) {
      const p1 = alive[i];
      if (p1.isBurst) continue;

      for (let j = i + 1; j < Math.min(i + 4, alive.length); j++) {
        const p2 = alive[j];
        if (p2.isBurst) continue;

        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = dx * dx + dy * dy;

        if (dist < connDist * connDist) {
          const alpha = (1 - Math.sqrt(dist) / connDist) * 0.15;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `hsla(${(p1.hue + p2.hue) / 2}, 45%, 55%, ${alpha})`;
          ctx.stroke();
        }
      }
    }

    // Frequency ring - gentler
    const ringRadius = 80 + bassLevel * 30 + midLevel * 15;
    const segments = 32;

    ctx.lineCap = 'round';
    for (let i = 0; i < segments; i++) {
      const angle = (i / segments) * Math.PI * 2 - Math.PI / 2;
      const freqIdx = Math.floor((i / segments) * 48);
      const val = (freqData[freqIdx] || 0) / 255;

      const inner = ringRadius;
      const outer = ringRadius + 8 + val * 40 * intensity;
      const hue = (i / segments) * 360;

      ctx.beginPath();
      ctx.moveTo(centerX + Math.cos(angle) * inner, centerY + Math.sin(angle) * inner);
      ctx.lineTo(centerX + Math.cos(angle) * outer, centerY + Math.sin(angle) * outer);
      ctx.strokeStyle = `hsla(${hue}, 65%, 55%, ${0.35 + val * 0.4})`;
      ctx.lineWidth = 2 + val * 2;
      ctx.stroke();
    }

  }, [frequencyData, intensity]);

  return (
    <div ref={containerRef} className="w-full h-full relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #050510, #0a0a1a, #0f0520)' }}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
