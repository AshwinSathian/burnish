# burnish report: Blotter · Counter

Reviewed 2026-12-20 · 8 screen(s) · 230 surfaces · burnish 1

## Where it stands

Counter is a dense, keyboard-driven trading front end that already gets the hard parts right (live figures in tabular nums, an optimistic watch star, a named Cancel-all confirm). The upgrades that fit are about trust in the core verb and state: lock Send order while the order is in flight, keep blotter numbers and headers steady, say which feed failed with a retry, keep the blotter view in the URL, and surface the 48 shortcuts it already has. Motion, elevation and decorative patterns were rejected for its utilitarian register.

Already there: 2 foundation, 3 feel, 9 flow, 0 signature.

First three moves: **type.tabular-nums** (s24); **motion.reduced-motion-complete** (s0); **type.tracking-by-size** (s20).

## House rules

- **motion.** Counter's only motion is the price-tick flash; the blotter, header figures, tabs and dialogs take no motion, and reduced motion swaps the flash for a static tint. *(from p3, r41, r42, r43, r44, r48)*
- **feedback and messages.** Every order action shows its state on its own control (Sending…, pressed fill) and its result in the ticket's role=status line with the order id; nothing is shown as placed before the server acks. *(from p6, p5, p20, r40)*
- **forms.** The ticket validates on Ctrl+Enter, focuses the first error, clears errors live once shown, accepts grouped numbers in quantity and price, and remembers only Type, TIF and Post only. *(from p14, p15, p16, r38)*
- **lists and data.** Every numeric column uses tabular figures at the 24 px --row density, headers stay visible while scrolling, and all quotes stay on one scroll with no paging or columns menu. *(from p2, p10, r51, r52, r54)*
- **navigation and state.** Blotter view and filter live in the URL so Back and bookmarks return to the same rows; no hidden per-user memory competes with it. *(from p19, p11, r57)*
- **loading.** Each panel loads and fails on its own: placeholder rows while loading, a named failure with Retry in place, never a page-wide 'Something went wrong.' *(from p8, p12, p13, r39)*
- **keyboard.** Every shortcut is declared in aria-keyshortcuts and listed in the ? sheet; bare-letter keys can be switched off there, modifier keys cannot. *(from p17, p18, r41)*
- **emphasis.** Counter stays flat and borders-only on one blue-black palette: no elevation, glows or transitions; colour emphasis is reserved for buy, sell and up/down. *(from p1, r46, r30, r29, r32)*

## Roadmap

