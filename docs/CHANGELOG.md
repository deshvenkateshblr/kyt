# KYT (Know Your Travel) — Changelog

What has been built, newest last. Open work lives in [TODO.md](TODO.md); design intent and architecture live in [kyt_product_specification_roadmap.md](kyt_product_specification_roadmap.md).

1. **Short Share URL Acronyms**
   - Created short 3-letter acronyms for all cities and 3-letter compact codes for taste profiles (intent, diet, pace) to generate clean, short shareable URLs.

2. **Dedicated Shared Trip View (`trip_detail.html`)**
   - Built a dedicated, mobile-friendly landing page for viewing shared/curated trips.
   - Includes trip header with title, description, and social share actions.
   - Destination grid with attraction summaries.
   - Filterable video gallery showcasing YouTube highlights of trip cities.
   - Seamless "Customize" / "Edit Plan" handoff into `virtual_trip.html`.

3. **Clickable City Cards in Shared Trip View (`trip_detail.html`)**
   - Made city cards interactive with hover states, cursor cues, and "Explore" badges.
   - Added rich city detail slide-over sheet (matching `virtual_trip.html`):
     - Interactive YouTube video carousel with next/previous controls.
     - Collapsible attractions list with travel style tags, pace, accessibility labels, notes, and direct Google Maps links.
     - Nearby destinations sorted by distance with one-click navigation.
     - Deep-linking (`?city=<cityId>`), history back-stack, and city share button.

