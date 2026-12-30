import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { heroSizes, imageSet, originals, widths } from './src/data/images.ts';

const base = '/parth-os/';

// Produce responsive derivatives in dist only. The gallery uses the original JPEGs.
const responsivePhotos: Plugin = {
  name: 'responsive-photos',
  apply: 'build',
  async buildStart() {
    const { default: sharp } = await import('sharp');
    for (const [id, file] of Object.entries(originals)) {
      const image = sharp('public/assets/aistudio/' + file).autoOrient();
      for (const width of widths(id)) {
        const source = await image.clone().resize({ width, withoutEnlargement: true })
          .webp({ quality: 83 }).toBuffer();
        this.emitFile({ type: 'asset', fileName: 'assets/photos/' + id + '-' + width + '.webp', source });
      }
    }
  },
  transformIndexHtml(_, { bundle }) {
    const fonts = Object.keys(bundle ?? {}).filter(file => file.includes('-latin-wght-normal-') && file.endsWith('.woff2'));
    return [{ tag: 'link', injectTo: 'head', attrs: {
      rel: 'preload', as: 'image', type: 'image/webp', fetchpriority: 'high',
      imagesrcset: imageSet('hero', base), imagesizes: heroSizes,
    }}, ...fonts.map(file => ({ tag: 'link', injectTo: 'head' as const, attrs: {
      rel: 'preload', as: 'font', type: 'font/woff2', crossorigin: 'anonymous', href: base + file,
    }}))];
  },
};

export default defineConfig({ base, plugins: [react(), responsivePhotos] });
