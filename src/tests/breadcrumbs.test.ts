import { describe, expect, it } from 'vitest';
import { buildBreadcrumbs } from '../lib/breadcrumbs';

const labels = (path: string) => buildBreadcrumbs(path).map((crumb) => crumb.label);

describe('buildBreadcrumbs', () => {
  it.each(['/', '', '/not-a-collection'])('has no trail for "%s"', (path) => {
    expect(buildBreadcrumbs(path)).toEqual([]);
  });

  it('names a collection and its piece', () => {
    expect(buildBreadcrumbs('/games/chess/')).toEqual([
      { label: 'Games', href: '/games' },
      { label: 'Chess', href: '/games/chess' },
    ]);
  });

  it('names a piece inside a visuals collection', () => {
    expect(labels('/visuals/retroscopic/24-cell')).toEqual(['3D, Shaders & Visuals', 'Retroscopic', '24-Cell']);
  });

  it('names a track inside a music release', () => {
    expect(labels('/music-26/drift/drift-part-1')).toEqual(['Music 26', 'Drift', 'Drift Part 1']);
  });

  it('makes a label from the address when a page is not in the lists', () => {
    expect(labels('/language-signals-and-text/morse-code/some-section').at(-1)).toBe('Some Section');
  });
});
