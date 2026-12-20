# burnish report: Firwood · Cabins within three hours of home

Reviewed 2026-12-20 · 8 screen(s) · 199 surfaces · burnish 1

## Where it stands

Firwood is a small, well-built booking site; most of its gaps are in what happens around the two writes. The first moves are honest pricing (cards and the hero lede omit the £35 to £55 cleaning fee the cabin page adds), a busy Book button so a double tap cannot 409 the visitor's own booking, and a real error with retry on the cabin page. Then: render the grid when /api/saved fails, flip the Save heart at once, check date clashes while choosing, focus the first error, and replace the confirm() on Remove with Undo. Fix first (defects, for loupe): the Saved list's Remove handler has no try/catch, so a failed DELETE leaves an unhandled rejection and stale UI; the mobile cabin screenshot shows the photo and booking card running to the right edge of a 390 px viewport, worth a reflow check. Withdrawn in redteam: the interaction-budget item (same change as optimistic save) and press-scale on Book (the busy state already acknowledges the tap).

Already there: 4 foundation, 0 feel, 5 flow, 0 signature.

First three moves: **load.reserve-space** (s28); **layout.input-capability-queries** (s0); **type.balance-pretty** (s16).

## House rules

- **motion.** Firwood moves nothing but the Save heart's pop; transitions stay colour and shadow fades, and every motion has a reduced-motion swap. *(from p16, p6, r34, r35, r46)*
- **feedback and messages.** Every write changes its control on the click frame: the heart flips optimistically, Book goes busy; failures say what failed and whether anything was saved or charged, with a retry where retrying helps. *(from p7, p11, p12, p4)*
- **forms.** The booking form reports what it already knows (booked nights, email shape) while the visitor is choosing, keeps submit-time checks for empty fields, and moves focus to the first problem on submit. *(from p9, p10, r48, r47)*
- **lists and data.** Reversible removals take Undo in place, never a confirm() dialog; empty lists say how they get filled. *(from p8, p14, r44, r45, r50)*
- **navigation and state.** Firwood stays a plain multi-page site: no unload handlers or no-store so bfcache keeps Back instant, and the next cabin page is prerendered on intent before any page transition is added. *(from p5, r56, r11)*
- **loading.** Each region loads and fails on its own, and media boxes are sized before bytes arrive; no skeletons or spinners until a real load is measured over a second. *(from p13, p3, r42, r39, r52)*
- **keyboard.** Keyboard paths get no motion and keep focus where the person acted: Undo receives focus after Remove, the first invalid field after a failed submit. *(from p8, p10, r37)*
- **emphasis.** The ember fill belongs to Book and the saved heart only; the first price shown is the all-in price, and no glows, rims or pointer effects decorate the cabin cards. *(from p15, p16, r57, r58, r59)*

## Roadmap

### 1. Reserve space for media before it loads · adopt
- What: `load.reserve-space`, form `attributes` [none]
- Where: u1 article:nth-of-type(1) > img
- Because: Firwood's card photos are created in browse.js with loading=lazy and no width or height, so each card's title and price jump down as its illustration arrives; the SVGs share one ratio, so width and height attributes reserve the box.
- Evidence: s28.reserved_space, p.platforms
- Cost: effort S; a11y: none; boxes still reflow at 320 px with height:auto; risk: the ratio must match the SVG viewBox
- Grade: V · tier foundation
- Verify: Throttle to Slow 3G and scroll the home grid: card text does not move when images load; CLS under 0.1 in a Lighthouse run.

### 2. Hover styles keyed to input, not width · adopt
- What: `layout.input-capability-queries`, form `gated-hover` [none]
- Where: product
- Because: Firwood's cabin cards lift with a box-shadow on :hover and the heart and nav swap backgrounds; on phones, where most short-break browsing happens, a tap leaves the card shadow stuck after going Back. Wrapping the six hover rules in (hover: hover) fixes that.
- Evidence: s0.hover_gated, s0.hover_rules, p.input
- Cost: effort S; a11y: none; focus styles stay outside the query; risk: touch laptops lose hover styles, which carry no function here
- Grade: V · tier foundation
- Verify: In device emulation with touch, tapping a card and pressing Back shows no lingering shadow; on desktop hover still lifts the card.

