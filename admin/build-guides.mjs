// Builds guides/*.html, sitemap.xml and robots.txt from admin/guides-content.mjs and the app's data.
//   node admin/build-guides.mjs && python3 admin/build-guide-images.py
// Screenshots (only when the app's screens change): python3 admin/build-shots.py
import { readFileSync, writeFileSync } from "fs";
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

function page({ file, title, desc, image, card, hook, label, accent, jsonld, main }) {
  const url = BASE + "guides/" + file.replace(/^index\.html$/, "");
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
<meta name="kyt-card" content="${esc(card)}" data-hook="${esc(hook)}" data-label="${esc(label)}" data-accent="${accent}" data-image="${image}">
<link rel="stylesheet" href="guides.css?v=${version}">
${jsonld.map(ld).join("\n")}
</head>
<body style="--accent:${accent}">
<header class="site-header">
  <div class="wrap">
    <a class="brand" href="../index.html">KYT <span>Know Your Travel</span></a>
    <nav class="nav-links" aria-label="Guide navigation">
      <a href="index.html">All guides</a>
      <a href="../index.html">Open KYT</a>
    </nav>
  </div>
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
<script src="../js/counter.js?v=${version}"></script>
<script src="share.js?v=${version}"></script>
</body>
</html>
`;
}

const shareBox = (slug, url, text) => `<div class="share" data-share="${slug}" data-url="${url}" data-text="${esc(text)}"><strong>Send this to your travel gang</strong></div>`;

for (const g of list) {
  const file = g.slug + ".html", url = BASE + "guides/" + file;
  const faq = `<h2>Quick answers</h2>${g.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join("")}`;
  const main = `<article>
<span class="eyebrow">${esc(g.label)}</span>
<h1>${esc(g.h1)}</h1>
<p class="lede">${g.lede}</p>
<p><a class="btn" data-cta="${g.slug}" href="${g.tool.href}">${esc(g.tool.label)} →</a></p>
${g.body}
<div class="cta-box"><h2>Your turn</h2><p>Free, no sign-up, works in your phone's browser.</p><p><a class="btn" data-cta="${g.slug}" href="${g.tool.href}">${esc(g.tool.label)} →</a></p></div>
${shareBox(g.slug, url, g.h1 + " " + g.card)}
${faq}
<p class="fine">Updated ${nice(UPDATED)}</p>
</article>
<section class="related"><h2>Keep wandering</h2><div class="grid">${list.filter(x => x !== g).slice(0, 8).map(x => `<a class="mini" style="--accent:${x.accent}" href="${x.slug}.html"><span>${esc(x.label)}</span><strong>${esc(x.hook)}</strong></a>`).join("")}</div></section>`;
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
<div class="grid">${list.map(g => `<a class="guide-card" style="--accent:${g.accent}" href="${g.slug}.html"><img src="img/${g.slug}.jpg" alt="" width="1200" height="630" loading="lazy"><h2>${esc(g.hook)}</h2><p>${esc(g.card)}</p></a>`).join("")}</div>
${shareBox("hub", BASE + "guides/", "Where to next? Friendly guides to planning trips across India.")}`
}));

// sitemap and robots, on the public address
const urls = [
  ["", UPDATED, "1.0"], ["curated_trips.html", UPDATED, "0.9"], ["virtual_trip.html", UPDATED, "0.7"], ["visited.html", UPDATED, "0.7"],
  ["guides/", UPDATED, "0.9"], ...list.map(g => [`guides/${g.slug}.html`, UPDATED, "0.8"]),
  ...trips.map(t => [`trip_detail.html?id=${t.id}`, UPDATED, "0.6"])
];
writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([p, d, pr]) => `  <url><loc>${esc(BASE + p)}</loc><lastmod>${d}</lastmod><priority>${pr}</priority></url>`).join("\n")}
</urlset>
`);
writeFileSync("robots.txt", readFileSync("robots.txt", "utf8").replace(/Sitemap:.*/, `Sitemap: ${BASE}sitemap.xml`));
console.log(`built ${list.length + 1} pages, ${urls.length} sitemap entries`);
