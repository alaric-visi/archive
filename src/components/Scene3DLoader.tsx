import React from 'react';
import './Scene3DLoader.css';

export interface Scene3DLoaderProps {
  slug: string;
  title: string;
  index: string;
  subtitle: string;
  accent: string;
  backdrop: string;
  light?: boolean;
  visible: boolean;
}

const SceneGlyph: React.FC<{ slug: string }> = ({ slug }) => {
  const common = {
    viewBox: '0 0 64 64',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'scene3d-loader__glyph',
    'aria-hidden': true,
  };

  switch (slug) {
    case 'pip':
      return (
        <svg {...common}>
          <circle cx="30" cy="32" r="14" />
          <path d="M44 32l10-7v14l-10-7z" />
          <circle cx="24" cy="29" r="2" fill="currentColor" stroke="none" />
          <path d="M30 14v4M30 46v4M16 22l3 2M16 42l3-2M40 20l-2 3M40 44l-2-3M12 32h4" />
        </svg>
      );
    case 'great-white':
      return (
        <svg {...common}>
          <path d="M10 34c9-9 21-11 35-4l9-7-3 9 3 9-9-7c-14 7-26 5-35-4z" />
          <path d="M27 25l5-11 5 11" />
          <path d="M28 38l-4 8 8-5" />
          <circle cx="19" cy="32" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'canyon-run':
      return (
        <svg {...common}>
          <path d="M32 14l5 16 15 10-15 2-5 8-5-8-15-2 15-10 5-16z" />
          <path d="M10 52l12-10 10 6 10-8 12 12" />
        </svg>
      );
    case 'borg-diamond':
      return (
        <svg {...common}>
          <polygon points="32,8 54,32 32,56 10,32" />
          <polygon points="32,18 44,32 32,46 20,32" />
          <path d="M32 8v10M32 46v10M10 32h10M44 32h10" />
          <circle cx="32" cy="32" r="3" />
        </svg>
      );
    case 't-6-jedi-shuttle':
      return (
        <svg {...common}>
          <path d="M32 12a20 20 0 1 1 0 40" />
          <path d="M32 18a14 14 0 1 1 0 28" />
          <rect x="14" y="28" width="22" height="8" rx="3" />
          <path d="M14 32h-5M36 32h16" />
        </svg>
      );
    case 'n-1-starfighter':
      return (
        <svg {...common}>
          <path d="M32 10l4 24-4 18-4-18 4-24z" />
          <path d="M16 20v16M48 20v16" />
          <path d="M16 28c6 0 10 2 12 5M48 28c-6 0-10 2-12 5" />
          <circle cx="16" cy="18" r="2" />
          <circle cx="48" cy="18" r="2" />
        </svg>
      );
    case 'clawdia':
    default:
      return (
        <svg {...common}>
          <ellipse cx="32" cy="37" rx="7" ry="13" />
          <path d="M27 28c-7-4-11-10-8-16 3-3 6-1 6 4 0 3 2 5 4 6" />
          <path d="M37 28c7-4 11-10 8-16-3-3-6-1-6 4 0 3-2 5-4 6" />
          <path d="M25 34l-10-2M39 34l10-2M25 40l-10 3M39 40l10 3M26 46l-8 6M38 46l8 6" />
        </svg>
      );
  }
};

export const Scene3DLoader: React.FC<Scene3DLoaderProps> = ({
  slug,
  title,
  index,
  subtitle,
  accent,
  backdrop,
  light = false,
  visible,
}) => {
  return (
    <div
      className={`scene3d-loader ${light ? 'scene3d-loader--light' : ''} ${visible ? '' : 'scene3d-loader--hidden'}`}
      style={{
        backgroundColor: backdrop,
        ['--scene-accent' as string]: accent,
      }}
      role="status"
      aria-live="polite"
      aria-label={`Loading ${title} 3D scene`}
    >
      <div className="scene3d-loader__orb">
        <svg className="scene3d-loader__ring" viewBox="0 0 120 120" aria-hidden="true">
          <circle className="scene3d-loader__track" cx="60" cy="60" r="56" />
          <circle className="scene3d-loader__arc" cx="60" cy="60" r="56" />
        </svg>

        <svg className="scene3d-loader__reticle" viewBox="0 0 120 120" aria-hidden="true">
          <circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="2 7"
          />
        </svg>

        <div className="scene3d-loader__window">
          <SceneGlyph slug={slug} />
        </div>
      </div>

      <div className="scene3d-loader__meta font-label-mono">
        <span className="scene3d-loader__eyebrow">3D Scene // {index}</span>
        <span className="scene3d-loader__title">Loading {title}</span>
        <span className="scene3d-loader__subtitle">{subtitle}</span>
        <div className="scene3d-loader__bar" aria-hidden="true">
          <div className="scene3d-loader__bar-fill" />
        </div>
      </div>
    </div>
  );
};
