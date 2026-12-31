'use strict';
// Search guides: complete search and share tags, working links, in the sitemap, and no broken pages on a phone.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..', '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const pages = ['guides', 'quests'].flatMap(d => fs.readdirSync(path.join(ROOT, d)).filter(f => f.endsWith('.html')).map(f => `${d}/${f}`));
const unescape = t => t.replace(/&quot;/g, '"').replace(/&amp;/g, '&');

test('guide pages have search tags, share images, working links and sitemap entries', () => {
  const sitemap = read('sitemap.xml'), titles = new Set();
  const cities = read('data/cities.js'), quests = read('data/quests.js');
  for (const f of pages) {
    const s = read(f), url = 'https://vividnova.com/kyt/' + f.replace(/index\.html$/, '');
    const title = unescape(/<title>(.*?)<\/title>/.exec(s)[1]), desc = unescape(/name="description" content="([^"]*)"/.exec(s)[1]);
    assert.ok(title.length <= 60, `${f}: title is ${title.length} characters`);
    assert.ok(desc.length >= 70 && desc.length <= 160, `${f}: description is ${desc.length} characters`);
    assert.ok(!titles.has(title), `${f}: duplicate title`); titles.add(title);
    assert.ok(s.includes(`rel="canonical" href="${url}"`), `${f}: canonical`);
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), `${f}: missing from sitemap`);
    const img = /og:image" content="https:\/\/vividnova\.com\/kyt\/([^"]+)"/.exec(s)[1];
    assert.ok(fs.existsSync(path.join(ROOT, img)), `${f}: share image ${img} missing`);
    for (const m of s.matchAll(/(?:href|src)="(?!https?:|#|data:|mailto:)([^"]+)"/g)) {
      assert.ok(fs.existsSync(path.join(ROOT, path.dirname(f), m[1].split(/[?#]/)[0])), `${f}: broken link ${m[1]}`);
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
      await page.goto(`${base}/${f}`);
      assert.strictEqual(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${f}: scrolls sideways`);
      assert.strictEqual(await page.locator('.share-row button').count(), 5, `${f}: share buttons`);
    }
    assert.deepStrictEqual(errors, []);
  } finally {
    await browser.close();
    server.close();
  }
});

test('a quest page shows the progress from this device, and Share sends the message with its own link', async () => {
  const { launch, newPhone } = require('./helpers');
  const { server, browser, base } = await launch();
  try {
    const { page } = await newPhone(browser, { userAgent: 'Mozilla/5.0 (Linux; Android 14) Mobile' });   // a real phone: the system sheet opens directly
    await page.addInitScript(() => {
      localStorage.setItem('kyt_passport', JSON.stringify({ badrinath: { date: '2026-01-01' } }));
      navigator.share = async data => { window.__shared = data; };
    });
    await page.goto(`${base}/quests/char-dham.html`);
    assert.strictEqual(await page.locator('[data-progress]').innerText(), 'You have covered 1 of 4.');
    await page.click('[data-share-now]');
    const sent = await page.evaluate(() => window.__shared);
    assert.match(sent.text, /How many have you covered/);
    assert.ok(sent.text.endsWith('\nhttps://vividnova.com/kyt/quests/char-dham.html?src=reader'), 'the link travels inside the message');
    assert.strictEqual(sent.url, undefined);
    await page.goto(`${base}/visited.html?quest=char-dham`);
    await page.waitForFunction(() => document.getElementById('quest-share-link').getAttribute('href') === 'quests/char-dham.html');
    assert.deepStrictEqual(page.errors, []);
  } finally {
    await browser.close();
    server.close();
  }
});

test('on a computer, Share offers X and the rest; the system sheet is only under "More apps"', async () => {
  const { launch } = require('./helpers');
  const { server, browser, base } = await launch();
  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, serviceWorkers: 'block' });
    const page = await context.newPage();
    await page.route('**/*', r => (r.request().url().startsWith(base) ? r.continue() : r.abort()));
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript(() => {
      window.__system = []; window.__open = [];
      navigator.share = async d => { window.__system.push(d); };
      window.open = u => { window.__open.push(u); };
    });
    for (const path of ['guides/india-travel-passport.html', 'quests/char-dham.html']) {
      await page.goto(`${base}/${path}`);
      await page.click('[data-share-now]');
      await page.click('#kyt-share-menu >> text=Post on X');
      const posted = new URL(await page.evaluate(() => window.__open.pop()));
      assert.strictEqual(posted.origin + posted.pathname, 'https://x.com/intent/post');
      assert.ok(posted.searchParams.get('text').includes(`https://vividnova.com/kyt/${path}?src=reader`), 'message and link together');
      assert.deepStrictEqual(await page.evaluate(() => window.__system), []);
      await page.click('#kyt-share-menu >> text=More apps');
      await page.waitForSelector('#kyt-share-menu', { state: 'detached' });
      assert.strictEqual((await page.evaluate(() => window.__system.splice(0))).length, 1);
    }
    // the app's own share buttons go through the same menu, with words and link given separately
    await page.goto(`${base}/visited.html`);
    await page.evaluate(() => { window.__done = navigator.share({ text: 'My India so far', url: 'https://vividnova.com/kyt/' }).then(() => 'shared', e => e.name); });
    await page.click('#kyt-share-menu >> text=Post on X');
    const posted = new URL(await page.evaluate(() => window.__open.pop()));
    assert.strictEqual(posted.searchParams.get('url'), 'https://vividnova.com/kyt/');
    await page.keyboard.press('Escape');
    assert.strictEqual(await page.evaluate(() => window.__done), 'shared');
    assert.deepStrictEqual(errors, []);
  } finally {
    await browser.close();
    server.close();
  }
});
