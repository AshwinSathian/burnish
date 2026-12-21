# burnish report: Firwood · Cabins within three hours of home

Reviewed 2026-12-21 · 8 screen(s) · 202 surfaces · burnish 1

## Where it stands

*3 surface(s) were stated by the reviewer, not detected.*

Firwood is a calm, well-built three-page cabin booking site; its gaps are in trust and in the booking moment rather than in polish. The headline price leaves out a mandatory cleaning fee that the hero says is included, the Book button can post twice, and date clashes surface only after name and email are typed. Smaller fixes: optimistic save on the heart, Undo instead of a confirm dialog on Saved, honest per-cabin feature chips, a recoverable error on the cabin page, reserved photo space and static placeholders. One micro pop on save is the only flourish.

Already there: 3 foundation, 1 feel, 9 flow, 1 signature.

First three moves: **load.reserve-space** (s28); **layout.input-capability-queries** (s0); **nav.prerender-on-intent** (s0).

## House rules

- **motion.** Firwood moves almost nothing: colour and shadow fades only, plus one pop when a cabin is saved. Page changes, totals and cards do not animate. *(from p21, r47, r48, r49, r45, r42)*
- **feedback and messages.** Every press answers in the next frame: the heart flips before the server replies, Book says 'Booking…' while it posts, and a failure says what failed and offers Try again in the region it happened. *(from p6, p15, p14, p16, r44)*
- **forms.** The booker checks dates as they are chosen against the booked ranges it already has, keeps name and email to submit time, and on a refused submit puts focus in the first field to fix. *(from p11, p12, r54, r39)*
- **lists and data.** What a card or chip says must come from the cabin's data, and the first price shown is the total a guest pays, cleaning included. Reversible removals take Undo, never a dialog. *(from p20, p19, p13, r55, r56)*
- **navigation and state.** Stay a multi-page site with real links; keep pages bfcache-eligible and prerender the cabin page on press rather than adding client routing or transitions. *(from p5, r47, r53)*
- **loading.** Reserve the size of every photo and show static, layout-matched placeholders while data loads; no spinners or shimmer, and one failed request never blanks the whole page. *(from p4, p8, p9, p16, r50, r58)*
- **keyboard.** Keyboard paths get the same states as pointer: hover effects are gated to hover-capable input, focus styles never are, and moved focus lands on Undo or the first faulty field. *(from p3, p10, p12, p13)* Check this rule: p10 fell in the refute pass.
- **emphasis.** Emphasis goes to booking and saving: the ember fill is reserved for Book and the saved heart, the phone book bar shows only when the booker is off screen, and no cursor lights, glows or flips on cards. *(from p18, p21, r1, r19, r20)*

## Roadmap

### 1. Reserve space for media before it loads · adopt
- What: `load.reserve-space`, form `attributes` [none]
- Where: u1 article:nth-of-type(1) > img
- Because: Firwood builds its eight cabin cards and Saved thumbnails in browse.js with img elements that carry no width/height, and CSS sets height:auto, so the grid and the Saved row jump as each photo arrives; the photos have a fixed ratio, so width and height attributes reserve it.
- Evidence: s28.reserved_space, p.platforms
- Cost: effort S; a11y: none; risk: none if the attributes match the photos' ratio
- Grade: V · tier foundation · refute: stands
- Verify: With network throttled to Slow 3G, load index.html: card text does not move when the photos paint (CLS near 0 in the Performance panel).