### 3. Balanced headings, pretty paragraphs · adopt
- What: `type.balance-pretty`, form `headings-balance` [none]
- Where: [public/index.html:6](public/index.html#L6) (u1 h1)
- Because: On the Firwood mobile home the hero breaks as 'Cabins within three / hours of home' and long cabin names like Lowmoor Shepherd's Hut wrap in cards; balance evens those lines, and the lede takes pretty.
- Evidence: s16.balanced, p.purpose
- Cost: effort S; a11y: none, static layout; risk: Firefox ignores pretty; falls back to normal wrapping
- Grade: V · tier foundation · support: text-wrap: pretty limited (Chrome 117, Safari 26, no Firefox); balance widely available; checked 2026-12-20 on webstatus.dev; fallback: norm
- Verify: At 390 px the hero h1 wraps into two lines of similar length and the lede does not end on one word.

### 4. Prerender the next page on intent · adopt
- What: `nav.prerender-on-intent`, form `prerender-conservative` [none]
- Where: product
- Because: Firwood is a multi-page site whose main path is home grid to cabin.html?id=; the cabin page stays hidden until two API calls finish, so prerendering on pointer down lands on a filled page.
- Evidence: p.platforms, p.purpose
- Cost: effort S; a11y: no visible change; risk: only GET /api/cabins/:id and /booked run, which have no side effects
- Grade: V · tier foundation · support: speculation-rules limited availability (Chrome and Edge since 2023-01-10, Safari 2026-12-14, no Firefox), checked 2026-12-20 on webstatus.de
- Verify: In Chrome DevTools Application > Speculative loads, pressing a card shows cabin.html prerendered and the page appears with the form already filled.

### 5. Pending state on click · adopt
- What: `feedback.instant-pending`, form `busy-in-place` [none]
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book-form)
- Because: Firwood's booking POST waits 700 ms in server.mjs and the Book button stays live, so a second tap sends a second POST that gets the 409 'Those dates were just booked by someone else' for the visitor's own booking. Marking the button busy in the submit handler stops that.
- Evidence: s64.pending_state, s64.optimistic, p.frequency
- Cost: effort S; a11y: 4.1.2 aria-busy and aria-disabled on #book; label and width kept; risk: must clear busy on the error path so the visitor can retry
- Grade: C · tier feel
- Verify: With 2 s latency, double-tapping Book sends one POST (Network panel) and the button ignores the second tap; on a forced 500 the button returns to rest with the #book-err text.

