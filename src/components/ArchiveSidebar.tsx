import React, { useState, useEffect } from 'react';
import { navigationData, submenuData } from '../data/mockData';

export interface ArchiveSidebarProps {
  currentSlug?: string;
  forceDark?: boolean;
  defaultHidden?: boolean;
  forceVisible?: boolean;
  darkWhenHidden?: boolean;
}

export const ArchiveSidebar: React.FC<ArchiveSidebarProps> = ({ currentSlug, forceDark, defaultHidden, forceVisible, darkWhenHidden }) => {
  const itemsPerPage = 10;
  
  const initialPage = React.useMemo(() => {
    if (currentSlug) {
      const projIndex = navigationData.archiveProjects.findIndex(p => {
        const slug = 'slug' in p ? p.slug : `${p.number}-${p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
        return slug === currentSlug;
      });
      if (projIndex >= 0) {
        return Math.floor(projIndex / itemsPerPage) + 1;
      }
    }
    return 1;
  }, [currentSlug]);

  const [currentPage, setCurrentPage] = useState(initialPage);
  const [isMenuHidden, setIsMenuHidden] = useState(forceVisible ? false : defaultHidden === true);
  const [expandedProject, setExpandedProject] = useState<string | null>(currentSlug || null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIsLoaded(true), 50);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (currentSlug) {
      setExpandedProject(currentSlug);
    }
  }, [currentSlug]);

  const toggleProject = (slug: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setExpandedProject(prev => prev === slug ? null : slug);
  };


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

        const isApp = defaultHidden || path.includes('/app');
        const sessionKey = currentSlug === 'gutindex' ? 'gutindex_app_menu_interacted' 
                         : currentSlug === 'echologix' ? 'echologix_app_menu_interacted'
                         : 'binaural_app_menu_interacted';
        const sessionOverride = sessionStorage.getItem(sessionKey);
        
        if (isApp && !sessionOverride) {
          setIsMenuHidden(true);
          localStorage.setItem('obys_archive_menu_hidden', 'true');
          window.dispatchEvent(new Event('archive-menu-toggle'));
        } else {
          const stored = localStorage.getItem('obys_archive_menu_hidden');
          if (stored !== null) {
            setIsMenuHidden(stored === 'true');
          } else if (isApp) {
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
      const isApp = defaultHidden || window.location.pathname.includes('/app');
      if (isApp) {
        const sessionKey = currentSlug === 'gutindex' ? 'gutindex_app_menu_interacted' 
                         : currentSlug === 'echologix' ? 'echologix_app_menu_interacted'
                         : 'binaural_app_menu_interacted';
        sessionStorage.setItem(sessionKey, 'true');
      }
      localStorage.setItem('obys_archive_menu_hidden', nextState ? 'true' : 'false');
      window.dispatchEvent(new Event('archive-menu-toggle'));
    }
  };

  return (
    <aside className={`w-full transition-all duration-500 ease-in-out relative md:sticky md:top-[140px] md:self-start z-30 ${forceDark || (darkWhenHidden && isMenuHidden) ? 'dark text-on-primary' : ''} ${isMenuHidden ? 'max-w-0 max-h-0 md:max-h-none pointer-events-none' : 'max-w-[100%] md:max-w-[30%] min-w-[min(100%,500px)] max-h-[3000px] md:max-h-none pointer-events-auto'} ${!isLoaded ? '[&_*]:!transition-none !transition-none' : ''}`}>
      <div className={`px-8 pb-2 pt-2 flex justify-between items-center relative select-none ${isMenuHidden ? 'md:w-[30vw] max-w-[500px]' : ''}`}>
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
        <div className={`absolute left-0 bottom-0 w-screen h-[1px] bg-primary/20 dark:bg-outline-variant pointer-events-none z-0 transition-opacity duration-200 opacity-100`} />
      </div>
      <div className={`w-[100vw] md:w-[30vw] min-w-[min(100vw,500px)] flex flex-col transition-transform duration-500 ease-in-out ${isMenuHidden ? '-translate-x-full' : 'translate-x-0'}`}>
      <div className={`flex flex-col transition-opacity duration-200 ${isMenuHidden ? 'pointer-events-none' : ''}`}>
        {displayedProjects.map((project, idx) => {
          const isFourth = (idx + 1) % 4 === 0;
          const slug = 'slug' in project ? project.slug : `${project.number}-${project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
          const subcategory = submenuData.find(sub => sub.slug === slug);
          const isExpanded = expandedProject === slug;
          
          return (
            <div key={idx} className="relative">
              <div className={`flex justify-between items-center px-8 py-1.5 ${
                  isFourth && !subcategory ? '' : 'border-b border-primary/20 dark:border-outline-variant'
                } ${
                  isMenuHidden ? 'pointer-events-none' : ''
                } ${
                  forceDark 
                    ? 'hover:bg-white hover:text-black dark:hover:bg-white dark:hover:text-black' 
                    : 'hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary'
                } transition-colors group`}
              >
                <a 
                  href={`/notes/${slug}`}
                  tabIndex={isMenuHidden ? -1 : 0}
                  className="flex-grow flex justify-between items-center cursor-pointer"
                >
                  <span className={`font-label-mono text-[10px] transition-opacity duration-200 ${isMenuHidden ? 'opacity-0 select-none pointer-events-none' : 'opacity-100'}`}>{project.number}</span>
                  <span className={`font-label-mono text-[10px] w-[70%] group-hover:translate-x-1 transition-transform transition-opacity duration-200 ${isMenuHidden ? 'opacity-0 select-none pointer-events-none' : 'opacity-100'}`}>{project.title}</span>
                </a>
                
                {subcategory && (
                  <button 
                    onClick={(e) => toggleProject(slug, e)}
                    tabIndex={isMenuHidden ? -1 : 0}
                    aria-label={isExpanded ? "Collapse project" : "Expand project"}
                    className={`ml-4 font-label-mono text-[12px] font-bold cursor-pointer transition-opacity duration-200 ${isMenuHidden ? 'opacity-0 select-none pointer-events-none' : 'opacity-100'} ${isExpanded ? 'text-primary dark:text-on-primary' : 'text-secondary dark:text-secondary-fixed group-hover:text-current'}`}
                  >
                    {isExpanded ? '[-]' : '[+]'}
                  </button>
                )}
              </div>
              
              {/* Submenu Accordion */}
              {subcategory && (
                <div 
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isExpanded && !isMenuHidden ? 'grid-rows-[1fr] opacity-100 border-b border-primary/20 dark:border-outline-variant' : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <div className="overflow-hidden">
                    <div className={`py-4 px-8 bg-black/[0.02] dark:bg-white/[0.02] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isExpanded && !isMenuHidden ? 'translate-y-0' : '-translate-y-8'} ${slug === 'retroscopic' ? 'columns-3 gap-4' : slug === 'app-bundle-01' ? 'grid grid-cols-3 gap-x-4 gap-y-0' : ['critter-models-01', 'critter-models-02', 'vantajs', 'cathedrals', 'games', 'voronoi', 'terrain', 'chromatophores', 'conformal-maps', 'echo-logix', 'colour-theory'].includes(slug) ? 'grid grid-cols-2 gap-x-4 gap-y-0' : 'flex flex-col'}`}>
                      {subcategory.items.map((item, i) => (
                        <a 
                          key={item.slug}
                          href={`/notes/${slug}/${item.slug}`}
                          tabIndex={isExpanded && !isMenuHidden ? 0 : -1}
                          style={{ transitionDelay: isExpanded && !isMenuHidden ? `${i * 35}ms` : '0ms' }}
                          className={`font-label-mono text-[10px] px-2 -mx-2 py-1.5 text-secondary dark:text-secondary-fixed ${
                            forceDark 
                              ? 'hover:bg-white hover:text-black dark:hover:bg-white dark:hover:text-black' 
                              : 'hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary'
                          } transition-all duration-[400ms] ease-out block break-inside-avoid ${isExpanded && !isMenuHidden ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'} ${isMenuHidden ? 'pointer-events-none select-none' : ''}`}
                        >
                          <span className="opacity-40 mr-2">└</span> {item.name}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {isFourth && (
                <div className="absolute left-0 bottom-0 w-screen h-[1px] bg-primary/20 dark:bg-outline-variant pointer-events-none z-0" />
              )}
            </div>
          );
        })}
      </div>
      
      {/* Pagination Nav */}
      <div className={`flex justify-between items-center px-8 py-4 border-b border-primary/20 dark:border-outline-variant transition-opacity duration-200 ${isMenuHidden ? 'pointer-events-none' : ''}`}>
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
      </div>
    </aside>
  );
};
