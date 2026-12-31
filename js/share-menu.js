/*
 * Sharing on computers. The Windows and Mac share sheets list only installed apps, so X, LinkedIn or WhatsApp Web
 * are often missing. On a computer, navigator.share() for words and links opens our own menu instead; "More apps"
 * still opens the system sheet. Phones and tablets, and shares that carry a file, are left exactly as they are.
 */
(function () {
  'use strict';
  var n = navigator;
  var isPhone = (n.userAgentData && n.userAgentData.mobile === true) || /Android|iPhone|iPad|iPod|Mobile/i.test(n.userAgent || '') ||
    (n.platform === 'MacIntel' && n.maxTouchPoints > 1);      // an iPad that asks for the desktop site
  var system = typeof n.share === 'function' ? n.share.bind(n) : null;

  function copy(text, done) {
    var fail = function () { window.prompt('Copy this message', text); };
    if (!n.clipboard) return fail();
    n.clipboard.writeText(text).then(done, fail);
  }

  function menu(data) {
    var text = String((data && data.text) || (data && data.title) || '').trim();
    var url = data && data.url ? new URL(data.url, location.href).href : '';
    var inText = (/https?:\/\/\S+/.exec(text) || [])[0] || '';
    var message = url && text.indexOf(url) < 0 ? (text ? text + '\n' : '') + url : text;
    var link = url || inText;
    return new Promise(function (resolve, reject) {
      var old = document.getElementById('kyt-share-menu');
      if (old) old.kytClose();
      var before = document.activeElement;
      var wrap = document.createElement('div');
      wrap.id = 'kyt-share-menu';
      wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-modal', 'true'); wrap.setAttribute('aria-label', 'Share');
      wrap.style.cssText = 'position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(15,23,42,.55)';
      var box = document.createElement('div');
      box.style.cssText = 'width:100%;max-width:420px;max-height:90vh;overflow:auto;box-sizing:border-box;background:#fff;color:#0f172a;border-radius:20px;padding:20px;font:500 15px/1.5 system-ui,sans-serif;text-align:left';
      var h = document.createElement('h2'); h.textContent = 'Share'; h.style.cssText = 'margin:0 0 8px;font-size:20px;font-weight:800;color:#0b1f4d';
      var preview = document.createElement('p'); preview.textContent = message;
      preview.style.cssText = 'margin:0 0 12px;padding:10px 12px;background:#f4f7fb;border-radius:12px;white-space:pre-wrap;overflow-wrap:anywhere;max-height:140px;overflow:auto;font-size:14px';
      var row = document.createElement('div'); row.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px';
      var status = document.createElement('p'); status.setAttribute('role', 'status'); status.style.cssText = 'margin:10px 0 0;font-size:13px;font-weight:700;color:#15803d';
      var finish = function (cancelled) {
        document.removeEventListener('keydown', onKey, true);
        wrap.remove();
        if (before && before.focus) before.focus();
        if (cancelled) { var e = new Error('Share cancelled'); e.name = 'AbortError'; reject(e); } else resolve();
      };
      var used = false;
      var onKey = function (e) { if (e.key === 'Escape') { e.stopPropagation(); finish(!used); } };
      var add = function (label, how, run) {
        var b = document.createElement('button'); b.type = 'button'; b.textContent = label;
        b.style.cssText = 'font:700 14px system-ui,sans-serif;padding:11px 16px;border-radius:12px;border:1.5px solid #cbd7ee;background:#fff;color:#0f172a;cursor:pointer';
        b.onclick = function () { if (window.KYT_COUNT) window.KYT_COUNT('share-menu/' + how); used = true; run(b); };
        row.appendChild(b);
        return b;
      };
      var open = function (u) { window.open(u, '_blank', 'noopener'); };
      add('WhatsApp', 'whatsapp', function () { open('https://wa.me/?text=' + encodeURIComponent(message)); });
      add('Post on X', 'x', function () {
        var apart = url && text.indexOf(url) < 0;
        open('https://x.com/intent/post?text=' + encodeURIComponent(apart ? text : message) + (apart ? '&url=' + encodeURIComponent(url) : ''));
      });
      if (link) {
        // These two accept only a link from a website, so the words are copied ready to paste
        var linkOnly = function (name, how, base) {
          add(name, how, function () {
            copy(message, function () { status.textContent = 'Message copied. Paste it into your ' + name + ' post.'; });
            open(base + encodeURIComponent(link));
          });
        };
        linkOnly('LinkedIn', 'linkedin', 'https://www.linkedin.com/sharing/share-offsite/?url=');
        linkOnly('Facebook', 'facebook', 'https://www.facebook.com/sharer/sharer.php?u=');
      }
      add('Copy message', 'copy', function () { copy(message, function () { status.textContent = 'Copied.'; }); });
      if (system) add('More apps', 'more', function () { system({ text: message }).then(function () { finish(false); }, function () {}); });
      var close = document.createElement('button'); close.type = 'button'; close.textContent = 'Close';
      close.style.cssText = 'display:block;width:100%;margin-top:10px;padding:10px;border:0;background:none;color:#475569;font:700 14px system-ui,sans-serif;cursor:pointer';
      close.onclick = function () { finish(!used); };
      wrap.onclick = function (e) { if (e.target === wrap) finish(!used); };
      wrap.kytClose = function () { finish(true); };
      [h, preview, row, status, close].forEach(function (el) { box.appendChild(el); });
      wrap.appendChild(box);
      document.body.appendChild(wrap);
      document.addEventListener('keydown', onKey, true);
      row.firstChild.focus();
    });
  }

  window.KYT_SHARE_MENU = menu;
  if (!isPhone && system) {
    n.share = function (data) { return data && data.files ? system(data) : menu(data); };
  }
})();
