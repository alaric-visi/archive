import React, { useState, useEffect } from 'react';
import { navigate } from 'astro:transitions/client';
import { navigationData } from '../data/mockData';

export interface NavigationBarProps {
  className?: string;
}

export const NavigationBar: React.FC<NavigationBarProps> = ({ className = '' }) => {
  const [timeString, setTimeString] = useState('');
  const [isDark, setIsDark] = useState(false);
  const [currentPath, setCurrentPath] = useState('');
  const [swipeState, setSwipeState] = useState<'idle' | 'in' | 'out' | 'reset'>('idle');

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
    if (id === 'notes' || id === 'blog' || id === 'brand' || id === 'sub-item') {
      e.preventDefault();
      if (swipeState !== 'idle') return;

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
      </nav>
    </>
  );
};
