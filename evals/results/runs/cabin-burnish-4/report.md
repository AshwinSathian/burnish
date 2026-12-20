# burnish report: Firwood · Cabins within three hours of home

Reviewed 2026-12-20 · 8 screen(s) · 199 surfaces · burnish 1

## Where it stands

Firwood is a small, calm cabin-booking site whose upgrades are mostly about honesty and safety in the booking path, not flourish. First: show the all-in price (the £35 to £55 cleaning fee is mandatory, and the home page wrongly says prices include it), guard the Book button against a double booking, and check dates against the already-fetched booked ranges before the guest fills the rest. Then replace the confirm() on Saved with Undo, give the cabin page a real error with Try again, and size the photo boxes. Prefetch was withdrawn as too little gain; no signature motion was adopted. Fix first (defects, not upgrades): every cabin page lists 'Wood stove, Dogs welcome, Self check-in' from a hard-coded array (cabin.js:65) whatever the cabin has; #dates-err has no live region, so date errors are not announced. Not verified: nothing was built or run beyond the burnish scan; the review ran offline with no peer scouting, and the booking confirmation page was judged from source only.

Already there: 0 foundation, 0 feel, 6 flow, 0 signature.

First three moves: **load.reserve-space** (s28); **layout.input-capability-queries** (s0); **type.balance-pretty** (s16).

## House rules

- **motion.** Firwood keeps its motion to the existing hover fades; no travel, scale or page transitions until reserved photo boxes make the grid-to-cabin photo morph possible, and that morph would be the only one. *(from p1, r43, r44, r45, r39)*
- **feedback and messages.** Every write (heart, Book) changes its own control on click and ignores repeat presses until the server replies; every failure says what failed, whether the guest was charged or the change kept, and offers Try again in place. *(from p5, p6, p11, r47)*
- **forms.** The booker checks what it already knows (booked ranges, email shape) as soon as the field changes, and on submit focuses the first problem; prices shown anywhere are the all-in total with the breakdown beneath. *(from p8, p9, p10, r54, r55)*
- **lists and data.** Saved is a shortlist that can always be rebuilt, so removing from it takes Undo in place, never a confirm dialog, and its empty state names the heart that fills it. *(from p7, p13, r51, r56, r58)*
- **navigation and state.** Firwood stays three plain pages; nothing may block the back/forward cache, and no prefetch or router is added for pages this small. *(from p4, r43)*
- **loading.** Photos get their box before their bytes, and each region loads and fails on its own; no skeletons or spinners for these sub-second local loads. *(from p1, p12, r49, r50, r60)*
- **keyboard.** Hover-only effects are gated to fine pointers, focus styles stay outside that gate, and moving focus to errors replaces scrolling the guest by hand. *(from p3, p10)*
- **emphasis.** Firwood's emphasis goes to the landscapes and the ember Book button; no glows, spotlights or flips on the cabin cards, and the signature budget stays unspent this round. *(from p2, r34, r36)*

## Roadmap

