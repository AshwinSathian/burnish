# burnish report: Firwood · Cabins within three hours of home

Reviewed 2026-12-21 · 8 screen(s) · 201 surfaces · burnish 1

## Where it stands

*2 surface(s) were stated by the reviewer, not detected.*

Firwood is a small, calm cabin-booking site whose two jobs are shortlisting cabins with the heart and booking dates. The biggest fix is honesty in pricing: the home page promises prices that include cleaning while cards show only the nightly rate. After that the booking form should tell guests about taken nights and refusals before they submit, show a pending Book, and the save heart should respond on tap with Undo replacing the confirm dialog. The rest are small static fixes (photo sizing, hover gating, tabular figures) and a single heart pop as the site's one flourish.

Already there: 1 foundation, 0 feel, 6 flow, 0 signature.

First three moves: **load.reserve-space** (s28); **layout.input-capability-queries** (s0); **type.tabular-nums** (s201).

## House rules

- **motion.** Firwood moves only where a core verb lands: the save heart pops once on save and the Book button scales on press; page changes, totals and lists change without travel, and every motion has a still form under reduced motion. *(from p19, p7, r53, r48, r39)* Check this rule: p19 fell in the refute pass.
- **feedback and messages.** Every Firwood error says what failed in plain words next to where it happened and offers Try again when the cause is transient; never 'Something went wrong.' *(from p13, p15, p10)*
- **forms.** The booking form shows what blocks a stay before submit (taken nights, date order), checks dates when they change, focuses the first bad field on a refused Book, and keeps native date and select controls. *(from p10, p11, p17, r60, r40)*
- **lists and data.** Reversible actions on the Saved list run at once with Undo in place; prices shown first include cleaning and linen for the stay they describe. *(from p12, p18, p16, r55, r56)*
- **navigation and state.** Firwood stays a plain multi-page site: real links, bfcache-friendly pages, prefetch on intent; no SPA router or page morphs. *(from p6, r54, r53)*
- **loading.** Photos reserve their 3:2 box; writes that are likely to succeed (save) flip at once and roll back visibly, writes that can be refused (booking) show a pending label until the server answers; no skeletons for sub-second loads. *(from p5, p14, p8, r51, r52)*
- **keyboard.** Focus moves to what needs attention (first error, Undo after a removal) and no motion runs on keyboard-triggered actions. *(from p11, p12)*
- **emphasis.** One ember accent for the act of booking and saving; no glows, spotlights or card tricks on the cabin grid, and hover effects only for real pointers. *(from p3, p19, r40, r34)* Check this rule: p19 fell in the refute pass.

## Roadmap

### 1. Reserve space for media before it loads · adopt
- What: `load.reserve-space`, form `attributes` [none]
- Where: u1 article:nth-of-type(1) > img
- Because: Firwood's cabin photos are all 1200×800 SVGs loaded lazily in the grid and set by script on the cabin page, with no width or height, so the card text and the booking column jump as each photo arrives
- Evidence: s28.reserved_space, p.platforms
- Cost: effort S; a11y: none; risk: all photos must stay 3:2
- Grade: V · tier foundation · refute: stands
- Verify: With network throttled, the home grid and a cabin page show no layout shift when photos load (CLS near 0 in DevTools)