### 6. Removed rows collapse, Undo restores in place · adapt
- What: `list.remove-collapse-undo`, form `undo-in-slot` [none], adapted: Replace the window.confirm in browse.js with removal at once; the saved row becomes a same-size 'Removed Fernhollow. Undo' slot whose Undo sends PUT /api/saved/:id, and the slot clears on the next removal or reload.
- Where: [public/booking.html:14](public/booking.html#L14) (u1 #saved)
- Because: Firwood guards removing a saved cabin with a browser confirm() dialog, yet the removal is fully reversible (the heart re-saves it via PUT). Undo in the row's slot removes the dialog and keeps the second Remove from landing under the pointer.
- Evidence: s37.count_in_container, p.frequency, s1.confirm
- Cost: effort S; a11y: 4.1.3: announce 'Removed Fernhollow' in a status region; focus moves to Undo; risk: the card heart must re-render to ♡ and back on Undo
- Grade: S · tier feel
- Verify: Click Remove on Fernhollow: no dialog, the slot reads 'Removed Fernhollow. Undo', the card heart shows ♡; Undo restores the row in the same position and the heart to ♥.

### 7. Show the total price from the first price · adapt
- What: `trust.all-in-price`, form `total-first` [none], adapted: Each home card keeps the nightly rate but adds the all-in figure for the default stay the cabin page opens with ('£319 for 2 nights, cleaning included'), and the hero lede is reworded to match what is charged.
- Where: product
- Because: Firwood's cards show '£142 a night' while the cabin page adds a mandatory £35 to £55 cleaning and linen fee, and the hero claims every price includes cleaning and linen; UK drip-pricing rules expect mandatory fees in the first price a booker sees.
- Evidence: p.purpose, p.audience
- Cost: effort S; a11y: none; risk: the card total must use the same default dates as cabin.js defaultDates()
- Grade: LAW · tier flow
- Verify: Every card's all-in figure equals the Total on its cabin page with default dates, and the lede no longer claims cleaning is included in the nightly rate.

### 8. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: [public/booking.html:18](public/booking.html#L18) (u2 #load-error)
- Because: If Firwood's cabin page fails to load, it shows only 'Something went wrong.' with no retry, unlike the home page's 'We couldn't load the cabins just now' with Try again; the visitor arriving from a card to book has nowhere to go.
- Evidence: s61.error_generic, s61.error_retry
- Cost: effort S; a11y: 4.1.3: keep role=alert; Retry is a real button; risk: a 404 for a bad id needs a different message ('We can't find that cabin') and a link home, not Retry
- Grade: V · tier flow
- Verify: Block /api/cabins/1 in DevTools: the cabin page says what failed and offers Try again, which loads the page once unblocked; /cabin.html?id=99 says the cabin was not found and links to all cabins.

### 9. Degrade by region, not by page · adopt
- What: `load.degraded-partial`, form `region-error` [none]
- Where: product
- Because: Firwood's home page fetches /api/cabins and /api/saved in one Promise.all, so a failed saved list hides all eight cabins behind one alert; the grid should render and the Saved section alone should say it could not load, with Try again.
- Evidence: p.purpose, s39.error_retry
- Cost: effort S; a11y: 4.1.3: each region's error uses its own role=alert; risk: cards' heart state comes from /api/cabins, so the grid still shows saved status
- Grade: V · tier flow
- Verify: Block /api/saved: the eight cabin cards render and only the Saved section shows an error with Try again.

### 10. Optimistic update with visible rollback · adopt
- What: `load.optimistic`, form `local-optimistic` [none]
- Where: u1 article:nth-of-type(1) > button
- Because: Saving is one of Firwood's two core verbs and the PUT/DELETE behind the heart waits 250 ms while nothing changes; the heart should fill at once and roll back with the existing 'We couldn't update your saved cabins' alert on failure.
- Evidence: s41.optimistic, s41.pending_state, p.core_verbs
- Cost: effort S; a11y: 4.1.2 aria-pressed flips with the glyph; 4.1.3 rollback stays announced via role=alert; risk: rapid double taps must not race; ignore taps while one request is in flight
- Grade: C · tier flow
- Verify: With 2 s latency the heart fills on click and the Saved row appears after the reply; offline, the heart reverts to ♡ and the alert shows.

### 11. Validate on leave, clear on fix · adapt
- What: `form.validation-timing`, form `blur-then-live` [none], adapted: Dates: run datesProblem() on every date change (cabin.js already listens for it and holds the booked ranges), so a clash shows as soon as the visitor picks a booked night. Email: validate on blur once typed, then live until fixed. Empty name stays a submit-time check.
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book-form)
- Because: Firwood's booking form only reports a date clash ('Someone is staying ...') after Book is pressed, although cabin.js already has the cabin's booked ranges; a once-a-month visitor picking dates should learn of the clash while choosing them.
- Evidence: s49.validates_on, p.frequency, p.input
- Cost: effort S; a11y: 3.3.1: messages stay in #dates-err tied to the inputs with aria-describedby; no focus moves while typing; risk: the empty-date message must not fire while the visitor is mid-choice
- Grade: R · tier flow
- Verify: On Fernhollow pick 15 to 17 Jan 2027: the clash message appears without pressing Book and clears when the dates move off the booked range.

### 12. Focus the first error on submit · adopt
- What: `form.focus-first-error`, form `focus-field` [none]
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book-form)
- Because: When Firwood's Book submit fails validation, the message appears in #dates-err or #book-err but focus stays on the button; on the mobile layout the dates sit a screen above Book, so the visitor sees nothing change.
- Evidence: s49.validates_on, p.input
- Cost: effort S; a11y: 3.3.1, 4.1.3: focus moves to the first invalid field, message linked by aria-describedby; risk: none
- Grade: V · tier flow
- Verify: At 390 px, clear the name and press Book: focus lands on Your name and a screen reader reads its message.

