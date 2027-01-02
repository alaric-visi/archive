import * as React from 'react';

import { cn } from '../../lib/utils';

/** A small rounded link to a piece or a place. Filled in when it has aria-current. */
export const Pill: React.FC<React.AnchorHTMLAttributes<HTMLAnchorElement>> = ({ className, ...props }) => (
  <a
    className={cn(
      'inline-flex items-center rounded-full border border-line px-3 py-1 text-label text-muted transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper aria-[current]:border-ink aria-[current]:bg-ink aria-[current]:text-paper',
      className,
    )}
    {...props}
  />
);
