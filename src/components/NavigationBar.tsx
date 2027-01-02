import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useIsDark } from '../hooks/useIsDark';
import { buildBreadcrumbs } from '../lib/breadcrumbs';
import { glitchNavigate } from '../lib/glitchNavigate';
import { cn } from '../lib/utils';
import { ArchiveIndexDrawer } from './ArchiveIndexDrawer';
import { CollectionsMenu } from './CollectionsMenu';
import { Button } from './ui/button';

const MENU_ID = 'collections-menu';
const PILL_ITEM = 'px-4 text-ink hover:bg-paper';

/** Plain clicks get the glitch. Clicks meant for a new tab or window are left to the browser. */
const followWithGlitch = (event: React.MouseEvent<HTMLAnchorElement>) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  glitchNavigate(event.currentTarget.href);
};

// Never re-renders, so React leaves the letters that the glitch script adds to it alone.
// Written without JSX to avoid Vite jsxDEV runtime bugs in this file.
const GlitchBrand = React.memo(() =>
  React.createElement('a', {
    href: '/',
    onClick: followWithGlitch,
    className: 'glitch-text shrink-0 font-display text-2xl font-extrabold tracking-tighter text-ink md:text-[2rem]',
    'aria-label': 'Archive home',
    'data-splitting': 'true',
    dangerouslySetInnerHTML: { __html: 'ARCHIVE' },
  }),
);

function toggleTheme() {
  const html = document.documentElement;
  const theme = html.classList.toggle('dark') ? 'dark' : 'light';
  html.style.colorScheme = theme;
  localStorage.setItem('theme', theme);
}

export const NavigationBar: React.FC = () => {
  const isDark = useIsDark();
  const [currentPath, setCurrentPath] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuOpenerRef = useRef<HTMLElement | null>(null);

  const breadcrumbs = useMemo(() => buildBreadcrumbs(currentPath), [currentPath]);

  useEffect(() => {
    const syncPath = () => {
      setCurrentPath(window.location.pathname);
      setMenuOpen(false);
    };
    syncPath();
    document.addEventListener('astro:page-load', syncPath);
    return () => document.removeEventListener('astro:page-load', syncPath);
  }, []);

  useEffect(() => {
    // Split the wordmark again once React has taken it over
    const timer = setTimeout(() => {
      document.querySelectorAll('.glitch-text[data-splitting="true"]').forEach((el) => el.classList.remove('splitting'));
      (window as Window & { initGlitch?: () => void }).initGlitch?.();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setMenuOpen(false);
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuOpenerRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    // Clicks inside a piece never reach this page, but they do take the focus away from it
    const onWindowBlur = () => {
      if (document.activeElement instanceof HTMLIFrameElement) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('blur', onWindowBlur);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('blur', onWindowBlur);
    };
  }, [menuOpen]);

  const closeWhenFocusLeaves = (event: React.FocusEvent) => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
  };

  const openSearch = () => {
    setMenuOpen(false);
    setSearchOpen(true);
  };

  const menuButton = {
    'aria-expanded': menuOpen,
    'aria-controls': MENU_ID,
    onClick: (event: React.MouseEvent<HTMLButtonElement>) => {
      menuOpenerRef.current = event.currentTarget;
      setMenuOpen((open) => !open);
    },
  };

  return (
    <>
      <div id="swipe" aria-hidden="true" />
      <header
        ref={headerRef}
        onBlur={closeWhenFocusLeaves}
        className="fixed inset-x-0 top-0 z-50 h-header bg-paper text-ink transition-colors duration-300"
      >
        <nav
          aria-label="Main"
          className="flex h-full items-center justify-between gap-4 px-gutter md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]"
        >
          <div className="flex min-w-0 items-center gap-4">
            <GlitchBrand />
            {breadcrumbs.length > 0 && (
              <ol aria-label="Breadcrumb" className="hidden min-w-0 items-center gap-2 text-label text-muted lg:flex">
                {breadcrumbs.map((crumb, index) => {
                  const levelsAbove = breadcrumbs.length - 1 - index;
                  // The page's own name keeps its room; the far end of the trail waits for very wide screens
                  const room = levelsAbove > 1 ? 'hidden 2xl:flex' : levelsAbove === 0 && index > 0 ? 'max-w-[65%] shrink-0' : '';
                  return (
                    <li key={crumb.href} className={cn('flex min-w-0 items-center gap-2', room)}>
                      <span aria-hidden="true" className="select-none opacity-50">/</span>
                      {levelsAbove === 0 ? (
                        <span aria-current="page" className="truncate text-ink">{crumb.label}</span>
                      ) : (
                        <a href={crumb.href} onClick={followWithGlitch} className="truncate transition-colors hover:text-ink">
                          {crumb.label}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ol>
            )}
          </div>

          <div className="hidden items-center rounded-full border border-line bg-panel p-1 md:flex">
            <Button variant="ghost" size="sm" className={PILL_ITEM} {...menuButton}>
              Collections
              <ChevronDown aria-hidden="true" className={`transition-transform duration-300 ${menuOpen ? 'rotate-180' : ''}`} />
            </Button>
            <Button variant="ghost" size="sm" className={PILL_ITEM} onClick={openSearch}>
              Search
              <kbd className="rounded-md border border-line px-1.5 text-[0.6875rem] text-muted">⌘K</kbd>
            </Button>
            <Button variant="ghost" size="sm" className={PILL_ITEM} asChild>
              <a href="https://mikehiggins.me.uk/" target="_blank" rel="noopener noreferrer">
                mikehiggins.me.uk
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-muted" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Button>
          </div>

          <div className="flex items-center justify-end gap-1">
            <Button variant="ghost" size="icon" className="md:hidden" aria-label="Search" onClick={openSearch}>
              <Search />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={toggleTheme}
            >
              {isDark ? <Sun /> : <Moon />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="-mr-3 md:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              {...menuButton}
            >
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </nav>
        {menuOpen && <CollectionsMenu id={MENU_ID} currentPath={currentPath} onClose={() => setMenuOpen(false)} />}
      </header>
      <ArchiveIndexDrawer open={searchOpen} onClose={() => setSearchOpen(false)} currentPath={currentPath} />
    </>
  );
};
