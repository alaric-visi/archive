import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Search, X, ChevronRight, ArrowUpRight } from 'lucide-react';
import { navigationData, submenuData, visualSubcollections } from '../data/mockData';
import { MUSIC_PLAYLIST } from '../data/musicPlaylist';

interface ArchiveIndexDrawerProps {
  open: boolean;
  onClose: () => void;
  currentPath: string;
}

interface SearchEntry {
  label: string;
  sublabel: string;
  href: string;
  badge?: string;
}

const GROUPS: { title: string; slugs: string[] }[] = [
  { title: 'Games', slugs: ['games'] },
  {
    title: 'Instruments, Tools & Utilities',
    slugs: [
      'creative-instruments-and-explorers',
      'language-signals-and-text',
      'developer-and-web-utilities',
      'generators-and-data',
      'colour-theory',
    ],
  },
  { title: 'Music & Audio', slugs: ['music-26'] },
  { title: '3D, Shaders & Visuals', slugs: ['visuals'] },
];

export const ArchiveIndexDrawer: React.FC<ArchiveIndexDrawerProps> = ({ open, onClose, currentPath }) => {
  const [query, setQuery] = useState('');
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const [activeResult, setActiveResult] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveResult(0);
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(timer);
    };
  }, [open]);

  const searchEntries = useMemo<SearchEntry[]>(() => {
    const entries: SearchEntry[] = [];
    for (const proj of navigationData.archiveProjects) {
      entries.push({
        label: proj.title,
        sublabel: `Project ${proj.number}`,
        href: `/${proj.slug}`,
        badge: 'Collection',
      });
    }
    for (const cat of submenuData) {
      for (const item of cat.items) {
        entries.push({
          label: item.name,
          sublabel: cat.title,
          href: `/${cat.slug}/${item.slug}`,
        });
      }
    }
    for (const col of visualSubcollections) {
      for (const item of col.items) {
        entries.push({
          label: item.name,
          sublabel: `3D, Shaders & Visuals / ${col.title}`,
          href: `/visuals/${col.slug}/${item.slug}`,
        });
      }
    }
    for (const track of MUSIC_PLAYLIST) {
      entries.push({
        label: track.title,
        sublabel: `Music 26 / ${track.album}`,
        href: `/music-26/${track.albumSlug}/${track.trackSlug}/`,
        badge: 'Track',
      });
    }
    return entries;
  }, []);

  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return searchEntries
      .filter((e) => e.label.toLowerCase().includes(q) || e.sublabel.toLowerCase().includes(q))
      .slice(0, 30);
  }, [query, searchEntries]);

  useEffect(() => {
    setActiveResult(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (!filteredResults.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveResult((i) => (i + 1) % filteredResults.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveResult((i) => (i - 1 + filteredResults.length) % filteredResults.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const target = filteredResults[activeResult];
        if (target) {
          onClose();
          window.location.href = target.href;
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filteredResults, activeResult, onClose]);

  if (!open) return null;

  const projectBySlug = new Map(navigationData.archiveProjects.map((p) => [p.slug, p]));
  const subBySlug = new Map(submenuData.map((s) => [s.slug, s]));

  return (
    <div
      className="fixed inset-0 z-[100] flex"
      role="dialog"
      aria-modal="true"
      aria-label="Archive Index and Search"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-xl h-full bg-surface-container-lowest dark:bg-primary text-primary dark:text-on-primary border-r border-primary/20 dark:border-outline-variant flex flex-col shadow-2xl">
        {/* Top Search Header */}
        <div className="flex items-center gap-3 px-6 py-4 border-b border-primary/20 dark:border-outline-variant shrink-0">
          <Search className="w-4 h-4 text-secondary dark:text-secondary-fixed shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, apps, shaders, or music..."
            className="w-full bg-transparent text-sm text-primary dark:text-on-primary placeholder:text-secondary/60 dark:placeholder:text-secondary-fixed/50 focus:outline-none font-sans"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="font-label-mono text-[10px] uppercase tracking-wider text-secondary dark:text-secondary-fixed hover:text-primary dark:hover:text-on-primary cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close index"
            className="inline-flex items-center justify-center w-8 h-8 border border-primary/20 dark:border-outline-variant hover:border-primary dark:hover:border-on-primary transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto scrollbar-custom px-6 py-5">
          {query.trim() ? (
            filteredResults.length > 0 ? (
              <div className="space-y-1">
                <div className="font-label-mono text-[10px] uppercase tracking-widest text-secondary dark:text-secondary-fixed mb-3">
                  {filteredResults.length} Result{filteredResults.length === 1 ? '' : 's'}
                </div>
                {filteredResults.map((entry, idx) => (
                  <a
                    key={`${entry.href}-${idx}`}
                    href={entry.href}
                    onClick={onClose}
                    onMouseEnter={() => setActiveResult(idx)}
                    className={`flex items-center justify-between gap-3 px-3 py-2.5 border transition-colors ${
                      idx === activeResult
                        ? 'bg-primary text-on-primary border-primary dark:bg-on-primary dark:text-primary dark:border-on-primary'
                        : 'border-transparent hover:border-primary/20 dark:hover:border-outline-variant'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium truncate">{entry.label}</div>
                      <div
                        className={`font-label-mono text-[10px] uppercase tracking-wider truncate ${
                          idx === activeResult
                            ? 'opacity-75'
                            : 'text-secondary dark:text-secondary-fixed'
                        }`}
                      >
                        {entry.sublabel}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {entry.badge && (
                        <span
                          className={`font-label-mono text-[9px] uppercase tracking-widest px-1.5 py-0.5 border ${
                            idx === activeResult
                              ? 'border-current/40'
                              : 'border-primary/20 dark:border-outline-variant text-secondary dark:text-secondary-fixed'
                          }`}
                        >
                          {entry.badge}
                        </span>
                      )}
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="py-16 text-center font-label-mono text-xs uppercase tracking-widest text-secondary dark:text-secondary-fixed">
                No matches for "{query}"
              </div>
            )
          ) : (
            <div className="space-y-7">
              <div className="flex items-center justify-between pb-3 border-b border-primary/15 dark:border-outline-variant/60">
                <a
                  href="/"
                  onClick={onClose}
                  className="font-label-mono text-[11px] uppercase tracking-widest font-bold hover:underline"
                >
                  All Archive Projects ({navigationData.archiveProjects.length}) →
                </a>
                <span className="font-label-mono text-[10px] uppercase tracking-wider text-secondary dark:text-secondary-fixed">
                  ESC to close
                </span>
              </div>

              {GROUPS.map((group) => (
                <div key={group.title}>
                  <h3 className="font-label-mono text-[10px] uppercase tracking-widest text-secondary dark:text-secondary-fixed mb-2.5">
                    {group.title}
                  </h3>
                  <div className="border-t border-primary/15 dark:border-outline-variant/60">
                    {group.slugs.map((slug) => {
                      const proj = projectBySlug.get(slug);
                      if (!proj) return null;
                      const sub = subBySlug.get(slug);
                      const isExpanded = expandedSlug === slug;
                      const isCurrent = currentPath.startsWith(`/${slug}`);
                      return (
                        <div
                          key={slug}
                          className="border-b border-primary/15 dark:border-outline-variant/60"
                        >
                          <div className="flex items-center justify-between gap-2 py-2">
                            <a
                              href={`/${slug}`}
                              onClick={onClose}
                              className={`flex items-baseline gap-3 flex-1 min-w-0 group ${
                                isCurrent ? 'font-bold' : ''
                              }`}
                            >
                              <span className="font-label-mono text-[10px] text-secondary dark:text-secondary-fixed w-5 shrink-0">
                                {proj.number}
                              </span>
                              <span className="text-xs uppercase tracking-wider font-label-mono truncate group-hover:underline">
                                {proj.title}
                              </span>
                              {sub && (
                                <span className="font-label-mono text-[10px] text-secondary/70 dark:text-secondary-fixed/60">
                                  ({sub.items.length})
                                </span>
                              )}
                            </a>
                            {sub && sub.items.length > 0 && (
                              <button
                                type="button"
                                onClick={() => setExpandedSlug(isExpanded ? null : slug)}
                                aria-label={isExpanded ? `Collapse ${proj.title}` : `Expand ${proj.title}`}
                                className="inline-flex items-center justify-center w-7 h-7 text-secondary dark:text-secondary-fixed hover:text-primary dark:hover:text-on-primary cursor-pointer"
                              >
                                <ChevronRight
                                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                    isExpanded ? 'rotate-90' : ''
                                  }`}
                                />
                              </button>
                            )}
                          </div>
                          {sub && isExpanded && (
                            <div className="pb-3 pl-8 flex flex-wrap gap-1.5">
                              {sub.items.map((item) => {
                                const href = `/${slug}/${item.slug}`;
                                const itemActive =
                                  currentPath === href || currentPath === `${href}/` || currentPath.startsWith(`${href}/`);
                                return (
                                  <a
                                    key={item.slug}
                                    href={href}
                                    onClick={onClose}
                                    className={`font-label-mono text-[10px] uppercase tracking-wider px-2.5 py-1 border transition-colors ${
                                      itemActive
                                        ? 'bg-primary text-on-primary border-primary dark:bg-on-primary dark:text-primary dark:border-on-primary'
                                        : 'border-primary/25 dark:border-outline-variant text-secondary dark:text-secondary-fixed hover:border-primary dark:hover:border-on-primary hover:text-primary dark:hover:text-on-primary'
                                    }`}
                                  >
                                    {item.name}
                                  </a>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

