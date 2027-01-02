import React from 'react';
import { getVisualPiece } from '../data/visualPieces';
import { cn } from '../lib/utils';
import { PieceBar, barFor } from './PieceBar';
import { VisualSiblingNav } from './VisualSiblingNav';

interface VisualOverlayProps {
  collection: string;
  slug: string;
  actions: React.ReactNode;
  /** Fills the space between the bar and the other pieces. */
  children?: React.ReactNode;
}

/** The controls over a full-window piece from a visuals collection. Clicks between them reach the piece. */
export const VisualOverlay: React.FC<VisualOverlayProps> = ({ collection, slug, actions, children }) => {
  const { heading, darkPage } = getVisualPiece(collection, slug);
  return (
    <div className={cn('pointer-events-none absolute inset-0 z-[100] flex flex-col justify-between gap-3 px-4 py-3 md:px-gutter md:py-4', darkPage && 'dark')}>
      <PieceBar {...barFor(`/visuals/${collection}/${slug}`)} title={heading} floating>
        {actions}
      </PieceBar>
      {children}
      <VisualSiblingNav collection={collection} current={slug} />
    </div>
  );
};
