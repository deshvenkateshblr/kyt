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
    var url = box.getAttribute("data-url") + "?src=reader", text = box.getAttribute("data-text");
    var row = document.createElement("div");
    row.className = "share-row";
    function add(label, how, run) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = label;
      b.addEventListener("click", function () { count("guide-share/" + how); run(b); });
      row.appendChild(b);
    }
    function open(u) { window.open(u, "_blank", "noopener"); }
    add("WhatsApp", "whatsapp", function () { open("https://wa.me/?text=" + encodeURIComponent(text + " " + url)); });
    add("X", "x", function () { open("https://twitter.com/intent/tweet?text=" + encodeURIComponent(text) + "&url=" + encodeURIComponent(url)); });
    add("LinkedIn", "linkedin", function () { open("https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(url)); });
    add("Copy link", "copy", function (b) {
      var fallback = function () { window.prompt("Copy this link", url); };
      if (!navigator.clipboard) return fallback();
      navigator.clipboard.writeText(url).then(function () { b.textContent = "Link copied"; }, fallback);
    });
    box.appendChild(row);
  });
})();
