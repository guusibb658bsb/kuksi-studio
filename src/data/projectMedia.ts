import type { ProjectMediaItem } from '../types/content';

/**
 * Real project screenshots are picked up automatically from
 * src/assets/images/projects/<slug>/ (webp, avif, png, jpg, jpeg).
 * Files are sorted by path, so "01-cover.webp" becomes the cover.
 * When a folder has no images, the UI shows an honest typographic preview.
 */
const mediaModules = import.meta.glob(
  '../assets/images/projects/*/*.{webp,avif,png,jpg,jpeg}',
  { eager: true, query: '?url', import: 'default' },
) as Record<string, string>;

function fileNameFromPath(path: string): string {
  return path.split('/').pop() ?? path;
}

export function getProjectMedia(slug: string, kind: 'cover' | 'gallery' = 'gallery'): ProjectMediaItem[] {
  const marker = `/projects/${slug}/`;
  const items = Object.entries(mediaModules)
    .filter(([path]) => path.replace(/\\/g, '/').includes(marker))
    .map(([path, src]) => ({ src, fileName: fileNameFromPath(path) }))
    .sort((a, b) => a.fileName.localeCompare(b.fileName, undefined, { numeric: true }));

  if (kind === 'cover') {
    return items.slice(0, 1);
  }

  // The first file is always the cover. The gallery shows the remaining files.
  // With only one image the gallery stays empty rather than repeating the cover.
  return items.length > 1 ? items.slice(1) : [];
}
