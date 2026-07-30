import React from 'react';
import { navigationData } from '../data/mockData';

export const AboutPage: React.FC = () => {
  return (
    <main className="min-h-screen w-full max-w-container-max mx-auto flex flex-col md:flex-row pt-[80px]">
      {/* 30% Left Side: Archive List */}
      <aside className="w-full md:w-[30%] border-r border-primary/20 dark:border-outline-variant flex flex-col">
        <div className="px-8 pb-4 pt-4 flex justify-between border-b border-primary/20 dark:border-outline-variant">
          <span className="font-label-mono text-label-mono uppercase text-secondary dark:text-secondary-fixed">Number:</span>
          <span className="font-label-mono text-label-mono uppercase text-secondary dark:text-secondary-fixed w-[70%]">Project:</span>
        </div>
        <div className="flex flex-col">
          {navigationData.archiveProjects.map((project, idx) => (
            <div 
              key={idx}
              className="flex justify-between items-center px-8 py-4 border-b border-primary/20 dark:border-outline-variant hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-colors cursor-pointer group"
            >
              <span className="font-label-mono text-label-mono">{project.number}</span>
              <span className="font-label-mono text-label-mono w-[70%] group-hover:translate-x-1 transition-transform">{project.title}</span>
            </div>
          ))}
        </div>
        {/* Space Filler */}
        <div className="flex-grow"></div>
        <div className="p-8">
          <div className="w-full h-64 relative border border-primary/20 overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
            <img 
              alt="A high-contrast, black and white architectural photograph" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhgeE6d0ZX5CHAyYs-XO_AaLx3CmaxyNXVAqzksjDT29_b2znDc1xW67iBjWkhwxRwmuiQP7Wqgt68pkaTpGluQQlkAK6W9nP25DBWxdp200oNLo1sw6FI71v1xpCmUf5uEMupoV48yBMzuiPykrS3ZQ4SRCcRNyAEid5VzwivCQYnt1k5455SqaHYUAKJ7CZysd3xQg102GaLFVOdFUU4HpN_6nJmV2QjkaozrvHMAA1LKTkZkbJ5irPr6fC7Y9Vh9nXgyFdyvC6C"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </aside>

      {/* 70% Right Side: Content */}
      <section className="w-full md:w-[70%] flex flex-col p-12 md:p-24 justify-center">
        <div className="max-w-4xl">
          <h1 className="font-display text-headline-lg-mobile md:text-[64px] uppercase leading-[0.9] tracking-tighter mb-12 text-primary dark:text-on-primary font-extrabold">
            OBYS EXPERIMENT SPACE IS AN EVOLVING ARCHIVE OF UNPUBLISHED WORKS
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
            <div>
              <p className="font-body-lg text-body-lg text-primary dark:text-on-primary leading-relaxed">
                Experiment Space is a digital playground where we document our creative process, internal explorations, and unfinished masterpieces. It is a living archive of what could have been and what is yet to come.
              </p>
              <div className="mt-12">
                <button className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-8 py-4 font-label-mono text-label-mono uppercase hover:bg-background hover:text-primary dark:hover:bg-background dark:hover:text-on-primary border-2 border-primary dark:border-on-primary transition-all duration-0">
                  View Archive
                </button>
              </div>
            </div>
            <div className="border-l border-primary/20 dark:border-outline-variant pl-8 flex flex-col justify-end">
              <span className="font-label-mono text-label-mono text-secondary dark:text-secondary-fixed mb-4">EST. 2024 / UKRAINE</span>
              <p className="font-label-mono text-label-mono uppercase leading-tight text-primary dark:text-on-primary">
                Pushing the boundaries of digital experience through uncompromising structural design and rhythmic typography.
              </p>
            </div>
          </div>
        </div>
        {/* Atmospheric element */}
        <div className="mt-32 w-full h-[1px] bg-primary/20 dark:bg-outline-variant relative overflow-visible">
          <div className="absolute -top-2 right-0 font-label-mono text-[10px] text-secondary dark:text-secondary-fixed">SCANNING_ARCHIVE_002.4</div>
        </div>
      </section>
    </main>
  );
};
