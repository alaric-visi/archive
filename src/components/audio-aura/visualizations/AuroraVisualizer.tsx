import { useRef, useMemo } from 'react';
import type { FrequencyData } from '../../../hooks/useAudioVisualizer';

interface AuroraVisualizerProps {
  frequencyData: FrequencyData;
  intensity: number;
}

const AURORA_COLORS = [
  { h: 160, s: 80, l: 50 },
  { h: 140, s: 70, l: 45 },
  { h: 180, s: 60, l: 55 },
  { h: 270, s: 60, l: 60 },
  { h: 300, s: 50, l: 55 },
  { h: 200, s: 70, l: 50 },
];

export function AuroraVisualizer({ frequencyData, intensity }: AuroraVisualizerProps) {
  const timeRef = useRef(0);
  const smoothBassRef = useRef(0);
  const smoothMidRef = useRef(0);
  const smoothTrebleRef = useRef(0);

  // Faster smoothing for more responsiveness, but still smooth
  const smoothing = 0.25;
  smoothBassRef.current += (frequencyData.bassLevel - smoothBassRef.current) * smoothing;
  smoothMidRef.current += (frequencyData.midLevel - smoothMidRef.current) * smoothing;
  smoothTrebleRef.current += (frequencyData.trebleLevel - smoothTrebleRef.current) * smoothing;

  const bassLevel = smoothBassRef.current;
  const midLevel = smoothMidRef.current;
  const trebleLevel = smoothTrebleRef.current;
  const freqArray = frequencyData.frequencyData;

  timeRef.current += 0.008;
  const time = timeRef.current;

  const numRibbons = 4; // Reduced from 8

  const stars = useMemo(() =>
    Array.from({ length: 30 }, (_, i) => ({
      x: (i * 31 + 17) % 100,
      y: (i * 19 + 7) % 70 + 25,
      size: 0.5 + Math.random() * 1.5,
      speed: 0.5 + Math.random() * 2,
      offset: Math.random() * Math.PI * 2,
    }))
    , []);

  const generateSmoothWave = (ribbonIndex: number, numPoints: number = 20) => {
    const points: { x: number; y: number }[] = [];
    const baseY = 15 + ribbonIndex * 7;
    const freqOffset = Math.floor((ribbonIndex / numRibbons) * Math.min(freqArray.length, 64));
    const ribbonPhase = ribbonIndex * 0.5;

    for (let i = 0; i <= numPoints; i++) {
      const t = i / numPoints;
      const x = t * 100;

      // Smoother, slower base waves
      const wave1 = Math.sin(time * 0.4 + t * 3 + ribbonPhase) * 6;
      const wave2 = Math.sin(time * 0.25 + t * 5 + ribbonPhase * 1.5) * 4;
      const wave3 = Math.sin(time * 0.15 + t * 2 + ribbonPhase * 0.8) * 3;

      // MUCH more reactive to frequencies
      const freqIndex = freqOffset + Math.floor(t * 48);
      const freqValue = (freqArray[Math.min(freqIndex, freqArray.length - 1)] || 0) / 255;
      const freqWave = freqValue * 35 * intensity; // Increased from 15 to 35

      // Strong bass response
      const bassBoost = bassLevel * 25 * intensity; // Increased from 10 to 25

      // Mid frequencies add vertical movement
      const midBoost = midLevel * 15 * Math.sin(time + t * 4);

      points.push({
        x,
        y: baseY + wave1 + wave2 + wave3 + freqWave + bassBoost + midBoost,
      });
    }

    return points;
  };

  const createSmoothPath = (points: { x: number; y: number }[], ribbonHeight: number) => {
    if (points.length < 2) return '';

    let path = `M ${points[0].x},${points[0].y}`;

    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[Math.max(0, i - 1)];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[Math.min(points.length - 1, i + 2)];

      const tension = 0.4; // Increased for smoother curves
      const cp1x = p1.x + (p2.x - p0.x) * tension;
      const cp1y = p1.y + (p2.y - p0.y) * tension;
      const cp2x = p2.x - (p3.x - p1.x) * tension;
      const cp2y = p2.y - (p3.y - p1.y) * tension;

      path += ` C ${cp1x},${cp1y} ${cp2x},${cp2y} ${p2.x},${p2.y}`;
    }

    const lastPoint = points[points.length - 1];
    const firstPoint = points[0];
    path += ` L ${lastPoint.x},${lastPoint.y + ribbonHeight}`;
    path += ` L ${firstPoint.x},${firstPoint.y + ribbonHeight}`;
    path += ' Z';

    return path;
  };

  const getRibbonColor = (index: number) => {
    const colorIndex = index % AURORA_COLORS.length;
    const nextColorIndex = (index + 1) % AURORA_COLORS.length;
    const color = AURORA_COLORS[colorIndex];
    const nextColor = AURORA_COLORS[nextColorIndex];

    // More dramatic color shifts with audio
    const hueShift = Math.sin(time * 0.3 + index) * 20 + trebleLevel * 40 + bassLevel * 30;
    const satBoost = bassLevel * 30 + midLevel * 15;
    const lightBoost = midLevel * 15 + bassLevel * 10;

    return {
      main: `hsl(${color.h + hueShift}, ${Math.min(100, color.s + satBoost)}%, ${Math.min(80, color.l + lightBoost)}%)`,
      glow: `hsl(${nextColor.h + hueShift}, ${Math.min(100, nextColor.s + satBoost)}%, ${Math.min(85, nextColor.l + lightBoost + 15)}%)`,
    };
  };

  // Ribbon height reacts to bass
  const ribbonHeight = 25 + bassLevel * 30;

  // Global brightness pulse with bass
  const globalBrightness = 1 + bassLevel * 0.5;

  return (
    <div className="w-full h-full relative overflow-hidden" style={{ background: 'linear-gradient(to bottom, #050510 0%, #0a0a18 40%, #0d1020 100%)' }}>
      {/* Stars */}
      {stars.map((star, i) => {
        const twinkle = Math.sin(time * star.speed + star.offset) * 0.5 + 0.5;
        const colorHue = (i * 40) % 360;
        const isColoredStar = i % 4 === 0;
        const starPulse = 1 + bassLevel * 0.5;

        return (
          <div
            key={`star-${i}`}
            className="absolute rounded-full"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${(star.size + twinkle * trebleLevel * 3) * starPulse}px`,
              height: `${(star.size + twinkle * trebleLevel * 3) * starPulse}px`,
              backgroundColor: isColoredStar
                ? `hsla(${colorHue}, 70%, 75%, ${0.5 + twinkle * 0.5})`
                : `rgba(255,255,255,${0.4 + twinkle * 0.6})`,
              boxShadow: isColoredStar
                ? `0 0 ${6 + twinkle * 6 + bassLevel * 8}px hsla(${colorHue}, 80%, 65%, 0.6)`
                : `0 0 ${3 + bassLevel * 4}px rgba(255,255,255,0.5)`,
              transition: 'width 0.1s, height 0.1s',
            }}
          />
        );
      })}

      {/* Aurora ribbons */}
      <svg
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <defs>
          {Array.from({ length: numRibbons }).map((_, i) => {
            const colors = getRibbonColor(i);
            const opacity = (0.4 + (i / numRibbons) * 0.4 + bassLevel * 0.3) * globalBrightness;

            return (
              <linearGradient key={`grad-${i}`} id={`aurora-grad-${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={colors.main} stopOpacity={0} />
                <stop offset="10%" stopColor={colors.main} stopOpacity={opacity * 0.4} />
                <stop offset="25%" stopColor={colors.glow} stopOpacity={opacity * 0.7} />
                <stop offset="40%" stopColor={colors.main} stopOpacity={opacity * 0.9} />
                <stop offset="50%" stopColor={colors.glow} stopOpacity={opacity} />
                <stop offset="60%" stopColor={colors.main} stopOpacity={opacity * 0.9} />
                <stop offset="75%" stopColor={colors.glow} stopOpacity={opacity * 0.7} />
                <stop offset="90%" stopColor={colors.main} stopOpacity={opacity * 0.4} />
                <stop offset="100%" stopColor={colors.main} stopOpacity={0} />
              </linearGradient>
            );
          })}


          {/* Filters removed for performance */}
        </defs>

        {Array.from({ length: numRibbons }).map((_, i) => {
          const ribbonIdx = numRibbons - 1 - i;
          const points = generateSmoothWave(ribbonIdx);
          const path = createSmoothPath(points, ribbonHeight);
          const baseOpacity = 0.5 + (i / numRibbons) * 0.4 + midLevel * 0.2;

          return (
            <g key={`ribbon-${i}`}>
              {/* Core ribbon only - removed glow layers for performance */}
              <path
                d={path}
                fill={`url(#aurora-grad-${ribbonIdx})`}
                opacity={baseOpacity * globalBrightness}
              />
              <path
                d={path}
                fill={`url(#aurora-grad-${ribbonIdx})`}
                opacity={baseOpacity * 0.3 * globalBrightness}
                style={{ mixBlendMode: 'screen' }}
              />
            </g>
          );
        })}
      </svg>

      {/* Vertical light rays */}
      {Array.from({ length: 5 }).map((_, i) => { // Reduced from 8 to 5 rays
        const freqIndex = Math.floor((i / 20) * Math.min(freqArray.length, 80));
        const freqValue = (freqArray[freqIndex] || 0) / 255;
        const rayHeight = 15 + freqValue * 70 * intensity; // More reactive
        const rayOpacity = 0.15 + freqValue * 0.5; // More visible
        const xPos = 10 + i * 15; // Adjusted spacing for fewer rays
        const hue = 140 + i * 8 + freqValue * 60 + bassLevel * 40;

        return (
          <div
            key={`ray-${i}`}
            className="absolute bottom-0 pointer-events-none"
            style={{
              left: `${xPos}%`,
              width: `${4 + freqValue * 4}px`,
              height: `${rayHeight}%`,
              background: `linear-gradient(to top, 
                hsla(${hue}, 80%, 55%, ${rayOpacity}) 0%,
                hsla(${hue + 30}, 70%, 65%, ${rayOpacity * 0.8}) 40%,
                hsla(${hue + 60}, 60%, 70%, ${rayOpacity * 0.4}) 70%,
                transparent 100%
              )`,
              filter: `blur(${3 + freqValue * 3}px)`,
              transform: `translateX(-50%)`,
              transition: 'height 0.08s ease-out, width 0.08s ease-out',
            }}
          />
        );
      })}

      {/* Colored particles that react to audio */}
      {Array.from({ length: 10 }).map((_, i) => {
        const particleX = 3 + (i * 3.3) % 94;
        const baseY = 10 + (i % 5) * 15;
        const floatY = Math.sin(time * 0.5 + i * 0.4) * 6;
        const floatX = Math.sin(time * 0.35 + i * 0.6) * 4;
        const freqIndex = Math.floor((i / 30) * Math.min(freqArray.length, 64));
        const freqValue = (freqArray[freqIndex] || 0) / 255;
        const particleOpacity = 0.4 + freqValue * 0.6 + trebleLevel * 0.3;
        const hue = 140 + (i * 20) % 160 + bassLevel * 50;
        const size = 3 + freqValue * 4 + bassLevel * 3;

        return (
          <div
            key={`particle-${i}`}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: `${particleX + floatX}%`,
              top: `${baseY + floatY}%`,
              width: `${size}px`,
              height: `${size}px`,
              backgroundColor: `hsla(${hue}, 75%, 65%, ${particleOpacity})`,
              boxShadow: `0 0 ${10 + bassLevel * 12 + freqValue * 8}px hsla(${hue}, 85%, 55%, ${particleOpacity * 0.9})`,
              transition: 'width 0.1s, height 0.1s, box-shadow 0.1s',
            }}
          />
        );
      })}

      {/* Bottom glow reflection */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: '25%',
          background: `linear-gradient(to top, 
            hsla(180, 60%, 30%, ${0.12 + bassLevel * 0.15}) 0%,
            hsla(200, 50%, 25%, ${0.08 + midLevel * 0.1}) 40%,
            transparent 100%
          )`,
        }}
      />

      {/* Subtle vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 40%, transparent 40%, rgba(0,0,0,0.3) 100%)',
        }}
      />
    </div>
  );
}
