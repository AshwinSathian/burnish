# burnish report: Blotter · Counter

Reviewed 2026-12-20 · 8 screen(s) · 230 surfaces · burnish 1

## Where it stands

Counter is a utilitarian trading desk (blotter, ticket, positions). The upgrades that fit it are about trust in live data and order safety, not polish: a pending state on Send order so a slow send is not sent twice, an offline/stale-price state that disables writes, in-place errors with Retry on the quote feed, quote panel and cancels, tabular figures and a pinned header on the blotter, field-level checks and amount normalising on the ticket, a shortcut help sheet for its 48 shortcuts, and URL/back-forward state for the blotter view. Motion and decorative patterns were rejected on frequency and register grounds.

Already there: 1 foundation, 1 feel, 6 flow, 0 signature.

First three moves: **type.tabular-nums** (s24, s25); **nav.prerender-on-intent** (s0); **motion.reduced-motion-complete** (s0).

## House rules

- **motion.** Counter keeps motion to near zero: no press scales, glides, rolls or page transitions on its blotter, ticket or positions, and the one existing transition goes instant under reduced motion. *(from p3, r39, r44, r46, r55, r50)*
- **feedback and messages.** Every write and every failed read says so in place: Send order goes busy on click, and the feed, quote panel and orders status name what failed and offer Retry; no toasts. *(from p6, p11, p12, p13, r43)*
- **forms.** The order ticket stays one dense page, defaults from the symbol's last trade, normalises typed amounts and checks quantity and price on leaving the field; drafts are never restored. *(from p15, p16, p17, r56)*
- **lists and data.** Prices and quantities use tabular figures with fixed decimals, headers stay pinned, and no table search guesses near-miss tickers. *(from p1, p2, p10, r59)*
- **navigation and state.** The blotter's view and filter live in the URL, the last view is remembered, and Back restores the page then refreshes live quotes. *(from p9, p19, p20, p5)*
- **loading.** Never show cached or offline prices as live: stale data is marked with its time and writes are disabled with the reason; first loads show static placeholders in final geometry. *(from p14, p7, p8, r42)*
- **keyboard.** Every shortcut is listed in a ? help sheet generated from the registry and never fires while typing in the filter or ticket. *(from p18)*
- **emphasis.** Colour emphasis is reserved for buy, sell and errors; no glows, gradients or raised buttons on Counter's flat dark desk. *(from r52, r24, r35)*

## Roadmap

