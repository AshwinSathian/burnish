# burnish report: Firwood · Cabins within three hours of home

Reviewed 2026-12-20 · 8 screen(s) · 199 surfaces · burnish 1

## Where it stands

Firwood is a small, well-made cabin booking site whose problems are trust and the booking path, not looks. Its top fix is a pricing one: the hero promises that every price includes cleaning and linen, yet cards and the cabin page show nightly rates without the £35-£55 cleaning fee. Next, the Book button stays live during the 700 ms request, so a double tap can send two bookings; date clashes surface only after submit; and errors on mobile land off-screen. The remaining rows are small: an optimistic Save heart, Undo instead of a confirm dialog on Saved, per-region loading, reserved image space, gated hover, prerendered cabin pages, balanced headings, a press scale on Book and one heart pop as the single flourish. Most catalogued motion and decoration was rejected for this balanced, occasional-use site.

Already there: 3 foundation, 0 feel, 6 flow, 0 signature.

First three moves: **load.reserve-space** (s28); **layout.input-capability-queries** (s0); **nav.prerender-on-intent** (s0).

## House rules

- **motion.** Firwood moves only on its two core verbs: the Book press (p6) and the Save heart pop (p16). Header, nav and page navigation stay still, and nothing travels under reduced motion. *(from p6, p16, r46, r47, r35, r36)*
- **feedback and messages.** Every control answers in the next frame: the heart flips optimistically and rolls back with the existing alert, and Book switches to 'Booking…' until the server replies. Failures say what failed and whether the guest was charged, with Try again. *(from p12, p7, p11, r42, r58)*
- **forms.** The booking form checks dates against booked ranges as soon as they change, focuses the first problem on submit, and keeps native date pickers and the existing Friday-for-two-nights defaults. *(from p9, p10, r52, r51)*
- **lists and data.** Saved is a personal, reversible list: no confirm dialogs, Undo in the row's own slot, and an empty state that teaches the heart. Prices shown anywhere include the mandatory cleaning fee or say plainly that they do not. *(from p8, p14, p15, r53, r54, r55)*
- **navigation and state.** Firwood stays a plain multi-page site: Back relies on bfcache, the next cabin page is prerendered on pointer down, and no SPA router or page transitions are added. *(from p5, r46, r47, r11)*
- **loading.** Reserve every picture's box, render each region from its own request so one failure does not blank the page, and add no skeletons or spinners for these sub-second JSON loads. *(from p3, p13, r41, r44, r45, r57)*
- **keyboard.** Firwood has no shortcuts; keyboard users get the same paths as pointer users, with focus moved to Undo after a removal and to the first invalid field after a failed booking. *(from p8, p10, r38)*
- **emphasis.** Ember is reserved for the Book button and the saved heart; one heading per screen holds the top size, and no glows, spotlights or gradient rims are added to the cards. *(from p1, p16, r27, r28)*

## Roadmap

### 1. Reserve space for media before it loads · adopt
- What: `load.reserve-space`, form `attributes` [none]
- Where: u1 article:nth-of-type(1) > img
- Because: Firwood's card pictures are lazy-loaded with no width or height (browse.js:13) and the cabin page sets its photo src from JS (cabin.js:60), so the card text and the cabin title jump down as each illustration arrives.
- Evidence: s28.reserved_space, p.platforms
- Cost: effort S; a11y: none; risk: the eight SVGs must share one intrinsic ratio, or each needs its own
- Grade: V · tier foundation
- Verify: With network throttled to Slow 3G, the index grid and the cabin title do not shift when the pictures load; Lighthouse CLS stays at 0.

### 2. Hover styles keyed to input, not width · adopt
- What: `layout.input-capability-queries`, form `gated-hover` [none]
- Where: product
- Because: Firwood's cabin cards lift with a shadow on :hover and the heart, nav and buttons change background (six hover rules, none gated); on phones a tap leaves the card shadow stuck while the cabin page loads.
- Evidence: s0.hover_rules, s0.hover_gated, p.input
- Cost: effort S; a11y: none; focus styles stay outside the query; risk: touch laptops report hover and keep the styles, which is fine
- Grade: V · tier foundation
- Verify: In device emulation with touch, tapping a cabin card shows no shadow; with a mouse the shadow still appears on hover.

