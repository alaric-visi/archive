import React from 'react';
import './CritterLoader.css';

export interface CritterLoaderProps {
  slug: string;
  title: string;
  index: string;
  subtitle: string;
  accent: string;
  backdrop: string;
  visible: boolean;
}

const SpecimenGlyph: React.FC<{ slug: string }> = ({ slug }) => {
  const common = {
    viewBox: '0 0 64 64',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'critter-loader__glyph',
    'aria-hidden': true,
  };

  switch (slug) {
    case 'butterfly':
      return (
        <svg {...common}>
          <path d="M32 22v24" />
          <path d="M32 28C22 14 10 16 12 28c2 10 13 9 20 5" />
          <path d="M32 28c10-14 22-12 20 0-2 10-13 9-20 5" />
          <path d="M32 35c-8 1-16 7-13 14 3 6 10 3 13-4" />
          <path d="M32 35c8 1 16 7 13 14-3 6-10 3-13-4" />
          <path d="M29 18l-4-6M35 18l4-6" />
        </svg>
      );
    case 'spider':
      return (
        <svg {...common}>
          <circle cx="32" cy="26" r="5" />
          <ellipse cx="32" cy="40" rx="8" ry="10" />
          <path d="M27 24L15 16l-5 8M37 24l12-8 5 8" />
          <path d="M26 28L12 26l-4 10M38 28l14-2 4 10" />
          <path d="M26 32L13 38l-3 10M38 32l13 6 3 10" />
          <path d="M27 36L17 48l-1 8M37 36l10 12 1 8" />
        </svg>
      );
    case 'scorpion':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="36" rx="6" ry="10" />
          <path d="M32 46c0 9 11 11 14 4 3-6-1-12-7-12" />
          <path d="M27 28c-6-4-11-10-8-16 2-3 5-2 6 1" />
          <path d="M37 28c6-4 11-10 8-16-2-3-5-2-6 1" />
          <path d="M26 34l-10-2M38 34l10-2M26 39l-11 2M38 39l11 2M27 44l-9 5M37 44l9 5" />
        </svg>
      );
    case 'dragon':
      return (
        <svg {...common}>
          <path d="M12 40c8-18 16-24 20-12 4-12 12-6 20 12" />
          <path d="M18 35c5-4 10-3 14 1 4-4 9-5 14-1" />
          <path d="M32 16v34" />
          <path d="M29 18l3-6 3 6" />
          <path d="M32 50c-4 3-8 4-12 2" />
        </svg>
      );
    case 'brazilian-treehopper':
      return (
        <svg {...common}>
          <circle cx="32" cy="14" r="3.5" />
          <circle cx="20" cy="21" r="3.5" />
          <circle cx="44" cy="21" r="3.5" />
          <circle cx="24" cy="31" r="3" />
          <circle cx="40" cy="31" r="3" />
          <path d="M32 18v16M23 23l9 7 9-7M27 32l5 4 5-4" />
          <ellipse cx="32" cy="44" rx="10" ry="5" />
          <path d="M24 48l-4 7M32 49v7M40 48l4 7" />
        </svg>
      );
    case 'tardigrade':
      return (
        <svg {...common}>
          <rect x="15" y="22" width="34" height="20" rx="10" />
          <path d="M24 22v20M33 22v20M42 22v20" />
          <path d="M20 42l-2 7M29 42l-1 7M38 42l1 7M46 42l2 7" />
          <circle cx="15" cy="32" r="2.5" />
        </svg>
      );
    case 'diatoms':
      return (
        <svg {...common}>
          <polygon points="32,10 51,21 51,43 32,54 13,43 13,21" />
          <circle cx="32" cy="32" r="11" />
          <circle cx="32" cy="32" r="3.5" />
          <path d="M32 10v11M32 43v11M13 21l10 6M41 37l10 6M51 21l-10 6M23 37l-10 6" />
        </svg>
      );
    case 'bumblebee':
    case 'wasp':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="38" rx="8" ry="12" />
          <circle cx="32" cy="21" r="5" />
          <path d="M25 35h14M25 40h14M27 45h10" />
          <path d="M27 27c-10-8-18-3-14 5 3 5 9 4 13 1" />
          <path d="M37 27c10-8 18-3 14 5-3 5-9 4-13 1" />
          <path d="M29 17l-4-6M35 17l4-6" />
        </svg>
      );
    case 'hammerhead-worm':
      return (
        <svg {...common}>
          <path d="M18 18c4-5 24-5 28 0" />
          <path d="M18 18c2 4 9 4 14 3 5 1 12 1 14-3" />
          <path d="M32 21c0 10-10 11-10 19s14 9 14 16" />
        </svg>
      );
    case 'giraffe-weevil':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="44" rx="8" ry="10" />
          <path d="M32 34V16" />
          <circle cx="32" cy="14" r="3" />
          <path d="M30 12l-5-4M34 12l5-4" />
          <path d="M24 40l-9-3M40 40l9-3M24 46l-10 3M40 46l10 3" />
        </svg>
      );
    case 'trilobite-beetle':
      return (
        <svg {...common}>
          <path d="M32 12c-10 0-17 12-17 24 0 8 7 16 17 16s17-8 17-16c0-12-7-24-17-24z" />
          <path d="M20 26h24M17 33h30M18 40h28M22 46h20" />
          <path d="M32 12v40" />
        </svg>
      );
    case 'cockroach':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="36" rx="9" ry="15" />
          <path d="M29 21c-6-6-12-9-17-8M35 21c6-6 12-9 17-8" />
          <path d="M23 30l-10-4M41 30l10-4M23 37l-11 1M41 37l11 1M24 44l-10 6M40 44l10 6" />
        </svg>
      );
    case 'locust':
    default:
      return (
        <svg {...common}>
          <ellipse cx="32" cy="36" rx="6" ry="15" />
          <circle cx="32" cy="18" r="4.5" />
          <path d="M29 14l-5-5M35 14l5-5" />
          <path d="M26 30l-11-5M38 30l11-5" />
          <path d="M26 38l-11-9-3 18M38 38l11-9 3 18" />
        </svg>
      );
  }
};

export const CritterLoader: React.FC<CritterLoaderProps> = ({
  slug,
  title,
  index,
  subtitle,
  accent,
  backdrop,
  visible,
}) => {
  return (
    <div
      className={`critter-loader ${visible ? '' : 'critter-loader--hidden'}`}
      style={{
        backgroundColor: backdrop,
        ['--critter-accent' as string]: accent,
      }}
      role="status"
      aria-live="polite"
      aria-label={`Loading ${title} 3D model`}
    >
      <div className="critter-loader__orb">
        <svg className="critter-loader__ring" viewBox="0 0 120 120" aria-hidden="true">
          <circle className="critter-loader__track" cx="60" cy="60" r="56" />
          <circle className="critter-loader__arc" cx="60" cy="60" r="56" />
        </svg>

        <svg className="critter-loader__reticle" viewBox="0 0 120 120" aria-hidden="true">
          <circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1"
            strokeDasharray="2 7"
          />
        </svg>

        <div className="critter-loader__window">
          <SpecimenGlyph slug={slug} />
        </div>
      </div>

      <div className="critter-loader__meta font-label-mono">
        <span className="critter-loader__eyebrow">Specimen // {index}</span>
        <span className="critter-loader__title">Loading {title}</span>
        <span className="critter-loader__subtitle">{subtitle}</span>
        <div className="critter-loader__bar" aria-hidden="true">
          <div className="critter-loader__bar-fill" />
        </div>
      </div>
    </div>
  );
};