### 1. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `table-figures` [none]
- Where: [public/blotter.js:3](public/blotter.js#L3) (u1 #blotter), [public/blotter.js:116](public/blotter.js#L116) (u1 #fills)
- Because: Counter's blotter is 40 rows of bid/ask/last/volume that tick in place and stack in columns; without tabular figures the digits jitter on every quote update and decimal points do not line up across rows.
- Evidence: s24.tabular, s24.rows, p.purpose
- Cost: effort S; a11y: none, static; risk: check the body face has a tnum feature
- Grade: C · tier foundation
- Verify: In the blotter, compute style of a Bid cell shows font-variant-numeric: tabular-nums; decimal points align vertically across all 40 rows and do not shift when a quote ticks.
- Also on s25 (p2): Counter's recent fills and the positions and open orders tables stack quantities and prices in columns that should align on the decimal point. Verify: Fills, positions and open orders numeric cells compute font-variant-numeric: tabular-nums and their decimals line up.

### 2. Prerender the next page on intent · adopt
- What: `nav.prerender-on-intent`, form `prefetch-moderate` [none]
- Where: product
- Because: Counter is a three-page MPA where the next click is predictable: a symbol link in the blotter or positions goes to ticket.html?sym=, which has no side effect on GET.
- Evidence: p.platforms, p.purpose
- Cost: effort S; a11y: no visible change; risk: exclude any /api path
- Grade: V · tier foundation · support: speculation-rules limited availability (Chrome and Edge since 2023-01-10, Safari 2026-12-14, no Firefox), checked 2026-12-20 on webstatus.de
- Verify: In Chrome DevTools Application > Speculative loads, hovering a blotter symbol for 200 ms shows ticket.html?sym=… prefetched; clicking it loads from prefetch cache.

### 3. Reduced motion that keeps the feedback · adopt
- What: `motion.reduced-motion-complete`, form `instant` [none]
- Where: product
- Because: Counter's one transition has no reduced-motion rule; on a screen traders stare at all session the instant form is a one-line media query.
- Evidence: s0.reduced_motion, s0.motion_count
- Cost: effort S; a11y: 2.3.3 met; risk: none
- Grade: V · tier foundation
- Verify: Emulate prefers-reduced-motion: reduce; the one transition in Counter's CSS resolves to no duration while its state change still shows.

### 4. Pending state on click · adopt
- What: `feedback.instant-pending`, form `busy-in-place` [none]
- Where: [public/ticket.html:21](public/ticket.html#L21) (u2 #ticket)
- Because: Counter's order ticket posts to /api/orders with no pending state, so a trader cannot tell a slow send from a dropped click and may send the same order twice; Send order should go aria-busy and ignore further presses the moment it is clicked.
- Evidence: s57.pending_state, s57.optimistic, p.frequency
- Cost: effort S; a11y: 4.1.3 announce the outcome once via #ticket-status; risk: server should take an idempotency key so a retry is not a second order
- Grade: C · tier feel
- Verify: Throttle to slow 3G and click Send order twice quickly: one POST /api/orders is sent, the button shows aria-busy=true and keeps its width, and #ticket-status announces the result once.

### 5. Skeletons that match the content, handed off in place · adopt
- What: `load.skeleton-layout-true`, form `static-matched` [none]
- Where: [public/blotter.js:110](public/blotter.js#L110) (u1 body), [public/blotter.js:110](public/blotter.js#L110) (u3 body)
- Because: Counter is a multi-page app and every navigation back to the blotter waits about 1.5 s on /api/quotes with nothing drawn; static rows in the table's own geometry keep the 40-row layout in place so the header and filter do not jump when quotes land.
- Evidence: s28.skeleton, s28.load_ms, p.frequency
- Cost: effort M; a11y: 4.1.3 aria-busy on the table, status when loaded; risk: skeleton rows must track column changes
- Grade: V · tier feel
- Verify: Throttle /api/quotes to 1.5 s and load index.html: the blotter shows muted placeholder rows with the real column widths, no animation, and no layout shift (CLS 0) when quotes replace them.
- Also on s90 (p8): Counter's positions page waits the same 1.5 s on /api/positions before the tiles and tables fill; matched placeholders keep the tiles and table rows in place. Verify: Throttle /api/positions and load positions.html: tiles and tables show static placeholders in final geometry and swap with CLS 0.

### 6. Offline state with queued writes · adapt
- What: `status.offline-queue`, form `read-only-offline` [none], adapted: No write queue: when the connection drops Counter marks every quote and the net liq as stale and disables Send order and Cancel with the reason, since a queued order on stale prices is the danger the pattern's Avoid names for trading.
- Where: product
- Because: Counter is a live trading desk; if the connection drops the blotter keeps showing the last prices as if they were live and Send order still looks usable.
- Evidence: p.traits, p.platforms, p.frequency
- Cost: effort M; a11y: 4.1.3 banner announced once; disabled controls keep an explanation; risk: must recover cleanly when the connection returns
- Grade: V · tier flow · support: background-sync limited (Chromium only), checked 2026-12-20 on webstatus.dev; fallback: flush the outbox on the `online` event and on next a
- Verify: Set DevTools to Offline on index.html and ticket.html: a banner says Counter is offline and prices are stale as of the last update, quote cells dim, and Send order and Cancel are disabled with that reason; going back online restores them.

### 7. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: u2 body, [public/blotter.js:5](public/blotter.js#L5) (u1 #feed-status), [public/positions.html:48](public/positions.html#L48) (u3 #orders-status)
- Because: On Counter's ticket page nothing is shown when /api/account or the quote request fails, so a trader could price an order off a Last quote that never refreshed; the quote panel should say it failed and offer Retry.
- Evidence: s56.error_generic, s56.error_retry
- Cost: effort S; a11y: 4.1.3 role=status on the region; risk: keep the stale quote visibly marked, not blanked
- Grade: V · tier flow
- Verify: Block /api/account and the quote request in DevTools and load ticket.html?sym=ALDN: the Last quote panel states the request failed, the As of time is marked stale, and a Retry button refetches.
- Also on s27 (p12): Counter's blotter feed-status message is generic and has no retry, so when /api/quotes fails a trader sees old prices with no clear cause or way back. Verify: Block /api/quotes and load index.html: #feed-status names the quote feed as what failed, says the shown prices are from the last good update, and its Retry button refetches.
- Also on s89 (p13): When a cancel fails on Counter's open orders table, #orders-status has no Retry, and an order the trader meant to pull stays working at the exchange. Verify: Make the cancel request for order 1036 return 500: #orders-status says order 1036 is still working and offers Retry, which resends the cancel for 1036 only.

### 8. Frozen header row and identifier column · adopt
- What: `table.frozen-header-id`, form `sticky-header` [none]
- Where: [public/blotter.js:3](public/blotter.js#L3) (u1 #blotter)
- Because: Counter's 40-row blotter scrolls inside its own container and the Bid/Ask/Last headers scroll away, so a trader reading row 30 has to count columns to know which number is the ask.
- Evidence: s24.frozen_header, s24.rows
- Cost: effort S; a11y: none; risk: header background must be opaque --panel so rows do not show through
- Grade: V · tier flow
- Verify: Scroll #blotter-scroll to the last row: the Symbol…Volume header row stays pinned at the top of the scroller with an opaque background.

### 9. Validate on leave, clear on fix · adopt
- What: `form.validation-timing`, form `blur-then-live` [none]
- Where: [public/ticket.html:21](public/ticket.html#L21) (u2 #ticket)
- Because: Counter's order ticket only validates on submit, so a trader who types a bad quantity or a limit price learns it after pressing Send order; checking quantity and price on leaving the field puts the error beside it before the send.
- Evidence: s39.validates_on, p.frequency, p.input
- Cost: effort S; a11y: 3.3.1 message tied with aria-describedby; risk: do not flag empty fields on first pass
- Grade: R · tier flow
- Verify: On ticket.html type quantity 0 and Tab out: an error appears under Quantity; typing 100 clears it on that keystroke; an untouched empty field shows nothing until submit.

### 10. Accept any reasonable format · adopt
- What: `form.forgiving-formats`, form `normalise-on-blur` [none]
- Where: [public/ticket.html:37](public/ticket.html#L37) (u2 #qty)
- Because: Counter's quantity field is typed fast by traders who write 1,000 or 1 000; it should accept the grouping and normalise to 1000 on blur instead of rejecting the order.
- Evidence: s34.autocomplete_missing, p.audience, p.input
- Cost: effort S; a11y: 3.3.1 when the value cannot be parsed; risk: never guess on ambiguous input such as 1.000; reject it with a message
- Grade: V · tier flow
- Verify: Type '1,000' in Quantity and Tab out: the field shows 1000 and the order posts qty 1000; type 'abc': an inline error appears and nothing is sent.

### 11. Focus the first error on submit · adopt
- What: `form.focus-first-error`, form `focus-field` [none]
- Where: [public/ticket.html:21](public/ticket.html#L21) (u2 #ticket)
- Because: Counter's ticket is driven from the keyboard (Send order has a shortcut); a rejected submit should put focus on the first bad field so the trader can fix it without reaching for the mouse.
- Evidence: s39.validates_on, p.input
- Cost: effort S; a11y: 2.4.3 and 3.3.1; risk: low
- Grade: V · tier flow
- Verify: Clear Quantity and press Send order by keyboard: focus lands in Quantity and a screen reader reads its error.

### 12. Shortcut hints where the action lives · adopt
- What: `kbd.shortcut-hints`, form `help-sheet` [none]
- Where: product
- Because: Counter registers 48 keyboard shortcuts and shows none of them anywhere, so traders who live in the blotter cannot learn them; ? should open a list generated from the same registry, with hints in the button titles.
- Evidence: s0.shortcuts, s0.shortcut_help, p.input
- Cost: effort S; a11y: aria-keyshortcuts on each control; ? must not fire while typing in the filter or ticket; risk: list must be generated from the registry or it drifts
- Grade: V · tier flow
- Verify: On each page press ? with focus outside a text field: a dialog lists every registered shortcut for that page; typing ? in the blotter filter types the character instead.

### 13. Saved, named views of a table · adopt
- What: `table.saved-views`, form `url-only` [none]
- Where: [public/blotter.js:3](public/blotter.js#L3) (u1 #blotter)
- Because: Counter's blotter has a view tab (All/Watched/Movers) and a symbol filter that live only in page state, so going to the ticket and back, or reloading, drops the trader's Watched view; putting both in the URL makes a bookmark the saved view.
- Evidence: s24.state_in_url, p.frequency, p.audience
- Cost: effort S; a11y: none; risk: replaceState, not pushState, so Back is not flooded with filter keystrokes
- Grade: C · tier flow
- Verify: Pick Watched and type 'BR' in the filter: the URL becomes index.html?view=watched&q=BR; reload and open it in a new tab, and both show the same filtered rows and the same N of 40 count.

### 14. Back restores position and state · adopt
- What: `nav.back-restores`, form `bfcache-eligible` [none]
- Where: product
- Because: Counter is a three-page MPA; a trader goes blotter to ticket and back many times a session, and Back should land at the same scroll and filter, then refresh the live quotes on pageshow instead of showing the frozen snapshot.
- Evidence: p.traits, s24.state_in_url, p.frequency
- Cost: effort S; a11y: none; risk: close and reopen the quote polling or socket on pagehide/pageshow
- Grade: R · tier flow
- Verify: In Chrome DevTools Application > Back/forward cache, test index.html: it is eligible; scroll to row 30, open a ticket, press Back: the blotter is at row 30 and the quotes refresh within one tick.

### 15. Remember the last choice · adopt
- What: `nav.remember-last-choice`, form `per-user` [none]
- Where: product
- Because: A Counter trader who works from the Watched tab has to pick it again on every visit to the blotter; the last chosen tab should be the default when the URL names none.
- Evidence: s15.state_in_url, p.frequency
- Cost: effort S; a11y: none; risk: a URL that names a view wins over the remembered one
- Grade: R · tier flow · depends on table.saved-views
- Verify: Choose Watched, open positions.html, then click Blotter in the nav: the Watched tab is selected; opening index.html?view=all shows All.

## Off catalogue

None.

## Already there

- `type.tabular-nums` on s21 (s21.tabular, s22.tabular)
- `feedback.instant-pending` on s29 (s29.pending_state, s29.optimistic)
- `form.submit-stays-enabled` on s39, s100, s128, s156, s184, s212 (s39.disabled_until_valid, s100.disabled_until_valid, s128.disabled_until_valid, s156.disabled_until_valid, s184.disabled_until_valid, s212.disabled_until_valid)
- `form.autocomplete-tokens` on s31, s32, s33, s34, s35, s36, s37, s38, s92, s93, s94, s95, s96, s97, s98, s99, s120, s121, s122, s123, s124, s125, s126, s127, s148, s149, s150, s151, s152, s153, s154, s155, s176, s177, s178, s179, s180, s181, s182, s183, s204, s205, s206, s207, s208, s209, s210, s211 (s31.autocomplete_missing, s32.autocomplete_missing, s33.autocomplete_missing, s34.autocomplete_missing, s35.autocomplete_missing, s36.autocomplete_missing, s37.autocomplete_missing, s38.autocomplete_missing, s92.autocomplete_missing, s93.autocomplete_missing, s94.autocomplete_missing, s95.autocomplete_missing, s96.autocomplete_missing, s97.autocomplete_missing, s98.autocomplete_missing, s99.autocomplete_missing, s120.autocomplete_missing, s121.autocomplete_missing, s122.autocomplete_missing, s123.autocomplete_missing, s124.autocomplete_missing, s125.autocomplete_missing, s126.autocomplete_missing, s127.autocomplete_missing, s148.autocomplete_missing, s149.autocomplete_missing, s150.autocomplete_missing, s151.autocomplete_missing, s152.autocomplete_missing, s153.autocomplete_missing, s154.autocomplete_missing, s155.autocomplete_missing, s176.autocomplete_missing, s177.autocomplete_missing, s178.autocomplete_missing, s179.autocomplete_missing, s180.autocomplete_missing, s181.autocomplete_missing, s182.autocomplete_missing, s183.autocomplete_missing, s204.autocomplete_missing, s205.autocomplete_missing, s206.autocomplete_missing, s207.autocomplete_missing, s208.autocomplete_missing, s209.autocomplete_missing, s210.autocomplete_missing, s211.autocomplete_missing)
- `nav.real-links` on s16, s40, s73, s101, s129, s157, s185, s213 (s16.is_anchor, s40.is_anchor, s73.is_anchor, s101.is_anchor, s129.is_anchor, s157.is_anchor, s185.is_anchor, s213.is_anchor)
- `overlay.message-routing` on s27, s54, s56, s89, s115, s117, s143, s145, s171, s173, s199, s201, s227, s229 (s27.toast_errors, s54.toast_errors, s56.toast_errors, s89.toast_errors, s115.toast_errors, s117.toast_errors, s143.toast_errors, s145.toast_errors, s171.toast_errors, s173.toast_errors, s199.toast_errors, s201.toast_errors, s227.toast_errors, s229.toast_errors)
- `undo.tiered-guard` on s59 (s59.confirm, s60.confirm)
- `load.optimistic` on s29 (s29.optimistic, s29.pending_state)

## Considered and rejected

**register**
- `type.hierarchy-roles` on s18: Counter is a dense trading desk; the screenshots already split roles by weight (bold panel titles, small caps labels) at one or two sizes, which is the dense-tool form, and a bigger scale would cost blotter rows.
- `feedback.press-scale` on s60: Counter is a flat utilitarian desk with one transition in total; a scale on the per-row Cancel buttons adds motion where the order row's state change is the real feedback.
- `motion.top-layer-enter-exit` on s88: Counter is utilitarian with one transition in the product; the cancel-all confirmation should appear and close at once.
- `surface.press-elevation` on s30: Counter's buttons are flat in a flat dark desk; one raised Send order would break the system and it is pressed many times a day.
- `layout.actions-on-tab` on s0: Counter is a utilitarian desk with several panels per page; its Refresh and Cancel-all already sit in plain panel header rows, which is what a trader expects.

**evidence-thin**
- `type.line-height-by-size` on s18: Every heading on Counter (Blotter, New order, LAST QUOTE) is a single short line; there is no multi-line heading or paragraph whose leading could be wrong.
- `type.tracking-by-size` on s20: Counter's caps labels (RECENT FILLS, LAST QUOTE, NET LIQUIDATION) already read as letterspaced in the screenshots and there are no large display headings to tighten.
- `type.text-box-trim` on s30: The Send order, Refresh and Cancel labels on Counter sit centred in the screenshots; there is no visibly low or high label to correct.
- `type.stable-weight` on s15: Counter's All/Watched/Movers tabs and top nav mark selection with an underline and colour in the screenshots, not a weight change, so nothing shifts.
- `surface.alpha-borders` on s23: Counter is one dark theme with one panel colour; its opaque --line borders do not sit over tinted sections, so they do not look pasted on in the screenshots.
- `i18n.locale-format` on s21: Counter shows one consistent house number format across blotter, ticket and positions; for a trading desk a fixed desk format is a deliberate choice and nothing in the evidence shows readers in another locale.
- `motion.stage-focus-dim` on s88: No screenshot shows Counter's cancel-all dialog open, so there is no evidence its backdrop is missing or too faint.
- `list.partial-update` on s24: Counter's blotter filter and tabs run client-side over 40 rows and the count (40 of 40) updates in place; there is no full-page blank to fix.
- `table.inline-edit` on s87: Counter's open orders table offers only Cancel; nothing in the evidence shows an order-amend endpoint that an inline price or quantity edit would call.
- `table.mobile-labels` on s24: Counter is a desktop trading desk; nothing shows traders reaching the blotter on a phone.
- `search.zero-results` on s14: No screen shows Counter's blotter with a filter that matched nothing, so there is no evidence the empty case is broken.
- `form.paste-friendly` on s31: Nothing on Counter's ticket blocks paste (autocomplete_missing is 0 on every field) and no field takes a formatted identifier.
- `kbd.single-key-off-switch` on s0: The evidence shows Counter has 48 shortcuts but not whether any are single printable keys; check that before adding a setting.
- `kbd.layout-aware` on s0: Counter's venues (XLON, XPAR, XAMS) hint at traders on non-QWERTY layouts, but nothing shows whether its shortcuts match on event.code; check the registry first.

**cost-exceeds-gain**
- `type.three-text-levels` on s20: Counter's census has --text and --muted and the screenshots use them cleanly (muted labels in the quote panel and tile captions); a third level on a dark trading screen risks dropping metadata under 4.5:1.
- `layout.input-capability-queries` on s0: Counter is a desktop trading desk used with pointer and keyboard; its four hover rules (row highlight) do not hide any action, so gating them buys nothing for this audience.
- `motion.tokens` on s0: Counter has a single transition in its census; a motion token file for one transition is ceremony.
- `overlay.invoker-commands` on s88: Counter's cancel-all dialog already opens and has to run script to send the cancels anyway; moving only the open to commandfor removes little.
- `surface.theme-color-chrome` on s0: Counter is a desktop trading desk where the browser bar is not tinted by theme-color; it matters on mobile and installed apps, which this product is not.
- `overlay.interest-hovercard` on s61: On Counter every symbol link already sits in a row that shows its quote (bid/ask/last in the blotter, mark in positions); a preview card would repeat that row for an M-effort polyfill that only Chromium supports natively.
- `table.columns-persisted` on s24: Counter's blotter has nine fixed quote columns every trader reads the same way; there is no second role that needs a different subset.
- `table.density-toggle` on s24: Counter's tables are already set compact for desk use (40 rows fit one desktop screen in the screenshot); a comfortable mode serves no one in this audience.
- `table.virtualise-findable` on s24: Counter's blotter holds 40 rows, under the size where render skipping pays.
- `search.recents` on s14: Typing two letters of a ticker already filters Counter's 40 rows; recent queries would save nothing.
- `search.scope` on s14: Counter's filter searches one kind of record and its placeholder already names the scope (Filter symbol or name).
- `form.smart-defaults` on s39: Counter's ticket already defaults well in the screenshots: symbol from the link, quantity 100, limit price at the last trade (12.00 for ALDN, 49.73 for BRKS).
- `kbd.command-palette` on s0: Counter has three pages and a handful of actions; its 48 shortcuts first need to be discoverable, which the shortcut help sheet answers at a fraction of the cost.
- `load.wait-ladder` on s28: Counter's loads all measure about 1.5 s for whole screens, and the matched skeleton already proposed for the blotter and positions is the rung the ladder picks.
- `load.degraded-partial` on s0: The request-failure errors already proposed for Counter's feed status, quote panel and orders status put each failure in its own region; a separate region framework would repeat that.
- `nav.url-as-state` on s15: Putting Counter's blotter tab and filter in the URL is already the table.saved-views url-only row; a second row would build the same change.
- `nav.recents-pins` on s0: Counter's watch star and Watched tab already are pins for symbols, and the three pages fit the top nav.

**no-surface**
- `type.balance-pretty` on s18: Counter has no wrapping headings or prose; every heading is one or two words.
- `overlay.find-in-page-collapsed` on s15: Counter's blotter tabs switch a filtered data view, not hidden text panels; find in page opening a tab would change the blotter under the trader.
- `feedback.selection-glide` on s16: Counter's top nav switches between separate documents (index, ticket, positions); there is no shared indicator on one page to glide.
- `table.paging-model` on s24: Counter shows every row of each table at once (40 quotes, 12 positions, 6 orders); there is no long result set to page.
- `undo.soft-delete` on s60: A cancelled order on Counter is gone at the exchange; there is no record to keep in a trash.
- `overlay.back-closes` on s88: Counter's cancel-all dialog is a small desktop confirmation, not a full-screen overlay people read as a new view; Escape and its own buttons close it.

**conflict**
- `scroll.contain-inner` on s26: Counter's blotter scroller is a table region sitting above the recent fills panel on the same page, not an overlay; when a trader reaches the last of the 40 rows the wheel should carry on to the fills, which is the case the pattern's Avoid names.
- `feedback.anti-flicker-guard` on s28: Counter's measured loads sit at 1500 ms on every page, above the band where a show-delay helps; the delay would only add dead time before the blotter appears.
- `overlay.dialog-light-dismiss` on s88: Counter's only dialog confirms cancelling all open orders at the exchange; a destructive confirmation must be left by an explicit choice, not a stray backdrop click.
- `surface.scrollability-hints` on s26: Counter's blotter scroller is a table with a visible desktop scrollbar; fades over price cells would cost legibility at the edges, which the pattern's Avoid names.
- `gesture.hold-to-confirm` on s59: Counter's cancel-all is keyboard-reached and already confirms in a dialog; a timed hold would block the keyboard path and add friction to a routine desk action.
- `start.sample-data` on s0: Counter holds real positions and orders; a sample row could be mistaken for a real trade, which the pattern's Avoid names.
- `search.autocomplete` on s14: Counter's filter narrows a 40-symbol blotter in place, the small set the pattern's Avoid names; the rows themselves are the suggestions.
- `search.typo-tolerance` on s14: Counter filters on exact tickers; a one-edit match on a four-letter ticker is a different instrument, which a trader must never be steered to.
- `undo.instead-of-confirm` on s60: Counter sends cancels to the exchange at once; a cancelled order cannot be restored, so an Undo would promise what the exchange does not offer.
- `form.draft-recovery-guard` on s39: A restored Counter order draft would carry a limit price from an older market; bringing it back after a reload is a risk, and the ticket is short enough to retype.
- `form.one-thing-per-page` on s39: Counter's ticket is expert, daily order entry, the case the pattern's Avoid names; one dense form is faster.
- `load.optimistic` on s57: An order sent from Counter's ticket goes to the exchange; showing it as placed before the server confirms would be a false done on money.
- `load.stale-while-revalidate` on s28: Counter shows live prices; a cached blotter painted as current would mislead a trader, the case the pattern's Avoid names.

**frequency**
- `feedback.press-scale` on s30: Counter's Send order is pressed with every order and has a keyboard shortcut; the gate keeps motion off it, and the pending state carries the acknowledgement instead.
- `feedback.press-scale` on s1: The watch star repeats 40 times down Counter's blotter and is keyboard-reached; a squish on a constant row control is noise.
- `feedback.confirm-on-control` on s30: Orders are sent many times a session on Counter's ticket and the ticket already has an inline status line (s54) beside the form for the outcome; a check on the button would repeat it.
- `feedback.selection-glide` on s15: Counter's All/Watched/Movers tabs have a keyboard shortcut; the keyboard path stays an instant jump, which is what they do now.
- `feedback.number-roll` on s21: Counter's net liq and day P&L are marked from live quotes and change more than once a second; rolling digits on them would never settle.
- `overlay.search-expand` on s14: Filtering the blotter is how a Counter trader finds a symbol; it is already an always-visible field, which is the right form for a frequent search.
- `nav.cross-document-transitions` on s0: Traders move between Counter's blotter, ticket and positions many times a session; the gate keeps page navigation instant.
- `gesture.hold-to-confirm` on s60: Cancelling a single working order is routine on Counter's open-orders table; a hold on each row Cancel would slow a trader every time.
- `start.contextual-tips` on s0: Counter's traders use it all session; tips on a blotter they read all day would be interruptions.

**withdrawn**
- `load.interaction-budget` on s0: Names Send order and the watch star.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.dark-rim-light`, `surface.hue-consistent-neutrals`, `surface.banding-avoidance`, `type.proximity-grouping`, `layout.container-queries`, `layout.logical-properties`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `start.permission-priming`, `form.save-status`, `table.differences-only`, `load.long-job-survives`, `overlay.side-panel-over-modal`, `overlay.selection-toolbar`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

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
- `type.line-height-by-size`: Every heading on Counter (Blotter, New order, LAST QUOTE) is a single short line; there is no multi-line heading or paragraph whose leading could be wrong.
- `type.tracking-by-size`: Counter's caps labels (RECENT FILLS, LAST QUOTE, NET LIQUIDATION) already read as letterspaced in the screenshots and there are no large display headings to tighten.
- `type.text-box-trim`: The Send order, Refresh and Cancel labels on Counter sit centred in the screenshots; there is no visibly low or high label to correct.
- `type.stable-weight`: Counter's All/Watched/Movers tabs and top nav mark selection with an underline and colour in the screenshots, not a weight change, so nothing shifts.
- `surface.alpha-borders`: Counter is one dark theme with one panel colour; its opaque --line borders do not sit over tinted sections, so they do not look pasted on in the screenshots.
- `i18n.locale-format`: Counter shows one consistent house number format across blotter, ticket and positions; for a trading desk a fixed desk format is a deliberate choice and nothing in the evidence shows readers in another locale.
- `motion.stage-focus-dim`: No screenshot shows Counter's cancel-all dialog open, so there is no evidence its backdrop is missing or too faint.
- `list.partial-update`: Counter's blotter filter and tabs run client-side over 40 rows and the count (40 of 40) updates in place; there is no full-page blank to fix.
- `table.inline-edit`: Counter's open orders table offers only Cancel; nothing in the evidence shows an order-amend endpoint that an inline price or quantity edit would call.
- `table.mobile-labels`: Counter is a desktop trading desk; nothing shows traders reaching the blotter on a phone.
- `search.zero-results`: No screen shows Counter's blotter with a filter that matched nothing, so there is no evidence the empty case is broken.
- `form.paste-friendly`: Nothing on Counter's ticket blocks paste (autocomplete_missing is 0 on every field) and no field takes a formatted identifier.
- `kbd.single-key-off-switch`: The evidence shows Counter has 48 shortcuts but not whether any are single printable keys; check that before adding a setting.
- `kbd.layout-aware`: Counter's venues (XLON, XPAR, XAMS) hint at traders on non-QWERTY layouts, but nothing shows whether its shortcuts match on event.code; check the registry first.

## Coverage

- Screens: u1 http://127.0.0.1:5202/index.html (driven), u2 http://127.0.0.1:5202/ticket.html (driven), u3 http://127.0.0.1:5202/positions.html (driven), u4 http://127.0.0.1:5202/ticket.html?sym=ALDN (driven), u5 http://127.0.0.1:5202/ticket.html?sym=BRKS (driven), u6 http://127.0.0.1:5202/ticket.html?sym=CALV (driven), u7 http://127.0.0.1:5202/ticket.html?sym=DRMT (driven), u8 http://127.0.0.1:5202/ticket.html?sym=ELMR (driven)
- Packets answered: 9; skipped: signature: no candidates
- Changed by the reviewer: s24 frequency occasional → constant (The Counter blotter is the screen a trader keeps open all session; quotes tick on it constantly.); s39 frequency occasional → frequent (Order entry on Counter's ticket is the core verb, used many times a day.); s30 frequency occasional → frequent (Send order is the ticket's submit, pressed with every order.); s14 frequency occasional → frequent (Filtering the 40-symbol blotter is how a trader finds a name quickly.)
- Assumptions: Nobody to ask; audience inferred from page content (blotter, ticket, positions, cancel-all). Touch dropped from input: a dense 9-column desk blotter is used on desktop with pointer and keyboard. Register kept utilitarian: dense trading data, no marketing surface.
- Scouting: skipped (--offline). Refute pass: not run.
- Requests held and aborted while probing: 8

## Offer

- Build first: type.tabular-nums (s24, s25). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
