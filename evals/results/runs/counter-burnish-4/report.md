# burnish report: Blotter · Counter

Reviewed 2026-12-20 · 8 screen(s) · 230 surfaces · burnish 1

## Where it stands

Counter is a keyboard-driven trading front end that already gets a lot right: tabular header figures, optimistic watch toggles, a tiered cancel guard and a fully declared shortcut map. The upgrades that fit are protective and quiet: block a double-sent order on Ctrl+Enter, pin the blotter header and give its price columns tabular figures, let each blotter panel fail and retry on its own, surface the 48 shortcuts behind ? with an off switch for bare-letter keys, honour reduced motion on the price flash, and keep the blotter's tab and filter across navigation. Motion, density modes, palettes, undo and offline queuing were rejected because they conflict with how orders reach the exchange or with a utilitarian desk tool.

Already there: 4 foundation, 5 feel, 12 flow, 0 signature.

First three moves: **type.tabular-nums** (s24); **surface.theme-color-chrome** (s0); **feedback.instant-pending** (s57).

## House rules

- **motion.** The blotter is watched all session and driven by keys: the price flash is the only motion Counter has and needs; add none to tabs, dialogs, numbers or page changes, and give every animation a reduced-motion form that keeps the direction cue. *(from p3, r32, r40, r41, r42, r47)* Check this rule: p3 fell in the refute pass.
- **feedback and messages.** Anything that sends to the exchange shows its pending state at once and blocks a repeat until the server answers; order results stay in the ticket's status line, never as optimistic success. *(from p6, r39)*
- **forms.** The ticket checks on submit, then clears each error on the fixing keystroke, and accepts pasted numbers with commas or spaces in both Quantity and Price. *(from p12, p13)* Check this rule: p12 fell in the refute pass.
- **lists and data.** Every number in a table is tabular and right-aligned, and the blotter header stays pinned; Counter's tables stay dense with all rows shown, so no density modes, column pickers, paging or virtualising. *(from p1, p8, r50, r52, r53, r54)*
- **navigation and state.** The blotter's tab and filter live in the URL, and the last tab is remembered for fresh visits; ticker search stays exact, never fuzzy. *(from p7, p17, r60)* Check this rule: p7 fell in the refute pass.
- **loading.** Each panel loads and fails on its own and says which feed failed, with a retry where the feed is live; no spinners or skeletons for loads this fast. *(from p16, p11, r38, r46)* Check this rule: p11 fell in the refute pass.
- **keyboard.** Every shortcut is declared in aria-keyshortcuts and listed by ?; bare-letter keys can be switched off, and keyboard-reached controls never animate. *(from p14, p15, r37)*
- **emphasis.** Counter's register is utilitarian: two text levels, two sizes, flat panels with one border token; no signature flourishes, elevation effects or decorative motion. *(from r23, r26, r31, r44, r49)*

## Roadmap

