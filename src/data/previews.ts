import type { ImageMetadata } from 'astro';
import { findPiece } from './catalogue';

const pictures = import.meta.glob<ImageMetadata>('../assets/previews/**/*.webp', { eager: true, import: 'default' });

/** The picture of the piece at an address, if it has one. */
export const findPicture = (href: string): ImageMetadata | undefined => pictures[`../assets/previews${href}.webp`];

/** A piece's name, collection and picture, by its address. Stops the build if either is missing. */
export function getPreview(href: string) {
  const found = findPiece(href);
  if (!found) throw new Error(`No piece in the catalogue at ${href}`);
  const picture = findPicture(href);
  if (!picture) throw new Error(`No picture at src/assets/previews${href}.webp`);
  return { href, picture, name: found.piece.name, summary: found.piece.summary, collection: found.collection.title };
}