### 13. Teaching empty state · adopt
- What: `start.teaching-empty`, form `pull-tip` [none]
- Where: [public/booking.html:14](public/booking.html#L14) (u1 #saved)
- Because: Firwood's empty Saved list says only 'No saved cabins yet.'; it is filled from the hearts on the cards below, so one line saying 'Tap ♡ on a cabin to keep it here' teaches the gesture.
- Evidence: s37.empty_state, p.audience
- Cost: effort S; a11y: the ♡ glyph needs a text equivalent in the sentence ('the heart'); risk: none
- Grade: V · tier flow
- Verify: Remove both saved cabins: the Saved section reads the tip instead of the bare line.

### 14. Like pop with haptic · adopt
- What: `fl.like-pop`, form `pop` [micro]
- Where: u1 article:nth-of-type(1) > button
- Because: Saving a cabin is one of Firwood's two core verbs and happens a handful of times per visit, not rapid-fire; a short scale overshoot as the heart fills to --ember is the one place a balanced register spends its emphasis, and it gives the instant-acknowledge change a visible beat.
- Evidence: p.core_verbs, s2.count_in_container, p.input
- Cost: effort S; a11y: 2.3.3: no scale under prefers-reduced-motion, the glyph swap alone remains; 4.1.2 aria-pressed already set; risk: only on save, never on unsave, and not on the Remove button
- Grade: S · tier signature · depends on load.optimistic · support: Vibration API limited (Chrome, Edge, Chrome Android; no Safari or Firefox), checked 2026-12-20 on webstatus.dev; fallback: the pop form with
- Verify: Tapping an empty heart fills it with one overshoot of about 200 ms; unsaving swaps without a pop; with reduced motion the swap is instant.

## Off catalogue

None.

## Already there

- `type.hierarchy-roles` on s16 (p.register)
- `type.line-height-by-size` on s16 (p.register)
- `type.tracking-by-size` on s16 (p.register)
- `i18n.locale-format` on s25 (p.audience)
- `form.submit-stays-enabled` on s49, s72, s94, s116, s139, s162, s184 (s49.disabled_until_valid, s72.disabled_until_valid, s94.disabled_until_valid, s116.disabled_until_valid, s139.disabled_until_valid, s162.disabled_until_valid, s184.disabled_until_valid)
- `form.autocomplete-tokens` on s44, s45, s46, s47, s48, s67, s68, s69, s70, s71, s89, s90, s91, s92, s93, s111, s112, s113, s114, s115, s134, s135, s136, s137, s138, s157, s158, s159, s160, s161, s179, s180, s181, s182, s183 (s44.autocomplete_missing, s45.autocomplete_missing, s46.autocomplete_missing, s47.autocomplete_missing, s48.autocomplete_missing, s67.autocomplete_missing, s68.autocomplete_missing, s69.autocomplete_missing, s70.autocomplete_missing, s71.autocomplete_missing, s89.autocomplete_missing, s90.autocomplete_missing, s91.autocomplete_missing, s92.autocomplete_missing, s93.autocomplete_missing, s111.autocomplete_missing, s112.autocomplete_missing, s113.autocomplete_missing, s114.autocomplete_missing, s115.autocomplete_missing, s134.autocomplete_missing, s135.autocomplete_missing, s136.autocomplete_missing, s137.autocomplete_missing, s138.autocomplete_missing, s157.autocomplete_missing, s158.autocomplete_missing, s159.autocomplete_missing, s160.autocomplete_missing, s161.autocomplete_missing, s179.autocomplete_missing, s180.autocomplete_missing, s181.autocomplete_missing, s182.autocomplete_missing, s183.autocomplete_missing)
- `nav.real-links` on s14, s50, s73, s95, s117, s140, s163, s185 (s14.is_anchor, s50.is_anchor, s73.is_anchor, s95.is_anchor, s117.is_anchor, s140.is_anchor, s163.is_anchor, s185.is_anchor)
- `overlay.message-routing` on s39, s61, s62, s83, s84, s105, s106, s128, s129, s151, s152, s173, s174, s196, s197 (s39.toast_errors, s61.toast_errors, s62.toast_errors, s83.toast_errors, s84.toast_errors, s105.toast_errors, s106.toast_errors, s128.toast_errors, s129.toast_errors, s151.toast_errors, s152.toast_errors, s173.toast_errors, s174.toast_errors, s196.toast_errors, s197.toast_errors)
- `form.smart-defaults` on s49 (p.purpose)

## Considered and rejected

**cost-exceeds-gain**
- `type.three-text-levels` on s24: Firwood's screens carry only a title, one line of meta and a price; --ink and --soft already de-emphasise the area, sleeps and rating line, and a third level would have nothing to hold.
- `surface.theme-color-chrome` on s0: Firwood's header is the same white as the page and there is no dark theme, so the browser's default chrome already matches.
- `motion.tokens` on s0: Firwood has two transition durations (150 ms and 200 ms colour/shadow fades); a token file would be ceremony for that census.
- `list.empty-transition` on s37: Emptying Firwood's Saved list is not anyone's goal; the plain 'No saved cabins yet.' text is enough.
- `load.blur-up` on s28: Firwood's cabin pictures are small local SVG illustrations, not photographs over the network; once load.reserve-space holds their box there is little wait to fill.
- `undo.soft-delete` on s1: A saved cabin in Firwood is one heart tap away from being saved again; a trash view would be heavier than the thing it protects.
- `start.contextual-tips` on s0: Firwood is three screens with one form; the teaching line in the empty Saved list is the only tip it needs.

**evidence-thin**
- `type.text-box-trim` on s42: In the Firwood screenshots the Book and Remove labels sit centred in their pills; there is no visible low-sitting label to correct.
- `feedback.anti-flicker-guard` on s40: Firwood's GET routes answer straight from memory in server.mjs with no wait; load_ms=1500 reflects the crawl, not the data, and there is no loading indicator to guard.
- `load.skeleton-layout-true` on s63: Firwood's cabin and list JSON come from memory with no server wait; there is no measured 1 to 10 s load to cover, and prerender-on-intent already targets the cabin page's empty first paint.
- `load.wait-ladder` on s40: Firwood's GET routes return from memory; there is no field latency to choose an indicator from.

**no-surface**
- `type.stable-weight` on s14: Firwood's two nav links have no selected state and hover changes only the --mist background, so no weight ever changes.
- `layout.safe-areas` on s0: Firwood sets no viewport-fit=cover and has no fixed bars; the booking form turns static under 760 px, so the insets would be 0.
- `surface.image-edge-outline` on s28: Firwood's cabin pictures are saturated SVG illustrations that sit inside bordered cards or bordered saved rows; none bleed into the white page.
- `motion.reduced-motion-complete` on s0: Nothing in Firwood travels or scales: its two transitions are background and box-shadow fades, which reduced motion does not ask to remove.
- `form.paste-friendly` on s47: Firwood's name and email fields already allow paste and carry autocomplete=name and autocomplete=email; there are no identifiers to normalise.
- `undo.tiered-guard` on s1: Firwood's only destructive action is un-saving a cabin, which is fully reversible; there is no tier 2 or 3 action to grade.

**conflict**
- `surface.alpha-borders` on s59: Firwood has one white surface, and the bordered element is the Guests select, a control boundary that needs its measured #c9cfcc border for 3:1.
- `list.no-dead-zones` on s38: Firwood's cabins are separate bordered cards in a 24 px gap grid; the gap is the separation between cards, not a menu to scan.
- `feedback.press-scale` on s2: Firwood's Save hearts repeat on all eight cards; their acknowledgement is the instant glyph flip proposed under load.interaction-budget, and a scale on eight identical buttons is the uniform squish loupe flags.
- `feedback.confirm-on-control` on s42: Firwood's Book submit navigates to booking.html, whose 'You're booked' page is the confirmation.
- `gesture.hold-to-confirm` on s1: Removing a saved cabin in Firwood is reversible with one tap of the heart; undo, proposed for the Saved list, is the right guard, not a hold.
- `gesture.slide-to-confirm` on s1: Firwood's Remove is reversible and used with a pointer as often as touch; undo replaces any confirmation step.
- `surface.press-elevation` on s42: Firwood's Book button takes press-scale; one press language per button, and the flat ember pill has no raised resting state.
- `status.offline-queue` on s0: Firwood's write that matters is a dated booking, contested inventory that must not be queued offline; the heart alone would not justify an outbox.
- `load.optimistic` on s64: Firwood's booking POST can be refused with a 409 for contested dates; showing 'booked' before the server agrees would be a false done.
- `fl.mouse-spotlight` on s36: Firwood is a light theme with eight cards that already lift on hover, and its emphasis budget goes to the Save heart.
- `fl.card-flip` on s36: Firwood's cards open the cabin page on click; a back face would hide price or facts and add a second action to the same card.

**native-does-it**
- `gesture.keyboard-avoidance` on s48: Firwood's booking form turns position: static under 760 px and has no fixed bottom bar, so the browser's own scroll-into-view keeps the Email field visible; the Book button is reached by scrolling the page, as in the mobile screenshot.
- `form.typeable-dates` on s44: Firwood books near-term stays, the case where a picker-first field fits, and its native input type=date already accepts typed dates on desktop.
- `nav.back-restores` on s0: Firwood is a plain multi-page site with no unload listeners and no no-store header in server.mjs, so the browser's back-forward cache already restores the home grid and its scroll position.

**frequency**
- `load.stale-while-revalidate` on s40: Firwood is visited a few times a year and its nightly prices and availability should be fresh on each visit; there is no warm cache worth showing.

**register**
- `fl.magnetic-button` on s42: Firwood's Book button sits in a booking form on phones as often as desktops; pulling the button toward the cursor fights the visitor's aim in the one place they must hit it.
- `fl.border-glow` on s36: On Firwood's white page a coloured rim on the cabin cards would read as a selection state, and nothing here is selectable.

**withdrawn**
- `load.interaction-budget` on s0: Names the Save heart, but it is the same change as p12.
- `feedback.press-scale` on s42: Names the Book button, but p7 already changes it on the click frame.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.dark-rim-light`, `surface.hue-consistent-neutrals`, `surface.banding-avoidance`, `type.proximity-grouping`, `layout.container-queries`, `layout.logical-properties`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `start.permission-priming`, `form.save-status`, `form.forgiving-formats`, `load.long-job-survives`, `nav.peek-split-view`, `nav.remember-last-choice`, `overlay.selection-toolbar`, `notif.granular`, `notif.panel`, `fl.card-swipe-stack`, `fl.accordion-strips`, `fl.avatar-fan`, `motion.masked-reveal`

**deferred**
- `nav.cross-document-transitions` after nav.prerender-on-intent: Firwood's cabin page paints with #detail hidden until two fetches finish, so a crossfade today would fade into an empty page; once the cabin page is prerendered, a persistent-chrome crossfade can keep the Firwood header still.
- `nav.shared-element-expand` after nav.prerender-on-intent: Firwood's card illustration is the same picture as the cabin page hero, a strong anchor for the book-a-stay path, but the destination image is set by script after fetch; the morph needs the prerendered page so the hero exists at reveal.
- `undo.instead-of-confirm` after list.remove-collapse-undo: Firwood's Remove from saved is reversible (PUT /api/saved/:id); the undo-in-slot change adopted for the Saved list is this same change, so it ships there rather than twice.

## Ruled out by profile

- `start.sample-data`: needs trait:records
- `kbd.command-palette`: needs input:keyboard
- `list.keyboard-navigation`: needs input:keyboard
- `nav.recents-pins`: needs frequency>=weekly
- `status.conflict`: needs trait:multi-user
- `fl.liquid-fill`: needs register=expressive
- `fl.card-tilt`: needs register=expressive
- `fl.card-parallax`: needs register=expressive

## Scouted this run

Skipped: --offline.

## Fix first

- Motion with no prefers-reduced-motion handling (WCAG 2.3.3). A defect, not an upgrade: run loupe for the full defect review.

## Worth checking

- `type.text-box-trim`: In the Firwood screenshots the Book and Remove labels sit centred in their pills; there is no visible low-sitting label to correct.
- `feedback.anti-flicker-guard`: Firwood's GET routes answer straight from memory in server.mjs with no wait; load_ms=1500 reflects the crawl, not the data, and there is no loading indicator to guard.
- `load.skeleton-layout-true`: Firwood's cabin and list JSON come from memory with no server wait; there is no measured 1 to 10 s load to cover, and prerender-on-intent already targets the cabin page's empty first paint.
- `load.wait-ladder`: Firwood's GET routes return from memory; there is no field latency to choose an indicator from.

## Coverage

- Screens: u1 http://127.0.0.1:5302/index.html (driven), u2 http://127.0.0.1:5302/cabin.html?id=1 (driven), u3 http://127.0.0.1:5302/cabin.html?id=4 (driven), u4 http://127.0.0.1:5302/cabin.html?id=2 (driven), u5 http://127.0.0.1:5302/cabin.html?id=3 (driven), u6 http://127.0.0.1:5302/cabin.html?id=5 (driven), u7 http://127.0.0.1:5302/cabin.html?id=6 (driven), u8 http://127.0.0.1:5302/cabin.html?id=7 (driven)
- Packets answered: 8
- Changed by the reviewer: profile register utilitarian → balanced (set in the profile step)
- Assumptions: Nobody to ask: audience and frequency inferred from server.mjs (8 cabins, in-memory bookings) and the copy 'Cabins within three hours of home'. Register balanced, not utilitarian: serif headings (app.css h1-h3 Iowan Old Style), illustrated cabin photos and an ember CTA show a brand voice; the 'dense surfaces' count comes from repeating one booking form across 7 cabin pages. Dropped long-content: cabin pages are one photo, a 2-sentence blurb and four facts. Nothing is ruled out by the owner; no payment step exists, booking is a single POST.
- Scouting: skipped (--offline). Refute pass: not run.
- Requests held and aborted while probing: 8

## Offer

- Build first: load.reserve-space (s28). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
