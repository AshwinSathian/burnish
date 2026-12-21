# burnish report: Blotter · Counter

Reviewed 2026-12-21 · 8 screen(s) · 233 surfaces · burnish 1

## Where it stands

*3 surface(s) were stated by the reviewer, not detected.*

Counter is a dense, keyboard-first trading tool that already gets most of the basics right: a keyed blotter cursor, optimistic watch stars, a tiered cancel guard with a consequence dialog, and focus on the first ticket error. The upgrades that matter most sit on the order ticket: Send has no busy state, so a second Ctrl+Enter during the 350 ms POST sends a duplicate order; the button never states side and size; and nothing shows the order's value against buying power. Next come the blotter's start-up failure path (one generic message blanks all four panels), tabular figures for the ticking price columns, a pinned header, and keeping the blotter's view in the URL so the blotter-ticket-Back loop stops resetting it. A docked ticket beside the blotter is the largest item and is ordered last. Motion stays at one pattern, with a reduced-motion form, and no flourishes.

Already there: 4 foundation, 1 feel, 11 flow, 0 signature.

First three moves: **type.tabular-nums** (s24, s86); **surface.color-scheme** (s0); **motion.reduced-motion-complete** (s0).

## House rules

- **motion.** The price flash is Counter's only motion and stays the only one; under reduced motion it becomes a static tint, and no page, dialog, tab or button animates. *(from p4, r33, r45, r46, r47, r55)*
- **feedback and messages.** Every exchange write (send, cancel) shows its own busy state on the control that sent it and reports the outcome in the status line beside it, never optimistically. *(from p6, p14, r44)*
- **feedback and messages.** Errors say what failed and offer a retry in the panel that failed; 'Something went wrong' and wrong-cause messages are not allowed. *(from p18, p19, p25)*
- **forms.** The ticket validates on blur and clears errors as they are fixed, normalises only unambiguous number formats, refuses ambiguous ones with a named fix, and states why a field is disabled. *(from p16, p17, p7)*
- **forms.** Before Send, the ticket shows in words what will go to the exchange: side, size, symbol, price and order value against buying power. *(from p14, p23)*
- **lists and data.** Every numeric column uses tabular figures; long tables pin their header; sorting is by click and never reorders rows under a live tick. *(from p1, p2, p9, p15)*
- **navigation and state.** The blotter's tab, filter and sort live in the URL, and Back returns to the same row with prices refetched. *(from p20, p21, r60)*
- **loading.** Live figures shown from a fetch carry an 'As of' time and refresh in place; no skeletons or spinners for sub-second local loads. *(from p24, r43, r54)*
- **keyboard.** Every shortcut is listed in a ? sheet generated from aria-keyshortcuts; single-key shortcuts can be turned off; digit and letter shortcuts work on AZERTY and German layouts. *(from p11, p12, p13, p8)*
- **emphasis.** No signature flourishes: Counter's emphasis budget is zero and colour is reserved for buy, sell, gain and loss. *(from r41, r51, r58)*

## Roadmap

