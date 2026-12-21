# burnish report: Firwood · Cabins within three hours of home

Reviewed 2026-12-21 · 8 screen(s) · 203 surfaces · burnish 1

## Where it stands

*4 surface(s) were stated by the reviewer, not detected.*

Firwood is a calm, well-built three-page cabin booking site; most gains are in the booking flow, not looks. Do first: stop double bookings on the Book button (p8), make the first price shown the all-in total so the hero's 'every price includes cleaning' claim is true (p20), and replace the saved-list confirm dialog with Undo (p13). Then show taken nights and date clashes while the guest picks dates (p11, p19, p15). Fix first, outside this review (loupe's ground): the cabin page overflows horizontally on a 390px phone (u2-mobile), and every cabin page lists 'Wood stove, Dogs welcome, Self check-in' from hard-coded text in cabin.js whatever the cabin. Unverified: nothing was built or run beyond the scan; latency figures come from the fake API's fixed waits.

Already there: 3 foundation, 0 feel, 7 flow, 0 signature.

First three moves: **load.reserve-space** (s28); **type.tabular-nums** (s200); **layout.input-capability-queries** (s0).

## House rules

- **motion.** Firwood moves almost nothing: page swaps stay plain, prices and totals never animate, and hover only changes colour or shadow on devices that hover. *(from r45, r41, p4, r34)*
- **feedback and messages.** Every Firwood write answers on its own control at once (heart fills, Book reads 'Booking…'), and every failure says what failed, whether anything changed, and offers the next step in the region that failed. *(from p8, p16, p14, p17)*
- **forms.** The booker tells guests about taken nights and date mistakes as soon as the dates change and keeps everything typed; name and email are checked on submit, which focuses the first problem. *(from p11, p19, p15, p12, r51)*
- **lists and data.** Anything a guest can put back with one tap is removed at once with Undo in its own slot, never behind a confirm dialog; empty lists say how to fill them. *(from p13, p18, r52, r53)*
- **navigation and state.** Firwood stays a plain multi-page site with real links; speed comes from prerendering the likely next page and the back/forward cache, not client routing or transitions. *(from p7, r45, r46)*
- **loading.** Photo boxes are sized before the image arrives and lists show static card-shaped blocks while loading; no shimmer, no spinners for sub-second waits. *(from p6, p10, r55, r44)*
- **keyboard.** No shortcuts; keyboard users get the same paths as pointer users, with focus moved to Undo and to the first form error. *(from p12, p13)*
- **emphasis.** One flourish only: the pop when a cabin is saved. Book, cards and the booked page stay calm, and the price shown first is always the all-in total. *(from p21, r59, r60, p20)*

## Roadmap

### 1. Reserve space for media before it loads · adopt
- What: `load.reserve-space`, form `attributes` [none]
- Where: u1 article:nth-of-type(1) > img
- Because: Every Firwood cabin photo (cards, saved thumbnails, the detail and booking photos) is an img with no width, height or aspect-ratio, so the card text and booker jump when the SVGs arrive.
- Evidence: s28.reserved_space, p.platforms
- Cost: effort S; a11y: 1.4.10 boxes still reflow at 320px; risk: use the SVG viewBox ratio
- Grade: V · tier foundation · refute: stands
- Verify: Throttle to Slow 3G and load index.html: card titles do not move when photos load; Lighthouse CLS 0.