### 3. Prerender the next page on intent · adopt
- What: `nav.prerender-on-intent`, form `prerender-conservative` [none]
- Where: product
- Because: Firwood's main path is grid card to cabin.html?id=, a GET page that then fetches the cabin and its booked dates before showing anything (cabin.js:51-74); prerendering on pointer down lets the detail arrive already filled.
- Evidence: p.platforms, p.purpose
- Cost: effort S; a11y: no visible change; risk: the prerendered page computes default dates at prerender time; harmless because it is the same day
- Grade: V · tier foundation · support: speculation-rules limited availability (Chrome and Edge since 2023-01-10, Safari 2026-12-14, no Firefox), checked 2026-12-20 on webstatus.de
- Verify: In Chrome DevTools Application > Speculative loads, pressing a cabin card shows the cabin page prerendered and the click activates it with no blank detail.

### 4. Balanced headings, pretty paragraphs · adopt
- What: `type.balance-pretty`, form `headings-balance` [none]
- Where: [public/index.html:6](public/index.html#L6) (u1 h1)
- Because: Firwood's hero line 'Cabins within three hours of home' and long cabin names such as 'Lowmoor Shepherd's Hut' wrap onto two lines on phones, and the Saved list breaks 'Hazel Rest' across lines; balancing h1-h3 evens those breaks.
- Evidence: s16.balanced, p.purpose
- Cost: effort S; a11y: none; risk: Chromium balances six lines or fewer; longer headings fall back to normal wrapping
- Grade: V · tier foundation · support: text-wrap: pretty limited (Chrome 117, Safari 26, no Firefox); balance widely available; checked 2026-12-20 on webstatus.dev; fallback: norm
- Verify: At 375 px width the index h1 and the Lowmoor card title split into lines of similar length, with no single-word last line.

### 5. Pending state on click · adopt
- What: `feedback.instant-pending`, form `label-swap` [none]
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book-form)
- Because: Firwood's booking submit waits 700 ms on POST /api/bookings (server.mjs:52) with the Book button still live, so a second tap can send a second booking for the same dates; on submit the button should read 'Booking…' at locked width and ignore further presses until the reply or the error.
- Evidence: s64.pending_state, s64.optimistic, p.core_verbs
- Cost: effort S; a11y: 4.1.3: the existing #book-err role=alert announces a failure; success navigates to the confirmation page; risk: the button must be re-enabled on every error path, including 409 date clashes
- Grade: C · tier feel
- Verify: With 2 s latency, clicking Book twice sends one POST /api/bookings; the button reads 'Booking…' until the confirmation page loads, and a 409 restores 'Book 2 nights · £…'.

### 6. Removed rows collapse, Undo restores in place · adapt
- What: `list.remove-collapse-undo`, form `undo-in-slot` [none], adapted: Replace the window.confirm() on Remove with an in-slot 'Removed Hazel Rest. Undo' row of the same height; Undo calls the existing PUT /api/saved/:id, so no new endpoint is needed.
- Where: [public/booking.html:14](public/booking.html#L14) (u1 #saved)
- Because: Removing a cabin from Firwood's Saved list asks a browser confirm() (browse.js:35) for an action that is fully reversible with one PUT; the confirm is friction on a trivial unsave and the instant removal shifts the next Saved card under the pointer.
- Evidence: s1.confirm, s1.restore_path, s37.count_in_container, p.frequency
- Cost: effort S; a11y: 4.1.3: announce 'Hazel Rest removed' in a status region; focus moves to Undo; 2.2.1: Undo does not time out; risk: the matching card heart must flip back when Undo restores
- Grade: S · tier feel
- Verify: Clicking Remove on a Saved cabin shows no browser dialog; the slot reads 'Removed <name>. Undo' at the same height; Undo puts the cabin back in the same position and its grid heart fills.

### 7. Press scale · adopt
- What: `feedback.press-scale`, form `scale-active` [micro]
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book)
- Because: Firwood's 'Book 2 nights · £319' button is the one filled ember control on each cabin page and is pressed once per booking; its only pressed cue today is the hover colour, so a 0.97 scale on :active acknowledges the press before the 700 ms booking request returns.
- Evidence: s42.press_feedback, s42.count_in_container, p.frequency
- Cost: effort S; a11y: 2.3.3: tint-only (--ember-dark on :active) under prefers-reduced-motion; risk: applied only to .btn.primary, not the Remove or heart buttons
- Grade: C · tier feel
- Verify: Holding the pointer on Book shrinks it to 0.97 at once and it returns on release; with reduced motion on, only the colour darkens.

