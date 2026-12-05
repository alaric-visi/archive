import React, { useState, useEffect, useMemo } from 'react';
import { navigate } from 'astro:transitions/client';
import { navigationData, submenuData, visualSubcollections } from '../data/mockData';
import { MUSIC_PLAYLIST } from '../data/musicPlaylist';
import { ArchiveIndexDrawer } from './ArchiveIndexDrawer';

const formatSlugLabel = (slug: string) =>
  slug
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

function buildBreadcrumbs(pathname: string): { label: string; href: string }[] {
  const clean = pathname.replace(/\/+$/, '');
  if (!clean || clean === '/') return [];

  const parts = clean.split('/').filter(Boolean);
  const projectSlug = parts[0];
  const project = navigationData.archiveProjects.find((p) => p.slug === projectSlug);
  if (!project) return [];

  const crumbs: { label: string; href: string }[] = [
    {
      label: project.title,
      href: `/${projectSlug}`,
    },
  ];

  if (parts.length === 1) return crumbs;

  const subSlug = parts[1];
  const subCat = submenuData.find((s) => s.slug === projectSlug);
  const subItem = subCat?.items.find((i) => i.slug === subSlug);
  crumbs.push({
    label: subItem ? subItem.name : formatSlugLabel(subSlug),
    href: `/${projectSlug}/${subSlug}`,
  });

  if (parts.length >= 3) {
    const leafSlug = parts[2];
    if (projectSlug === 'music-26') {
      const track = MUSIC_PLAYLIST.find((t) => t.albumSlug === subSlug && t.trackSlug === leafSlug);
      crumbs.push({
        label: track ? track.title : formatSlugLabel(leafSlug),
        href: `/${projectSlug}/${subSlug}/${leafSlug}/`,
      });
    } else if (projectSlug === 'visuals') {
      const col = visualSubcollections.find((c) => c.slug === subSlug);
      const leaf = col?.items.find((i) => i.slug === leafSlug);
      crumbs.push({
        label: leaf ? leaf.name : formatSlugLabel(leafSlug),
        href: `/visuals/${subSlug}/${leafSlug}`,
      });
    } else {
      crumbs.push({
        label: formatSlugLabel(leafSlug),
        href: `/${projectSlug}/${subSlug}/${leafSlug}`,
      });
    }
  }

  return crumbs;
}

export interface NavigationBarProps {
  className?: string;
}

// A completely isolated component that never re-renders,
// avoiding React hydration/re-render DOM wiping issues.
// Written without JSX to avoid Vite jsxDEV runtime bugs in this file.
const GlitchBrand = React.memo(({ url, name, onClick }: { url: string, name: string, onClick: (e: any) => void }) => {
  return React.createElement('a', {
    href: url,
    onClick: onClick,
    className: "font-display text-headline-md md:text-[32px] tracking-tighter text-primary dark:text-on-primary font-extrabold z-50 glitch-text",
    "data-splitting": "true",
    dangerouslySetInnerHTML: { __html: name }
  });
}, () => true);

