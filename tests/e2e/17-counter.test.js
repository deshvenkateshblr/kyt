'use strict';
/** Visit counter (js/counter.js): live only on vividnova.com, page name only, respects Do Not Track and the opt-out, never sends trips. */
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { launch, newPhone, ROOT } = require('./helpers');

let env;
before(async () => { env = await launch(); });
after(async () => { await env.browser.close(); env.server.close(); });

const ON = "window.KYT_COUNTER_CODE = 'testsite'; window.KYT_COUNTER_ANYHOST = true;";

/** Opens a page with an init script, records every GoatCounter request, optionally acts, returns the URLs. */
async function run(init, url, actions) {
  const { context, page } = await newPhone(env.browser);
  const hits = [];
  // registered after newPhone's catch-all, so it wins for goatcounter.com
  await context.route('**/*.goatcounter.com/**', route => { hits.push(route.request().url()); route.fulfill({ status: 200, contentType: 'image/gif', body: 'GIF89a' }); });
  if (init) await context.addInitScript(init);
  await page.goto(env.base + '/' + url);
  await page.waitForTimeout(500);
  if (actions) { await actions(page); await page.waitForTimeout(400); }
  await context.close();
  return hits;
}

test('counter: sends nothing when not on the live site (local or preview copies)', async () => {
  assert.deepEqual(await run('', 'index.html'), []);
});

test('counter: one page view, the page name only, nothing after ? or # (shared trips travel there)', async () => {
  const h = await run(ON, 'view_trip.html?t=SECRETTRIP#share=PRIVATENOTES');
  assert.equal(h.length, 1, h.join('\n'));
  assert.ok(h[0].startsWith('https://testsite.goatcounter.com/count'), h[0]);
  assert.ok(h[0].includes('p=%2Fview_trip.html'), h[0]);
  assert.ok(!/SECRET|PRIVATE|share/i.test(decodeURIComponent(h[0]).replace(/&t=[^&]*/, '')), h[0]);
});

test('counter: silent for Do Not Track, Global Privacy Control and after the person turns it off', async () => {
  assert.deepEqual(await run(ON + "Object.defineProperty(navigator,'doNotTrack',{get:()=>'1'});", 'index.html'), []);
  assert.deepEqual(await run(ON + "Object.defineProperty(navigator,'globalPrivacyControl',{get:()=>true});", 'index.html'), []);
  assert.deepEqual(await run(ON + "localStorage.setItem('kyt_nocount','1');", 'index.html'), []);
});

test('counter: the Save & Open sheet has the switch, and it turns counting off and back on', async () => {
  let stored, label;
  await run(ON, 'index.html', async page => {
    await page.locator('[data-kyt-backup]').first().click();
    await page.locator('#kyt-backup-sheet summary').click();
    assert.match(await page.locator('#kyt-count-toggle').textContent(), /Do not count my visits/);
    await page.click('#kyt-count-toggle');
    stored = await page.evaluate(() => localStorage.getItem('kyt_nocount'));
    label = await page.locator('#kyt-count-toggle').textContent();
  });
  assert.equal(stored, '1');
  assert.match(label, /Turn it on/);
});

test('counter: saving and opening a file are counted, and nothing from the trip is sent', async () => {
  const h = await run(ON, 'index.html', async page => {
    await page.evaluate(() => {
      localStorage.setItem('kyt_passport', JSON.stringify({ agra: { date: '2025-01-10' } }));
      localStorage.setItem('kyt_virtual_trips', JSON.stringify([{ id: 'v1', name: 'SECRETHONEYMOON', originCity: 'delhi', cities: ['jaipur'], taste: {}, steps: null }]));
    });
    await page.waitForFunction(() => window.KYT && KYT.backup);
    await page.evaluate(() => KYT.backup.saveToFile('download'));
    const text = await page.evaluate(async () => JSON.stringify(await KYT.backup.buildBackup()));
    const r = await page.evaluate(t => KYT.backup.restoreFromText(t, async () => 'replace'), text);
    assert.equal(r.ok, true);
  });
  const ev = h.filter(x => x.includes('e=true')).map(x => decodeURIComponent(x));
  assert.ok(ev.some(x => x.includes('p=event/file/save')), ev.join('\n'));
  assert.ok(ev.some(x => x.includes('p=event/file/open')), ev.join('\n'));
  assert.ok(!h.some(x => /SECRETHONEYMOON|jaipur|agra/i.test(decodeURIComponent(x))), 'no trip data in anything sent');
});

test('counter: event names are cleaned to plain lowercase words', async () => {
  const h = await run(ON, 'index.html', async page => { await page.evaluate(() => KYT_COUNT('Bad Name!! with Rs 5,00,000')); });
  const ev = h.find(x => x.includes('e=true'));
  assert.ok(ev && /p=event%2Fbadnamewithrs500000&/.test(ev), ev);
});

test('counter: the service worker lets counter requests through and never caches them', async () => {
  const { context, page } = await newPhone(env.browser);
  const hits = [];
  await context.route('**/*.goatcounter.com/**', route => { hits.push(route.request().url()); route.fulfill({ status: 200, contentType: 'image/gif', body: 'GIF89a' }); });
  await context.addInitScript(ON);
  await page.goto(env.base + '/index.html');
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();                                       // now controlled by the service worker
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  hits.length = 0;
  await page.evaluate(() => KYT_COUNT('sw-check'));
  await page.waitForTimeout(600);
  assert.ok(hits.some(x => x.includes('event%2Fsw-check')), 'the request reached the network through the page');
  const cached = await page.evaluate(async () => {
    const out = [];
    for (const k of await caches.keys()) for (const r of await (await caches.open(k)).keys()) if (/goatcounter/.test(r.url)) out.push(r.url);
    return out;
  });
  assert.deepEqual(cached, []);
  await context.close();
});

test('counter: every page loads js/counter.js, and the service worker shell holds it', () => {
  const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  assert.ok(sw.includes("'./js/counter.js'"), 'counter.js must be in the service worker shell');
  assert.ok(/goatcounter/.test(sw), 'sw.js must bypass goatcounter.com');
  for (const f of fs.readdirSync(ROOT).filter(n => n.endsWith('.html'))) {
    assert.ok(/<script src="\.\/js\/counter\.js\?v=\d+"><\/script>/.test(fs.readFileSync(path.join(ROOT, f), 'utf8')), `${f} must load the counter`);
  }
});
