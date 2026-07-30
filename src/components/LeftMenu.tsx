import React from 'react';
import { navigationData } from '../data/mockData';

export interface LeftMenuProps {
  isOpen: boolean;
}

export const LeftMenu: React.FC<LeftMenuProps> = ({ isOpen }) => {
  return (
    <div
      className={`fixed top-0 left-0 h-full w-full md:w-1/3 bg-surface-container-lowest dark:bg-primary z-40 overflow-y-auto transform transition-transform duration-500 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="pt-[100px] px-edge-margin-mobile md:px-edge-margin-desktop pb-10">
        <div className="flex justify-between items-end mb-2 text-secondary dark:text-secondary-fixed">
          <span className="font-body-md text-sm">Number:</span>
          <span className="font-body-md text-sm w-[70%]">Project:</span>
        </div>
        <div className="border-t border-primary/20 dark:border-outline-variant">
          {navigationData.archiveProjects.map((project, idx) => (
            <div 
              key={idx} 
              className="flex justify-between items-center py-2 border-b border-primary/20 dark:border-outline-variant hover:bg-surface-container dark:hover:bg-inverse-surface transition-colors cursor-pointer group"
            >
              <span className="font-body-md text-primary dark:text-on-primary">
                {project.number}
              </span>
              <span className="font-body-md text-primary dark:text-on-primary w-[70%] group-hover:translate-x-1 transition-transform">
                {project.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
