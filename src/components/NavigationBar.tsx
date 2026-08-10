import React, { useState, useEffect } from 'react';
import { navigate } from 'astro:transitions/client';
import { navigationData } from '../data/mockData';

export interface NavigationBarProps {
  className?: string;
}

const submenuData = [
  {
    title: 'Critters',
    slug: 'threejs-critters',
    items: [
      { name: 'Locust', slug: 'locust' },
      { name: 'Butterfly', slug: 'butterfly' },
      { name: 'Cockroach', slug: 'cockroach' },
      { name: 'Spider', slug: 'spider' },
      { name: 'Scorpion', slug: 'scorpion' },
      { name: 'Dragon', slug: 'dragon' },
      { name: 'Treehopper', slug: 'treehopper' },
      { name: 'Tardigrade', slug: 'tardigrade' },
      { name: 'Diatoms', slug: 'diatoms' }
    ]
  },
  {
    title: 'VantaJS',
    slug: 'vantajs',
    items: [
      { name: 'Clouds', slug: 'clouds' },
      { name: 'Waves', slug: 'waves' },
      { name: 'Cells', slug: 'cells' },
      { name: 'Rings', slug: 'rings' },
      { name: 'Halo', slug: 'halo' },
      { name: 'Globe', slug: 'globe' },
      { name: 'Net', slug: 'net' },
      { name: 'Dots', slug: 'dots' },
      { name: 'Birds', slug: 'birds' },
      { name: 'Trunk', slug: 'trunk' },
      { name: 'Topology', slug: 'topology' }
    ]
  },
  {
    title: 'Cathedrals',
    slug: 'cathedrals',
    items: [
      { name: 'Lattice', slug: 'lattice' },
      { name: 'Lost', slug: 'lost' },
      { name: 'Lucent', slug: 'lucent' },
      { name: 'Lumen', slug: 'lumen' },
      { name: 'Glass', slug: 'glass' },
      { name: 'Disco', slug: 'disco' },
      { name: 'Hyperion', slug: 'hyperion' },
      { name: 'Latent', slug: 'latent' }
    ]
  },
  {
    title: 'Binaural',
    slug: 'binaural-protocol',
    items: [
      { name: 'Protocol App', slug: 'app' }
    ]
  },
  {
    title: 'Retroscopic',
    slug: 'retroscopic',
    items: [
      { name: 'Galaxy', slug: 'galaxy' },
      { name: 'Ocean', slug: 'ocean' },
      { name: 'Slime', slug: 'slime' },
      { name: '24-Cell', slug: '24-cell' },
      { name: 'Unicorn', slug: 'unicorn' },
      { name: 'Polyp', slug: 'polyp' },
      { name: 'Oneiric 1', slug: 'oneiric-1' },
      { name: 'Oneiric 2', slug: 'oneiric-2' },
      { name: 'Node', slug: 'node' },
      { name: 'Torus Knot', slug: 'torus-knot' },
      { name: 'GLSL Grid', slug: 'glsl-grid' },
      { name: 'Liquid Crystal', slug: 'liquid-crystal' },
      { name: 'Silky', slug: 'silky' },
      { name: 'Butterfly', slug: 'butterfly' },
      { name: 'Ocean 2', slug: 'ocean-2' },
      { name: 'Icosahedron', slug: 'icosahedron' },
      { name: 'Luma', slug: 'luma' },
      { name: 'Swarm', slug: 'swarm' },
      { name: 'Broken Solid', slug: 'broken-solid' },
      { name: 'Hypersphere', slug: 'hypersphere' },
      { name: 'Constraints', slug: 'constraints' },
      { name: 'Psycho Killer', slug: 'psycho-killer' }
    ]
  },
  {
    title: 'Games',
    slug: 'games',
    items: [
      { name: 'Rockfall', slug: 'rockfall' },
      { name: 'Speak & Math', slug: 'speak-and-math' },
      { name: 'Space Invaders', slug: 'space-invaders' },
      { name: 'Apache', slug: 'apache' },
      { name: 'Asteroids', slug: 'asteroids' },
      { name: 'Molly Roger', slug: 'molly-roger' }
    ]
  },
  {
    title: 'Voronoi',
    slug: 'voronoi',
    items: [
      { name: '001', slug: '001' },
      { name: '002', slug: '002' },
      { name: '003', slug: '003' },
      { name: '004', slug: '004' },
      { name: '005', slug: '005' }
    ]
  }
];