### 1. Reserve space for media before it loads · adopt
- What: `load.reserve-space`, form `attributes` [none]
- Where: u1 article:nth-of-type(1) > img
- Because: Every Firwood cabin photo (grid cards in browse.js:13, saved thumbnails, the cabin page #photo) is an <img> with no width or height, and the grid ones are lazy-loaded, so card text and the booker jump as the SVGs arrive.
- Evidence: s28.reserved_space, s26.reserved_space, p.platforms
- Cost: effort S; a11y: none; boxes still reflow at 320 px because CSS keeps height:auto; risk: the eight SVGs must share one aspect ratio or each needs its own attributes
- Grade: V · tier foundation
- Verify: Load index.html and cabin.html?id=1 with network throttled; the Performance panel shows no layout shift when photos load (CLS under 0.1).

### 2. Hover styles keyed to input, not width · adopt
- What: `layout.input-capability-queries`, form `gated-hover` [none]
- Where: product
- Because: Firwood is browsed on phones (touch is in the profile) and its six hover rules, including the card shadow and heart background, are ungated, so a tap on a cabin card leaves a sticky hover shadow on the card the visitor just left.
- Evidence: s0.hover_gated, s0.hover_rules, p.input
- Cost: effort S; a11y: focus styles stay outside the query; risk: touch laptops report hover and keep the shadow, which is harmless
- Grade: V · tier foundation
- Verify: In device emulation with touch, tap a card, go Back, and see no shadow left on it; on desktop the hover shadow still shows.

### 3. Balanced headings, pretty paragraphs · adopt
- What: `type.balance-pretty`, form `headings-balance` [none]
- Where: [public/index.html:6](public/index.html#L6) (u1 h1)
- Because: Firwood's serif h1 'Cabins within three hours of home' wraps to an uneven two lines on mobile, and long cabin names such as 'Lowmoor Shepherd's Hut' and the saved-row names break unevenly; balance on h1-h3 and pretty on the lede and blurbs is one CSS rule.
- Evidence: s16.balanced, s19.balanced, p.purpose
- Cost: effort S; a11y: none; risk: pretty is ignored by Firefox, which keeps normal wrapping
- Grade: V · tier foundation · support: text-wrap: pretty limited (Chrome 117, Safari 26, no Firefox); balance widely available; checked 2026-12-20 on webstatus.dev; fallback: norm
- Verify: At 390 px wide the hero h1 lines are within a word of each other in length and the lede does not end on a single word.

### 4. Pending state on click · adopt
- What: `feedback.instant-pending`, form `label-swap` [none]
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book-form)
- Because: Firwood's Book button posts to /api/bookings, which takes about 700 ms, and nothing changes on click (cabin.js:36-48), so a guest who taps 'Book 2 nights · £319' again can send a second booking for the same dates; the label should become 'Booking…' with the width locked and further presses ignored.
- Evidence: s64.pending_state, s64.optimistic, p.frequency
- Cost: effort S; a11y: 4.1.3: announce the outcome once through the existing #book-err alert or the confirmation page title; risk: the button must be re-enabled on every error branch (409 and network) or the guest is stuck
- Grade: C · tier feel
- Verify: Throttle the network, press Book twice quickly: one POST /api/bookings is sent, the label reads 'Booking…', and a 409 response restores the button with the error shown.

### 5. Removed rows collapse, Undo restores in place · adapt
- What: `list.remove-collapse-undo`, form `undo-in-slot` [none], adapted: The Remove button drops the window.confirm and is replaced in its saved row by 'Removed. Undo'; Undo sends PUT /api/saved/:id, which the server already supports.
- Where: [public/booking.html:14](public/booking.html#L14) (u1 #saved)
- Because: Removing a cabin from Firwood's Saved list is fully reversible (PUT /api/saved/:id re-adds it), yet it is guarded by a browser confirm() dialog (browse.js:35); an Undo in the row's own slot protects the shortlist without a modal and without moving the next row under the pointer.
- Evidence: s37.count_in_container, s1.confirm, s1.restore_path, p.frequency
- Cost: effort S; a11y: 4.1.3: announce '<cabin> removed' in a status region; focus moves to the Undo button; the Undo does not time out; risk: the matching grid heart must re-render on both remove and undo
- Grade: S · tier feel
- Verify: Remove Fernhollow from Saved: no dialog appears, the row reads 'Removed. Undo' and the card heart empties; press Undo and the row and heart return.

### 6. Pending state on click · adopt
- What: `feedback.instant-pending`, form `busy-in-place` [none]
- Where: u1 article:nth-of-type(1) > button
- Because: The Firwood save heart waits the 250 ms PUT/DELETE before it changes (browse.js:48-58), so a second tap during the wait toggles the cabin straight back; marking the heart aria-busy and ignoring taps until the reply lands keeps one tap to one change.
- Evidence: s41.pending_state, s41.optimistic, p.frequency
- Cost: effort S; a11y: aria-busy on the button; the aria-pressed change announces the result; risk: low; the existing catch must clear the busy state
- Grade: C · tier feel
- Verify: Tap a heart twice within 250 ms: only one request is sent and the heart ends filled.

### 7. Show the total price from the first price · adopt
- What: `trust.all-in-price`, form `total-first` [none]
- Where: product
- Because: Firwood's cards and booker headline say '£142 a night', but every stay adds a mandatory cleaning and linen fee of £35 to £55 that first appears in the booker summary, while the home lede claims 'Every price includes cleaning and linen'. UK visitors should see the all-in figure first: cards show the total for the default two-night stay ('£319 for 2 nights') with the nightly rate beneath, and the lede is corrected.
- Evidence: p.purpose, p.audience, s56.tabular
- Cost: effort S; a11y: none; the breakdown stays in the booker's dl; risk: the API list must expose cleaning per cabin (it already does), and the card total must use the same default dates as cabin.js defaultDates()
- Grade: LAW · tier flow
- Verify: On index.html each card's headline price equals the booker Total for the default dates on that cabin's page (Fernhollow £319), and no page says prices include cleaning unless the figure shown does.

### 8. Validate on leave, clear on fix · adopt
- What: `form.validation-timing`, form `blur-then-live` [none]
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book-form)
- Because: Firwood's booker already downloads the cabin's booked ranges (cabin.js:53), yet a guest learns that 'Someone is staying' only after filling name and email and pressing Book; checking the dates on change, and the email on leave, puts the clash next to the dates while they are being chosen.
- Evidence: s49.validates_on, p.input, p.frequency
- Cost: effort S; a11y: #dates-err needs aria-live or aria-describedby on the date inputs so the clash is announced; risk: do not flag empty name/email on blur of an untouched field
- Grade: R · tier flow
- Verify: On cabin.html?id=1 set Arrive 2027-01-16 and Leave 2027-01-19: the clash message appears under the dates before Book is pressed, and clears as soon as Leave is moved to a free range.

### 9. Focus the first error on submit · adopt
- What: `form.focus-first-error`, form `focus-field` [none]
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book-form)
- Because: On a phone Firwood's dates error renders in #dates-err far above the Book button, with no focus move and no alert role, so a guest who presses Book sees nothing change; focusing the first invalid field (Arrive, or name, or email) brings the message into view.
- Evidence: s49.validates_on, p.input
- Cost: effort S; a11y: 3.3.1: inputs get aria-invalid and aria-describedby pointing to their message; risk: low
- Grade: V · tier flow
- Verify: At 390 px, leave email empty and press Book: focus lands in the Email field and the message is read by VoiceOver.

