import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Search, X, ChevronRight, ArrowUpRight } from 'lucide-react';
import { Button } from './ui/button';
import { Pill } from './ui/pill';
import { cn } from '../lib/utils';
import { collections, piecesIn, unitOf, visualCollections } from '../data/catalogue';
import { MUSIC_PLAYLIST } from '../data/musicPlaylist';

const RESULTS_ID = 'search-results';
const resultId = (index: number) => `search-result-${index}`;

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

export const ArchiveIndexDrawer: React.FC<ArchiveIndexDrawerProps> = ({ open, onClose, currentPath }) => {
  const [query, setQuery] = useState('');
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const [activeResult, setActiveResult] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // A native dialog keeps the keyboard inside it, closes on Escape, and puts the focus back where it was
  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog?.showModal();
    return () => {
      document.body.style.overflow = prevOverflow;
      dialog?.close();
      setQuery('');
    };
  }, [open]);

  const searchEntries = useMemo<SearchEntry[]>(() => {
    const entries: SearchEntry[] = [];
    for (const proj of collections) {
      entries.push({
        label: proj.title,
        sublabel: `${piecesIn(proj).length} ${unitOf(proj)}`,
        href: `/${proj.slug}`,
        badge: 'Collection',
      });
    }
    for (const cat of collections) {
      for (const item of piecesIn(cat)) {
        entries.push({
          label: item.name,
          sublabel: cat.title,
          href: `/${cat.slug}/${item.slug}`,
        });
      }
    }
    for (const col of visualCollections) {
      for (const item of piecesIn(col)) {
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

  const onSearchKeyDown = (e: React.KeyboardEvent) => {
    const count = filteredResults.length;
    if (!count) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const next = (activeResult + (e.key === 'ArrowDown' ? 1 : -1) + count) % count;
      setActiveResult(next);
      document.getElementById(resultId(next))?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      onClose();
      window.location.href = filteredResults[activeResult].href;
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-label="Archive index and search"
      className="m-0 h-dvh max-h-none w-full max-w-xl bg-paper text-ink shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm"
    >
      {open && (
        <div className="flex h-full flex-col border-r border-line">
          <div className="flex shrink-0 items-center gap-3 border-b border-line py-4 pl-6 pr-4">
            <Search className="h-5 w-5 shrink-0 text-muted" />
            <input
              type="text"
              aria-label="Search the archive"
              role="combobox"
              aria-expanded={filteredResults.length > 0}
              aria-controls={RESULTS_ID}
              aria-activedescendant={filteredResults.length ? resultId(activeResult) : undefined}
              onKeyDown={onSearchKeyDown}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pieces, tools or music"
              className="w-full min-w-0 bg-transparent text-lead placeholder:text-muted focus:outline-none"
            />
            {query && <Button variant="ghost" size="sm" onClick={() => setQuery('')}>Clear</Button>}
            <Button variant="outline" size="icon" onClick={onClose} aria-label="Close search" className="shrink-0">
              <X />
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain p-4">
            {query.trim() ? (
              <>
                <p role="status" className="px-3 pb-3 text-label text-muted">
                  {filteredResults.length === 0
                    ? `Nothing found for “${query.trim()}”`
                    : `${filteredResults.length} result${filteredResults.length === 1 ? '' : 's'}`}
                </p>
                <ul id={RESULTS_ID} role="listbox" aria-label="Results">
                  {filteredResults.map((entry, index) => {
                    const isActive = index === activeResult;
                    return (
                      <li key={`${entry.href}-${index}`} role="presentation">
                        <a
                          id={resultId(index)}
                          role="option"
                          aria-selected={isActive}
                          href={entry.href}
                          onClick={onClose}
                          onMouseEnter={() => setActiveResult(index)}
                          className={cn('flex items-center justify-between gap-4 rounded-2xl px-3 py-2.5', isActive && 'bg-ink text-paper')}
                        >
                          <span className="min-w-0">
                            <span className="block truncate font-display text-base font-medium">{entry.label}</span>
                            <span className={cn('block truncate text-label', isActive ? 'opacity-75' : 'text-muted')}>{entry.sublabel}</span>
                          </span>
                          <span className="flex shrink-0 items-center gap-2 text-label">
                            {entry.badge}
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </>
            ) : (
              <ul className="px-3 pb-6">
                {collections.map((collection) => {
                  const { slug } = collection;
                  const pieces = piecesIn(collection);
                  const isExpanded = expandedSlug === slug;
                  const isCurrent = currentPath.startsWith(`/${slug}`);
                  return (
                    <li key={slug} className="border-b border-line">
                      <div className="flex items-center justify-between gap-2 py-1">
                        <a
                          href={`/${slug}`}
                          onClick={onClose}
                          aria-current={isCurrent ? 'true' : undefined}
                          className="flex min-w-0 flex-1 items-baseline gap-3 py-2 font-display text-lg underline-offset-4 hover:underline"
                        >
                          <span className="truncate">{collection.title}</span>
                          {isCurrent && <span aria-hidden="true" className="h-2 w-2 shrink-0 self-center rounded-full bg-accent" />}
                          <span className="text-label tabular-nums text-muted">{pieces.length}</span>
                        </a>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setExpandedSlug(isExpanded ? null : slug)}
                          aria-expanded={isExpanded}
                          aria-label={`Pieces in ${collection.title}`}
                        >
                          <ChevronRight className={cn('transition-transform duration-200', isExpanded && 'rotate-90')} />
                        </Button>
                      </div>
                      {isExpanded && (
                        <ul className="flex flex-wrap gap-1.5 pb-4">
                          {pieces.map((piece) => {
                            const href = `/${slug}/${piece.slug}`;
                            const isOpen = currentPath === href || currentPath.startsWith(`${href}/`);
                            return (
                              <li key={piece.slug}>
                                <Pill
                                  href={href}
                                  onClick={onClose}
                                  aria-current={isOpen ? 'page' : undefined}
                                >
                                  {piece.name}
                                </Pill>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
};

