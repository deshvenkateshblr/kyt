// Builds guides/*.html, sitemap.xml and robots.txt from admin/guides-content.mjs and the app's data.
//   node admin/build-guides.mjs && python3 admin/build-guide-images.py
// Screenshots (only when the app's screens change): python3 admin/build-shots.py
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import vm from "vm";
import { guides, UPDATED } from "./guides-content.mjs";

const BASE = "https://vividnova.com/kyt/";
const version = /APP_VERSION\s*=\s*(\d+)/.exec(readFileSync("js/footer.js", "utf8"))[1];

const sandbox = { console }; sandbox.window = sandbox; vm.createContext(sandbox);
for (const f of ["data/cities.js", "data/curated_trips.js", "data/quests.js"]) vm.runInContext(readFileSync(f, "utf8"), sandbox);
const trips = sandbox.KYT_CURATED_TRIPS.filter(t => t.status === "approved");

const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;
const list = guides({ cities: sandbox.KYT_CITIES, trips, quests: sandbox.KYT_QUESTS, esc });
const org = { "@type": "Organization", name: "KYT — Know Your Travel", url: BASE };
const nice = d => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

// dir is the folder the page is written to; g is the way from there to guides/ (styles and the share script)
function page({ file, title, desc, image, card, hook, label, accent, jsonld, main, dir = "guides", places = "" }) {
  const url = BASE + dir + "/" + file.replace(/^index\.html$/, ""), g = dir === "guides" ? "" : "../guides/";
  // the title block sits in the blue band, as on the app's home page
  const intro = /<span class="eyebrow">[\s\S]*?<p class="lede">[\s\S]*?<\/p>\n?/.exec(main)[0];
  main = main.replace(intro, "");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#2563EB">
<link rel="icon" href="../icons/icon-192.png">
<meta property="og:type" content="${file === "index.html" ? "website" : "article"}">
<meta property="og:locale" content="en_IN">
<meta property="og:site_name" content="KYT — Know Your Travel">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${BASE}guides/img/${image}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(card)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="kyt-card" content="${esc(card)}" data-hook="${esc(hook)}" data-label="${esc(label)}" data-accent="${accent}" data-image="${image}" data-places="${esc(places)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800&display=swap">
<link rel="stylesheet" href="${g}guides.css?v=${version}">
${jsonld.map(ld).join("\n")}
</head>
<body>
<header class="site-header">
  <div class="wrap">
    <a class="brand" href="../index.html" aria-label="KYT, Know Your Travel">
      <span class="brand-badge"><img src="../icons/KYT.jpg" alt="KYT" width="56" height="32"></span>
      <span class="brand-text"><strong>KYT</strong><small>Know Your Travel</small></span>
    </a>
    <nav class="nav-links" aria-label="Guide navigation">
      <a href="${g}index.html">All guides</a>
      <a href="../quests/index.html">Quests</a>
      <a href="../index.html">Open KYT</a>
    </nav>
  </div>
  <div class="wrap intro">
${intro}  </div>
</header>
<main class="wrap">
${main}
</main>
<footer class="site-footer">
  <div class="wrap">
    <p><strong>KYT — Know Your Travel.</strong> Free trip planning for India. Check timings, fares, rules and bookings with the official source before you travel.</p>
    <p>Your trips stay on your device unless you choose to share them. We count page visits anonymously, with no cookies.</p>
    <p>Feedback: <a href="mailto:info@vividnova.com">info@vividnova.com</a></p>
  </div>
</footer>
<script src="../js/share-menu.js?v=${version}"></script>
<script src="../js/counter.js?v=${version}"></script>
<script src="${g}share.js?v=${version}"></script>${dir === "quests" ? `\n<script src="${g}quest-progress.js?v=${version}"></script>` : ""}
</body>
</html>
`;
}

const shareBox = (slug, url, text) => `<div class="share" data-share="${slug}" data-url="${url}" data-text="${esc(text)}"><strong>Share this with family and friends</strong><blockquote>${esc(text)}</blockquote></div>`;

for (const g of list) {
  const file = g.slug + ".html", url = BASE + "guides/" + file;
  const faq = `<h2>Quick answers</h2>${g.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join("")}`;
  const main = `<article>
<span class="eyebrow">${esc(g.label)}</span>
<h1>${esc(g.h1)}</h1>
<p class="lede">${g.lede}</p>
<p><a class="btn" data-cta="${g.slug}" href="${g.tool.href}">${esc(g.tool.label)} →</a> <button type="button" class="btn ghost" data-share-now="${g.slug}">Share</button></p>
${g.body}
<div class="cta-box"><h2>Your turn</h2><p>Free, no sign-up, works in your phone's browser.</p><p><a class="btn" data-cta="${g.slug}" href="${g.tool.href}">${esc(g.tool.label)} →</a></p></div>
${shareBox(g.slug, url, g.share)}
${faq}
<p class="fine">Updated ${nice(UPDATED)}</p>
</article>
<section class="related"><h2>Keep wandering</h2><div class="grid">${list.filter(x => x !== g).slice(0, 8).map(x => `<a class="mini" href="${x.slug}.html"><span>${esc(x.label)}</span><strong>${esc(x.hook)}</strong></a>`).join("")}</div></section>`;
  writeFileSync("guides/" + file, page({
    file, title: g.title, desc: g.desc, image: g.slug, card: g.card, hook: g.hook, label: g.label, accent: g.accent, main,
    jsonld: [
      { "@context": "https://schema.org", "@type": "Article", headline: g.h1, description: g.desc, image: `${BASE}guides/img/${g.slug}.jpg`, dateModified: UPDATED, mainEntityOfPage: url, author: org, publisher: org },
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["KYT", BASE], ["Guides", BASE + "guides/"], [g.label, url]].map(([n, item], i) => ({ "@type": "ListItem", position: i + 1, name: n, item })) },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: g.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }
    ]
  }));
}

// hub
const hubDesc = "Plan, explore, travel and remember: friendly guides to trip planning in India, with ideas, before-you-go notes, quests and a travel passport.";
writeFileSync("guides/index.html", page({
  file: "index.html", title: "India trip planning guides and ideas | KYT", desc: hubDesc.length > 160 ? hubDesc.slice(0, 160) : hubDesc,
  image: "index", card: "Plan it, live it, remember it.", hook: "Where to next?", label: "KYT guides", accent: "#2563EB",
  jsonld: [{ "@context": "https://schema.org", "@type": "CollectionPage", name: "KYT guides", url: BASE + "guides/", publisher: org }],
  main: `<span class="eyebrow">KYT guides</span>
<h1>Where to next?</h1>
<p class="lede">Dream it up, plan it, live it, and keep the story. Start wherever your trip is today.</p>
<div class="grid">${list.map(g => `<a class="guide-card" href="${g.slug}.html"><img src="img/${g.slug}.jpg" alt="" width="1200" height="630" loading="lazy"><h2>${esc(g.hook)}</h2><p>${esc(g.card)}</p></a>`).join("")}</div>
${shareBox("hub", BASE + "guides/", "Planning your next holiday? Here is a handy set of trip guides. Do have a look.")}`
}));

// every quest gets its own page and link
const quests = sandbox.KYT_QUESTS, byId = new Map(sandbox.KYT_CITIES.map(c => [c.id, c]));
mkdirSync("quests", { recursive: true });
const cut = (s, n) => s.length <= n ? s : s.slice(0, n - 1).replace(/[ ,]+[^ ,]*$/, "") + "…";
for (const q of quests) {
  const url = BASE + "quests/" + q.id + ".html", names = q.cityIds.map(id => byId.get(id).name), n = names.length;
  const long = `${q.title}: list of places | KYT`, title = long.length <= 60 ? long : cut(q.title, 54) + " | KYT";
  const desc = cut(`${q.title}: ${n} places, including ${names.slice(0, 4).join(", ")}. Tick off the ones you have covered and plan the rest.`, 160);
  const share = `${q.title}: ${n} places in all. How many have you covered so far? Do check and tell me.`;
  const main = `<article data-quest="${q.id}">
<span class="eyebrow">Travel quest · ${n} places</span>
<h1>${esc(q.title)}</h1>
<p class="lede">${esc(q.subtitle)}. How many have you covered?</p>
<p class="progress" data-progress hidden></p>
<p><a class="btn" data-cta="quest-plan" href="../virtual_trip.html?quest=${q.id}">Plan my next stops →</a> <button type="button" class="btn ghost" data-share-now="quest-${q.id}">Share</button></p>
<ol class="places">${q.cityIds.map(id => { const c = byId.get(id); return `<li data-city="${id}"><a href="../curated_trips.html?city=${id}"><strong>${esc(c.name)}</strong><span>${esc(c.state || "")}</span></a></li>`; }).join("")}</ol>
<p><a data-cta="quest-stamp" href="../visited.html?quest=${q.id}">Stamp the places you have covered in your Passport</a></p>
<p class="fine">This is the set of places KYT counts in this quest. Your stamps stay on your device.</p>
${shareBox("quest-" + q.id, url, share)}
<p><a href="index.html">All ${quests.length} quests</a></p>
</article>`;
  writeFileSync(`quests/${q.id}.html`, page({
    dir: "quests", file: q.id + ".html", title, desc, image: "quest-" + q.id, card: `${n} places. How many have you covered?`, hook: q.title, label: "Travel quest", accent: "#c2410c", places: names.join(" · "), main,
    jsonld: [{ "@context": "https://schema.org", "@type": "ItemList", name: q.title, url, numberOfItems: n, itemListElement: names.map((name, i) => ({ "@type": "ListItem", position: i + 1, name })) }]
  }));
}
writeFileSync("quests/index.html", page({
  dir: "quests", file: "index.html", title: "India travel quests and bucket lists | KYT",
  desc: `${quests.length} India travel quests: Jyotirlingas, Char Dham, forts, toy trains, coasts and more. Pick one, count what you have covered and share it.`,
  image: "travel-bucket-list-quests", card: `${quests.length} quests to count and share.`, hook: "Pick your quest", label: "Travel quests", accent: "#c2410c",
  jsonld: [{ "@context": "https://schema.org", "@type": "CollectionPage", name: "KYT travel quests", url: BASE + "quests/", publisher: org }],
  main: `<span class="eyebrow">Travel quests</span>
<h1>Pick your quest</h1>
<p class="lede">${quests.length} sets of places across India. Each one has its own link, so you can challenge the family group.</p>
<div class="grid">${quests.map(q => `<a class="mini" data-quest="${q.id}" data-places="${q.cityIds.join(",")}" href="${q.id}.html"><span>${q.cityIds.length} places</span><strong>${esc(q.title)}</strong></a>`).join("")}</div>
${shareBox("quests", BASE + "quests/", "How many of these India travel quests have you started? Pick one and let us compare counts.")}`
}));

// sitemap and robots, on the public address
const urls = [
  ["", UPDATED, "1.0"], ["curated_trips.html", UPDATED, "0.9"], ["virtual_trip.html", UPDATED, "0.7"], ["visited.html", UPDATED, "0.7"],
  ["guides/", UPDATED, "0.9"], ["quests/", UPDATED, "0.9"], ...quests.map(q => [`quests/${q.id}.html`, UPDATED, "0.7"]), ...list.map(g => [`guides/${g.slug}.html`, UPDATED, "0.8"]),
  ...trips.map(t => [`trip_detail.html?id=${t.id}`, UPDATED, "0.6"])
];
writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([p, d, pr]) => `  <url><loc>${esc(BASE + p)}</loc><lastmod>${d}</lastmod><priority>${pr}</priority></url>`).join("\n")}
</urlset>
`);
writeFileSync("robots.txt", readFileSync("robots.txt", "utf8").replace(/Sitemap:.*/, `Sitemap: ${BASE}sitemap.xml`));
console.log(`built ${list.length + 1} guide pages, ${quests.length + 1} quest pages, ${urls.length} sitemap entries`);