export const NavigationBar: React.FC<NavigationBarProps> = ({ className = '' }) => {
  const [timeString, setTimeString] = useState('');
  const [isDark, setIsDark] = useState(false);
  const [currentPath, setCurrentPath] = useState('');
  const [swipeState, setSwipeState] = useState<'idle' | 'in' | 'out' | 'reset'>('idle');
  const [isNotesHovered, setIsNotesHovered] = useState(false);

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

  const handleLinkClick = (e: React.MouseEvent, url: string, id?: string) => {
    if (id === 'notes' || id === 'brand' || id === 'sub-item') {
      e.preventDefault();
      if (swipeState !== 'idle') return;

      setIsNotesHovered(false);
      setSwipeState('in');

      setTimeout(() => {
        navigate(url);
        setTimeout(() => {
          setSwipeState('out');
          setTimeout(() => {
            setSwipeState('reset');
            setTimeout(() => setSwipeState('idle'), 30);
          }, 460);
        }, 50);
      }, 450);
    }
  };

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
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      html.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  return (
    <>
      {/* Full Page Vertical Black/White Swipe Overlay */}
      <div 
        className={`fixed inset-0 w-full h-full z-[99999] bg-black dark:bg-white pointer-events-none border-t border-b border-neutral-700/40 dark:border-neutral-300/40 shadow-2xl ${
          swipeState === 'in'
            ? 'transform translate-y-0 transition-transform duration-[450ms] ease-[cubic-bezier(0.65,0,0.35,1)] pointer-events-auto'
            : swipeState === 'out'
            ? 'transform -translate-y-full transition-transform duration-[450ms] ease-[cubic-bezier(0.65,0,0.35,1)] pointer-events-auto'
            : swipeState === 'reset'
            ? 'transform translate-y-full transition-none'
            : 'transform translate-y-full transition-none'
        }`}
      />

      <nav 
        onMouseLeave={() => setIsNotesHovered(false)}
        className={`fixed top-0 left-0 w-full z-50 flex justify-between items-start px-edge-margin-mobile md:px-edge-margin-desktop py-6 bg-surface-container-lowest dark:bg-primary border-b border-primary dark:border-outline-variant transition-colors duration-300 ${className}`}
      >
        
        {/* Left Section: Navigation Links & Toggle */}
        <div className="flex flex-col gap-1 md:flex-1">
          <div className="flex items-center gap-1 font-nav-link text-nav-link">
            {navigationData.leftLinks.map((link, index) => {
              const isActive = currentPath === link.url || (link.id === 'notes' && currentPath.startsWith('/notes'));
              return (
                <React.Fragment key={link.id}>
                  <span 
                    onMouseEnter={() => {
                      if (link.id === 'notes') {
                        setIsNotesHovered(true);
                      } else {
                        setIsNotesHovered(false);
                      }
                    }}
                    className="inline-block"
                  >
                    <a 
                      href={link.url} 
                      onClick={(e) => handleLinkClick(e, link.url, link.id)}
                      className={isActive 
                        ? "font-bold line-through text-primary dark:text-on-primary" 
                        : "nav-hover text-secondary dark:text-secondary-fixed"}
                    >
                      {link.label}
                    </a>
                  </span>
                  {index < navigationData.leftLinks.length - 1 && (
                    <span className="text-secondary dark:text-secondary-fixed">,</span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
          <button 
            onClick={toggleTheme}
            className="font-nav-link text-nav-link text-left text-secondary dark:text-secondary-fixed hover:text-primary dark:hover:text-on-primary transition-colors cursor-pointer"
          >
            {isDark ? navigationData.themeOptions.dark : navigationData.themeOptions.light}
          </button>
        </div>

        {/* Center Section: Brand Logo */}
        <div className="flex-shrink-0 md:flex-1 flex justify-center">
          <a 
            href={navigationData.brand.url} 
            onClick={(e) => handleLinkClick(e, navigationData.brand.url, 'brand')}
            className="font-display text-headline-md md:text-[32px] tracking-tighter text-primary dark:text-on-primary font-extrabold z-50"
          >
            {navigationData.brand.name}
          </a>
        </div>

        {/* Right Section: Time & Contact */}
        <div className="flex flex-col items-end gap-1 md:flex-1">
          <div className="font-nav-link text-nav-link text-secondary dark:text-secondary-fixed tabular-nums">
            {timeString}
          </div>
          <a href={navigationData.contact.url} className="font-nav-link text-nav-link nav-hover text-secondary dark:text-secondary-fixed">
            {navigationData.contact.label}
          </a>
        </div>

        {/* Mega Menu Dropdown */}
        <div 
          className={`absolute top-full left-0 w-full bg-surface-container-lowest dark:bg-primary border-b border-primary dark:border-outline-variant shadow-2xl transition-all duration-[300ms] ${
            isNotesHovered 
              ? 'opacity-100 translate-y-0 pointer-events-auto visible' 
              : 'opacity-0 -translate-y-2 pointer-events-none invisible !duration-75'
          }`}
          style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
        >
          <div className="max-w-container-max mx-auto px-edge-margin-mobile md:px-edge-margin-desktop py-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-8">
            {submenuData.map((category) => (
              <div key={category.slug} className="flex flex-col gap-3">
                <a
                  href={`/notes/${category.slug}`}
                  onClick={(e) => handleLinkClick(e, `/notes/${category.slug}`, 'sub-item')}
                  className="font-label-mono text-[11px] font-bold uppercase tracking-wider text-primary dark:text-on-primary hover:underline"
                >
                  {category.title}
                </a>
                <ul className="flex flex-col gap-1.5 border-t border-primary/10 dark:border-outline-variant/30 pt-2.5">
                  {category.items.map((item) => {
                    const itemUrl = `/notes/${category.slug}/${item.slug}`;
                    return (
                      <li key={item.slug}>
                        <a
                          href={itemUrl}
                          onClick={(e) => handleLinkClick(e, itemUrl, 'sub-item')}
                          className="font-label-mono text-[10px] text-secondary dark:text-secondary-fixed hover:text-primary dark:hover:text-on-primary hover:translate-x-0.5 inline-block transition-transform duration-150"
                        >
                          {item.name}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
};
