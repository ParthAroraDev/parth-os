import assert from 'node:assert/strict';
import { lstat, readFile, readdir } from 'node:fs/promises';
import { originals, widths } from '../src/data/images.ts';

const site = new URL('https://partharoradev.github.io/parth-os/');
const html = await readFile('dist/index.html', 'utf8');
const files = new Set();

async function checkAsset(ref) {
  const url = new URL(ref, site);
  assert.equal(url.origin, site.origin, ref);
  assert.ok(url.pathname.startsWith(site.pathname), 'Outside Pages base: ' + ref);
  const relative = decodeURIComponent(url.pathname.slice(site.pathname.length));
  assert.ok(!relative.split('/').includes('..') && !relative.includes('\\'), ref);
  const stat = await lstat('dist/' + relative);
  assert.ok(stat.isFile() && stat.size > 0, 'Missing or empty asset: ' + ref);
  files.add(relative);
}

assert.ok(html.includes('rel="canonical" href="' + site.href + '"'));
assert.match(html, /<script type="module"[^>]*src="\/parth-os\/assets\/[^"]+\.js"/);
assert.match(html, /rel="stylesheet"[^>]*href="\/parth-os\/assets\/[^"]+\.css"/);
for (const [, ref] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  if (ref.startsWith('/')) await checkAsset(ref);
}
await checkAsset(html.match(/property="og:image" content="([^"]+)"/)?.[1] ?? '');
for (const [, list] of html.matchAll(/imagesrcset="([^"]+)"/g)) {
  for (const candidate of list.split(',')) await checkAsset(candidate.trim().split(' ')[0]);
}
for (const css of [...files].filter(path => path.endsWith('.css'))) {
  const source = await readFile('dist/' + css, 'utf8');
  for (const [, ref] of source.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
    if (!ref.startsWith('data:')) await checkAsset(new URL(ref, new URL(css, site)));
  }
}
for (const [id, filename] of Object.entries(originals)) {
  await checkAsset('assets/aistudio/' + filename);
  for (const width of widths(id)) await checkAsset('assets/photos/' + id + '-' + width + '.webp');
}
const photos = await readdir('public/assets/aistudio');
assert.ok(photos.length >= 7, 'Expected all seven portfolio photographs');
for (const name of photos) {
  const path = 'assets/aistudio/' + name;
  assert.ok((await readFile('dist/' + path)).equals(await readFile('public/' + path)), path);
}
console.log('Pages assets verified:', files.size, '· Original photos preserved:', photos.length);
