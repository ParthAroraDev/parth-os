import { photos, type PhotoId } from './journey.ts';

export const originals = {
  hero: 'WhatsApp_Image_2026-11-01_at_16.49.13_8224ac24.jpeg',
  ...Object.fromEntries(Object.entries(photos).map(([id, photo]) => [id, photo.file])),
} as Record<'hero' | PhotoId, string>;

export function widths(id: string) {
  if (id === 'hero') return [360, 420, 540, 680, 840];
  if (id === 'codex') return [420, 602];
  return [420, 680, 840];
}
export function imageSet(id: keyof typeof originals, base: string) {
  return widths(id).map(width => base + 'assets/photos/' + id + '-' + width + '.webp ' + width + 'w').join(', ');
}

export const heroSizes = '(max-width: 440px) min(54vw, 24svh), (max-width: 800px) 258px, (max-width: 1240px) 33vw, 400px';
