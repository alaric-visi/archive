import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { findVisualCollection, piecesIn } from '../data/catalogue';
import { PieceAction } from './PieceBar';
import { Pill } from './ui/pill';

/** Previous, next, and every other piece in a visuals collection, in one row that slides when it is too long. */
export const VisualSiblingNav: React.FC<{ collection: string; current: string }> = ({ collection, current }) => {
  const currentRef = useRef<HTMLLIElement>(null);

  // Start with the current piece in the middle of the row.
  useEffect(() => {
    const item = currentRef.current;
    const row = item?.parentElement;
    if (row) row.scrollLeft = item.offsetLeft - (row.clientWidth - item.offsetWidth) / 2;
  }, []);

  const siblings = findVisualCollection(collection);
  if (!siblings) return null;
  const pieces = piecesIn(siblings).filter((piece) => !piece.article);
  const index = pieces.findIndex((piece) => piece.slug === current);
  const previous = pieces.at(index - 1)!;
  const next = pieces[(index + 1) % pieces.length];
  const hrefOf = (slug: string) => `/visuals/${collection}/${slug}`;

  return (
    <nav aria-label={`${siblings.title} pieces`} className="flex items-center gap-2 [&>*]:pointer-events-auto">
      <PieceAction icon={ArrowLeft} label={`Previous: ${previous.name}`} href={hrefOf(previous.slug)} iconOnly />
      <PieceAction icon={ArrowRight} label={`Next: ${next.name}`} href={hrefOf(next.slug)} iconOnly />
      <ul className="relative flex min-w-0 gap-1.5 overflow-x-auto p-1 [scrollbar-width:none]">
        {pieces.map(({ slug, name }) => {
          const isCurrent = slug === current;
          return (
            <li key={slug} ref={isCurrent ? currentRef : undefined} className="shrink-0">
              <Pill
                href={hrefOf(slug)}
                aria-current={isCurrent ? 'page' : undefined}
                className="h-9 bg-panel text-ink"
              >
                {name}
              </Pill>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
