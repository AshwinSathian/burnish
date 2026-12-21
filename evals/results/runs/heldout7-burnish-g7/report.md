# burnish report: Seed catalogue · Hedgerow Seed Library

Reviewed 2026-12-21 · 8 screen(s) · 264 surfaces · burnish 1

## Where it stands

Hedgerow Seed Library is a small, calm, well-built lending site, and most catalogue patterns either already hold (inline success notices, server errors focusing the field, prefilled slot and site, a teaching empty request) or do not fit its weekly, phone-in-the-garden use. Nine upgrades survive. The first matters most: at 900px and wider the catalogue hides 'Add to request', the core verb, behind hover, so tablet and touch-laptop members and keyboard users cannot see it; the fix is to delete the hover reveal. Next come the swap desk, where a failed Collected press should report in its row instead of a blocking alert(), and the catalogue's filters: name the filter behind 'No varieties match' and keep search, family, sort and view in the URL. Smaller items: region-level errors with Retry on the request and catalogue pages, one heading style on Return seed, balanced card titles and a theme-color tag. Signature budget unused on purpose. Fix first (loupe's area, not reviewed here): variety names in the 'Grows well alongside' sidebar break mid-word ('Gardene r's') because of overflow-wrap: anywhere in a 320px column; the swap desk and close-day endpoints accept requests without a volunteer sign-in. Not reviewed: the close-day confirm() and an undo for a mis-tapped Collected, since no dialog surface was registered at profile.

Already there: 3 foundation, 2 feel, 8 flow, 0 signature.

First three moves: **layout.input-capability-queries** (s0); **type.hierarchy-roles** (s107); **type.balance-pretty** (s14).

## House rules

- **motion.** Hedgerow stays still: no transitions on the catalogue grid, request steppers or desk rows. Feedback is a colour change on :active, never travel or scale. *(from r40, r41, r45, r59, r58)*
- **feedback and messages.** Say what happened next to where it happened: success in the form's own role=status line, a failure in the region or row that failed with Retry. No alert() and no toasts. *(from p7, p8, p9, r47)*
- **forms.** Keep forms on one page with server-checked rules; on error keep the input, show the message and focus the field. Prefill what the member already told us (site, first open slot). *(from r29, r47, r48)*
- **lists and data.** An empty catalogue result names the filters that caused it and offers to clear them; an empty request teaches the way to the catalogue. *(from p5, r52, r53)*
- **navigation and state.** What a member chose in the catalogue (search, family, in stock, sort, view) lives in the URL, so reloads, Back and the sign-in round trip return them to the same list. *(from p6, r44)*
- **loading.** Show one plain 'Loading…' line in the region being fetched; no skeletons, shimmer or blur-ups on a 1.5 s load. *(from r46, r54, r55)*
- **keyboard.** Every action, above all Add to request, is visible without hover and reachable by Tab with the amber focus ring; nothing is revealed only on hover. *(from p3)*
- **emphasis.** One heading style site-wide (serif h1, caps clay eyebrow, muted lede); green fill is for the action, clay for the danger action, and no glows or flourishes compete with them. *(from p1, r35, r36)*

## Roadmap

### 1. Hover styles keyed to input, not width · adapt
- What: `layout.input-capability-queries`, form `reveal-paths` [none], adapted: Remove the hover reveal on the catalogue card actions altogether so 'Add to request' is always visible below each card body at every width, and wrap the remaining :hover colour rules in @media (hover: hover). The core verb should never depend on hover.
- Where: [public/styles.css:95](public/styles.css#L95) (product)
- Because: At 900px and wider the seed catalogue hides 'Add to request', the library's core verb, until the card is hovered (styles.css:95-97 opacity 0, pointer-events none); a member on a tablet in landscape or a touch laptop sees no way to request seed, and keyboard focus lands on an invisible button.
- Evidence: s0.hover_gated, s0.hover_rules, p.input, s3.transition
- Cost: effort S; a11y: fixes 2.1.1/2.4.7 on the hidden button; 2.5.8 targets stay 40px; risk: cards grow by one button row on desktop; the list view keeps the button at the row's right edge
- Grade: V · tier foundation · refute: stands
- Verify: At 1024x768 with touch emulation, every card in index.html shows 'Add to request' without hover; tabbing to it shows a visible focused button.

### 2. Hierarchy by role · adapt
- What: `type.hierarchy-roles`, form `role-scale` [none], adapted: No new scale: the Return seed page drops its own .log-head overrides (h1 20px sans, eyebrow in sentence case at 15px, lede 17px/500 in ink) and uses the site's existing .page-head roles (serif 36px h1, caps eyebrow, muted lede), so all five Hedgerow pages share one heading order.
- Where: [public/returns.html:26](public/returns.html#L26) (u3 h1)
- Because: Hedgerow Seed Library already has type roles in .page-head; only the Return seed page (u3) breaks them, so its 'Log the seed you saved' headline is the same size as its own section heads and reads like a different site from the catalogue and request pages.
- Evidence: p.register, p.purpose, s107.balanced
- Cost: effort S; a11y: 1.4.4 keep sizes as now (px today, unchanged); 1.3.1 already an h1; risk: the dark gallery band and the ledger keep their own h2 style; check the page still fits above the fold on mobile
- Grade: C · tier foundation · refute: stands
- Verify: Open returns.html beside index.html at 1440 and 390 px: eyebrow, h1 and lede render with identical font, size and colour on both.

### 3. Balanced headings, pretty paragraphs · adopt
- What: `type.balance-pretty`, form `headings-balance` [none]
- Where: [server.mjs:77](server.mjs#L77) (u1 li:nth-of-type(1) > div:nth-of-type(2) > h3)
- Because: Seed catalogue card names such as 'Calendula Indian Prince' and 'Cherokee Trail of Tears' wrap in 240px cards, and the seed library's lede paragraphs end on single words; one CSS rule evens them.
- Evidence: s14.balanced, s13.balanced, p.purpose
- Cost: effort S; a11y: none; risk: none; unsupported browsers keep normal wrapping
- Grade: V · tier foundation · support: text-wrap: pretty limited (Chrome 117, Safari 26, no Firefox); balance widely available; checked 2026-12-20 on webstatus.dev; fallback: norm · refute: stands
- Verify: In u1 at 1440 px the two-line card titles split into near-equal lines; computed text-wrap on h1-h3 is balance.

### 4. Browser chrome matches the page · adapt
- What: `surface.theme-color-chrome`, form `per-scheme` [none], adapted: One theme-color tag equal to --ink (#23301f), since the site has no dark theme; no scrim sync.
- Where: [public/index.html:5](public/index.html#L5) (product)
- Because: Hedgerow's site bar is dark green-black on every page while mobile browsers paint their bar white above it, and members open the catalogue and request page on phones in the garden.
- Evidence: s0.theme_color, s0.color_scheme, p.platforms
- Cost: effort S; a11y: none; risk: ignored by Firefox and possibly iOS Safari; harmless
- Grade: C · tier foundation · support: meta theme-color limited (Chrome Android 92, Safari 15; no Firefox), checked 2026-12-20 on webstatus.dev; fallback: the browser's default ch · refute: stands
- Verify: Each of the five HTML files has <meta name="theme-color" content="#23301f">; Chrome Android's bar matches the site bar.

### 5. Recoverable error message · adapt
- What: `status.recoverable-error`, form `request-failure` [none], adapted: On the swap desk the failure that matters is a Collected press that fails: show the server's message inside that request's row with a Retry button, instead of a blocking alert() that hides which row failed.
- Where: [public/desk.html:41](public/desk.html#L41) (u4 #desk-queue), [public/index.html:61](public/index.html#L61) (u1 #catalogue)
- Because: Swap-desk volunteers mark requests collected one after another while members queue at the shed; a failed save today raises a browser alert() and resets the row, so the volunteer must remember which member it was and whether it saved.
- Evidence: s160.error_retry, s160.error_generic, p.core_verbs, p.audience
- Cost: effort S; a11y: 4.1.3 row message in a live region; focus stays on the row's Retry; risk: the closed-day 409 must say 'swap day is closed' without a Retry
- Grade: V · tier flow · refute: stands
- Verify: Make /api/requests/:id/collect return 500: no alert appears; the row shows the message and Retry; restoring the endpoint and pressing Retry marks it 'Collected hh:mm'.
- Also on s60 (p8): If /api/varieties fails, the Hedgerow catalogue shows the error text where the grid was but no way back except reloading the page; a Retry button in that card lets a member on a patchy allotment connection try again in place. Verify: Block /api/varieties, load index.html: the card shows the cause and a Retry button; unblock and press Retry: the grid renders without a page reload.

### 6. Zero-result recovery · adopt
- What: `search.zero-results`, form `relax-filters` [none]
- Where: [public/index.html:34](public/index.html#L34) (u1 #q)
- Because: In the Hedgerow catalogue, typing a crop while 'Packets available' or a Family is set ends in a bare 'No varieties match.' with no hint that a filter hid the seed; members looking for a variety for swap day need to see which filter to drop.
- Evidence: s57.empty_state, s57.state_in_url, p.audience, p.purpose
- Cost: effort S; a11y: 4.1.3 the result-count line is already aria-live; buttons are real buttons; risk: none; render() already knows q, fam and stock
- Grade: R · tier flow · refute: stands
- Verify: Set Family to Legumes, tick Packets available and search 'tomato': the empty card names the active family, the in-stock filter and the query, each with a button that clears it, plus Clear all; each click restores matches.

### 7. The URL holds the view state · adopt
- What: `nav.url-as-state`, form `replace-debounced` [none]
- Where: [public/index.html:61](public/index.html#L61) (u1 #catalogue)
- Because: Seed catalogue search, family, in-stock, sort and view live only in memory, so a member who leaves to check My request or signs in mid-browse comes back to the full A–Z grid and has to filter again; writing them to the query string with history.replaceState keeps them across reloads, Back and shared links.
- Evidence: s57.state_in_url, p.traits, p.frequency
- Cost: effort S; a11y: none; risk: join.html's next= check accepts only bare file names, so the sign-in round trip would need next to carry the query too
- Grade: V · tier flow · refute: stands
- Verify: On index.html choose Brassicas, sort Sow soonest, type 'kale': the URL reads ?family=Brassicas&sort=sow&q=kale; reload and Back from request.html restore the same filtered grid.

### 8. Degrade by region, not by page · adopt
- What: `load.degraded-partial`, form `region-error` [none]
- Where: [public/request.html:139](public/request.html#L139) (product)
- Because: The seed request page loads varieties and collection slots in one Promise.all, so a failed /api/slots call replaces the member's own packet list with 'Couldn't load your request' even though their packets are safe in the browser; the packet list and the slot picker should fail separately, each with Retry.
- Evidence: s96.error_retry, s96.error_generic, p.purpose
- Cost: effort S; a11y: 4.1.3 region error text in a role=status or alert line; risk: Send request must stay disabled while no slot list is loaded
- Grade: V · tier flow · refute: stands
- Verify: Block /api/slots in devtools and open request.html with packets in the basket: the packets render with steppers, the Collection area says the times couldn't load with a Retry button, and Retry fills the slots.

## Off catalogue

None.

## Already there

- `load.reserve-space` on s24, s25, s26, s27, s28, s29, s30, s31, s32, s33, s34, s35, s36, s37, s38, s39, s40, s41, s42, s43, s44, s45, s46, s47, s48, s49, s50, s51, s52, s53, s54, s55, s86, s87, s88, s113, s114, s115, s116, s117, s118 (s24.reserved_space, s25.reserved_space, s26.reserved_space, s27.reserved_space, s28.reserved_space, s29.reserved_space, s30.reserved_space, s31.reserved_space, s32.reserved_space, s33.reserved_space, s34.reserved_space, s35.reserved_space, s36.reserved_space, s37.reserved_space, s38.reserved_space, s39.reserved_space, s40.reserved_space, s41.reserved_space, s42.reserved_space, s43.reserved_space, s44.reserved_space, s45.reserved_space, s46.reserved_space, s47.reserved_space, s48.reserved_space, s49.reserved_space, s50.reserved_space, s51.reserved_space, s52.reserved_space, s53.reserved_space, s54.reserved_space, s55.reserved_space, s86.reserved_space, s87.reserved_space, s88.reserved_space, s113.reserved_space, s114.reserved_space, s115.reserved_space, s116.reserved_space, s117.reserved_space, s118.reserved_space)
- `type.stable-weight` on s11 (s11.count_in_container, p.register)
- `surface.hue-consistent-neutrals` on s0 (s0.dark_theme, p.register)
- `feedback.instant-pending` on s162, s163, s164, s165, s166, s167, s168, s191, s192, s215, s216, s239, s240, s263, s264 (s162.pending_state, s162.optimistic, s163.pending_state, s163.optimistic, s164.pending_state, s164.optimistic, s165.pending_state, s165.optimistic, s166.pending_state, s166.optimistic, s167.pending_state, s167.optimistic, s168.pending_state, s168.optimistic, s191.pending_state, s191.optimistic, s192.pending_state, s192.optimistic, s215.pending_state, s215.optimistic, s216.pending_state, s216.optimistic, s239.pending_state, s239.optimistic, s240.pending_state, s240.optimistic, s263.pending_state, s263.optimistic, s264.pending_state, s264.optimistic)
- `feedback.live-requirements` on s175 (s175.autocomplete_missing, p.traits)
- `form.submit-stays-enabled` on s74, s104, s179, s180, s203, s204, s227, s228, s251, s252 (s74.disabled_until_valid, s104.disabled_until_valid, s179.disabled_until_valid, s180.disabled_until_valid, s203.disabled_until_valid, s204.disabled_until_valid, s227.disabled_until_valid, s228.disabled_until_valid, s251.disabled_until_valid, s252.disabled_until_valid)
- `form.autocomplete-tokens` on s10, s66, s67, s68, s69, s70, s71, s72, s73, s100, s101, s102, s103, s173, s174, s175, s176, s177, s178, s197, s198, s199, s200, s201, s202, s221, s222, s223, s224, s225, s226, s245, s246, s247, s248, s249, s250 (s10.autocomplete_missing, s66.autocomplete_missing, s67.autocomplete_missing, s68.autocomplete_missing, s69.autocomplete_missing, s70.autocomplete_missing, s71.autocomplete_missing, s72.autocomplete_missing, s73.autocomplete_missing, s100.autocomplete_missing, s101.autocomplete_missing, s102.autocomplete_missing, s103.autocomplete_missing, s173.autocomplete_missing, s174.autocomplete_missing, s175.autocomplete_missing, s176.autocomplete_missing, s177.autocomplete_missing, s178.autocomplete_missing, s197.autocomplete_missing, s198.autocomplete_missing, s199.autocomplete_missing, s200.autocomplete_missing, s201.autocomplete_missing, s202.autocomplete_missing, s221.autocomplete_missing, s222.autocomplete_missing, s223.autocomplete_missing, s224.autocomplete_missing, s225.autocomplete_missing, s226.autocomplete_missing, s245.autocomplete_missing, s246.autocomplete_missing, s247.autocomplete_missing, s248.autocomplete_missing, s249.autocomplete_missing, s250.autocomplete_missing)
- `nav.real-links` on s11, s75, s105, s137, s181, s205, s229, s253 (s11.is_anchor, s75.is_anchor, s105.is_anchor, s137.is_anchor, s181.is_anchor, s205.is_anchor, s229.is_anchor, s253.is_anchor)
- `overlay.message-routing` on s58, s60, s93, s94, s96, s122, s123, s125, s159, s160, s189, s190, s213, s214, s237, s238, s261, s262 (s58.toast_errors, s60.toast_errors, s93.toast_errors, s94.toast_errors, s96.toast_errors, s122.toast_errors, s123.toast_errors, s125.toast_errors, s159.toast_errors, s160.toast_errors, s189.toast_errors, s190.toast_errors, s213.toast_errors, s214.toast_errors, s237.toast_errors, s238.toast_errors, s261.toast_errors, s262.toast_errors)
- `form.focus-first-error` on s104 (s104.validates_on, s179.validates_on)
- `form.name-fields` on s173 (s173.autocomplete_missing, p.audience)
- `form.smart-defaults` on s74 (s74.required, p.purpose)
- `start.teaching-empty` on s91 (s91.empty_state)

## Considered and rejected

**cost-exceeds-gain**
- `type.line-height-by-size` on s13: Hedgerow's styles.css already steps leading by role: h1 36px/1.15, card h3 19px/1.25, body 16px/1.5, so there is nothing to change.
- `type.tracking-by-size` on s13: The only large heading is a 36px Iowan Old Style h1 that reads fine in u1, and the caps eyebrows already carry +0.06em; tuning one heading per page buys little for the seed library.
- `type.three-text-levels` on s147: Hedgerow already separates primary ink from --muted for crop lines, packet counts and request items (u1, u4); the screens have no third tier of metadata that a tertiary colour would serve.
- `type.text-box-trim` on s3: Hedgerow's buttons use the system sans, whose labels already sit centred in the screenshots (Add to request, Collected, Send request); trimming would only move them a pixel.
- `surface.overscroll-canvas-match` on s0: Hedgerow has a dark header but no footer, so the mismatch shows only on rubber-band overscroll at the very top; the theme-color tag covers the more visible chrome edge.
- `form.field-sizing` on s73: The packer note and 'How it grew' fields hold a line or two ('I'll send my neighbour to collect'); the fixed 84px box with vertical resize already fits.
- `motion.tokens` on s0: The seed library has one transition in total (the card action fade, motion_count 1), which the hover proposal removes; a token file would be ceremony.
- `motion.reduced-motion-complete` on s0: Hedgerow's only motion is a 150ms opacity fade on the card actions, which reduced motion already permits and which the hover proposal removes.
- `nav.prerender-on-intent` on s0: The seed library's pages are small static HTML files; the wait members see is the client-side /api/varieties and /api/desk fetch after load, and the four nav links are already one tap apart.
- `feedback.shake-on-error` on s178: A seed-library sign-in fails rarely and join.html already shows the server's text error in a role=alert line and moves focus to the failing field.
- `list.swipe-actions` on s91: A member's request holds a handful of packets, each with a visible stepper and Remove button; a swipe path adds nothing for a list this short.
- `load.blur-up` on s24: Hedgerow's seed photos already sit in reserved boxes filled with --wash, the dominant-colour form in all but per-image colour; generating previews for every variety buys little for a 32-card catalogue.
- `nav.cross-document-transitions` on s0: Each Hedgerow page paints its header at once and then waits on an API fetch, so a crossfade would cover only the static shell, not the wait members actually see.
- `form.validation-timing` on s104: Hedgerow's return and join forms are three or four fields with one checkable rule each (a weight, an email); the server's message already lands beside the form and focus moves to the failing field.
- `form.draft-recovery-guard` on s74: The part of a seed request worth losing, the packets, is already kept in localStorage (hsl.basket); only the optional packer note is unsaved.
- `form.textarea-submit` on s73: Hedgerow's notes fields are optional extras on touch-heavy forms whose submit button sits just below; a shortcut serves nobody here.
- `start.contextual-tips` on s0: Hedgerow is a four-page site whose page ledes already explain the borrowing rules and swap day; tips would repeat them.
- `load.wait-ladder` on s59: Hedgerow's page loads sit around 1.5 s and already show a 'Loading the catalogue…' or 'Loading requests…' line in the region that is loading, which is the right rung for that wait.
- `status.offline-queue` on s0: Hedgerow's writes are a few per member per season, and the return form already keeps its input and says 'Check your connection and try again' on a network failure; an outbox would cost a service worker for little.

**no-surface**
- `layout.safe-areas` on s0: Hedgerow pages do not set viewport-fit=cover and have no fixed or sticky bars, so the browser already keeps content off the notch.
- `feedback.selection-glide` on s11: Hedgerow's nav switches whole pages (multi-page site), so there is no shared indicator to slide; the Grid/List pair is two buttons used once a visit.
- `overlay.speed-dial` on s3: Hedgerow has no floating create button; requesting seed is a per-card action.
- `layout.actions-on-tab` on s0: No Hedgerow page is a single detail card with page-level actions; the desk's Close swap day sits in its header row.
- `form.paste-friendly` on s175: Nothing in Hedgerow blocks paste, and the join and sign-in fields carry the right autocomplete values.

**conflict**
- `surface.alpha-borders` on s89: The seed library sits on one cream paper surface, and the bordered surfaces found (family select, slot radios, variety select) are controls whose boundaries must keep a measured 3:1 border.
- `surface.image-edge-outline` on s24: Every Hedgerow seed photo is already framed by its card edge or sits on the dark gallery band, the case the pattern's Avoid exempts.
- `list.no-dead-zones` on s57: Hedgerow's lists are separate cards or rows with their own buttons (Add to request, Collected, steppers); no row is itself a click target, so the gaps are not dead zones.
- `feedback.anti-flicker-guard` on s59: The seed catalogue, request and desk loads measured about 1.5 s (s59 load_ms), always over a second, so a show-delay would only add dead time before 'Loading the catalogue…'.
- `feedback.confirm-on-control` on s97: Hedgerow already confirms beside the button: 'Logged 35 g of … Thank you.' appears in a role=status notice right above Log return and the row is added to the ledger; Send request shows 'Request R-… sent' at the top of the same form.
- `feedback.disabled-says-why` on s4: Hedgerow's disabled card button already names its reason in the label ('None left', 'In request (3)') with 'All lent out' in the meta line, and the disabled Send request sits under 'Nothing in your request yet. Browse the catalogue'.
- `list.empty-transition` on s91: The seed request empties when it is sent, and the 'Request R-… sent' notice is the result to read; animating the empty state in would compete with that confirmation.
- `list.partial-update` on s57: The catalogue filters 32 varieties client-side on every keystroke and swaps instantly; there is no pending period to dim.
- `overlay.search-expand` on s7: Searching varieties is a main task in the seed catalogue, which the pattern's Avoid keeps as an always-visible field, as it is now.
- `surface.press-elevation` on s3: Hedgerow is flat throughout (no shadows in the census) and its Add to request button repeats across the grid; a raised button would break the system.
- `form.one-thing-per-page` on s74: The seed request needs the packets, the collection slot and the place counts seen together to choose; splitting it into pages would hide the request from the slot choice.
- `start.teaching-empty` on s57: The catalogue is empty only when search or filters match nothing; that case belongs to search.zero-results.
- `search.autocomplete` on s7: The seed catalogue is 32 varieties filtered in place on every keystroke; the Avoid's small-set case.
- `search.recents` on s7: Variety search filters the visible catalogue, so the list is already the memory, and members search a few times a season.
- `search.scope` on s7: Hedgerow searches one entity, seed varieties, and the label 'Search varieties' with placeholder 'Name, crop or note' already names the scope.
- `nav.back-restores` on s0: For the Hedgerow catalogue the restoring is done by the url-as-state proposal, which also covers reloads and the sign-in redirect; the static server sends no no-store on pages, so bfcache is not blocked.
- `nav.recents-pins` on s0: Hedgerow has four pages that all fit in the site bar; the Avoid's small-count and monthly-use cases.
- `viz.comparison-context` on s150: The swap desk's 'waiting' and 'collected' are inventory counts for the day, the Avoid's case; their sum is the context.
- `load.optimistic` on s162: Marking a swap-desk request collected is seen by the member and by other volunteers and stamps a time, the Avoid's 'visible to another person' case; desk.html already shows 'Saving…' on the button and updates the row only after the server answers, which is the right choice here.
- `load.stale-while-revalidate` on s59: Hedgerow's catalogue shows packet counts that change as members request seed, the Avoid's stock-level case, and each page is opened once a visit.
- `status.presence` on s0: Hedgerow members never edit a shared object together; at most two volunteers share the desk list, where avatars would add nothing to the row statuses.
- `fl.mouse-spotlight` on s90: The 'Grows well alongside' panel is a light cream card on the seed request page, not a core-verb surface, and members reach it on phones; the Avoid's light-theme and touch cases. No Hedgerow core-verb moment (adding a packet, marking a request collected) calls for a flourish: both are quick, repeated taps.
- `fl.border-glow` on s90: Hedgerow is light-themed and already uses a green border for the selected collection slot; a glowing border on the companion panel would read as selection.
- `fl.card-flip` on s90: Companion suggestions on the seed request page are one-sided rows with an Add button; nothing has a back to flip to.

**native-does-it**
- `form.customizable-select` on s100: Members log returns from the plot on phones (returns.html copy), so the variety and sort selects should keep the OS picker; leave-native.

**evidence-thin**
- `i18n.locale-format` on s150: Hedgerow is one local library (lang en-GB, a shed at Ash Grove) and already formats its dates with toLocaleDateString('en-GB'); counts are small integers.
- `load.skeleton-layout-true` on s59: The catalogue load is a one-time 1.5 s wait on a page members visit a few times a season; the pattern's own evidence on skeletons over a plain 'Loading the catalogue…' line is split.
- `search.typo-tolerance` on s7: No search logs exist for Hedgerow's 32 varieties, and names plus crop and note already match substrings; aliases would be guesses.
- `nav.remember-last-choice` on s0: Members visit the seed catalogue a few times a season, and the url-as-state proposal already carries sort and view through a visit; nothing shows that one sort is a lasting preference.

**frequency**
- `feedback.press-scale` on s3: Hedgerow's Add to request button repeats 31 times in the catalogue grid and the desk's Collected button is tapped for every member; both already darken on :active (styles.css .btn:active), the tint-only form, which is what the gate allows.

**screened out** (the surface qualifier each needs holds nowhere here): `load.interaction-budget`, `adaptive.foldables`, `gesture.keyboard-avoidance`, `surface.banding-avoidance`, `type.proximity-grouping`, `layout.container-queries`, `layout.logical-properties`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `start.permission-priming`, `form.save-status`, `form.forgiving-formats`, `load.long-job-survives`, `nav.peek-split-view`, `overlay.selection-toolbar`, `status.conflict`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `fl.card-swipe-stack`, `fl.accordion-strips`, `fl.avatar-fan`, `motion.masked-reveal`

## Ruled out by profile

- `start.sample-data`: needs trait:records
- `start.checklist`: needs trait:setup
- `start.defaults-postpone`: needs trait:setup
- `form.passkey-autofill`: needs trait:sign-up
- `kbd.command-palette`: needs input:keyboard
- `list.keyboard-navigation`: needs input:keyboard
- `fl.card-tilt`: needs register=expressive
- `fl.card-parallax`: needs register=expressive

## Scouted this run

Skipped: --offline.

## Fix first

- u3: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- Motion with no prefers-reduced-motion handling (WCAG 2.3.3). A defect, not an upgrade: run loupe for the full defect review.

## Worth checking

- `feedback.selection-glide` on s11: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s75: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s105: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s137: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s181: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s205: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s229: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s253: presence unknown (selection_indicator not measured)
- `form.validation-timing` on s74: presence unknown (validates_on not measured)
- `i18n.locale-format`: Hedgerow is one local library (lang en-GB, a shed at Ash Grove) and already formats its dates with toLocaleDateString('en-GB'); counts are small integers.
- `load.skeleton-layout-true`: The catalogue load is a one-time 1.5 s wait on a page members visit a few times a season; the pattern's own evidence on skeletons over a plain 'Loading the catalogue…' line is split.
- `search.typo-tolerance`: No search logs exist for Hedgerow's 32 varieties, and names plus crop and note already match substrings; aliases would be guesses.
- `nav.remember-last-choice`: Members visit the seed catalogue a few times a season, and the url-as-state proposal already carries sort and view through a visit; nothing shows that one sort is a lasting preference.

## Coverage

- Screens: u1 http://127.0.0.1:5901/index.html (driven), u2 http://127.0.0.1:5901/request.html (driven), u3 http://127.0.0.1:5901/returns.html (driven), u4 http://127.0.0.1:5901/desk.html (driven), u5 http://127.0.0.1:5901/join.html?next=index.html (driven), u6 http://127.0.0.1:5901/join.html?next=request.html (driven), u7 http://127.0.0.1:5901/join.html?next=returns.html (driven), u8 http://127.0.0.1:5901/join.html?next=join.html (driven)
- Packets answered: 9
- Changed by the reviewer: s129 frequency occasional → frequent (Desk volunteers tap Collected for every member who arrives on swap day (42 requests across seven slots in u4), many times per session.); s130 frequency occasional → frequent (Same Collected button in the 11:30 slot; tapped repeatedly through swap day.); s131 frequency occasional → frequent (Same Collected button in the 12:00 slot; tapped repeatedly through swap day.); s136 frequency occasional → frequent (Volunteers search by name or R-number for each member who walks up to the desk.); profile register utilitarian → balanced (set in the profile step)
- Assumptions: No .burnish.md and nobody to ask: audience and frequency are inferred from page copy (swap day, autumn returns, volunteers). Register taken as balanced: serif headings, seed photographs and a members' gallery show some warmth, but it is a small volunteer-run tool, not a showcase. Frequency 'weekly' approximates members' seasonal, bursty use; volunteers use the desk intensively only on swap day. u5-u8 are the same join page reached with different next= parameters.
- Scouting: skipped (--offline). Refute pass: {"stands":9,"falls":0,"unsure":0}.
- Requests held and aborted while probing: 23

## Offer

- Build first: layout.input-capability-queries (s0). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
