import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { collections, piecesIn, unitOf } from '../data/catalogue';

interface CollectionsMenuProps {
  id: string;
  currentPath: string;
  onClose: () => void;
}

/** The list of collections under the header: a floating panel on wide screens, the whole screen on phones. */
export const CollectionsMenu: React.FC<CollectionsMenuProps> = ({ id, currentPath, onClose }) => {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    listRef.current?.querySelector('a')?.focus({ preventScroll: true });
  }, []);

  return (
    <div
      id={id}
      className="absolute inset-x-0 top-full h-stage overflow-y-auto overscroll-contain bg-paper px-gutter pb-10 pt-2 motion-safe:animate-menu-in md:inset-x-auto md:left-1/2 md:-ml-[22rem] md:h-auto md:max-h-stage md:w-[44rem] md:rounded-card md:border md:border-line md:bg-panel md:p-3 md:shadow-float"
    >
      <ul ref={listRef} className="md:grid md:grid-cols-2 md:gap-1">
        {collections.map((collection) => {
          const href = `/${collection.slug}`;
          const isCurrent = currentPath === href || currentPath.startsWith(`${href}/`);
          return (
            <li key={collection.slug} className="border-b border-line md:border-0">
              <a
                href={href}
                onClick={onClose}
                aria-current={isCurrent ? 'true' : undefined}
                className="flex items-baseline justify-between gap-4 py-4 font-display text-heading text-ink transition-colors duration-300 hover:bg-ink/5 md:rounded-2xl md:px-4 md:py-3 md:text-base"
              >
                <span>
                  {collection.title}
                  {isCurrent && <span aria-hidden="true" className="ml-2 inline-block h-2 w-2 rounded-full bg-accent" />}
                </span>
                <span className="text-label tabular-nums text-muted">
                  {piecesIn(collection).length}
                  <span className="sr-only"> {unitOf(collection)}</span>
                </span>
              </a>
            </li>
          );
        })}
        <li className="border-b border-line md:hidden">
          <a
            href="https://mikehiggins.me.uk/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex items-center justify-between gap-4 py-4 font-display text-heading text-ink transition-colors duration-300 hover:bg-ink/5"
          >
            <span>MikeHiggins.me.uk</span>
            <ArrowUpRight aria-hidden="true" className="h-5 w-5 text-muted" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      </ul>
    </div>
  );
};
