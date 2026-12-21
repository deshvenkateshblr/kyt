/**
 * counter.js — anonymous visit counter (GoatCounter). Cookie-free, and live only on vividnova.com.
 *
 * What it sends (to GoatCounter, a hosted counter that stores no personal data): the page name (never the part
 * after ? or #, which is where shared trips and passports travel), the page title, the site you came from (its
 * address only) and, for a few taps, an event name such as "file/save".
 * What it never sends: trips, places, notes, photos, tickets, passport, file contents, or anything typed.
 * No cookies, and nothing stored to follow anyone. It stays silent when the browser says Do Not Track or
 * Global Privacy Control, and when the person turns it off in Save & Open > About this device.
 *
 * To change or switch off: CODE below is the GoatCounter site (shared with the other Vividnova apps, whose paths
 * start /kyt/, /kyf/, /kyh/ ...). Empty it to switch the counter off. Dashboard: https://<code>.goatcounter.com
 * sw.js lets requests to goatcounter.com go straight to the network, so they are never cached.
 * Events: file/save, file/open. Everything else is read from the page views.
 */
(function () {
  'use strict';
  let CODE = 'vividnova';
  CODE = window.KYT_COUNTER_CODE || CODE;                  // the tests set this; real visitors never do
  window.KYT_COUNT = function () {};                       // safe no-op until the counter is on
  window.KYT_COUNT_MOUNT = function () {};
  if (!CODE) return;

  function off() {
    try { if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl === true) return true; } catch (e) {}
    try { if (localStorage.getItem('kyt_nocount') === '1') return true; } catch (e) {}
    return false;
  }
  const host = location.hostname;
  const live = window.KYT_COUNTER_ANYHOST || host === 'vividnova.com' || host === 'www.vividnova.com';   // not on localhost or previews

  function send(path, title, isEvent) {
    if (!live || off()) return;
    let ref = '';
    try { ref = document.referrer ? new URL(document.referrer).origin : ''; } catch (e) {}
    if (ref === location.origin) ref = '';
    const u = 'https://' + CODE + '.goatcounter.com/count?p=' + encodeURIComponent(path) + '&t=' + encodeURIComponent(title || '') +
      (isEvent ? '&e=true' : '') + (ref ? '&r=' + encodeURIComponent(ref) : '') + '&rnd=' + Math.random().toString(36).slice(2, 8);
    try { const img = new Image(); img.referrerPolicy = 'no-referrer'; img.src = u; } catch (e) {}
  }
  const clean = s => String(s || '').toLowerCase().replace(/[^a-z0-9\/-]/g, '').slice(0, 60);
  window.KYT_COUNT = name => { const n = clean(name); if (n) send('event/' + n, n, true); };

  // one page view per load: the path only
  send(location.pathname || '/', document.title, false);

  // The "Do not count my visits" switch. backup.js calls this with an empty element each time Save & Open opens.
  window.KYT_COUNT_MOUNT = function (box) {
    if (!box) return;
    function paint() {
      let no = false;
      try { no = localStorage.getItem('kyt_nocount') === '1'; } catch (e) {}
      box.innerHTML = '';
      const b = document.createElement('button');
      b.type = 'button'; b.id = 'kyt-count-toggle';
      b.style.cssText = 'background:none;border:0;padding:6px 0;font:700 12.5px system-ui;color:#2563EB;text-decoration:underline;cursor:pointer';
      b.textContent = no ? 'Counting is off on this device. Turn it on' : 'Do not count my visits';
      b.addEventListener('click', () => {
        try { if (no) localStorage.removeItem('kyt_nocount'); else localStorage.setItem('kyt_nocount', '1'); } catch (e) {}
        paint();
      });
      box.appendChild(b);
    }
    paint();
  };
})();
