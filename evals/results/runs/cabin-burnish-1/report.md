# burnish report: Firwood · Cabins within three hours of home

Reviewed 2026-12-20 · 8 screen(s) · 195 surfaces · burnish 1

## Where it stands

Firwood is a calm, light, eight-cabin booking site that already gets type, formatting, defaults, autocomplete and links right. The upgrades worth doing are about the booking moment: lock Book while the 700ms request runs so a guest cannot double-book, show date clashes as dates change, focus the first error, and give the cabin page a real load error with retry. Then remove the confirm on un-save in favour of in-slot Undo, make the heart optimistic, reserve image space and show static placeholders during the 1.5s loads. One flourish: the heart pops when a cabin is saved. Seen in passing, for loupe or the owner (not reviewed here): the home lede says every price includes cleaning and linen, but cards show the nightly rate and the cabin page adds a separate £35 to £55 cleaning line; and the u2 mobile screenshot shows the cabin photo and booking panel running to the right edge of the viewport, which may be horizontal overflow at 390px.

Already there: 0 foundation, 0 feel, 5 flow, 0 signature.

First three moves: **load.reserve-space** (s28); **load.reserve-space** (s58); **layout.input-capability-queries** (s0).

## House rules

- **motion.** Firwood stays still: colour and shadow fades only, no travel or squish on buttons, cards or nav. The single flourish is the heart filling on save, and it drops to a swap under reduced motion. *(from p18, p6, r7, r8, r13, r28)*
- **feedback and messages.** Every message sits inline beside what it is about, says what failed and offers the next step (Try again, pick other dates); no toasts and no generic 'Something went wrong'. *(from p15, a4, r27)*
- **forms.** The booking form keeps its smart defaults and autocomplete, checks dates against booked nights as they change, flags name and email only after leaving or submit, focuses the first problem, and locks Book while the request is in flight. *(from p7, p12, p13, a1, a2, a3)*
- **lists and data.** Reversible removals (un-saving a cabin) happen at once with Undo in the row's slot, never behind a confirm; empty lists say how to fill them. *(from p14, p17, r18, r19, r21, r22)*
- **navigation and state.** Navigation is plain links; saving a cabin updates the heart immediately and rolls back visibly on failure; bookings are never shown as done before the server agrees. *(from p16, a5, r24, r23)*
- **loading.** Every image has its box before it loads; screens that wait on the API show static --mist placeholders in the shape of the content, never a blank page or shimmer. *(from p4, p5, p10, p11, r14, r17, d1)*
- **keyboard.** No shortcuts: Firwood is a pointer and touch site visited while planning; keyboard users get native controls, visible focus and focus moved to errors. *(from p13, p3)*
- **emphasis.** The ember fill is reserved for the Book button and the saved heart; no glows, gradients or cursor effects on the light cabin cards. *(from p18, r29, r30, r31, r9)*

## Roadmap

### 1. Reserve space for media before it loads · adopt
- What: `load.reserve-space`, form `attributes` [none]
- Where: u1 article:nth-of-type(1) > img
- Because: Firwood's cabin cards are built after a 1.5s /api/cabins load with lazy images and no size, so each card's name and price sit at the top and drop once its landscape picture arrives.
- Evidence: s28.reserved_space, p.platforms
- Cost: effort S; a11y: none; height:auto keeps reflow at 320px; risk: dimensions must match the SVG viewBox
- Grade: V · tier foundation
- Verify: Throttle to Slow 4G, load index.html: card text does not move when images paint; Lighthouse CLS under 0.1.