### 8. Show the total price from the first price · adapt
- What: `trust.all-in-price`, form `total-first` [none], adapted: Firwood's fee is per stay, not per night, so show the cabin card and cabin rate as the default stay total ('£319 for 2 nights, cleaning included') with the per-night rate beneath, or include the cleaning fee in a per-night figure; either way the hero claim must match what the cards show.
- Where: product
- Because: Firwood's hero promises 'Every price includes cleaning and linen' (index.html:20), yet the cards and the cabin page show £142 a night and add a mandatory £35-£55 cleaning fee only in the booking summary (cabin.js:21-22); UK drip-pricing rules require mandatory fees in the first price shown.
- Evidence: p.purpose, p.audience
- Cost: effort S; a11y: none; risk: the card total depends on the default two-night stay; label the nights it assumes
- Grade: LAW · tier flow
- Verify: Every price on the index and cabin page either includes the cleaning fee or the hero copy no longer claims it does; the card figure for Fernhollow equals the summary total for the same nights (£319).

### 9. Validate on leave, clear on fix · adapt
- What: `form.validation-timing`, form `blur-then-live` [none], adapted: Run Firwood's existing datesProblem() on every change of Arrive or Leave (the form already listens for input to redraw the summary) and show its message in #dates-err at once; leave the name and email checks on submit.
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book-form)
- Because: On Firwood's cabin page a guest can pick dates that overlap a booked stay (for example 15-18 Jan at Fernhollow) and the summary happily shows a total; the 'Someone is staying…' clash only appears after pressing Book (cabin.js:36-42).
- Evidence: s49.validates_on, p.core_verbs, p.input
- Cost: effort S; a11y: 4.1.3: #dates-err should be a polite live region so the clash is announced on change; risk: none; the check is local against the already-fetched booked ranges
- Grade: R · tier flow
- Verify: On /cabin.html?id=1, choosing Arrive 16 Jan 2027 and Leave 17 Jan 2027 shows the clash message before Book is pressed, and choosing free dates clears it.

### 10. Focus the first error on submit · adopt
- What: `form.focus-first-error`, form `focus-field` [none]
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book-form)
- Because: On a phone Firwood's dates sit far above the Book button, so a date problem written to #dates-err on submit appears off-screen while the button looks inert; focusing the Arrive field (or the empty name or email) brings the message into view.
- Evidence: s49.validates_on, p.input
- Cost: effort S; a11y: 1.3.1/3.3.1: link #dates-err and #book-err to their fields with aria-describedby and set aria-invalid; risk: none
- Grade: V · tier flow
- Verify: At 375 px width, submitting with an empty name focuses Your name and the message is read; submitting with Leave before Arrive scrolls to and focuses Arrive.

### 11. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: [public/booking.html:18](public/booking.html#L18) (u2 #load-error)
- Because: If Firwood's cabin page fails to load it prints only 'Something went wrong.' with no retry (cabin.js:55), while the index already says what failed and offers Try again (browse.js:68-70); the cabin page should match that.
- Evidence: s61.error_generic, s61.error_retry
- Cost: effort S; a11y: 4.1.3: keep the existing role=alert container; risk: a 404 (no such cabin) needs a link back to the cabins rather than a retry
- Grade: V · tier flow
- Verify: With /api/cabins/1 blocked, the cabin page says it couldn't load the cabin and shows Try again, which reloads the detail when unblocked; /cabin.html?id=99 shows 'No such cabin' with a link to all cabins.

