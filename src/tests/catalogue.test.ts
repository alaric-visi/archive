import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { collections, piecesIn, visualCollections } from '../data/catalogue';
import { embeddedApps } from '../data/embeddedApps';
import { toolPages } from '../data/toolPages';
import { getVisualPiece, visualPieces } from '../data/visualPieces';

const isServed = (url: string) => existsSync(`public${url.split('?')[0]}`);

describe('the catalogue', () => {
  it.each([...collections, ...visualCollections])('$slug lists each piece once', (collection) => {
    const slugs = piecesIn(collection).map((piece) => piece.slug);
    expect(slugs).toEqual([...new Set(slugs)]);
  });

  // Viewers are chosen by slug alone, so two collections must not share one.
  it('never uses a slug in two home page collections', () => {
    const slugs = collections.filter((c) => c.slug !== 'visuals').flatMap(piecesIn).map((piece) => piece.slug);
    expect(slugs).toEqual([...new Set(slugs)]);
  });

  it('lists every visuals collection once under 3D, Shaders & Visuals', () => {
    const listed = piecesIn(collections.find((c) => c.slug === 'visuals')!).map((piece) => piece.slug);
    expect(listed).toEqual(visualCollections.map((c) => c.slug));
  });

  it.each(
    [
      ...collections.map((c) => ({ folder: c.slug, collection: c })),
      ...visualCollections.map((c) => ({ folder: `visuals/${c.slug}`, collection: c })),
    ].flatMap(({ folder, collection }) =>
      piecesIn(collection).filter((piece) => piece.article).map((piece) => `src/pages/${folder}/${piece.slug}.md`),
    ),
  )('article %s exists', (file) => expect(existsSync(file)).toBe(true));
});

describe('the files that pieces are served from', () => {
  it.each(visualPieces)('$collection/$slug', ({ collection, slug }) => {
    expect(isServed(getVisualPiece(collection, slug).url)).toBe(true);
  });

  it.each(Object.entries(embeddedApps))('app %s', (_, app) => expect(isServed(app.src)).toBe(true));
  it.each(Object.entries(toolPages).flatMap(([slug, { frame, source }]) => [frame?.src, source].flatMap((file) => (file ? [[slug, file]] : []))))(
    'tool %s: %s',
    (_, file) => expect(isServed(file)).toBe(true),
  );
});
