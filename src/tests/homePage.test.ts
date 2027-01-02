import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { collections, findPiece } from '../data/catalogue';
import { featuredPieces, heroPieces, highlightPieces, panelPieces } from '../data/homePage';

const shown = [...heroPieces, ...Object.values(panelPieces).flat(), ...highlightPieces, ...featuredPieces];

describe('the home page', () => {
  it.each(shown)('%s is in the catalogue and has a picture', (href) => {
    expect(findPiece(href)).toBeDefined();
    expect(existsSync(`src/assets/previews${href}.webp`)).toBe(true);
  });

  it('has five floating cards, one for each place in the layout', () => expect(heroPieces).toHaveLength(5));

  it('shows no piece twice', () => expect(shown).toEqual([...new Set(shown)]));

  it('has three pictures for every collection, all from that collection', () => {
    expect(Object.keys(panelPieces)).toEqual(collections.map((collection) => collection.slug));
    for (const [slug, hrefs] of Object.entries(panelPieces)) {
      expect(hrefs).toHaveLength(3);
      expect(hrefs.every((href) => href.startsWith(`/${slug}/`))).toBe(true);
    }
  });

  it.each(highlightPieces)('%s has a summary for its large card', (href) => {
    expect(findPiece(href)?.piece.summary).toBeTruthy();
  });
});
