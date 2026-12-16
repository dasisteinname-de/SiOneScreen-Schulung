/* Offline mit Node.js und Playwright prüfen. Die Website selbst benötigt keine Pakete. */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const start = process.argv[2] || 'http://localhost/SiOneScreen-Schulung/';
const original = name => fs.readFileSync(path.join(root, 'archiv', name));
for (const row of original('SHA256SUMS').toString().trim().split(/\r?\n/)) {
  const [hash, name] = row.split(/\s+/);
  assert.equal(createHash('sha256').update(original(name)).digest('hex'), hash, name);
}

async function check(browser) {
  const page = await browser.newPage({ viewport: {width: 1440, height: 900} });
  page.setDefaultTimeout(4500);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => { if (r.status() >= 400) errors.push(r.status() + ' ' + r.url()); });
  page.on('requestfailed', r => errors.push('Fehler beim Laden von ' + r.url()));
  if (!process.argv[2]) {
    // Gleicher Unterpfad wie bei GitHub Pages, alle Inhalte kommen aus diesem Arbeitsverzeichnis.
    await page.route('**/*', route => {
      const url = route.request().url();
      if (!url.startsWith(start)) return route.abort();
      const file = path.resolve(root, decodeURIComponent(url.slice(start.length).split(/[?#]/)[0]) || 'index.html');
      if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) return route.abort();
      return route.fulfill({ path: file });
    });
  }
  await page.goto(start);
  const paths = await page.evaluate(() => ({
    chapters: window.sioKurs.map(p => p.id),
    items: window.SioElements.items.map(p => p.id)
  }));
  assert.equal(new Set(paths.items).size, 18);
  assert.equal(paths.chapters.at(-1), 'diskussion');
  assert.equal(await page.locator('.chooser a').count(), paths.chapters.length - 1);
  const visit = async route => page.evaluate(async route => {
    const hash = '#/' + route;
    if (location.hash === hash) return;
    await new Promise(resolve => {
      addEventListener('hashchange', () => resolve(), {once:true});
      location.hash = hash;
    });
  }, route);
  for (const [value, color] of [[75, 'orange'], [95, 'rot']]) {
    await page.locator('#slider').fill(String(value));
    assert.equal(await page.textContent('#flow'), value + ',00');
    assert.match(await page.textContent('#range'), new RegExp(color));
  }
  await page.check('#unknown');
  assert.equal(await page.textContent('#flow'), '?');
  await page.click('#restore');
  assert.equal(await page.textContent('#flow'), '42,00');
  await page.click('#present');
  await page.keyboard.press('ArrowRight');
  await page.waitForURL(/#\/einstieg$/);
  await page.keyboard.press('ArrowLeft');
  await page.waitForURL(/#\/start$/);
  await page.keyboard.press('Escape');
  assert.equal(await page.getAttribute('#present', 'aria-pressed'), 'false');
  await page.click('#menu');
  await page.fill('#search', 'BMK LED');
  await page.click('#chapters a[href="#/elemente/bmk"]');
  await page.waitForSelector('.elab');
  for (const width of [1440, 1024, 390, 320]) {
    await page.setViewportSize({width, height: 840});
    for (const route of [...paths.chapters, ...paths.items.map(id => 'elemente/' + id)]) {
      await visit(route);
      const issues = await page.evaluate(() => {
        const list = [];
        if (document.documentElement.scrollWidth > innerWidth + 1) list.push('Seite zu breit');
        if (!document.querySelector('main h1')) list.push('Überschrift fehlt');
        const el = document.querySelector('.elab');
        if (location.hash.startsWith('#/elemente/') && el?.querySelector('[aria-current]')?.hash !== location.hash)
          list.push('Falsches Element');
        if (el) el.querySelector('.el-reset').click();
        const q = document.querySelector('.quiz');
        if (q) {
          const answers = [...q.querySelectorAll('button')];
          if (answers.filter(b => {b.click();return b.dataset.result==='right';}).length !== 1)
            list.push('Antworten prüfen');
        }
        return list;
      });
      if (issues.length) errors.push([width, route, ...issues]);
    }
  }
  await visit('diskussion');
  const pages = await page.locator('.study, .archive a').evaluateAll(nodes => nodes.map(n => n.href));
  assert.equal(pages.length, 7);
  for (const url of pages) {
    await page.goto(url);
    assert(await page.title(), url);
    if (url.includes('/diskussion/')) assert(await page.locator('a[href*="#/diskussion"]').count(), url);
  }
  assert.deepEqual(errors, []);
  console.log('OK · ' + paths.chapters.length + ' Kursseiten · 18 Elemente · 4 Breiten · 7 Entwürfe und Originale');
}
(async () => {
  const browser = await chromium.launch({executablePath: process.env.CHROMIUM || undefined});
  try { await check(browser); } finally { await browser.close(); }
})().catch(err => {console.error(err);process.exitCode = 1;});
