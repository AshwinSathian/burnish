# burnish report: Blotter · Counter

Reviewed 2026-12-21 · 8 screen(s) · 233 surfaces · burnish 1

## Where it stands

*3 surface(s) were stated by the reviewer, not detected.*

Counter is a mature keyboard-driven trading desk that already gets the hard things right: row cursor, optimistic watch, tiered cancel guards, focus on the first ticket error. The upgrades are about the order ticket, the core verb: stop duplicate sends while the 350ms POST is in flight, name the order and its notional on the commit button, and make ticket validation and number entry forgiving. Around it, the blotter gets tabular figures, a sticky header and a URL-held view, loads degrade per panel with real error messages, and the 48 shortcuts get a help sheet and an off switch. No motion is added; the one tick flash gets a reduced-motion form.

Already there: 2 foundation, 1 feel, 9 flow, 0 signature.

First three moves: **type.tabular-nums** (s24); **surface.color-scheme** (s0); **feedback.instant-pending** (s57).

## House rules

- **motion.** Counter moves nothing a trader did not ask for: the price tick flash is the only animation, it goes static under reduced motion, and tabs, header figures, page hops and dialogs change instantly. *(from p3, r48, r49, r58, r50)* Check this rule: p3 fell in the refute pass.
- **feedback and messages.** Every send or failure is stated in words in the region it concerns (#ticket-status, #feed-status, #orders-status), naming the order or the data, never 'Something went wrong'. *(from p5, p14, p16, r46)*
- **forms.** The ticket stays one dense page; it checks fields as they are left, accepts grouped numbers, and shows side, size, symbol, price and notional before Ctrl+Enter. *(from p11, p12, p18, p19, r6)*
- **lists and data.** Numeric columns use tabular figures, headers stay visible, and rows never reorder on a tick; only an explicit header press sorts. *(from p1, p6, p21, r38)*
- **navigation and state.** The blotter view lives in the URL so Back and reload return to it; live prices are always refetched, never restored from a snapshot. *(from p17, p15, r41)*
- **loading.** Each panel loads and fails on its own; positions refresh in the background and say when they were marked. *(from p16, p15, r45, r57)*
- **keyboard.** Every action has a key, every key is listed in the ? sheet from aria-keyshortcuts, and character keys can be switched off. *(from p8, p9, p10, r44)*
- **emphasis.** Colour means side and direction only (--buy, --sell); nothing glows, lifts or decorates, and no signature flourish is spent. *(from p18, r31, r54)*

## Roadmap

### 1. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `table-figures` [none]
- Where: [public/blotter.js:3](public/blotter.js#L3) (u1 #blotter)
- Because: Counter's blotter Bid/Ask/Last/Chg cells rewrite every 400ms and the td.num columns lack tabular-nums (only .figure has it), so digits shift width while a trader scans prices; same for positions and orders numeric columns.
- Evidence: s24.tabular, s24.rows, p.purpose
- Cost: effort S; a11y: none; risk: check the system UI font's tnum glyphs
- Grade: C · tier foundation · refute: stands
- Verify: Watch the blotter for 10s: Last column digits stay fixed-width and decimal points align; computed font-variant-numeric on td.num is tabular-nums.

### 2. Declared colour scheme · adopt
- What: `surface.color-scheme`, form `single-scheme` [none]
- Where: [public/app.css:1](public/app.css#L1) (product)
- Because: Counter is dark-only but declares no colour scheme, so the Type/TIF select popups, the symbol datalist and the blotter scrollbar render light against the dark desk.
- Evidence: s0.color_scheme, s0.dark_theme
- Cost: effort S; a11y: none; risk: none
- Grade: V · tier foundation · refute: stands
- Verify: Open the Type select and symbol datalist on the ticket and scroll the blotter: popups and scrollbar are dark; :root computed color-scheme is dark.

### 3. Pending state on click · adopt
- What: `feedback.instant-pending`, form `busy-in-place` [none]
- Where: [public/ticket.html:21](public/ticket.html#L21) (u2 #ticket)
- Because: Counter's ticket POST waits 350ms with #send still live, so a second Ctrl+Enter during the wait sends a duplicate order; #send must go aria-busy and ignore activation until the order is accepted or rejected.
- Evidence: s57.pending_state, p.frequency
- Cost: effort S; a11y: use aria-disabled not disabled so focus stays; outcome already announced by #ticket-status; risk: must re-enable on rejection
- Grade: C · tier feel · refute: stands
- Verify: Press Ctrl+Enter twice within 300ms on the ticket: exactly one new order appears in Positions > Open orders.

### 4. Frozen header row and identifier column · adopt
- What: `table.frozen-header-id`, form `sticky-header` [none]
- Where: [public/blotter.js:3](public/blotter.js#L3) (u1 #blotter)
- Because: Counter's blotter scrolls 40 quotes inside #blotter-scroll and the Bid/Ask/Last header scrolls away with them, so a trader scanning the lower rows loses which column is Bid and which is Ask.
- Evidence: s24.frozen_header, s24.rows, p.purpose
- Cost: effort S; a11y: none; risk: th needs an opaque background (already --panel)
- Grade: V · tier flow · refute: stands
- Verify: Scroll the blotter to XLRT and below: the Symbol/Bid/Ask/Last header row stays at the top of the scroller.

### 5. Validate on leave, clear on fix · adopt
- What: `form.validation-timing`, form `blur-then-live` [none]
- Where: [public/ticket.html:21](public/ticket.html#L21) (u2 #ticket)
- Because: Counter's ticket checks symbol, quantity and price only on Send, and an error such as 'Whole number above zero' stays on screen after the trader fixes the quantity until the next send; validate on leave and clear on fix so the ticket is clean before Ctrl+Enter.
- Evidence: s39.validates_on, p.frequency, p.input
- Cost: effort S; a11y: messages already tied by aria-describedby; do not move focus on blur; risk: symbol check needs the known-symbol set loaded
- Grade: R · tier flow · refute: stands
- Verify: Type 0 in Quantity and Tab: the error appears; type 100: it clears without sending.

### 6. Accept any reasonable format · adopt
- What: `form.forgiving-formats`, form `normalise-on-blur` [none]
- Where: [public/ticket.html:46](public/ticket.html#L46) (u2 #limit)
- Because: Counter's quantity accepts '1,000' but its price field runs Number() on the raw text, so a pasted '1,204.50' fails as 'Enter a price above zero'; normalise grouping in both fields on blur and show the canonical value before send.
- Evidence: p.audience, p.input
- Cost: effort S; a11y: none; risk: never guess a decimal comma; show the normalised value so the trader sees what will be sent
- Grade: V · tier flow · refute: stands
- Verify: Paste 1,204.50 in Price and Tab: the field shows 1204.50 and the order sends at that price.

### 7. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: [public/blotter.js:5](public/blotter.js#L5) (u1 #feed-status)
- Because: Counter's blotter says only 'Something went wrong.' when its feed load fails, with no cause and no way back but a reload; say which data failed and offer Retry in #feed-status.
- Evidence: s27.error_generic, s27.error_retry
- Cost: effort S; a11y: #feed-status is already role=alert; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Stop the server, load the blotter: #feed-status names the failed request and shows Retry; restart and press Retry: quotes render.

### 8. Degrade by region, not by page · adopt
- What: `load.degraded-partial`, form `region-error` [none]
- Where: [public/blotter.js:110](public/blotter.js#L110) (product)
- Because: Counter's blotter loads quotes, positions, fills and account in one Promise.all, so a fills failure also blanks the quote board; load each region on its own and show the failure in the panel that failed.
- Evidence: p.purpose, s27.error_retry
- Cost: effort M; a11y: region messages in role=status; risk: Day P&L must say when positions are missing rather than show a partial total
- Grade: V · tier flow · depends on status.recoverable-error · refute: stands
- Verify: Make /api/fills return 500: quotes still render and tick; Recent fills shows its own error with Retry.

### 9. Show cached data, refresh in the background, say so · adopt
- What: `load.stale-while-revalidate`, form `quiet-refresh` [none]
- Where: [public/blotter.js:110](public/blotter.js#L110) (u3 body)
- Because: Counter's Positions page loads once and only R refreshes it, while marks and open orders change underneath; refresh in the background and keep resetting the existing 'Marked HH:MM:SS' label.
- Evidence: p.frequency, s90.load_ms
- Cost: effort S; a11y: do not announce each refresh; risk: do not re-render rows while a Cancel is in flight
- Grade: V · tier flow · refute: stands
- Verify: Leave Positions open 30s after sending an order from another tab: the order appears and the Marked time advances without pressing R.

### 10. Shortcut hints where the action lives · adopt
- What: `kbd.shortcut-hints`, form `help-sheet` [none]
- Where: [public/app.js:1](public/app.js#L1) (product)
- Because: Counter binds 48 shortcuts (J/K, B, S, W, /, R, Shift+X, Alt+1-3, Ctrl+Enter) but shows none of them anywhere; a ? sheet generated from the aria-keyshortcuts already on each control lets a new desk user learn them.
- Evidence: s0.shortcuts, s0.shortcut_help, p.input
- Cost: effort S; a11y: dialog with focus return; ? ignored while typing (reuse app.js typing()); risk: none
- Grade: V · tier flow · refute: stands
- Verify: Press ? on each page outside a field: a dialog lists that page's shortcuts read from aria-keyshortcuts; Escape closes it and focus returns.

### 11. Single-key shortcuts can be turned off · adopt
- What: `kbd.single-key-off-switch`, form `settings-toggle` [none]
- Where: [public/app.js:4](public/app.js#L4) (product)
- Because: Counter's B and S keys open a buy or sell ticket, W, R and 1-3 act from a window-level listener with no modifier, so a speech-input user or a stray key fires them; WCAG 2.1.4 needs a way to turn them off.
- Evidence: s0.shortcuts, p.input, p.audience
- Cost: effort S; a11y: meets 2.1.4; risk: keep modifier shortcuts (Alt+1-3, Ctrl+Enter, Shift+X) working when off
- Grade: V · tier flow · depends on kbd.shortcut-hints · refute: stands
- Verify: Turn character-key shortcuts off in the ? sheet, reload: pressing B on the blotter does nothing; Alt+2 still opens the ticket.

### 12. The URL holds the view state · adopt
- What: `nav.url-as-state`, form `push-per-change` [none]
- Where: [public/index.html:23](public/index.html#L23) (u1 #views)
- Because: Counter's blotter keeps its All/Watched/Movers tab and filter in JS only, so Enter to a ticket and Back lands on All with an empty filter; write the tab (pushed) and filter (replaced after a pause) to the query string.
- Evidence: s15.state_in_url, p.frequency
- Cost: effort S; a11y: none; risk: filter must use replaceState so Back is not flooded
- Grade: V · tier flow · refute: stands
- Verify: On Watched with filter 'gr', press Enter on a row then Back: the blotter shows Watched, filter 'gr'.

### 13. Zero-result recovery · adopt
- What: `search.zero-results`, form `relax-filters` [none]
- Where: [public/blotter.js:4](public/blotter.js#L4) (u1 #filter)
- Because: On Counter's Watched or Movers tab a typed ticker that is not in that view leaves an empty blotter and '0 of 40' with no hint that the tab hid it; the empty table should name the tab and offer 'Show in All'.
- Evidence: p.purpose, s24.rows
- Cost: effort S; a11y: announce via the existing #count text; risk: none
- Grade: R · tier flow · refute: stands
- Verify: On Watched, type BRKS (unwatched): the blotter shows 'BRKS is not in Watched' with a Show in All action that switches the tab and keeps the filter.

### 14. Layout-aware shortcuts · adopt
- What: `kbd.layout-aware`, form `letters-over-symbols` [none]
- Where: [public/blotter.js:76](public/blotter.js#L76) (product)
- Because: Counter trades XPAR names, so Paris desks on AZERTY are likely: there 1/2/3 for the blotter tabs and / for the filter need Shift, so e.key never matches; bind the tabs by event.code Digit1-3 and give the filter a letter alternative.
- Evidence: p.audience, s0.shortcuts
- Cost: effort S; a11y: none; risk: hints must show the same keys
- Grade: C · tier flow · support: keyboard-map limited (Chromium only), checked 2026-12-20 on webstatus.dev; fallback: show the US QWERTY key name · refute: stands
- Verify: With an AZERTY layout, pressing the 1/2/3 keys switches tabs and the filter shortcut focuses #filter.

## Off catalogue

### 1. The ticket's submit button states the order it will send and takes the side colo · adapt
- What: The ticket's submit button states the order it will send and takes the side colour, adapted: Button text rebuilt from the form on every input: 'Buy 100 ALDN @ 12.00 LMT', background --buy or --sell
- Where: [public/ticket.html:59](public/ticket.html#L59) (u2 #send)
- Because: Counter's Send order button reads the same for buy and sell, and B/S from the blotter and Alt+B/Alt+S flip the side by keyboard; naming side, size, symbol and price on the button lets a trader check the order where they commit it.
- Evidence: p.core_verbs, s30.shortcut, p.audience
- Cost: effort S; a11y: side stays in text, not colour alone; keep the accessible name equal to the visible label; risk: none
- Grade: J · tier flow · refute: stands
- Verify: Open ticket.html?sym=BRKS&side=sell, change qty to 250: the button reads 'Sell 250 BRKS @ <price> LMT' on --sell; Alt+B switches it to Buy on --buy.

- Avoid when: Labels so long they wrap; colour as the only side signal

### 2. Order notional and its share of buying power shown under the price before send · adapt
- What: Order notional and its share of buying power shown under the price before send, adapted: A muted line under Price: 'Notional 1,200.00 · 0.1% of buying power', using last price for Market
- Where: [public/ticket.html:21](public/ticket.html#L21) (u2 #ticket)
- Because: Counter's ticket shows quantity and price but never their product, so a fat-fingered extra zero on a 2,000-share ticket only shows after it reaches the exchange; the account's buyingPower is already fetched on every page.
- Evidence: p.purpose, p.core_verbs
- Cost: effort S; a11y: plain text tied to the form by aria-describedby on #send; risk: none
- Grade: J · tier flow · refute: stands
- Verify: Type 10000 in Quantity on ALDN at 12.00: the line reads 'Notional 120,000.00' with its buying-power share and turns --sell above an agreed threshold.

- Avoid when: Hiding it on Market orders; showing it only after send

### 3. One source for the header Day P&L across pages · adapt
- What: One source for the header Day P&L across pages, adapted: The blotter's locally ticked P&L and the server's /api/account value are reconciled to one figure the header shows on every page
- Where: [public/app.js:26](public/app.js#L26) (u1 #day-pnl)
- Because: Counter's blotter recomputes Day P&L from its own ticks (18,437.10 in the capture) while Ticket and Positions show the server's 18,342.10, so the header figure jumps when a trader changes page.
- Evidence: s22.live, p.purpose
- Cost: effort M; a11y: none; risk: needs the server to own marks
- Grade: J · tier flow · refute: stands
- Verify: Note Day P&L on the blotter, press Alt+3: Positions shows the same figure.

- Avoid when: Two pages showing different P&L for the same moment

### 4. Click a column header to sort the blotter, with aria-sort · adapt
- What: Click a column header to sort the blotter, with aria-sort, adapted: Header buttons sort by Chg % or Volume; rows keep their order between ticks until the header is pressed again
- Where: [public/blotter.js:3](public/blotter.js#L3) (u1 #blotter)
- Because: Counter's blotter lists 40 instruments in fixed alphabetical order and Movers is a fixed 2% cut; sorting by Chg % or Volume lets a trader find the biggest movers without scanning every row.
- Evidence: s24.rows, p.core_verbs
- Cost: effort S; a11y: buttons inside th with aria-sort; risk: the J/K cursor must follow the row, not the index
- Grade: J · tier flow · refute: stands
- Verify: Click Chg %: rows order by change descending and the th carries aria-sort; ticks do not reorder rows until clicked again.

- Avoid when: Re-sorting rows on every price tick under the cursor

## Already there

- `type.tracking-by-size` on s20 (p.register)
- `type.stable-weight` on s15 (s15.selection_indicator, p.register)
- `feedback.instant-pending` on s29 (s29.pending_state, s29.optimistic)
- `form.submit-stays-enabled` on s39, s100, s128, s156, s184, s212 (s39.disabled_until_valid, s100.disabled_until_valid, s128.disabled_until_valid, s156.disabled_until_valid, s184.disabled_until_valid, s212.disabled_until_valid)
- `form.autocomplete-tokens` on s31, s32, s33, s34, s35, s36, s37, s38, s92, s93, s94, s95, s96, s97, s98, s99, s120, s121, s122, s123, s124, s125, s126, s127, s148, s149, s150, s151, s152, s153, s154, s155, s176, s177, s178, s179, s180, s181, s182, s183, s204, s205, s206, s207, s208, s209, s210, s211 (s31.autocomplete_missing, s32.autocomplete_missing, s33.autocomplete_missing, s34.autocomplete_missing, s35.autocomplete_missing, s36.autocomplete_missing, s37.autocomplete_missing, s38.autocomplete_missing, s92.autocomplete_missing, s93.autocomplete_missing, s94.autocomplete_missing, s95.autocomplete_missing, s96.autocomplete_missing, s97.autocomplete_missing, s98.autocomplete_missing, s99.autocomplete_missing, s120.autocomplete_missing, s121.autocomplete_missing, s122.autocomplete_missing, s123.autocomplete_missing, s124.autocomplete_missing, s125.autocomplete_missing, s126.autocomplete_missing, s127.autocomplete_missing, s148.autocomplete_missing, s149.autocomplete_missing, s150.autocomplete_missing, s151.autocomplete_missing, s152.autocomplete_missing, s153.autocomplete_missing, s154.autocomplete_missing, s155.autocomplete_missing, s176.autocomplete_missing, s177.autocomplete_missing, s178.autocomplete_missing, s179.autocomplete_missing, s180.autocomplete_missing, s181.autocomplete_missing, s182.autocomplete_missing, s183.autocomplete_missing, s204.autocomplete_missing, s205.autocomplete_missing, s206.autocomplete_missing, s207.autocomplete_missing, s208.autocomplete_missing, s209.autocomplete_missing, s210.autocomplete_missing, s211.autocomplete_missing)
- `nav.real-links` on s16, s40, s73, s101, s129, s157, s185, s213 (s16.is_anchor, s40.is_anchor, s73.is_anchor, s101.is_anchor, s129.is_anchor, s157.is_anchor, s185.is_anchor, s213.is_anchor)
- `overlay.message-routing` on s27, s54, s56, s89, s115, s117, s143, s145, s171, s173, s199, s201, s227, s229 (s27.toast_errors, s54.toast_errors, s56.toast_errors, s89.toast_errors, s115.toast_errors, s117.toast_errors, s143.toast_errors, s145.toast_errors, s171.toast_errors, s173.toast_errors, s199.toast_errors, s201.toast_errors, s227.toast_errors, s229.toast_errors)
- `list.keyboard-navigation` on s233 (s0.shortcuts, p.input)
- `form.focus-first-error` on s39 (s39.validates_on)
- `form.paste-friendly` on s34 (s34.autocomplete_missing)
- `undo.tiered-guard` on s59 (s59.confirm, s60.confirm)
- `load.optimistic` on s29 (s29.optimistic, s29.pending_state)

## Considered and rejected

**cost-exceeds-gain**
- `type.hierarchy-roles` on s18: Counter is a dense trading desk at 13-15px; headings already split by weight and the muted caps level, and a bigger scale would cost blotter rows.
- `type.line-height-by-size` on s18: Counter has no multi-line headings or paragraphs; every label is one line at 13-15px with 1.4 leading and 24px rows.
- `type.three-text-levels` on s20: Counter uses two levels (--text, --muted) and its tables hold no metadata that needs a third; a third grey on the dark panel would sit close to the contrast floor.
- `type.text-box-trim` on s30: Counter's buttons are small text-only labels in the system font with no visible vertical offset in the screenshots.
- `layout.container-queries` on s0: Counter's panels never move between regions; the only narrow-width wrap is the header account strip, which is page layout answered by the viewport.
- `layout.input-capability-queries` on s0: Counter is a desktop desk tool; its four hover rules are row and link tints with no hover-revealed actions, so touch users lose nothing.
- `surface.dark-rim-light` on s88: Counter's only floating pane is the cancel-all dialog, already bordered with --line over a 50% black backdrop, opened rarely.
- `surface.alpha-borders` on s23: Counter has one panel colour on one background; opaque --line borders do not look pasted on anywhere.
- `surface.theme-color-chrome` on s0: Counter is used in desktop browsers on a desk, where theme-color does not tint the chrome.
- `surface.overscroll-canvas-match` on s0: Counter's header panel and page background are near the same dark tone; an overscroll band is barely distinguishable.
- `motion.tokens` on s0: Counter has one animation (the price tick flash); a token file for one duration is ceremony.
- `overlay.invoker-commands` on s88: Counter's cancel-all dialog writes the live order count into its title before opening, so script stays on that path anyway.
- `list.no-dead-zones` on s233: Counter's blotter rows are table rows with no gap between them, so there is no dead zone to fill.
- `form.customizable-select` on s35: Counter's Type and TIF selects hold three short options each and already take app colours; once color-scheme is dark the native popup matches.
- `nav.prerender-on-intent` on s0: Counter's ticket hop carries a different ?sym query per row and the page is a small static file on a local server; prerendering one URL would rarely match.
- `feedback.press-scale` on s30: Counter's Send order is mostly fired by Ctrl+Enter, where a press transform never shows; the pending state on #send carries the feedback that matters.
- `motion.top-layer-enter-exit` on s88: Counter's cancel-all dialog is an emergency action opened by Shift+X; an instant appearance is what that moment needs.
- `motion.stage-focus-dim` on s88: Counter's cancel-all dialog already dims the page with a static 50% black backdrop; fading it in adds nothing for a rare emergency dialog.
- `surface.press-elevation` on s30: Counter is a flat, shadowless desk tool and Send order is fired by keyboard far more than by mouse; a sink effect would never show on Ctrl+Enter.
- `list.partial-update` on s24: Counter filters the blotter in memory on every keystroke and swaps rows within a frame; there is no wait to style.
- `layout.actions-on-tab` on s0: Counter's panel actions (Refresh, Cancel all) sit in the toolbar row of each dense panel; pulling them onto the border costs height in a tool that wants rows.
- `table.saved-views` on s24: Counter's blotter has three fixed views and one filter; putting that state in the URL (nav.url-as-state) gives a bookmarkable view without a saved-views system.
- `table.columns-persisted` on s24: Counter's blotter has nine fixed columns that fit one desktop screen; a columns menu adds a control for nothing hidden.
- `table.inline-edit` on s87: Counter's open orders have no amend endpoint (server.mjs offers only create and delete); editing a working order in place would need a cancel-replace API first.
- `table.density-toggle` on s24: Counter's tables already run at 24px rows, the compact floor; a comfortable mode serves nobody on a desk.
- `table.virtualise-findable` on s24: Counter's blotter lists 40 instruments, under the size where virtualising pays.
- `table.paging-model` on s24: Counter's 40-row blotter is scanned whole and filtered in place; paging would split the price board.
- `table.mobile-labels` on s24: Counter is a desktop desk tool driven by keyboard; narrow-screen table stacking serves no one using it.
- `search.recents` on s14: Counter's filter queries are four-letter tickers typed in a second; recents save nothing.
- `kbd.command-palette` on s0: Counter has three pages and a handful of actions, each already on a key (/, Enter, B, S, Alt+1-3); a palette would duplicate them.
- `form.draft-recovery-guard` on s39: Counter's ticket is six prefilled fields rebuilt in seconds, and a trader leaves it after every order; a leave guard would fire on nearly every exit.
- `status.activity-history` on s0: Counter's Recent fills table is already its activity record for the session, and orders have no edits to version.
- `overlay.back-closes` on s88: Counter's only overlay is a rare desktop confirm dialog that Escape already closes.

**no-surface**
- `type.balance-pretty` on s18: Every Counter heading is one or two words on one line (Blotter, New order, Positions); nothing wraps.
- `overlay.toast-stack`: Named in survey v36, but no surface of the kind it needs was found or added.
- `list.multi-select-bulk`: Named in survey v29, but no surface of the kind it needs was found or added.

**conflict**
- `overlay.find-in-page-collapsed` on s15: Counter's All/Watched/Movers tabs are filtered data views of one table, which the block's Avoid excludes; the filter field already searches.
- `scroll.contain-inner` on s26: Counter's blotter scroller sits above Recent fills on the same page; carrying the wheel on to the fills when the blotter ends is the wanted behaviour, which the block's Avoid names.
- `feedback.confirm-on-control` on s30: Counter already confirms on the ticket: #ticket-status directly under Send order states 'Order N accepted: Buy 100 ALDN @ 12.00 LMT DAY', which carries more than a check on the button.
- `overlay.dialog-light-dismiss` on s88: Counter's only dialog confirms cancelling every working order; the block is for read-only modals, and a stray backdrop click must not count as either answer.
- `overlay.search-expand` on s14: Counter's blotter filter is already an always-visible field reached by /, which is the block's own always-visible form.
- `gesture.hold-to-confirm` on s59: Counter's Cancel all already opens a dialog naming the order count with Keep orders focused, and Shift+X needs a keyboard path a hold cannot give.
- `start.sample-data` on s0: Counter shows positions and orders, financial records where a sample row could be taken for real, which the block's Avoid excludes.
- `start.contextual-tips` on s0: Counter is used all session by desk traders, the expert case the block's Avoid names; tips would interrupt.
- `search.autocomplete` on s14: Counter's blotter filter narrows 40 rows in place on each keystroke, the small-set case the block's Avoid names.
- `search.scope` on s14: Counter's filter searches one entity, quotes, by symbol or name as its placeholder says; a scope control would be clutter.
- `search.typo-tolerance` on s14: Counter's filter matches exact tickers, where a one-edit match is a different instrument, which the block's Avoid names.
- `viz.comparison-context` on s231: Counter's positions tiles sit right above the 'Marked HH:MM:SS' line and are live operational figures, where the block's Avoid says a period delta does not fit.
- `form.one-thing-per-page` on s39: Counter's ticket is expert daily order entry, which the block's Avoid names; one dense page is faster.
- `undo.instead-of-confirm` on s60: Counter's cancels go to the exchange at once and lose queue place, the irreversible money case the block's Avoid names.
- `undo.soft-delete` on s60: A cancelled order in Counter is gone at the exchange; a trash view would promise a restore that cannot exist.
- `status.offline-queue` on s0: Counter sends orders to an exchange, where a queued write sent late is dangerous; the block's Avoid names trading.
- `load.optimistic` on s57: Counter's order send goes to an exchange and the server rejects bad tickets; showing it accepted before the reply is the false-done case the block's Avoid names.
- `nav.recents-pins` on s0: Counter's watch star and Watched tab already are pins for its 40 instruments.
- `nav.remember-last-choice` on s0: Counter's one repeated choice (ticket Type and TIF) is taken by form.smart-defaults last-used, and the blotter view goes in the URL.

**evidence-thin**
- `i18n.locale-format` on s21: Counter formats every figure with one shared en-GB formatter (app.js money/signed) for a single desk on London/Paris/Amsterdam venues; nothing shows readers in other locales.
- `feedback.anti-flicker-guard` on s28: Counter loads its tables once from a local API at page open; no spinner exists to flicker and none of the screenshots caught a loading state.
- `feedback.disabled-says-why` on s232: Counter disables Price for Market and Post only for non-limit types; a desk trader knows both rules, and nothing in the product suggests confusion.
- `load.skeleton-layout-true` on s28: Counter's tables fill from a local API at open and the scan caught no visible loading gap worth a skeleton.
- `load.wait-ladder` on s28: Counter's page loads come from a local API and no wait was observed long enough to need an indicator.
- `trust.export` on s0: Counter holds no account sign-up or personal data; its positions and fills mirror the desk's order system, which is where an export belongs.

**frequency**
- `feedback.selection-glide` on s15: Counter's All/Watched/Movers tabs switch by the 1/2/3 keys many times a session; the gate allows no motion on keyboard-reached surfaces.
- `feedback.number-roll` on s22: Counter's Day P&L in the header changes every 400ms tick on the blotter; rolling digits on a constant surface would never settle.
- `surface.scrollability-hints` on s26: Counter's blotter scroller is on screen all session; the gate allows no motion there, and the '40 of 40' count already says how many rows exist.
- `nav.cross-document-transitions` on s0: Counter switches pages with Alt+1/2/3 all session; a crossfade on every hop delays the screen a trader asked for.

**withdrawn**
- `load.interaction-budget` on s0: Duplicates p5 on the same send path; p5 states it concretely.

**refuted**
- `motion.reduced-motion-complete` on s0: The only animation in the product is the 600ms rise/fall background-colour fade on ticking cells (app.css:56-59), which has no travel, scale or parallax and is already the kind of non-moving fade the pattern names as its reduced-motion target.
- `form.smart-defaults` on s39: The ticket already prefills from context (symbol and side from the URL, price from the last quote), and silently carrying GTC onto later tickets is the costly unexamined default the Avoid rules out, because a forgotten GTC keeps an order working past the day.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.hue-consistent-neutrals`, `surface.banding-avoidance`, `type.proximity-grouping`, `layout.logical-properties`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `start.permission-priming`, `form.save-status`, `table.differences-only`, `load.long-job-survives`, `nav.peek-split-view`, `overlay.side-panel-over-modal`, `overlay.selection-toolbar`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

**deferred**
- `nav.back-restores` after nav.url-as-state: Counter's blotter holds live prices, so a restored snapshot must refetch; once the view lives in the URL, Back restores the view and the page reloads prices, which is what this block asks for here.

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
- `i18n.locale-format`: Counter formats every figure with one shared en-GB formatter (app.js money/signed) for a single desk on London/Paris/Amsterdam venues; nothing shows readers in other locales.
- `feedback.anti-flicker-guard`: Counter loads its tables once from a local API at page open; no spinner exists to flicker and none of the screenshots caught a loading state.
- `feedback.disabled-says-why`: Counter disables Price for Market and Post only for non-limit types; a desk trader knows both rules, and nothing in the product suggests confusion.
- `load.skeleton-layout-true`: Counter's tables fill from a local API at open and the scan caught no visible loading gap worth a skeleton.
- `load.wait-ladder`: Counter's page loads come from a local API and no wait was observed long enough to need an indicator.
- `trust.export`: Counter holds no account sign-up or personal data; its positions and fills mirror the desk's order system, which is where an export belongs.

## Coverage

- Screens: u1 http://127.0.0.1:5201/index.html (driven), u2 http://127.0.0.1:5201/ticket.html (driven), u3 http://127.0.0.1:5201/positions.html (driven), u4 http://127.0.0.1:5201/ticket.html?sym=ALDN (driven), u5 http://127.0.0.1:5201/ticket.html?sym=BRKS (driven), u6 http://127.0.0.1:5201/ticket.html?sym=CALV (driven), u7 http://127.0.0.1:5201/ticket.html?sym=DRMT (driven), u8 http://127.0.0.1:5201/ticket.html?sym=ELMR (driven)
- Packets answered: 10; skipped: signature: no candidates
- Changed by the reviewer: s24 frequency occasional → constant (The blotter quotes table ticks every 400ms (blotter.js tick) and is the screen a trader keeps open all session); s24 trigger pointer → both (J/K/Enter/B/S/W drive the blotter rows (aria-keyshortcuts on #blotter)); s26 frequency occasional → constant (Scroller wraps the always-open blotter); s30 frequency occasional → frequent (Sending an order is the core action, many times a session); s30 trigger keyboard → both (Ctrl+Enter submits the ticket from any field); s39 frequency occasional → frequent (The ticket is filled for every order); s39 trigger pointer → both (Ticket is keyboard-driven: Alt+B/Alt+S, Ctrl+Enter, Escape); s57 frequency occasional → frequent (POST /api/orders runs on every order sent); s1 frequency constant → frequent (Watch star toggled often while scanning); s1 trigger keyboard → both (W toggles watch on the cursor row); s14 frequency occasional → frequent (/ jumps into the symbol filter repeatedly); s14 trigger pointer → both (/ shortcut focuses the filter); s15 frequency occasional → frequent (1/2/3 switch All/Watched/Movers); s21 frequency occasional → constant (Account strip is on every page, all session); s22 frequency occasional → constant (Day P&L re-renders every tick on the blotter); s60 frequency occasional → frequent (Cancelling single working orders is routine on a desk); s58 frequency occasional → frequent (R refresh is the only way to update positions); s58 trigger keyboard → both (R key refreshes); s59 frequency occasional → rare (Cancel all is an emergency action); s59 trigger keyboard → both (Shift+X opens it)
- Assumptions: No .burnish.md and nobody to ask: audience is assumed to be desk traders using it all session on desktop Touch dropped from input: the dense blotter and keyboard map show a desktop tool Register utilitarian: signature budget 0 Data is a fake in-memory API; behaviour judged from the client code
- Scouting: skipped (--offline). Refute pass: {"stands":18,"falls":2,"unsure":0}.
- Requests held and aborted while probing: 8

## Offer

- Build first: type.tabular-nums (s24). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
