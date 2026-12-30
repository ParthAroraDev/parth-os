import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import axe from 'axe-core';
import { withPreview } from './preview.mjs';

await withPreview(async (browser, url) => {
  const photos = await readdir('public/assets/aistudio');
  for (const file of photos) {
    assert.deepEqual(await readFile('dist/assets/aistudio/' + file), await readFile('public/assets/aistudio/' + file));
  }
  console.log('Verified original photos:', photos.length);
  const page = await browser.newPage({ reducedMotion: 'reduce', viewport: {width: 390, height: 844}, hasTouch: true });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (response.status() >= 400) errors.push(response.url()); });
  await page.goto(url);
  await page.waitForSelector('#hero');
  await page.locator('.portrait-core img').evaluate(img => img.decode());
  const earlyBundles = await page.evaluate(() => performance.getEntriesByType('resource')
    .filter(entry => /\/(Experience|Demo|scrollMotion)-.*\.js$/.test(entry.name))
    .map(entry => entry.name));
  assert.deepEqual(earlyBundles, [], 'Mobile entry should defer optional interactions');
  await page.addScriptTag({content: axe.source});
  await page.evaluate(() => document.fonts.ready);
  const audit = async (label, selector = 'body') => {
    const results = await page.evaluate(async selector => {
      const { violations } = await window.axe.run(selector, { runOnly: {type: 'tag',
        values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']} });
      return violations.map(v => [v.id, v.nodes.length, v.nodes[0].target.join(' '), v.nodes[0].failureSummary]);
    }, selector);
    console.log(label, results.length ? JSON.stringify(results) : 'clear');
    if (results.length) errors.push(label);
  };
  await page.keyboard.press('Tab');
  assert(await page.locator('.skip-content').evaluate(el => el === document.activeElement));
  await page.keyboard.press('Enter');
  assert(await page.locator('main').evaluate(el => el === document.activeElement));
  await page.locator('.hero-actions a[href="#about"]').click();
  await page.locator('.photo-google img').evaluate(img => img.decode());
  assert.equal(await page.locator('main').getAttribute('data-defer-layout'), null);
  await page.locator('.photo-google').click();
  await page.locator('#photo-viewer img').evaluate(img => img.decode());
  await page.keyboard.press('Escape');
  const invalidLinks = await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]')]
    .filter(a => !document.getElementById(a.hash.slice(1))).map(a => a.hash));
  assert.deepEqual(invalidLinks, []);
  await audit('mobile');
  await page.locator('[data-tech=python]').click();
  await audit('skill details', '#tech-detail-drawer');
  await page.keyboard.press('Escape');
  assert(await page.locator('[data-tech=python]').evaluate(el => el === document.activeElement));
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
  await page.locator('#copy-email-btn').focus();
  await page.keyboard.press('Enter');
  assert.match(await page.locator('#copy-toast').textContent(), /Copy manually/);
  for (const [width,height] of [[320,640],[360,740],[390,844],[430,932],[667,375],[768,1024],[820,1180],[1024,768],[1366,768],[1920,1080]]) {
    await page.setViewportSize({width,height});
    const overflow = await page.evaluate(() => [...document.querySelectorAll('main *, header *, footer *')]
      .filter(el => el.clientWidth && el.getBoundingClientRect().right > innerWidth + 2 && !el.matches('.horizon'))
      .map(el => el.className));
    if (overflow.length) errors.push({width, overflow});
  }
  await audit('desktop');
  await page.setViewportSize({width: 320,height: 640});
  for (const id of ['avani','snake','pong','recipescaler','swiggy']) {
    await page.locator('.btn-project-action[data-project-trigger=' + id + ']').click();
    await page.locator('#project-modal .sim, #project-modal .arcade').waitFor();
    await audit(id,'#project-modal');
    const repo = {avani: 'AVANI', snake: 'SnakeGame', pong: 'PongGame', recipescaler: 'recipe-scaler', swiggy: 'Swiggy-clone-ui'}[id];
    const href = 'https://github.com/ParthAroraDev/' + repo;
    assert.equal(await page.locator('.modal-github-btn').getAttribute('href'), href);
    assert.equal(await page.locator('.project-card:has([data-project-trigger=' + id + ']) .project-sublink').getAttribute('href'), href);
    await page.keyboard.press('Escape');
    await page.waitForSelector('#project-modal',{state:'hidden'});
  }
  const original = await page.waitForSelector('.photo-codex img');
  const workshopURL = await original.evaluate(img => img.src);
  let releasePhoto;
  const pendingPhoto = new Promise(resolve => { releasePhoto = resolve; });
  await page.route(workshopURL, async route => {
    await pendingPhoto;
    await route.continue();
  }, { times: 1 });
  await page.locator('.photo-codex').click();
  try {
    const close = await page.locator('.photo-close').boundingBox();
    const next = await page.getByRole('button', { name: 'Next photo' }).boundingBox();
    assert(close.y + close.height <= next.y, 'Gallery controls overlap while loading');
  } finally {
    releasePhoto();
  }
  await page.locator('#photo-viewer img').evaluate(img => img.decode());
  await audit('gallery','#photo-viewer');
  await page.keyboard.press('Escape');
  await page.locator('.mobile-menu-toggle').click();
  await audit('navigation','.mobile-drawer');
  await page.keyboard.press('Escape');
  assert(await page.locator('.mobile-menu-toggle').evaluate(el => el === document.activeElement && el.getAttribute('aria-expanded') === 'false'));
  await page.keyboard.press('Enter');
  await page.locator('.mobile-nav-link[href="#journey"]').click();
  assert.equal(new URL(page.url()).hash, '#journey');
  assert.equal(await page.locator('.mobile-drawer').isVisible(), false);
  assert.deepEqual(errors, []);
  await page.close();

  // A delayed ScrollTrigger mount must not interrupt the first smooth anchor jump.
  const mobile = await browser.newPage({
    viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
    reducedMotion: 'no-preference',
  });
  await mobile.goto(url);
  await mobile.locator('.hero-actions a[href="#projects"]').tap();
  await mobile.waitForFunction(() => {
    const section = document.querySelector('#projects');
    const offset = parseFloat(getComputedStyle(section).scrollMarginTop);
    return location.hash === '#projects' && Math.abs(section.getBoundingClientRect().top - offset) < 2;
  });
  console.log('Mobile project anchor reached');
});