### 12. Degrade by region, not by page · adopt
- What: `load.degraded-partial`, form `region-error` [none]
- Where: product
- Because: Firwood's index fetches all cabins and the saved list in one Promise.all (browse.js:63), so a failure of /api/saved alone blanks the whole cabin grid; loading them separately lets the grid render and the Saved section say it couldn't load, with Try again.
- Evidence: p.purpose
- Cost: effort S; a11y: 4.1.3: the Saved region's error uses role=alert like the grid's; risk: the grid hearts take their state from /api/cabins, so they stay correct when only Saved fails
- Grade: V · tier flow
- Verify: With /api/saved blocked, the index still shows eight cabins and the Saved section shows an error with Try again.

### 13. Optimistic update with visible rollback · adopt
- What: `load.optimistic`, form `local-optimistic` [none]
- Where: u1 article:nth-of-type(1) > button
- Because: Firwood's Save heart is a private, reversible toggle that the server never rejects in practice; flipping it at once and restoring it with the existing 'We couldn't update your saved cabins' alert on failure is the mechanism behind the interaction-budget row.
- Evidence: s41.optimistic, s41.pending_state, p.core_verbs
- Cost: effort S; a11y: 4.1.3: the rollback is announced by the existing role=alert #load-alert; risk: rapid double taps must not race; ignore taps while a request for that cabin is in flight
- Grade: C · tier flow
- Verify: With the API blocked, tapping a heart fills it, then it empties and the alert text appears; with the API live it stays filled and the Saved list gains the cabin.