### 2. Reserve space for media before it loads · adopt
- What: `load.reserve-space`, form `aspect-box` [none]
- Where: [public/booking.html:22](public/booking.html#L22) (u2 #photo)
- Because: On a Firwood cabin page at phone width the booking form sits below the photo, so the form jumps down when the photo loads after the page is revealed.
- Evidence: s58.reserved_space, p.platforms
- Cost: effort S; a11y: none; risk: aspect-ratio must match the photo set
- Grade: V · tier foundation
- Verify: At 390px on Slow 4G, the Arrive field does not move after the photo paints on cabin.html?id=1.

### 3. Hover styles keyed to input, not width · adopt
- What: `layout.input-capability-queries`, form `gated-hover` [none]
- Where: product
- Because: Firwood is browsed on phones while planning a trip, and its card shadow and heart hover rules are ungated, so after a tap on a cabin card or heart the hover shadow sticks on touch screens.
- Evidence: s0.hover_gated, s0.hover_rules, p.input
- Cost: effort S; a11y: none; focus styles stay outside the query; risk: touch laptops keep hover, which is fine
- Grade: V · tier foundation
- Verify: Emulate a touch device in devtools, tap a cabin card: no lingering box-shadow on .stay or background change on .heart; desktop hover unchanged.

### 4. Balanced headings, pretty paragraphs · adopt
- What: `type.balance-pretty`, form `headings-balance` [none]
- Where: [public/index.html:6](public/index.html#L6) (u1 h1)
- Because: Firwood's hero headline 'Cabins within three hours of home' breaks across two lines on mobile, and long cabin names like 'Lowmoor Shepherd's Hut' wrap on narrow cards; balance evens those lines at no layout cost.
- Evidence: s16.balanced, p.purpose
- Cost: effort S; a11y: none; risk: Firefox falls back to normal wrapping
- Grade: V · tier foundation · support: text-wrap: pretty limited (Chrome 117, Safari 26, no Firefox); balance widely available; checked 2026-12-20 on webstatus.dev; fallback: norm
- Verify: At 390px width the home h1 wraps into two lines of similar length; inspect computed text-wrap: balance on h1, h2, h3.

### 5. Balanced headings, pretty paragraphs · adopt
- What: `type.balance-pretty`, form `prose-pretty` [none]
- Where: [public/cabin.html:24](public/cabin.html#L24) (u2 #blurb)
- Because: Each Firwood cabin page leads with a two-line blurb (Fernhollow's ends on 'evening sun.'), and pretty keeps those short descriptions from ending on a lone word.
- Evidence: s53.balanced, p.purpose
- Cost: effort S; a11y: none; risk: no Firefox support; harmless fallback
- Grade: V · tier foundation · support: text-wrap: pretty limited (Chrome 117, Safari 26, no Firefox); balance widely available; checked 2026-12-20 on webstatus.dev; fallback: norm
- Verify: Computed text-wrap on #blurb and .lede is pretty; no single-word last line at 390px and 1440px.

### 6. Pending state on click · adopt
- What: `feedback.instant-pending`, form `label-swap` [none]
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book-form)
- Because: Firwood's booking POST takes about 700ms and the #book button stays live with no change, so a guest can tap twice and send two bookings for the same stay; switching it to 'Booking…' and ignoring repeat clicks on submit closes that.
- Evidence: s63.pending_state, s63.optimistic, p.frequency
- Cost: effort S; a11y: 4.1.2: aria-disabled and aria-busy on #book, label width locked; risk: must re-enable on the 409 and network error paths in cabin.js:46-48
- Grade: C · tier feel
- Verify: Throttle network, submit a valid booking: the button reads 'Booking…' at once and a second click sends no second POST (Network panel); on a 409 it returns to 'Book 2 nights · £…'.

### 7. Skeletons that match the content, handed off in place · adopt
- What: `load.skeleton-layout-true`, form `static-matched` [none]
- Where: [public/browse.js:63](public/browse.js#L63) (u1 body), u2 body
- Because: Firwood's home page shows the hero and then an empty 'All cabins' section for about 1.5s while /api/cabins loads; eight card-shaped placeholders in --mist give the grid its shape before the cabins arrive.
- Evidence: s40.skeleton, s40.load_ms, p.frequency
- Cost: effort S; a11y: 4.1.2: grid aria-busy while loading; placeholders aria-hidden; risk: placeholder size must match .stay cards or it shifts
- Grade: V · tier feel · depends on load.reserve-space
- Verify: Throttle /api/cabins: eight --mist blocks the size of cards show at once and are replaced in place; CLS under 0.1.

### 8. Validate on leave, clear on fix · adopt
- What: `form.validation-timing`, form `blur-then-live` [none]
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book-form)
- Because: Firwood's booking form already knows each cabin's booked nights (cabin.js:53) yet only says 'Someone is staying … Try other dates' after Book is pressed; checking the dates as soon as they change, and the email on leave, tells a planner about a clash while they are still choosing dates.
- Evidence: s49.validates_on, p.audience, p.input
- Cost: effort S; a11y: 3.3.1: messages tied to fields with aria-describedby; 4.1.3 for live updates; risk: do not flag empty name or email before the first submit
- Grade: R · tier flow
- Verify: On cabin.html?id=1 set Arrive 2027-01-16 and Leave 2027-01-19: the clash message appears under the dates without pressing Book and clears when dates move past 18 Jan.

### 9. Focus the first error on submit · adopt
- What: `form.focus-first-error`, form `focus-field` [none]
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book-form)
- Because: When a Firwood booking is refused for missing name or clashing dates, focus stays on the Book button at the bottom of the panel and on a phone the dates message is scrolled out of view; focusing the first bad field puts the guest where the fix is.
- Evidence: s49.validates_on, s49.required, p.input
- Cost: effort S; a11y: 3.3.1, 2.4.3: fields get aria-invalid and aria-describedby to #dates-err and #book-err; risk: low
- Grade: V · tier flow
- Verify: At 390px submit with an empty name: focus lands on 'Your name' and a screen reader reads the message; with clashing dates focus lands on Arrive.

### 10. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: [public/booking.html:18](public/booking.html#L18) (u2 #load-error)
- Because: If a Firwood cabin page fails to load the guest sees only 'Something went wrong.' with no way forward, while the home page already offers 'Try again'; the cabin page should say the cabin could not load and give the same retry and a link back to all cabins.
- Evidence: s60.error_generic, s60.error_retry, p.audience
- Cost: effort S; a11y: 4.1.3: message stays in the role=alert region; Retry is a button; risk: a 404 for a bad id needs its own message, not Retry
- Grade: V · tier flow
- Verify: Block /api/cabins/1 in devtools and load cabin.html?id=1: the message names the cabin load failure and Try again reloads the data once unblocked; cabin.html?id=99 says the cabin does not exist.

### 11. Undo instead of confirm · adopt
- What: `undo.instead-of-confirm`, form `undo-inline` [none]
- Where: u1 li:nth-of-type(1) > button
- Because: Firwood asks 'Remove Fernhollow from your saved cabins?' in a window.confirm for an action a heart tap reverses; removing at once and leaving 'Removed Fernhollow · Undo' in the slot drops a dialog that only slows a planner down.
- Evidence: s1.confirm, s1.restore_path, p.frequency
- Cost: effort S; a11y: 4.1.3: role=status announces the removal; focus moves to Undo; risk: Undo must PUT /api/saved/:id and refill the card heart
- Grade: V · tier flow
- Verify: Click Remove on a saved cabin: no dialog; the slot reads 'Removed … · Undo'; Undo restores the row and the filled heart; reload confirms state.

### 12. Optimistic update with visible rollback · adopt
- What: `load.optimistic`, form `local-optimistic` [none]
- Where: u1 article:nth-of-type(1) > button
- Because: Saving a Firwood cabin is private, low-stakes and the server never refuses it, so the heart should fill at once and roll back with the existing 'tap the heart again' message only on failure, instead of waiting 250ms.
- Evidence: s41.optimistic, s41.pending_state, p.core_verbs
- Cost: effort S; a11y: 4.1.2: aria-pressed flips at once; rollback announced via the role=alert box; risk: the Saved list must also roll back on failure
- Grade: C · tier flow
- Verify: Tap an empty heart with throttling: it fills immediately and the Saved list gains the cabin; block /api/saved and tap: the heart reverts and #load-alert shows the message.

### 13. Teaching empty state · adopt
- What: `start.teaching-empty`, form `pull-tip` [none]
- Where: [public/booking.html:14](public/booking.html#L14) (u1 #saved)
- Because: Firwood's Saved section says only 'No saved cabins yet.' on a first visit; 'Tap ♡ on any cabin to keep it here' teaches the heart that fills it, the one way the list ever gets content.
- Evidence: s37.empty_state, p.audience
- Cost: effort S; a11y: none; text only; risk: low
- Grade: V · tier flow
- Verify: Remove both saved cabins: the Saved section reads the tip naming the heart.

### 14. Like pop with haptic · adopt
- What: `fl.like-pop`, form `pop` [micro]
- Where: u1 article:nth-of-type(1) > button
- Because: The Firwood heart on each cabin photo flips from ♡ to ember ♥ in one frame; a single quick overshoot when it fills, and none when it empties, makes saving a cabin feel acknowledged in a site that otherwise stays still.
- Evidence: s2.transition, s2.count_in_container, p.core_verbs, p.input
- Cost: effort S; a11y: 2.3.3: under prefers-reduced-motion the heart swaps with no scale; risk: runs on save only, never on page load or rollback
- Grade: S · tier signature · depends on load.optimistic · support: Vibration API limited (Chrome, Edge, Chrome Android; no Safari or Firefox), checked 2026-12-20 on webstatus.dev; fallback: the pop form with
- Verify: Tap an empty heart: it fills ember and overshoots once (about 1.15 then 1) in under 300ms; tapping again empties it with no motion; with reduced motion emulated it only swaps.

## Off catalogue

None.

## Already there

- `form.submit-stays-enabled` on s49 (s49.disabled_until_valid)
- `form.autocomplete-tokens` on s47 (s47.autocomplete_missing, s48.autocomplete_missing)
- `form.smart-defaults` on s49 (s49.required, p.audience, p.purpose)
- `status.recoverable-error` on s39 (s39.error_generic, s39.error_retry)
- `nav.real-links` on s14 (s14.is_anchor)

## Considered and rejected

**cost-exceeds-gain**
- `type.hierarchy-roles` on s16: Firwood already gives each role one size: the serif h1 at up to 52px, h2 26px, h3 21px and 17px body (app.css:17-20); the home and cabin screenshots read in that order with no competing roles.
- `type.line-height-by-size` on s16: Firwood's headings already sit at 1.15 and body text at 1.5 (app.css:11,17), the stepped form this pattern asks for.
- `type.tracking-by-size` on s16: The only large heading, Firwood's h1, already takes -0.01em (app.css:18); there are no uppercase labels to open up.
- `type.three-text-levels` on s24: Firwood uses --ink and --soft for name versus area, sleeps and rating on cards and the lede; with eight cabins and one form there is no third tier of metadata to separate.
- `motion.tokens` on s0: Firwood has two transitions in total (150ms background, 200ms box-shadow); a token file for two values is ceremony, as the pattern's own Avoid says.
- `i18n.locale-format` on s25: Firwood sells only UK cabins in pounds and already formats prices and dates through en-GB toLocaleString and toLocaleDateString (app.js:8-9), with months spelled out on the confirmation page.
- `feedback.press-scale` on s2: Firwood's eight heart buttons already flip glyph and colour on success; adding a squish to them and the quiet Remove buttons would make every control in this calm site bounce.
- `feedback.anti-flicker-guard` on s40: Firwood's cabin list and cabin pages take about 1.5s every time, the case the pattern's Avoid names: a show-delay would only add dead time before a placeholder.
- `load.blur-up` on s28: Firwood's cabin pictures are small local SVG illustrations that arrive with the page; a blurred preview of a few flat shapes adds a build step for nothing visible.
- `undo.tiered-guard` on s1: Firwood has one destructive action, un-saving a cabin, and it is reversible; a tier system for a single case is overhead, as the pattern's Avoid says.
- `undo.soft-delete` on s1: A removed Firwood favourite is restored by tapping its heart in the full cabin list; a trash view for eight cabins adds a screen nobody needs.
- `start.contextual-tips` on s0: Firwood has three screens and two actions (save, book), all labelled; the only teaching worth doing is the Saved empty-state line above.
- `overlay.message-routing` on s39: Firwood has no toasts and every message already sits inline beside what failed; a written routing rule is overhead for an app this small.

**evidence-thin**
- `type.text-box-trim` on s42: Firwood's Book and Remove buttons centre their labels with flex and the screenshots show no visible low or high label; trimming would be a change with nothing to fix.
- `motion.reduced-motion-complete` on s0: Firwood's only motion is a colour fade on buttons and a shadow fade on cards; nothing travels, scales or parallaxes, so a reduced-motion rule would remove nothing that matters.
- `list.empty-transition` on s37: Emptying Firwood's Saved list is not a goal anyone works toward; the existing 'No saved cabins yet.' text swap is enough.

**no-surface**
- `type.stable-weight` on s14: Firwood's two nav links (Cabins, Saved) have no selected state and their hover changes only background (app.css:30), so no weight shift exists.
- `surface.image-edge-outline` on s28: Firwood's cabin pictures are illustrated SVGs framed by a bordered card or rounded detail panel with saturated skies, so they never bleed into the white page.
- `surface.theme-color-chrome` on s0: Firwood's header is plain white (--paper), so the default browser chrome already matches it.
- `list.no-dead-zones` on s38: Firwood's cabin grid is separate cards whose gap is the separation, and the facts list on cabin pages is not interactive; there is no menu or row list to bridge.
- `feedback.confirm-on-control` on s42: A successful Firwood booking navigates to booking.html, whose 'You're booked' page is the confirmation; nothing stays on screen to confirm on.
- `form.paste-friendly` on s47: Firwood's name and email fields block nothing and there are no codes or numbers to normalise, so there is nothing to change.

**conflict**
- `gesture.hold-to-confirm` on s1: Un-saving a Firwood cabin is reversible with one tap on the heart, so it needs undo, not a guard; hold-to-confirm would add friction to the least severe action on the site.
- `gesture.slide-to-confirm` on s1: Firwood is used with pointer as well as touch and the Remove action is reversible; a drag track fails 2.5.7 without a tap path and guards nothing worth guarding.
- `status.offline-queue` on s0: Firwood's core write is reserving dates others can take, the seat-booking case the pattern excludes; queuing a booking offline would promise a stay that may be gone.
- `load.optimistic` on s63: A Firwood booking can be refused with 409 when someone takes the dates; showing 'booked' before the server agrees would be a false confirmation for a stay.
- `fl.card-flip` on s36: Each Firwood cabin card already navigates to its cabin page on click; a flip would add a second action to the same surface and hide details people compare.

**frequency**
- `load.stale-while-revalidate` on s40: Firwood is visited a few times while planning a trip and the home list is read once per visit; a cache layer for eight cabins costs more than the 1.5s it hides, which the skeleton already covers.

**register**
- `fl.magnetic-button` on s42: Firwood's Book button sits in a form a guest returns to while changing dates; a button that drifts toward the cursor fights their aim, and the one flourish budget goes to the heart.
- `fl.mouse-spotlight` on s36: Firwood's cabin cards are on a white page and are browsed on phones; a cursor light washes out on light cards and does nothing on touch.
- `fl.border-glow` on s36: Firwood is light-themed with thin --line borders; a coloured tracking rim would read as a selection state on the cabin cards and is invisible on touch.

**withdrawn**
- `feedback.press-scale` on s42: Names the Book button, but the acknowledgement it adds is already given by p7's 'Booking…' label.
- `feedback.instant-pending` on s41: Specific to the heart, but superseded.
- `list.remove-collapse-undo` on s37: Specific, but duplicates p14 on the same Saved row.

**deferred**
- `load.wait-ladder` after load.skeleton-layout-true: Firwood's loads are about 1.5s, which the ladder answers with the skeleton already proposed for the cabin grid and cabin page; nothing further to choose until field latency is measured.

## Ruled out by profile

- `start.sample-data`: needs trait:records
- `kbd.command-palette`: needs input:keyboard
- `list.keyboard-navigation`: needs input:keyboard
- `nav.recents-pins`: needs frequency>=weekly
- `fl.liquid-fill`: needs register=expressive
- `fl.card-tilt`: needs register=expressive
- `fl.card-parallax`: needs register=expressive

## Scouted this run

Skipped: --offline.

## Fix first

- Motion with no prefers-reduced-motion handling (WCAG 2.3.3). A defect, not an upgrade: run loupe for the full defect review.

## Worth checking

- `type.text-box-trim`: Firwood's Book and Remove buttons centre their labels with flex and the screenshots show no visible low or high label; trimming would be a change with nothing to fix.
- `motion.reduced-motion-complete`: Firwood's only motion is a colour fade on buttons and a shadow fade on cards; nothing travels, scales or parallaxes, so a reduced-motion rule would remove nothing that matters.
- `list.empty-transition`: Emptying Firwood's Saved list is not a goal anyone works toward; the existing 'No saved cabins yet.' text swap is enough.

## Coverage

- Screens: u1 http://127.0.0.1:4921/index.html (driven), u2 http://127.0.0.1:4921/cabin.html?id=1 (driven), u3 http://127.0.0.1:4921/cabin.html?id=4 (driven), u4 http://127.0.0.1:4921/cabin.html?id=2 (driven), u5 http://127.0.0.1:4921/cabin.html?id=3 (driven), u6 http://127.0.0.1:4921/cabin.html?id=5 (driven), u7 http://127.0.0.1:4921/cabin.html?id=6 (driven), u8 http://127.0.0.1:4921/cabin.html?id=7 (driven)
- Packets answered: 6
- Changed by the reviewer: profile register utilitarian → balanced (set in the profile step)
- Assumptions: No .burnish.md and nobody to ask; purpose and audience inferred from index.html copy and server.mjs data. Product frequency set to monthly: a holiday-booking site is used in bursts while planning a trip, not daily as the draft guessed. Register set to balanced, not utilitarian: the dense-surface count comes from eight repeated cabin pages; the product is a consumer leisure site with serif display type and illustrated photos. Booking confirmation page (booking.html) was not crawled because writes are held; it is reviewed from source only. Nothing ruled out by the owner.
- Scouting: skipped (--offline). Refute pass: not run.
- Requests held and aborted while probing: 8

## Offer

- Build first: load.reserve-space (s28). Each roadmap row is a slice that ships and checks alone.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
