'use strict';
// Search guides: complete search and share tags, working links, in the sitemap, and no broken pages on a phone.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..', '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const pages = fs.readdirSync(path.join(ROOT, 'guides')).filter(f => f.endsWith('.html'));
const unescape = t => t.replace(/&quot;/g, '"').replace(/&amp;/g, '&');

test('guide pages have search tags, share images, working links and sitemap entries', () => {
  const sitemap = read('sitemap.xml'), titles = new Set();
  const cities = read('data/cities.js'), quests = read('data/quests.js');
  for (const f of pages) {
    const s = read('guides/' + f), url = 'https://vividnova.com/kyt/guides/' + (f === 'index.html' ? '' : f);
    const title = unescape(/<title>(.*?)<\/title>/.exec(s)[1]), desc = unescape(/name="description" content="([^"]*)"/.exec(s)[1]);
    assert.ok(title.length <= 60, `${f}: title is ${title.length} characters`);
    assert.ok(desc.length >= 70 && desc.length <= 160, `${f}: description is ${desc.length} characters`);
    assert.ok(!titles.has(title), `${f}: duplicate title`); titles.add(title);
    assert.ok(s.includes(`rel="canonical" href="${url}"`), `${f}: canonical`);
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), `${f}: missing from sitemap`);
    const img = /og:image" content="https:\/\/vividnova\.com\/kyt\/([^"]+)"/.exec(s)[1];
    assert.ok(fs.existsSync(path.join(ROOT, img)), `${f}: share image ${img} missing`);
    for (const m of s.matchAll(/(?:href|src)="(?!https?:|#|data:|mailto:)([^"]+)"/g)) {
      assert.ok(fs.existsSync(path.join(ROOT, 'guides', m[1].split(/[?#]/)[0])), `${f}: broken link ${m[1]}`);
    }
    for (const m of s.matchAll(/\?(city|quest|id)=([a-z0-9-]+)/g)) {
      const source = m[1] === 'city' ? cities : m[1] === 'quest' ? quests : read('data/curated_trips.js');
      assert.ok(source.includes(m[2]), `${f}: unknown ${m[1]} ${m[2]}`);
    }
    for (const m of s.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)) JSON.parse(m[1]);
  }
});

test('guide pages fit a phone without errors or sideways scrolling', async () => {
  const { launch } = require('./helpers');
  const { server, browser, base } = await launch();
  try {
    const page = await browser.newPage({ viewport: { width: 360, height: 740 } });
    await page.route('**/*', r => (r.request().url().startsWith(base) ? r.continue() : r.abort()));
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    for (const f of pages) {
      await page.goto(`${base}/guides/${f}`);
      assert.strictEqual(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${f}: scrolls sideways`);
      assert.strictEqual(await page.locator('.share-row button').count(), 4, `${f}: share buttons`);
    }
    assert.deepStrictEqual(errors, []);
  } finally {
    await browser.close();
    server.close();
  }
});
