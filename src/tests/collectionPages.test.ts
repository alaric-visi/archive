import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { collections, piecesIn, visualCollections } from '../data/catalogue';
import { visualPieces } from '../data/visualPieces';

const hasPicture = (href: string) => existsSync(`src/assets/previews${href}.webp`);

describe('pictures on the collection pages', () => {
  const pieces = collections
    .filter((collection) => collection.slug !== 'visuals')
    .flatMap((collection) => piecesIn(collection).filter((piece) => !piece.article).map((piece) => `/${collection.slug}/${piece.slug}`));
  const visuals = visualPieces.map(({ collection, slug }) => `/visuals/${collection}/${slug}`);

  it('exist for every piece', () => {
    expect([...pieces, ...visuals].filter((href) => !hasPicture(href))).toEqual([]);
  });

  it.each(visualCollections)('the card for $slug can borrow one from its first pieces', ({ slug }) => {
    const card = piecesIn(collections.find((collection) => collection.slug === 'visuals')!).find((piece) => piece.slug === slug)!;
    expect(card.contents?.links.some((link) => hasPicture(link.href))).toBe(true);
  });
});
