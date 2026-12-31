/* Share buttons and anonymous tap counts for the guide pages (see js/counter.js for what is sent). */
(function () {
  "use strict";
  var count = function (n) { if (window.KYT_COUNT) window.KYT_COUNT(n); };

  // Links posted on social carry ?src=whatsapp|x|linkedin|instagram, so we can tell which posts bring travellers.
  var src = (/[?&]src=(whatsapp|x|linkedin|facebook|instagram|reader)(&|$)/.exec(location.search) || [])[1];
  if (src) count("came-from/" + src);

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-cta]");
    if (a) count("guide-cta/" + a.getAttribute("data-cta"));
  });

  Array.prototype.forEach.call(document.querySelectorAll("[data-share]"), function (box) {
    var id = box.getAttribute("data-share"), url = box.getAttribute("data-url") + "?src=reader", text = box.getAttribute("data-text");
    var message = text + "\n" + url;
    var row = document.createElement("div");
    row.className = "share-row";
    function add(label, how, run) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = label;
      b.addEventListener("click", function () { count("guide-share/" + how); run(b); });
      row.appendChild(b);
    }
    // The phone's own share sheet (WhatsApp groups, SMS and so on); where there is none, the message and link are copied
    function native(b) {
      var copy = function () {
        var fallback = function () { window.prompt("Copy this message", message); };
        if (!navigator.clipboard) return fallback();
        navigator.clipboard.writeText(message).then(function () { b.textContent = "Message copied"; }, fallback);
      };
      if (!navigator.share) {
        // Firefox and others without a system sheet still get the choice of places to post
        if (window.KYT_SHARE_MENU) return window.KYT_SHARE_MENU({ text: message }).catch(function () {});
        return copy();
      }
      // The link goes inside the text: many apps drop the message when the link is passed separately
      navigator.share({ text: message }).catch(function (e) { if (e && e.name !== "AbortError") copy(); });
    }
    add("Share", "native", native);
    Array.prototype.forEach.call(document.querySelectorAll('[data-share-now="' + id + '"]'), function (b) {
      b.addEventListener("click", function () { count("guide-share/native"); native(b); });
    });
    function open(u) { window.open(u, "_blank", "noopener"); }
    add("WhatsApp", "whatsapp", function () { open("https://wa.me/?text=" + encodeURIComponent(text + " " + url)); });
    add("X", "x", function () { open("https://x.com/intent/post?text=" + encodeURIComponent(text) + "&url=" + encodeURIComponent(url)); });
    // LinkedIn takes only a link, so the message is copied for the person to paste
    add("LinkedIn", "linkedin", function (b) {
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { b.textContent = "Message copied, paste it"; }, function () {});
      open("https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(url));
    });
    add("Copy link", "copy", function (b) {
      var fallback = function () { window.prompt("Copy this link", url); };
      if (!navigator.clipboard) return fallback();
      navigator.clipboard.writeText(url).then(function () { b.textContent = "Link copied"; }, fallback);
    });
    box.appendChild(row);
  });
})();
