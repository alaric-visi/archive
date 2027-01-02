import { findCollection, findPiece } from '../data/catalogue';
import { MUSIC_PLAYLIST } from '../data/musicPlaylist';

export interface Breadcrumb {
  label: string;
  href: string;
}

const formatSlugLabel = (slug: string) =>
  slug
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

/** The trail from a page's collection down to the page itself. Empty on pages outside the collections. */
export function buildBreadcrumbs(pathname: string): Breadcrumb[] {
  const [collectionSlug, ...slugs] = pathname.split('/').filter(Boolean);
  const collection = findCollection(collectionSlug);
  if (!collection) return [];

  const crumbs: Breadcrumb[] = [{ label: collection.title, href: `/${collectionSlug}` }];
  for (const slug of slugs.slice(0, 2)) {
    const parent = crumbs[crumbs.length - 1].href;
    const href = `${parent}/${slug}`;
    const track = MUSIC_PLAYLIST.find((t) => parent === `/music-26/${t.albumSlug}` && t.trackSlug === slug);
    crumbs.push({ label: findPiece(href)?.piece.name ?? track?.title ?? formatSlugLabel(slug), href });
  }
  return crumbs;
}