### 10. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: [public/booking.html:18](public/booking.html#L18) (u2 #load-error)
- Because: If Firwood's cabin page fails to load its cabin or booked dates, it shows only 'Something went wrong.' (cabin.js:55) with no retry, while the home page already says what failed and offers 'Try again'; the cabin page should match that.
- Evidence: s61.error_generic, s61.error_retry, s39.error_retry
- Cost: effort S; a11y: the alert already has role=alert; the Retry is a real button; risk: a 404 (no such cabin) needs a different message with a link to all cabins, not Retry
- Grade: V · tier flow
- Verify: Block /api/cabins/1 in DevTools and open cabin.html?id=1: the message names the cabin details as what failed and Try again reloads them once unblocked; cabin.html?id=99 says the cabin does not exist.

### 11. Degrade by region, not by page · adopt
- What: `load.degraded-partial`, form `region-error` [none]
- Where: product
- Because: Firwood's home page loads all cabins and the saved list in one Promise.all (browse.js:63), so a failed /api/saved hides the whole All cabins grid; loading them separately lets the grid render while the Saved section shows its own short error and Retry.
- Evidence: p.purpose, s39.error_retry
- Cost: effort S; a11y: each region's error sits in that region with role=alert; risk: the card hearts read saved from /api/cabins, so they stay right even when /api/saved fails
- Grade: V · tier flow
- Verify: Block /api/saved: the eight cabin cards still render and only the Saved section shows an error with Retry.

