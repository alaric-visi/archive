import React, { useState } from 'react';
import { navigationData } from '../data/mockData';

export interface ArchiveSidebarProps {
  currentSlug?: string;
}

export const ArchiveSidebar: React.FC<ArchiveSidebarProps> = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;
  const totalPages = Math.ceil(navigationData.archiveProjects.length / itemsPerPage);
  
  const displayedProjects = navigationData.archiveProjects.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <aside className="w-full md:w-[30%] flex flex-col">
      {/* Hidden full archive list for web crawlers and SEO bots to discover all URLs */}
      <nav aria-label="Full Project Archive Index" className="sr-only">
        <ul>
          {navigationData.archiveProjects.map((proj, idx) => {
            const slug = 'slug' in proj ? proj.slug : `${proj.number}-${proj.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
            return (
              <li key={idx}>
                <a href={`/notes/${slug}`}>{proj.number} - {proj.title}</a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="px-8 pb-2 pt-2 flex justify-between relative">
        <span className="font-label-mono text-[10px] uppercase text-secondary dark:text-secondary-fixed">Number:</span>
        <span className="font-label-mono text-[10px] uppercase text-secondary dark:text-secondary-fixed w-[70%]">Project:</span>
        <div className="absolute left-0 bottom-0 w-screen h-[1px] bg-primary/20 dark:bg-outline-variant pointer-events-none z-0" />
      </div>
      <div className="flex flex-col">
        {displayedProjects.map((project, idx) => {
          const isFourth = (idx + 1) % 4 === 0;
          const slug = 'slug' in project ? project.slug : `${project.number}-${project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
          
          return (
            <div key={idx} className="relative">
              <a 
                href={`/notes/${slug}`}
                className={`flex justify-between items-center px-8 py-1.5 ${
                  isFourth ? '' : 'border-b border-primary/20 dark:border-outline-variant'
                } hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-colors cursor-pointer group`}
              >
                <span className="font-label-mono text-[10px]">{project.number}</span>
                <span className="font-label-mono text-[10px] w-[70%] group-hover:translate-x-1 transition-transform">{project.title}</span>
              </a>
              {isFourth && (
                <div className="absolute left-0 bottom-0 w-screen h-[1px] bg-primary/20 dark:bg-outline-variant pointer-events-none z-0" />
              )}
            </div>
          );
        })}
      </div>
      
      {/* Pagination Nav */}
      <div className="flex justify-between items-center px-8 py-4 border-b border-primary/20 dark:border-outline-variant">
        <button 
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
          className="font-label-mono text-[10px] uppercase hover:text-primary dark:hover:text-on-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
        >
          Prev
        </button>
        <span className="font-label-mono text-[10px] text-secondary dark:text-secondary-fixed">
          {String(currentPage).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}
        </span>
        <button 
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
          className="font-label-mono text-[10px] uppercase hover:text-primary dark:hover:text-on-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
        >
          Next
        </button>
      </div>

      {/* Space Filler */}
      <div className="flex-grow"></div>
    </aside>
  );
};