### 2. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `live-figures` [none]
- Where: [public/cabin.js:22](public/cabin.js#L22)
- Because: On Firwood's cabin page the stay, total and the 'Book 2 nights · £319' label recompute on every date change, and the right-aligned £ column shifts width as digits change.
- Evidence: p.purpose
- Cost: effort S; a11y: none; risk: check the system sans 1 and 7 still read well
- Grade: C · tier foundation · refute: stands
- Verify: Change the Leave date from 2 to 3 nights on cabin.html?id=1: the £ column in .sum keeps its right edge and digit widths stay equal.

### 3. Hover styles keyed to input, not width · adopt
- What: `layout.input-capability-queries`, form `gated-hover` [none]
- Where: [public/app.css:48](public/app.css#L48) (product)
- Because: Firwood has six ungated :hover rules, including the cabin card shadow lift and nav pills; on a phone tap the lifted shadow sticks on the card the guest just left.
- Evidence: s0.hover_gated, s0.hover_rules, p.input
- Cost: effort S; a11y: none; focus styles stay outside the query; risk: none
- Grade: V · tier foundation · refute: stands
- Verify: In touch emulation, tapping a cabin card and going back shows no lingering shadow; with a mouse the hover lift still appears.

### 4. Prerender the next page on intent · adopt
- What: `nav.prerender-on-intent`, form `prefetch-moderate` [none]
- Where: [public/index.html:7](public/index.html#L7) (product)
- Because: Firwood is a plain multi-page site whose next click from the cabin grid is almost always a cabin.html?id= page, a side-effect-free GET; a moderate speculation rule makes the detail page land ready.
- Evidence: p.platforms, p.purpose
- Cost: effort S; a11y: none; risk: exclude nothing: the site has no side-effect GET links; cabin.html still fetches its data client-side, so prerender rather than prefetch gains most
- Grade: V · tier foundation · support: speculation-rules limited availability (Chrome and Edge since 2023-01-10, Safari 2026-12-14, no Firefox), checked 2026-12-20 on webstatus.de · refute: stands
- Verify: In Chrome DevTools Application > Speculative loads, hovering a cabin card for 200ms shows cabin.html?id=N prerendered and the click shows it activated.

### 5. Balanced headings, pretty paragraphs · adopt
- What: `type.balance-pretty`, form `headings-balance` [none]
- Where: [public/index.html:6](public/index.html#L6) (u1 h1)
- Because: Firwood's long hero line 'Cabins within three hours of home' wraps unevenly at phone width and long cabin names like 'Lowmoor Shepherd's Hut' wrap on card titles; text-wrap: balance on h1-h3 evens them at no cost.
- Evidence: s16.balanced, p.purpose
- Cost: effort S; a11y: none; risk: none; unsupported browsers wrap normally
- Grade: V · tier foundation · support: text-wrap: pretty limited (Chrome 117, Safari 26, no Firefox); balance widely available; checked 2026-12-20 on webstatus.dev; fallback: norm · refute: stands
- Verify: At 390px the index h1 breaks into two lines of similar length; desktop is unchanged.

### 6. Pending state on click · adopt
- What: `feedback.instant-pending`, form `label-swap` [none]
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book-form)
- Because: Firwood's Book button shows nothing for the 700ms booking POST and stays pressable, so a guest can tap twice and send two bookings; the label should become 'Booking…' with its width locked and further presses ignored until the request settles.
- Evidence: s64.pending_state, p.frequency
- Cost: effort S; a11y: 4.1.3 announce the outcome once; keep focus on the button; risk: re-enable on every error path, including 409
- Grade: C · tier feel · refute: stands
- Verify: On cabin.html?id=6 with valid details, click Book twice fast: the label reads 'Booking…', only one POST /api/bookings is sent, and a 409 or network error re-enables the button.

### 7. Skeletons that match the content, handed off in place · adopt
- What: `load.skeleton-layout-true`, form `static-matched` [none]
- Where: [public/browse.js:63](public/browse.js#L63) (u1 body)
- Because: Firwood's 'All cabins' grid and Saved row stay blank until both API calls return (measured about 1.5s), so the page opens as a heading over white space; card-shaped blocks in --mist at the real card size let the guest see the layout at once.
- Evidence: s40.skeleton, s40.load_ms, p.frequency
- Cost: effort S; a11y: aria-busy on the list while loading; skeletons hidden from assistive tech; risk: blocks must match the card's photo ratio and info height or they shift on hand-off
- Grade: V · tier feel · depends on load.reserve-space · refute: stands
- Verify: Throttle the network and load index.html: eight card-shaped blocks appear in the grid and are replaced in place with no shift in card positions.

### 8. Show the total price from the first price · adapt
- What: `trust.all-in-price`, form `total-first` [none], adapted: Cabin cards and the booker's rate line show the all-in price for the default two-night stay including the mandatory cleaning and linen fee (for example 'From £319 for 2 nights, cleaning included'), with the nightly rate as secondary text; the booker keeps its breakdown below the total.
- Where: [public/browse.js:16](public/browse.js#L16) (product)
- Because: Firwood's hero promises 'Every price includes cleaning and linen', yet every card and the booker's headline show the bare nightly rate (Fernhollow £142) and a mandatory £35-55 cleaning fee appears only in the booker's summary; for a UK lodging site the CMA guidance requires the total in the invitation to purchase, and the page contradicts its own claim.
- Evidence: p.purpose, p.audience
- Cost: effort S; a11y: 1.3.1 breakdown associated with the total; risk: wording must state the nights assumed; legal review of the final wording is the owner's
- Grade: LAW · tier flow · refute: stands
- Verify: On index.html each card's main price equals nightly x 2 + that cabin's cleaning fee and matches the booker's Total for the default dates; the hero claim is true of every price shown.

### 9. Undo instead of confirm · adopt
- What: `undo.instead-of-confirm`, form `undo-inline` [none]
- Where: u1 li:nth-of-type(1) > button
- Because: Firwood's saved-list Remove opens a window.confirm() for an action the guest can reverse with one tap on the heart; removing at once and leaving 'Removed Hazel Rest. Undo' in the row's slot guards the same mistake without a modal.
- Evidence: s1.confirm, s1.restore_path, p.frequency
- Cost: effort S; a11y: 4.1.3 role=status for 'Removed'; focus moves to Undo; risk: the DELETE has no catch today; a failed remove must restore the row and say so
- Grade: V · tier flow · refute: stands
- Verify: Click Remove on Fernhollow: no dialog appears, the slot reads 'Removed Fernhollow. Undo'; Undo sends PUT /api/saved/1 and the row and heart come back. With the network offline, Remove restores the row with an error.

### 10. Validate on leave, clear on fix · adapt
- What: `form.validation-timing`, form `blur-then-live` [none], adapted: Only the two date fields validate live: on change of Arrive or Leave, Firwood runs its existing datesProblem() against the booked ranges it already fetched and shows the message under the dates; name and email stay on submit, since they are empty on a first pass.
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book-form)
- Because: Firwood's booker checks the dates against already-booked nights only when Book is pressed, after the guest has typed name and email; the clash ('Someone is staying Fri 15 Jan to Mon 18 Jan') is known the moment the dates change, because cabin.js already holds the booked list.
- Evidence: s49.validates_on, p.audience, p.frequency
- Cost: effort S; a11y: 3.3.1 message tied to the date fields with aria-describedby; announce politely, do not move focus; risk: clear the message as soon as the dates no longer clash
- Grade: R · tier flow · refute: stands
- Verify: On cabin.html?id=1 set Arrive 2027-01-16 and Leave 2027-01-19: the clash message appears under the dates without pressing Book, and disappears when Arrive is moved to 2027-01-18.

### 11. Recoverable error message · adapt
- What: `status.recoverable-error`, form `field-error` [none], adapted: On a 409 from POST /api/bookings, Firwood refetches /api/cabins/{id}/booked, shows the clash under the dates using the existing datesProblem() wording, and keeps every field the guest typed.
- Where: [public/cabin.html:43](public/cabin.html#L43) (u2 #book-err)
- Because: Firwood's 409 message ('Those dates were just booked by someone else. Pick other dates and try again.') sits under Book and the page's booked list is stale, so the next pick can clash again; refreshing the list and naming the taken nights at the dates fixes the loop.
- Evidence: s49.validates_on, p.audience
- Cost: effort S; a11y: message tied to the date fields; focus moves to Arrive; risk: none
- Grade: V · tier flow · depends on form.validation-timing · refute: stands
- Verify: Book Fernhollow for given dates in one tab, then try the same dates in a second tab: the second shows the taken nights under the dates, and moving Arrive past them clears it.

### 12. Focus the first error on submit · adopt
- What: `form.focus-first-error`, form `focus-field` [none]
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book-form)
- Because: When a Firwood booking is refused for missing dates, name or email, cabin.js only writes text into #dates-err or #book-err, which on a phone sits below the fold under the Book button; focusing the first problem field takes the guest to it and reads the message.
- Evidence: s49.validates_on, p.input, p.audience
- Cost: effort S; a11y: 3.3.1, 4.1.2 aria-invalid and aria-describedby on the field; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Press Book with the name empty: focus lands in 'Your name' and a screen reader reads the 'Add your name' message.

### 13. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: [public/booking.html:18](public/booking.html#L18) (u2 #load-error)
- Because: When a Firwood cabin page fails to load, cabin.js prints only 'Something went wrong.' with no retry and no way back, even for an unknown id; it should say the cabin could not be loaded, tell a 404 apart ('We can't find that cabin'), and offer Try again and a link to all cabins, as browse.js already does.
- Evidence: s61.error_generic, s61.error_retry, p.audience
- Cost: effort S; a11y: role=alert already present; the Retry is a real button; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Open cabin.html?id=99: the message names the missing cabin and links to all cabins; block /api/cabins/1 and open cabin.html?id=1: a Try again button reloads the data.

### 14. Optimistic update with visible rollback · adopt
- What: `load.optimistic`, form `local-optimistic` [none]
- Where: u1 article:nth-of-type(1) > button
- Because: Saving a cabin is one of Firwood's two core verbs, and the heart waits about 250ms for PUT /api/saved before it fills; flipping it at once and rolling back with the existing 'We couldn't update your saved cabins' alert on failure makes the save feel immediate, and the server almost never refuses it.
- Evidence: s41.optimistic, s41.pending_state, p.core_verbs
- Cost: effort S; a11y: aria-pressed updates at once; rollback announced through the existing role=alert; risk: ignore a second tap while the request is in flight, or queue the latest state
- Grade: C · tier flow · refute: stands
- Verify: Throttle to Slow 3G and tap the heart on Owl Lodge: it fills on the tap; with the server stopped it reverts and the alert appears.

### 15. Degrade by region, not by page · adopt
- What: `load.degraded-partial`, form `region-error` [none]
- Where: [public/browse.js:63](public/browse.js#L63) (product)
- Because: Firwood's index loads /api/cabins and /api/saved in one Promise.all, so a failed saved-list call hides all eight cabins behind 'We couldn't load the cabins'; loading them separately lets the grid render and the Saved row show its own short error with Retry.
- Evidence: p.purpose, p.audience
- Cost: effort S; a11y: each region's error in its own role=alert; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Block /api/saved and load index.html: all eight cabin cards render and the Saved section alone shows an error with Try again.

### 16. Teaching empty state · adopt
- What: `start.teaching-empty`, form `pull-tip` [none]
- Where: [public/booking.html:14](public/booking.html#L14) (u1 #saved)
- Because: Firwood's empty Saved row says only 'No saved cabins yet.' while the way to fill it is the heart on each cabin photo; 'Tap the heart on a cabin to keep it here' teaches that in place.
- Evidence: s37.empty_state, p.audience
- Cost: effort S; a11y: none; risk: do not show it while the list is still loading
- Grade: V · tier flow · refute: stands
- Verify: Remove both saved cabins: the Saved row reads the heart tip; on first load it does not flash before data arrives.

### 17. Like pop with haptic · adopt
- What: `fl.like-pop`, form `pop` [micro]
- Where: u1 article:nth-of-type(1) > button
- Because: Saving a cabin is one of Firwood's two core verbs and the heart on each cabin photo is its only control; a single short overshoot when the heart fills (not on unsave) marks the save on a warm, illustrated browse page, and Firwood's one signature belongs here rather than on the Book button, where the guest is handing over money.
- Evidence: p.core_verbs, s2.transition, p.input
- Cost: effort S; a11y: 2.3.3 swap form under prefers-reduced-motion; aria-pressed unchanged; risk: no vibration (Safari lacks it); pop only on save, never on unsave
- Grade: S · tier signature · depends on load.optimistic · support: Vibration API limited (Chrome, Edge, Chrome Android; no Safari or Firefox), checked 2026-12-20 on webstatus.dev; fallback: the pop form with · refute: stands
- Verify: Tap the heart on Stonecrop: it fills and pops once within about 200ms; tapping again empties it with no pop; with reduced motion on it simply fills.

## Off catalogue

### 1. The booker lists the cabin's already-taken nights next to the date fields and ke · adopt
- What: The booker lists the cabin's already-taken nights next to the date fields and keeps Leave's minimum one day after Arrive, so guests pick free dates first time.
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book-form)
- Because: Firwood's cabin.js already fetches /api/cabins/{id}/booked but shows it only as an error after a clash; Fernhollow is taken 15-18 Jan and nothing on the page says so, and Leave can be set before Arrive.
- Evidence: s49.validates_on, p.audience, p.core_verbs
- Cost: effort S; a11y: plain text list under the dates, tied with aria-describedby; risk: list only future ranges
- Grade: J · tier flow · refute: stands
- Verify: On cabin.html?id=1 the booker shows 'Taken: Fri 15 Jan to Mon 18 Jan' under the dates; setting Arrive to 20 Jan makes the earliest Leave 21 Jan.

- Avoid when: Cabins with many bookings, where a list grows long and a calendar with blocked days is the right form; never hide the typed date inputs.

## Already there

- `type.line-height-by-size` on s16 (p.purpose)
- `type.tracking-by-size` on s16 (p.register)
- `i18n.locale-format` on s54 (p.audience)
- `form.submit-stays-enabled` on s49, s72, s94, s116, s139, s162, s184 (s49.disabled_until_valid, s72.disabled_until_valid, s94.disabled_until_valid, s116.disabled_until_valid, s139.disabled_until_valid, s162.disabled_until_valid, s184.disabled_until_valid)
- `form.autocomplete-tokens` on s44, s45, s46, s47, s48, s67, s68, s69, s70, s71, s89, s90, s91, s92, s93, s111, s112, s113, s114, s115, s134, s135, s136, s137, s138, s157, s158, s159, s160, s161, s179, s180, s181, s182, s183 (s44.autocomplete_missing, s45.autocomplete_missing, s46.autocomplete_missing, s47.autocomplete_missing, s48.autocomplete_missing, s67.autocomplete_missing, s68.autocomplete_missing, s69.autocomplete_missing, s70.autocomplete_missing, s71.autocomplete_missing, s89.autocomplete_missing, s90.autocomplete_missing, s91.autocomplete_missing, s92.autocomplete_missing, s93.autocomplete_missing, s111.autocomplete_missing, s112.autocomplete_missing, s113.autocomplete_missing, s114.autocomplete_missing, s115.autocomplete_missing, s134.autocomplete_missing, s135.autocomplete_missing, s136.autocomplete_missing, s137.autocomplete_missing, s138.autocomplete_missing, s157.autocomplete_missing, s158.autocomplete_missing, s159.autocomplete_missing, s160.autocomplete_missing, s161.autocomplete_missing, s179.autocomplete_missing, s180.autocomplete_missing, s181.autocomplete_missing, s182.autocomplete_missing, s183.autocomplete_missing)
- `nav.real-links` on s14, s50, s73, s95, s117, s140, s163, s185 (s14.is_anchor, s50.is_anchor, s73.is_anchor, s95.is_anchor, s117.is_anchor, s140.is_anchor, s163.is_anchor, s185.is_anchor)
- `overlay.message-routing` on s39, s61, s62, s83, s84, s105, s106, s128, s129, s151, s152, s173, s174, s196, s197 (s39.toast_errors, s61.toast_errors, s62.toast_errors, s83.toast_errors, s84.toast_errors, s105.toast_errors, s106.toast_errors, s128.toast_errors, s129.toast_errors, s151.toast_errors, s152.toast_errors, s173.toast_errors, s174.toast_errors, s196.toast_errors, s197.toast_errors)
- `form.name-fields` on s47 (s47.autocomplete_missing)
- `form.smart-defaults` on s49 (p.purpose)
- `nav.back-restores` on s0 (p.traits)

## Considered and rejected

**evidence-thin**
- `type.hierarchy-roles` on s16: Firwood's type already has one role per size: the serif h1 at clamp(32-52px), section h2 26px, card h3 21px and 17px body, and the screenshots show a clear first stop on every page.
- `type.three-text-levels` on s24: Firwood already de-emphasises card meta, the lede and summary labels with --soft against --ink; nothing in the screenshots competes with primary labels.
- `type.proximity-grouping` on s24: Firwood's cabin cards are click targets whose box marks the hit area (the Avoid), and the hero and detail spacing already reads as grouped; the cramped saved cards are a width problem handled under container queries.
- `type.text-box-trim` on s42: In the Firwood screenshots the Book, Remove and fact-pill labels already sit optically centred; nothing to correct.
- `surface.layered-shadows` on s201: Firwood's booker shadow is a soft 8% ink shadow that reads as gently raised in u2-desktop, not pasted on; layering it changes little on a light page with one raised card.
- `surface.image-edge-outline` on s28: Firwood's cabin pictures are SVG illustrations framed by the card border and their skies are saturated, so no edge bleeds into the white page.
- `surface.theme-color-chrome` on s0: Firwood's header is the same white as the page, so the default browser chrome already blends; the block fits non-white headers.
- `motion.reduced-motion-complete` on s0: Firwood's only motion is a background-colour and shadow fade on hover; nothing travels, scales or parallaxes, so reduced motion has nothing to replace.
- `feedback.confirm-on-control` on s42: A successful Firwood booking navigates straight to the 'You're booked' page, which is the confirmation; a check on the Book button would never be seen.
- `list.swipe-actions` on s37: Firwood's saved list holds a handful of cabins, each with a visible Remove button; a swipe gesture adds a hidden route to a two-row list.
- `load.blur-up` on s28: Firwood's cabin pictures are small same-origin SVG illustrations that arrive with the page; reserving their space fixes the jump, and a blurred placeholder has nothing slow to cover.
- `surface.press-elevation` on s42: Firwood's cabin cards already lift with a shadow on hover and the Book button signals press by colour; a sink adds a second press language beside it.
- `form.paste-friendly` on s48: Firwood's booking fields block no paste and contain no identifier that needs cleaning; name and email accept pasted text as is.
- `undo.tiered-guard` on s1: Firwood has one destructive action, removing a saved cabin, and it is fully reversible; there are no tiers to grade.
- `load.stale-while-revalidate` on s40: Guests open Firwood a few times a year; there is rarely a cached list worth showing, and the skeleton covers the 1.5s first load.
- `start.contextual-tips` on s0: Firwood is three simple pages with labelled controls; beyond the empty-Saved hint there is nothing a tip would explain.

**no-surface**
- `type.stable-weight` on s14: Firwood's two nav links have no selected state at all and hover changes only the background, so no weight change exists.
- `layout.safe-areas` on s0: Firwood has no viewport-fit=cover and no fixed or sticky bottom bar on phones (the booker goes static under 760px), so the insets are zero.
- `surface.overscroll-canvas-match` on s0: Firwood's header, page and bottom are all --paper white, so overscroll shows the same colour.

**conflict**
- `surface.alpha-borders` on s59: The bordered surfaces here are Firwood's guest select and date inputs, which are control boundaries that must keep a measured 3:1 edge (the block's Avoid).
- `list.no-dead-zones` on s38: Firwood's cabin grid and saved list are deliberately separate cards with their own borders and buttons; the gaps separate the targets (the block's Avoid).
- `gesture.hold-to-confirm` on s1: Removing a Firwood saved cabin is reversible with one tap on the heart; hold-to-confirm is for the irreversible, and Undo replaces the guard here.
- `gesture.slide-to-confirm` on s1: Removing a Firwood saved cabin is reversible; a slide gesture is heavier than the Undo that replaces window.confirm().
- `status.offline-queue` on s0: Firwood books contested nights; queuing a booking offline is the stock-reservation case the block's Avoid rules out.
- `load.wait-ladder` on s40: Firwood's only waits are page loads of about 1.5s, which the adopted layout-matched skeleton already covers; a separate ladder adds nothing.
- `load.optimistic` on s64: A Firwood booking is a contested, money-bearing write that the server refuses with 409; showing it as done before the server agrees is the harm the block's Avoid names.
- `fl.card-flip` on s36: A Firwood card already links its whole area to the cabin page; flipping it would hide the price and compete with that navigation.

**cost-exceeds-gain**
- `motion.tokens` on s0: Firwood has two transitions in total (150ms background, 200ms card shadow); a token file for two values is the ceremony the block's Avoid names.
- `feedback.press-scale` on s42: Firwood's Book button already darkens to --ember-dark on hover, and what it lacks is a pending state during the 700ms booking POST, not a squish; scaling it adds motion without fixing that.
- `feedback.number-roll` on s200: Firwood's total changes only when a guest picks new dates; rolling a money figure adds motion where the guest needs to read the price, and tabular figures already stop the jitter.
- `list.empty-transition` on s37: With undo-in-slot on Firwood's saved list, the last removal leaves the Undo line first, and the plain 'No saved cabins yet.' swap after it needs no sequenced motion.
- `nav.shared-element-expand` on s36: On Firwood, the cabin detail photo only gets its src after the API returns, so a card-photo morph would land on an empty box; the root crossfade covers the route without that work.
- `undo.soft-delete` on s1: A removed Firwood saved cabin is still in the 'All cabins' grid one heart-tap away; a Trash view would duplicate that.

**native-does-it**
- `form.customizable-select` on s46: Firwood's guests select holds two to six plain options and is already styled to match the date inputs; base-select would cost phone guests the OS picker (leave-native).
- `gesture.keyboard-avoidance` on s47: Firwood's booker has no fixed bottom bar on phones (it goes position: static under 760px), so the browser's own scroll-into-view keeps the name and email fields visible.
- `form.typeable-dates` on s44: Firwood uses native date inputs, which are typeable in every engine and open a calendar for near weekend dates, the picker-first case the block's Avoid keeps for bookings.

**frequency**
- `nav.cross-document-transitions` on s0: The engine reads Firwood's page navigation as a constant product-wide surface, where the gate allows no motion; every browse-to-cabin click stays a plain swap.

**register**
- `fl.magnetic-button` on s42: Firwood's one signature goes to the save heart; a Book button that drifts toward the cursor is play on the step where the guest commits money.
- `fl.mouse-spotlight` on s36: Firwood's cabin cards are not a core-verb surface and the signature budget is spent on the heart; a cursor spotlight over the cabin illustrations adds nothing a guest needs.
- `feedback.rare-delight` on s202: Firwood's booked page is not a core-verb surface under the balanced budget, which is spent on the heart; the page already celebrates without motion with the cabin photo and 'You're booked, Sam', the still-celebration form.
- `motion.masked-reveal` on s202: Firwood's balanced register allows one signature and it goes to saving a cabin; the booked page's photo and headline already arrive with the page.

**trend**
- `fl.border-glow` on s36: A glowing border on Firwood's calm, paper-white cabin cards would read as a template flourish at odds with the serif, illustrated style.

**withdrawn**
- `list.remove-collapse-undo` on s37: Duplicates p13 (undo in the removed row's slot).

**refuted**
- `layout.container-queries` on s0: Firwood's saved card only ever renders in the one Saved grid (no sidebar or second region), so its cramped desktop width is a grid minmax issue and the Avoid 'components never move between regions' holds.
- `surface.color-scheme` on s203: Firwood is light-only with no dark theme or dark sections, so nothing matches the Fit, and its date pickers already render light by default without a declaration.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.hue-consistent-neutrals`, `surface.banding-avoidance`, `layout.logical-properties`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `start.permission-priming`, `form.save-status`, `form.forgiving-formats`, `load.long-job-survives`, `nav.peek-split-view`, `nav.remember-last-choice`, `overlay.selection-toolbar`, `notif.granular`, `notif.panel`, `fl.card-swipe-stack`, `fl.accordion-strips`, `fl.avatar-fan`

**deferred**
- `load.interaction-budget` after feedback.instant-pending, load.optimistic: Firwood's two slow acknowledgements (the heart's 250ms wait and the Book button's silent 700ms POST) are judged surface by surface in the feel and flow steps; a product-wide budget waits on those.
- `feedback.instant-pending` after load.optimistic: Firwood's heart is better served by flipping at once and rolling back on failure; a pending state there waits on the optimistic verdict.
- `feedback.anti-flicker-guard` after load.skeleton-layout-true: Firwood shows no loading indicator on the cabin grid yet, so the show-delay and minimum-visible guard waits on the skeleton.

## Ruled out by profile

- `start.sample-data`: needs trait:records
- `start.checklist`: needs trait:setup
- `start.defaults-postpone`: needs trait:setup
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

- `type.hierarchy-roles`: Firwood's type already has one role per size: the serif h1 at clamp(32-52px), section h2 26px, card h3 21px and 17px body, and the screenshots show a clear first stop on every page.
- `type.three-text-levels`: Firwood already de-emphasises card meta, the lede and summary labels with --soft against --ink; nothing in the screenshots competes with primary labels.
- `type.proximity-grouping`: Firwood's cabin cards are click targets whose box marks the hit area (the Avoid), and the hero and detail spacing already reads as grouped; the cramped saved cards are a width problem handled under container queries.
- `type.text-box-trim`: In the Firwood screenshots the Book, Remove and fact-pill labels already sit optically centred; nothing to correct.
- `surface.layered-shadows`: Firwood's booker shadow is a soft 8% ink shadow that reads as gently raised in u2-desktop, not pasted on; layering it changes little on a light page with one raised card.
- `surface.image-edge-outline`: Firwood's cabin pictures are SVG illustrations framed by the card border and their skies are saturated, so no edge bleeds into the white page.
- `surface.theme-color-chrome`: Firwood's header is the same white as the page, so the default browser chrome already blends; the block fits non-white headers.
- `motion.reduced-motion-complete`: Firwood's only motion is a background-colour and shadow fade on hover; nothing travels, scales or parallaxes, so reduced motion has nothing to replace.
- `feedback.confirm-on-control`: A successful Firwood booking navigates straight to the 'You're booked' page, which is the confirmation; a check on the Book button would never be seen.
- `list.swipe-actions`: Firwood's saved list holds a handful of cabins, each with a visible Remove button; a swipe gesture adds a hidden route to a two-row list.
- `load.blur-up`: Firwood's cabin pictures are small same-origin SVG illustrations that arrive with the page; reserving their space fixes the jump, and a blurred placeholder has nothing slow to cover.
- `surface.press-elevation`: Firwood's cabin cards already lift with a shadow on hover and the Book button signals press by colour; a sink adds a second press language beside it.
- `form.paste-friendly`: Firwood's booking fields block no paste and contain no identifier that needs cleaning; name and email accept pasted text as is.
- `undo.tiered-guard`: Firwood has one destructive action, removing a saved cabin, and it is fully reversible; there are no tiers to grade.
- `load.stale-while-revalidate`: Guests open Firwood a few times a year; there is rarely a cached list worth showing, and the skeleton covers the 1.5s first load.
- `start.contextual-tips`: Firwood is three simple pages with labelled controls; beyond the empty-Saved hint there is nothing a tip would explain.

## Coverage

- Screens: u1 http://127.0.0.1:5302/index.html (driven), u2 http://127.0.0.1:5302/cabin.html?id=1 (driven), u3 http://127.0.0.1:5302/cabin.html?id=4 (driven), u4 http://127.0.0.1:5302/cabin.html?id=2 (driven), u5 http://127.0.0.1:5302/cabin.html?id=3 (driven), u6 http://127.0.0.1:5302/cabin.html?id=5 (driven), u7 http://127.0.0.1:5302/cabin.html?id=6 (driven), u8 http://127.0.0.1:5302/cabin.html?id=7 (driven)
- Packets answered: 10
- Changed by the reviewer: profile register utilitarian → balanced (set in the profile step)
- Assumptions: No .burnish.md and nobody to ask: register set to balanced from the serif headings, illustrated cabins and warm copy, not utilitarian Product frequency monthly at most (daily was the draft): rentals are booked a few times a year Core verbs are booking (Book button) and saving (heart); browsing leads into both Nothing is ruled out
- Scouting: skipped (--offline). Refute pass: {"stands":18,"falls":2,"unsure":0}.
- Requests held and aborted while probing: 8

## Offer

- Build first: load.reserve-space (s28). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
