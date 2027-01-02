import React from 'react';
import { ArrowLeft, Maximize, Minimize } from 'lucide-react';
import { findPiece } from '../data/catalogue';
import { useFullscreen } from '../hooks/useFullscreen';
import { cn } from '../lib/utils';
import { GitHubIcon } from './GitHubIcon';
import { buttonVariants } from './ui/button';

interface PieceActionProps {
  icon: React.ComponentType;
  label: string;
  /** Show the icon alone at every size, not only on phones. */
  iconOnly?: boolean;
  /** Makes it a link. */
  href?: string;
  onClick?: () => void;
  /** For a button that stays on or off. */
  pressed?: boolean;
}

/** A button or link in a piece's bar. */
export const PieceAction: React.FC<PieceActionProps> = ({ icon: Icon, label, iconOnly = false, href, onClick, pressed }) => {
  const look = {
    title: label,
    className: buttonVariants({
      variant: 'outline',
      className: cn(
        'shrink-0 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper',
        iconOnly ? 'w-11 px-0' : 'max-lg:w-11 max-lg:px-0',
      ),
    }),
    children: (
      <>
        <Icon />
        <span className={iconOnly ? 'sr-only' : 'max-lg:sr-only'}>{label}</span>
      </>
    ),
  };
  if (!href) return <button type="button" onClick={onClick} aria-pressed={pressed} {...look} />;
  const newTab = href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' };
  return <a href={href} {...newTab} {...look} />;
};

export const GitHubAction: React.FC<{ href: string }> = ({ href }) => <PieceAction icon={GitHubIcon} label="GitHub" href={href} />;

interface PieceBarProps {
  title: string;
  subtitle?: string;
  back: { href: string; label: string };
  /** Lies over the piece, with no background of its own. */
  floating?: boolean;
  /** Anything to offer besides full screen. */
  children?: React.ReactNode;
}

/** What the bar says about a piece in the catalogue, from the piece's address. */
export function barFor(href: string): Pick<PieceBarProps, 'title' | 'subtitle' | 'back'> {
  const found = findPiece(href);
  if (!found) throw new Error(`No piece in the catalogue at ${href}`);
  const { piece, collection } = found;
  return { title: piece.name, subtitle: piece.summary, back: { href: href.slice(0, href.lastIndexOf('/')), label: collection.title } };
}

/** The controls above a piece: the way back, its name, and what can be done with it. */
export const PieceBar: React.FC<PieceBarProps> = ({ title, subtitle, back, floating = false, children }) => {
  const { isFullscreen, toggle } = useFullscreen();
  return (
    <header
      className={cn(
        'flex shrink-0 items-center justify-between gap-3 text-ink',
        floating
          ? '[&>*]:pointer-events-auto'
          : 'relative z-10 border-b border-line bg-panel px-4 py-3 md:px-gutter',
      )}
    >
      <div className="flex min-w-0 items-center gap-2 md:gap-3">
        <PieceAction icon={ArrowLeft} label={`Back to ${back.label}`} href={back.href} iconOnly />
        <div className={cn('min-w-0', floating && 'flex h-11 items-center rounded-full border border-line bg-panel px-5')}>
          <h1 className={cn('truncate font-display font-medium', floating ? 'text-base' : 'text-lg leading-snug')}>{title}</h1>
          {subtitle && !floating && <p className="hidden truncate text-label text-muted md:block">{subtitle}</p>}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {children}
        <PieceAction
          icon={isFullscreen ? Minimize : Maximize}
          label={isFullscreen ? 'Exit full screen' : 'Full screen'}
          onClick={toggle}
          iconOnly
        />
      </div>
    </header>
  );
};

interface PieceShellProps {
  bar: Omit<PieceBarProps, 'floating' | 'children'>;
  actions?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

/** A piece below its bar, together filling the window under the site header. */
export const PieceShell: React.FC<PieceShellProps> = ({ bar, actions, className, children }) => (
  <div className={cn('relative flex h-stage min-h-[600px] w-full flex-none flex-col overflow-hidden bg-paper text-ink', className)}>
    <PieceBar {...bar}>{actions}</PieceBar>
    {children}
  </div>
);