### 1. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `table-figures` [none]
- Where: [public/blotter.js:3](public/blotter.js#L3) (u1 #blotter), [public/positions.html:33](public/positions.html#L33) (u3 #positions)
- Because: On Counter's blotter, bid/ask/last/chg cells are rewritten for six symbols every 400 ms and stack in right-aligned columns, but only .figure outputs get tabular-nums, so digits shift width as prices tick.
- Evidence: s24.tabular, s24.rows, p.purpose
- Cost: effort S; a11y: none; risk: system font fallback without tnum does nothing; check Segoe UI and Roboto render tnum
- Grade: C · tier foundation · refute: stands
- Verify: Add font-variant-numeric: tabular-nums to td.num in app.css; watch the blotter for 10 s and confirm the decimal points in Bid/Ask/Last stay in one vertical line while values change.
- Also on s86 (p2): Counter's positions table stacks quantities, avg cost, market value and signed unrealised P&L in right-aligned columns that are compared by eye; proportional figures misalign the digits row to row. Verify: Open positions.html and check that the decimal points of Avg cost, Mark, Market value and Unrealised line up across all 12 rows.

### 2. Declared colour scheme · adopt
- What: `surface.color-scheme`, form `single-scheme` [none]
- Where: [public/app.css:1](public/app.css#L1) (product)
- Because: Counter is dark-only but never declares it, so the ticket's Type and Time in force select popups, the symbol datalist and the blotter's inner scrollbar render in light system chrome against the --panel surfaces.
- Evidence: s0.color_scheme, s0.dark_theme
- Cost: effort S; a11y: 1.4.3 unchanged; native controls gain dark styling; risk: none
- Grade: V · tier foundation · refute: stands
- Verify: Add color-scheme: dark to :root and <meta name=color-scheme content=dark> in the three pages; open the Type select and the blotter scrollbar and confirm both are dark.

### 3. Reduced motion that keeps the feedback · adapt
- What: `motion.reduced-motion-complete`, form `instant` [none], adapted: Under prefers-reduced-motion: reduce, td.up/td.down drop the 600 ms fading keyframes and instead hold a static up/down tint until the cell's next update, so the direction of each tick stays visible without the flicker of six fades every 400 ms.
- Where: [public/app.css:62](public/app.css#L62) (product)
- Because: Counter's blotter flashes six bid/ask/last cell groups every 400 ms with no prefers-reduced-motion rule; the flash carries tick direction, so it must be replaced, not removed.
- Evidence: s0.reduced_motion, s0.motion_count
- Cost: effort S; a11y: 2.3.3 met; 1.4.1 direction still shown by colour only, as today; risk: static tints could read as selection; keep them lighter than tr.cursor
- Grade: V · tier foundation · refute: stands
- Verify: Emulate prefers-reduced-motion: reduce in DevTools, watch the blotter: no fade animation runs, and ticked cells show a steady green or red tint that changes on their next tick.

### 4. Pending state on click · adopt
- What: `feedback.instant-pending`, form `busy-in-place` [none]
- Where: [public/ticket.html:21](public/ticket.html#L21) (u2 #ticket)
- Because: Counter's ticket POSTs the order and the server holds it 350 ms, yet the Send button stays live with no state change, so a second Ctrl+Enter or click during that window sends a duplicate order.
- Evidence: s57.pending_state, s57.optimistic, p.frequency
- Cost: effort S; a11y: 4.1.2 aria-busy on the button; 4.1.3 #ticket-status announces the result as today; risk: the busy flag must clear on both success and rejection or the ticket locks
- Grade: C · tier feel · refute: stands
- Verify: With DevTools throttling on, press Ctrl+Enter twice quickly on ticket.html; confirm one POST /api/orders in the network panel and that Send shows busy until the reply.

### 5. Disabled control says why · adopt
- What: `feedback.disabled-says-why`, form `inline-reason` [none]
- Where: [public/ticket.js:63](public/ticket.js#L63)
- Because: On Counter's ticket, choosing Market silently greys out Price and choosing Market or Stop greys out Post only; a trader sees a dead field with no word on why, and the Stop case reads like a bug.
- Evidence: p.traits, p.input
- Cost: effort S; a11y: 1.3.1 reason linked to the field with aria-describedby; risk: an extra line of text in a 360 px ticket; keep it to the existing .err slot style in --muted
- Grade: C · tier feel · refute: stands
- Verify: Switch Type to Market on ticket.html: the Price row says 'Market orders take no price' and Post only says 'Limit orders only'; switch back to Limit and both notes disappear.

### 6. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: [public/blotter.js:5](public/blotter.js#L5) (u1 #feed-status), u2 body
- Because: When any of Counter's four start-up requests fails, the blotter shows 'Something went wrong.' over an empty table with no retry, so a trader cannot tell whether quotes or only fills failed and must reload.
- Evidence: s27.error_generic, s27.error_retry
- Cost: effort S; a11y: the #feed-status role=alert stays; the Retry button is focusable; risk: a retry must not start a second tick interval
- Grade: V · tier flow · refute: stands
- Verify: Block /api/quotes in DevTools and load index.html: the message names the quote feed and offers Retry; unblock and press Retry: rows appear and only one tick timer runs.
- Also on s56 (p19): Counter's ticket reports every quote failure as 'No quote for this symbol', even a network error on a listed symbol, and leaves Price empty; a trader is told the symbol is wrong when the feed is. Verify: Block /api/quotes/ALDN and load ticket.html: the panel says the quote could not be loaded and offers Retry; a 404 symbol still reads 'not a listed symbol'.

### 7. Frozen header row and identifier column · adopt
- What: `table.frozen-header-id`, form `sticky-header` [none]
- Where: [public/blotter.js:3](public/blotter.js#L3) (u1 #blotter)
- Because: Counter's blotter scrolls 40 quotes inside its own .scroll box, and once a trader scrolls past ten rows the Bid/Ask/Last/Chg % headers are gone, leaving four columns of similar prices with no labels.
- Evidence: s24.frozen_header, s24.rows, p.platforms
- Cost: effort S; a11y: none; header stays a real th row; risk: th background must be opaque (--panel already is) so rows do not show through
- Grade: V · tier flow · refute: stands
- Verify: Scroll the blotter to XLRT and confirm the Symbol..Volume header row stays pinned at the top of the scroll box with no rows showing through.

### 8. The URL holds the view state · adopt
- What: `nav.url-as-state`, form `replace-debounced` [none]
- Where: [public/blotter.js:3](public/blotter.js#L3) (u1 #blotter)
- Because: Counter's blotter keeps its tab and filter only in memory, so every Enter/B/S to the ticket and Back resets it to All with an empty filter, and a trader who filtered to Watched must redo it after each order.
- Evidence: s24.state_in_url, p.frequency
- Cost: effort S; a11y: none; risk: the filter text replaces the entry, not pushes, so Back still leaves the page
- Grade: V · tier flow · refute: stands
- Verify: Choose Watched, type 'ra', press Enter on a row, then Back: the blotter shows Watched filtered by 'ra'. Reloading index.html?view=watched&q=ra gives the same view.

### 9. Arrow-key cursor through lists · adapt
- What: `list.keyboard-navigation`, form `roving-cursor` [none], adapted: Keep Counter's existing j/k/arrow cursor and its page-level keys, and close the two gaps: a pointer click on a row moves the cursor there (so W, B, S and Enter act on the row just clicked), and the cursor row carries tabindex=0 so Tab reaches the list.
- Where: [public/blotter.js:44](public/blotter.js#L44)
- Because: Counter's blotter cursor moves only by keys; clicking a row leaves the cursor elsewhere, so a trader who clicks BRKS and presses B opens a buy ticket for a different symbol.
- Evidence: s0.shortcuts, p.input, p.frequency
- Cost: effort S; a11y: 2.4.3 focus order: one row in the tab sequence; 2.1.1 unchanged; risk: clicks on the symbol link and the star must still do their own thing
- Grade: V · tier flow · refute: stands
- Verify: On index.html click the HSKL row's Name cell, press B: the ticket opens with sym=HSKL&side=buy. Tab from the filter reaches the cursor row.

### 10. Validate on leave, clear on fix · adopt
- What: `form.validation-timing`, form `blur-then-live` [none]
- Where: [public/ticket.html:21](public/ticket.html#L21) (u2 #ticket)
- Because: Counter's ticket checks Symbol, Quantity and Price only on submit, and an error such as 'Whole number above zero' stays under Quantity after the trader fixes it until the next send; on a ticket filled many times a session, the stale error reads as still wrong.
- Evidence: s39.validates_on, p.frequency
- Cost: effort S; a11y: 3.3.1 messages stay text linked by aria-describedby as today; no focus moves on blur; risk: the datalist pick on Symbol fires change, not blur; validate on change too
- Grade: R · tier flow · refute: stands
- Verify: Type 'abc' in Quantity and Tab out: the error appears; type 100: the error clears as you type. An untouched empty Price shows nothing until submit.

### 11. Accept any reasonable format · adapt
- What: `form.forgiving-formats`, form `normalise-on-blur` [none], adapted: Price accepts grouping commas and spaces only where they cannot be a decimal mark (a comma followed by exactly three digits, as in 1,234.50) and normalises on blur; any other comma ('12,50') gets the inline error 'Use a point for decimals' instead of being reinterpreted, because on an order price a misread separator is a hundredfold mistake.
- Where: [public/ticket.html:46](public/ticket.html#L46) (u2 #limit)
- Because: Counter's Quantity strips commas but Price does not, so '1,234.50' is refused as 'Enter a price above zero'; its traders on XPAR and XAMS instruments may also type a decimal comma, which must be caught, not silently turned into 1250.
- Evidence: p.audience, p.input
- Cost: effort S; a11y: 3.3.1 and 3.3.3: the error names the fix; risk: the server receives Number(limit); normalise before check() and before POST
- Grade: V · tier flow · depends on form.validation-timing · refute: stands
- Verify: Type '1,234.50' in Price and Tab: it becomes 1234.50. Type '12,50': the error 'Use a point for decimals' shows and Send is refused.

### 12. Degrade by region, not by page · adopt
- What: `load.degraded-partial`, form `region-error` [none]
- Where: [public/blotter.js:110](public/blotter.js#L110) (product)
- Because: Counter's blotter loads quotes, positions, fills and account in one Promise.all, so a failure of the fills request alone blanks the live quote table, the screen traders watch all session.
- Evidence: p.purpose
- Cost: effort S; a11y: each region's error in its own panel, role=alert only for the quote feed; risk: Day P&L drift uses positions; if positions fail, the header P&L must say it is not updating rather than drift from zero
- Grade: V · tier flow · depends on status.recoverable-error · refute: stands
- Verify: Block /api/fills in DevTools and load index.html: the quote table renders and ticks; the Recent fills panel shows its own error with Retry.

### 13. Show cached data, refresh in the background, say so · adapt
- What: `load.stale-while-revalidate`, form `quiet-refresh` [none], adapted: Applied to the ticket's Last quote panel: while the ticket is open, refetch /api/quotes/<sym> every few seconds and update Bid/Ask/Last and the existing 'As of' time in place; never overwrite a Price the trader has typed.
- Where: [public/app.js:29](public/app.js#L29) (u2 body)
- Because: Counter's ticket fetches the quote once on load and when the symbol changes, then shows it with an 'As of' time that freezes, while the blotter it came from ticks every 400 ms; a trader pricing a limit order against a minutes-old quote is not told it is old except by reading the clock.
- Evidence: p.frequency, s55.load_ms
- Cost: effort S; a11y: no live region on the quote values (they would chatter); the As of time is plain text; risk: stop polling when the tab is hidden
- Grade: V · tier flow · refute: stands
- Verify: Open ticket.html?sym=ALDN and wait 10 s: the As of time advances and Bid/Ask/Last update; type 12.34 in Price: it is not overwritten by the next refresh.

### 14. Zero-result recovery · adopt
- What: `search.zero-results`, form `relax-filters` [none]
- Where: [public/blotter.js:4](public/blotter.js#L4) (u1 #filter)
- Because: In Counter, a filter like 'ALDN' on the Movers tab returns an empty table body with only '0 of 40' in the corner, and nothing says that the tab, not the symbol, excluded it.
- Evidence: p.purpose
- Cost: effort S; a11y: 4.1.3 announce the empty result via the count as a status; risk: the message row must not take the keyboard cursor
- Grade: R · tier flow · refute: stands
- Verify: Select Movers, type ALDN: the table body shows 'No ALDN in Movers' with 'Show in All' and 'Clear filter' actions; each restores rows.

### 15. Shortcut hints where the action lives · adopt
- What: `kbd.shortcut-hints`, form `help-sheet` [none]
- Where: [public/app.js:7](public/app.js#L7) (product)
- Because: Counter registers 48 shortcuts across its three pages but they live only in aria-keyshortcuts attributes; a sighted trader has no way to learn that B opens a buy ticket or Shift+X cancels all.
- Evidence: s0.shortcuts, s0.shortcut_help, p.input
- Cost: effort S; a11y: dialog with focus return; ? ignored while typing via the existing typing() helper; risk: hints must use Ctrl on Windows and ⌘ on macOS for Ctrl+Enter, which the code accepts as either
- Grade: V · tier flow · refute: stands
- Verify: Press ? on each page: a dialog lists that page's shortcuts read from its aria-keyshortcuts attributes; Escape closes it and focus returns. Typing ? in the filter does not open it.

### 16. Single-key shortcuts can be turned off · adopt
- What: `kbd.single-key-off-switch`, form `settings-toggle` [none]
- Where: [public/blotter.js:76](public/blotter.js#L76) (product)
- Because: Counter's blotter fires j, k, w, b, s, 1, 2, 3 and positions fires r from anywhere on the page outside a field; a speech-input user saying a word can star a symbol or open a sell ticket, and there is no way to turn them off.
- Evidence: s0.shortcuts, p.input
- Cost: effort S; a11y: meets 2.1.4; risk: a stored off flag must be read by both blotter.js and positions.js
- Grade: V · tier flow · depends on kbd.shortcut-hints · refute: stands
- Verify: Turn 'Single-key shortcuts' off in the shortcut sheet, reload index.html, press w and b: nothing happens; Ctrl+Enter and Alt+1..3 still work.

### 17. Layout-aware shortcuts · adapt
- What: `kbd.layout-aware`, form `letters-over-symbols` [none], adapted: Counter's Alt+1..3 and Alt+B/S already match event.code, which is right; the gaps are the blotter's 1/2/3 tab keys and '/' filter key, matched by event.key: 1/2/3 should match Digit1..3 by code, and the filter gets a letter binding (F) beside '/'.
- Where: [public/blotter.js:79](public/blotter.js#L79) (product)
- Because: Counter lists XPAR and XAMS instruments and its likely European traders type on AZERTY or German layouts, where the blotter's 1/2/3 need Shift and '/' needs Shift or AltGr, so those event.key bindings never fire.
- Evidence: s0.shortcuts, p.audience
- Cost: effort S; a11y: 2.1.4 still applies to the new F binding (covered by the off switch); risk: F must not collide with an existing key; it is free today
- Grade: C · tier flow · support: keyboard-map limited (Chromium only), checked 2026-12-20 on webstatus.dev; fallback: show the US QWERTY key name · refute: stands
- Verify: Switch the OS layout to French AZERTY, open index.html, press the 1/2/3 keys in the digit row: tabs switch; press F: the filter focuses.

### 18. Back restores position and state · adapt
- What: `nav.back-restores`, form `bfcache-eligible` [none], adapted: Keep the blotter bfcache-eligible (no unload listeners, no no-store) so Back restores cursor and scroll, and on pageshow with persisted=true refetch quotes and the account strip, because a restored price snapshot is the live-data case the Avoid warns about.
- Where: [public/blotter.js:120](public/blotter.js#L120) (product)
- Because: Counter's traders bounce blotter to ticket and Back many times a session; the blotter should come back on the row they left with prices refreshed, not reset or frozen.
- Evidence: p.traits, p.frequency
- Cost: effort S; a11y: focus returns to the cursor row; risk: a restored page keeps its old interval; do not start a second one
- Grade: R · tier flow · depends on nav.url-as-state · refute: stands
- Verify: In DevTools Application > Back/forward cache, run the test on index.html: eligible. Move the cursor to row 20, press Enter, then Back: row 20 is still marked and /api/quotes is refetched.

### 19. Detail beside the list · adopt
- What: `nav.peek-split-view`, form `split` [none]
- Where: [public/blotter.js:44](public/blotter.js#L44)
- Because: Counter's two core verbs live on separate pages: every order sent from a blotter row navigates away from the quotes, and the ticket page shows a 360 px form beside an almost empty quote panel at 1440 px, so the room for both on one screen is already there.
- Evidence: p.frequency, p.platforms
- Cost: effort L; a11y: focus moves into the ticket on B/S/Enter and returns to the row on Escape; 2.4.3 order; risk: ticket.js must work as an embedded panel as well as its own page; keep ticket.html as the single-pane route at narrow widths
- Grade: V · tier flow · depends on list.keyboard-navigation · refute: stands
- Verify: At 1440 px on index.html press B on BRKS: a ticket panel opens beside the blotter with BRKS and Buy, focus in Quantity; Ctrl+Enter sends; Escape returns focus to the BRKS row; prices keep ticking.

## Off catalogue

### 1. The ticket's submit button states the order it will send and takes the side's co · adopt
- What: The ticket's submit button states the order it will send and takes the side's colour: 'Buy 100 ALDN @ 12.00' in --buy, 'Sell 100 ALDN @ 12.00' in --sell, updated as fields change.
- Where: [public/ticket.html:59](public/ticket.html#L59) (u2 #send)
- Because: Counter's Send order button is the same blue for buy and sell, and the side is a small radio pair set by Alt+B/Alt+S or a URL param; the button a trader presses never says which side or size will go to the exchange.
- Evidence: p.core_verbs, p.frequency
- Cost: effort S; a11y: 1.4.1 side in words, not only colour; 1.4.3 check white on --buy/--sell at 13 px; risk: contrast of text on the side colours
- Grade: J · tier flow · refute: stands
- Verify: Open ticket.html?sym=BRKS&side=sell: the button reads 'Sell 100 BRKS @ <price>' in the sell colour; press Alt+B: it reads 'Buy …' in the buy colour; switch Type to Market: the price part reads 'at market'.

- Avoid when: Colour as the only cue (the label carries the side in words); rewriting the label on every keystroke into a width jump (lock min-width); market orders showing a price ('Buy 100 ALDN at market').

### 2. Blotter column headers are buttons that sort the quotes by that column, toggling · adopt
- What: Blotter column headers are buttons that sort the quotes by that column, toggling ascending and descending, with aria-sort on the th and the sort kept in the URL with the view.
- Where: [public/blotter.js:3](public/blotter.js#L3) (u1 #blotter)
- Because: Counter's blotter is fixed in listing order, so finding today's biggest movers or most active symbols among 40 means scanning the Chg % or Volume column by eye; the Movers tab only filters at a fixed 2%.
- Evidence: s24.rows, p.purpose
- Cost: effort S; a11y: 4.1.2 aria-sort on the sorted th; header buttons reachable by Tab; risk: the keyboard cursor must follow its symbol, not its index, after a sort
- Grade: J · tier flow · depends on nav.url-as-state · refute: stands
- Verify: Click Chg %: rows order by change descending and the th has aria-sort=descending; click again: ascending; reload: the sort persists from the URL; during ticks the row order holds.

- Avoid when: Re-sorting rows on every 400 ms tick, which makes rows jump under the cursor (sort on click, then hold the order until the next click or a manual refresh); sort as the only way to find a symbol.

### 3. Under the ticket fields, a one-line order value: quantity × price in the account · adopt
- What: Under the ticket fields, a one-line order value: quantity × price in the account currency and the buying power left after it, updated as the fields change, turning to the error colour when the order would exceed buying power.
- Where: [public/ticket.html:21](public/ticket.html#L21) (u2 #ticket)
- Because: Counter's ticket asks for quantity and price but never shows what the order is worth; a fat-finger 10000 instead of 1000 on a 238.38 stock is 2.4 million against 1.2 million buying power, and nothing on the ticket shows it before Send.
- Evidence: p.core_verbs, p.audience
- Cost: effort S; a11y: plain text with aria-live=polite debounced, or no live region to avoid chatter; risk: needs /api/account buying power on the ticket, already fetched by account()
- Grade: J · tier flow · refute: stands
- Verify: On ticket.html?sym=GRNT type 10000 in Quantity: the line reads about 2,383,800.00 and shows it exceeds buying power in the sell colour; type 100: it returns to muted text.

- Avoid when: Blocking Send on the client from this estimate (the server is the authority); showing it for market orders as if exact (label it 'est.' from the last price); animating the figure.

## Already there

- `type.hierarchy-roles` on s18 (p.register)
- `type.tracking-by-size` on s20 (p.register)
- `type.tabular-nums` on s21 (s21.tabular, s21.live)
- `type.stable-weight` on s15 (s15.selection_indicator, s15.count_in_container)
- `feedback.instant-pending` on s29 (s29.pending_state, s29.optimistic)
- `form.submit-stays-enabled` on s39, s100, s128, s156, s184, s212 (s39.disabled_until_valid, s100.disabled_until_valid, s128.disabled_until_valid, s156.disabled_until_valid, s184.disabled_until_valid, s212.disabled_until_valid)
- `form.autocomplete-tokens` on s31, s32, s33, s34, s35, s36, s37, s38, s92, s93, s94, s95, s96, s97, s98, s99, s120, s121, s122, s123, s124, s125, s126, s127, s148, s149, s150, s151, s152, s153, s154, s155, s176, s177, s178, s179, s180, s181, s182, s183, s204, s205, s206, s207, s208, s209, s210, s211 (s31.autocomplete_missing, s32.autocomplete_missing, s33.autocomplete_missing, s34.autocomplete_missing, s35.autocomplete_missing, s36.autocomplete_missing, s37.autocomplete_missing, s38.autocomplete_missing, s92.autocomplete_missing, s93.autocomplete_missing, s94.autocomplete_missing, s95.autocomplete_missing, s96.autocomplete_missing, s97.autocomplete_missing, s98.autocomplete_missing, s99.autocomplete_missing, s120.autocomplete_missing, s121.autocomplete_missing, s122.autocomplete_missing, s123.autocomplete_missing, s124.autocomplete_missing, s125.autocomplete_missing, s126.autocomplete_missing, s127.autocomplete_missing, s148.autocomplete_missing, s149.autocomplete_missing, s150.autocomplete_missing, s151.autocomplete_missing, s152.autocomplete_missing, s153.autocomplete_missing, s154.autocomplete_missing, s155.autocomplete_missing, s176.autocomplete_missing, s177.autocomplete_missing, s178.autocomplete_missing, s179.autocomplete_missing, s180.autocomplete_missing, s181.autocomplete_missing, s182.autocomplete_missing, s183.autocomplete_missing, s204.autocomplete_missing, s205.autocomplete_missing, s206.autocomplete_missing, s207.autocomplete_missing, s208.autocomplete_missing, s209.autocomplete_missing, s210.autocomplete_missing, s211.autocomplete_missing)
- `nav.real-links` on s16, s40, s73, s101, s129, s157, s185, s213 (s16.is_anchor, s40.is_anchor, s73.is_anchor, s101.is_anchor, s129.is_anchor, s157.is_anchor, s185.is_anchor, s213.is_anchor)
- `overlay.message-routing` on s27, s54, s56, s89, s115, s117, s143, s145, s171, s173, s199, s201, s227, s229 (s27.toast_errors, s54.toast_errors, s56.toast_errors, s89.toast_errors, s115.toast_errors, s117.toast_errors, s143.toast_errors, s145.toast_errors, s171.toast_errors, s173.toast_errors, s199.toast_errors, s201.toast_errors, s227.toast_errors, s229.toast_errors)
- `form.focus-first-error` on s39 (s39.validates_on)
- `form.smart-defaults` on s39 (p.purpose)
- `undo.tiered-guard` on s59 (s59.confirm, s60.confirm)
- `status.recoverable-error` on s89 (s89.error_generic)
- `nav.recents-pins` on s0 (s1.count_in_container)
- `load.optimistic` on s29 (s29.optimistic, s29.pending_state)
- `load.stale-while-revalidate` on s90 (p.frequency)

## Considered and rejected

**cost-exceeds-gain**
- `type.line-height-by-size` on s18: Counter has no text above 20 px and its 13/1.4 body is already the dense-table leading; the 24 px --row fixes row height, so there is nothing to retune.
- `type.three-text-levels` on s20: Counter's two levels (--text and --muted) already separate labels from values in the header, tiles and ticket; a third level on the dark --panel would push metadata toward the 4.5:1 floor for little gain.
- `type.text-box-trim` on s30: Counter's buttons (Send order, Refresh, Cancel) use the system UI face whose labels sit centred in the screenshots; trimming would only shrink already small 13 px controls.
- `layout.input-capability-queries` on s0: Counter is a desktop pointer-and-keyboard trading tool; its four :hover rules only tint rows and links and reveal nothing, so gating them protects no touch user from a hidden control.
- `surface.dark-rim-light` on s88: Counter's only floating pane, the Cancel all dialog, already has a 1 px --line border over a 50% black backdrop, which separates it clearly; a rim adds nothing for a dialog opened a few times a day.
- `surface.alpha-borders` on s23: Counter has one flat panel colour on one background and no tinted sections or themes, so its opaque --line border never sits over a second colour.
- `surface.theme-color-chrome` on s0: Counter is used on desktop browsers where theme-color has no visible chrome, and it is not installed as a PWA.
- `surface.overscroll-canvas-match` on s0: Counter's :root already paints --bg, so desktop overscroll shows the page colour; the header's --panel differs by one shade and nobody bounces a trading screen.
- `motion.tokens` on s0: Counter has exactly one animation (the 600 ms price flash); a token file for one value is ceremony.
- `form.customizable-select` on s35: Counter's ticket has two short native selects (Type: 3 options, Time in force: 3 options) already in the app's colours; declaring color-scheme: dark fixes their popups, and base-select would add styling work with no richer content to show.
- `nav.prerender-on-intent` on s0: Counter's pages are 3 KB static HTML on a local API and the ticket loads its quote after navigation anyway; prerendering would also run each page's live fetches and timers for pages often not opened.
- `feedback.press-scale` on s30: Counter's Send order is mostly fired with Ctrl+Enter, where a pointer press scale never shows; the busy state from feedback.instant-pending is the acknowledgement that covers both paths.
- `feedback.confirm-on-control` on s30: Counter's ticket already writes 'Order 1042 accepted: Buy 100 ALDN @ 12.00 LMT DAY' in a status line directly under Send; a button label swap for an action repeated all session would only duplicate it.
- `motion.top-layer-enter-exit` on s88: Counter's only dialog is the Cancel all confirmation opened with Shift+X; an entry fade delays an irreversible decision by 300 ms and the utilitarian register spends nothing on it.
- `list.partial-update` on s24: Counter filters its 40 quotes in memory on each keystroke and swaps rows within a frame; the 'n of 40' count already updates, so a pending style would only flicker.
- `gesture.hold-to-confirm` on s59: Counter's Cancel all is reached with Shift+X on a desktop and already opens a dialog that names the order count; a timed hold would block the keyboard path.
- `gesture.hold-to-confirm` on s60: Cancelling one working order is routine in Counter; a hold on each row's Cancel would slow order management all day.
- `table.saved-views` on s24: Counter's blotter has three fixed views and one text filter; once that state is in the URL a browser bookmark is the saved view for a single-user tool.
- `table.columns-persisted` on s24: Counter's blotter has nine fixed, all-relevant columns that fit at desktop width; a columns menu would hide quote fields traders need together.
- `table.inline-edit` on s87: Amending a working order's price in place would be Counter's natural use, but its API has no amend endpoint, and quotes, fills and positions are read-only.
- `table.mobile-labels` on s24: Counter is a desktop trading tool (touch dropped from the profile) and its mobile screenshot still shows the grid readable at 592 px; stacking would break reading across a quote row.
- `kbd.command-palette` on s0: Counter has three pages and roughly a dozen actions, each already on a direct key (Alt+1..3, /, j/k, b/s, Ctrl+Enter, Shift+X); a palette would duplicate them, under the block's 15-action floor.
- `form.draft-recovery-guard` on s39: Counter's ticket is seven short fields a trader re-enters in seconds, and persisting an unsent order across visits would bring back a stale price; there is no long draft to protect.
- `status.activity-history` on s0: Counter is single-user and its Recent fills table already is the activity record of what executed.
- `nav.remember-last-choice` on s0: Once Counter's blotter view lives in the URL, Back and a bookmark carry it; a stored preference on top would add a second source that the block's Avoid says must never override the URL.

**evidence-thin**
- `type.balance-pretty` on s18: Every Counter heading is a one-word or two-word single line (Blotter, New order, Positions); nothing wraps, so balance changes nothing.
- `i18n.locale-format` on s21: Counter formats every price, quantity and time with one fixed en-GB locale, consistently; nothing shows its traders read it in another locale, and switching decimal separators on order prices is a risk in itself.
- `list.no-dead-zones` on s233: Counter's blotter rows are table rows with border-collapse and no gaps between them; there is no spacing to fall through.
- `feedback.anti-flicker-guard` on s28: Counter's initial page loads show no indicator at all and its local API answers well under the delay; there is no indicator to guard.
- `load.skeleton-layout-true` on s28: Counter's blotter, ticket and positions load from a local API in well under a second; the block's Avoid rules out skeletons below 1 s.
- `list.multi-select-bulk` on s233: Counter's blotter rows have one per-row action (watch) and nothing batchable; selecting several quotes would lead nowhere.
- `table.frozen-header-id` on s86: Counter's positions table has 12 rows that fit on one screen in the desktop screenshot; the block's Avoid rules out sticking a header that never scrolls away.
- `table.virtualise-findable` on s24: Counter's blotter has 40 rows, under the 50-row threshold the block sets.
- `table.paging-model` on s24: Counter shows all 40 quotes in one scroller with a live 'n of 40' count; there is no page to model.
- `form.paste-friendly` on s34: Nothing in Counter's ticket blocks paste, and Quantity already strips commas and spaces; the Price clean-up is judged under form.forgiving-formats.
- `load.wait-ladder` on s28: Counter's pages load from a local API in a fraction of a second and there is no field latency data; choosing an indicator now would be guessing, which the block's Avoid warns against.
- `trust.export` on s0: Counter is a front end over a broker API showing today's fills and working orders; the record of account and its statements live with the broker, and nothing in the repo points to traders needing a file out of this screen.

**conflict**
- `overlay.invoker-commands` on s88: Counter's Cancel all button rewrites the dialog title with the live order count before showModal, which is exactly the computed-before-open case the block avoids.
- `scroll.contain-inner` on s26: Counter's blotter scroller sits above the Recent fills panel on the same page; when the quote list ends, carrying the wheel on to the fills is the expected chaining the block's Avoid describes.
- `overlay.dialog-light-dismiss` on s88: Counter's dialog confirms cancelling every working order at the exchange, a destructive confirmation the block's Avoid keeps explicit.
- `overlay.search-expand` on s14: Counter's symbol filter is the main way to find one of 40 instruments and is already an always-visible field reached with '/'; collapsing it into a button would add a step.
- `surface.press-elevation` on s30: Counter's buttons are flat fills with 1 px borders throughout; raising and sinking only Send would break that flat system, which the block's Avoid names.
- `surface.scrollability-hints` on s26: Counter's blotter scroller is a table with a visible desktop scrollbar and rows cut at the bottom edge; the Avoid rules out fades over table rows.
- `layout.actions-on-tab` on s0: Counter's Refresh and Cancel all sit in flat panel toolbars that traders expect, across several panels per page; the block's Avoid names exactly this utilitarian toolbar case.
- `table.density-toggle` on s24: Counter's tables already run at 24 px rows, the floor the block's Avoid sets for a compact level; there is no denser level to offer and traders do not need a looser one.
- `start.sample-data` on s0: Counter shows orders and positions; a sample order could be mistaken for a real working order, which the block's Avoid rules out for financial records.
- `start.contextual-tips` on s0: Counter's users work its screens all session; tips would interrupt the experts the block's Avoid names, and the shortcut help sheet covers discovery.
- `search.autocomplete` on s14: Counter's blotter filter narrows 40 rows in place on each keystroke, which is the small-set case the Avoid names; the ticket's symbol field already has a native datalist.
- `search.recents` on s14: Counter's filter is a filter over the visible quote rows, which the block's Avoid excludes; typing four letters is faster than picking a recent.
- `search.scope` on s14: Counter's filter searches one entity (listed symbols by code or name); a scope control would be clutter.
- `search.typo-tolerance` on s14: Counter's filter matches exchange symbols, the exact-identifier case the Avoid names: a one-edit match (CALV for CALL) is a different instrument a trader could then buy.
- `form.one-thing-per-page` on s39: Counter's ticket is expert daily order entry, the case the block's Avoid names: one dense page is faster.
- `undo.instead-of-confirm` on s59: Counter's cancels go to the exchange at once and cost the orders' queue place, as its own dialog says; the block's Avoid rules out undo for actions already sent to another party.
- `undo.instead-of-confirm` on s60: A single order cancel in Counter is an exchange message that cannot be recalled; an Undo would have to re-enter the order and lose its queue place, so it would lie.
- `undo.soft-delete` on s59: Counter's cancelled orders are gone at the exchange; a trash with restore cannot bring an order back in place.
- `status.offline-queue` on s0: Counter sends orders and cancels to an exchange; the block's Avoid names trading as data where a queued write is dangerous.
- `viz.comparison-context` on s232: Counter's tiles are live account figures with subtitles that define them; a delta versus a previous period is the real-time operational case the Avoid excludes.
- `load.optimistic` on s57: Counter's order send is an irreversible exchange write the server can refuse (unknown symbol, bad quantity); showing it as accepted before the reply is the false 'done' the block's Avoid forbids.

**no-surface**
- `overlay.find-in-page-collapsed` on s15: Counter's All/Watched/Movers tabs filter one quote table rather than hiding text panels, so there is no collapsed text for find in page to reach.

**frequency**
- `feedback.press-scale` on s1: Counter's watch stars are 40 identical row controls toggled with W; a scale on a constant, keyboard-reached control is noise.
- `feedback.selection-glide` on s15: Counter's All/Watched/Movers tabs are switched with 1/2/3 many times a session; the keyboard path stays instant.
- `feedback.number-roll` on s22: Counter's Day P&L and quote cells update every 400 ms, far above the once-a-second limit; rolling digits would never settle.
- `nav.cross-document-transitions` on s0: Counter's three pages are switched with Alt+1..3 and Enter from the blotter many times a session; the gate keeps such navigation instant.

**native-does-it**
- `motion.stage-focus-dim` on s88: Counter opens the Cancel all dialog with showModal and already styles ::backdrop at 50% black, so the blotter behind is dimmed while the choice is pending.
- `overlay.back-closes` on s88: Counter's cancel dialog is a modal dialog opened with showModal, which Escape and Android back already close.

**register**
- `list.drag-selection-stack` on s233: Counter's blotter has no multi-select and no drag; this would decorate a capability that does not exist, in a utilitarian tool with a signature budget of zero.

**withdrawn**
- `load.interaction-budget` on s0: Duplicates p6 on the same Send button with the same change; p6 carries it.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.hue-consistent-neutrals`, `surface.banding-avoidance`, `type.proximity-grouping`, `layout.container-queries`, `layout.logical-properties`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `start.permission-priming`, `form.save-status`, `table.differences-only`, `load.long-job-survives`, `overlay.side-panel-over-modal`, `overlay.selection-toolbar`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

## Ruled out by profile

- `gesture.keyboard-avoidance`: needs input:touch
- `list.swipe-actions`: needs input:touch
- `scroll.pull-to-reveal`: needs input:touch
- `gesture.slide-to-confirm`: needs input:touch
- `start.checklist`: needs trait:setup
- `start.defaults-postpone`: needs trait:setup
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
- `type.balance-pretty`: Every Counter heading is a one-word or two-word single line (Blotter, New order, Positions); nothing wraps, so balance changes nothing.
- `i18n.locale-format`: Counter formats every price, quantity and time with one fixed en-GB locale, consistently; nothing shows its traders read it in another locale, and switching decimal separators on order prices is a risk in itself.
- `list.no-dead-zones`: Counter's blotter rows are table rows with border-collapse and no gaps between them; there is no spacing to fall through.
- `feedback.anti-flicker-guard`: Counter's initial page loads show no indicator at all and its local API answers well under the delay; there is no indicator to guard.
- `load.skeleton-layout-true`: Counter's blotter, ticket and positions load from a local API in well under a second; the block's Avoid rules out skeletons below 1 s.
- `list.multi-select-bulk`: Counter's blotter rows have one per-row action (watch) and nothing batchable; selecting several quotes would lead nowhere.
- `table.frozen-header-id`: Counter's positions table has 12 rows that fit on one screen in the desktop screenshot; the block's Avoid rules out sticking a header that never scrolls away.
- `table.virtualise-findable`: Counter's blotter has 40 rows, under the 50-row threshold the block sets.
- `table.paging-model`: Counter shows all 40 quotes in one scroller with a live 'n of 40' count; there is no page to model.
- `form.paste-friendly`: Nothing in Counter's ticket blocks paste, and Quantity already strips commas and spaces; the Price clean-up is judged under form.forgiving-formats.
- `load.wait-ladder`: Counter's pages load from a local API in a fraction of a second and there is no field latency data; choosing an indicator now would be guessing, which the block's Avoid warns against.
- `trust.export`: Counter is a front end over a broker API showing today's fills and working orders; the record of account and its statements live with the broker, and nothing in the repo points to traders needing a file out of this screen.

## Coverage

- Screens: u1 http://127.0.0.1:5202/index.html (driven), u2 http://127.0.0.1:5202/ticket.html (driven), u3 http://127.0.0.1:5202/positions.html (driven), u4 http://127.0.0.1:5202/ticket.html?sym=ALDN (driven), u5 http://127.0.0.1:5202/ticket.html?sym=BRKS (driven), u6 http://127.0.0.1:5202/ticket.html?sym=CALV (driven), u7 http://127.0.0.1:5202/ticket.html?sym=DRMT (driven), u8 http://127.0.0.1:5202/ticket.html?sym=ELMR (driven)
- Packets answered: 11
- Changed by the reviewer: s24 frequency occasional → constant (The blotter is the home screen and repaints six instruments every 400 ms (blotter.js tick); traders keep it open all session.); s24 trigger pointer → both (Rows are driven with j/k/Enter/b/s/w as well as by mouse.); s30 frequency occasional → frequent (Sending an order is the product's main action, repeated many times a session.); s30 trigger keyboard → both (Send is bound to Ctrl+Enter (ticket.js) as well as click.); s39 frequency occasional → frequent (The ticket form is filled for every order.); s14 frequency occasional → frequent (Filtering by symbol is the way to find an instrument among 40; reached with '/'.); s14 trigger pointer → both (Focused with the '/' shortcut.); s15 frequency occasional → frequent (All/Watched/Movers are switched with 1/2/3 during the session.); s21 frequency occasional → constant (Net liq sits in the header on every page.); s22 frequency occasional → constant (Day P&L in the header repaints every 400 ms on the blotter.); s60 frequency occasional → frequent (Cancelling a single working order is routine order management.)
- Assumptions: No .burnish.md and nobody to ask: audience assumed to be desktop traders using the app all session, keyboard-first, given 48 registered shortcuts. Touch input dropped: the dense 13px tables and shortcut model indicate a desktop tool; mobile screenshots render but are not a target use. Register utilitarian: a trading tool where flourishes would compete with price changes. The fake API (server.mjs) stands in for a real broker; order sends and cancels are treated as irreversible exchange actions, as the cancel dialog text states.
- Scouting: skipped (--offline). Refute pass: {"stands":24,"falls":0,"unsure":0}.
- Requests held and aborted while probing: 8

## Offer

- Build first: type.tabular-nums (s24, s86). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