### 1. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `table-figures` [none]
- Where: [public/blotter.js:3](public/blotter.js#L3) (u1 #blotter)
- Because: Counter's blotter repaints bid, ask, last and Chg % every 400 ms in proportional figures, so digits jitter width as prices tick; the same td.num rule also serves fills, positions and open orders.
- Evidence: s24.tabular, s24.rows, p.purpose
- Cost: effort S; a11y: none; risk: System UI faces vary in tnum support; check -apple-system and Segoe UI both switch.
- Grade: C · tier foundation
- Verify: Computed font-variant-numeric on blotter td.num is tabular-nums; watch the Last column for 10 s and confirm the decimal points stay fixed.

### 2. Reduced motion that keeps the feedback · adapt
- What: `motion.reduced-motion-complete`, form `instant` [none], adapted: Under prefers-reduced-motion, the blotter's rise/fall keyframe flash is replaced by a static up/down tint on the changed cell that clears on its next update, so the tick direction is still shown without the pulsing fade.
- Where: product
- Because: Counter's blotter flashes up to six cells every 400 ms all session long and reduced_motion is not handled, which is constant peripheral flicker for a trader who asked the OS for less motion.
- Evidence: s0.reduced_motion, s0.motion_count, p.platforms
- Cost: effort S; a11y: 2.3.3 supports; risk: Static tints on a 400 ms tick could look like many highlighted cells; keep the tint faint.
- Grade: V · tier foundation
- Verify: With reduced motion emulated, no animation runs on td.up/td.down (getAnimations() empty) and changed cells still show a buy/sell tint.

### 3. Tracking that follows size · adopt
- What: `type.tracking-by-size`, form `caps-open` [none]
- Where: [public/index.html:43](public/index.html#L43) (u1 #fills-title)
- Because: Counter's uppercase section labels (RECENT FILLS, LAST QUOTE, NET LIQUIDATION) sit at 0.04em, just under the 5-12% caps range, and read cramped next to the tables in the screenshots.
- Evidence: p.register, p.platforms
- Cost: effort S; a11y: none; risk: Wider caps labels in the Positions tiles; check they still fit at four columns.
- Grade: V · tier foundation
- Verify: h2 computed letter-spacing is 0.06em to 0.08em on Blotter, Ticket and Positions; tile labels stay on one line at 1440 px.

### 4. Pending state on click · adopt
- What: `feedback.instant-pending`, form `label-swap` [none]
- Where: [public/ticket.html:21](public/ticket.html#L21) (u2 #ticket)
- Because: Counter's order ticket posts to /api/orders with Send order still live and unchanged, so a double Ctrl+Enter can send two orders; the button should read 'Sending…', lock its width and ignore activation until the ack or reject lands in the status line.
- Evidence: s57.pending_state, s57.optimistic, p.frequency
- Cost: effort S; a11y: 4.1.3: outcome stays in the existing role=status line; aria-disabled keeps focus on the button; risk: A hung request leaves the ticket locked; release on error and after a timeout.
- Grade: C · tier feel
- Verify: With /api/orders throttled to 2 s, two quick Ctrl+Enter presses send exactly one POST; the button reads Sending… at the same width and returns to Send order when the status line shows accepted or rejected.

### 5. Skeletons that match the content, handed off in place · adopt
- What: `load.skeleton-layout-true`, form `static-matched` [none]
- Where: [public/blotter.js:110](public/blotter.js#L110) (u1 body)
- Because: Counter's blotter sits as an empty table under its header for about 1.5 s on load while /api/quotes, positions, fills and account resolve; placeholder rows at the 24 px --row height keep the layout still and say quotes are coming.
- Evidence: s28.skeleton, s28.load_ms, p.frequency
- Cost: effort S; a11y: mark the tbody aria-busy while placeholders show; risk: Placeholders that never clear on failure; replace them with the error message.
- Grade: V · tier feel
- Verify: With /api/quotes delayed 2 s, the blotter shows muted placeholder rows at --row height, no animation, and swaps to quotes without the panel changing height.

### 6. Press scale · adapt
- What: `feedback.press-scale`, form `tint-only` [none], adapted: Only the shared .btn rule gains an :active fill one step darker than its hover (#1a4c75 for .go); no transform anywhere, since Send order is also fired by Ctrl+Enter.
- Where: [public/ticket.html:59](public/ticket.html#L59) (u2 #send)
- Because: Counter's buttons (Send order, Refresh, Cancel) have a hover tint but nothing on press, so a mouse click on Send order gives no sign it landed before the status line changes.
- Evidence: s30.press_feedback, s30.transition, p.frequency
- Cost: effort S; a11y: none; risk: none
- Grade: C · tier feel
- Verify: Holding the mouse down on Send order, Refresh and a Cancel button shows a darker fill; computed transform stays none.

### 7. Frozen header row and identifier column · adopt
- What: `table.frozen-header-id`, form `sticky-header` [none]
- Where: [public/blotter.js:3](public/blotter.js#L3) (u1 #blotter)
- Because: Counter's blotter scrolls 40 quotes inside #blotter-scroll and its Bid/Ask/Last header scrolls away with them, leaving nine bare numeric columns; th already has the panel background, so sticky top: 0 is enough.
- Evidence: s24.frozen_header, s24.rows, p.platforms
- Cost: effort S; a11y: none; risk: The th bottom border disappears under border-collapse when sticky; use an inset box-shadow.
- Grade: V · tier flow
- Verify: Scroll the blotter to XLRT: the Symbol…Volume header stays at the top of the scroller with its bottom rule visible.

### 8. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: [public/blotter.js:5](public/blotter.js#L5) (u1 #feed-status), u2 body
- Because: Counter's blotter replaces a failed load with 'Something went wrong.' and no retry, though any of four requests could have failed; it should say which feed failed and offer Retry while the rest keeps working.
- Evidence: s27.error_generic, s27.error_retry
- Cost: effort S; a11y: keep role=alert on #feed-status; Retry is a real button; risk: none
- Grade: V · tier flow
- Verify: Make /api/fills return 500: the blotter still shows quotes, the fills panel says fills could not load with a Retry that reloads only fills.
- Also on s56 (p13): Counter's ticket swallows failures of /api/quotes and /api/account (catch(() => {})), so the symbol list and validation silently stop working; the quote panel should say it could not load and offer Retry. Verify: Make /api/quotes fail on ticket.html: the Last quote panel shows a load failure with Retry; Retry fills the datalist and quote.

### 9. The URL holds the view state · adopt
- What: `nav.url-as-state`, form `replace-debounced` [none]
- Where: [public/blotter.js:3](public/blotter.js#L3) (u1 #blotter)
- Because: Counter's blotter tab and filter are lost whenever a trader opens the ticket with Enter and comes back; tab changes should push ?view= and the filter should replace ?q= after a pause, so Back and bookmarks return to the same rows.
- Evidence: s24.state_in_url, s15.state_in_url, p.frequency
- Cost: effort S; a11y: none; risk: none
- Grade: V · tier flow
- Verify: Choose Watched, type 'al', press Enter on a row, then Back: Watched filtered by 'al' with one history entry for the filter.

### 10. Shortcut hints where the action lives · adopt
- What: `kbd.shortcut-hints`, form `help-sheet` [none]
- Where: product
- Because: Counter registers 48 shortcuts (j/k, b/s, w, /, 1-3, Ctrl+Enter, Alt+B/S, Shift+X, R) and shows none of them; '?' should open a dialog listing them by page, generated from the aria-keyshortcuts already on each control.
- Evidence: s0.shortcuts, s0.shortcut_help, p.input
- Cost: effort S; a11y: dialog with focus return; '?' ignored while typing; risk: none
- Grade: V · tier flow
- Verify: Press ? on Blotter, Ticket and Positions: a dialog lists that page's keys plus Alt+1..3, matching aria-keyshortcuts; Esc returns focus.

### 11. Single-key shortcuts can be turned off · adapt
- What: `kbd.single-key-off-switch`, form `settings-toggle` [none], adapted: Counter has no settings page, so the switch lives in the shortcut help sheet ('Single-key shortcuts: on/off') and is stored in localStorage; modifier keys (Ctrl+Enter, Alt+digits, Shift+X) stay on.
- Where: product
- Because: Counter's blotter and positions act on bare letters page-wide (b and s open the ticket, w toggles a watch, r reloads), which speech-input users can trigger by accident; WCAG 2.1.4 asks for a way to turn them off.
- Evidence: s0.shortcuts, p.input, p.audience
- Cost: effort S; a11y: 2.1.4 Character Key Shortcuts; risk: none
- Grade: V · tier flow · depends on kbd.shortcut-hints
- Verify: Turn single keys off in the help sheet, reload, press j and w on the blotter: nothing happens; Ctrl+Enter on the ticket still sends.

### 12. Validate on leave, clear on fix · adapt
- What: `form.validation-timing`, form `blur-then-live` [none], adapted: Keep validation on submit (Ctrl+Enter is the path), but once a field has shown an error, re-check it on every input so the message clears the moment it is fixed; no blur validation on a fresh ticket.
- Where: [public/ticket.html:21](public/ticket.html#L21) (u2 #ticket)
- Because: Counter's ticket validates only on submit and leaves 'Whole number above zero' under Quantity after the trader has corrected it, until the next Ctrl+Enter.
- Evidence: s39.validates_on, p.input, p.frequency
- Cost: effort S; a11y: 3.3.1: messages stay tied by aria-describedby; aria-invalid cleared with the message; risk: none
- Grade: R · tier flow
- Verify: Submit with quantity 0, then type 5: the Quantity error and aria-invalid clear on that keystroke without submitting.

### 13. Accept any reasonable format · adopt
- What: `form.forgiving-formats`, form `normalise-on-blur` [none]
- Where: [public/ticket.html:46](public/ticket.html#L46) (u2 #limit)
- Because: Counter's ticket price is parsed with Number() as typed, so a pasted '1,204.50' is refused as 'Enter a price above zero' while the quantity field next to it accepts '1,000'; strip grouping commas and spaces and show the normalised price on blur.
- Evidence: s36.autocomplete_missing, p.audience, p.input
- Cost: effort S; a11y: none; risk: A decimal comma ('12,5') must not become 125; refuse ambiguous single commas rather than guess.
- Grade: V · tier flow
- Verify: Type '1,204.50' in Price and Tab: the field shows 1204.50 and the order validates; '12,5' still shows an error.

### 14. Zero-result recovery · adopt
- What: `search.zero-results`, form `relax-filters` [none]
- Where: [public/blotter.js:4](public/blotter.js#L4) (u1 #filter)
- Because: Counter's blotter shows an empty table with '0 of 40' when a filter or the Watched/Movers tab excludes everything; one row naming what excluded results ('No watched quotes match "xq"') with Clear filter and Show all would get the trader back in one key.
- Evidence: p.purpose, s24.state_in_url
- Cost: effort S; a11y: announce the empty row through the count; buttons reachable by Tab; risk: none
- Grade: R · tier flow
- Verify: Type 'zzz' in Watched: the blotter shows one row naming the filter and tab with Clear filter and Show all, each restoring rows.

### 15. A notification panel that keeps what toasts said · adapt
- What: `notif.panel`, form `activity-feed` [none], adapted: No global bell: under the ticket's status line, keep the last five order results of this session (time, Order id, accepted or rejected with the reason), newest first, in sessionStorage.
- Where: product
- Because: Counter's ticket overwrites 'Order 1042 accepted…' or 'Order rejected: …' with the next order's result, so a trader sending several orders in a row cannot see which ones the exchange refused.
- Evidence: p.frequency, p.traits, s0.toast_count
- Cost: effort S; a11y: list under the existing role=status line; only the newest entry is announced; risk: Session-only list could be mistaken for the order book; label it 'This session' and link to Positions for working orders.
- Grade: V · tier flow
- Verify: Send three orders, one invalid at the server: the ticket lists all three results newest first with ids and the reject reason; reload keeps them, a new tab does not.

### 16. Defaults chosen for the user · adapt
- What: `form.smart-defaults`, form `last-used` [none], adapted: Remember only Type, Time in force and Post only between tickets (localStorage); quantity keeps its typical 100 and price keeps the last trade, because a remembered large quantity is a fat-finger risk.
- Where: [public/ticket.html:21](public/ticket.html#L21) (u2 #ticket)
- Because: Counter's ticket resets to Limit/DAY/post-only off on every open, so a trader who works GTC orders re-picks TIF for every symbol they open from the blotter with Enter.
- Evidence: p.frequency, p.purpose
- Cost: effort S; a11y: none; risk: A remembered Market type could surprise; keep the selected Type visible next to Price.
- Grade: V · tier flow
- Verify: Send a GTC Stop order, open ticket.html?sym=BRKS: Type is Stop and TIF is GTC; Quantity is 100.

## Off catalogue

None.

## Already there

- `type.tabular-nums` on s21 (s21.tabular, s21.live)
- `type.stable-weight` on s15 (s15.selection_indicator, s15.count_in_container)
- `feedback.instant-pending` on s29 (s29.pending_state, s29.optimistic)
- `overlay.search-expand` on s14 (s14.shortcut)
- `gesture.hold-to-confirm` on s59 (s59.confirm)
- `form.submit-stays-enabled` on s39, s100, s128, s156, s184, s212 (s39.disabled_until_valid, s100.disabled_until_valid, s128.disabled_until_valid, s156.disabled_until_valid, s184.disabled_until_valid, s212.disabled_until_valid)
- `form.autocomplete-tokens` on s31, s32, s33, s34, s35, s36, s37, s38, s92, s93, s94, s95, s96, s97, s98, s99, s120, s121, s122, s123, s124, s125, s126, s127, s148, s149, s150, s151, s152, s153, s154, s155, s176, s177, s178, s179, s180, s181, s182, s183, s204, s205, s206, s207, s208, s209, s210, s211 (s31.autocomplete_missing, s32.autocomplete_missing, s33.autocomplete_missing, s34.autocomplete_missing, s35.autocomplete_missing, s36.autocomplete_missing, s37.autocomplete_missing, s38.autocomplete_missing, s92.autocomplete_missing, s93.autocomplete_missing, s94.autocomplete_missing, s95.autocomplete_missing, s96.autocomplete_missing, s97.autocomplete_missing, s98.autocomplete_missing, s99.autocomplete_missing, s120.autocomplete_missing, s121.autocomplete_missing, s122.autocomplete_missing, s123.autocomplete_missing, s124.autocomplete_missing, s125.autocomplete_missing, s126.autocomplete_missing, s127.autocomplete_missing, s148.autocomplete_missing, s149.autocomplete_missing, s150.autocomplete_missing, s151.autocomplete_missing, s152.autocomplete_missing, s153.autocomplete_missing, s154.autocomplete_missing, s155.autocomplete_missing, s176.autocomplete_missing, s177.autocomplete_missing, s178.autocomplete_missing, s179.autocomplete_missing, s180.autocomplete_missing, s181.autocomplete_missing, s182.autocomplete_missing, s183.autocomplete_missing, s204.autocomplete_missing, s205.autocomplete_missing, s206.autocomplete_missing, s207.autocomplete_missing, s208.autocomplete_missing, s209.autocomplete_missing, s210.autocomplete_missing, s211.autocomplete_missing)
- `nav.real-links` on s16, s40, s73, s101, s129, s157, s185, s213 (s16.is_anchor, s40.is_anchor, s73.is_anchor, s101.is_anchor, s129.is_anchor, s157.is_anchor, s185.is_anchor, s213.is_anchor)
- `overlay.message-routing` on s27, s54, s56, s89, s115, s117, s143, s145, s171, s173, s199, s201, s227, s229 (s27.toast_errors, s54.toast_errors, s56.toast_errors, s89.toast_errors, s115.toast_errors, s117.toast_errors, s143.toast_errors, s145.toast_errors, s171.toast_errors, s173.toast_errors, s199.toast_errors, s201.toast_errors, s227.toast_errors, s229.toast_errors)
- `undo.tiered-guard` on s59 (s59.confirm)
- `form.focus-first-error` on s39 (s39.validates_on)
- `form.forgiving-formats` on s34 (s34.autocomplete_missing)
- `load.optimistic` on s29 (s29.optimistic, s29.pending_state)
- `load.stale-while-revalidate` on s90 (s90.load_ms, s90.skeleton)

## Considered and rejected

**register**
- `type.hierarchy-roles` on s18: Counter is a dense trading tool that already splits roles by weight at two sizes (15 px bold titles, 13 px caps section labels); a bigger scale would cost blotter rows.
- `motion.top-layer-enter-exit` on s88: Counter's Cancel-all confirm is a utilitarian, safety-critical dialog; appearing at once is the right behaviour and nothing about its meaning needs motion.
- `motion.stage-focus-dim` on s88: Counter's cancel dialog already dims the page with a static 50% backdrop (the scrim-static form); a fade adds motion to a confirmation that should be instant.
- `surface.press-elevation` on s30: Counter is flat, borders-only UI with no shadows; elevation on press would be the only depth in the product.
- `nav.cross-document-transitions` on s0: Counter's pages are switched with Alt+1..3 many times a session; a crossfade on every switch delays the next read of prices in a utilitarian tool.
- `layout.actions-on-tab` on s0: Counter's panel actions (Refresh, Cancel all) sit in plain toolbars that match its dense, utilitarian layout.
- `table.density-toggle` on s24: Counter is already at compact 24 px rows for every table and its users want the densest view; a comfortable option is a second layout to maintain for no one.

**cost-exceeds-gain**
- `type.line-height-by-size` on s18: Counter sets everything at 13-15 px on one 1.4 leading with 24 px table rows and no multi-line headings or prose, so stepped leading changes nothing a trader sees.
- `type.three-text-levels` on s18: Counter's screens use two text levels (--text for figures, --muted for labels and headers) and the screenshots show no third role competing; a third level would add a token with no content to carry.
- `type.proximity-grouping` on s81: Each Positions tile already isolates its label, figure and caption inside its own bordered card, so spacing ratios inside the tile add nothing.
- `type.text-box-trim` on s18: Counter's labels sit in fixed 24 px rows and plain toolbars where half-leading trim would shift nothing visible.
- `layout.container-queries` on s0: Counter is a desktop trading tool where each component appears in one fixed place (four tiles, 360 px ticket column); there is no component reused at different widths.
- `layout.input-capability-queries` on s0: Counter is used with mouse and keyboard on desktop and has four plain hover tints with no hover-revealed actions, so gating them changes nothing for its traders.
- `surface.alpha-borders` on s23: Counter has one panel colour on one background and its borders also outline inputs and selects, which need a measured solid --line border.
- `surface.hue-consistent-neutrals` on s0: Counter's neutrals are already mixed toward its blue-black surface (--line #26313b, --muted #8494a3, hover #1c252e); there is no other tinted section to follow.
- `surface.theme-color-chrome` on s0: Counter is used in desktop browsers where theme-color does not tint the chrome; the dark-scheme fix that matters is color-scheme, not theme-color.
- `motion.tokens` on s0: Counter has exactly one animation (the 600 ms price-tick flash); naming a token system for one keyframe adds structure with nothing to share it.
- `overlay.invoker-commands` on s88: Counter's Cancel-all dialog must have its title rewritten with the live order count before it opens, so the click handler stays either way.
- `nav.prerender-on-intent` on s0: Counter's pages are three small static HTML files; the wait on the ticket is its quote and symbol fetch, and prerendering ticket.html would also run its focus and API calls for orders never opened.
- `feedback.anti-flicker-guard` on s28: Counter shows no loading indicator to guard, and its first loads measure about 1500 ms, well past any show-delay, so a guard would change nothing.
- `feedback.confirm-on-control` on s30: Counter's ticket already writes 'Order N accepted: Buy 100 ALDN @ 12.00 LMT DAY' to its role=status line, which carries the order id; a 2 s 'Sent' label would sit on the button a trader presses again for the next order.
- `overlay.dialog-light-dismiss` on s88: Counter's Cancel-all dialog is a destructive confirm whose safe answer, Keep orders, already has autofocus and Esc; a stray backdrop click should not be a third way to answer it.
- `list.partial-update` on s24: Counter filters its 40 quotes in memory on each keystroke with no request, so there is never a pending state to show.
- `table.columns-persisted` on s24: Counter's blotter has nine fixed columns that all fit at 1440 px with room to spare; a columns menu adds UI no screenshot shows a need for.
- `table.virtualise-findable` on s24: Counter's blotter holds 40 rows; nothing about rendering them is slow.
- `table.mobile-labels` on s24: Counter is a desktop trading screen; the mobile screenshot still fits the blotter's columns and no narrow-screen use is in scope.
- `search.recents` on s14: Counter's filter queries are two- to four-letter symbols typed faster than a recents list could be read; the URL state in table.saved-views keeps the last one.
- `search.scope` on s14: Counter's filter placeholder already names its scope ('Filter symbol or name') and it filters only the blotter.
- `form.draft-recovery-guard` on s39: Counter's ticket is seven short fields refilled from the URL and the quote; a stale restored order draft is a risk on a trading screen, not a help.
- `form.paste-friendly` on s31: Counter's ticket blocks no paste and has no credential or code fields; symbols are upper-cased and quantity separators already stripped.
- `kbd.command-palette` on s0: Counter has three pages, each one Alt+digit away, and every action already has a direct key; a palette adds a step for no command it lacks.
- `load.wait-ladder` on s28: Counter's 1.5 s first load is covered by the static blotter placeholder rows already adopted; a second indicator scheme adds nothing.
- `nav.remember-last-choice` on s0: Once Counter's blotter view lives in the URL, a trader who lives in Watched can open that URL; a second, hidden memory would make the Blotter link land on different rows from day to day.

**no-surface**
- `type.balance-pretty` on s18: Counter's headings are one or two words (Blotter, New order, Positions) and it has no prose paragraphs, so nothing ever wraps.
- `overlay.find-in-page-collapsed` on s0: Counter has no collapsed or tabbed-away content; blotter tabs filter one table rather than hide panels.
- `start.sample-data` on s0: Counter opens on a live account with quotes, positions and orders; there is no empty first-run state to fill.

**evidence-thin**
- `i18n.locale-format` on s21: Counter formats every price and quantity consistently in en-GB with fixed decimals for one desk; nothing shows readers in other locales, and switching formats on a trading screen invites misreads.
- `nav.back-restores` on s0: Counter has no unload listeners or no-store headers in its source, so nothing seen blocks bfcache; with view state in the URL, Back restores the blotter either way.

**conflict**
- `scroll.contain-inner` on s26: Counter's blotter scroller sits directly above Recent fills on a short page; letting the wheel chain past the last quote is how a trader reaches the fills, so containing it would block that.
- `table.paging-model` on s24: Counter's blotter must show every quote live in one scroll; paging a watch list hides prices that are moving.
- `search.typo-tolerance` on s14: Counter's filter matches exact ticker substrings; fuzzy matching would show near-miss symbols on a screen where the wrong ticker means the wrong order.
- `undo.instead-of-confirm` on s59: Counter's cancels go to the exchange at once and cannot be reversed (the dialog says so), so an Undo would promise what the venue cannot do.
- `undo.soft-delete` on s60: Counter's cancelled orders are gone at the exchange; a trash view cannot restore them.
- `status.offline-queue` on s0: Counter sends orders to an exchange; queueing an order offline and sending it later at a different price is exactly what a trader must not get.
- `form.one-thing-per-page` on s39: Counter's order ticket must be filled and sent in seconds with Ctrl+Enter; splitting it across pages defeats its purpose.
- `kbd.layout-aware` on s0: Counter's blotter letters already match event.key, and its Alt+B/Alt+S and Alt+digit bindings must use event.code because Option changes event.key on macOS.
- `load.optimistic` on s57: Counter must never show an order as placed before the exchange accepts it; the ticket waits for the server's order id by design.

**frequency**
- `feedback.press-scale` on s1: Counter's watch stars sit in 40 constantly repainting blotter rows and are toggled mostly with W, so press motion there is noise.
- `feedback.selection-glide` on s15: Counter's blotter tabs are switched with the 1/2/3 keys, and keyboard-reached surfaces take no motion; the indicator should keep jumping.
- `feedback.number-roll` on s21: Counter's header Day P&L changes on every 400 ms tick on every page; rolling digits or delta badges there would never stop moving.
- `gesture.hold-to-confirm` on s60: Counter's per-order Cancel must be one click so a trader can pull a working order before it fills; holding would cost the time it exists to save.

**native-does-it**
- `search.autocomplete` on s14: Counter's blotter filter already narrows the live table on every keystroke, so the table itself is the instant result list.
- `nav.recents-pins` on s0: Counter's Watched tab already pins the symbols a trader follows.
- `overlay.back-closes` on s88: Counter's Cancel-all confirm is a modal <dialog> opened with showModal, which Esc and Android back already close as Keep orders; no deep link to it is wanted.

**withdrawn**
- `load.interaction-budget` on s0: Names Send order and Ctrl+Enter.
- `surface.scrollability-hints` on s26: Names the blotter scroller and the 40 of 40 count.
- `table.saved-views` on s24: Names the blotter tabs and Enter/b/s navigation.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.dark-rim-light`, `surface.banding-avoidance`, `layout.logical-properties`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `start.permission-priming`, `form.save-status`, `table.differences-only`, `load.long-job-survives`, `overlay.side-panel-over-modal`, `overlay.selection-toolbar`, `notif.granular`, `trust.all-in-price`, `motion.masked-reveal`

**deferred**
- `table.inline-edit` after an order-amend endpoint (server.mjs has only POST, DELETE and cancel-all for orders): Amending price or quantity of a working order in Counter's open-orders table is a real trading task, but the server cannot modify an order today, so there is nothing to edit into.
- `start.contextual-tips` after kbd.shortcut-hints: Counter's 48 key shortcuts are only listed in aria-keyshortcuts with no visible help; showing them where each action lives is the shortcut-hints pattern, not a tip layer.
- `load.degraded-partial` after status.recoverable-error: Splitting Counter's blotter Promise.all so fills or account can fail alone is the same change as the request-failure row on #feed-status; build it there.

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

- `feedback.selection-glide` on s16: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s40: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s73: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s101: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s129: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s157: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s185: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s213: presence unknown (selection_indicator not measured)
- `type.balance-pretty` on s20: presence unknown (balanced not measured)
- `type.balance-pretty` on s44: presence unknown (balanced not measured)
- `type.balance-pretty` on s81: presence unknown (balanced not measured)
- `type.balance-pretty` on s105: presence unknown (balanced not measured)
- `type.balance-pretty` on s133: presence unknown (balanced not measured)
- `type.balance-pretty` on s161: presence unknown (balanced not measured)
- `type.balance-pretty` on s189: presence unknown (balanced not measured)
- `type.balance-pretty` on s217: presence unknown (balanced not measured)
- `i18n.locale-format`: Counter formats every price and quantity consistently in en-GB with fixed decimals for one desk; nothing shows readers in other locales, and switching formats on a trading screen invites misreads.
- `nav.back-restores`: Counter has no unload listeners or no-store headers in its source, so nothing seen blocks bfcache; with view state in the URL, Back restores the blotter either way.

## Coverage

- Screens: u1 http://127.0.0.1:5203/index.html (driven), u2 http://127.0.0.1:5203/ticket.html (driven), u3 http://127.0.0.1:5203/positions.html (driven), u4 http://127.0.0.1:5203/ticket.html?sym=ALDN (driven), u5 http://127.0.0.1:5203/ticket.html?sym=BRKS (driven), u6 http://127.0.0.1:5203/ticket.html?sym=CALV (driven), u7 http://127.0.0.1:5203/ticket.html?sym=DRMT (driven), u8 http://127.0.0.1:5203/ticket.html?sym=ELMR (driven)
- Packets answered: 9; skipped: signature: no candidates
- Changed by the reviewer: s24 frequency occasional → constant (The blotter quote table repaints every 400 ms (blotter.js tick) and is watched all session.); s21 frequency occasional → constant (Net liq in the Counter header is on every page and always visible.); s22 frequency occasional → constant (Day P&L in the Counter header updates on every blotter tick.); s30 frequency occasional → frequent (Send order is the main action; traders submit many orders per session.); s30 trigger keyboard → both (Send order is clicked or fired with Ctrl+Enter (ticket.js keydown).); s15 trigger keyboard → both (Blotter view tabs are clicked or switched with keys 1/2/3.); s14 trigger pointer → both (Filter is focused with '/' or by click.); s59 trigger keyboard → both (Cancel all is clicked or opened with Shift+X.)
- Assumptions: Nobody to ask: audience assumed to be active traders using it daily for whole sessions. Touch dropped from input: a dense desktop trading tool; mobile layout is incidental. Register stays utilitarian; no signature flourishes wanted. Quotes are simulated locally between snapshots (blotter.js tick), standing in for a real feed.
- Scouting: skipped (--offline). Refute pass: not run.
- Requests held and aborted while probing: 8

## Offer

- Build first: type.tabular-nums (s24). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