### 2. Hover styles keyed to input, not width · adopt
- What: `layout.input-capability-queries`, form `gated-hover` [none]
- Where: [public/app.css:47](public/app.css#L47) (product)
- Because: Firwood is browsed on phones (input touch) and its six :hover rules, notably the card lift shadow on .stay and the ember darkening on Book, stick after a tap on touch screens.
- Evidence: s0.hover_gated, s0.hover_rules, p.input
- Cost: effort S; a11y: none; focus styles stay outside the query; risk: low
- Grade: V · tier foundation · refute: stands
- Verify: In device emulation with touch, tapping a cabin card's heart leaves no hover shadow on the card; with a mouse the shadow still shows.

### 3. Prerender the next page on intent · adopt
- What: `nav.prerender-on-intent`, form `prerender-conservative` [none]
- Where: [public/index.html:33](public/index.html#L33) (product)
- Because: Firwood's main path is index.html card -> cabin.html?id=N, and cabin.html shows nothing until two API calls return; prerendering the cabin page on pointer-down lets the photo, price and booker be ready when the tap lands. Only the read-only /cabin.html links are listed, never booking or API paths.
- Evidence: p.platforms, p.purpose
- Cost: effort S; a11y: none; risk: an extra GET of /api/cabins/N per pressed card; unsupported browsers ignore the rules
- Grade: V · tier foundation · support: speculation-rules limited availability (Chrome and Edge since 2023-01-10, Safari 2026-12-14, no Firefox), checked 2026-12-20 on webstatus.de · refute: stands
- Verify: In Chrome DevTools > Application > Speculative loads, pressing a cabin card shows /cabin.html?id=N as prerendered, and the cabin page appears without the blank #detail flash.

### 4. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `live-figures` [none]
- Where: [public/cabin.js:19 #sum-total, #sum-stay, #book label](public/cabin.js:19 #sum-total, #sum-stay, #book label)
- Because: On Firwood's cabin page the nights line, total and the 'Book 2 nights · £319' label rewrite on every date change; tabular figures stop the right-aligned totals from shifting width as digits change.
- Evidence: p.purpose
- Cost: effort S; a11y: none; risk: check the system UI font's 1 looks right
- Grade: C · tier foundation · refute: stands
- Verify: Change the Leave date from 27 to 28 Dec on cabin.html?id=1: the £ column in .sum keeps its right edge and digit widths.

### 5. Balanced headings, pretty paragraphs · adopt
- What: `type.balance-pretty`, form `headings-balance` [none]
- Where: [public/index.html:6](public/index.html#L6) (u1 h1)
- Because: Firwood's hero 'Cabins within three hours of home' and long cabin names like 'Lowmoor Shepherd's Hut' wrap onto two lines on phones; balance evens them and pretty keeps the blurb and lede from ending on one word.
- Evidence: s16.balanced, p.purpose
- Cost: effort S; a11y: none; risk: none; unsupported browsers wrap normally
- Grade: V · tier foundation · support: text-wrap: pretty limited (Chrome 117, Safari 26, no Firefox); balance widely available; checked 2026-12-20 on webstatus.dev; fallback: norm · refute: stands
- Verify: At 375px width the hero h1 and the h3 'Lowmoor Shepherd's Hut' break into two lines of similar length.

### 6. Pending state on click · adopt
- What: `feedback.instant-pending`, form `label-swap` [none]
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book-form)
- Because: Firwood's Book button reads 'Book 2 nights · £319' and nothing changes during the ~700ms POST /api/bookings, so a guest can press it again and post a second booking; on submit the label becomes 'Booking…' at the same width and further presses are ignored until the request settles.
- Evidence: s64.pending_state, p.core_verbs
- Cost: effort S; a11y: 4.1.3: announce the outcome once; keep focus on the button; risk: re-enable on 409/422 so the guest can pick new dates
- Grade: C · tier feel · refute: stands
- Verify: On cabin.html?id=1 with valid name/email, double-click Book: one POST appears in the Network panel and the button shows 'Booking…' until booking.html loads.

### 7. Skeletons that match the content, handed off in place · adopt
- What: `load.skeleton-layout-true`, form `static-matched` [none]
- Where: [public/browse.js:63](public/browse.js#L63) (u1 body), u2 body
- Because: Firwood's index shows the hero and empty 'Saved' and 'All cabins' headings until both API calls return (load_ms 1500), then eight cards and the Saved tiles drop in; static grey blocks in the card and tile shape, in --mist, hold the grid in place with no animation.
- Evidence: s40.skeleton, s40.load_ms
- Cost: effort S; a11y: mark the placeholder region aria-busy and hide the blocks from the accessibility tree; risk: low
- Grade: V · tier feel · depends on load.reserve-space · refute: unsure
- Verify: Throttle to Slow 3G and load index.html: six grey card shapes and one tile shape show at once and are replaced in place, with no jump in the section heads.
- Also on s63 (p9): Firwood's cabin page keeps #detail hidden and shows only the header until two API calls return, so a guest who tapped a card sees a blank page; a static photo block, name lines and a booker outline in --mist show the page at once. Verify: Throttle to Slow 3G and open cabin.html?id=1: the photo box and booker outline appear immediately and fill in place.

### 8. Show the total price from the first price · adopt
- What: `trust.all-in-price`, form `total-first` [none]
- Where: [public/browse.js:18](public/browse.js#L18) (product)
- Because: Firwood's hero says 'Every price includes cleaning and linen', yet each card shows only the nightly rate (Fernhollow £142) and the cabin page then adds a mandatory £35-55 'Cleaning and linen' line, so the first price a UK guest sees leaves out a compulsory fee and the page contradicts itself. Cards and the booker headline should lead with the all-in total for the default dates (Fernhollow 'Fri-Sun, £319 total, incl. cleaning'), with the nightly rate as the breakdown, or the claim must go.
- Evidence: p.audience, p.purpose
- Cost: effort S; a11y: 1.3.1: the total and its breakdown in one element; 4.1.3 total changes already update the Book label; risk: cleaning is per stay, so a per-night all-in figure needs a stated length of stay
- Grade: LAW · tier flow · refute: stands
- Verify: On index.html Fernhollow's card shows '£319 total for Fri-Sun, incl. cleaning'; on cabin.html?id=1 the booker headline is the same £319 with '£142 a night + £35 cleaning' below it; the hero claim matches what is shown.

### 9. Validate on leave, clear on fix · adapt
- What: `form.validation-timing`, form `blur-then-live` [none], adapted: Only the dates validate live: on each change of Arrive or Leave, run the existing datesProblem() and show #dates-err (booked clash, leave before arrive); name and email keep submit-time checks.
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book-form)
- Because: Firwood already loads each cabin's booked ranges (/api/cabins/N/booked) but only tells the guest 'Someone is staying Fri 15 Jan to Mon 18 Jan' after they have typed their name and email and pressed Book; checking the dates as they change puts the clash next to the date fields when the guest is choosing them.
- Evidence: s49.validates_on, p.audience
- Cost: effort S; a11y: #dates-err needs aria-live=polite and aria-describedby from both date inputs; risk: do not show 'Choose the days' before the guest has touched the fields
- Grade: R · tier flow · refute: stands
- Verify: On cabin.html?id=1 set Arrive 2027-01-16, Leave 2027-01-19: the clash message appears under the dates at once, before Book is pressed; moving Arrive to 2027-01-19 clears it.

### 10. Focus the first error on submit · adopt
- What: `form.focus-first-error`, form `focus-field` [none]
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book-form)
- Because: When Firwood's Book is pressed with a date clash or an empty name, the message appears in #dates-err or #book-err but focus stays on the button, so a phone user scrolled down at the summary does not see the date message above; focusing the first faulty field (Arrive, name or email) takes them to it.
- Evidence: s49.validates_on, p.input
- Cost: effort S; a11y: 3.3.1: link each message with aria-describedby so focus reads it; risk: none
- Grade: V · tier flow · refute: stands
- Verify: On cabin.html?id=1 clear Your name and press Book: focus lands in Your name and a screen reader reads 'Add your name so we can send the booking.'

### 11. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: [public/booking.html:18](public/booking.html#L18) (u2 #load-error)
- Because: When Firwood's cabin page cannot load it shows only 'Something went wrong.' over an empty page, unlike the index which explains and offers Try again; the cabin page should say the cabin could not be loaded, offer Try again, and link back to all cabins, and a 404 should say the cabin no longer exists.
- Evidence: s61.error_generic, s61.error_retry
- Cost: effort S; a11y: the alert role is already on #load-error; put focus on the Try again button; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Open cabin.html?id=99: the message says the cabin could not be found and links to all cabins; stop the server and reload cabin.html?id=1: Try again appears and reloads the data when the server is back.

### 12. Optimistic update with visible rollback · adopt
- What: `load.optimistic`, form `local-optimistic` [none]
- Where: u1 article:nth-of-type(1) > button
- Because: Saving a cabin is one of Firwood's two core verbs, yet the heart stays empty for the 250ms PUT before filling; flipping the heart and the Saved row at once and reverting with the existing 'We couldn't update your saved cabins' message on failure makes the save feel immediate.
- Evidence: s41.optimistic, p.core_verbs
- Cost: effort S; a11y: aria-pressed changes at once; on rollback the alert is announced; risk: two fast taps can race; ignore taps while a request for that cabin is in flight
- Grade: C · tier flow · refute: stands
- Verify: With the Network panel throttled, tap Owl Lodge's heart: it fills and Owl Lodge appears in Saved before the PUT finishes; with the request blocked, it empties again and the alert shows.

### 13. Undo instead of confirm · adopt
- What: `undo.instead-of-confirm`, form `undo-inline` [none]
- Where: u1 li:nth-of-type(1) > button
- Because: Firwood asks 'Remove Fernhollow from your saved cabins?' in a browser dialog for an action that is undone by tapping the heart again; removing at once with an inline Undo in the tile drops a dialog from a reversible action.
- Evidence: s1.confirm, s1.restore_path, p.traits
- Cost: effort S; a11y: role=status announcement 'Removed Fernhollow'; focus to Undo; risk: the Remove handler has no catch today; a failed DELETE must restore the tile and use the #load-alert message
- Grade: V · tier flow · refute: stands
- Verify: Click Remove on Fernhollow: no confirm dialog; the tile shows Undo; pressing it calls PUT /api/saved/1 and Fernhollow's heart fills.

### 14. Degrade by region, not by page · adopt
- What: `load.degraded-partial`, form `region-error` [none]
- Where: [public/browse.js:63](public/browse.js#L63) (product)
- Because: Firwood's index fetches /api/cabins and /api/saved in one Promise.all, so if only the Saved request fails the guest loses the whole cabin grid; loading them separately lets the eight cabins show and puts a short 'Couldn't load your saved cabins. Try again' in the Saved section alone.
- Evidence: s39.error_retry, p.purpose
- Cost: effort S; a11y: each region's message in its own role=alert; risk: card hearts need the saved flag from /api/cabins, which already carries it
- Grade: V · tier flow · refute: stands
- Verify: Block /api/saved in DevTools and load index.html: all eight cabin cards render and only the Saved section shows the error with Try again.

### 15. Teaching empty state · adopt
- What: `start.teaching-empty`, form `pull-tip` [none]
- Where: [public/booking.html:14](public/booking.html#L14) (u1 #saved)
- Because: Firwood's Saved section, which sits above all cabins, says only 'No saved cabins yet.' when empty; 'Tap ♡ on a cabin to keep it here' tells a first-time visitor what fills it, using the heart they can see below.
- Evidence: s37.empty_state, p.audience
- Cost: effort S; a11y: refer to the button by its label ('Save'), not only the glyph; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Remove both saved cabins: the Saved section reads 'Tap ♡ Save on a cabin to keep it here.'

### 16. Like pop with haptic · adopt
- What: `fl.like-pop`, form `pop` [micro]
- Where: u1 article:nth-of-type(1) > button
- Because: Saving a cabin is one of Firwood's two core verbs, and the heart today only swaps ♡ for an ember ♥; a single quick overshoot when a cabin is saved (never on unsave) marks the save on the card the guest is looking at, without vibration, which Safari lacks.
- Evidence: p.core_verbs, s2.transition, p.input
- Cost: effort S; a11y: 2.3.3: under prefers-reduced-motion use the swap form; aria-pressed already carries the state; risk: must fire on tap, so it waits on load.optimistic; no pop on rollback
- Grade: S · tier signature · depends on load.optimistic · support: Vibration API limited (Chrome, Edge, Chrome Android; no Safari or Firefox), checked 2026-12-20 on webstatus.dev; fallback: the pop form with · refute: stands
- Verify: Tap Owl Lodge's heart: it scales to about 1.2 and back within ~250ms as it fills; tap again to unsave: no pop; with reduced motion emulated, it fills with no scale.

## Off catalogue

### 1. On phones, a slim bar pinned to the bottom of the cabin page shows the total for · adapt
- What: On phones, a slim bar pinned to the bottom of the cabin page shows the total for the chosen dates and a Book button that scrolls to and focuses the booker., adapted: Show the bar only under 760px and only while .booker is off screen (IntersectionObserver); reuse the summary() total and the .btn.primary style; pad by env(safe-area-inset-bottom).
- Where: [public/cabin.html:27](public/cabin.html#L27) (u2 #book)
- Because: On Firwood's cabin page under 760px the price and Book sit below the photo, title, blurb and chips (u2-mobile), so a guest reading about Fernhollow does not see the £319 total or the way to book until they scroll past it all; booking is the page's core verb.
- Evidence: p.core_verbs, p.input
- Cost: effort M; a11y: the bar is a landmark-free div with a real button; it must not cover focused fields (hide it while the booker is visible); risk: keyboard on phones can push a fixed bar; hiding it while the booker is in view avoids that
- Grade: J · tier flow · refute: stands
- Verify: At 375px on cabin.html?id=1 the bar shows 'Total £319 · Book' at the bottom; tapping it scrolls to the booker and focuses Arrive; once the booker is on screen the bar is gone.

- Avoid when: Desktop, where the booker is already sticky beside the photo; covering the booker itself once it is on screen; any motion beyond the browser's own scroll.

### 2. Cabin feature chips come from each cabin's own data, and a chip with no data beh · adapt
- What: Cabin feature chips come from each cabin's own data, and a chip with no data behind it is removed., adapted: Keep 'Sleeps N' (from data); drop 'Wood stove', 'Dogs welcome' and 'Self check-in' until server.mjs carries those per cabin.
- Where: [public/cabin.html:25](public/cabin.html#L25) (u2 #facts)
- Because: Every Firwood cabin page shows the same hard-coded chips 'Wood stove, Dogs welcome, Self check-in' (cabin.js start), so Tidewater and Hazel Rest claim a stove their blurbs never mention and every cabin claims dogs are welcome; a guest choosing on those chips is misled about the one cabin they book.
- Evidence: p.purpose, p.audience
- Cost: effort S; a11y: none; risk: fewer chips until the data exists
- Grade: J · tier flow · refute: stands
- Verify: Open cabin.html?id=7 (Tidewater): the chips show only facts present in /api/cabins/7.

- Avoid when: Inventing features to fill the row; chips that repeat the blurb word for word.

## Already there

- `type.line-height-by-size` on s16 (p.purpose)
- `type.tracking-by-size` on s16 (p.register)
- `i18n.locale-format` on s0 (p.audience)
- `list.empty-transition` on s37 (s37.empty_state)
- `form.submit-stays-enabled` on s49, s72, s94, s116, s139, s162, s184 (s49.disabled_until_valid, s72.disabled_until_valid, s94.disabled_until_valid, s116.disabled_until_valid, s139.disabled_until_valid, s162.disabled_until_valid, s184.disabled_until_valid)
- `form.autocomplete-tokens` on s44, s45, s46, s47, s48, s67, s68, s69, s70, s71, s89, s90, s91, s92, s93, s111, s112, s113, s114, s115, s134, s135, s136, s137, s138, s157, s158, s159, s160, s161, s179, s180, s181, s182, s183 (s44.autocomplete_missing, s45.autocomplete_missing, s46.autocomplete_missing, s47.autocomplete_missing, s48.autocomplete_missing, s67.autocomplete_missing, s68.autocomplete_missing, s69.autocomplete_missing, s70.autocomplete_missing, s71.autocomplete_missing, s89.autocomplete_missing, s90.autocomplete_missing, s91.autocomplete_missing, s92.autocomplete_missing, s93.autocomplete_missing, s111.autocomplete_missing, s112.autocomplete_missing, s113.autocomplete_missing, s114.autocomplete_missing, s115.autocomplete_missing, s134.autocomplete_missing, s135.autocomplete_missing, s136.autocomplete_missing, s137.autocomplete_missing, s138.autocomplete_missing, s157.autocomplete_missing, s158.autocomplete_missing, s159.autocomplete_missing, s160.autocomplete_missing, s161.autocomplete_missing, s179.autocomplete_missing, s180.autocomplete_missing, s181.autocomplete_missing, s182.autocomplete_missing, s183.autocomplete_missing)
- `nav.real-links` on s14, s50, s73, s95, s117, s140, s163, s185 (s14.is_anchor, s50.is_anchor, s73.is_anchor, s95.is_anchor, s117.is_anchor, s140.is_anchor, s163.is_anchor, s185.is_anchor)
- `overlay.message-routing` on s39, s61, s62, s83, s84, s105, s106, s128, s129, s151, s152, s173, s174, s196, s197 (s39.toast_errors, s61.toast_errors, s62.toast_errors, s83.toast_errors, s84.toast_errors, s105.toast_errors, s106.toast_errors, s128.toast_errors, s129.toast_errors, s151.toast_errors, s152.toast_errors, s173.toast_errors, s174.toast_errors, s196.toast_errors, s197.toast_errors)
- `form.typeable-dates` on s44 (p.purpose)
- `form.name-fields` on s47 (s47.autocomplete_missing)
- `form.smart-defaults` on s49 (p.purpose)
- `status.recoverable-error` on s39 (s39.error_retry, s39.error_generic)
- `nav.back-restores` on s0 (p.traits)
- `feedback.rare-delight` on s202 (p.core_verbs)

## Considered and rejected

**no-surface**
- `surface.color-scheme`: Named in survey v32, but no surface of the kind it needs was found or added.
- `type.stable-weight` on s14: Firwood's two-item nav (Cabins, Saved) has no selected state at all, and hover changes only the background, so no weight ever changes.
- `layout.safe-areas` on s0: Firwood has no fixed or sticky bottom bar and its side gutters are 20px in flow, so no content meets a device inset today.
- `list.no-dead-zones` on s38: Firwood's lists are a card grid and a row of Saved tiles, each a separate bordered target; there are no stacked rows or menu items with gaps between them.
- `gesture.keyboard-avoidance` on s47: Firwood's booker on phones is in normal flow with no fixed or sticky bottom bar (.booker becomes position:static under 760px), so the browser already scrolls the focused name or email field into view and Book follows below it.
- `list.partial-update`: Named in survey v17, but no surface of the kind it needs was found or added.
- `feedback.anti-flicker-guard` on s40: Firwood shows no loading indicator at all on index or cabin pages, so there is nothing to flicker; the missing placeholder is judged under load.skeleton-layout-true.
- `nav.url-as-state`: Named in survey v18, but no surface of the kind it needs was found or added.
- `fl.mouse-spotlight` on s36: Firwood's cabin cards are white with a photo on top in a light theme; a cursor light would wash over the name and price text, and there are no dark cards it is made for.
- `fl.border-glow` on s36: Firwood's cards are light with a hairline --line border; a coloured glow there reads as selection, and no dark expressive card exists.

**evidence-thin**
- `type.hierarchy-roles` on s16: Firwood already separates roles cleanly: serif h1 52px, h2 26px, card h3 21px, 17px body and 15px soft meta (app.css:17-20); the screenshots show one clear first stop per screen.
- `type.three-text-levels` on s24: Firwood's cards and booker use two text levels, --ink and --soft, and metadata (area, sleeps, rating) already reads as secondary in the screenshots; nothing competes that a third level would fix.
- `type.proximity-grouping` on s24: Spacing on Firwood's hero, section heads and booker already groups by space (lede 12px under h1, 40px between sections); the cramped Saved tile I noted is a width problem from the Remove button, not a grouping one.
- `type.text-box-trim` on s42: The Book, Remove and nav labels in the Firwood screenshots already sit optically centred in their pills; there is no offset to correct.
- `surface.layered-shadows` on s201: Firwood uses only two shadows, the booker panel and the card hover, both already tinted with the ink hue rgba(29,35,33) and soft enough in the screenshots; more layers would not change how the booking panel reads.
- `surface.alpha-borders` on s59: Every Firwood border sits on the plain white --paper surface, so a translucent border would render identically to the solid --line.
- `surface.image-edge-outline` on s28: Firwood's card photos are clipped inside cards that already carry a --line border, and the cabin photos are illustrated scenes with dark ground edges, not light edges that bleed into white.
- `surface.hue-consistent-neutrals` on s0: Firwood has one white surface and its neutrals (--soft, --mist, --line, ink-tinted shadows) are already mixed toward the pine-green ink; there is no tinted section that greys clash with.
- `surface.overscroll-canvas-match` on s0: Firwood's header, body and page end are all the same white, so overscroll already matches.
- `motion.reduced-motion-complete` on s0: Firwood's only motion is a background-colour fade on buttons and a shadow fade on card hover; nothing moves, scales or travels, so reduced-motion users meet no vestibular trigger.
- `feedback.confirm-on-control` on s42: A successful Book on Firwood navigates straight to booking.html 'You're booked', which is the confirmation; a check on a button that is about to disappear adds nothing. The heart already shows its state by fill and aria-pressed.
- `form.paste-friendly` on s47: Firwood's booker blocks no paste and has autocomplete on name and email (autocomplete_missing=0); there are no numeric codes to clean.
- `start.contextual-tips` on s0: Firwood has two actions, save and book, both labelled where they live; the one hint it needs is in the Saved empty state, covered by start.teaching-empty.

**cost-exceeds-gain**
- `surface.theme-color-chrome` on s0: Firwood's header and page are both plain white with no dark theme, which is what browsers draw by default, so a theme-color tag changes nothing visible.
- `motion.tokens` on s0: Firwood has two transitions in all of app.css (150ms background, 200ms card shadow), both ease; naming two values adds a layer with nothing to keep in step.
- `feedback.press-scale` on s2: Firwood's heart is pressed a few times per visit and its real gap is the 250ms wait for the server, which load.optimistic fixes; a scale on top adds motion to eight identical hearts in the grid without changing that.
- `feedback.number-roll` on s200: Firwood's total changes only when the guest edits a date, once or twice per visit; rolling digits there is decoration, and the new total is read once, not watched.
- `list.swipe-actions` on s37: Firwood's Saved row holds a handful of tiles in a wrapping grid, each with a visible Remove button; swipe would be a second gesture path on a list nobody works through.
- `nav.directional-transitions` on s0: Firwood's pages are not a strict drill path: the header links jump from booking.html straight to the cabins list or Saved, so a left/right slide would often point the wrong way, and the crossfade already covers the page change.
- `nav.shared-element-expand` on s36: On Firwood the cabin page keeps #detail hidden until /api/cabins/N returns (cabin.js start), so on the first frame there is no destination photo for the card photo to grow into; making it work needs render-blocking on data, more than a once-per-visit morph is worth.
- `load.blur-up` on s28: Firwood's cabin photos are small SVG scenes that paint in one go; once load.reserve-space holds their box, a blurred preview adds a per-photo asset for an image that is never half-loaded.
- `undo.tiered-guard` on s1: Firwood has one destructive action, removing a saved cabin, which is tier 1; there is no second tier to classify.
- `undo.soft-delete` on s1: A removed Firwood favourite is restored by tapping its heart in the always-visible cabin grid; a Trash view would hold eight possible items at most.
- `status.offline-queue` on s0: Firwood's writes are a heart toggle and a booking that must be confirmed live against other guests' dates; queueing a booking offline would promise a stay that may clash.
- `load.stale-while-revalidate` on s40: Firwood's cabin list is eight rows from one fast GET and Back is served from bfcache; a cache-and-refresh layer adds code for data that rarely changes within a visit.
- `fl.magnetic-button` on s42: Firwood's Book button sits in a form a guest fills field by field, many on phones; a button that drifts toward the pointer fights their aim at the moment of paying and does nothing on touch.

**native-does-it**
- `form.customizable-select` on s46: Firwood's Guests select holds plain '1 guest'..'6 guests' text and is already styled to match the date and name fields in the booker screenshot; the OS picker is the right control on phones.

**frequency**
- `nav.cross-document-transitions` on s0: Page changes on Firwood are product-wide (every header link and card), which the gate treats as constant; and with cabin.html rendering its body only after an API call, a crossfade would mostly fade into an empty main. Plain navigation stays.

**conflict**
- `gesture.hold-to-confirm` on s1: Removing a cabin from Firwood's Saved row is fully reversible by tapping the heart again, so it needs less guard, not more; undo.instead-of-confirm is the answer there.
- `gesture.slide-to-confirm` on s1: Same Remove button on Firwood's Saved row: a reversible action, so a slide guard runs against the undo proposal.
- `load.wait-ladder` on s40: Firwood's whole-page loads are under 2 s, which the ladder answers with the layout-matched skeleton already adopted under load.skeleton-layout-true; a separate spinner rung would duplicate it.
- `fl.card-flip` on s36: A Firwood cabin card already navigates to its cabin page on click and holds the heart; a flip would put a second action on the same surface and hide the area, sleeps and price people compare.

**withdrawn**
- `list.remove-collapse-undo` on s37: Same Remove button and same undo-in-slot behaviour as p13 (undo.instead-of-confirm, undo-inline); two rows for one change.

**refuted**
- `surface.press-elevation` on s42: Every button in the product is a flat fill with no raised resting state, so one raised Book button would break the flat system, and the Verify step only checks the :active colour, which is not elevation.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.banding-avoidance`, `layout.container-queries`, `layout.logical-properties`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `start.permission-priming`, `form.save-status`, `form.forgiving-formats`, `load.long-job-survives`, `nav.peek-split-view`, `nav.remember-last-choice`, `overlay.selection-toolbar`, `notif.granular`, `notif.panel`, `fl.card-swipe-stack`, `fl.accordion-strips`, `fl.avatar-fan`, `motion.masked-reveal`

**deferred**
- `load.interaction-budget` after load.optimistic, feedback.instant-pending: On Firwood the two slow interactions are the heart (250ms) and Book (700ms); the specific fixes, flipping the heart at once and a pending Book button, are judged in their own blocks and meet this budget when built.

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

- `type.hierarchy-roles`: Firwood already separates roles cleanly: serif h1 52px, h2 26px, card h3 21px, 17px body and 15px soft meta (app.css:17-20); the screenshots show one clear first stop per screen.
- `type.three-text-levels`: Firwood's cards and booker use two text levels, --ink and --soft, and metadata (area, sleeps, rating) already reads as secondary in the screenshots; nothing competes that a third level would fix.
- `type.proximity-grouping`: Spacing on Firwood's hero, section heads and booker already groups by space (lede 12px under h1, 40px between sections); the cramped Saved tile I noted is a width problem from the Remove button, not a grouping one.
- `type.text-box-trim`: The Book, Remove and nav labels in the Firwood screenshots already sit optically centred in their pills; there is no offset to correct.
- `surface.layered-shadows`: Firwood uses only two shadows, the booker panel and the card hover, both already tinted with the ink hue rgba(29,35,33) and soft enough in the screenshots; more layers would not change how the booking panel reads.
- `surface.alpha-borders`: Every Firwood border sits on the plain white --paper surface, so a translucent border would render identically to the solid --line.
- `surface.image-edge-outline`: Firwood's card photos are clipped inside cards that already carry a --line border, and the cabin photos are illustrated scenes with dark ground edges, not light edges that bleed into white.
- `surface.hue-consistent-neutrals`: Firwood has one white surface and its neutrals (--soft, --mist, --line, ink-tinted shadows) are already mixed toward the pine-green ink; there is no tinted section that greys clash with.
- `surface.overscroll-canvas-match`: Firwood's header, body and page end are all the same white, so overscroll already matches.
- `motion.reduced-motion-complete`: Firwood's only motion is a background-colour fade on buttons and a shadow fade on card hover; nothing moves, scales or travels, so reduced-motion users meet no vestibular trigger.
- `feedback.confirm-on-control`: A successful Book on Firwood navigates straight to booking.html 'You're booked', which is the confirmation; a check on a button that is about to disappear adds nothing. The heart already shows its state by fill and aria-pressed.
- `form.paste-friendly`: Firwood's booker blocks no paste and has autocomplete on name and email (autocomplete_missing=0); there are no numeric codes to clean.
- `start.contextual-tips`: Firwood has two actions, save and book, both labelled where they live; the one hint it needs is in the Saved empty state, covered by start.teaching-empty.

## Coverage

- Screens: u1 http://127.0.0.1:5301/index.html (driven), u2 http://127.0.0.1:5301/cabin.html?id=1 (driven), u3 http://127.0.0.1:5301/cabin.html?id=4 (driven), u4 http://127.0.0.1:5301/cabin.html?id=2 (driven), u5 http://127.0.0.1:5301/cabin.html?id=3 (driven), u6 http://127.0.0.1:5301/cabin.html?id=5 (driven), u7 http://127.0.0.1:5301/cabin.html?id=6 (driven), u8 http://127.0.0.1:5301/cabin.html?id=7 (driven)
- Packets answered: 10
- Changed by the reviewer: profile register utilitarian → balanced (set in the profile step)
- Assumptions: No .burnish.md and nobody to ask: audience and frequency inferred from copy ('Cabins within three hours of home') and the booking flow. Register balanced: serif display headings and a warm pine/ember palette point above utilitarian, but it is a booking tool, not a showpiece. Nothing is ruled out by the owner; the fake API (server.mjs) is treated as the real contract.
- Scouting: skipped (--offline). Refute pass: {"stands":17,"falls":1,"unsure":2}.
- Requests held and aborted while probing: 8

## Offer

- Build first: load.reserve-space (s28). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
