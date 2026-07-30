import React, { useState, useEffect } from 'react';
import { navigationData } from '../data/mockData';
import { LeftMenu } from './LeftMenu';

export interface NavigationBarProps {
  className?: string;
}

export const NavigationBar: React.FC<NavigationBarProps> = ({ className = '' }) => {
  const [timeString, setTimeString] = useState('');
  const [isDark, setIsDark] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
    if (html.classList.contains('dark')) {
      html.classList.remove('dark');
      setIsDark(false);
    } else {
      html.classList.add('dark');
      setIsDark(true);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 flex justify-between items-start px-edge-margin-mobile md:px-edge-margin-desktop py-6 bg-surface-container-lowest dark:bg-primary border-b border-primary dark:border-outline-variant transition-colors duration-300 ${className}`}>
      
      {/* Left Section: Navigation Links & Toggle */}
      <div className="flex flex-col gap-1 md:flex-1">
        <div className="flex items-center gap-1 font-nav-link text-nav-link">
          {navigationData.leftLinks.map((link, index) => (
            <React.Fragment key={link.id}>
              <a 
                href={link.url} 
                onClick={(e) => {
                  if (link.id === 'about') {
                    e.preventDefault();
                    setIsMenuOpen(!isMenuOpen);
                  }
                }}
                className={link.id === 'about' && isMenuOpen 
                  ? "font-bold line-through text-primary dark:text-on-primary" 
                  : link.active && !isMenuOpen
                  ? "font-bold text-primary dark:text-on-primary"
                  : "nav-hover text-secondary dark:text-secondary-fixed"}
              >
                {link.label}
              </a>
              {index < navigationData.leftLinks.length - 1 && (
                <span className="text-secondary dark:text-secondary-fixed">,</span>
              )}
            </React.Fragment>
          ))}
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
        <a href={navigationData.brand.url} className="font-display text-headline-md md:text-[32px] tracking-tighter text-primary dark:text-on-primary font-extrabold z-50">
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
      <LeftMenu isOpen={isMenuOpen} />
    </nav>
  );
};
