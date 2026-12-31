/* Shows how far this device's Passport has got on a quest page. Reads the stamps; sends and changes nothing. */
(function () {
  "use strict";
  var stamps = {};
  try { stamps = JSON.parse(localStorage.getItem("kyt_passport") || "{}") || {}; } catch (e) { return; }
  var page = document.querySelector("article[data-quest]");
  if (page) {
    var items = page.querySelectorAll("[data-city]"), got = 0;
    Array.prototype.forEach.call(items, function (li) {
      if (stamps[li.getAttribute("data-city")]) { li.className = "done"; got++; }
    });
    var line = page.querySelector("[data-progress]");
    if (got) { line.textContent = got === items.length ? "All " + got + " covered. Well done!" : "You have covered " + got + " of " + items.length + "."; line.hidden = false; }
  }
  Array.prototype.forEach.call(document.querySelectorAll("a[data-places]"), function (a) {
    var ids = a.getAttribute("data-places").split(","), n = ids.filter(function (i) { return stamps[i]; }).length;
    if (n) a.querySelector("span").textContent = n + " of " + ids.length + " covered";
  });
})();