### 14. Teaching empty state · adopt
- What: `start.teaching-empty`, form `pull-tip` [none]
- Where: [public/booking.html:14](public/booking.html#L14) (u1 #saved)
- Because: Firwood's empty Saved list says only 'No saved cabins yet.' (browse.js:30); it is filled from the hearts on the cards below, so the line should teach that: 'Tap ♡ on a cabin to keep it here.'
- Evidence: s37.empty_state, p.audience
- Cost: effort S; a11y: the heart glyph in the text needs words beside it; risk: none
- Grade: V · tier flow
- Verify: After removing both saved cabins, the Saved section reads the tip naming the heart, with no button.

### 15. Like pop with haptic · adopt
- What: `fl.like-pop`, form `pop` [micro]
- Where: u1 article:nth-of-type(1) > button
- Because: Saving a cabin is one of Firwood's two core verbs and happens a handful of times per trip plan; when the ♡ fills to the ember ♥ it can overshoot to about 1.2 and settle in under 300 ms, the one flourish this balanced register allows, and none on unsave.
- Evidence: p.core_verbs, s2.count_in_container, s2.transition, p.input
- Cost: effort S; a11y: 2.3.3: under prefers-reduced-motion the heart swaps with no scale; 4.1.2: aria-pressed already set; risk: must run on the optimistic flip, not after the 250 ms reply
- Grade: S · tier signature · depends on load.optimistic · support: Vibration API limited (Chrome, Edge, Chrome Android; no Safari or Firefox), checked 2026-12-20 on webstatus.dev; fallback: the pop form with
- Verify: Tapping an empty heart fills it in ember with one quick overshoot on the same frame; tapping a filled heart empties it with no pop; with reduced motion on there is no scale.

## Off catalogue

None.

## Already there

- `type.line-height-by-size` on s16 (p.platforms)
- `type.tracking-by-size` on s16 (p.register)
- `i18n.locale-format` on s25 (p.audience)
- `form.submit-stays-enabled` on s49, s72, s94, s116, s139, s162, s184 (s49.disabled_until_valid, s72.disabled_until_valid, s94.disabled_until_valid, s116.disabled_until_valid, s139.disabled_until_valid, s162.disabled_until_valid, s184.disabled_until_valid)
- `form.autocomplete-tokens` on s44, s45, s46, s47, s48, s67, s68, s69, s70, s71, s89, s90, s91, s92, s93, s111, s112, s113, s114, s115, s134, s135, s136, s137, s138, s157, s158, s159, s160, s161, s179, s180, s181, s182, s183 (s44.autocomplete_missing, s45.autocomplete_missing, s46.autocomplete_missing, s47.autocomplete_missing, s48.autocomplete_missing, s67.autocomplete_missing, s68.autocomplete_missing, s69.autocomplete_missing, s70.autocomplete_missing, s71.autocomplete_missing, s89.autocomplete_missing, s90.autocomplete_missing, s91.autocomplete_missing, s92.autocomplete_missing, s93.autocomplete_missing, s111.autocomplete_missing, s112.autocomplete_missing, s113.autocomplete_missing, s114.autocomplete_missing, s115.autocomplete_missing, s134.autocomplete_missing, s135.autocomplete_missing, s136.autocomplete_missing, s137.autocomplete_missing, s138.autocomplete_missing, s157.autocomplete_missing, s158.autocomplete_missing, s159.autocomplete_missing, s160.autocomplete_missing, s161.autocomplete_missing, s179.autocomplete_missing, s180.autocomplete_missing, s181.autocomplete_missing, s182.autocomplete_missing, s183.autocomplete_missing)
- `nav.real-links` on s14, s50, s73, s95, s117, s140, s163, s185 (s14.is_anchor, s50.is_anchor, s73.is_anchor, s95.is_anchor, s117.is_anchor, s140.is_anchor, s163.is_anchor, s185.is_anchor)
- `overlay.message-routing` on s39, s61, s62, s83, s84, s105, s106, s128, s129, s151, s152, s173, s174, s196, s197 (s39.toast_errors, s61.toast_errors, s62.toast_errors, s83.toast_errors, s84.toast_errors, s105.toast_errors, s106.toast_errors, s128.toast_errors, s129.toast_errors, s151.toast_errors, s152.toast_errors, s173.toast_errors, s174.toast_errors, s196.toast_errors, s197.toast_errors)
- `form.smart-defaults` on s49 (p.purpose)
- `status.recoverable-error` on s39 (s39.error_retry, s39.error_generic)

## Considered and rejected

**evidence-thin**
- `type.hierarchy-roles` on s16: Firwood's screens already read in order: one serif h1 per page at clamp(32px, 6vw, 52px), h2 at 26 px, card h3 at 21 px and a 19 px grey lede (app.css:17-20, 33); the screenshots show no competing roles.
- `feedback.anti-flicker-guard` on s40: Firwood shows no loading indicator anywhere; its index and cabin data come from one small JSON call each, and there is no spinner whose flicker needs guarding.
- `load.skeleton-layout-true` on s63: Firwood's cabin and index data come from two small in-memory JSON responses each; nothing shows sub-second loads that would need geometry-matched skeletons, and NN/g advises none under 1 s.
- `load.wait-ladder` on s40: There is no field latency for Firwood, and its pages load two small JSON responses; nothing shows a wait long enough to choose an indicator for.

**cost-exceeds-gain**
- `type.three-text-levels` on s24: Firwood already separates metadata with two solid levels, --ink and --soft (area, sleeps and rating lines, summary labels); there is no hint or tertiary text that needs a third level.
- `type.text-box-trim` on s42: Firwood's buttons and fact pills use the system sans stack, whose labels already sit centred in the 52 px Book button and the Remove pills in the screenshots; trimming would change nothing visible.
- `surface.theme-color-chrome` on s0: Firwood's header is plain white on a white page with no dark theme, so the browser's default chrome already matches.
- `motion.tokens` on s0: Firwood has two transition durations in total (150 ms backgrounds, 200 ms card shadow); a token file for two values is ceremony.
- `motion.reduced-motion-complete` on s0: Nothing in Firwood travels or scales: its only motion is a 150 ms background colour change and a 200 ms shadow fade, which reduced-motion users are not asked to give up.
- `list.empty-transition` on s37: Emptying Firwood's Saved list is not a goal anyone works toward; the existing 'No saved cabins yet.' text replacing the last row is enough.
- `load.blur-up` on s28: Firwood's cabin pictures are small flat SVG illustrations that arrive whole; once space is reserved (load.reserve-space) a blurred preview would add bytes to show nothing new.
- `nav.shared-element-expand` on s36: A Firwood card photo cannot morph into the cabin page photo: that img gets its src from JS after two fetches (cabin.js:53-60), so the new page's snapshot has no photo to land on; it would also spend the balanced register's single flourish off the booking verb.
- `undo.tiered-guard` on s1: Firwood has one destructive action, unsaving a cabin, and it is tier 1 (reversible with a PUT); a tier system for one action is ceremony.
- `undo.soft-delete` on s1: An unsaved Firwood cabin is still in the All cabins grid one heart away; a trash view for saved cabins would hold nothing worth recovering.
- `start.contextual-tips` on s0: Firwood is three plain pages with a grid, a booking form and a confirmation; nothing needs a tip beyond the Saved empty-state line.

**no-surface**
- `type.stable-weight` on s14: Firwood's two nav links (Cabins, Saved) have no selected state and change only background on hover (app.css:30), so no weight change exists to fix.
- `form.paste-friendly` on s47: Firwood's name and email inputs block nothing and carry autocomplete=name and email (cabin.html:35-36); there are no codes or identifiers to normalise.
- `fl.card-flip` on s36: A Firwood card is not a two-sided object; its detail is the cabin page one click away.

**native-does-it**
- `layout.safe-areas` on s0: Firwood's viewport meta has no viewport-fit=cover and nothing is fixed to the screen edge (the booking card goes static under 760 px), so the browser already keeps content out of the notch.
- `gesture.keyboard-avoidance` on s48: On phones Firwood's booking card turns position: static (app.css:98) and nothing is fixed to the bottom, so the browser's own scroll-into-view keeps the focused name or email field visible; the Book button is one scroll below, not trapped under the keyboard.
- `form.typeable-dates` on s44: Firwood books near-term stays, where a picker-first native date input with min set to today is the right form (cabin.js:70), and desktop browsers already let people type into it.
- `nav.back-restores` on s0: Firwood's pages have no unload listeners and the server sends no Cache-Control: no-store, so Back from a cabin page already returns from bfcache to the same scroll in the grid.

**conflict**
- `surface.alpha-borders` on s59: The only bordered surface flagged is Firwood's guests select, a control boundary that must keep its measured #c9cfcc border; the page has one white surface, so alpha borders gain nothing.
- `surface.image-edge-outline` on s28: Firwood's cabin pictures are full-colour SVG illustrations inside bordered cards and Saved rows, with skies that never match the white page, so a hairline would draw a box the card already draws.
- `list.no-dead-zones` on s38: Firwood's cabin grid and Saved rows are deliberately separate bordered cards; the 24 px gap is what separates one cabin from the next.
- `feedback.press-scale` on s2: Firwood's Save heart sits eight times on the grid and gets an immediate glyph flip from the interaction-budget row; a scale on every heart would be the uniform squish kit.
- `feedback.instant-pending` on s41: The Firwood Save heart is handled optimistically by the load.interaction-budget row, so a pending state would contradict the heart already shown.
- `feedback.confirm-on-control` on s42: A successful Firwood booking navigates to booking.html, whose 'You're booked' page with the reference and calendar link is the confirmation; a check on the button would never be seen.
- `gesture.hold-to-confirm` on s1: Removing a Firwood saved cabin is reversible with a PUT, so undo (adopted on the Saved list) beats any guard.
- `gesture.slide-to-confirm` on s1: Firwood's Remove is a reversible pointer action on desktop and phone; a drag track would fail 2.5.7 and undo already covers it.
- `surface.press-elevation` on s42: Firwood's Book button already takes press-scale in this review, and the two must not run on one button; the cards already lift with a shadow on hover.
- `undo.instead-of-confirm` on s1: Replacing the window.confirm on Firwood's Saved Remove with an in-slot Undo is already the list.remove-collapse-undo row in this review; a second row would duplicate it.
- `status.offline-queue` on s0: Firwood's writes are bookings against live availability; queueing one offline would promise dates that someone else can take.
- `load.optimistic` on s64: A Firwood booking can fail with a 409 date clash and involves money; showing it as done before the server agrees would cause harm.
- `load.stale-while-revalidate` on s63: Firwood's cabin page shows booked dates and prices that must be current when booking; cached availability would mislead.

**frequency**
- `nav.cross-document-transitions` on s0: Firwood's header and nav appear on every page, so the product surface counts as constant and takes no motion; the cabin page also renders its detail only after two fetches, so a crossfade would fade into a blank page.

**register**
- `fl.magnetic-button` on s42: A Book button that chases the cursor would make Firwood's payment step feel like a toy; it also needs the one flourish budget already spent on the Save heart.

**trend**
- `fl.mouse-spotlight` on s36: Firwood's cabin cards are light, illustration-led cards on a white page; a cursor spotlight is a dark-SaaS trend that would fight the pictures and is not a core-verb surface.
- `fl.border-glow` on s36: Firwood's cards already lift with a soft shadow on hover; a gradient rim tracking the cursor is a trend look with no tie to booking or saving.

**withdrawn**
- `load.interaction-budget` on s0: It names the Firwood heart, but it is the same change as p12.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.dark-rim-light`, `surface.hue-consistent-neutrals`, `surface.banding-avoidance`, `type.proximity-grouping`, `layout.container-queries`, `layout.logical-properties`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `start.permission-priming`, `form.save-status`, `form.forgiving-formats`, `load.long-job-survives`, `nav.peek-split-view`, `nav.remember-last-choice`, `overlay.selection-toolbar`, `notif.granular`, `notif.panel`, `fl.card-swipe-stack`, `fl.accordion-strips`, `fl.avatar-fan`, `motion.masked-reveal`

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

- `type.hierarchy-roles`: Firwood's screens already read in order: one serif h1 per page at clamp(32px, 6vw, 52px), h2 at 26 px, card h3 at 21 px and a 19 px grey lede (app.css:17-20, 33); the screenshots show no competing roles.
- `feedback.anti-flicker-guard`: Firwood shows no loading indicator anywhere; its index and cabin data come from one small JSON call each, and there is no spinner whose flicker needs guarding.
- `load.skeleton-layout-true`: Firwood's cabin and index data come from two small in-memory JSON responses each; nothing shows sub-second loads that would need geometry-matched skeletons, and NN/g advises none under 1 s.
- `load.wait-ladder`: There is no field latency for Firwood, and its pages load two small JSON responses; nothing shows a wait long enough to choose an indicator for.

## Coverage

- Screens: u1 http://127.0.0.1:5303/index.html (driven), u2 http://127.0.0.1:5303/cabin.html?id=1 (driven), u3 http://127.0.0.1:5303/cabin.html?id=4 (driven), u4 http://127.0.0.1:5303/cabin.html?id=2 (driven), u5 http://127.0.0.1:5303/cabin.html?id=3 (driven), u6 http://127.0.0.1:5303/cabin.html?id=5 (driven), u7 http://127.0.0.1:5303/cabin.html?id=6 (driven), u8 http://127.0.0.1:5303/cabin.html?id=7 (driven)
- Packets answered: 8
- Changed by the reviewer: profile register utilitarian → balanced (set in the profile step)
- Assumptions: No .burnish.md and no README; purpose and audience inferred from public/index.html copy and server.mjs data. Register balanced, not utilitarian: serif headings (app.css:17), warm ember/pine palette and illustrated photos point to a hospitality brand, while the layout stays plain. Dropped long-content: cabin pages hold one short blurb (cabin.html:24); nothing is long. Visitors use the site occasionally (planning a trip), so the product frequency is occasional; surface frequencies left at occasional. booking.html (confirmation) was not crawled because it needs a booking id; reviewed from source only.
- Scouting: skipped (--offline). Refute pass: not run.
- Requests held and aborted while probing: 8

## Offer

- Build first: load.reserve-space (s28). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