export const NavigationBar: React.FC<NavigationBarProps> = ({ className = '' }) => {
  const [timeString, setTimeString] = useState('');
  const [isDark, setIsDark] = useState(false);
  const [currentPath, setCurrentPath] = useState('');
  const [busy, setBusy] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const breadcrumbs = useMemo(() => buildBreadcrumbs(currentPath), [currentPath]);

  useEffect(() => {
    try {
      localStorage.setItem('archive_menu_hidden', 'true');
    } catch {}
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setDrawerOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    // Re-initialize glitch animation safely after React hydration
    const glitchTimeout = setTimeout(() => {
      try {
        if (typeof (window as any).initGlitch === 'function') {
          // Remove splitting class so it re-splits if needed
          document.querySelectorAll('.glitch-text[data-splitting="true"]').forEach(el => {
            el.classList.remove('splitting');
          });
          (window as any).initGlitch();
        }
      } catch (err) {
        console.error('Failed to initialize glitch:', err);
      }
    }, 100);

    return () => clearTimeout(glitchTimeout);
  }, []);

  useEffect(() => {
    // Sync current path and theme on mount and after Astro view transitions
    const syncState = () => {
      if (typeof window !== 'undefined') {
        setCurrentPath(window.location.pathname);
        setIsDark(document.documentElement.classList.contains('dark'));
      }
    };

    syncState();
    window.addEventListener('astro:page-load', syncState);
    document.addEventListener('astro:after-swap', syncState);
    return () => {
      window.removeEventListener('astro:page-load', syncState);
      document.removeEventListener('astro:after-swap', syncState);
    };
  }, []);

  const handleLinkClick = async (e: React.MouseEvent, url: string, id?: string) => {
    if (id === 'notes' || id === 'blog' || id === 'brand' || id === 'sub-item') {
      e.preventDefault();
      if (busy) return;
      
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) {
        setBusy(true);
        navigate(url);
        setBusy(false);
        return;
      }

      setBusy(true);
      
      const swipe = document.getElementById('swipe');
      const disp = document.getElementById('disp');
      const turb = document.getElementById('turb');
      const main = document.querySelector('main') || document.body;
      
      const rnd = (a: number, b: number) => a + Math.random() * (b - a);

      function buildBands() {
        if (!swipe) return [];
        swipe.innerHTML = '';
        const n = 5 + ((Math.random() * 3) | 0), accent = (Math.random() * n) | 0;
        let y = 0; const bands: HTMLElement[] = [];
        for (let i = 0; i < n; i++) {
          const h = i === n - 1 ? 100 - y : Math.min(100 - y, rnd(8, 28));
          const b = document.createElement('div');
          b.className = 'band' + (i === accent ? ' alt' : '');
          b.style.top = y + '%'; b.style.height = h + '%';
          swipe.appendChild(b); bands.push(b); y += h;
        }
        return bands;
      }

      function animateBands(bands: HTMLElement[], from: string, to: string, dur: number) {
        return new Promise<void>(res => {
          if (!bands.length) return res();
          const order = bands.map((_, i) => i).sort(() => Math.random() - .5);
          let done = 0;
          bands.forEach((b, i) => {
            const delay = (order.indexOf(i) / bands.length) * dur * .45;
            b.animate(
              [{ transform: `translateX(${from})` },
               { transform: `translateX(${rnd(-3, 3)}%)`, offset: .5 },
               { transform: `translateX(${to})` }],
              { duration: dur * .55, delay, easing: 'steps(6, end)', fill: 'forwards' }
            ).onfinish = () => { if (++done === bands.length) res(); };
          });
        });
      }

      function rampWarp(toScale: number, ms: number) {
        return new Promise<void>(res => {
          if (!disp || !turb) return res();
          const start = performance.now();
          const s0 = +(disp.getAttribute('scale') || '0');
          (function step(t) {
            const p = Math.min(1, (t - start) / ms);
            disp.setAttribute('scale', ((s0 + (toScale - s0) * p) * rnd(.7, 1.1)).toFixed(1));
            if (Math.random() < .2) turb.setAttribute('seed', String((Math.random() * 50) | 0));
            p < 1 ? requestAnimationFrame(step) : res();
          })(start);
        });
      }

      main.classList.add('chroma');
      const bands = buildBands();
      if (swipe) swipe.classList.add('on');
      
      await Promise.all([rampWarp(24, 380), animateBands(bands, '-102%', '0%', 640)]);

      navigate(url);
      
      await new Promise<void>(r => {
        const afterSwap = () => {
          document.removeEventListener('astro:after-swap', afterSwap);
          r();
        };
        document.addEventListener('astro:after-swap', afterSwap);
        setTimeout(() => {
          document.removeEventListener('astro:after-swap', afterSwap);
          r();
        }, 1000);
      });

      const newMain = document.querySelector('main') || document.body;
      newMain.classList.add('chroma');

      await new Promise(r => setTimeout(r, rnd(60, 120)));
      await Promise.all([animateBands(bands, '0%', '102%', 640), rampWarp(0, 500)]);

      if (swipe) swipe.classList.remove('on');
      newMain.classList.remove('chroma');
      if (disp) disp.setAttribute('scale', '0');
      
      setBusy(false);
    }
  };

  useEffect(() => {
    const handleGlobalGlitchNavigate = (e: Event) => {
      const customEvent = e as CustomEvent<{ url: string }>;
      handleLinkClick(new MouseEvent('click') as any, customEvent.detail.url, 'notes');
    };
    
    window.addEventListener('glitch-navigate', handleGlobalGlitchNavigate);
    return () => {
      window.removeEventListener('glitch-navigate', handleGlobalGlitchNavigate);
    };
  }, [busy]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = { 
        timeZone: 'Europe/Paris', 
        hour: '2-digit', 
        minute: '2-digit', 
        hour12: true 
      };
      const formatted = new Intl.DateTimeFormat('en-US', options).format(now);
      setTimeString(`CEST ${formatted.toUpperCase()}`);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 60000);
    
    return () => clearInterval(interval);
  }, []);

  const toggleTheme = () => {
    const html = document.documentElement;
    const currentlyDark = html.classList.contains('dark');
    if (currentlyDark) {
      html.classList.remove('dark');
      html.style.colorScheme = 'light';
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      html.classList.add('dark');
      html.style.colorScheme = 'dark';
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  return (
    <>
      {/* Glitch Swipe Overlay */}
      <div id="swipe" aria-hidden="true"></div>
      <nav 
        className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center px-edge-margin-mobile md:px-edge-margin-desktop py-6 bg-surface-container-lowest dark:bg-primary border-b border-primary dark:border-outline-variant transition-colors duration-300 ${className}`}
      >
        {/* Left Section: Brand Logo */}
        <div className="flex-shrink-0 md:flex-1 flex justify-start">
          <GlitchBrand 
            url={navigationData.brand.url} 
            name={navigationData.brand.name} 
            onClick={(e) => handleLinkClick(e, navigationData.brand.url, 'brand')} 
          />
        </div>

        {/* Center Section: Live Breadcrumbs */}
        <div className="hidden lg:flex lg:flex-1 justify-center items-center min-w-0 px-4">
          {breadcrumbs.length > 0 && (
            <div className="flex items-center gap-2 font-label-mono text-[11px] uppercase tracking-widest truncate">
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <React.Fragment key={crumb.href}>
                    {idx > 0 && (
                      <span className="text-secondary/50 dark:text-secondary-fixed/40 select-none">/</span>
                    )}
                    {isLast ? (
                      <span className="font-bold text-primary dark:text-on-primary truncate">
                        {crumb.label}
                      </span>
                    ) : (
                      <a
                        href={crumb.href}
                        onClick={(e) => handleLinkClick(e, crumb.href, 'notes')}
                        className="text-secondary dark:text-secondary-fixed hover:text-primary dark:hover:text-on-primary transition-colors truncate"
                      >
                        {crumb.label}
                      </a>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Section: Index Trigger & Theme Toggle */}
        <div className="flex flex-row items-center justify-end gap-4 md:gap-6 md:flex-1">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-2 font-nav-link text-nav-link uppercase text-secondary dark:text-secondary-fixed hover:text-primary dark:hover:text-on-primary transition-colors cursor-pointer"
            aria-label="Open archive index and search"
          >
            <span>Index</span>
            <kbd className="hidden sm:inline-block font-label-mono text-[10px] px-1.5 py-0.5 border border-primary/25 dark:border-outline-variant text-secondary dark:text-secondary-fixed">
              ⌘K
            </kbd>
          </button>
          <button 
            onClick={toggleTheme}
            className="font-nav-link text-nav-link text-right text-secondary dark:text-secondary-fixed hover:text-primary dark:hover:text-on-primary transition-colors cursor-pointer uppercase"
          >
            {isDark ? navigationData.themeOptions.dark : navigationData.themeOptions.light}
          </button>
        </div>
      </nav>
      <ArchiveIndexDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        currentPath={currentPath}
      />
    </>
  );
};
