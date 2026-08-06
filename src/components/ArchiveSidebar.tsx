import React, { useState, useEffect } from 'react';
import { navigationData } from '../data/mockData';

export interface ArchiveSidebarProps {
  currentSlug?: string;
  forceDark?: boolean;
  defaultHidden?: boolean;
  forceVisible?: boolean;
}

export const ArchiveSidebar: React.FC<ArchiveSidebarProps> = ({ currentSlug, forceDark, defaultHidden, forceVisible }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isMenuHidden, setIsMenuHidden] = useState(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      const isBinauralIntro = forceVisible || (path.includes('binaural-protocol') && !path.includes('/app')) || (currentSlug === 'binaural-protocol' && !defaultHidden);
      if (isBinauralIntro) {
        localStorage.setItem('obys_archive_menu_hidden', 'false');
        return false;
      }
      const isBinauralApp = defaultHidden || path.includes('binaural-protocol/app');
      if (isBinauralApp) {
        // For Binaural Protocol app page ONLY, default to hidden unless explicitly overridden in the current session
        const sessionOverride = sessionStorage.getItem('binaural_app_menu_interacted');
        if (!sessionOverride) {
          return true;
        }
      }
      return localStorage.getItem('obys_archive_menu_hidden') === 'true';
    }
    return forceVisible ? false : defaultHidden === true;
  });

  const itemsPerPage = 20;
  const totalPages = Math.ceil(navigationData.archiveProjects.length / itemsPerPage);
  
  const displayedProjects = navigationData.archiveProjects.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    const handlePageLoad = () => {
      if (typeof window !== 'undefined') {
        const path = window.location.pathname;
        const isBinauralIntro = forceVisible || (path.includes('binaural-protocol') && !path.includes('/app')) || (currentSlug === 'binaural-protocol' && !defaultHidden);
        if (isBinauralIntro) {
          setIsMenuHidden(false);
          localStorage.setItem('obys_archive_menu_hidden', 'false');
          return;
        }

        const isBinauralApp = defaultHidden || path.includes('binaural-protocol/app');
        const sessionOverride = sessionStorage.getItem('binaural_app_menu_interacted');
        
        if (isBinauralApp && !sessionOverride) {
          setIsMenuHidden(true);
          localStorage.setItem('obys_archive_menu_hidden', 'true');
        } else {
          const stored = localStorage.getItem('obys_archive_menu_hidden');
          if (stored !== null) {
            setIsMenuHidden(stored === 'true');
          } else if (isBinauralApp) {
            setIsMenuHidden(true);
          }
        }
      }
    };

    const handleToggleEvent = () => {
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('obys_archive_menu_hidden');
        if (stored !== null) {
          setIsMenuHidden(stored === 'true');
        }
      }
    };

    handlePageLoad();
    window.addEventListener('astro:page-load', handlePageLoad);
    window.addEventListener('archive-menu-toggle', handleToggleEvent);
    return () => {
      window.removeEventListener('astro:page-load', handlePageLoad);
      window.removeEventListener('archive-menu-toggle', handleToggleEvent);
    };
  }, [currentSlug, defaultHidden, forceVisible]);

  const toggleMenu = () => {
    const nextState = !isMenuHidden;
    setIsMenuHidden(nextState);
    if (typeof window !== 'undefined') {
      const isBinauralApp = defaultHidden || window.location.pathname.includes('binaural-protocol/app');
      if (isBinauralApp) {
        sessionStorage.setItem('binaural_app_menu_interacted', 'true');
      }
      localStorage.setItem('obys_archive_menu_hidden', nextState ? 'true' : 'false');
      window.dispatchEvent(new Event('archive-menu-toggle'));
    }
  };

  return (
    <aside className={`w-full md:w-[30%] flex flex-col relative z-30 ${isMenuHidden ? 'pointer-events-none' : 'pointer-events-auto'} ${forceDark ? 'dark text-on-primary' : ''}`}>
      <div className="px-8 pb-2 pt-2 flex justify-between items-center relative select-none">
        <span className={`font-label-mono text-[10px] uppercase text-secondary dark:text-secondary-fixed transition-opacity duration-200 ${isMenuHidden ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>Number:</span>
        <div className="flex justify-between items-center w-[70%]">
          <span className={`font-label-mono text-[10px] uppercase text-secondary dark:text-secondary-fixed transition-opacity duration-200 ${isMenuHidden ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>Project:</span>
          <button
            onClick={toggleMenu}
            className="font-label-mono text-[10px] uppercase font-bold tracking-wider hover:text-primary dark:hover:text-on-primary transition-colors cursor-pointer text-secondary dark:text-secondary-fixed underline decoration-dotted ml-2 pointer-events-auto"
            aria-label="Toggle archive navigation menu items visibility"
          >
            {isMenuHidden ? '[ + SHOW MENU ]' : '[ - HIDE MENU ]'}
          </button>
        </div>
        <div className={`absolute left-0 bottom-0 w-screen h-[1px] bg-primary/20 dark:bg-outline-variant pointer-events-none z-0 transition-opacity duration-200 ${isMenuHidden ? 'opacity-0' : 'opacity-100'}`} />
      </div>
      <div className={`flex flex-col transition-opacity duration-200 ${isMenuHidden ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        {displayedProjects.map((project, idx) => {
          const isFourth = (idx + 1) % 4 === 0;
          const slug = 'slug' in project ? project.slug : `${project.number}-${project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
          
          return (
            <div key={idx} className="relative">
              <a 
                href={`/notes/${slug}`}
                tabIndex={isMenuHidden ? -1 : 0}
                className={`flex justify-between items-center px-8 py-1.5 ${
                  isFourth ? '' : 'border-b border-primary/20 dark:border-outline-variant'
                } ${
                  isMenuHidden ? 'pointer-events-none' : ''
                } ${
                  forceDark 
                    ? 'hover:bg-black hover:text-white dark:hover:bg-black dark:hover:text-white' 
                    : 'hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary'
                } transition-colors cursor-pointer group`}
              >
                <span className={`font-label-mono text-[10px] transition-opacity duration-200 ${isMenuHidden ? 'opacity-0 select-none pointer-events-none' : 'opacity-100'}`}>{project.number}</span>
                <span className={`font-label-mono text-[10px] w-[70%] group-hover:translate-x-1 transition-transform transition-opacity duration-200 ${isMenuHidden ? 'opacity-0 select-none pointer-events-none' : 'opacity-100'}`}>{project.title}</span>
              </a>
              {isFourth && (
                <div className="absolute left-0 bottom-0 w-screen h-[1px] bg-primary/20 dark:bg-outline-variant pointer-events-none z-0" />
              )}
            </div>
          );
        })}
      </div>
      
      {/* Pagination Nav */}
      <div className={`flex justify-between items-center px-8 py-4 border-b border-primary/20 dark:border-outline-variant transition-opacity duration-200 ${isMenuHidden ? 'opacity-0 pointer-events-none border-transparent' : 'opacity-100'}`}>
        <button 
          disabled={currentPage === 1 || isMenuHidden}
          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
          className={`font-label-mono text-[10px] uppercase hover:text-primary dark:hover:text-on-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer ${isMenuHidden ? 'opacity-0 pointer-events-none select-none' : ''}`}
        >
          Prev
        </button>
        <span className={`font-label-mono text-[10px] text-secondary dark:text-secondary-fixed ${isMenuHidden ? 'opacity-0 pointer-events-none select-none' : ''}`}>
          {String(currentPage).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}
        </span>
        <button 
          disabled={currentPage === totalPages || isMenuHidden}
          onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
          className={`font-label-mono text-[10px] uppercase hover:text-primary dark:hover:text-on-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer ${isMenuHidden ? 'opacity-0 pointer-events-none select-none' : ''}`}
        >
          Next
        </button>
      </div>

      {/* Space Filler */}
      <div className="flex-grow"></div>
    </aside>
  );
};