4. **First-Time User Database Initialization (Defect #1 Fix)**
   - Fixed `Failed to save to database` bug when first-time users build a trip from the homepage.
   - Ensured `kyt_store` object store is properly created in IndexedDB `onupgradeneeded` in both `js/index.js` and `js/store.js` with self-repair fallback.

5. **Step Edit Button Implementation (Defect #2 Fix)**
   - Implemented and exported `openEdit(stepIndex)` in `js/step-form.js` so pencil icons on trip steps open the edit modal as expected.

6. **Hubli Distance Matrix Corrections (Defect #3 Fix)**
   - Fixed city key mismatches in `data/distance_matrix.js` (`bangalore` -> `bengaluru`, `mangalore` -> `udupi`, etc.).
   - Added city aliases mapping in `js/virtual-trips.js` and `trip_detail.html` to gracefully resolve alias lookups.

7. **Direct Google Maps Links for Newer Attractions (Defect #4 Fix)**
   - Added direct `mapsUrl` links for ~40 attractions across 13 newer cities in `data/cities.js`, removing reliance on fallback map queries.

8. **HTML Escaping & XSS Sanitization**
   - Sanitized unescaped insertions of step titles, locations, icons, and attachment data across `js/config.js`, `js/carousel.js`, and `js/step-form.js`.

9. **Branding & PWA Polish**
   - Fixed KYT logo cropping issues on header and home screen banner.
   - Removed redundant "KYT / Know Your Travel" repetition on `index.html`.
   - Paired *"Know your travel"* with *"Plan it your way"* and rewrote hero headline and lead copy in a compelling Ad-Guru voice.
   - Cleaned up hero section by removing conflicting demo mockup image (`.k-demo`) and creating a dedicated, prominent "Trip Menu" card section at the top.
   - Improved styling of the "Add to Home Screen" prompt.
   - Merged homepage redesign into `index.html` and `index.js`.

10. **Travel Legs & Realistic Journey Milestones in Virtual Trips (Option A)**
    - Auto-generated inter-city travel legs (`Travel to <Next City>`) with direct Google Maps driving-directions links.
    - Added trip departure on Day 1 and return milestone on the final day.
    - Added hotel check-in placeholder for each destination.
    - Added breakfast, lunch, and dinner placeholders tailored to the trip's dietary preference (`Vegetarian`, `Jain`, `Satvik`, or `Local`).
    - Added reorder arrows (earlier / later) to city chips so users can control the sequence of cities.
    - Preserved one-click step deletion in the builder so users can easily remove any unwanted placeholders.
    - Bumped service worker cache version to `kyt-v23` in `sw.js`.

11. **Phase 1: Navigation & Header Unification & Centralized JS Component**
    - Created reusable JavaScript header module [`js/header.js`](../js/header.js) driving the top header across all views via `KYT.header.render()`.
    - Fixed back navigation from Trip Detail back to My Virtual Trips (`← My Trips` back link/button).
    - Removed redundant extra "Home" pill from top right of `trip_detail.html` (logo already serves as brand home link).
    - Unified sticky white header across `virtual_trip.html` (Hub, Canvas, Builder) and `trip_detail.html` with clean divider, breadcrumbs, and Share action.
    - Eliminated duplicate back buttons in Builder mode.
    - Expanded `#virtual-trips-view` layout containers from cramped `max-w-md` to responsive `max-w-4xl mx-auto w-full`.
    - Added `./js/header.js` to PWA app shell and bumped service worker cache to `kyt-v25` in `sw.js`.

12. **Current Trip: View $\leftrightarrow$ Configure Navigation Loop & Toolbar**
    - Updated `configure_trip.html` with a clean sticky header featuring `← View Trip` back navigation and brand logo.
    - Updated `closeConfigView()` in [`js/config.js`](../js/config.js) so saving ("Save & Close") returns directly to [`view_trip.html`](../view_trip.html) instead of redirecting to home.
    - Enhanced `#main-toolbar` in [`view_trip.html`](../view_trip.html) to include AI Curated Trips (`curated_trips.html`) alongside Home, Virtual Trips, Memory Album, and Edit Itinerary.
    - Preserved mobile-first touch optimization on both screens.

13. **Unified App Floating Toolbar & Self-Contained Album Modal Dialog**
    - Added `KYT.header.renderMainToolbar(container, options)` in [`js/header.js`](../js/header.js) driving the exact same mobile-optimized floating pill toolbar across [`view_trip.html`](../view_trip.html), [`curated_trips.html`](../curated_trips.html), and [`visited.html`](../visited.html).
    - Standardized navigation icons across the toolbar: Home (`index.html`), Virtual Trips (`virtual_trip.html`), AI Curated (`curated_trips.html`), Album (opens modal), Digital Passport (`visited.html`), plus contextual Edit / Live Trip actions.
    - Built self-contained Album modal dialog (`KYT.header.openAlbum()` / `KYT.header.closeAlbum()`) with an explicit **X close button** at top-right, backdrop click-to-dismiss, and `Escape` key handler. Works uniformly whether invoked from View Trip, Curated Trips, or Digital Passport.
    - Kept strict mobile touch optimization (`max-w-md mx-auto`, touch targets $\ge 42\text{px}$).

14. **Complete App Navigation Header Unification (`virtual_trip.html` & `trip_detail.html`)**
    - Replaced disconnected headers on [`virtual_trip.html`](../virtual_trip.html) and [`trip_detail.html`](../trip_detail.html) with the same unified `#main-toolbar` driven by `KYT.header.renderMainToolbar`.
    - On [`virtual_trip.html`](../virtual_trip.html):
      - Renders the floating toolbar with **Trips** active in Hub mode.
      - Seamlessly displays a compact contextual subnav bar (`← My Trips` / `← Edit Cities` & `Share`) when entering Canvas or Builder mode.
    - On [`trip_detail.html`](../trip_detail.html):
      - Renders the floating toolbar at the top with full access to Home, Trips, Curated, Album, Passport, and Live Trip.
      - Added a clean breadcrumb back link (`← Back to Curated Trips` or `← Back to My Trips`) based on origin.
    - Bumped service worker cache to `kyt-v29` in [`sw.js`](../sw.js).

15. **Articulated Onboarding Options on Home (`index.html` & `js/index.js`)**
    - Redesigned the primary Trip Menu cards on [`index.html`](../index.html) with clear descriptive guidance for each user intent:
      - **Have an Upcoming Trip?** (`configure_trip.html`): "Head here if you have confirmed travel plans! Add your flights, hotels, tickets, boarding passes, and custom notes step-by-step."
      - **Start a Virtual Trip** (`virtual_trip.html`): "Pick destinations across India, choose your pace and dietary style, and get an automated day plan with inter-city travel legs."
      - **AI Curated Journeys** (`curated_trips.html`): "Browse handcrafted spiritual circuits, coastal getaways, and heritage trails with YouTube video guides ready to customize."
      - **My Digital Passport** (`visited.html`): "Been there, done that! Mark Indian cities you've explored, collect official stamps, and grow your personal travel scratchpad."
    - Enhanced returning user view with rich card styling and live countdown hero link for active itineraries.
    - Updated noscript fallback with matching structured cards.
    - Bumped service worker cache to `kyt-v30` in [`sw.js`](../sw.js).

16. **Hero Tagline Update (`index.html`)**
    - Updated hero tagline from *"Live every story."* to *"Happy journey!"* in [`index.html`](../index.html) for a warm, authentic Indian travel touch:
      - *Know your travel.*
      - *Plan it your way.*
      - *Happy journey!*

17. **Full Test Suite Verification & Resiliency Polish**
    - Executed the complete test suite covering all unit, catalog integrity, core itinerary engine, offline PWA, and browser e2e tests.
    - Resolved DOM ID collision between `#main-toolbar` and [`curated_trips.html`](../curated_trips.html) drawer button by prefixing toolbar nav items with `kyt-nav-*` in [`js/header.js`](../js/header.js).
    - Hardened offline cache fallback in [`sw.js`](../sw.js) with `{ ignoreSearch: true }` so requests with cache query params reliably serve the cached app shell assets.
    - **110 passed, 0 failed** (56 admin core tests + 54 browser e2e tests across all four test suites).
    - Bumped service worker cache to `kyt-v32` in [`sw.js`](../sw.js).

18. **Origin City Selection, Day 0 Fluid Arrival, Day 1 Morning Start & Non-Overlapping Time Spacing**
    - Added Starting Point (Origin City) selector to the Virtual Trip Canvas in [`virtual_trip.html`](../virtual_trip.html) with popular starting hubs and an "Already in destination" option.
    - Implemented dedicated **Day 0: Travel & Arrival** generated with exactly one fluid block ("Activities for today are fluid depending on time of arrival") with Google Maps directions from the origin city.
    - Ensured **Day 1 begins in the morning** with morning refreshment & breakfast followed by matched sightseeing beats.
    - Removed rigid time slots (e.g. `15:00`) from the builder UI in favor of natural sequential order, day phase badges (`Arrival`, `Morning`, `Midday`, `Afternoon`, `Evening`), and suggestive timing hints.
    - Resolved time overlapping in `useAsMyTrip()` by calculating strictly increasing, non-overlapping `targetTime`s with minimum buffer spacing and proper day offsets.
    - Bumped service worker cache to `kyt-v33` in [`sw.js`](../sw.js).

19. **Transit Days (Day 2+) Chronological Narrative Sequence & Post-Arrival Afternoon Beat Mapping**
    - Fixed Day 2+ ordering defect where catalog beats with early morning hours (e.g., `Bhimashankar Jyotirlinga` at 06:00 AM) preceded the morning inter-city travel leg (`Travel to Bhimashankar`).
    - Standardized transit day architecture across `generateSteps()` and `appendCitySteps()`:
      1. Morning Transit (`Travel to <City>` at 07:30 AM)
      2. Midday Hotel Check-in / Drop Luggage (12:00 PM)
      3. Midday Regional Lunch (13:00 PM)
      4. Afternoon & Evening Exploration Beats (scheduled post-arrival $\ge$ 14:30 PM with 1.5h pacing)
      5. Evening Dinner & Leisure (20:00 PM)
      6. Return Journey (21:00 PM on final day)
    - Added self-healing routine (`sanitizeOrRegenerateSteps`) on builder launch so existing plans stored in localStorage automatically repair their order.
    - Added a convenient "Reset Order" action to the builder header.
    - Bumped service worker cache to `kyt-v34` in [`sw.js`](../sw.js).

20. **Travel Duration & Daily Night Stay Allocation (Automatic Day Excursions & Night Travel)**
    - Added **Trip Duration** stepper (`[-] X Days [+]`) on the Canvas with pacing hints.
    - Added **Night Stays & Base Allocation** section on the Canvas allowing travelers to configure their night stay for each day:
      - 🏨 **Base Stay** (e.g. Pune hotel)
      - 🏨 **Transfer Stay** (e.g. Bhimashankar hotel)
      - 🚂 **Overnight Travel** (Night train / sleeper coach)
    - Automated smart defaults using `window.KYT_DISTANCE_MATRIX`: destinations $\le 130$ km from base (e.g. Bhimashankar from Pune = 119 km) intelligently suggest **Day Excursion** by default.
    - Automatic narrative generation:
      - **Day Excursion**: Morning Drive from base $\rightarrow$ Lunch $\rightarrow$ Afternoon Sights $\rightarrow$ Return Drive to base hotel $\rightarrow$ Dinner & Sleep at base (zero false hotel check-ins).
      - **Base Transfer**: Morning Transit $\rightarrow$ Hotel Check-in $\rightarrow$ Lunch $\rightarrow$ Sights $\rightarrow$ Dinner & Sleep in destination.
      - **Overnight Travel**: Evening departure milestone boarding night train or sleeper coach.
    - Bumped service worker cache to `kyt-v35` in [`sw.js`](../sw.js).

21. **Decoupled City Selection & Progressive Stay Modal**
    - **Clean Canvas**: Removed inline duration and night stay wrappers from the Canvas top card so users can freely search, browse, and add multiple destinations without viewport obstruction.
    - **Progressive Disclosure Modal (`#vt-stay-modal`)**: Tapping "Generate Day Plan" opens a dedicated modal asking for Trip Duration (- / + stepper with pacing hint) and daily night stays.
    - **Clean "Overnight Travel" Terminology**: Removed all mentions of "Night Train" or "sleeper" coach; labeled simply and cleanly as `Overnight Travel` across select dropdowns, badges, and itinerary steps.
    - **Seamless Next-Morning Arrival**: When previous night is `Overnight Travel`, the next morning generates a clean `Morning Arrival in <City>` milestone rather than a redundant highway drive.
    - **Accessible in Builder**: Added `Stays & Days` quick-action button in the Builder header to easily adjust duration and night stays at any time.

22. **Evening Base Transfers & Unified 4-Phase Daily Itinerary Pipeline**
    - **Fixed Modal Badge Discrepancy**: Corrected `#vt-stay-modal` badge evaluation so choosing a different city for the night stay accurately displays `🏨 Evening Transfer (Explore <DayCity> → Sleep in <StayCity>)` instead of defaulting to `Base Stay in <DayCity>`.
    - **Unified 4-Phase Itinerary Pipeline**:
      - **Phase 1 (Morning)**: Accurately checks where the traveler woke up (`prevStayCityId`). Supports Morning Arrival from `overnight_travel`, Morning Excursion drive, Morning Base Move drive + check-in, or relaxed morning breakfast if already in the city.
      - **Phase 2 (Midday & Sightseeing)**: Paces morning and afternoon sightseeing with dietary lunch. Automatically schedules sightseeing to wrap up by 17:30 when an evening transfer or excursion return is planned.
      - **Phase 3 (Evening & Night Stay)**: Strictly driven by `tonightStay`. Supports **Evening Transfer** (`Travel to <StayCity>` at 18:00 $\rightarrow$ `Hotel Check-in, Dinner & Overnight Stay in <StayCity>` at 20:30), **Excursion Return**, **Overnight Travel**, or **Base Stay**.
      - **Phase 4 (Final Day Return)**: Accurately sets return origin based on the final evening's actual location.
    - **Seamless Next-Day Continuity**: When Day 1 ends with an evening transfer to Nashik, Day 2 correctly wakes up in Nashik with zero redundant morning transit.
23. **UI Unification Step 4 & Component Modernization (`KYT.ui`)**
    - **`visited.html`**: Configured passport card rendering loop via `KYT.ui.renderCityCard(city, { variant: 'passport' })`, preserving all action buttons (`unmarkVisited`, `markVisited`, `updateDate`) and circular stamp graphics.
    - **`js/config.js`**: Unified `renderConfigSteps()` to use `KYT.ui.renderStepCard(step, { variant: 'config', ... })` for each row, loading `js/ui-components.js` before `js/config.js` in both `configure_trip.html` and `view_trip.html`.
    - **`curated_trips.html`**: Converted preview timeline cards to `KYT.ui.renderStepCard(s, { variant: 'curated-preview' })` and updated "Open in Virtual Trips to Edit" action to use `KYT.ui.convertCuratedTripToVirtual(trip)`.
    - **Harness & Resiliency**: Updated `tests/e2e/helpers.js` to auto-detect installed Chromium browsers (Edge/Chrome) when `KYT_CHROMIUM` is unset; updated curated trips count regex in `04-passport-curated-pwa.test.js` to match full catalog size.
    - **110 passed, 0 failed** across all unit and functional E2E test suites.
    - Bumped service worker cache to `kyt-v40` in [`sw.js`](../sw.js).

24. **Trip-Level Metadata URL Preservation & Hero Banner Badges**
    - **`js/virtual-trips.js`**: Encoded `origin` (`'0'` if destination-starts / `already_there`, else resolved city code) and `days` (`trip.duration || trip.cities.length || 1`) in `shareCurrentTrip()`. In `init()`, read `origin` and `days` during shared trip imports, resolved origin via `KYT.ui.resolveCity`, assigned duration, and cleaned URL params.
    - **`trip_detail.html`**: Added `#trip-meta-pills` container in the hero banner. Loaded `originParam` and `daysParam`, preserved them in `window.history.replaceState` when loading by ID or curated trip, and dynamically rendered clean badges for Starting Point (`📍 Starts in destination` or `📍 From <City>`), Duration (`🗓️ X Days`), and Taste Profile (Intent, Diet, Pace).

25. **"Refine with AI" Feature in `trip_detail.html` & PWA Integration**
    - **Mobile Bottom-Sheet (`#ai-refine-modal`)**: Anchored to bottom on mobile (`items-end sm:items-center`) with slide-up sheet (`rounded-t-3xl sm:rounded-3xl max-h-[90vh]`) preventing virtual keyboard clipping.
    - **Two-Step Wizard**:
      - **Step 1 (`#ai-step-1`)**: Thumb-friendly twist chips (`Exact Google Maps links & timings`, `Strictly Vegetarian / Satvik dining`, `Relaxed pace, fewer stops`, `Family & senior-friendly`, `Hidden local gems`), optional custom input `#ai-custom-twist`, primary button `#btn-copy-open-gemini` (copies prompt & opens Gemini), native OS share `#btn-share-prompt-native`, and collapsible raw prompt `<details>`.
      - **Step 2 (`#ai-step-2`)**: Back button, giant 1-tap clipboard button `#btn-paste-clipboard` with auto-pulse on tab return (`visibilitychange`), instant auto-apply on paste (`paste` listener triggers after 100ms when `{` and `}` are detected), and explicit `#btn-apply-ai-plan`.
    - **Validation & Rendering**: Parses with `KYTAdmin.extractJson`, `KYTAdmin.toTripList`, and `KYTAdmin.validateTrip`, converting to virtual trip via `KYT.ui.convertCuratedTripToVirtual`. Automatically saves to `localStorage` (`kyt_virtual_trips`), triggers haptic vibration (`navigator.vibrate(40)`), renders `#refined-itinerary-section` with day-by-day preview timeline, and smoothly scrolls into view.
    - **PWA Caching**: Added `./admin/core.js` to `APP_SHELL` in [`sw.js`](../sw.js) and bumped cache to `kyt-v41`. All 110 tests pass.

26. **"Refine with AI" Visibility Fix & Action Disambiguation in `trip_detail.html`**
    - **Visibility & Contrast Fix**: Resolved root cause of the faint button by replacing Tailwind v4 `bg-linear-to-*` syntax with valid Tailwind v3 `bg-gradient-to-*` syntax. Applied vibrant, high-contrast gradient (`bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700`) with sparkles badge and elevation shadow to `#btn-open-ai-refine`, modal header, and primary modal CTAs.
    - **CTA Disambiguation**: Resolved confusion between multiple "Customize" buttons:
      - **Hero Banner**: Primary actions clearly differentiated as `[✨ Refine with AI]`, `[✏️ Edit in Builder]`, and `[📤 Share]`.
      - **Itinerary Card Header**: Removed duplicate blue "Customize in Builder" button. Replaced with an accurate context badge (`✨ AI-Refined Plan` vs `⭐ Curated Blueprint` vs `📅 Day-by-Day Plan`), an inline `[✨ Refine with AI / Refine Again]` trigger, and a clean text link `[Open Builder →]`.
    - **Full Test Verification**: Verified all 110 tests pass (56 unit tests + 54 browser E2E tests).

27. **Four Key Bug Fixes in `trip_detail.html` & `js/virtual-trips.js`**
    - **Bug 1 (`s.dayId` vs `s.day` mismatch in `trip_detail.html`)**: Corrected step day bucketing across `getTripForPrompt()` and `renderRefinedItinerary()` to use `s.dayId != null ? s.dayId : (s.day != null ? s.day : 1)`. Displayed `Day 0: Travel & Arrival` when `Number(d) === 0` and standardized the day subtitle to `dayBuckets[d][0]?.cityName || 'Itinerary Schedule'`.
    - **Bug 2 (`city.beats` & `att.title` in `getTripForPrompt()`)**: Updated the fallback synthesis loop in `getTripForPrompt()` (`trip_detail.html`) to correctly read `city.beats` and `att.title` matching `data/cities.js`.
    - **Bug 3 (`DOM.btnBuild` Regression in `js/virtual-trips.js`)**: Fixed `DOM.btnBuild` ("Generate Day Plan") click listener to open the progressive stays & duration modal (`openStayModal()`) instead of prematurely executing `generateSteps(trip)` and bypassing stay customization. Updated e2e test helper to confirm the stay modal during tests.
    - **Bug 4 (Trip ID Linking & Cross-Device Sharing for AI-Refined Trips)**: Changed `tripId` to mutable `let tripId` in `trip_detail.html`; when an AI-refined plan is applied in `applyAiResponseText`, `tripId = vTrip.id` is linked and URL state is updated (`window.history.replaceState`). Updated `#btn-edit-plan` to open the active AI trip (`virtual_trip.html?id=${activeId}`) instead of redirecting to raw params. Added URL-safe compression/decompression helpers (`KYT.ui.encodeAiTrip` & `KYT.ui.decodeAiTrip`) to share AI itineraries across devices via `?ai=`, and protected AI trips from unwanted regeneration in `sanitizeOrRegenerateSteps`.
    - Bumped service worker cache to `kyt-v42` in [`sw.js`](../sw.js). **All 110 tests pass (56 unit tests + 54 browser E2E tests).**

28. **Decoupled "Refine with AI" into Standalone `js/ai-refine.js` & 3-Step Review Wizard**
    - **Reverted `admin/core.js` & Service Worker**: Removed all trip-refinement logic from `admin/core.js` so it remains exclusively for the admin catalog editor. Replaced `'./admin/core.js'` with `'./js/ai-refine.js'` in `APP_SHELL` in [`sw.js`](../sw.js) and bumped cache to `kyt-v43`.
    - **Standalone Module [`js/ai-refine.js`](../js/ai-refine.js) (`window.KYT.aiRefine`)**:
      - **`buildEnrichPrompt(tripContext, twistText)`**: Generates structured, human-readable Google Gemini prompts with locked destinations, taste/pace filtering, logical fluid sequence phases (`Morning`, `Midday`, `Afternoon`, `Evening`), temple opening/afternoon closure windows (12:30 PM–4:00 PM), and exact Google Maps links (`mapsUrl`).
      - **`parseAndDiff(rawText, originalTripContext)`**: Tolerantly extracts JSON (supporting code fences, Unicode curly quotes, trailing commas, and comment stripping without breaking `https://` URLs). Auto-generates Google Maps search links for any steps lacking URLs and calculates a detailed diff summary (`totalSteps`, `mapsCount`, `verifyCount`, `addedOrEnriched`, and `removedSteps`).
      - **3-Step Modal UI Controller (`init(options)`)**:
        - **View 1 (`#ai-step-1`)**: Twist chips + custom requests + visible prompt preview + emerald feedback on copy (`✓ Copied to Clipboard!` for 2.5s) + `Next: Paste AI Response →` button and `Open Gemini ↗` link.
        - **View 2 (`#ai-step-2`)**: Clear guidance, paste textarea `#ai-response-textarea`, clipboard helper `#btn-paste-clipboard`, and primary CTA `#btn-preview-ai-changes` ("Preview What AI Did →").
        - **View 3 (`#ai-step-3`)**: Summary banner with badges (`📍 X Map Links`, `⚠️ Y Timing Alerts`, `🗓️ Z Steps`), day-by-day sequenced plan with timing alerts, collapsible list of filtered-out attractions, and sticky footer with `#btn-reject-ai` ("✗ Reject & Discard") and `#btn-accept-ai` ("✓ Accept & Update Trip").
    - **Verification**: **All 110 tests pass (56 unit tests + 54 browser E2E tests).**

29. **URL Shortening & WhatsApp "URL too long" Share Fix**
    - **Root Cause**: When an AI-refined itinerary was accepted in [`trip_detail.html`](../trip_detail.html), `onAccept` serialized the full trip object into a base64 query parameter `?ai=...`, injecting over 7,100 characters into the URL. Sharing this link via WhatsApp triggered an immediate error ("URL too long") due to messaging URL length limits.
    - **Clean Share URL Construction**:
      - Updated `#btn-share-trip` click listener in [`trip_detail.html`](../trip_detail.html) to always strip `&ai=` and construct a lightweight URL with standard compact parameters (`trip`, `cities`, `taste`, `origin`, `days`, `id`, `curated`). The shared link is reduced from >7,100 chars to <150 chars.
      - Updated `onAccept` callback in [`trip_detail.html`](../trip_detail.html) to link `vTrip.id` and purge `ai` from `window.history.replaceState`.
      - Added automatic address bar sanitization on page load when an incoming link contains legacy `?ai=`: imports the AI itinerary into `localStorage` (if not already present) and immediately removes `?ai=` from the address bar via `window.history.replaceState`.
      - Added length safeguard in `KYT.ui.encodeAiTrip` ([`js/ui-components.js`](../js/ui-components.js)) to reject JSON payloads >800 characters, preventing oversized query strings across the app.
      - Updated `shareCurrentTrip()` in [`js/virtual-trips.js`](../js/virtual-trips.js) to preserve `trip.id`.
    - **Test Coverage**: Added automated E2E test in [`tests/e2e/04-passport-curated-pwa.test.js`](../tests/e2e/04-passport-curated-pwa.test.js) validating that sharing produces a clean URL (<300 chars, no `&ai=`), and that incoming URLs with `&ai=` are sanitized in the browser address bar immediately.

30. **Client-Side Compressed Itinerary Sharing & Privacy Consent for GitHub Pages**
    - **GitHub Pages Native Architecture**: As `vividnova.com` is hosted statically on GitHub Pages with zero server-side code, trip sharing uses a 100% serverless, zero-account client-side architecture.
    - **Compact Plan Compression**: Built `compressPlan` and `decompressPlan` in [`js/ui-components.js`](../js/ui-components.js) using the browser's native `CompressionStream('deflate-raw')` / `DecompressionStream('deflate-raw')`. It packages all sequenced days, steps, hours, minutes, titles, locations, and icons into a compact ~890-char string (`&plan=...`). The entire URL is ~1,030 characters, well within WhatsApp's 2,048 limit.
    - **Privacy Consent Modal**: Implemented `#share-consent-modal` in [`trip_detail.html`](../trip_detail.html) with explicit checkbox required before sharing:
      `[ ] I understand that anyone with this URL can access your trip data.`
      The share button is disabled until checked.
    - **Automatic Plan Decompression on Recipient Device**: When a companion opens the link, [`trip_detail.html`](../trip_detail.html) decompresses the plan, restores all 18 customized steps and timings, auto-generates Google Maps links dynamically, saves the trip into `localStorage`, and cleans `plan` from the address bar via `history.replaceState`.
    - **Full Test Verification**: **All 56 tests pass (0 failures).**

31. **Cloudflare Worker URL Shortener Integration (Ultra-Short 55-char links)**
    - **Worker & KV Namespace Setup**:
      - Created [`cloudflare-worker/worker.js`](../cloudflare-worker/worker.js) handling `POST /api/trip` (stores itinerary JSON in `TRIP_KV` with 60-day auto-expiry, returns 6-character random alphanumeric code `id`) and `GET /api/trip/:id` (retrieves stored trip with full CORS support).
      - User deployed the worker to `https://kyt-share.deshvenkatesh.workers.dev` bound to KV namespace `TRIP_KV`.
    - **Front-End Integration & Robust Protocol Handling**:
      - Configured `window.KYT_SHORTENER_URL = 'https://kyt-share.deshvenkatesh.workers.dev'` in [`trip_detail.html`](../trip_detail.html).
      - Added `getShortenerEndpoint()` helper ensuring protocol normalization (`https://` automatically prepended if omitted) for both link generation (`POST /api/trip`) and retrieval (`GET /api/trip/:id`).
      - Verified live end-to-end worker connectivity: health check, trip creation, and trip retrieval tests all returned HTTP 200 with stored itinerary intact.
      - Preserved seamless fallback to browser-deflated compact link (`&plan=...`) if worker is unreachable.
    - **Test Suite**:
      - Added automated E2E test in [`tests/e2e/04-passport-curated-pwa.test.js`](../tests/e2e/04-passport-curated-pwa.test.js) validating `?c=` shortcode generation upon privacy consent and cross-device restoration into a fresh browser session.
      - Bumped service worker cache to `kyt-v46` in [`sw.js`](../sw.js).
      - **All 57 automated tests pass (57 pass, 0 fail).**

32. **India Explorer Passport, v47–v53 (summarised from the project handoff)**
    - `visited.html` and `js/passport-extras.js`: filters sheet, by-state grouping, Bronze / Silver / Gold levels (Silver at 8 cities, Gold at 25 cities or 10 states), strength meters (States, Regions, Experiences, Landscapes) shown as chips, and a canvas-drawn share card. City cards open the shared city detail sheet.
    - `data/cities.js`: every city carries `setting` (coast, hills, plains), `vibes` (1–3 of spiritual, heritage, nature, adventure, foodie) and `effort` (easy, trek). A test fails if any city lacks them.
    - Large page scripts moved out of the HTML files into `js/page-*.js`; a test requires each to be in the `sw.js` precache list. A test also checks that every inline script in the HTML parses (a format-on-save tool once broke string literals).
    - Service worker cache is `kyt-v53`. The e2e suite is 78 tests (`tests/e2e/01` to `05`).

33. **Usability pass: first-trip frictions fixed (service worker cache `kyt-v54`)**
    - **Start this trip.** The plan page (`trip_detail.html`) now has one clear primary "Start this trip" button; "Edit in Builder" and "Refine with AI" are secondary. The builder shows one "Trip Details & AI" link instead of three and one full-width Start button.
    - **Start date is always asked.** A dialog (`KYT.ui.startTripLive` in `js/ui-components.js`) asks for the date, with nothing pre-filled, past dates refused and a "Today" shortcut. Starting also clears the previous trip's notes and cover photo.
    - **No assumed origin.** New trips no longer default to Bengaluru. The builder asks where you start (or "Already in destination"), will not generate without it, and remembers the answer for the next trip.
    - **Small fixes.** Home copy no longer promises sync or says curated trips are "coming soon". Own plans show "N cities · D days" instead of curated-journey text. The builder counts planned days without Day 0. The Ctrl+V hint is hidden on phones. Create with a blank name now focuses the field. The night-stay "Base Move" label reads "Move hotel: sleep in X".
    - E2E suite is 85 tests, all passing.

34. **Storage safety: one backup, backup before End Trip, persistence, visible save failures (`js/backup.js`, service worker cache `kyt-v68`)**
    - **One backup file** (`kytBackup: 1`) holds the passport, all virtual trips and the current trip with its photos and tickets. "Back up or restore your data" on the home page, and "Back up or restore everything" in the trip editor, open one sheet to download or restore it. Restore validates the file, shows what it will replace, and changes nothing if the file is wrong or damaged. Single-trip files are pointed to Import Trip.
    - **End Trip** now asks first: download a backup and end, end without one, or keep the trip.
    - **Persistent storage** is requested after the first save (`navigator.storage.persist()`), and the sheet says whether the browser has granted it.
    - **Failed saves are visible.** Writes to `localStorage` (virtual trips, passport) go through `KYT.backup.safeSet`, which shows a "no room left" message with a Back up now shortcut instead of failing silently. The trip save message now says what to do.
    - Roadmap §3.4 still describes the target: one `KYT.storage` repository, media as Blobs, and the native app archive. The single-trip export (Export Trip) still leaves out photos and tickets; the new backup includes them.
    - E2E suite: 94 tests (`tests/e2e/06-storage.test.js` is new). The passport strength-panel test got a short wait, because it raced the async toggle event.

35. **Feedback link on every page (`js/footer.js`, service worker cache `kyt-v69`)**
    - One script adds a "Send feedback" mail link (to `info@vividnova.com`, with a subject and the page name) at the foot of every page. To change the address, edit `FEEDBACK_EMAIL` in that file. A new page gets the link by including the script.
    - Footer text is "Questions, comments and feedback, write to info@vividnova.com". The backup sheet now has a "This device check" (does browser storage work, installed app or browser tab, cities stamped here), added while chasing a report of passport stamps not surviving between sessions on a phone. E2E suite: 98 tests.

36. **Passport floating counter; iPhone Home Screen storage warning (service worker cache `kyt-v71`)**
    - `visited.html`: a floating "N visited ↑" pill appears bottom left once you scroll past the header. It updates as you mark cities and takes you back to the top when tapped.
    - An iPhone Home Screen app keeps its own storage, separate from Safari, so it starts empty. The home page install steps now say to back up first. The installed app shows a one-time "Starting fresh?" notice with a Restore shortcut when it opens with no data.

37. **App version in every footer, and "Refresh app" (service worker cache `kyt-v72`)**
    - `js/footer.js` prints "KYT version N" under the feedback line on every page, and warns when the phone's offline copy belongs to a different build. "Refresh app" removes the service worker and offline caches and reloads. To release: bump `APP_VERSION` in `js/footer.js` and `CACHE_NAME` in `sw.js` together; a test fails if they differ.

38. **Destination Catalog Expansion to 159 Cities & Lowercase URL Consistency (service worker cache `kyt-v74`)**
    - **Expanded Destinations**: Increased database from 145 to 159 cities in `data/cities.js` with complete geographic coordinates, setting (`coast`, `hills`, `plains`), travel vibes, effort levels, attraction beats, and direct Google Maps links.
    - **URL Consistency**: Standardized all internal and canonical external URLs to lowercase `vividnova.com/kyt`.

39. **Explorer Quests in India Explorer Passport (`visited.html`, `data/quests.js`, `js/passport-extras.js`)**
    - **Quests Catalog**: Added 28 curated cultural and geographical quests across 4 pillars (Spiritual, Heritage, Nature, Regional) covering 138 of 159 destinations (86.8%).
    - **Quests Selection Sheet**: Integrated `[Quests]` trigger button in `visited.html` opening a category-pill filtered modal dialog with real-time completion tracking and trophy badges (🏆).
    - **Active Quest Explainer Bar**: Filtered destination grid with a dedicated banner showing quest icon, title, full description, completion status, and a one-click `✕` exit button.
    - **Canvas Share Card Integration**: Dynamically ranks and renders "TOP QUESTS" with custom progress bars on the 1200x630 share card, with a persistent `Include Explorer Quests` user toggle.

40. **Interactive India Explorer Vector Map & Downloadable Poster (`visited.html`, `data/india-map.js`, `js/passport-extras.js`, service worker cache `kyt-v77`)**
    - **Survey of India Compliant Vector Map**: Fully client-side, offline projection of India's mainland, coastlines, and island territories in `data/india-map.js`.
    - **Interactive Explorer Map Modal**: Added "Your Explorer Map" launcher button to the Passport hero. Displays all 159 coordinates with custom glow effects, pulsing markers, and a toggle between "Visited Only" and "All Destinations".
    - **Pin Callouts**: Clicking any destination pin displays a rich slide-in details card showing the city name, state, brief overview, stamped date, and direct navigation to explore the destination.
    - **High-Res Poster Download**: One-click "Download Map Poster" generating an authentic dark-mode explorer poster with coordinate grids and explorer stats.
    - **Responsive Viewport Containment**: Modal height bounded (`h-[92vh] max-h-[880px]`) with aspect-ratio preservation (`900/1100`) preventing double scrollbars and overflow on desktop and mobile.

41. **Trip Detail & Builder Unification, 2-Hop Friction Removal & Compact Header (service worker cache `kyt-v79`)**
    - **Compact View Trip Header (`trip_detail.html`)**: Condensed bloated 5-tier header (~360px) into a sleek 2-row layout (~95px high, >60% vertical space savings). Row 1 hosts back navigation and primary "Start this trip" button; Row 2 hosts trip title, inline duration badge, metadata pills (`📍 From Bengaluru`, `🗓️ 5 Days`, `Spiritual`, `Satvik`), and secondary actions (`Refine with AI`, `Edit Trip`, `Share`). Itinerary days and destination cards are now immediately visible above the fold.
    - **Unified Header on Edit Trip (`virtual_trip.html`)**: Replaced fragmented subnav with the exact same hero header as View Trip (same blue styling, inline editable title, metadata pills). All key actions (`Trip Details & AI`, `Stays & Days`, `Share`) remain persistently accessible.
    - **Mode Switcher Tabs (`Edit Cities` vs `Day Plan`)**: Integrated clean tabs in the edit header (`[ 📍 Edit Cities ]` $\leftrightarrow$ `[ 🗓️ Day Plan (X) ]`). Toggling between destinations and the day-by-day plan keeps the header firmly anchored, eliminating the feeling of being thrown into a different screen.
    - **Elimination of Confusing Separate Edits & 2-Hop Loop**: Removed redundant "Edit Cities" button from `trip_detail.html`, unifying into one clear "Edit Trip" button with smart routing (builder for planned trips, canvas for unbuilt drafts). In the My Trips hub, clicking an unbuilt trip directly opens its canvas with zero extra hops.
    - **Helpful Empty State**: Trips with 0 destinations show an inviting card with an actionable `[+ Add Destinations]` button instead of dead text.

42. **Generated plans no longer contradict themselves; every generated plan carries an explainer (TODO P0.2, service worker cache `kyt-v80`)**
    - **Day scheduling rewritten** (`layoutDayBeats` in `js/virtual-trips.js`). A day's attractions are laid on a timeline instead of being clamped to a latest hour, which had stacked several steps at 17:00 or 18:30.
      - (a) The last day of a trip that returns home ends with a plain "Dinner in X" and then the return journey, never "Overnight Stay" followed by "Return Journey". The return is always the last step, at least an hour after the last one.
      - (b) No two steps of a day start at the same time (a final safety pass guarantees it).
      - (c) A beat whose title names a time of day keeps it: sunrise and dawn in the early morning, "morning" before 11:00, sunset around 16:30 to 19:00, dusk and aarti in the evening, light and sound shows after 18:30, dinner in the evening, lunch at midday. A beat that cannot fit its time on a day (a sunrise on a day spent driving to Leh) is left out of that day rather than shown at the wrong hour; on a free day it appears at its time.
      - (d) A day that already has a lunch among its attractions (Kerala sadya lunch at Munnar) no longer gets a second, generic lunch. Days without one still do.
      - On crowded days the spacing between attractions tightens from 90 to as little as 60 minutes before anything is dropped.
    - **Explainer on every generated plan** (`KYT.ui.renderGeneratedPlanNotice`, `js/ui-components.js`): the amber notice style from `curated_trips.html`, reworded as "A suggested sequence, not a schedule. Times are indicative and every step can be moved or removed. Before you set out, check road, weather and opening conditions in Google Maps." Shown once at the top of the builder and on the plan page (`trip_detail.html`), not on hand-curated trips, which keep their own wording.
    - **Also fixed:** tapping "Generate Day Plan" with no starting point chosen highlighted the origin selector inside the collapsed Preferences panel, so nothing visible happened. The panel now opens. (This made an existing test fail on the untouched code.)
    - **Tests:** `tests/e2e/07-generated-plans.test.js` (7 tests): the five problem scenarios plus one with no origin, the specific fixes, 400 random trips across all cities, origins, night stays and tastes, and the notice. Run against the old builder, 530 of 600 random trips broke at least one rule; against the new one, none. E2E suite: 107 tests, all passing.
    - **Not changed:** transfer times are still fixed (TODO P1.0), and extra days in one city still repeat its attractions (new TODO P2.8).

43. **Trip setup: no alerts on a new trip, an honest Start & Style card with a Done button (service worker cache `kyt-v81`)**
    - **No alerts on an empty trip.** Stays & Days and the Day Plan tab were live on a brand-new trip and answered with a browser alert ("Please add at least one city first"). They now wait, greyed with "Add a destination first", until the first destination is added. Share and Trip Details & AI are hidden until then, and come back as soon as there is a destination (and go again if the last one is removed).
    - **Start & Style is its own card**, no longer inside "Your Route" (formerly "Destinations Route"), where a setting about the whole trip read as part of the route. Its closed summary says what is missing or chosen: "Choose where you start" in red, then "From Delhi · Mixed · Standard" (the diet is added when it is not "Any food"). The old label read "Preferences (From Origin)" until a start was chosen.
    - **Done button, and it stays put.** The card opens by itself only while the starting point is missing, and collapses by itself once a start is chosen and a destination added. Done puts it away; once the traveller has opened or closed it, re-renders (every style chip tap used to reset it) no longer change it. A trip that starts with a remembered start opens with the card already put away.
    - **Header follows the cities.** The duration pill kept showing "1 Day" after cities were added; it and the start pill now update as the trip is set up.
    - **Tests:** `tests/e2e/08-trip-setup.test.js` (5 tests).

44. **A new virtual trip starts as one compact card (service worker cache `kyt-v82`)**
    - **One card instead of an empty "Your Route" and a separate Start & Style card.** "From" (the starting point, a required field, so it is always visible, outlined amber and explained with "Needed to plan your journey there" until chosen), "Destinations" (a one-line prompt, "Add your first destination from the list below", until there is one, then the route in order with the Generate Day Plan button) and "Style" (one line, "Mixed · Any food · Standard", with Change opening the chips and Done closing them). The start no longer hides inside a collapsed panel, which is why the "Choose where you start" prompt used to point at nothing visible.
    - **Controls that do not apply yet are not shown, instead of shown greyed with no reason.** Stays & Days, the Edit Cities / Day Plan switch, Share and Trip Details & AI appear with the first destination and go again if the last is removed. This replaces the disabled state added in 43.
    - **Header no longer repeats the card.** While cities are picked it carries only the trip length ("2 Days"), and nothing for an empty trip (it used to say "1 Day"); the full start and style summary shows on the Day Plan.
    - **Tests:** `tests/e2e/08-trip-setup.test.js` rewritten for the new card (5 tests).

45. **Trip setup in the order you think about it, and an editable Day Plan (TODO P1.8, service worker cache `kyt-v83`)**
    - **Cities first.** A new trip opens on just the city picker. "Continue" collapses the choice into a route card (From, Days, Style) with the cities as chips you can add to, edit or remove; one "Generate Day Plan" button follows.
    - **Slim header.** One title row with a ⋯ menu (share, trip details, reset plan) and a Setup / Day Plan switch; the Stays & Days row became the Days line of the card.
    - **Editable Day Plan.** Move a stop earlier or later, edit its title, time, place and notes, add a stop (typed, or one of the city's remaining attractions) or delete one. The sticky Start bar is a slim one-line bar.
    - **Edits survive a rebuild.** Changing days, start or cities regenerates the plan but keeps edited and added stops (`regeneratePlan`); "Reset plan" is the only thing that drops them.
    - **Known limits:** a deleted suggested stop can come back after a rebuild; an edit is kept only while a suggested stop with the same day and original title still exists; transfer times are still fixed (P1.0).
    - **Tests:** `tests/e2e/09-plan-editing.test.js` (5 tests); 03, 07 and 08 updated for the new flow; `KYT_PW_TIMEOUT` shortens Playwright waits.

46. **Setup trimmed to what a first-time user needs; Generate goes straight to the editable plan (service worker cache `kyt-v84`)**
    - **Nearby cities first.** After you add a city, the picker lists the 8 closest to the latest one under "Near X" (from the distance matrix), then "All destinations". Searching still searches everything.
    - **Continue is part of the Destinations card**, under the chips, not a bar floating over the list.
    - **No Setup / Day Plan switch, no ⋯ menu.** The header is back, the trip name and Share. "Edit cities & setup" and "Reset plan" live on the plan screen, next to a one-line summary ("From Delhi · 2 days · Mixed · Any food · Standard").
    - **Style is fully shown** with what each choice means (Interests, Food, Pace), instead of a closed "Mixed · Any food · Standard" line.
    - **No dialog on Generate.** The stays dialog is now optional (Days → Edit); Generate builds the plan, sleeping places default sensibly, and opens the plan where stops can be moved, edited, added and deleted. "Start this trip" and "View Trip" lead on to the plan page.
    - **No repeats on the plan page:** the trip name and the length of the trip each appear once.
    - **Tests:** 03, 07, 08 and 09 updated; 08 gains Continue placement and nearby-first tests (119 in all).


47. **Quieter plan page, a plain Continue, and no day of only meals (service worker cache `kyt-v85`)**
    - **Continue** is a compact button at the right of the Destinations card, not a full-width bar.
    - **One "Day-by-Day" heading** on the plan page (the extra "Day-by-Day Plan" badge shows only for AI-refined and curated plans), and the "suggested sequence, not a schedule" notice is a small grey line instead of an amber box.
    - **Thin cities are topped up.** If a city has fewer than three stops for the chosen interest (Mumbai for Spiritual and Vegetarian had one), the day adds its other sights, still within the food choice. Culinary trips stay food-led.
    - **Tests:** one new test in `07-generated-plans.test.js` (120 in all).

48. **Mumbai's temples, a compact Generate button, and a clear "start missing" signal (service worker cache `kyt-v86`)**
    - **Mumbai data:** six temples added to `data/cities.js` (Siddhivinayak at Prabhadevi, Mumbadevi at Bhuleshwar, Babulnath at Girgaon, Walkeshwar on Malabar Hill, ISKCON Juhu, Radha Gopinath at Chowpatty). Mahalakshmi was already part of the Haji Ali beat. Mumbai now has 11 stops, 7 of them spiritual. Other thinly covered cities are likely; the top-up in CHANGELOG 47 covers them until they are filled in.
    - **Generate Day Plan** is a compact right-aligned button, like Continue.
    - **Missing start:** pressing Generate without a starting point outlines From in red, shakes it once and shows "Choose where you start from to generate the plan" in red under it until one is chosen. No alert.
    - **Tests:** one each in 07 and 08 (122 in all).

49. **Changing the style now changes the plan (service worker cache `kyt-v87`)**
    - After a plan existed, tapping an Interests, Food or Pace chip on the setup screen updated the label but left the old plan in place. It now rebuilds the plan like a change of start, keeping stops you edited or added. AI-refined and curated plans are left alone.
    - **Tests:** one new test in `09-plan-editing.test.js` (123 in all).

50. **The virtual trip is built by hand, with the intelligence as suggestions (TODO P1.8, service worker cache `kyt-v88`)**
    - **New flow.** Name the trip, pick cities (nearest first), choose where you start, "Plan the days". The Day Plan opens empty with **one tab per day** (a day per city; + Day, Remove day, and a city picker per day). Nothing is generated unless you ask.
    - **Suggestions with their metadata.** Each tab lists that city's attractions with time-of-day, effort and food badges; tap Add and it becomes a step in time order. "Sorted for Mixed · Any food · Standard · Change" sorts the list (fits first, "More in X" after) and hides nothing.
    - **Three step types.** A **stop**, a **stay** (where you sleep, check-in time) and **travel** (from, to, road/train/bus/flight/other, how long, a Google Maps route link, and "About N km apart" from the distance data). The day suggests the travel from the previous city or your start, the way home on the last day, and a stay for each night; each is one tap to add and then editable.
    - **Suggest a plan** is one button that fills only the empty days with the existing generator and tags its travel steps. Setup is now only Destinations and From.
    - **Gone:** the stays dialog, Days and Style on the setup card, the rebuild that kept your edits (there is nothing to rebuild), the "Added" chip. Style changes no longer touch the plan.
    - **Days follow cities:** a new city adds a day, removing one takes its days and steps (asks first if it has steps), and trips saved earlier get their days worked out from their steps the first time they open. City arrows hide once steps exist.
    - **Tests:** `09-plan-editing.test.js` rewritten (10 tests); 03, 07 and 08 updated.
51. **Access and season notes for places where a normal plan fails (TODO P1.0, service worker cache `kyt-v89`)**
    - **Data.** `data/cities.js` gains an optional `access` field (`kind`: trek, seasonal, altitude or permit; `note`; optional `closed` month window; `source` link). Six places are recorded, each from a page read this session: Kedarnath (16 to 18 km trek from Gaurikund, registration, winter closure), Chopta (Tungnath closes for winter), Leh (rest 48 hours on arrival, Leh district notice), Kohima (Nagaland Inner Line Permit), Tawang and Ziro (Arunachal eILP). Month windows are "usually", never exact dates.
    - **Warnings.** The city sheet and the open day in the Day Plan show an amber note with a Source link.
    - **Generator.** A trek or altitude place is never a day excursion: the night is spent there (`defaultNightStays`). Kedarnath from Rishikesh (102 km) used to be a drive-out-and-back day.
    - **Not recorded, not verified at an official source:** Badrinath, Spiti Valley, Sonamarg, Kargil and the Manali to Leh and Srinagar to Leh road windows. `effort: trek` was not used as the signal: it is wrong for several cities (see V3).
    - **Tests:** `10-access-gates.test.js` (3 tests).
52. **Two more access notes (TODO P1.0, service worker cache `kyt-v90`)**
    - Badrinath (shrine shuts about six months a year, reopened 23 April 2026) and Spiti Valley (cut off from the Manali side by snow at Kunzum Pass; Gramphu to Losar shut from 25 November 2025), each with a source link and a "usually closed" month window. Sonamarg, Kargil and the Leh road windows stay blank: the only source found for the Zojila closure was from 2017, and the Manali to Leh reopening article is from 2024.
53. **"N videos" link on every city card (service worker cache `kyt-v91`, refined in 54)**
    - City cards (picker, trip page, nearby, passport) show a blue underlined "▶ N videos" link when the city has videos, so people know there is an overview to watch. It opens the city sheet, where the videos play. Cities without videos show nothing.
    - **Tests:** one added to `10-access-gates.test.js`.
54. **Videos link is a real link; sticky day tabs; one-line footer; Start this trip played down (service worker cache `kyt-v92`)**
    - **Videos.** The "N videos" cue is now an `<a href="...?city=id">`: a plain click opens the city sheet in place, a new-tab click or copy opens the same city page.
    - **Day Plan.** The day tabs stay pinned at the top while a day scrolls. The bottom bar leads with **View trip** (to the trip page, where Refine with AI and Share live); **Start this trip** is a small underlined link beside it.
    - **Trip page.** Start this trip moved out of the top row to the end of the action row (after Refine with AI, Edit Trip, Share) as a quiet outlined pill.
    - **Footer.** One line: "Feedback: info@vividnova.com · v92 · Refresh app" (was three lines on an iPhone). The stale-cache warning may still wrap.
    - **Tests:** three added to `10-access-gates.test.js`; 03 and 06 updated.
55. **Day Plan flow fixes from the owner's walkthrough (service worker cache `kyt-v93`)**
    - **Next step is the next day.** Once a day has something, the bottom bar says "Plan Day N" (the next empty day). **View trip** and **Start this trip** appear only when every day has at least one step; the bar shows "N to plan" until then.
    - **Travel to the next city.** Each day offers "Travel to <next city> for Day N" (evening) when the next day is in a different city; the arrival hint on that next day is dropped once the journey is already planned.
    - **Overnight travel** returns as a tick box on a travel step ("you sleep on the way"), also offered as its own hint beside "Stay in X tonight"; a night with an overnight journey no longer asks for a stay.
    - **Directions.** The travel editor shows a live "Directions in Google Maps" link (new tab) that follows From, To and How; saved travel steps say "Directions in Google Maps".
    - **Type-ahead.** From and To suggest the trip's cities first, then every destination and popular starting point.
    - **Tests:** one end-to-end test added to `10-access-gates.test.js`.
56. **Add travel starts from the plan; Suggest a plan keeps planned journeys; route map link (service worker cache `kyt-v94`)**
    - **Add travel** no longer assumes the day's city is the destination. If a journey into it is already planned (that day or the day before) it starts there and heads for the next day's city (or home on the last day); otherwise it arrives, from the previous day's city or where the trip starts.
    - **Suggest a plan** skips a generated journey that duplicates one already planned: into a day's city from the day before, or out of it into the next day's city.
    - **Route link.** With two or more destinations, "See the route on Google Maps to check the order" opens the trip's cities in order (starting point first) as one Google Maps route in a new tab.
    - **Tests:** two added to `10-access-gates.test.js`.
57. **Suggest a plan follows each day's own city; days in the same city share its attractions (service worker cache `kyt-v95`)**
    - **Suggest a plan** read a day's city by its position in a de-duplicated city list, so Agra, Agra, Jaipur became Agra, Jaipur, Jaipur. It now keeps one city per day, in day order.
    - **Extra days in one city no longer repeat** (TODO P2.8). Each day takes its share of the attractions not yet placed there; a day that cannot hold a stop, such as a transit day, leaves it for the next.
    - **Tests:** one added to `09-plan-editing.test.js`; `07-generated-plans.test.js` P0.2 (c) now accepts Leh's morning stops on either free day and checks the two days do not repeat. 138 pass.
58. **Before you go on the city sheet, with a cue on city cards (service worker cache `kyt-v96`)**
    - **New field `beforeYouGo`** in `data/cities.js`: an `official` website, a `checked` month and two to four items, each with a kind (book, permit, id, dress, rule, season), one plain sentence and the official page it was read from. Ten cities so far: Tirupati, Varanasi, Ayodhya, Agra, Puri, Kedarnath, Badrinath, Gangtok, Lakshadweep and the Andaman Islands (34 items). Prices are left out on purpose, and nothing is included that was not read on an official page.
    - **City sheet** shows a Before you go section under the access note and above the attractions, with a Source link on every item, the official website and the month it was checked.
    - **City cards** (the trip builder's library card and the summary card) carry a small "Before you go" cue naming the first kind of note, only for cities that have one.
    - **Tests:** `11-before-you-go.test.js` added (3).
59. **Before you go for ten more cities (service worker cache `kyt-v97`)**
    - Tawang, Ziro, Kohima, Spiti Valley, Kutch, Somnath, Srisailam, Omkareshwar, Nashik (Trimbakeshwar) and Deoghar, 28 items, same rules as entry 58: read on an official page, linked to it, no prices. Twenty cities now carry `beforeYouGo` (62 items).
    - Where official pages disagree, the item says so rather than picking one: Arunachal's stay limit (14 days on the tourism page, up to 30 on the e-ILP portal). Ujjain, Shirdi, Leh, Dwarka, Rameswaram and Bhimashankar stay blank (see TODO P1.2).
60. **Weather update script (tooling, no app change)**
    - `tools/weather/update_weather.py` builds `data/weather.js` (monthly mean high, low and rainfall for every city) from NASA POWER climatology. Python standard library only. Fills in missing cities by default, `--refresh` fetches again, `--dry-run` writes nothing, and a second run with nothing new leaves the file byte for byte unchanged. Raw answers are cached locally so a run that dies resumes; bad answers are never cached; a failed city keeps its old values; exit status 1 if any city failed.
    - Hand corrections live in `data/weather-overrides.json` (a complete hi, lo and rain entry per city) and win over NASA on every run. Hill cities are listed at the end of each run for spot-checking.
    - 22 offline tests in `tools/weather/test_update_weather.py` (fake API, retries, overrides, output loads in Node): `python -m unittest discover -s tools/weather`. The script has not yet been run against the live API.
61. **Weather script: mean daily highs and lows, not monthly extremes (tooling, no app change)**
    - The first run (CHANGELOG 60) asked NASA for `T2M_MAX` and `T2M_MIN`, which are the single hottest and coldest hourly readings in the period (Delhi's June "high" was 48.8°C, Leh's January "low" −39°C). The script now asks for `T2M_MAX_AVG` and `T2M_MIN_AVG`, the average of each day's high and low. Rainfall was already right.
    - **Guards so this cannot recur silently:** the file's meta records the parameters used, and a file written with other parameters is fetched again in full (a city that fails then is left out, never kept with old numbers); Delhi, Mumbai and Chennai must have plausible mean highs and lows or nothing is written (`--no-sanity-check` to override); NASA's own explanation of a rejected request is shown; `--hi-param` and `--lo-param` let the names be changed without editing code.
    - Fixed for Python before 3.10 (`write_text(newline=)`), by the owner. 30 offline tests. **`data/weather.js` still holds the old extremes until the script is run again.**
62. **Weather: averages and rain only, plus the season summariser (no app change yet)**
    - Checked the re-run `data/weather.js` against IMD 1991-2020 normals. NASA's daily highs run 3 to 6°C too hot and its lows 4 to 6°C too cold (the day-night swing is 1.8 to 2.7 times real), but the average of high and low is within about 1.5°C and annual rain within 3%. So only (high + low) / 2 and rainfall are trusted. The script's sanity gate now checks those, not the highs and lows.
    - `js/weather-seasons.js` (new, not yet loaded by any page): turns a city's 12 months into at most three seasons, for example "Oct to Feb · Cold, about 3°C · dry". Merges neighbouring months cheapest-first, treats the year as a circle, never makes a one-month season, and says "All year" for flat climates. Loads in the browser as `KYT.weatherSeasons` and in Node.
    - **Tests:** `12-weather-seasons.test.js` (10); `test_update_weather.py` now 32.
63. **Weather: height correction for hill cities (tooling and data, no app change yet)**
    - 44 hill and highland cities in `data/cities.js` now carry `elevation` (metres, ballpark). The script records the height of NASA's grid cell, and when a city is 100 m or more above or below it, shifts that city's highs and lows by 6.5°C per km. Rain is left alone. The file stores `elev` and `gridElev` for those cities.
    - A city whose `elevation` changed is recomputed from the locally cached NASA answer, so no network is needed. 6 new tests (38 in all).
    - **To apply:** run `python tools/weather/update_weather.py` and commit `data/weather.js`.
64. **When to go: seasons in the city sheet (service worker cache `kyt-v98`)**
    - The city sheet shows "When to go" under Before you go: two or three typical seasons with an average temperature and a rain word, for example "Mar to Jun. Hot, about 31°C, dry." from `data/weather.js` (height-corrected for hill cities). Says it is typical 2001-2020 weather and to check the forecast near the dates.
    - `data/weather.js` and `js/weather-seasons.js` load on every page that loads `data/cities.js` and are in the offline precache. Not yet in the Day Plan or on city cards.
    - **Tests:** 2 added to `12-weather-seasons.test.js`.
65. **Stays show check-in and check-out, not "~30 mins" (service worker cache `kyt-v99`)**
    - A stay no longer shows a made-up 30-minute duration or an end time. It shows its check-in, and a check-out if you set one: "Check-in 21:00 · Check-out 11:00" on the Day Plan card, "Check-out 11:00" in the read-only timeline.
    - The stay editor has an optional **Check-out** time (stored as `checkOut`, "HH:MM"). Existing stays just lose the minutes.
    - **Tests:** 2 added in `09-plan-editing.test.js` (editor round trip, both renderers).
66. **More than one city in a day is confirmed and covered by a test (no app change)**
    - A day can hold stops from two cities with a Travel step between them: after the travel, the suggestions switch to the arrival city and new stops carry that city. `09-plan-editing.test.js` now checks Agra stop, Agra to Jaipur travel, Jaipur stop on one day. TODO P1.9 closed.
67. **Save PDF on the trip page (service worker cache `kyt-v101`)**
    - A planned trip now has a **Save PDF** button on the trip page. It builds the file with pdfMake, the engine the Memory Album already uses, and on a phone hands it to the share sheet, so the browser's print dialog is not involved. On desktop it downloads.
    - The PDF has a cover; **Before you go** for the places that have it (access note, each item with its source link, official website, checked month); each day in order with a tappable "Open in Google Maps" on every step that has a map link ("Directions in Google Maps" on travel) and "Check-in / Check-out" on stays; and a **Destination guide** with "When to go" and the places to see, each with a Map link.
    - *Reworked the same day:* a blue cover with an At a glance table; each day is a page with a coloured header, its steps in a timeline, then coloured panels (Before you go, When to go, Places to see) for the cities that day visits, the first time each appears. Sources are numbered [1] [2] and the full web address of each is printed under the list (and linked), so a paper copy is useful. Cities no day mentions get their panels at the end.
    - Only plain text: the PDF font has no arrows or emoji, so routes read "Agra to Jaipur". `js/trip-pdf.js` builds the document as plain data, so it is tested without a browser.
    - **Tests:** `13-trip-pdf.test.js` (4). The pdfMake library still loads from cdnjs (as on the album pages), so a first-ever offline use shows a plain message.

68. **Save and Open replaces Back up and restore (service worker cache `kyt-v102`)**
    - The same single file (passport, virtual trips, current trip with photos and tickets, format unchanged, so old backups still open), in plain words: **Save to a file** and **Open a saved file**. File name `kyt-saved-<date>.json`.
    - **Found without looking for it:** a **Save** button in the toolbar on every page, with an amber dot when there are changes not yet in a file; the home page link reads "Save or open your trips"; End Trip offers "Save a copy, then end trip".
    - **Reminders, never blocking:** the app counts changes since the last save. After 4 changes with nothing ever saved, 15 changes since the last save, or 3 days of unsaved changes, a small card offers "Save a copy?" (Save now / Not today; Not today is quiet for a day). It waits until you have stopped tapping or typing for 3 seconds, never covers a page you are using, and is not shown while a dialog is open.
    - **On a phone, Save opens the share sheet**, so Save to Files, Drive or WhatsApp is one tap; closing the sheet without choosing is not counted as saved. Elsewhere it downloads.
    - Opening a file counts as saved (device and file match). The device check moved into a closed "About this device".
    - **Tests:** 8 new in `06-storage.test.js`, 7 reworded. The footer test now skips `testgmap.html` (the internal audit page); the Mumbai test follows the renamed Haji Ali and Mahalaxmi places.
69. **Saved file is `.kyt` (service worker cache `kyt-v103`)**
    - Save now writes `kyt-saved-<date>.kyt` (still plain JSON inside, shared as `application/json`). Open has no file-type filter, so iPhone does not grey the file out, and it goes by what is inside: `.kyt`, old `.json` backups and renamed files open; anything else is refused with "not a KYT saved file".
    - End Trip says what saving keeps: "Save this trip, then end it. Saving first keeps the whole trip in a file: Open it later to see it again." There is no in-app list of ended trips; the saved file is the archive.
70. **Past trips: ending a trip keeps it (service worker cache `kyt-v104`)**
    - End Trip no longer deletes. It moves the trip to **Past trips** on the device (steps, notes, cover; photos and image tickets shrunk to about 1000 px at 70%, roughly a fifth of the size). If the device has no room, it asks before the trip is lost. The End Trip sheet says so and still offers "Save a file first, then end it". After ending you land on the Trips page with the list open and an **Undo** (puts the trip back as the live trip).
    - The **Past trips** list on the Trips page shows dates, days, steps, photos and size for each. **View** opens it read-only (days, steps, notes, photos). **Plan this again** makes a new planned trip from it (same days, times and places; no photos or old dates), which goes through the usual Start this trip with fresh dates. **Remove photos** frees space and keeps the story. **Delete** removes it after a confirm.
    - Past trips are inside the saved `.kyt` file (`pastTrips`; the format number is unchanged, so older files still open) and the open prompt lists "Past trips: N".
    - `js/past-trips.js` (rules are pure and tested in Node). **Tests:** `14-past-trips.test.js` (7).
71. **Storage meter (service worker cache `kyt-v105`)**
    - Save & Open now shows **Space on this device**: a bar for how much of the browser's allowance KYT uses, the figure in MB, and your own data split into Current trip, Past trips (with a count) and Planned trips, passport and settings. The browser's figure includes the app's own files, and the sheet says so.
    - Amber "Getting full" from 70% of the allowance, red "Almost full" from 90%, with the advice to remove photos from Past trips (the biggest saving). When the browser will not say, no warning is shown.
    - A heads-up also appears on its own, at the top of any page, when the allowance is 70% used: "KYT is getting full. See what uses space / Later". Later quiets it for 3 days; it never appears while there is plenty of room.
    - **Tests:** 5 added in `06-storage.test.js`.

72. **Suggest a plan removed; Add your own stop follows the day (service worker cache `kyt-v106`)**
    - The **Suggest a plan** button is gone: you build your own plan, with the city's suggestions to pick from. The generator stays only as a test fixture (`KYT.virtualTrips.seedPlanForTests`); cleanup to explicit fixtures is a P4 item.
    - **Add your own stop** (and Add travel and Add stay) no longer starts at 12:00. It starts 15 minutes after the day's last step ends (9:00 on an empty day; stays no earlier than 21:00), so it fits what is already there.
    - A stop's map link is now clear: "Open in Maps" with the place name beside it, searching the place (or the stop's name) in the day's city.
    - **Tests:** one added in `09-plan-editing.test.js`; tests that used the button now use the fixture.
73. **Before you go first in the Day Plan; Style moved to the top (service worker cache `kyt-v107`)**
    - The Day Plan now opens with a **Before you go** panel above the day tabs: each city's access note and Before you go notes (book ahead, permits, ID, dress, rules), collapsible.
    - An optional **Travelling in** month (kept with the trip, never assumed) adds warnings: a place usually closed or cut off that month (ranges that wrap the year end, such as Dec to May, work), and each city's typical temperature and rain for that month, flagged when wet or hot. This is the start-date awareness of D2; the start-date dialog does not warn yet.
    - **Style** (Intent, Diet, Pace) was only reachable low down in the suggestions list. It is now one small line at the top, "Style: Mixed · Any · Standard · Change", and the chips open only when tapped.
    - **Tests:** 3 added in `09-plan-editing.test.js`.
74. **Travel month and start date, finished (service worker cache `kyt-v108`)**
    - **Start this trip** now checks the chosen date: closed or cut-off places, wet or very hot months for any city in the plan, and a month that differs from the "Travelling in" month you set. Shown as one amber note under the date; it never blocks Start.
    - The **travel month travels with the trip**: the share link carries it (`m=`, also in the compact fallback link; the short-code snapshot already had it), opening a shared link restores it, and the saved `.kyt` file keeps it with the trip.
    - **Save PDF** adds a "Travelling in <month>" box after At a glance (closures, wet, hot, typical weather per city), only when a month is set (also read from a shared link).
    - The month rules moved to one place (`KYT.ui.monthNotes`) used by the Day Plan, the start dialog and the PDF.
    - **Tests:** 4 added (09, 13).
75. **Saving a step waits for the device; Open no longer silently replaces (service worker cache `kyt-v109`)**
    - **D3:** Save on the step form now waits for the device write before the form closes (the button is disabled meanwhile), and the four trip writes start together. Leaving the page right after Save can no longer lose the edit. This was the cause of the flaky "web link attachment" test, which now waits for the form to close.
    - **D4:** Open, on a device that already has trips, asks: **Add the file to what is here** (keeps everything here, adds passport cities, planned trips and past trips the file has and this device does not; same id keeps this device's version; the current trip is kept, or taken from the file if this device has none), **Replace what is here with the file**, **Save what is here to a file first**, or Cancel. Both lists (in the file, on this device) are shown. A device with nothing on it still gets the plain confirm.
    - **D5, D6** closed: they only concerned the removed Suggest a plan.
    - **Tests:** 5 added (01, 06); 4 older tests now wait for the form to close.
76. **Trek attribute removed, Hindi in PDFs, reorder days, PDF offline, one-command releases (service worker cache `kyt-v110`)**
    - **D7:** the city-level `effort` field (16 unreviewed "trek" cities, including Pushkar and Gokarna) and the passport **Effort** filter are removed. Per-place walking badges and access notes (Kedarnath "On foot") stay.
    - **D8:** Hindi, Marathi and other **Devanagari** text in a trip prints correctly in the PDF. Those words are set in Noto Sans Devanagari (kept in `lib/fonts`, loaded only when a document has Devanagari); everything else stays in Roboto. Other Indian scripts (Tamil, Telugu, Bengali and so on) still need their own font. The Memory Album PDF is not covered yet.
    - **D9:** the Day Plan has **Earlier** and **Later** on each day, swapping the day with its neighbour, steps and times with it; the chosen-cities list follows. If a travel step is involved it asks first, since its wording does not change.
    - **D10:** pdfMake and its fonts are now bundled in `lib/` and kept in their own cache (`kyt-lib-v1`) that a release does not wipe, so the PDF works offline after the first online visit, and an update does not re-download 2.6 MB.
    - **D11:** `npm run bump` sets the service worker cache name, the footer version and every page's `?v=` together; tests fail if any of them differ. All `?v=` now equal the app version.
    - **Tests:** 10 added (04, 05, 06, 09, 13). The test harness stubs the PDF library by default; `newPhone(browser, { realPdf: true })` loads the real one.
77. **Nights and Review for stays; cities movable with steps (service worker cache `kyt-v111`)**
    - **Cities can be reordered after the plan has steps** (D9 as you meant it, on the destination chips). A city's days move together with their steps and the days are renumbered; if there are travel steps it asks first, since their wording does not change.
    - **One stay entry per night, shown as one stay.** Consecutive nights in the same city at the same place read "Check-in 21:00 · night 1 of 3", "Night 2 of 3", "Night 3 of 3 · Check-out 11:00", in the Day Plan and in Save PDF. Nothing new is stored.
    - **Stay at Hotel X again tonight:** the stay suggestion after a night in the same city adds the next night in one tap and moves the check-out to it.
    - **Nights picker** in Add a stay (1 to 7): adds a stay on each following day while those days are in the same city, with the check-out on the last night. It stops, and says why, if a day ends in another city, already has a stay, or does not exist.
    - **Review** (collapsed line, "n to look at") lists: a night with no stay, a stay in a different city than you end the day in, check-in before the day's last step ends, check-out after you leave next morning, two stays on one night, and (as a soft note) a stay on the last day. Each row has Add stay or Review step. Nothing blocks.
    - **Tests:** 10 added (09, 13). Test hook `KYT.virtualTrips.redrawPlan()`.
78. **Past trips plan again exactly; weather link where figures are untrustworthy; shorter-risk share codes; testgmap removed (service worker cache `kyt-v112`)**
    - **D13:** a trip started from a plan now records each step's type and city, and the origin on its first step. "Plan this again" uses them, so the origin and cities come back as planned instead of being guessed from the text. Trips ended before this change still use the old guess. Photos that were shrunk cannot be restored, and a past trip still has no PDF or album (both stay open).
    - **D14:** Mawlynnong, Bhimashankar and Tirupati show **Check the current weather** (a web search, opens in a new tab) in place of "When to go" seasons, and their figures are removed from `data/weather.js`. The update tool skips cities marked `weatherLink`.
    - **D15 (needs the worker redeployed):** share codes are now 2 characters for the day (days since 2024-01-01, repeating every 1,296 days) plus 4 random characters from crypto, still 6 in all. The worker also looks for the code first and tries again on a clash. Old links keep working.
    - **D17:** `testgmap.html` deleted.
    - **Tests:** 7 added (06, 12, 14).

79. **Home page revamp and 320 px toolbar (v113)**
   - Home page is now flat: light header with one blue accent, a single solid primary action ("Start a Virtual Trip", or "View Current Trip" for returning users) and plain hairline-separated rows instead of a boxed card with shadows and coloured badges. Shorter intro copy; the mountain ridge, the "Trip Menu / Quick Access" header and the second accent colour are gone.
   - Sections below use only white and light grey, with no hard shadows or tilted cards; the closing call to action is the one blue block. Install steps are folded under "Show the steps" (the top "Add to Home Screen" link opens them). Section padding reduced.
   - Toolbar shrinks on phones under 360 px so Live and Save stay on screen (D16). New tests in tests/e2e/15-layout.test.js.

80. **Indian scripts in every PDF, and advice for high and road-dependent places (v114)**
   - D8: new `js/pdf-scripts.js` sets Hindi, Bengali, Punjabi, Gujarati, Odia, Tamil, Telugu, Kannada and Malayalam text in Noto Sans fonts (in `lib/fonts`, about 1 MB in all, fetched only when a document has that script, then kept offline). The trip PDF and the Memory Album PDF both use it; English-only documents load nothing extra.
   - D1, as advice rather than a gate: Sonamarg and Kargil carry a "Recommended: check the road before you go" note about the Zojila road, and any place above 2,500 m with no curated note shows a plain "keep the first day easy" tip. They show in the city sheet, the Day Plan and the PDF, and never change a plan.

81. **Past-trip PDF and a season in the Day Plan (v115)**
   - D13: a past trip's view has Save as PDF, the same journal PDF a live trip gets (`KYT.social.downloadAlbumPDF` now takes a saved trip). Shrunk photos are not restorable, and the view already says so.
   - D14: with a travel month chosen, each Day Plan day shows a quiet line with that city's season ("Jaipur in July: hot, about 33°C, wet. Mar to Jun season, wider-area average"). "When to go" now says figures cover the wider area (about 55 km).

82. **Calmer saving, a clearer iPhone save step, a richer home page (v116)** (found testing on an iPhone)
   - The "Save a copy?" banner fired after only 4 edits and came back on the next edit when dismissed. Now: only for real work left unsaved for a day or more (20 changes, or 40 after a first save), or anything unsaved for 3 days; never in the first session; at most once a week, however it is dismissed. While someone works, the dot on Save is the only signal. "Save now" opens the Save sheet instead of jumping into the share sheet.
   - The Save sheet says, before the phone's share sheet opens, what will happen: tap Save to Files (iPhone) or Drive, Files, WhatsApp (Android), and that closing it loses nothing. Closing the sheet is no longer shown as a red error.
   - Home page: the pale header is now a deep-blue gradient with a white primary button and tinted icon chips, a curved edge into the page, soft shadows on the sample cards instead of outlines. Still one blue accent, no boxed card around the actions.

83. **Save goes straight to Downloads on iPhone (v117)**
   - In Safari (a browser tab) on iPhone and Android, Save now downloads the file directly, like any download, instead of opening the share sheet. The share sheet stays one tap away ("Choose where to send it instead").
   - In the installed home-screen app the share sheet stays the default, since iOS gives a downloaded blob no clear destination there (not verified on a device); a "Download to my phone instead" link offers the direct route.
   - Phone downloads use a generic file type so iOS keeps the `.kyt` name.

84. **Home menu animation restored (v118)**
   - The one-time first-visit "lift and glow" on each option is back (rows lift and light up in turn). Rows also rise in one after another whenever the menu appears, press in on tap, and the arrow slides on hover. All of it is off for people who ask their phone to reduce motion.

85. **Toolbar buttons move like the home menu (v119)**
   - The top toolbar buttons press in on tap and lift on hover. When something changes (a step, a city, a photo), the Save button lifts and glows twice, at most once a minute, as the gentle cue that there is something to save. It replaces nagging: the banner stays rare. Off under Reduce Motion.

86. **Save and Open work like KYF (v120)** (the first city of a new virtual trip was already prompting to save)
   - Toolbar Save now saves in one tap, like KYF's Save Data: the file downloads, and a short note says where it went ("Saved as kyt-saved-….kyt, in Downloads") with "Open a file or more" for opening and options. No dialog in between.
   - Nothing about saving appears while someone works: the Save button animation added in v119 is gone, and the dot on Save shows only once changes have sat unsaved for a day. The one reminder banner is for changes left unsaved 3+ days, once a week at most (a browser can clear a site's data if it is unused for a while).
   - Home and trip pages keep their "Save or open your trips" link, which opens the Save & Open sheet as before.

87. **Google Maps Place IDs for all 159 cities and 535 attraction beats (`data/cities.js`, TODO P2.8)**
    - **Attraction Classification (`kind: 'place'` vs `kind: 'activity'`):** Audited and tagged all 693 attractions across the catalog. Fixed places (temples, monuments, viewpoints, shrines, lakes) are marked `kind: 'place'`; meal stops, street food trails, shopping walks, boat safaris, and activity tours are marked `kind: 'activity'`. Activities are strictly exempt from `placeId` and `ftid`, preventing unintended place pinning or town overrides.
    - **100% Place ID Resolution:** Resolved canonical Google Place IDs (`ChIJ...`), Google Feature IDs (`ftid`), and coordinates (`lat`, `lng`) for all 535 places across all 16 batches (159 cities) without requiring paid API keys, using automated headless browser lookup and deterministic protobuf Feature ID conversion (`ftidToPlaceId`).
    - **Verification & Click-Through Suite (`testgmap.html`):** Built interactive desktop tool for visual batch-by-batch review with live Google Maps iframe embeds, batch selector (1-16), filters (`All`, `🏛️ Places Only`, `☕ Activities Only`, `Missing Place ID`), direct map links, and persistent verification checklists.
    - **Edge Cases & Ambiguity Fixes:** Separated Haji Ali Dargah (`ChIJ40INk37O5zsRBY0Hq8dd4NU`) and Shree Mahalaxmi Temple (`ChIJ0T445WzO5zsRYt1jJFF6DOI`) in Mumbai into distinct place beats; corrected distance mismatches (Dubare Elephant Camp in Coorg, Garjiya Devi Temple in Jim Corbett, Grishneshwar Jyotirlinga, Daulatabad Fort, Bibi Ka Macqbara, Adalaj Stepwell, Sardar Sarovar Dam, and Kundalpur Jain Temple).
    - **Tooling:** Both `admin/enrich_kyt_places.js` and `admin/enrich_kyt_places.py` maintain caching in `admin/places_cache.json` and support batching, status reporting, and safe in-place updates.

88. **High-precision activity search queries (`<title> at <city>`)**
    - Updated all 158 activity beats in `data/cities.js` to construct Google Maps search links as `<title> at <city>` (e.g., `Petha & chaat at Kinari Bazaar at Agra`, `Vada pav & street food in Dadar at Mumbai`, `Kerala sadya lunch at Munnar`, `Dal baati churma royal dinner at Jaipur`). Appending the city anchors Google Maps search algorithms directly to relevant local food vendors, restaurants, and activity operators rather than generic town centers.
    - Updated `admin/enrich_kyt_places.js` and `admin/enrich_kyt_places.py` to enforce the `<title> at <city>` format and hardened catalog loading against regex truncation.
    - **Tests:** `admin/tests/core.test.js` (57 passed, 0 failed).

89. **Expanded attraction beats for major cities: Goa, Kashi (Varanasi), Ayodhya, and Udupi (service worker cache `kyt-v121`)**
    - **Goa (expanded from 5 to 10 beats):** Added major cultural, temple, beach, and culinary beats: Fontainhas Latin Quarter heritage walk (`place`), Shree Mangesh Mandir darshan in Ponda (`place`), Shri Shanta Durga Temple darshan in Kavlem (`place`), Palolem Beach & crescent bay in South Goa (`place`), and traditional Goan vegetarian breakfast & bhaji trail at Cafe Bhonsle & Cafe Tato in Panaji (`activity`).
    - **Kashi / Varanasi (expanded from 5 to 8 beats):** Added Kaal Bhairav Temple darshan (`place`, Kotwal of Kashi), Sankat Mochan Hanuman Temple darshan (`place`, founded by Tulsidas), and the legendary evening street food feast: Iconic Banarasi chaat trail at Kashi Chaat Bhandar & Deena Chaat Bhandar at Godowlia (`activity`, Tamatar Chaat, Palak Patta Chaat, Dahi Bhalla).
    - **Ayodhya (expanded from 4 to 6 beats):** Added Guptar Ghat riverfront promenade (`place`, site of Rama's Jal Samadhi) and Hanuman Garhi laddoo & Awadhi satvik food trail (`activity`, pure desi ghee Besan Laddoos, Khurchan, Rabdi-Jalebi).
    - **Udupi (expanded from 3 to 5 beats):** Brought Udupi up to catalog standard with Kapu Beach & 1901 British Lighthouse (`place`) and Mitra Samaj & Sri Krishna Matha Anna Brahma dining (`activity`, sacred temple Anna Santharpana and heritage Masala Dosa & Filter Coffee).
    - **Place ID Resolution:** Resolved canonical Google Place IDs (`ChIJ...`), feature IDs (`ftid`), and coordinates for all 8 new places with 0 missing IDs across the 705-attraction catalog (543 places, 162 activities). Synced `admin/places_cache.json` and `data/cities.enriched.js`.
    - **Tests:** `admin/tests/core.test.js` (57 passed, 0 failed).
90. **The Passport loop: celebrations, next quest, quest-to-trip planning, calls to action on shared views (service worker cache `kyt-v122`)**
    - **New `js/journey.js`** (`KYT.journey`), loaded on Passport, Virtual Trips and the plan page. Quest maths (progress, next quest, nearest unstamped places) lives here.
    - **Completion celebrations.** A stamp that finishes a quest, raises the passport level or passes 10 / 25 / 50 / 100 stamps opens a sheet (confetti off under reduced motion) with the next quest, a share button and "Keep exploring". The first stamp and any ordinary stamp show a quiet toast (so stamping a dozen places in a row is never blocked) ("Stamped Somnath. The 12 Jyotirlingas 1/12") with a link to the next quest. Stamps made elsewhere (a trip that ended) are celebrated when Passport next opens, once; the first visit only records a baseline so nobody is greeted by old achievements.
    - **Next quest.** A card in the Passport header: quests already begun come first, closest to finished first; with none begun, the shortest quest is "Start here". It names the nearest unstamped places.
    - **Passport to planning.** "Plan this trip" on that card, on an open quest, and in the celebration opens `virtual_trip.html?quest=<id>`: a new trip called "<quest>: next stops" holding up to five unstamped places, nearest to something already stamped first, then nearest-neighbour. A finished or unknown quest opens nothing. The city sheet shows "Part of these quests" chips (with progress) that lead into Passport.
    - **Calls to action on shared views.** A bar at the foot of a shared city link (any page) and of a shared trip link (`?c=`, `?plan=`, `?ai=`, or `?cities=` from outside the app): "Plan your own trip" / "Plan a trip here", with Passport as the second choice; it can be closed and stays closed for the session. Ordinary visits show nothing.
    - **Shared Passport cards lead in.** The picture now carries "How much of India have you seen? Stamp yours free: vividnova.com/kyt"; the share text and a new "Copy link" button carry `visited.html?from=share&quest=<the sender's nearest quest>`. That link opens Passport with an invitation banner ("A friend shared their India passport"), "Try this quest" and "Browse quests".
    - **Review fix.** Four curated-trip tests had gone stale (the list grew from 3 trips to 10, and the page gained a "Featured Travel Itineraries" link block); they now read `#trips-grid` and pick the Tirupati card by title.
    - **Tests:** `16-journey.test.js` (9 tests).

91. **Anonymous visit counter via GoatCounter (service worker cache `kyt-v123`)**
    - **What.** `js/counter.js` counts page views and two taps (`file/save`, `file/open`) through GoatCounter, the same design as KYH and KYF: no cookies, no personal data, live only on `vividnova.com`, silent for Do Not Track, Global Privacy Control and the person's own switch. Site code `vividnova` (shared with the other Vividnova apps; KYT paths start `/kyt/`); empty `CODE` to switch off.
    - **Privacy.** It sends the page path only, never anything after `?` or `#` (shared trips and passports travel there), plus the page title and the referring site's address. Never trips, places, notes, photos, tickets or file contents. Event names are reduced to lowercase letters, digits, `/` and `-`.
    - **Switch.** Save & Open > About this device has a plain sentence about counting and a "Do not count my visits" button (stored as `kyt_nocount`; `backup.js` calls `KYT_COUNT_MOUNT` each time the sheet opens).
    - **Service worker.** `sw.js` now lets `goatcounter.com` requests go straight to the network (they would otherwise be cached by the network-first handler and held to its 2 s timeout), and `counter.js` is in the app shell so every page still loads offline.
    - **Tests:** `17-counter.test.js` (8 tests), including one that fails if the service worker starts caching counter requests.

- **Passport stamps are chosen, never automatic (service worker cache `kyt-v125`)**
  - Ending a trip no longer stamps the Passport. A "Stamp your Passport" sheet lists the trip's cities and dates; places only travelled through, or still ahead, are unticked. "Not now" keeps a Stamp Passport button on the past trip.
  - Removed the "verified" wording from the curated trip pages.
  - Every quest has its own page and link under `quests/`, showing progress from this device. Guide and quest pages have a Share button with a ready message.
  - On computers, Share opens KYT's own menu (WhatsApp, X, LinkedIn, Facebook, Copy, More apps): the system sheet there lists only installed apps.
