import React, { useEffect, useState } from 'react';
import { PieceShell, barFor } from './PieceBar';
import { buttonVariants } from './ui/button';

const WIDE_ENOUGH = '(min-width: 768px)'; // Tailwind's md
const LOADER_TIME = 4800; // the whole of `animate-loader-out` in tailwind.config.js

interface DesktopPieceProps {
  /** The piece's address. */
  href: string;
  /** Animation shown over the piece for its first few seconds. */
  loader: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

/** A piece that needs a larger screen than a phone's, where a note takes its place. */
export const DesktopPiece: React.FC<DesktopPieceProps> = ({ href, loader, className = '', children }) => {
  const [isLoading, setIsLoading] = useState(true);
  // Nothing is downloaded on a phone. Once shown, a piece stays, so narrowing the window loses nothing.
  const [isShown, setIsShown] = useState(() => window.matchMedia(WIDE_ENOUGH).matches);
  const bar = barFor(href);

  useEffect(() => {
    if (isShown) {
      const timer = setTimeout(() => setIsLoading(false), LOADER_TIME);
      return () => clearTimeout(timer);
    }
    const width = window.matchMedia(WIDE_ENOUGH);
    const show = () => setIsShown(width.matches);
    width.addEventListener('change', show);
    return () => width.removeEventListener('change', show);
  }, [isShown]);

  return (
    <>
      {isShown && isLoading && (
        <div className="pointer-events-none absolute inset-0 z-[1000] hidden h-stage animate-loader-out items-center justify-center md:flex">
          {loader}
        </div>
      )}

      {isShown && (
        <PieceShell bar={bar} className={`hidden md:flex ${className}`}>
          {children}
        </PieceShell>
      )}

      <div className="flex h-stage flex-col items-start justify-center px-gutter text-ink md:hidden">
        <h1 className="font-display text-title">{bar.title}</h1>
        <p className="mt-5 text-lead text-muted">This one needs a larger screen. Please open it on a computer or a tablet.</p>
        <a href={bar.back.href} className={buttonVariants({ className: 'mt-8 h-auto min-h-11 whitespace-normal py-2.5' })}>
          Back to {bar.back.label}
        </a>
      </div>
    </>
  );
};