### 1. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `table-figures` [none]
- Where: [public/blotter.js:3](public/blotter.js#L3) (u1 #blotter)
- Because: Counter's quote blotter repaints six rows every 400 ms and its Bid, Ask, Last and Chg columns are td.num without tabular-nums, so live prices change width as they tick; the same td.num rule serves the fills, positions and open-orders tables.
- Evidence: s24.tabular, s24.rows, p.purpose
- Cost: effort S; a11y: none; risk: the system UI face has tnum on macOS and Windows; check Roboto on Linux
- Grade: C · tier foundation · refute: stands
- Verify: In app.css add font-variant-numeric: tabular-nums to td.num, th.num; on the blotter watch a ticking Last column for 10 s and confirm the decimal points stay in one vertical line.

### 2. Browser chrome matches the page · adapt
- What: `surface.theme-color-chrome`, form `per-scheme` [none], adapted: Counter has only a dark theme, so one theme-color tag equal to --panel (#161d24) plus color-scheme: dark on :root, which also darkens native scrollbars and select popups on the blotter and ticket.
- Where: product
- Because: Counter's header bar is #161d24 with no theme-color or color-scheme declared, so a phone browser frames the dark trading screen in a light bar and native controls default to light.
- Evidence: s0.theme_color, s0.color_scheme, s0.dark_theme
- Cost: effort S; a11y: none; risk: ignored by Firefox; none otherwise
- Grade: C · tier foundation · support: meta theme-color limited (Chrome Android 92, Safari 15; no Firefox), checked 2026-12-20 on webstatus.dev; fallback: the browser's default ch · refute: stands
- Verify: Add the meta tag to the three HTML heads and color-scheme: dark to :root; open the ticket's Type select and confirm the dropdown renders dark, and in Chrome Android device mode confirm the bar matches the header.

### 3. Pending state on click · adopt
- What: `feedback.instant-pending`, form `busy-in-place` [none]
- Where: [public/ticket.html:21](public/ticket.html#L21) (u2 #ticket)
- Because: Counter's order ticket POSTs /api/orders with no pending state and does not ignore a second Ctrl+Enter, so a trader on a slow reply can send the same order twice; Send order should go aria-disabled and aria-busy until the ack or reject lands in #ticket-status.
- Evidence: s57.pending_state, s57.optimistic, p.frequency
- Cost: effort S; a11y: 4.1.3 via the existing role=status #ticket-status; aria-busy on the button; risk: the button must clear busy on every error path, including network failure
- Grade: C · tier feel · refute: stands
- Verify: With DevTools throttled to Slow 3G, press Ctrl+Enter three times fast on the ticket; the Network panel shows one POST /api/orders, Send order is busy until the reply, then usable again.

### 4. Frozen header row and identifier column · adopt
- What: `table.frozen-header-id`, form `sticky-header` [none]
- Where: [public/blotter.js:3](public/blotter.js#L3) (u1 #blotter)
- Because: Counter's 40-row quote blotter scrolls inside #blotter-scroll and its Bid, Ask, Last, Chg % header scrolls away, so a trader reading prices low in the list loses which column is bid and which is ask.
- Evidence: s24.frozen_header, s24.rows, p.purpose
- Cost: effort S; a11y: none; th already has the --panel background so rows do not show through; risk: none
- Grade: V · tier flow · refute: stands
- Verify: In #blotter-scroll scroll to the last row; the header row stays pinned at the top with an opaque background.

### 5. Degrade by region, not by page · adopt
- What: `load.degraded-partial`, form `region-error` [none]
- Where: product
- Because: Counter's blotter waits on quotes, positions, fills and account in one Promise.all, so a failed fills or account request also leaves the quote blotter empty; the quote table should load on its own and only the failed panel should say so.
- Evidence: s27.error_generic, s27.error_retry, p.purpose
- Cost: effort S; a11y: each region's message in a status or alert region; risk: day P&L tick needs held positions; without them it should stop updating rather than show wrong numbers
- Grade: V · tier flow · refute: stands
- Verify: Block /api/fills in DevTools and load the blotter: quotes render and tick, and only the Recent fills panel shows that it could not load.

### 6. Shortcut hints where the action lives · adapt
- What: `kbd.shortcut-hints`, form `help-sheet` [none], adapted: ? opens a <dialog> listing the current page's shortcuts, built from the aria-keyshortcuts attributes Counter already puts on its tabs, table, form and buttons; plus a muted Ctrl+Enter hint beside Send order.
- Where: product
- Because: Counter registers 48 shortcuts (J/K, B/S, W, 1-3, /, R, Shift+X, Alt+1..3, Ctrl+Enter) and declares them in aria-keyshortcuts, but nothing on screen tells a trader they exist.
- Evidence: s0.shortcuts, s0.shortcut_help, p.input, p.audience
- Cost: effort S; a11y: dialog via showModal so focus returns; ? must respect the existing typing() guard; risk: none
- Grade: V · tier flow · refute: stands
- Verify: On each of the three pages press ?: a dialog lists that page's keys matching aria-keyshortcuts; Escape closes it and focus returns; typing ? inside the filter field does not open it.

### 7. Single-key shortcuts can be turned off · adapt
- What: `kbd.single-key-off-switch`, form `settings-toggle` [none], adapted: A 'Single-key shortcuts' checkbox inside the ? help sheet, stored in localStorage, that disables j/k/w/b/s/1-3/r on the blotter and positions pages; modifier shortcuts stay on.
- Where: product
- Because: Counter's blotter acts on bare letters page-wide (B and S open an order ticket, W toggles the watchlist), so a speech-input user or a stray keystroke can trigger them; WCAG 2.1.4 asks for a way to turn them off.
- Evidence: s0.shortcuts, p.input, p.audience
- Cost: effort S; a11y: 2.1.4 met; risk: none
- Grade: V · tier flow · depends on kbd.shortcut-hints · refute: stands
- Verify: Untick the setting in the help sheet, reload the blotter and press b: nothing happens; Alt+2 still opens the ticket.

### 8. Remember the last choice · adapt
- What: `nav.remember-last-choice`, form `per-context` [none], adapted: Store the last blotter tab (All, Watched, Movers) in localStorage and use it when index.html opens with no view in the URL, as after Alt+1 from the ticket.
- Where: product
- Because: Counter's Alt+1 and Blotter nav link open a fresh /index.html, which always starts on All, so a trader who works from Watched presses 2 on every return.
- Evidence: p.frequency, p.traits
- Cost: effort S; a11y: none; risk: none
- Grade: R · tier flow · depends on table.saved-views · refute: unsure
- Verify: Press 2 on the blotter, go to the ticket with Alt+2 and come back with Alt+1: the Watched tab is selected.

### 9. Accept any reasonable format · adapt
- What: `form.forgiving-formats`, form `normalise-on-blur` [none], adapted: Apply Quantity's existing comma-and-space strip to the Price field and show the normalised value on blur, so '1,234.50' or ' 49.73' is accepted.
- Where: [public/ticket.html:46](public/ticket.html#L46) (u2 #limit)
- Because: Counter's Price field passes its raw text to Number(), so a price pasted from another platform as '1,234.50' fails with 'Enter a price above zero' while the same paste into Quantity works.
- Evidence: s36.autocomplete_missing, p.audience, p.input
- Cost: effort S; a11y: none; risk: en-GB only; a comma decimal separator would be misread, which matches the app's fixed en-GB locale
- Grade: V · tier flow · refute: stands
- Verify: Paste '1,234.50' into Price on the ticket and tab away: the field reads 1234.50 and Ctrl+Enter sends without a price error.

## Off catalogue

None.

## Already there

- `type.tabular-nums` on s21 (s21.tabular, s22.tabular)
- `type.stable-weight` on s15 (s15.selection_indicator, s15.count_in_container)
- `surface.hue-consistent-neutrals` on s0 (p.register)
- `i18n.locale-format` on s21 (s21.tabular, p.audience)
- `feedback.instant-pending` on s29 (s29.pending_state, s29.optimistic)
- `feedback.selection-glide` on s15 (s15.selection_indicator, s15.shortcut)
- `overlay.search-expand` on s14 (s14.shortcut)
- `list.partial-update` on s24 (s24.state_in_url)
- `gesture.hold-to-confirm` on s59 (s59.confirm)
- `form.submit-stays-enabled` on s39, s100, s128, s156, s184, s212 (s39.disabled_until_valid, s100.disabled_until_valid, s128.disabled_until_valid, s156.disabled_until_valid, s184.disabled_until_valid, s212.disabled_until_valid)
- `form.autocomplete-tokens` on s31, s32, s33, s34, s35, s36, s37, s38, s92, s93, s94, s95, s96, s97, s98, s99, s120, s121, s122, s123, s124, s125, s126, s127, s148, s149, s150, s151, s152, s153, s154, s155, s176, s177, s178, s179, s180, s181, s182, s183, s204, s205, s206, s207, s208, s209, s210, s211 (s31.autocomplete_missing, s32.autocomplete_missing, s33.autocomplete_missing, s34.autocomplete_missing, s35.autocomplete_missing, s36.autocomplete_missing, s37.autocomplete_missing, s38.autocomplete_missing, s92.autocomplete_missing, s93.autocomplete_missing, s94.autocomplete_missing, s95.autocomplete_missing, s96.autocomplete_missing, s97.autocomplete_missing, s98.autocomplete_missing, s99.autocomplete_missing, s120.autocomplete_missing, s121.autocomplete_missing, s122.autocomplete_missing, s123.autocomplete_missing, s124.autocomplete_missing, s125.autocomplete_missing, s126.autocomplete_missing, s127.autocomplete_missing, s148.autocomplete_missing, s149.autocomplete_missing, s150.autocomplete_missing, s151.autocomplete_missing, s152.autocomplete_missing, s153.autocomplete_missing, s154.autocomplete_missing, s155.autocomplete_missing, s176.autocomplete_missing, s177.autocomplete_missing, s178.autocomplete_missing, s179.autocomplete_missing, s180.autocomplete_missing, s181.autocomplete_missing, s182.autocomplete_missing, s183.autocomplete_missing, s204.autocomplete_missing, s205.autocomplete_missing, s206.autocomplete_missing, s207.autocomplete_missing, s208.autocomplete_missing, s209.autocomplete_missing, s210.autocomplete_missing, s211.autocomplete_missing)
- `nav.real-links` on s16, s40, s73, s101, s129, s157, s185, s213 (s16.is_anchor, s40.is_anchor, s73.is_anchor, s101.is_anchor, s129.is_anchor, s157.is_anchor, s185.is_anchor, s213.is_anchor)
- `overlay.message-routing` on s27, s54, s56, s89, s115, s117, s143, s145, s171, s173, s199, s201, s227, s229 (s27.toast_errors, s54.toast_errors, s56.toast_errors, s89.toast_errors, s115.toast_errors, s117.toast_errors, s143.toast_errors, s145.toast_errors, s171.toast_errors, s173.toast_errors, s199.toast_errors, s201.toast_errors, s227.toast_errors, s229.toast_errors)
- `search.scope` on s14 (p.audience)
- `undo.tiered-guard` on s59 (s59.confirm, s60.confirm)
- `form.focus-first-error` on s39 (s39.validates_on, p.input)
- `form.paste-friendly` on s34 (s34.autocomplete_missing, p.audience)
- `form.smart-defaults` on s39 (p.purpose, p.frequency)
- `load.optimistic` on s29 (s29.optimistic, s29.pending_state)
- `load.stale-while-revalidate` on s90 (s90.load_ms)
- `nav.recents-pins` on s0 (p.traits)

## Considered and rejected

**register**
- `type.hierarchy-roles` on s18: Counter is a dense trading tool that already separates roles weight-led at two sizes (15px h1, 13px uppercase h2, 13px body); a bigger headline scale would cost blotter rows.
- `motion.top-layer-enter-exit` on s88: Counter's only dialog is the rare cancel-all confirmation opened with Shift+X; in a utilitarian trading tool it should appear at once.
- `motion.stage-focus-dim` on s88: Counter's cancel-all dialog already has a static 50% black backdrop, the scrim-static form; fading it adds motion to an emergency action.
- `layout.actions-on-tab` on s0: Counter's panels put actions in a flat toolbar row (Refresh, Cancel all), which suits a dense trading layout better than buttons overlapping card edges.
- `table.density-toggle` on s24: Counter is already compact by design (24px --row, 13px type) for traders; a comfortable mode is not something this audience needs.

**cost-exceeds-gain**
- `type.line-height-by-size` on s18: Counter's headings are single-line 13-15px labels and table rows are fixed at --row 24px; there is no multi-line display text whose leading could tighten.
- `type.tracking-by-size` on s20: Counter's uppercase section labels already carry 0.04em tracking and it has no headings above 15px, so there is nothing large to tighten.
- `type.text-box-trim` on s30: Counter's buttons are 13px labels with symmetric 3px padding that sit centred in the screenshots; trimming would only shrink the already small Cancel and Send targets.
- `layout.input-capability-queries` on s0: Counter's four hover rules only tint rows, nav links and buttons and reveal nothing; it is a keyboard-and-mouse trading desk tool, so sticky hover on touch costs little.
- `surface.alpha-borders` on s23: Counter has one dark theme with flat panels on a single --bg; its opaque --line border already reads as a tint of the panel, and the same token bounds inputs that need a measured edge.
- `motion.tokens` on s0: Counter has exactly one animation (the 600 ms price flash); a token file for one value is ceremony.
- `overlay.invoker-commands` on s88: Counter's cancel-all dialog is opened by a handler that first writes the live open-order count into its title, so it needs script either way, and Shift+X opens it from the keyboard.
- `nav.prerender-on-intent` on s0: Counter's three pages are small static HTML served from the same origin with cached app.css and app.js, and most navigation is by keyboard (Enter, B, S, Alt+1..3), which hover-intent speculation never sees; prerendering the ticket would also run its focus and quote fetches early.
- `scroll.contain-inner` on s26: Counter's blotter scroller sits directly above the Recent fills table on the same page, so letting the wheel carry on to the fills when the quote list ends is the expected behaviour; it is not a modal or drawer.
- `feedback.confirm-on-control` on s30: Counter already confirms each order in #ticket-status with the order id, side, quantity, symbol and price, which a trader needs more than a check on Send order; a temporary 'Sent' label would sit on the button the next order uses.
- `overlay.dialog-light-dismiss` on s88: Counter's cancel-all dialog already closes on Escape and autofocuses Keep orders; a backdrop click would also just keep orders, so the gain is one more way to do what Escape does.
- `load.skeleton-layout-true` on s28: Counter's pages load from one local API in well under a second and already hold their layout with – placeholders in fixed tiles and headers; skeleton rows would flash for a frame.
- `table.columns-persisted` on s24: Counter's blotter has nine fixed columns that all fit at desktop width in the screenshot; a column chooser adds a control for a problem it does not have.
- `table.virtualise-findable` on s24: Counter's blotter holds 40 rows; there is no rendering cost to skip.
- `table.paging-model` on s24: Counter's blotter, positions and orders tables hold 40, 12 and 6 rows and show them all at once, which is right for a trader scanning a whole book.
- `search.autocomplete` on s14: Counter's blotter filter narrows the quote table itself on every keystroke, so the table already is the suggestion list; the ticket's symbol field uses a native datalist.
- `search.recents` on s14: Counter's filter queries are two- to four-letter tickers that are faster to type than to pick from a recents list.
- `kbd.command-palette` on s0: Counter has three pages and a handful of actions, each already on a direct key (Alt+1..3, B, S, W, R, Shift+X); a palette would add a search step in front of keys traders already know.
- `load.wait-ladder` on s28: Counter's pages load from one local API quickly and hold layout with – placeholders; a spinner would flash.

**evidence-thin**
- `type.three-text-levels` on s20: Counter's two levels (--text and --muted) already separate figures from labels on the blotter and tiles in the screenshots; no metadata competes that a third level would fix.
- `type.proximity-grouping` on s81: On Counter's Positions tiles each label, figure and sub line already sit inside a bordered tile, and the screenshot reads cleanly; regrouping by space changes nothing a trader would notice.
- `surface.scrollability-hints` on s26: Counter's blotter scroller shows a partly cut row and a native scrollbar at its bottom edge in the desktop screenshot, and the '40 of 40' count states the total; an edge shadow adds little.
- `table.inline-edit` on s87: Counter's server has no amend-order endpoint, only POST and DELETE on /api/orders, so editing an open order's price in place has nothing to call.
- `table.mobile-labels` on s24: Counter is a desk trading tool used with keyboard and mouse, and its mobile screenshot still fits all nine blotter columns with their header.
- `start.contextual-tips` on s0: Counter's users are daily traders; the gap is a findable list of its 48 shortcuts, not first-run tips on each feature.
- `kbd.layout-aware` on s0: Counter's letter keys on the blotter match event.key, and its Alt shortcuts use event.code on purpose because macOS Option changes the produced character; nothing is broken for other layouts.
- `nav.back-restores` on s0: Counter's pages register no unload handler, so Back from the ticket is likely bfcache-restored already; this was not measured, and the url-only blotter row covers the case where it is not.

**no-surface**
- `type.balance-pretty` on s18: Every Counter heading is one or two words on one line (Blotter, New order, Positions); there is no wrapping text to balance.
- `overlay.find-in-page-collapsed` on s15: Counter's All/Watched/Movers tabs are row filters over one table, not panels of hidden text.
- `feedback.anti-flicker-guard` on s28: Counter shows no spinner or loading indicator at all; its pages render fixed layouts with – placeholders that fill in, so there is nothing to flicker.
- `start.sample-data` on s0: Counter is attached to a live account; there is no empty workspace, and sample orders in a trading tool would be dangerous.

**frequency**
- `feedback.press-scale` on s1: Counter's watch stars are 40 identical controls on the constant blotter, mostly toggled with W; a scale on each press is the uniform squish the pattern warns about.
- `feedback.number-roll` on s21: Counter's Day P&L repaints every 400 ms in the header of every page; rolling digits there would be constant motion on a figure traders read at a glance.
- `nav.cross-document-transitions` on s0: Counter's traders jump between Blotter, Ticket and Positions with Alt+1..3 and Enter many times a session; a crossfade on every keyboard navigation is delay on the core path.
- `gesture.hold-to-confirm` on s60: Counter's per-order Cancel is a routine, frequent action on one working order; a hold would slow a trader pulling an order before it fills.
- `form.one-thing-per-page` on s39: Counter's order ticket is filled many times a session by experts; splitting it into steps would slow the core verb.

**conflict**
- `surface.press-elevation` on s30: Counter's flat, borderless-shadow panels have no elevation to sink, and the tint-only press adopted for Send order covers the same need.
- `search.typo-tolerance` on s14: Counter filters tickers a trader then orders on; fuzzy matching would surface a near-miss symbol next to the intended one, which is a trading risk.
- `undo.instead-of-confirm` on s60: Counter's cancels go to the exchange at once and lose queue position, as its own dialog says; an Undo cannot restore that, so offering one would mislead.
- `undo.soft-delete` on s60: A cancelled order at Counter's exchange cannot be restored; a trash view would imply otherwise.
- `status.offline-queue` on s0: Queuing Counter's orders offline and sending them later at whatever the price is then would be dangerous; an order must go now or fail visibly.
- `form.draft-recovery-guard` on s39: A restored draft of a Counter order would carry a stale limit price into a moving market; the ticket is short and is meant to be cleared with Escape.
- `load.optimistic` on s57: An order shown as accepted before Counter's server answers could make a trader act on an order that was rejected; orders must wait for the ack.
- `nav.url-as-state` on s24: Counter's blotter tab and filter going into the URL is already the table.saved-views url-only row; a second row would duplicate it.

**native-does-it**
- `overlay.back-closes` on s88: Counter's cancel-all confirmation is a modal <dialog> opened with showModal, which Escape and Android back already close.

**withdrawn**
- `load.interaction-budget` on s0: Specific to Send order, but the same fix as p6.
- `feedback.press-scale` on s30: A pressed tint would fit any product with buttons; the Counter-specific need (feedback on Send) is met by p6, and per-order Cancel already disables on click.
- `status.recoverable-error` on s27: Specific to the blotter's 'Something went wrong.', but p16 already gives each failed panel its own cause and Retry.

**refuted**
- `motion.reduced-motion-complete` on s0: The only animation is a 600 ms background-colour fade with no movement, scale or travel, which is already the kind of short fade the pattern allows; a static tint that stays until that cell's next tick would hold stale direction cues longer.
- `table.saved-views` on s24: Back from the ticket is usually restored whole by the bfcache (no unload handlers), Alt+1 links to bare /index.html so a query string would not help there, and each view is one keypress (1/2/3) on a 40-row list.
- `search.zero-results` on s14: The count already reads '0 of 40' beside the filter, the list is 40 symbols, and switching to All is the single key 1 that these keyboard-first traders already use, so a relax-filters row adds little they would notice.
- `status.recoverable-error` on s56: The server rejects unknown symbols with 422 and the ticket already shows 'Order rejected: Unknown symbol X' in #ticket-status, so a failed symbol list costs nothing but the timing of that message, and a failed account load already shows a dash in the header.
- `form.validation-timing` on s39: Traders fix the field and press Ctrl+Enter straight away, which re-runs check() and clears the error, so the stale message lasts a moment nobody would notice.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.dark-rim-light`, `surface.banding-avoidance`, `layout.container-queries`, `layout.logical-properties`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `start.permission-priming`, `form.save-status`, `table.differences-only`, `load.long-job-survives`, `overlay.side-panel-over-modal`, `overlay.selection-toolbar`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

## Ruled out by profile

- `gesture.keyboard-avoidance`: needs input:touch
- `scroll.pull-to-reveal`: needs input:touch
- `gesture.slide-to-confirm`: needs input:touch
- `status.conflict`: needs trait:multi-user
- `fl.toggle-squash`: needs register!=utilitarian
- `fl.bouncy-switch`: needs register=expressive
- `fl.liquid-fill`: needs register=expressive
- `fl.like-pop`: needs register!=utilitarian
- `fl.mouse-spotlight`: needs register!=utilitarian
- `fl.border-glow`: needs register!=utilitarian
- `fl.card-tilt`: needs register=expressive
- `fl.card-parallax`: needs register=expressive
- `fl.card-flip`: needs register!=utilitarian
- `fl.card-swipe-stack`: needs register!=utilitarian
- `fl.accordion-strips`: needs register!=utilitarian

## Scouted this run

Skipped: --offline.

## Fix first

- u2: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u4: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u5: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u6: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u7: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u8: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- Motion with no prefers-reduced-motion handling (WCAG 2.3.3). A defect, not an upgrade: run loupe for the full defect review.

## Worth checking

- `type.balance-pretty` on s20: presence unknown (balanced not measured)
- `type.balance-pretty` on s44: presence unknown (balanced not measured)
- `type.balance-pretty` on s81: presence unknown (balanced not measured)
- `type.balance-pretty` on s105: presence unknown (balanced not measured)
- `type.balance-pretty` on s133: presence unknown (balanced not measured)
- `type.balance-pretty` on s161: presence unknown (balanced not measured)
- `type.balance-pretty` on s189: presence unknown (balanced not measured)
- `type.balance-pretty` on s217: presence unknown (balanced not measured)
- `type.three-text-levels`: Counter's two levels (--text and --muted) already separate figures from labels on the blotter and tiles in the screenshots; no metadata competes that a third level would fix.
- `type.proximity-grouping`: On Counter's Positions tiles each label, figure and sub line already sit inside a bordered tile, and the screenshot reads cleanly; regrouping by space changes nothing a trader would notice.
- `surface.scrollability-hints`: Counter's blotter scroller shows a partly cut row and a native scrollbar at its bottom edge in the desktop screenshot, and the '40 of 40' count states the total; an edge shadow adds little.
- `table.inline-edit`: Counter's server has no amend-order endpoint, only POST and DELETE on /api/orders, so editing an open order's price in place has nothing to call.
- `table.mobile-labels`: Counter is a desk trading tool used with keyboard and mouse, and its mobile screenshot still fits all nine blotter columns with their header.
- `start.contextual-tips`: Counter's users are daily traders; the gap is a findable list of its 48 shortcuts, not first-run tips on each feature.
- `kbd.layout-aware`: Counter's letter keys on the blotter match event.key, and its Alt shortcuts use event.code on purpose because macOS Option changes the produced character; nothing is broken for other layouts.
- `nav.back-restores`: Counter's pages register no unload handler, so Back from the ticket is likely bfcache-restored already; this was not measured, and the url-only blotter row covers the case where it is not.

## Coverage

- Screens: u1 http://127.0.0.1:5204/index.html (driven), u2 http://127.0.0.1:5204/ticket.html (driven), u3 http://127.0.0.1:5204/positions.html (driven), u4 http://127.0.0.1:5204/ticket.html?sym=ALDN (driven), u5 http://127.0.0.1:5204/ticket.html?sym=BRKS (driven), u6 http://127.0.0.1:5204/ticket.html?sym=CALV (driven), u7 http://127.0.0.1:5204/ticket.html?sym=DRMT (driven), u8 http://127.0.0.1:5204/ticket.html?sym=ELMR (driven)
- Packets answered: 8; skipped: signature: no candidates
- Changed by the reviewer: s24 frequency occasional → constant (The quote blotter repaints every 400 ms (blotter.js setInterval tick) and is the screen a trader watches all session.); s24 trigger pointer → both (J/K/Enter/B/S/W drive the blotter rows from the keyboard (blotter.js keydown map) as well as by pointer.); s26 frequency occasional → constant (The blotter scroller holds the live quote rows watched all session.); s39 frequency occasional → frequent (The order ticket is the core verb; traders send many orders a session.); s39 trigger pointer → both (Ctrl+Enter submits and Alt+B/Alt+S set side (ticket.js keydown).); s30 frequency occasional → frequent (Send order is pressed for every order, usually via Ctrl+Enter.); s30 trigger keyboard → both (Clicked or reached with Ctrl+Enter (aria-keyshortcuts on #send).); s14 frequency occasional → frequent (The blotter filter is focused with / to find a symbol many times a session.); s14 trigger pointer → both (/ focuses it and Escape clears it (blotter.js).); s15 frequency occasional → frequent (All/Watched/Movers are switched with 1/2/3 throughout the session.); s15 trigger keyboard → both (Keys 1-3 and clicks both switch tabs.); s21 frequency occasional → constant (The header net liq figure is on every page all session.); s22 frequency occasional → constant (Day P&L in the header is re-painted on every blotter tick.); s87 frequency occasional → frequent (Working orders are checked and cancelled throughout the session.); s60 frequency occasional → frequent (Per-order Cancel is a routine action for a trader adjusting working orders.); s59 frequency occasional → rare (Cancel all is an emergency action.)
- Assumptions: No .burnish.md and nobody to ask: audience and frequency inferred from the keyboard map in blotter.js and ticket.js and the 400 ms quote tick. Touch dropped from input: a dense 9-column blotter with single-letter keys is a desk tool; mobile is a fallback view. Register utilitarian: dark dense tables, 13px type, no decorative surfaces.
- Scouting: skipped (--offline). Refute pass: {"stands":8,"falls":5,"unsure":1}.
- Requests held and aborted while probing: 8

## Offer

- Build first: type.tabular-nums (s24). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
