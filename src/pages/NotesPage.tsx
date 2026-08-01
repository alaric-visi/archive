import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { navigationData } from '../data/mockData';
import { LocustAnimation } from '../components/LocustAnimation';
import rawLocustHtml from '../data/locust.html?raw';
import { ButterflyAnimation } from '../components/ButterflyAnimation';
import rawButterflyHtml from '../data/butterfly.html?raw';
import { CockroachAnimation } from '../components/CockroachAnimation';
import rawCockroachHtml from '../data/cockroach.html?raw';
import { SpiderAnimation } from '../components/SpiderAnimation';
import rawSpiderHtml from '../data/spider.html?raw';
import { ScorpionAnimation } from '../components/ScorpionAnimation';
import rawScorpionHtml from '../data/scorpion.html?raw';
import { DragonAnimation } from '../components/DragonAnimation';
import rawDragonHtml from '../data/dragon.html?raw';
import { TreehopperAnimation } from '../components/TreehopperAnimation';
import rawTreehopperHtml from '../data/treehopper.html?raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

export const NotesPage: React.FC = () => {
  const { projectId, subId } = useParams<{ projectId: string, subId?: string }>();
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<'animation' | 'code'>('animation');
  const itemsPerPage = 20;
  const totalPages = Math.ceil(navigationData.archiveProjects.length / itemsPerPage);
  
  const displayedProjects = navigationData.archiveProjects.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <main className="min-h-screen w-full max-w-container-max mx-auto flex flex-col md:flex-row pt-[140px] overflow-hidden">
      {/* 30% Left Side: Archive List */}
      <aside className="w-full md:w-[30%] flex flex-col">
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
                <Link 
                  to={`/notes/${slug}`}
                  className={`flex justify-between items-center px-8 py-1.5 ${
                    isFourth ? '' : 'border-b border-primary/20 dark:border-outline-variant'
                  } hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-colors cursor-pointer group`}
                >
                  <span className="font-label-mono text-[10px]">{project.number}</span>
                  <span className="font-label-mono text-[10px] w-[70%] group-hover:translate-x-1 transition-transform">{project.title}</span>
                </Link>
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
            className="font-label-mono text-[10px] uppercase hover:text-primary dark:hover:text-on-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Prev
          </button>
          <span className="font-label-mono text-[10px] text-secondary dark:text-secondary-fixed">
            {String(currentPage).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}
          </span>
          <button 
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            className="font-label-mono text-[10px] uppercase hover:text-primary dark:hover:text-on-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>

        {/* Space Filler */}
        <div className="flex-grow"></div>
      </aside>

      {/* 70% Right Side: Content */}
      <section className="w-full md:w-[70%] flex flex-col px-12 md:px-24 pt-2 pb-12 md:pb-24 relative">
        {projectId === 'threejs-critters' && subId === 'locust' ? (
          <div className="absolute inset-0 z-10">
            <div className="absolute top-10 left-8 right-8 z-20 flex justify-between items-center pointer-events-none">
              <div className="flex items-center gap-3 pointer-events-auto">
                <Link
                  to="/notes/threejs-critters"
                  className="group inline-flex items-center justify-center w-7 h-7 border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary text-primary dark:text-on-primary bg-background dark:bg-neutral-950 hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
                  title="Back to Critter Models"
                >
                  <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                </Link>
                <h2 className="font-label-mono text-[10px] font-bold uppercase text-primary dark:text-on-primary tracking-widest">
                  LOCUST
                </h2>
              </div>
              <div className="flex gap-4 pointer-events-auto">
                {viewMode === 'code' && (
                  <button 
                    onClick={() => navigator.clipboard.writeText(rawLocustHtml)}
                    className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-background dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer"
                  >
                    Copy
                  </button>
                )}
                <button 
                  onClick={() => setViewMode(v => v === 'animation' ? 'code' : 'animation')}
                  className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-background dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer"
                >
                  {viewMode === 'animation' ? 'View Code' : 'View Animation'}
                </button>
              </div>
            </div>
            {viewMode === 'animation' ? (
              <LocustAnimation />
            ) : (
              <div className="w-full h-full pt-20 px-8 pb-8 relative z-10">
                <div className="w-full h-full overflow-y-auto font-label-mono text-[10px]">
                  <SyntaxHighlighter
                    language="html"
                    style={vscDarkPlus}
                    showLineNumbers={true}
                    customStyle={{
                      backgroundColor: 'transparent',
                      background: 'transparent',
                      padding: '1rem',
                      margin: 0,
                      border: 'none',
                      boxShadow: 'none',
                    }}
                    codeTagProps={{
                      style: {
                        fontFamily: 'inherit',
                      }
                    }}
                  >
                    {rawLocustHtml}
                  </SyntaxHighlighter>
                </div>
              </div>
            )}
          </div>
        ) : projectId === 'threejs-critters' && subId === 'butterfly' ? (
          <div className="absolute inset-0 z-10">
            <div className="absolute top-10 left-8 right-8 z-20 flex justify-between items-center pointer-events-none">
              <div className="flex items-center gap-3 pointer-events-auto">
                <Link
                  to="/notes/threejs-critters"
                  className="group inline-flex items-center justify-center w-7 h-7 border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary text-primary dark:text-on-primary bg-background dark:bg-neutral-950 hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
                  title="Back to Critter Models"
                >
                  <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                </Link>
                <h2 className="font-label-mono text-[10px] font-bold uppercase text-primary dark:text-on-primary tracking-widest">
                  BUTTERFLY
                </h2>
              </div>
              <div className="flex gap-4 pointer-events-auto">
                {viewMode === 'code' && (
                  <button 
                    onClick={() => navigator.clipboard.writeText(rawButterflyHtml)}
                    className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-background dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer"
                  >
                    Copy
                  </button>
                )}
                <button 
                  onClick={() => setViewMode(v => v === 'animation' ? 'code' : 'animation')}
                  className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-background dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer"
                >
                  {viewMode === 'animation' ? 'View Code' : 'View Animation'}
                </button>
              </div>
            </div>
            {viewMode === 'animation' ? (
              <ButterflyAnimation />
            ) : (
              <div className="w-full h-full pt-20 px-8 pb-8 relative z-10">
                <div className="w-full h-full overflow-y-auto font-label-mono text-[10px]">
                  <SyntaxHighlighter
                    language="html"
                    style={vscDarkPlus}
                    showLineNumbers={true}
                    customStyle={{
                      backgroundColor: 'transparent',
                      background: 'transparent',
                      padding: '1rem',
                      margin: 0,
                      border: 'none',
                      boxShadow: 'none',
                    }}
                    codeTagProps={{
                      style: {
                        fontFamily: 'inherit',
                      }
                    }}
                  >
                    {rawButterflyHtml}
                  </SyntaxHighlighter>
                </div>
              </div>
            )}
          </div>
        ) : projectId === 'threejs-critters' && subId === 'cockroach' ? (
          <div className="absolute inset-0 z-10">
            <div className="absolute top-10 left-8 right-8 z-20 flex justify-between items-center pointer-events-none">
              <div className="flex items-center gap-3 pointer-events-auto">
                <Link
                  to="/notes/threejs-critters"
                  className="group inline-flex items-center justify-center w-7 h-7 border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary text-primary dark:text-on-primary bg-background dark:bg-neutral-950 hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
                  title="Back to Critter Models"
                >
                  <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                </Link>
                <h2 className="font-label-mono text-[10px] font-bold uppercase text-primary dark:text-on-primary tracking-widest">
                  COCKROACH
                </h2>
              </div>
              <div className="flex gap-4 pointer-events-auto">
                {viewMode === 'code' && (
                  <button 
                    onClick={() => navigator.clipboard.writeText(rawCockroachHtml)}
                    className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-background dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer"
                  >
                    Copy
                  </button>
                )}
                <button 
                  onClick={() => setViewMode(v => v === 'animation' ? 'code' : 'animation')}
                  className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-background dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer"
                >
                  {viewMode === 'animation' ? 'View Code' : 'View Animation'}
                </button>
              </div>
            </div>
            {viewMode === 'animation' ? (
              <CockroachAnimation />
            ) : (
              <div className="w-full h-full pt-20 px-8 pb-8 relative z-10">
                <div className="w-full h-full overflow-y-auto font-label-mono text-[10px]">
                  <SyntaxHighlighter
                    language="html"
                    style={vscDarkPlus}
                    showLineNumbers={true}
                    customStyle={{
                      backgroundColor: 'transparent',
                      background: 'transparent',
                      padding: '1rem',
                      margin: 0,
                      border: 'none',
                      boxShadow: 'none',
                    }}
                    codeTagProps={{
                      style: {
                        fontFamily: 'inherit',
                      }
                    }}
                  >
                    {rawCockroachHtml}
                  </SyntaxHighlighter>
                </div>
              </div>
            )}
          </div>
        ) : projectId === 'threejs-critters' && subId === 'spider' ? (
          <div className="absolute inset-0 z-10">
            <div className="absolute top-10 left-8 right-8 z-20 flex justify-between items-center pointer-events-none">
              <div className="flex items-center gap-3 pointer-events-auto">
                <Link
                  to="/notes/threejs-critters"
                  className="group inline-flex items-center justify-center w-7 h-7 border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary text-primary dark:text-on-primary bg-background dark:bg-neutral-950 hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
                  title="Back to Critter Models"
                >
                  <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                </Link>
                <h2 className="font-label-mono text-[10px] font-bold uppercase text-primary dark:text-on-primary tracking-widest">
                  SPIDER
                </h2>
              </div>
              <div className="flex gap-4 pointer-events-auto">
                {viewMode === 'code' && (
                  <button 
                    onClick={() => navigator.clipboard.writeText(rawSpiderHtml)}
                    className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-background dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer"
                  >
                    Copy
                  </button>
                )}
                <button 
                  onClick={() => setViewMode(v => v === 'animation' ? 'code' : 'animation')}
                  className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-background dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer"
                >
                  {viewMode === 'animation' ? 'View Code' : 'View Animation'}
                </button>
              </div>
            </div>
            {viewMode === 'animation' ? (
              <SpiderAnimation />
            ) : (
              <div className="w-full h-full pt-20 px-8 pb-8 relative z-10">
                <div className="w-full h-full overflow-y-auto font-label-mono text-[10px]">
                  <SyntaxHighlighter
                    language="html"
                    style={vscDarkPlus}
                    showLineNumbers={true}
                    customStyle={{
                      backgroundColor: 'transparent',
                      background: 'transparent',
                      padding: '1rem',
                      margin: 0,
                      border: 'none',
                      boxShadow: 'none',
                    }}
                    codeTagProps={{
                      style: {
                        fontFamily: 'inherit',
                      }
                    }}
                  >
                    {rawSpiderHtml}
                  </SyntaxHighlighter>
                </div>
              </div>
            )}
          </div>
        ) : projectId === 'threejs-critters' && subId === 'scorpion' ? (
          <div className="absolute inset-0 z-10">
            <div className="absolute top-10 left-8 right-8 z-20 flex justify-between items-center pointer-events-none">
              <div className="flex items-center gap-3 pointer-events-auto">
                <Link
                  to="/notes/threejs-critters"
                  className="group inline-flex items-center justify-center w-7 h-7 border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary text-primary dark:text-on-primary bg-background dark:bg-neutral-950 hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
                  title="Back to Critter Models"
                >
                  <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                </Link>
                <h2 className="font-label-mono text-[10px] font-bold uppercase text-primary dark:text-on-primary tracking-widest">
                  SCORPION
                </h2>
              </div>
              <div className="flex gap-4 pointer-events-auto">
                {viewMode === 'code' && (
                  <button 
                    onClick={() => navigator.clipboard.writeText(rawScorpionHtml)}
                    className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-background dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer"
                  >
                    Copy
                  </button>
                )}
                <button 
                  onClick={() => setViewMode(v => v === 'animation' ? 'code' : 'animation')}
                  className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-background dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer"
                >
                  {viewMode === 'animation' ? 'View Code' : 'View Animation'}
                </button>
              </div>
            </div>
            {viewMode === 'animation' ? (
              <ScorpionAnimation />
            ) : (
              <div className="w-full h-full pt-20 px-8 pb-8 relative z-10">
                <div className="w-full h-full overflow-y-auto font-label-mono text-[10px]">
                  <SyntaxHighlighter
                    language="html"
                    style={vscDarkPlus}
                    showLineNumbers={true}
                    customStyle={{
                      backgroundColor: 'transparent',
                      background: 'transparent',
                      padding: '1rem',
                      margin: 0,
                      border: 'none',
                      boxShadow: 'none',
                    }}
                    codeTagProps={{
                      style: {
                        fontFamily: 'inherit',
                      }
                    }}
                  >
                    {rawScorpionHtml}
                  </SyntaxHighlighter>
                </div>
              </div>
            )}
          </div>
        ) : projectId === 'threejs-critters' && subId === 'dragon' ? (
          <div className="absolute inset-0 z-10">
            <div className="absolute top-10 left-8 right-8 z-20 flex justify-between items-center pointer-events-none">
              <div className="flex items-center gap-3 pointer-events-auto">
                <Link
                  to="/notes/threejs-critters"
                  className="group inline-flex items-center justify-center w-7 h-7 border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary text-primary dark:text-on-primary bg-background dark:bg-neutral-950 hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
                  title="Back to Critter Models"
                >
                  <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                </Link>
                <h2 className="font-label-mono text-[10px] font-bold uppercase text-primary dark:text-on-primary tracking-widest">
                  DRAGON
                </h2>
              </div>
              <div className="flex gap-4 pointer-events-auto">
                {viewMode === 'code' && (
                  <button 
                    onClick={() => navigator.clipboard.writeText(rawDragonHtml)}
                    className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-background dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer"
                  >
                    Copy
                  </button>
                )}
                <button 
                  onClick={() => setViewMode(v => v === 'animation' ? 'code' : 'animation')}
                  className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-background dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer"
                >
                  {viewMode === 'animation' ? 'View Code' : 'View Animation'}
                </button>
              </div>
            </div>
            {viewMode === 'animation' ? (
              <DragonAnimation />
            ) : (
              <div className="w-full h-full pt-20 px-8 pb-8 relative z-10">
                <div className="w-full h-full overflow-y-auto font-label-mono text-[10px]">
                  <SyntaxHighlighter
                    language="html"
                    style={vscDarkPlus}
                    showLineNumbers={true}
                    customStyle={{
                      backgroundColor: 'transparent',
                      background: 'transparent',
                      padding: '1rem',
                      margin: 0,
                      border: 'none',
                      boxShadow: 'none',
                    }}
                    codeTagProps={{
                      style: {
                        fontFamily: 'inherit',
                      }
                    }}
                  >
                    {rawDragonHtml}
                  </SyntaxHighlighter>
                </div>
              </div>
            )}
          </div>
        ) : projectId === 'threejs-critters' && subId === 'treehopper' ? (
          <div className="absolute inset-0 z-10">
            <div className="absolute top-10 left-8 right-8 z-20 flex justify-between items-center pointer-events-none">
              <div className="flex items-center gap-3 pointer-events-auto">
                <Link
                  to="/notes/threejs-critters"
                  className="group inline-flex items-center justify-center w-7 h-7 border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary text-primary dark:text-on-primary bg-background dark:bg-neutral-950 hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
                  title="Back to Critter Models"
                >
                  <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                </Link>
                <h2 className="font-label-mono text-[10px] font-bold uppercase text-primary dark:text-on-primary tracking-widest">
                  TREEHOPPER
                </h2>
              </div>
              <div className="flex gap-4 pointer-events-auto">
                {viewMode === 'code' && (
                  <button 
                    onClick={() => navigator.clipboard.writeText(rawTreehopperHtml)}
                    className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-background dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer"
                  >
                    Copy
                  </button>
                )}
                <button 
                  onClick={() => setViewMode(v => v === 'animation' ? 'code' : 'animation')}
                  className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-background dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer"
                >
                  {viewMode === 'animation' ? 'View Code' : 'View Animation'}
                </button>
              </div>
            </div>
            {viewMode === 'animation' ? (
              <TreehopperAnimation />
            ) : (
              <div className="w-full h-full pt-20 px-8 pb-8 relative z-10">
                <div className="w-full h-full overflow-y-auto font-label-mono text-[10px]">
                  <SyntaxHighlighter
                    language="html"
                    style={vscDarkPlus}
                    showLineNumbers={true}
                    customStyle={{
                      backgroundColor: 'transparent',
                      background: 'transparent',
                      padding: '1rem',
                      margin: 0,
                      border: 'none',
                      boxShadow: 'none',
                    }}
                    codeTagProps={{
                      style: {
                        fontFamily: 'inherit',
                      }
                    }}
                  >
                    {rawTreehopperHtml}
                  </SyntaxHighlighter>
                </div>
              </div>
            )}
          </div>
        ) : projectId === 'threejs-critters' ? (
          <div className="max-w-4xl relative z-10">
            <h1 className="font-display text-headline-lg-mobile md:text-[64px] uppercase leading-[0.9] tracking-tighter mb-8 text-primary dark:text-on-primary font-extrabold">
              THREEJS: CRITTER MODELS 2026
            </h1>
            <div className="mt-8 max-w-2xl">
              <p className="font-body-lg text-body-lg text-primary dark:text-on-primary leading-relaxed">
                Interactive 3D model explorations and procedural animation using Three.js. This experiment features detailed locust, butterfly, cockroach, spider, scorpion, dragon, and treehopper models with dynamic camera controls.
              </p>
              <div className="mt-10 flex flex-wrap gap-3.5">
                <Link to="/notes/threejs-critters/locust" className="group relative inline-flex items-center gap-2.5 px-4 py-2 text-[11px] font-label-mono font-medium tracking-widest uppercase bg-transparent text-primary dark:text-on-primary border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
                  <span className="w-1 h-1 rounded-full bg-primary/60 dark:bg-on-primary/60 group-hover:bg-on-primary dark:group-hover:bg-primary transition-colors" />
                  LOCUST
                </Link>
                <Link to="/notes/threejs-critters/butterfly" className="group relative inline-flex items-center gap-2.5 px-4 py-2 text-[11px] font-label-mono font-medium tracking-widest uppercase bg-transparent text-primary dark:text-on-primary border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
                  <span className="w-1 h-1 rounded-full bg-primary/60 dark:bg-on-primary/60 group-hover:bg-on-primary dark:group-hover:bg-primary transition-colors" />
                  BUTTERFLY
                </Link>
                <Link to="/notes/threejs-critters/cockroach" className="group relative inline-flex items-center gap-2.5 px-4 py-2 text-[11px] font-label-mono font-medium tracking-widest uppercase bg-transparent text-primary dark:text-on-primary border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
                  <span className="w-1 h-1 rounded-full bg-primary/60 dark:bg-on-primary/60 group-hover:bg-on-primary dark:group-hover:bg-primary transition-colors" />
                  COCKROACH
                </Link>
                <Link to="/notes/threejs-critters/spider" className="group relative inline-flex items-center gap-2.5 px-4 py-2 text-[11px] font-label-mono font-medium tracking-widest uppercase bg-transparent text-primary dark:text-on-primary border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
                  <span className="w-1 h-1 rounded-full bg-primary/60 dark:bg-on-primary/60 group-hover:bg-on-primary dark:group-hover:bg-primary transition-colors" />
                  SPIDER
                </Link>
                <Link to="/notes/threejs-critters/scorpion" className="group relative inline-flex items-center gap-2.5 px-4 py-2 text-[11px] font-label-mono font-medium tracking-widest uppercase bg-transparent text-primary dark:text-on-primary border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
                  <span className="w-1 h-1 rounded-full bg-primary/60 dark:bg-on-primary/60 group-hover:bg-on-primary dark:group-hover:bg-primary transition-colors" />
                  SCORPION
                </Link>
                <Link to="/notes/threejs-critters/dragon" className="group relative inline-flex items-center gap-2.5 px-4 py-2 text-[11px] font-label-mono font-medium tracking-widest uppercase bg-transparent text-primary dark:text-on-primary border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
                  <span className="w-1 h-1 rounded-full bg-primary/60 dark:bg-on-primary/60 group-hover:bg-on-primary dark:group-hover:bg-primary transition-colors" />
                  DRAGON
                </Link>
                <Link to="/notes/threejs-critters/treehopper" className="group relative inline-flex items-center gap-2.5 px-4 py-2 text-[11px] font-label-mono font-medium tracking-widest uppercase bg-transparent text-primary dark:text-on-primary border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
                  <span className="w-1 h-1 rounded-full bg-primary/60 dark:bg-on-primary/60 group-hover:bg-on-primary dark:group-hover:bg-primary transition-colors" />
                  TREEHOPPER
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl relative z-10">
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
        )}
        {/* Atmospheric element */}
        <div className={`mt-32 w-full h-[1px] bg-primary/20 dark:bg-outline-variant relative overflow-visible ${projectId ? 'hidden' : ''}`}>
          <div className="absolute -top-2 right-0 font-label-mono text-[10px] text-secondary dark:text-secondary-fixed">SCANNING_ARCHIVE_002.4</div>
        </div>
      </section>
    </main>
  );
};