### 2. Hover styles keyed to input, not width · adopt
- What: `layout.input-capability-queries`, form `gated-hover` [none]
- Where: [public/app.css:50](public/app.css#L50) (product)
- Because: Firwood's cabin cards raise a shadow on :hover and most of its guests browse on phones, where a tap leaves the card stuck in its hover shadow; the six hover rules are ungated
- Evidence: s0.hover_gated, s0.hover_rules, p.input
- Cost: effort S; a11y: none; focus styles stay outside the query; risk: touch laptops lose hover shadow, which is cosmetic
- Grade: V · tier foundation · refute: stands
- Verify: In device emulation with touch, tapping a cabin card or heart leaves no hover shadow or background behind

### 3. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `live-figures` [none]
- Where: [public/cabin.js:17 summary() rewrites #sum-stay, #sum-total and the Book label on every date input](public/cabin.js:17 summary() rewrites #sum-stay, #sum-total and the Book label on every date input)
- Because: Firwood's booking summary rewrites the stay, total and the 'Book 2 nights · £319' label on every date change, and right-aligned prices in .sum dd jitter in width as digits change
- Evidence: p.purpose
- Cost: effort S; a11y: none; risk: check the system face's figures still look right
- Grade: C · tier foundation · refute: stands
- Verify: Change the Leave date on a cabin page: the £ figures in the summary keep their right edge and width

### 4. Balanced headings, pretty paragraphs · adopt
- What: `type.balance-pretty`, form `headings-balance` [none]
- Where: [public/index.html:6](public/index.html#L6) (u1 h1)
- Because: Firwood's hero h1 'Cabins within three hours of home' and long cabin names such as 'Lowmoor Shepherd's Hut' wrap at phone widths, and balance keeps those serif headings from ending on one word
- Evidence: s16.balanced, p.purpose
- Cost: effort S; a11y: none; risk: falls back to normal wrapping
- Grade: V · tier foundation · support: text-wrap: pretty limited (Chrome 117, Safari 26, no Firefox); balance widely available; checked 2026-12-20 on webstatus.dev; fallback: norm · refute: stands
- Verify: At 375px wide, the home h1 and the Lowmoor Shepherd's Hut card name break into even lines

### 5. Prerender the next page on intent · adopt
- What: `nav.prerender-on-intent`, form `prefetch-moderate` [none]
- Where: [public/index.html:30](public/index.html#L30) (product)
- Because: Firwood is a three-page multi-page site whose main next click is from the cabin grid to a cabin page; prefetching cabin.html on hover or press means the booking page arrives ready
- Evidence: p.platforms, p.purpose
- Cost: effort S; a11y: no visible change; risk: exclude booking.html; cabin pages have no GET side effects
- Grade: V · tier foundation · support: speculation-rules limited availability (Chrome and Edge since 2023-01-10, Safari 2026-12-14, no Firefox), checked 2026-12-20 on webstatus.de · refute: stands
- Verify: In Chrome DevTools Application > Speculative loads, hovering a cabin card shows cabin.html?id=N prefetched, and booking.html never appears

### 6. Layered, tinted shadows · adopt
- What: `surface.layered-shadows`, form `two-layer` [none]
- Where: [public/app.css:67 .booker (box-shadow 0 10px 30px) and public/app.css:50 .stay:hover](public/app.css:67 .booker (box-shadow 0 10px 30px) and public/app.css:50 .stay:hover)
- Because: Firwood's booking panel and hovered cabin cards use one large grey shadow (0 10px 30px); a contact layer plus an ambient layer tinted from --ink ties the panel to the page
- Evidence: p.register, p.platforms
- Cost: effort S; a11y: booker keeps its 1px --line border, so the edge survives forced colours; risk: paint cost on 8 cards is negligible
- Grade: C · tier foundation · refute: stands
- Verify: The .booker and .stay:hover shadows are two layers using rgb from --ink, and the booker still shows its border with shadows off

### 7. Pending state on click · adopt
- What: `feedback.instant-pending`, form `label-swap` [none]
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book-form)
- Because: Firwood's booking POST takes about 700ms and the Book button stays live and unchanged, so a guest can tap it twice and see nothing happen; switching it to 'Booking…' with aria-busy in the submit handler shows the stay is being made
- Evidence: s64.pending_state, p.frequency
- Cost: effort S; a11y: 4.1.3: the existing #book-err alert announces failure; aria-busy on the button; risk: restore the label on the 409 and network-error paths
- Grade: C · tier feel · refute: stands
- Verify: Submit a valid booking: the button reads 'Booking…' and ignores a second tap until the confirmation page loads; on a 409 it returns to 'Book 2 nights · £…'

### 8. Press scale · adopt
- What: `feedback.press-scale`, form `scale-active` [micro]
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book)
- Because: Firwood's Book button is the one press that commits a stay, and today its only pressed cue is the hover colour, which touch users never see; a 0.97 scale on :active acknowledges the tap before the 700ms booking request returns
- Evidence: s42.press_feedback, s42.count_in_container, p.input
- Cost: effort S; a11y: 2.3.3: tint-only under prefers-reduced-motion; risk: apply to .btn.primary only, not every button
- Grade: C · tier feel · refute: stands
- Verify: On a phone, pressing Book visibly shrinks the button while held; with reduced motion on, only the fill darkens

### 9. Show the total price from the first price · adapt
- What: `trust.all-in-price`, form `total-first` [none], adapted: Lodging prices vary with nights, so the card total is stated for the same default Friday-to-Sunday stay the booking form prefills, with the nightly rate kept as secondary text
- Where: [public/browse.js:16](public/browse.js#L16) (product)
- Because: Firwood's home page says 'Every price includes cleaning and linen', yet each card shows only the nightly rate (Fernhollow '£142 a night') and the mandatory £35 to £55 cleaning fee appears only in the booking panel; the cards and the panel headline should lead with the all-in total for the default two-night weekend, with the nightly rate and cleaning below it
- Evidence: p.purpose, p.audience
- Cost: effort S; a11y: 1.3.1: breakdown sits next to the total it explains; risk: the total depends on nights; label it with the nights it covers
- Grade: LAW · tier flow · refute: stands
- Verify: On the home page each card's bold price equals nightly × 2 + cleaning for the default weekend (Fernhollow £319 for 2 nights) and matches the Book button on its cabin page

### 10. Validate on leave, clear on fix · adopt
- What: `form.validation-timing`, form `blur-then-live` [none]
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book-form)
- Because: Firwood's booking form only checks dates on submit, so a guest who picks nights that clash with an existing stay (Fernhollow is taken 15 to 18 January) finds out after filling name and email; checking the dates when either date changes, and clearing the message once fixed, puts the clash next to the date inputs at the moment they choose
- Evidence: s49.validates_on, p.input, p.audience
- Cost: effort S; a11y: 3.3.1: #dates-err tied to both date inputs with aria-describedby; risk: name and email stay submit-only on a first pass
- Grade: R · tier flow · refute: stands
- Verify: On cabin.html?id=1, set Arrive 16 Jan 2027 and Leave 17 Jan 2027: the clash message appears under the dates before Book is pressed, and disappears when Leave is moved before 15 Jan

### 11. Optimistic update with visible rollback · adopt
- What: `load.optimistic`, form `local-optimistic` [none]
- Where: u1 article:nth-of-type(1) > button
- Because: Saving a cabin is one of Firwood's two core verbs, and the heart waits 250ms for PUT/DELETE before it fills; flipping it on tap and reverting with the existing 'couldn't update your saved cabins' alert makes shortlisting feel immediate
- Evidence: s41.optimistic, s41.pending_state, p.core_verbs
- Cost: effort S; a11y: aria-pressed flips with the glyph; the alert announces a rollback; risk: disable the heart while its request is in flight to avoid racing PUT and DELETE
- Grade: C · tier flow · refute: stands
- Verify: Throttle the network and tap an empty heart: it fills at once and the Saved strip updates after the reply; block /api/saved and it empties again with the alert shown

### 12. Undo instead of confirm · adopt
- What: `undo.instead-of-confirm`, form `undo-inline` [none]
- Where: u1 li:nth-of-type(1) > button
- Because: Firwood asks 'Remove Fernhollow from your saved cabins?' in a window.confirm for an action that one heart tap reverses; removing at once with an Undo in the card's slot drops a dialog people learn to click through
- Evidence: s1.confirm, s1.count_in_container, p.frequency
- Cost: effort S; a11y: 4.1.3: status region announces the removal; focus to Undo; Undo does not time out; risk: Undo re-sends PUT /api/saved/:id
- Grade: V · tier flow · refute: stands
- Verify: Remove a saved cabin: no browser dialog appears, the slot reads 'Removed <cabin> · Undo', and Undo restores it and the grid heart

### 13. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: [public/booking.html:18](public/booking.html#L18) (u2 #load-error)
- Because: When a Firwood cabin page fails to load it shows only 'Something went wrong.' with no way back, while the home page already says what failed and offers Try again; the cabin page should do the same
- Evidence: s61.error_generic, s61.error_retry
- Cost: effort S; a11y: role=alert already on #load-error; risk: a 404 (no such cabin) gets a link to all cabins, not Retry
- Grade: V · tier flow · refute: stands
- Verify: Stop the server and open cabin.html?id=1: the alert says the cabin couldn't load and shows Try again; cabin.html?id=99 says there's no such cabin with a link to the grid

### 14. Focus the first error on submit · adopt
- What: `form.focus-first-error`, form `focus-field` [none]
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book-form)
- Because: Firwood's booking form on phones runs past one screen, and a refused Book leaves focus on the button while the dates error sits above the fold; moving focus to the first bad field (Arrive, Your name or Email) shows what to fix
- Evidence: s49.validates_on, p.input
- Cost: effort S; a11y: messages linked with aria-describedby so the focused field reads its error; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Press Book with the name empty: focus lands in 'Your name' and the screen reader reads the 'Add your name' message

### 15. Degrade by region, not by page · adopt
- What: `load.degraded-partial`, form `region-error` [none]
- Where: [public/browse.js:64](public/browse.js#L64) (product)
- Because: Firwood's home page loads the cabin grid and the Saved strip in one Promise.all, so if only /api/saved fails the guest sees no cabins at all; loading them separately lets the grid render and the Saved strip show its own retry
- Evidence: p.purpose
- Cost: effort S; a11y: Saved region error uses the same role=alert style; risk: hearts must still show saved state from /api/cabins
- Grade: V · tier flow · refute: stands
- Verify: Make /api/saved return 500: the eight cabins still render, and the Saved section says it couldn't load with Try again

### 16. Teaching empty state · adopt
- What: `start.teaching-empty`, form `pull-tip` [none]
- Where: [public/booking.html:14](public/booking.html#L14) (u1 #saved)
- Because: Firwood's empty Saved strip says only 'No saved cabins yet.' without saying how to fill it; 'Tap ♡ on a cabin to keep it here' teaches the heart that fills it
- Evidence: s37.empty_state, p.audience
- Cost: effort S; a11y: heart named in text, not by glyph only: 'Tap the heart (Save) on a cabin'; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Remove every saved cabin: the Saved strip says how to save one

## Off catalogue

### 1. The booking form shows the nights already taken for this cabin beside the date i · adapt
- What: The booking form shows the nights already taken for this cabin beside the date inputs, so guests choose free dates instead of learning of a clash from an error, adapted: No catalogue block covers availability on a native date input; this is a text list rather than a custom calendar to keep the native picker
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book-form)
- Because: Firwood's cabin.js already fetches the booked ranges and only uses them to refuse a submit; on Fernhollow a guest picking mid-January finds out after typing name and email. Listing the taken nights under Arrive and Leave lets them pick free dates first
- Evidence: s49.validates_on, p.purpose
- Cost: effort S; a11y: plain text tied to the date inputs with aria-describedby; risk: hide the line when there are no bookings
- Grade: J · tier flow · refute: stands
- Verify: Open cabin.html?id=1: under the dates it lists Fri 15 Jan to Mon 18 Jan as booked; cabin.html?id=3 shows no line

- Avoid when: Cabins with many bookings, where a list grows long and a calendar with blocked days fits better; hiding taken nights only in the native picker, which cannot mark them

## Already there

- `i18n.locale-format` on s25 (p.audience, s25.live)
- `form.submit-stays-enabled` on s49, s72, s94, s116, s139, s162, s184 (s49.disabled_until_valid, s72.disabled_until_valid, s94.disabled_until_valid, s116.disabled_until_valid, s139.disabled_until_valid, s162.disabled_until_valid, s184.disabled_until_valid)
- `form.autocomplete-tokens` on s44, s45, s46, s47, s48, s67, s68, s69, s70, s71, s89, s90, s91, s92, s93, s111, s112, s113, s114, s115, s134, s135, s136, s137, s138, s157, s158, s159, s160, s161, s179, s180, s181, s182, s183 (s44.autocomplete_missing, s45.autocomplete_missing, s46.autocomplete_missing, s47.autocomplete_missing, s48.autocomplete_missing, s67.autocomplete_missing, s68.autocomplete_missing, s69.autocomplete_missing, s70.autocomplete_missing, s71.autocomplete_missing, s89.autocomplete_missing, s90.autocomplete_missing, s91.autocomplete_missing, s92.autocomplete_missing, s93.autocomplete_missing, s111.autocomplete_missing, s112.autocomplete_missing, s113.autocomplete_missing, s114.autocomplete_missing, s115.autocomplete_missing, s134.autocomplete_missing, s135.autocomplete_missing, s136.autocomplete_missing, s137.autocomplete_missing, s138.autocomplete_missing, s157.autocomplete_missing, s158.autocomplete_missing, s159.autocomplete_missing, s160.autocomplete_missing, s161.autocomplete_missing, s179.autocomplete_missing, s180.autocomplete_missing, s181.autocomplete_missing, s182.autocomplete_missing, s183.autocomplete_missing)
- `nav.real-links` on s14, s50, s73, s95, s117, s140, s163, s185 (s14.is_anchor, s50.is_anchor, s73.is_anchor, s95.is_anchor, s117.is_anchor, s140.is_anchor, s163.is_anchor, s185.is_anchor)
- `overlay.message-routing` on s39, s61, s62, s83, s84, s105, s106, s128, s129, s151, s152, s173, s174, s196, s197 (s39.toast_errors, s61.toast_errors, s62.toast_errors, s83.toast_errors, s84.toast_errors, s105.toast_errors, s106.toast_errors, s128.toast_errors, s129.toast_errors, s151.toast_errors, s152.toast_errors, s173.toast_errors, s174.toast_errors, s196.toast_errors, s197.toast_errors)
- `form.name-fields` on s47 (s47.autocomplete_missing)
- `form.smart-defaults` on s49 (p.purpose, s49.validates_on)

## Considered and rejected

**no-surface**
- `surface.color-scheme`: Named in survey v20, but no surface of the kind it needs was found or added.
- `type.stable-weight` on s14: Firwood's header nav (Cabins, Saved) has no selected state at all, so no weight change exists to stabilise
- `layout.safe-areas` on s0: Firwood sets no viewport-fit=cover and has no fixed or sticky bottom bar on mobile, so the insets are zero
- `feedback.copied-in-place`: Named in survey v27, but no surface of the kind it needs was found or added.
- `list.partial-update`: Named in survey v32, but no surface of the kind it needs was found or added.
- `nav.url-as-state`: Named in survey v10, but no surface of the kind it needs was found or added.

**evidence-thin**
- `type.hierarchy-roles` on s16: Firwood's screens already have one top size each: the 52px serif hero h1 over a 19px grey lede on the home page, 26px h2 section heads and 21px h3 card names; nothing competes in the screenshots
- `type.line-height-by-size` on s16: Firwood's app.css already sets headings to line-height 1.15 and body text to 1.5, which is the stepped form this block asks for
- `type.tracking-by-size` on s16: Firwood's only display size, the hero h1, already carries letter-spacing -0.01em, and the site has no uppercase labels to open up
- `type.three-text-levels` on s24: Firwood uses --ink and --soft for primary and secondary text and the card meta already reads as secondary; there is no third kind of text on cards or the booking form that needs a tertiary level
- `type.text-box-trim` on s42: Firwood's Book, Remove and heart labels sit visually centred in the screenshots, so there is no low-sitting label to correct
- `surface.image-edge-outline` on s28: Firwood's card photos sit inside the card's border, and the detail and saved photos are full-colour illustrated scenes with saturated skies and dark ground; none bleeds into the white page in the screenshots
- `surface.theme-color-chrome` on s0: Firwood's header is the same white as the page, so the browser's default chrome already matches
- `surface.overscroll-canvas-match` on s0: Firwood's header, page and bottom are all white, so overscroll shows the same white
- `motion.reduced-motion-complete` on s0: Firwood's only motion is short background and shadow fades with no travel or scale, which reduced-motion users are not asked to lose
- `gesture.keyboard-avoidance` on s48: Firwood's booking form scrolls with the page and has no fixed bottom bar, so the browser's own scroll-into-view keeps the focused name and email fields visible
- `feedback.anti-flicker-guard` on s40: Firwood shows no loading indicator anywhere to guard, and server.mjs answers its GET routes with no delay
- `list.swipe-actions` on s37: Firwood's Saved strip holds a handful of cabins with a visible Remove on each; nobody works through it often enough for a swipe shortcut
- `list.empty-transition` on s37: Emptying Firwood's Saved strip is not a goal anyone works toward; the existing 'No saved cabins yet.' text swap is enough
- `load.skeleton-layout-true` on s40: Firwood's /api/cabins answers with no server delay and the grid is eight cards; the measured wait is mostly the lazy SVG photos, which reserved image space handles
- `load.blur-up` on s28: Firwood's cabin photos are 2.6KB SVG illustrations that arrive almost at once; a blurred preview would add bytes for no visible wait
- `form.paste-friendly` on s48: Firwood's name and email fields accept paste and carry autocomplete tokens; there is nothing to normalise
- `undo.tiered-guard` on s1: Firwood has no destructive action beyond un-saving a cabin, so there are no tiers to grade
- `load.wait-ladder` on s40: Firwood's GET routes return with no server delay and the pages show no indicator at all, which is the ladder's 'nothing under 1s' rung already
- `load.stale-while-revalidate` on s40: Firwood's grid is revisited a few times per trip and loads with no server delay; there is no blank-to-spinner wait to remove
- `start.contextual-tips` on s0: Firwood is three simple pages with labelled controls; nothing needs a tip beyond the Saved empty state

**cost-exceeds-gain**
- `layout.container-queries` on s0: Firwood's Saved row only ever renders in one place on the home page; its cramped desktop layout is fixed by a wider grid minimum in app.css, not a container wrapper
- `motion.tokens` on s0: Firwood has two transition durations in all (150ms backgrounds, 200ms card shadow); a token file for two values is ceremony
- `feedback.number-roll` on s201: Firwood's booking total changes only when the guest edits a date, a few times per visit; rolling money digits is effort M for a figure read once, and tabular figures already stop the jitter
- `nav.shared-element-expand` on s36: Firwood's cabin.html keeps #detail hidden and sets #photo's src only after two API calls return, so there is no destination photo at the transition's first frame; the morph would need the page to render the photo server-side first
- `undo.soft-delete` on s1: A Firwood saved cabin is a bookmark to a listing that stays on the grid; re-saving it is one tap, so a trash view adds a screen for nothing

**conflict**
- `surface.alpha-borders` on s59: The only bordered surface found is Firwood's guests select, a control boundary that must keep its measured #c9cfcc border, which an alpha border would weaken
- `form.customizable-select` on s46: Firwood's guests select is used mostly on phones, where base-select would replace the OS picker; the select already matches the inputs with app borders and radius
- `list.no-dead-zones` on s38: Firwood's cabin grid and Saved strip are deliberately separate bordered cards whose gaps separate them; the facts chips are not interactive
- `feedback.instant-pending` on s41: Firwood's heart is better flipped optimistically (load.optimistic), and a pending state on the heart would contradict the saved state already shown
- `feedback.confirm-on-control` on s42: Firwood's Book submit navigates to booking.html, whose 'You're booked' page is itself the confirmation
- `gesture.hold-to-confirm` on s1: Removing a Firwood saved cabin is fully reversible, so undo beats any guard there
- `gesture.slide-to-confirm` on s1: Removing a Firwood saved cabin is reversible and the site is used with a mouse as well as touch, so a drag guard is both unneeded and a 2.5.7 problem
- `surface.press-elevation` on s42: Firwood's Book button takes press-scale instead; running both on one button doubles the press cue
- `status.offline-queue` on s0: Firwood's main write is booking nights other guests compete for, the seat-booking case the block rules out for queued writes
- `load.optimistic` on s64: A Firwood booking can be refused with 409 when someone else took the nights, so showing it done before the server agrees would be a false confirmation
- `fl.mouse-spotlight` on s36: Firwood is a light theme browsed mostly on phones; a spotlight would wash out the white card text and nothing hovers on touch
- `fl.border-glow` on s36: Firwood's cards are light with a pale --line border; a coloured glow on a light theme reads as selection, and most guests are on touch
- `fl.card-flip` on s36: Firwood's cabin cards already navigate to the cabin page on click; a flip would add a second action and hide price and details

**frequency**
- `nav.cross-document-transitions` on s0: The engine scores Firwood's page-wide surface as constant, so a page transition on every navigation fails the motion gate; cabin.html also fills its main only after two fetches, so the crossfade would land on an empty page

**native-does-it**
- `form.typeable-dates` on s44: Firwood's Arrive and Leave are native date inputs, which accept typed dates and offer a picker, the picker-first layout the block itself recommends for near-term bookings
- `nav.back-restores` on s0: Firwood is plain multi-page HTML with no unload listeners and no no-store headers, so the browser's back/forward cache already restores the grid and its scroll

**register**
- `fl.magnetic-button` on s42: Firwood's balanced register has one signature budget and it goes to the save heart; the Book button is a form submit people aim at deliberately

**withdrawn**
- `list.remove-collapse-undo` on s37: Duplicates p12 on the same Remove button

**refuted**
- `fl.like-pop` on s2: Saving is a side feature next to booking, the product's core verb, so the Fit (a like or save that is the core verb of a consumer app) is not met, and the surface is pointer use, where the vibration does nothing.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.hue-consistent-neutrals`, `surface.banding-avoidance`, `type.proximity-grouping`, `layout.logical-properties`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `start.permission-priming`, `form.save-status`, `form.forgiving-formats`, `load.long-job-survives`, `nav.peek-split-view`, `nav.remember-last-choice`, `overlay.selection-toolbar`, `notif.granular`, `notif.panel`, `fl.card-swipe-stack`, `fl.accordion-strips`, `fl.avatar-fan`, `motion.masked-reveal`

**deferred**
- `load.interaction-budget` after load.optimistic: The only Firwood interaction that misses the next frame is the heart waiting 250ms for the server; flipping it optimistically fixes it at the source, so this block waits on that change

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

- `type.hierarchy-roles`: Firwood's screens already have one top size each: the 52px serif hero h1 over a 19px grey lede on the home page, 26px h2 section heads and 21px h3 card names; nothing competes in the screenshots
- `type.line-height-by-size`: Firwood's app.css already sets headings to line-height 1.15 and body text to 1.5, which is the stepped form this block asks for
- `type.tracking-by-size`: Firwood's only display size, the hero h1, already carries letter-spacing -0.01em, and the site has no uppercase labels to open up
- `type.three-text-levels`: Firwood uses --ink and --soft for primary and secondary text and the card meta already reads as secondary; there is no third kind of text on cards or the booking form that needs a tertiary level
- `type.text-box-trim`: Firwood's Book, Remove and heart labels sit visually centred in the screenshots, so there is no low-sitting label to correct
- `surface.image-edge-outline`: Firwood's card photos sit inside the card's border, and the detail and saved photos are full-colour illustrated scenes with saturated skies and dark ground; none bleeds into the white page in the screenshots
- `surface.theme-color-chrome`: Firwood's header is the same white as the page, so the browser's default chrome already matches
- `surface.overscroll-canvas-match`: Firwood's header, page and bottom are all white, so overscroll shows the same white
- `motion.reduced-motion-complete`: Firwood's only motion is short background and shadow fades with no travel or scale, which reduced-motion users are not asked to lose
- `gesture.keyboard-avoidance`: Firwood's booking form scrolls with the page and has no fixed bottom bar, so the browser's own scroll-into-view keeps the focused name and email fields visible
- `feedback.anti-flicker-guard`: Firwood shows no loading indicator anywhere to guard, and server.mjs answers its GET routes with no delay
- `list.swipe-actions`: Firwood's Saved strip holds a handful of cabins with a visible Remove on each; nobody works through it often enough for a swipe shortcut
- `list.empty-transition`: Emptying Firwood's Saved strip is not a goal anyone works toward; the existing 'No saved cabins yet.' text swap is enough
- `load.skeleton-layout-true`: Firwood's /api/cabins answers with no server delay and the grid is eight cards; the measured wait is mostly the lazy SVG photos, which reserved image space handles
- `load.blur-up`: Firwood's cabin photos are 2.6KB SVG illustrations that arrive almost at once; a blurred preview would add bytes for no visible wait
- `form.paste-friendly`: Firwood's name and email fields accept paste and carry autocomplete tokens; there is nothing to normalise
- `undo.tiered-guard`: Firwood has no destructive action beyond un-saving a cabin, so there are no tiers to grade
- `load.wait-ladder`: Firwood's GET routes return with no server delay and the pages show no indicator at all, which is the ladder's 'nothing under 1s' rung already
- `load.stale-while-revalidate`: Firwood's grid is revisited a few times per trip and loads with no server delay; there is no blank-to-spinner wait to remove
- `start.contextual-tips`: Firwood is three simple pages with labelled controls; nothing needs a tip beyond the Saved empty state

## Coverage

- Screens: u1 http://127.0.0.1:5303/index.html (driven), u2 http://127.0.0.1:5303/cabin.html?id=1 (driven), u3 http://127.0.0.1:5303/cabin.html?id=4 (driven), u4 http://127.0.0.1:5303/cabin.html?id=2 (driven), u5 http://127.0.0.1:5303/cabin.html?id=3 (driven), u6 http://127.0.0.1:5303/cabin.html?id=5 (driven), u7 http://127.0.0.1:5303/cabin.html?id=6 (driven), u8 http://127.0.0.1:5303/cabin.html?id=7 (driven)
- Packets answered: 10
- Changed by the reviewer: s2 frequency occasional → occasional (Hearts on the Firwood grid are tapped a handful of times per visit while shortlisting cabins); s42 frequency occasional → rare (A Firwood guest books once per trip; the Book button is pressed once per visit at most); s1 frequency occasional → rare (Removing a cabin from Firwood's Saved strip happens rarely, at the end of shortlisting); profile register utilitarian → balanced (set in the profile step)
- Assumptions: No .burnish.md and nobody to ask: audience and frequency inferred from copy ('Cabins within three hours of home', GBP, en-GB dates) Register set to balanced because the site uses a serif display face and warm illustrated photos, not a dense tool UI; the engine's 'utilitarian' came from counting inputs across eight identical cabin pages Core verbs: booking (the form on every cabin page) and saving (hearts plus the Saved strip) No dark theme exists and none is assumed
- Scouting: skipped (--offline). Refute pass: {"stands":17,"falls":1,"unsure":0}.
- Requests held and aborted while probing: 8

## Offer

- Build first: load.reserve-space (s28). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
