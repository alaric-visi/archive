import React from 'react';
import { visualSubcollections } from '../data/mockData';

export interface VisualSiblingNavProps {
  collection: string;
  current: string;
  variant?: 'adaptive' | 'dark';
  className?: string;
}

export const VisualSiblingNav: React.FC<VisualSiblingNavProps> = ({
  collection,
  current,
  variant = 'adaptive',
  className = '',
}) => {
  const col = visualSubcollections.find((c) => c.slug === collection);
  if (!col) return null;

  return (
    <nav
      aria-label={`${col.title} pages`}
      className={`pointer-events-none flex flex-wrap gap-1.5 items-center md:mb-6 ${className}`}
    >
      {col.items.map((entry) => {
        const isActive = entry.slug === current;
        const pillClass =
          variant === 'dark'
            ? isActive
              ? 'bg-white text-black border-white font-bold'
              : 'bg-black/75 backdrop-blur-sm text-white border-white/40 hover:bg-white hover:text-black hover:border-white'
            : isActive
              ? 'bg-primary text-on-primary border-primary dark:bg-on-primary dark:text-primary dark:border-on-primary font-bold'
              : 'bg-surface-container-lowest/85 dark:bg-black/75 backdrop-blur-sm text-primary dark:text-on-primary border-primary/50 dark:border-on-primary/40 hover:bg-primary hover:text-on-primary hover:border-primary dark:hover:bg-on-primary dark:hover:text-primary dark:hover:border-on-primary';

        return (
          <a
            key={entry.slug}
            href={`/visuals/${collection}/${entry.slug}`}
            aria-current={isActive ? 'page' : undefined}
            className={`pointer-events-auto font-label-mono text-[10px] uppercase tracking-wider px-2.5 py-1 border transition-colors ${pillClass}`}
          >
            {entry.name}
          </a>
        );
      })}
    </nav>
  );
};
