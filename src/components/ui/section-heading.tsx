import * as React from 'react';

import { cn } from '../../lib/utils';

interface SectionHeadingProps {
  title: string;
  /** For a section to name itself by, with aria-labelledby. */
  id?: string;
  intro?: string;
  /** Use h1 for the page's own title. */
  as?: 'h1' | 'h2';
  className?: string;
  /** Sits beside the heading on wide screens, such as a link or a count. */
  children?: React.ReactNode;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ title, id, intro, as: Heading = 'h2', className, children }) => (
  <div className={cn('flex flex-col gap-6 md:flex-row md:items-end md:justify-between', className)}>
    <div className="max-w-3xl">
      <Heading id={id} className="text-balance font-display text-title text-ink">{title}</Heading>
      {intro && <p className="mt-5 max-w-2xl text-lead text-muted">{intro}</p>}
    </div>
    {children && <div className="shrink-0">{children}</div>}
  </div>
);
