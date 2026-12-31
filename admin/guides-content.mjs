// All the words on the guide pages. Edit here, then: node admin/build-guides.mjs && python3 admin/build-guide-images.py
// Rules: promise only what the app does. Booking, dress and permit notes come from data/cities.js (with their official sources);
// do not type timings, fees or train numbers here.
export const UPDATED = "2026-12-30";

export function guides({ cities, trips, quests, esc }) {
  const byId = new Map(cities.map(c => [c.id, c]));
  const name = id => byId.get(id).name;
  const nCities = cities.length;
  const nThings = Math.floor(cities.reduce((a, c) => a + (c.beats || []).length, 0) / 100) * 100;
  const nTrips = trips.length;
  const nQuests = quests.length;

  const shot = (file, alt, caption) =>
    `<figure class="shot"><img src="shots/${file}.jpg" width="520" height="947" loading="lazy" alt="${esc(alt)}"><figcaption>${caption}</figcaption></figure>`;
  const steps = list => `<ol class="steps">${list.map(([t, b]) => `<li><strong>${t}</strong><span>${b}</span></li>`).join("")}</ol>`;

  // ── curated trips, grouped by where they start ───────────────────────────
  const tripList = `<div class="grid">${[...trips].sort((a, b) => a.originName.localeCompare(b.originName)).map(t =>
    `<a class="mini" data-cta="trip" href="../trip_detail.html?id=${t.id}"><span>From ${esc(t.originName)} · ${t.days.length} days</span><strong>${esc(t.title)}</strong></a>`).join("")}</div>`;

  // ── before you go, straight from the city data ───────────────────────────
  const KIND = { book: "Book ahead", permit: "Permit", id: "ID", dress: "Dress", rule: "Rules", season: "When" };
  const prepIds = ["tirupati", "varanasi", "kedarnath", "agra", "puri", "ayodhya"].filter(id => byId.get(id)?.beforeYouGo);
  const prep = prepIds.map(id => {
    const c = byId.get(id), b = c.beforeYouGo;
    return `<h2 id="${id}">${esc(c.name)}: before you go</h2>
<ul class="prep">${b.items.slice(0, 4).map(i => `<li><b>${KIND[i.kind] || "Note"}</b> ${esc(i.text)} <a href="${esc(i.source)}" rel="noopener nofollow" target="_blank">Source</a></li>`).join("")}</ul>
<p class="fine">Checked ${new Date(b.checked + "-01T00:00:00Z").toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" })}. <a data-cta="city" href="../curated_trips.html?city=${id}">All notes and things to do in ${esc(c.name)}</a></p>`;
  }).join("\n");
  const prepOthers = cities.filter(c => c.beforeYouGo && !prepIds.includes(c.id));

  // ── quests ───────────────────────────────────────────────────────────────
  const featured = ["jyotirlinga", "char-dham", "royal-rajasthan", "unesco-top10", "toy-trains", "himalayan-high", "tropical-coasts", "northeast-frontiers"];
  const questBlocks = featured.map(id => quests.find(q => q.id === id)).filter(Boolean).map(q =>
    `<h2 id="${q.id}"><a href="../quests/${q.id}.html">${esc(q.title)}</a> <small>${q.cityIds.length} places</small></h2>
<p>${esc(q.subtitle)}.</p>
<p class="chips">${q.cityIds.map(c => `<a href="../curated_trips.html?city=${c}">${esc(name(c))}</a>`).join("")}</p>
<p><a data-cta="quest" href="../quests/${q.id}.html">Open this quest and share it</a></p>`).join("\n");

  return [
    {
      slug: "plan-a-trip-day-by-day", share: "Planning a trip with the family? Pick your places and KYT lays it out day by day. Do have a look.", accent: "#2563EB", label: "Plan a trip", image: "plan",
      title: "Plan an India trip day by day | KYT",
      desc: "Pick your places, set your starting city and get a day-by-day plan you can edit, save as a PDF and share with family. Free, no sign-up.",
      h1: "That trip you keep talking about? Give it days.",
      hook: "Give that trip its days",
      card: "Pick places, get a day-by-day plan, share it with the family.",
      lede: "“We should do Hampi sometime.” Sometime becomes real the moment it has a Day 1. Pick the places, say where you are starting from, and watch the trip take shape.",
      body: `${shot("plan", "KYT trip planner with five destinations selected", "Destinations in order, with a link to check the route on Google Maps.")}
<h2>From a wish to a plan in four moves</h2>
${steps([
  ["Pick your places", `Choose from ${nCities} cities. Add them in the order you would like to travel.`],
  ["Say where you start", "Home city first, so the journey there and back is part of the plan."],
  ["Plan the days", "KYT lays out a suggested sequence of sights, travel and stays. Move things, drop things, add your own."],
  ["Take it out of your head", "Save it as a PDF for the family group, share it as a link, or start it as your live trip."]
])}
<h2>Built for the way families travel</h2>
<p>Every trip has that one question: <em>can Amma manage those steps?</em> Sights in the city guides are marked <strong>easy</strong>, <strong>walk</strong> or <strong>trek</strong>, so you can choose with everyone in mind. Each city also shows its seasons at a glance, so you know whether your month is pleasant, hot or wet.</p>
<div class="callout">A KYT day plan is a starting sequence, not a timetable. Check travel times on Google Maps, especially in the hills, and confirm bookings and opening hours at the source.</div>
<h2>Want a head start?</h2>
<p>Open a <a href="trip-ideas-across-india.html">ready-made trip idea</a> and reshape it, or take the next places from a <a href="travel-bucket-list-quests.html">travel quest</a>.</p>`,
      tool: { href: "../virtual_trip.html", label: "Start planning" },
      faq: [["Is the trip planner free?", "Yes. There is no sign-up and nothing to buy."],
        ["Can I change the plan it makes?", "Yes. The plan is a starting point. You can edit it, reorder days and add your own steps."]]
    },
    {
      slug: "trip-ideas-across-india", share: "Long weekend plan still pending? Here are some good trip ideas to get started.", accent: "#7c3aed", label: "Explore ideas", image: "ideas",
      title: "Trip ideas across India for your next break | KYT",
      desc: `Long weekend or a week off? Browse ${nTrips} trip ideas and ${nCities} city guides with things to do, seasons and travel videos.`,
      h1: "Long weekend coming. Where to?",
      hook: "Long weekend. Where to?",
      card: `${nTrips} trip ideas and ${nCities} city guides to get you dreaming.`,
      lede: "A holiday turns up on the calendar and the same conversation begins. Here is something better than “you decide”: routes to borrow and cities to fall for.",
      body: `${shot("ideas", "KYT Explore screen with curated trips and city guides", "Filter by mood: spiritual, cultural, adventure and more.")}
<h2>Start with a route</h2>
<p>These are AI-suggested ideas. Treat them as a friend's scribbled plan: borrow the shape, then check timings and bookings.</p>
${tripList}
<h2>Or start with a place</h2>
<p>There are ${nCities} city guides with more than ${nThings} things to see, taste and do: sunrise boat rides, fort walks, toy trains, the breakfast worth waking up for. Search by city, state or sight, watch a video, and add the ones that pull at you to a plan.</p>
<p><a data-cta="ideas" href="../curated_trips.html">Browse all cities and ideas</a></p>`,
      tool: { href: "../curated_trips.html", label: "Explore ideas" },
      faq: [["Which cities can I explore?", `${nCities} destinations across India, from temple towns and forts to hill stations, coasts and the north-east.`],
        ["Can I turn an idea into my own plan?", "Yes. Open a trip idea and choose to edit it, then change the stops, travel mode and stays."]]
    },
    {
      slug: "before-you-go-temples-monuments", share: "Going to Tirupati, Kashi or Kedarnath? Please check the booking and dress notes before you leave.", accent: "#b45309", label: "Before you go", image: "before-you-go",
      title: "Darshan and monument tips before you go | KYT",
      desc: "Booking, dress, ID and entry rules for Tirupati, Kashi, Kedarnath, the Taj Mahal, Puri and Ayodhya, each with its source link.",
      h1: "Know this before you reach the gate.",
      hook: "Know it before the gate",
      card: "Booking, dress and entry notes for India's best-loved places, with sources.",
      lede: "Nothing deflates a journey like hearing “you should have booked” at the counter. A few minutes of reading now keeps the day yours.",
      body: `${shot("before-you-go", "Before you go notes and seasons for Varanasi in KYT", "Each city sheet carries its notes, sources and seasons.")}
<p>These notes come from the sources linked beside them. Rules change, so open the source close to your travel date, and book only through official sites.</p>
<p class="chips">${prepIds.map(id => `<a href="#${id}">${esc(name(id))}</a>`).join("")}</p>
${prep}
${prepOthers.length ? `<h2>More places with notes</h2><p class="chips">${prepOthers.map(c => `<a href="../curated_trips.html?city=${c.id}">${esc(c.name)}</a>`).join("")}</p>` : ""}`,
      tool: { href: "../curated_trips.html", label: "Look up your city" },
      faq: [["Where does this information come from?", "Each note links to the page it was taken from and shows when it was checked. Confirm there before you travel."],
        ["Do all cities have these notes?", `Not yet. ${cities.filter(c => c.beforeYouGo).length} places have them so far.`]]
    },
    {
      slug: "offline-trip-companion", share: "Going out of station? Keep your itinerary and tickets handy, even when there is no network.", accent: "#0f766e", label: "Trip companion", image: "trip",
      title: "Offline trip itinerary with tickets and maps | KYT",
      desc: "Keep your itinerary, tickets and notes on your phone, open them without a signal, and jump to Google Maps in one tap.",
      h1: "No signal on the ghat road? Your trip is still with you.",
      hook: "No signal? Still sorted.",
      card: "Itinerary, tickets and notes on your phone, even without a network.",
      lede: "Travel is for looking out of the window, not for scrolling through six chats hunting for a PNR. Put the whole journey in one place and get your eyes back.",
      body: `${shot("trip", "A KYT trip with Save PDF, Share and Start this trip buttons", "Edit it, share it, save it as a PDF, or start it.")}
<h2>On the road, it answers “what next?”</h2>
${steps([
  ["The next step, up front", "Your live trip shows where you are headed and when. Tick things off as you go."],
  ["Tickets where you need them", "Attach tickets, boarding passes and hotel confirmations to the step they belong to (up to 4 files per step)."],
  ["One tap to Maps", "Open a stop in Google Maps without typing the name again."],
  ["The family in the loop", "Share the plan as a short link or a PDF. You are asked before anything is uploaded to make a link."]
])}
<h2>Set it up before you leave</h2>
<p>Open KYT once while online and add it to your home screen. Your plan, notes and attached tickets then open without a network. Google Maps and videos still need data, or maps you have downloaded in advance.</p>
<div class="callout">Your trips live on your phone, with no account behind them. Use <strong>Save / Open</strong> to keep a copy in a file, or to move everything to a new phone.</div>`,
      tool: { href: "../configure_trip.html", label: "Add your booked trip" },
      faq: [["Does KYT work without internet?", "Yes, after you have opened it once online. Maps directions and videos need data."],
        ["Where are my tickets stored?", "On your own device, inside the trip. Save the trip to a file to keep a backup."]]
    },
    {
      slug: "travel-memories", share: "Don’t let the trip photos just sit in the phone. Here is a nice way to keep the whole story.", accent: "#be123c", label: "Memories", image: "passport",
      title: "Keep your travel memories in one place | KYT",
      desc: "Add photos stop by stop, turn your journey into a memory book PDF and keep past trips to revisit or travel again.",
      h1: "The photos are somewhere. The story deserves better.",
      hook: "Keep the story, not just photos",
      card: "Photos stop by stop, a memory book to keep, past trips to revisit.",
      lede: "Three weeks after a trip, it is 800 photos and nobody remembers which temple that was. Catch the story while you are still in it.",
      body: `<h2>Collect as you go</h2>
${steps([
  ["Add a photo at the stop", "It stays with the place and the day, so the order of the journey is kept for you."],
  ["Make a memory book", "Open <strong>Album</strong> and turn the journey into a PDF you can print or send to the cousins."],
  ["End the trip, keep it", "Ended trips move to <strong>Past trips</strong> on your phone. Look back, or plan the same route again for friends."],
  ["Stamp the places", "End a trip and its cities and dates are ready to stamp in your <a href=\"india-travel-passport.html\">India travel passport</a>. You choose which ones."]
])}
<div class="callout">Photos stay on your device. Past trips keep smaller copies to save space, so hold on to your originals, and use <strong>Save / Open</strong> for a backup file.</div>`,
      tool: { href: "../index.html", label: "Open KYT" },
      faq: [["Are my photos uploaded anywhere?", "No. Photos stay on your device and in the files you choose to save or share."],
        ["What happens to a trip after it ends?", "It is kept in Past trips on your device, where you can view it, plan it again or delete it."]]
    },
    {
      slug: "india-travel-passport", share: "How much of India have you covered? Do check your count and tell me.", accent: "#4338ca", label: "Travel passport", image: "map",
      title: "India travel passport and visited places map | KYT",
      desc: `Stamp the cities you have visited, see your percentage of India explored, light up your map and share your passport card.`,
      h1: "How much of India have you seen?",
      hook: "How much of India have you seen?",
      card: "Stamp the places you have been. Watch your map light up.",
      lede: "Go on, count. The school trip to Agra, the cousin's wedding in Udaipur, that monsoon in Goa. You have probably travelled more than you think.",
      body: `${shot("passport", "KYT India Explorer Passport showing places visited and percentage explored", "Your stamps, your level and your next quest.")}
<h2>Tap, stamp, smile</h2>
${steps([
  ["Stamp the places you know", `Pick from ${nCities} destinations. It takes a couple of minutes and brings back a lot. After a KYT trip, its cities and dates are filled in for you to confirm.`],
  ["Climb the levels", "Your passport opens at Bronze, turns Silver at 8 places, and Gold at 25 places or 10 states and union territories."],
  ["See your map", "Every stamp lights a point on your explorer map, which you can download as a poster."],
  ["Show it off", "Share a passport card and challenge your friends to beat it."]
])}
${shot("map", "Explorer map of India with visited cities lit up", "Your India, one dot at a time.")}
<p>Then pick a <a href="travel-bucket-list-quests.html">quest</a> and let it choose your next journey.</p>`,
      tool: { href: "../visited.html", label: "Open my passport" },
      faq: [["Do I need an account?", "No. Your stamps are kept on your device."],
        ["Can I move my stamps to another phone?", "Yes. Use Save / Open to save a file and open it on the other phone."]]
    },
    {
      slug: "travel-bucket-list-quests", share: "12 Jyotirlingas, Char Dham, Rajasthan forts… how many have you covered? Do check your count.", accent: "#c2410c", label: "Quests", image: "plan",
      title: "India bucket list: 12 Jyotirlingas and more | KYT",
      desc: `${nQuests} India travel quests: the 12 Jyotirlingas, Char Dham, Rajasthan forts, toy trains and more. Track progress and plan next stops.`,
      h1: "A bucket list you can actually finish.",
      hook: "A bucket list you can finish",
      card: `${nQuests} quests: Jyotirlingas, forts, toy trains, coasts and more.`,
      lede: "“Someday I want to see them all.” Good. Here they are, counted, with your progress beside them.",
      body: `${shot("plan", "A KYT trip planned from the 12 Jyotirlingas quest", "A quest can plan up to five of your remaining places.")}
<p>Stamp the places you have been and each quest shows what is left. When you are ready, <strong>Plan this trip</strong> gathers up to five of the remaining places into a new plan.</p>
${questBlocks}
<p><a data-cta="quest" href="../quests/index.html">See all ${nQuests} quests</a></p>`,
      tool: { href: "../quests/index.html", label: "Pick my quest" },
      faq: [["What is a KYT quest?", "A themed set of destinations. Stamping places in your passport moves the quest forward."],
        ["Which places make up the 12 Jyotirlingas quest?", quests.find(q => q.id === "jyotirlinga").cityIds.map(name).join(", ") + "."]]
    }
  ];
}