### 12. Teaching empty state · adopt
- What: `start.teaching-empty`, form `pull-tip` [none]
- Where: [public/booking.html:14](public/booking.html#L14) (u1 #saved)
- Because: Firwood's empty Saved list says only 'No saved cabins yet.'; it fills from the heart on each cabin card, so one line such as 'Tap ♡ on a cabin to keep it here' teaches the only way in.
- Evidence: s37.empty_state, p.audience
- Cost: effort S; a11y: the heart is named in words as well as the glyph; risk: none
- Grade: V · tier flow
- Verify: Remove both saved cabins: the Saved section reads the tip naming the heart, and saving a cabin replaces it.

## Off catalogue

None.

## Already there

- `form.submit-stays-enabled` on s49, s72, s94, s116, s139, s162, s184 (s49.disabled_until_valid, s72.disabled_until_valid, s94.disabled_until_valid, s116.disabled_until_valid, s139.disabled_until_valid, s162.disabled_until_valid, s184.disabled_until_valid)
- `form.autocomplete-tokens` on s44, s45, s46, s47, s48, s67, s68, s69, s70, s71, s89, s90, s91, s92, s93, s111, s112, s113, s114, s115, s134, s135, s136, s137, s138, s157, s158, s159, s160, s161, s179, s180, s181, s182, s183 (s44.autocomplete_missing, s45.autocomplete_missing, s46.autocomplete_missing, s47.autocomplete_missing, s48.autocomplete_missing, s67.autocomplete_missing, s68.autocomplete_missing, s69.autocomplete_missing, s70.autocomplete_missing, s71.autocomplete_missing, s89.autocomplete_missing, s90.autocomplete_missing, s91.autocomplete_missing, s92.autocomplete_missing, s93.autocomplete_missing, s111.autocomplete_missing, s112.autocomplete_missing, s113.autocomplete_missing, s114.autocomplete_missing, s115.autocomplete_missing, s134.autocomplete_missing, s135.autocomplete_missing, s136.autocomplete_missing, s137.autocomplete_missing, s138.autocomplete_missing, s157.autocomplete_missing, s158.autocomplete_missing, s159.autocomplete_missing, s160.autocomplete_missing, s161.autocomplete_missing, s179.autocomplete_missing, s180.autocomplete_missing, s181.autocomplete_missing, s182.autocomplete_missing, s183.autocomplete_missing)
- `nav.real-links` on s14, s50, s73, s95, s117, s140, s163, s185 (s14.is_anchor, s50.is_anchor, s73.is_anchor, s95.is_anchor, s117.is_anchor, s140.is_anchor, s163.is_anchor, s185.is_anchor)
- `overlay.message-routing` on s39, s61, s62, s83, s84, s105, s106, s128, s129, s151, s152, s173, s174, s196, s197 (s39.toast_errors, s61.toast_errors, s62.toast_errors, s83.toast_errors, s84.toast_errors, s105.toast_errors, s106.toast_errors, s128.toast_errors, s129.toast_errors, s151.toast_errors, s152.toast_errors, s173.toast_errors, s174.toast_errors, s196.toast_errors, s197.toast_errors)
- `status.recoverable-error` on s39 (s39.error_retry, s39.error_generic)
- `form.smart-defaults` on s49 (s49.count_in_container, p.purpose)

## Considered and rejected

**evidence-thin**
- `type.hierarchy-roles` on s16: The screenshots show Firwood already has one clear first stop per screen: a 52 px serif h1, 26 px h2 section heads, 21 px card titles and 17 px body, with no stacked roles competing.
- `type.line-height-by-size` on s16: app.css already steps leading: headings at 1.15 and body at 1.5, so Firwood's headings and blurbs do not show the problem this fixes.
- `type.tracking-by-size` on s16: Firwood's h1 already carries -0.01em, smaller headings and body are untracked, and there are no uppercase labels to open up.
- `type.three-text-levels` on s24: Firwood's cards and booker already split text into --ink and --soft (meta line, summary labels), and no third tier of metadata exists on these screens to need a tertiary level.
- `type.stable-weight` on s14: Firwood's two-link nav changes only background on hover (app.css .top nav a:hover) and never weight, so nothing shifts.
- `motion.reduced-motion-complete` on s0: Firwood's only motion is colour and shadow fades on hover with no travel, scale or parallax, so there is nothing for reduced motion to remove.
- `i18n.locale-format` on s25: Firwood serves UK visitors in pounds and already formats money and days through toLocaleString/toLocaleDateString with en-GB in one helper file (app.js:8-9).
- `feedback.anti-flicker-guard` on s40: Firwood's pages show no loading indicator at all to guard; the grid and cabin detail simply appear when the local JSON arrives, so there is no flicker to prevent.
- `load.skeleton-layout-true` on s40: Firwood loads eight cabins from a small JSON endpoint and nothing shows the 1 to 10 s band a skeleton needs; reserved image boxes (load.reserve-space) handle the visible jump.
- `start.teaching-empty` on s38: Firwood's cabin grid empties only when no cabins are open, which the visitor cannot fix; the existing 'No cabins are open for booking right now.' already says what happened.
- `form.paste-friendly` on s47: Nothing in Firwood's booker blocks paste and name and email already carry autocomplete tokens (cabin.html:35-36).
- `load.wait-ladder` on s40: Firwood's page loads are small same-origin JSON calls with no observed wait in the 2 to 10 s band an indicator ladder needs.
- `load.stale-while-revalidate` on s40: Firwood's eight-cabin list loads once per visit in well under a second; there is no slow refresh for cached data to cover.
- `start.contextual-tips` on s0: Firwood has three self-explanatory screens (browse, cabin, booked); the one place needing a hint, the empty Saved list, is covered by the teaching empty state.
- `nav.back-restores` on s0: Nothing in Firwood's pages or server blocks the back/forward cache (no unload listeners, no Cache-Control: no-store), so Back from a cabin page should already restore the grid; untested here because the review ran offline.

**cost-exceeds-gain**
- `type.text-box-trim` on s42: In the screenshots the Book, Remove and fact-pill labels sit centred in their pills; trimming Firwood's system-font labels would change nothing visible.
- `surface.theme-color-chrome` on s0: Firwood's header is plain white like the page, so the browser chrome already blends; a theme-color tag would only repeat the default.
- `motion.tokens` on s0: Firwood has two transitions in total (150 ms backgrounds, a 200 ms card shadow); a motion token file would be ceremony for a site this small.
- `feedback.press-scale` on s42: On Firwood the Book button's press is acknowledged by the label swap to 'Booking…', and the hearts sit eight to a grid where a uniform squish would read as a kit; a scale adds motion without new information.
- `list.empty-transition` on s37: Emptying Firwood's Saved shortlist is not a goal the visitor works toward, and the existing 'No saved cabins yet.' text swap already says what happened.
- `load.blur-up` on s28: Firwood's photos are small flat SVG illustrations served from the same origin, so they arrive almost with the page and a blurred preview would only add bytes.
- `undo.tiered-guard` on s1: Firwood has one destructive action, un-saving a cabin, and it is fully restorable; a guard tier system has nothing to class.
- `undo.soft-delete` on s1: A removed Firwood saved cabin can be re-saved with the heart on its card at any time, so a Trash view would hold nothing that is otherwise lost.
- `status.offline-queue` on s0: Firwood's only writes are a heart toggle and a booking that must reach the server to hold the dates; queueing a booking offline would promise dates that may be gone.
- `load.optimistic` on s64: A Firwood booking can fail with a 409 when someone else just took the dates, so showing 'You're booked' before the server agrees would be false.

**conflict**
- `surface.alpha-borders` on s59: The bordered surface is Firwood's guests select, a control boundary that needs its measured #c9cfcc border, and the site has a single white surface where opaque --line borders already look right.
- `gesture.hold-to-confirm` on s1: Removing a Firwood saved cabin is reversible, so it takes Undo (list.remove-collapse-undo) and not a guard; a hold would add friction to a harmless action.
- `gesture.slide-to-confirm` on s1: The Firwood saved-list Remove is reversible and pointer-driven, so Undo replaces any confirm; a slide track also fails 2.5.7 without a second path.
- `undo.instead-of-confirm` on s1: The same change to Firwood's saved-list Remove is already proposed as list.remove-collapse-undo (undo-in-slot) on s37; a second row would duplicate it.
- `load.optimistic` on s41: The Firwood heart takes the busy-in-place pending state (feedback.instant-pending on s41) for its 250 ms write; flipping it optimistically as well would contradict that.
- `fl.like-pop` on s2: Firwood's heart is not a core-verb surface and sits eight to a grid; it takes the pending state from feedback.instant-pending, and the signature budget is better left unspent than spent on saving.

**no-surface**
- `surface.image-edge-outline` on s28: Firwood's photos are full-colour illustrations framed by the card edge or set with a radius against white, and none have edges near the page colour.
- `layout.safe-areas` on s0: Firwood sets no viewport-fit=cover and has no fixed bottom bar (the booker becomes static under 760 px), so the insets are 0 and there is nothing to pad.
- `list.no-dead-zones` on s38: Firwood's cabin grid and saved rows are deliberately separate cards with gaps between them, not a menu scanned at speed, so the gap is the separation.
- `feedback.confirm-on-control` on s42: A successful Firwood booking navigates to booking.html ('You're booked'), which is itself the confirmation; the Book button is never seen after success.
- `fl.card-flip` on s36: A Firwood cabin card is a link to the cabin page, not a two-sided object; its detail lives on cabin.html, so a flip would hide the click target.

**native-does-it**
- `gesture.keyboard-avoidance` on s47: On mobile Firwood's booker is an ordinary in-flow form (position static under 760 px) with no fixed bottom bar, so the browser's own scroll-into-view keeps the name and email fields visible and the Book button is one scroll below; there is no bar for the keyboard to cover.
- `form.typeable-dates` on s44: Firwood's Arrive and Leave are native date inputs for near-future stays, which browsers let people type into as well as pick; a custom parser would add nothing.

**frequency**
- `nav.cross-document-transitions` on s0: The engine treats Firwood's product-wide surface as constant, so a page-wide crossfade is gated out; the only navigation worth animating, card to cabin page, is handled by the deferred shared-element row on s36 instead.

**register**
- `surface.press-elevation` on s42: Firwood's buttons are flat pill fills in ember and mist with no raised layer anywhere in the system, so one sinking button would break the flat style.
- `fl.magnetic-button` on s42: Firwood's Book button closes a considered purchase of £200 to £400; a button that drifts toward the cursor would make the one money action feel playful and does nothing on the phones many guests book from.
- `fl.mouse-spotlight` on s36: Firwood has no dark theme and its cabin cards are white with full-colour illustrated photos; a cursor-following light is a trend effect that would compete with the landscapes.

**trend**
- `fl.border-glow` on s36: A tracking border glow on Firwood's white cabin cards would read as a template flourish; the cards already lift with a shadow on hover.

**withdrawn**
- `nav.prerender-on-intent` on s0: Specific to card-to-cabin navigation, but the gain is thin on Firwood.

**screened out** (the surface qualifier each needs holds nowhere here): `load.interaction-budget`, `adaptive.foldables`, `surface.dark-rim-light`, `surface.hue-consistent-neutrals`, `surface.banding-avoidance`, `type.proximity-grouping`, `layout.container-queries`, `layout.logical-properties`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `start.permission-priming`, `form.save-status`, `form.forgiving-formats`, `load.long-job-survives`, `nav.peek-split-view`, `nav.remember-last-choice`, `overlay.selection-toolbar`, `notif.granular`, `notif.panel`, `fl.card-swipe-stack`, `fl.accordion-strips`, `fl.avatar-fan`, `motion.masked-reveal`

**deferred**
- `nav.shared-element-expand` after load.reserve-space: Firwood's grid-photo to cabin-page-photo jump is the one browse-to-detail flow with a strong visual anchor, but the cabin page fills its photo only after /api/cabins/:id returns and no image box is sized, so the destination has no stable snapshot to morph into until reserved photo boxes exist; then a cross-document view-transition-name on the photo alone is the form to weigh.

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

- `type.hierarchy-roles`: The screenshots show Firwood already has one clear first stop per screen: a 52 px serif h1, 26 px h2 section heads, 21 px card titles and 17 px body, with no stacked roles competing.
- `type.line-height-by-size`: app.css already steps leading: headings at 1.15 and body at 1.5, so Firwood's headings and blurbs do not show the problem this fixes.
- `type.tracking-by-size`: Firwood's h1 already carries -0.01em, smaller headings and body are untracked, and there are no uppercase labels to open up.
- `type.three-text-levels`: Firwood's cards and booker already split text into --ink and --soft (meta line, summary labels), and no third tier of metadata exists on these screens to need a tertiary level.
- `type.stable-weight`: Firwood's two-link nav changes only background on hover (app.css .top nav a:hover) and never weight, so nothing shifts.
- `motion.reduced-motion-complete`: Firwood's only motion is colour and shadow fades on hover with no travel, scale or parallax, so there is nothing for reduced motion to remove.
- `i18n.locale-format`: Firwood serves UK visitors in pounds and already formats money and days through toLocaleString/toLocaleDateString with en-GB in one helper file (app.js:8-9).
- `feedback.anti-flicker-guard`: Firwood's pages show no loading indicator at all to guard; the grid and cabin detail simply appear when the local JSON arrives, so there is no flicker to prevent.
- `load.skeleton-layout-true`: Firwood loads eight cabins from a small JSON endpoint and nothing shows the 1 to 10 s band a skeleton needs; reserved image boxes (load.reserve-space) handle the visible jump.
- `start.teaching-empty`: Firwood's cabin grid empties only when no cabins are open, which the visitor cannot fix; the existing 'No cabins are open for booking right now.' already says what happened.
- `form.paste-friendly`: Nothing in Firwood's booker blocks paste and name and email already carry autocomplete tokens (cabin.html:35-36).
- `load.wait-ladder`: Firwood's page loads are small same-origin JSON calls with no observed wait in the 2 to 10 s band an indicator ladder needs.
- `load.stale-while-revalidate`: Firwood's eight-cabin list loads once per visit in well under a second; there is no slow refresh for cached data to cover.
- `start.contextual-tips`: Firwood has three self-explanatory screens (browse, cabin, booked); the one place needing a hint, the empty Saved list, is covered by the teaching empty state.
- `nav.back-restores`: Nothing in Firwood's pages or server blocks the back/forward cache (no unload listeners, no Cache-Control: no-store), so Back from a cabin page should already restore the grid; untested here because the review ran offline.

## Coverage

- Screens: u1 http://127.0.0.1:5304/index.html (driven), u2 http://127.0.0.1:5304/cabin.html?id=1 (driven), u3 http://127.0.0.1:5304/cabin.html?id=4 (driven), u4 http://127.0.0.1:5304/cabin.html?id=2 (driven), u5 http://127.0.0.1:5304/cabin.html?id=3 (driven), u6 http://127.0.0.1:5304/cabin.html?id=5 (driven), u7 http://127.0.0.1:5304/cabin.html?id=6 (driven), u8 http://127.0.0.1:5304/cabin.html?id=7 (driven)
- Packets answered: 8
- Changed by the reviewer: profile register utilitarian → balanced (set in the profile step)
- Assumptions: No owner to ask: register set to balanced, not utilitarian. The engine's 'dense surfaces' count comes from repeated cabin pages, but the hero copy, serif headings and illustrated photos read as a warm consumer booking site, not a tool. Visit frequency is rare: a holiday booking site is used a few times a year, so the product-level frequency is monthly (nearest of the allowed values; real use is a few times a year); per-surface frequencies are left at occasional. long-content dropped: cabin pages hold one short blurb (public/cabin.html:24), not long reading. Core verbs are booking (the #book-form on the cabin page) and choosing a cabin from the All cabins grid; saving is supporting, not core. The booking confirmation page (public/booking.html) was not crawled because reaching it needs a real POST; it is judged from source only.
- Scouting: skipped (--offline). Refute pass: not run.
- Requests held and aborted while probing: 8

## Offer

- Build first: load.reserve-space (s28). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
