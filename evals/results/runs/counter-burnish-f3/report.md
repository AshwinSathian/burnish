# burnish report: Blotter · Counter

Reviewed 2026-12-21 · 8 screen(s) · 235 surfaces · burnish 1

## Where it stands

*5 surface(s) were stated by the reviewer, not detected.*

Counter is a dense, keyboard-driven order-entry and quote board. Its keyboard model, optimistic watchlist, tiered cancel guards and first-error focus are already right. The upgrades worth making are on the order path: stop duplicate sends during the 350ms POST, show what an order is worth against buying power before it goes, keep the ticket's quote live, and say which request failed instead of 'Something went wrong.' Below that: a pinned blotter header, tabular figures, focus-scoped single keys with a ? sheet, the ticket beside the blotter, and view state in the URL. No motion is added; the existing price flash gains a reduced-motion form.

Already there: 2 foundation, 3 feel, 9 flow, 0 signature.

First three moves: **type.tabular-nums** (s24); **surface.color-scheme** (s0); **feedback.instant-pending** (s57).

## House rules

- **motion.** Counter's only motion is the price flash on the blotter; it has a static reduced-motion form, and no other surface (tabs, header figures, dialogs, page changes) animates, because all of them are reached by key many times a session. *(from p3, r41, r45, r46, r49, r52, r53, r55)* Check this rule: p3 fell in the refute pass.
- **feedback and messages.** Every message says which request failed and what to do; order-path messages name the order id, and nothing claims an order is accepted before the server says so. *(from p5, p14, p21, p6, r44)*
- **forms.** The ticket stays one dense page; check fields on leave, keep Ctrl+Enter, show the order's value before it is sent, and never lose typed size or price to a stray Escape. *(from p12, p13, p17, p10, r39)*
- **lists and data.** Numbers in tables are tabular and right-aligned, headers stay in view, and totals appear only for columns that add up. *(from p1, p8, p11, p4, p7)* Check this rule: p11, p4 fell in the refute pass.
- **navigation and state.** Order entry happens beside the blotter, and the blotter's view and filter live in the URL. *(from p9, p15, p16)*
- **loading.** Live numbers carry an as-of time and say when they are stale; a failed call degrades only its own panel. *(from p20, p10, p21, r43, r54)*
- **keyboard.** Every action keeps its key, single-letter keys act only while their table or form has focus, and ? lists the keys for the page from the same attributes the code uses. *(from p18, p19, r40)*
- **emphasis.** No flourish anywhere: colour is reserved for buy/sell and up/down, and the signature budget is zero. *(from p2, r30, r31)*

## Roadmap

### 1. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `table-figures` [none]
- Where: [public/blotter.js:3](public/blotter.js#L3) (u1 #blotter)
- Because: Counter's blotter repaints Bid/Ask/Last every 400ms in proportional figures, so ticking prices change width and the decimal columns of the blotter, fills and positions tables do not line up digit for digit; only the header .figure outputs are tabular today.
- Evidence: s24.tabular, s24.rows, s25.tabular, p.purpose
- Cost: effort S; a11y: none; risk: check the system font's 1 and 7 under tnum
- Grade: C · tier foundation · refute: stands
- Verify: In the blotter, watch a price cell tick for 10s: its right edge and decimal point stay fixed; computed font-variant-numeric on td.num is tabular-nums.

### 2. Declared colour scheme · adopt
- What: `surface.color-scheme`, form `single-scheme` [none]
- Where: [public/app.css:1](public/app.css#L1) (product)
- Because: Counter is dark-only, yet without color-scheme its Type and Time-in-force select popups, the symbol datalist and the blotter scrollbar render in light scheme against the dark panels.
- Evidence: s0.color_scheme, s0.dark_theme
- Cost: effort S; a11y: none; risk: none
- Grade: V · tier foundation · refute: stands
- Verify: Open the Type select on Ticket and scroll the blotter: popup and scrollbar are dark; getComputedStyle(document.documentElement).colorScheme is 'dark'.

### 3. Pending state on click · adopt
- What: `feedback.instant-pending`, form `busy-in-place` [none]
- Where: [public/ticket.html:21](public/ticket.html#L21) (u2 #ticket)
- Because: Counter's ticket POSTs /api/orders with a 350ms server wait and nothing changes on Send; a second Ctrl+Enter in that window sends a duplicate order. Send should take aria-busy and ignore further submits until the response, keeping its label and width.
- Evidence: s57.pending_state, s57.optimistic, p.frequency
- Cost: effort S; a11y: 4.1.2 aria-busy/aria-disabled on #send; 4.1.3 outcome already announced by #ticket-status; risk: must re-enable on both accept and reject paths
- Grade: C · tier feel · refute: stands
- Verify: Press Ctrl+Enter twice quickly on Ticket: exactly one POST /api/orders is sent and one 'Order N accepted' line shows; #send has aria-busy=true during the request.

### 4. Disabled control says why · adopt
- What: `feedback.disabled-says-why`, form `inline-reason` [none]
- Where: [public/ticket.js:60](public/ticket.js#L60)
- Because: Counter's ticket greys out Post only (and Price) when Type is Market or Stop with no reason shown, so a trader who wants post-only cannot tell it is a limit-only flag.
- Evidence: p.input, p.traits
- Cost: effort S; a11y: 1.3.1 reason tied by aria-describedby; risk: none
- Grade: C · tier feel · refute: stands
- Verify: Set Type to Market: 'Limit orders only' appears beside Post only and is read with the switch by a screen reader.

### 5. Last row out, empty state in · adopt
- What: `list.empty-transition`, form `swap` [none]
- Where: [public/positions.js:28](public/positions.js#L28)
- Because: After Cancel all, Counter's Open orders table is left as a bare header row with no message; a utilitarian 'No open orders' line with a link to the Ticket replaces the last row at once, no entrance motion.
- Evidence: p.register
- Cost: effort S; a11y: 4.1.3 orders-status already announces the cancel; risk: none
- Grade: S · tier feel · refute: stands
- Verify: Cancel all orders on Positions: the orders table shows 'No open orders' with a Ticket link and no animation.

### 6. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: [public/blotter.js:5](public/blotter.js#L5) (u1 #feed-status)
- Because: When any of Counter's four start-up requests fails, the blotter shows only 'Something went wrong.' and no quotes, with no retry; the trader cannot tell whether the quote feed or the account call failed. The ticket says 'No quote for this symbol' even when the request itself failed (s56).
- Evidence: s27.error_generic, s27.error_retry, s56.error_generic
- Cost: effort S; a11y: 4.1.3 #feed-status already role=alert; Retry is a real button; risk: pair with load.degraded-partial so one failed call does not blank the board
- Grade: V · tier flow · refute: stands
- Verify: Block /api/fills in devtools and load the blotter: quotes render, the fills panel says 'Could not load recent fills' with Retry, and Retry fills it once unblocked.

### 7. Degrade by region, not by page · adopt
- What: `load.degraded-partial`, form `region-error` [none]
- Where: [public/blotter.js:108](public/blotter.js#L108) (product)
- Because: Counter's blotter loads quotes, positions, fills and account in one Promise.all, so a failure of the Recent fills call blanks the whole quote board; the quote table should render on its own and the failed panel say so with Retry.
- Evidence: s27.error_generic, s27.error_retry, p.purpose
- Cost: effort S; a11y: 4.1.3 each region's error in its own status line; risk: Day P&L depends on positions; when positions fail, say the figure is the server's and not live
- Grade: V · tier flow · depends on status.recoverable-error · refute: stands
- Verify: Block /api/fills: the quote table loads and ticks, Recent fills shows its own error with Retry.

### 8. Frozen header row and identifier column · adopt
- What: `table.frozen-header-id`, form `sticky-header` [none]
- Where: [public/blotter.js:3](public/blotter.js#L3) (u1 #blotter)
- Because: Counter's blotter scrolls 40 rows inside #blotter-scroll and its Bid/Ask/Last/Chg % header scrolls away, so a trader reading NVLE at the bottom has three near-identical price columns with no labels; the Symbol column already sits first and the table fits the width, so only the header row needs pinning.
- Evidence: s24.frozen_header, s24.rows, p.platforms
- Cost: effort S; a11y: none; header stays a real thead; risk: th needs an opaque --panel background so ticking cells do not show through
- Grade: V · tier flow · refute: stands
- Verify: Scroll the blotter to the last row: the Symbol..Volume header stays at the top of the scroller and price flashes do not paint over it.

### 9. Keep drafts, warn before losing them · adapt
- What: `form.draft-recovery-guard`, form `local-draft` [none], adapted: no storage: Escape that clears a changed ticket keeps the cleared values in memory and the status line offers 'Ticket cleared · Restore' until the next edit; Escape inside the Symbol field only closes its suggestion list.
- Where: [public/ticket.html:21](public/ticket.html#L21) (u2 #ticket)
- Because: Counter's ticket listens for Escape on the whole window and resets every field, so pressing Escape to dismiss the symbol datalist or the Type select wipes a typed size and price with no way back.
- Evidence: p.input, p.frequency
- Cost: effort S; a11y: 4.1.3 the Restore offer is announced by #ticket-status; risk: keep Escape-to-clear fast for traders who rely on it
- Grade: V · tier flow · refute: stands
- Verify: Type quantity 2500 and price 12.34, press Escape: fields clear and 'Ticket cleared · Restore' appears; Restore brings both values back.

### 10. Validate on leave, clear on fix · adopt
- What: `form.validation-timing`, form `blur-then-live` [none]
- Where: [public/ticket.html:21](public/ticket.html#L21) (u2 #ticket)
- Because: Counter's ticket checks the symbol, quantity and price only on Send, so a trader who types an unlisted ticker or '1OO' learns of it only after Ctrl+Enter, mid-order; checking on leave (symbol against the listed set already loaded for the datalist) and clearing as soon as it is fixed puts the error where the typing happened.
- Evidence: s39.validates_on, p.frequency, p.input
- Cost: effort S; a11y: 3.3.1 errors stay tied by aria-describedby; no focus moves on blur; risk: do not flag an untouched empty Price on first pass
- Grade: R · tier flow · refute: stands
- Verify: Type ZZZZ in Symbol and Tab: 'ZZZZ is not a listed symbol' appears; correct it to ALDN: the message clears without submitting.

### 11. Single-key shortcuts can be turned off · adopt
- What: `kbd.single-key-off-switch`, form `focus-scoped` [none]
- Where: [public/blotter.js:70](public/blotter.js#L70) (product)
- Because: Counter's blotter binds J, K, W, B, S, 1-3 and / on the whole window, and Positions binds R; a speech-input user saying a word that starts with 's' or 'b' while on the blotter can open a sell or buy ticket. Scoping the row keys to when the blotter table has focus keeps the trader's flow and meets the requirement.
- Evidence: s0.shortcuts, p.input
- Cost: effort S; a11y: 2.1.4; risk: the table must take focus on load and after the filter's Escape, so J/K still work at once
- Grade: V · tier flow · refute: stands
- Verify: Focus the page header (not the table) and press S: nothing happens; click a row or press Escape from the filter, then S opens the sell ticket for the cursor row.

### 12. Shortcut hints where the action lives · adopt
- What: `kbd.shortcut-hints`, form `help-sheet` [none]
- Where: [public/app.js:8](public/app.js#L8) (product)
- Because: Counter is built to be driven by keys (48 registered: J/K, B/S, W, /, 1-3, Alt+1..3, Ctrl+Enter, Shift+X, R) but none is shown anywhere on screen; they live only in aria-keyshortcuts. A ? sheet generated from those same attributes, plus the key in each control's title, lets a new trader find them.
- Evidence: s0.shortcuts, s0.shortcut_help, p.input, p.audience
- Cost: effort S; a11y: 2.1.1 sheet is a dialog with focus return; ? ignored while typing (reuse typing() from app.js); risk: generate from aria-keyshortcuts so the list cannot drift
- Grade: V · tier flow · refute: stands
- Verify: Press ? on the blotter: a dialog lists J/K, Enter, B, S, W, /, 1-3 and Alt+1..3 for that page; ? typed in the filter types a character instead.

### 13. Side panel for row detail · adopt
- What: `overlay.side-panel-over-modal`, form `side-panel` [none]
- Where: [public/blotter.js:3](public/blotter.js#L3) (u1 #blotter)
- Because: Counter sends every order by leaving the blotter: Enter/B/S load ticket.html, so the live quote board disappears while the trader types size and price, and Back reloads the blotter from scratch. A ticket panel at the blotter's inline end, filled from the cursor row, keeps the quotes visible and the J/K cursor in place.
- Evidence: s24.rows, s24.state_in_url, p.frequency, p.core_verbs
- Cost: effort L; a11y: 2.4.3 focus moves into the panel on B/S/Enter and returns to the row on Escape; 4.1.2 panel labelled by the ticket heading; risk: ticket.js assumes its own page; the standalone ticket.html must keep working as the full-route form
- Grade: V · tier flow · refute: unsure
- Verify: On the blotter press B on ALDN: the ticket opens beside the table with ALDN and Buy set, quotes keep ticking, Escape returns focus to the ALDN row.

### 14. The URL holds the view state · adopt
- What: `nav.url-as-state`, form `push-per-change` [none]
- Where: [public/index.html:23](public/index.html#L23) (u1 #views)
- Because: Counter's blotter keeps its All/Watched/Movers tab and filter only in memory, so reloading or coming Back from the ticket always lands on All with an empty filter; the tab belongs in ?view= (pushed) and the filter in ?q= (replaced).
- Evidence: s15.state_in_url, s24.state_in_url, p.frequency
- Cost: effort S; a11y: none; risk: replace, do not push, on each filter keystroke
- Grade: V · tier flow · refute: stands
- Verify: Choose Watched and type 'gr', reload: Watched is selected and the filter shows 'gr'.

### 15. Show cached data, refresh in the background, say so · adopt
- What: `load.stale-while-revalidate`, form `timestamp` [none]
- Where: [public/blotter.js:110](public/blotter.js#L110) (u1 body)
- Because: Counter's blotter fetches quotes once and then moves prices locally every 400ms, with no time on screen; the board never says how old its last real snapshot is, and the header Day P&L it recomputes drifts from the server figure shown on Ticket and Positions. A 'Quotes as of 11:58:15' marker in the blotter toolbar, turning to a stale warning past a set age, tells the trader what the numbers rest on.
- Evidence: s28.load_ms, p.frequency, p.core_verbs
- Cost: effort S; a11y: 4.1.3 announce only the change to stale, not every tick; risk: needs a refresh of the snapshot to mean anything; today the app never refetches
- Grade: V · tier flow · refute: unsure
- Verify: Load the blotter: the toolbar shows 'Quotes as of HH:MM:SS'; with the API stopped for longer than the threshold, it reads as stale.

### 16. Export your data · adopt
- What: `trust.export`, form `per-view-csv` [none]
- Where: [public/positions.html:30](public/positions.html#L30) (product)
- Because: Counter's positions and open orders exist only on screen; a trader reconciling against a broker statement has to retype twelve rows. A CSV of the positions table, with the Marked time in the file name, covers the everyday case.
- Evidence: p.traits, p.audience
- Cost: effort S; a11y: none; a real button in the Positions toolbar; risk: values must be raw numbers, not en-GB formatted strings
- Grade: LAW · tier flow · refute: stands
- Verify: Press Export on Positions: a CSV downloads with 12 rows and the same quantities and marks as the table.

## Off catalogue

### 1. The ticket's Last quote panel keeps updating while the ticket is open and shows  · adapt
- What: The ticket's Last quote panel keeps updating while the ticket is open and shows its age, and the Price field says when it was seeded from a quote that has since moved., adapted: polled refresh with an age marker; no streaming feed exists in the API
- Where: u2 section:nth-of-type(2)
- Because: Counter's ticket fetches the quote once on load and never again, yet it seeds the limit Price from that Last and keeps showing 'Last quote' with a fixed As-of time; a trader who leaves the ticket open sends against a price that may be minutes old.
- Evidence: s50.live, s49.live, p.core_verbs
- Cost: effort S; a11y: 4.1.3 do not announce each tick; announce only the stale state; risk: poll stops when document.hidden
- Grade: J · tier flow · refute: stands
- Verify: Open Ticket, wait 30s: Bid/Ask/Last and As of change; the Price field keeps what was typed.

- Avoid when: Overwriting a price the trader typed; flashing or animating the quote on every update.

### 2. The ticket shows the order's value (quantity x price, or x last for market) next · adapt
- What: The ticket shows the order's value (quantity x price, or x last for market) next to Send, with its share of buying power, and asks for a second Ctrl+Enter when the value exceeds a set share., adapted: inline value line plus a two-press guard above a threshold, no modal
- Where: [public/ticket.html:21](public/ticket.html#L21) (u2 #ticket)
- Because: Counter's ticket sends a 100,000-share typo as readily as 100 and never shows what the order is worth, although /api/account already returns buying power; the trader sees size and price but not their product.
- Evidence: s39.validates_on, p.core_verbs, p.frequency
- Cost: effort M; a11y: 4.1.3 the warning is announced; 1.4.1 warning text, not colour alone; risk: threshold needs a sensible default the owner sets
- Grade: J · tier flow · refute: stands
- Verify: Enter qty 100000 at 12.00 on ALDN: the line reads 'Value 1,200,000.00 · 99.6% of buying power' as a warning, and the first Ctrl+Enter does not POST.

- Avoid when: A confirm dialog on every order; blocking orders the trader meant; colour as the only signal.

## Already there

- `type.stable-weight` on s15 (s15.selection_indicator, s15.count_in_container)
- `i18n.locale-format` on s21 (s21.tabular, s21.live)
- `feedback.instant-pending` on s29 (s29.pending_state, s29.optimistic)
- `overlay.search-expand` on s14 (s14.shortcut, p.core_verbs)
- `gesture.hold-to-confirm` on s59 (s59.confirm, s59.restore_path)
- `form.submit-stays-enabled` on s39, s100, s128, s156, s184, s212 (s39.disabled_until_valid, s100.disabled_until_valid, s128.disabled_until_valid, s156.disabled_until_valid, s184.disabled_until_valid, s212.disabled_until_valid)
- `form.autocomplete-tokens` on s31, s32, s33, s34, s35, s36, s37, s38, s92, s93, s94, s95, s96, s97, s98, s99, s120, s121, s122, s123, s124, s125, s126, s127, s148, s149, s150, s151, s152, s153, s154, s155, s176, s177, s178, s179, s180, s181, s182, s183, s204, s205, s206, s207, s208, s209, s210, s211 (s31.autocomplete_missing, s32.autocomplete_missing, s33.autocomplete_missing, s34.autocomplete_missing, s35.autocomplete_missing, s36.autocomplete_missing, s37.autocomplete_missing, s38.autocomplete_missing, s92.autocomplete_missing, s93.autocomplete_missing, s94.autocomplete_missing, s95.autocomplete_missing, s96.autocomplete_missing, s97.autocomplete_missing, s98.autocomplete_missing, s99.autocomplete_missing, s120.autocomplete_missing, s121.autocomplete_missing, s122.autocomplete_missing, s123.autocomplete_missing, s124.autocomplete_missing, s125.autocomplete_missing, s126.autocomplete_missing, s127.autocomplete_missing, s148.autocomplete_missing, s149.autocomplete_missing, s150.autocomplete_missing, s151.autocomplete_missing, s152.autocomplete_missing, s153.autocomplete_missing, s154.autocomplete_missing, s155.autocomplete_missing, s176.autocomplete_missing, s177.autocomplete_missing, s178.autocomplete_missing, s179.autocomplete_missing, s180.autocomplete_missing, s181.autocomplete_missing, s182.autocomplete_missing, s183.autocomplete_missing, s204.autocomplete_missing, s205.autocomplete_missing, s206.autocomplete_missing, s207.autocomplete_missing, s208.autocomplete_missing, s209.autocomplete_missing, s210.autocomplete_missing, s211.autocomplete_missing)
- `nav.real-links` on s16, s40, s73, s101, s129, s157, s185, s213 (s16.is_anchor, s40.is_anchor, s73.is_anchor, s101.is_anchor, s129.is_anchor, s157.is_anchor, s185.is_anchor, s213.is_anchor)
- `overlay.message-routing` on s27, s54, s56, s89, s115, s117, s143, s145, s171, s173, s199, s201, s227, s229 (s27.toast_errors, s54.toast_errors, s56.toast_errors, s89.toast_errors, s115.toast_errors, s117.toast_errors, s143.toast_errors, s145.toast_errors, s171.toast_errors, s173.toast_errors, s199.toast_errors, s201.toast_errors, s227.toast_errors, s229.toast_errors)
- `list.keyboard-navigation` on s234 (s0.shortcuts, p.input)
- `form.focus-first-error` on s39 (s39.validates_on)
- `form.smart-defaults` on s39 (p.frequency, p.purpose)
- `undo.tiered-guard` on s59 (s59.confirm, s60.confirm, s59.restore_path)
- `load.optimistic` on s29 (s29.optimistic, s29.pending_state)

## Considered and rejected

**cost-exceeds-gain**
- `type.hierarchy-roles` on s18: Counter is a dense trading tool; its headings already split by weight at 15px/13px (Blotter title vs caps section labels) and a bigger display size would cost blotter rows.
- `type.line-height-by-size` on s18: Counter's headings are single-line 13-15px labels on one 1.4 leading; no multi-line heading or reading text exists to retune.
- `type.tracking-by-size` on s20: Counter's caps labels (RECENT FILLS, LAST QUOTE) already carry +0.04em and no heading reaches 32px, so there is nothing to tighten.
- `type.three-text-levels` on s20: Counter uses two levels (--text, --muted) and its metadata (venue, labels) already sits in --muted; a third level would only add a grey near the disabled look in a dark dense table.
- `type.text-box-trim` on s30: Counter's buttons use the system font with even metrics and labels sit centred in the screenshots; trimming risks shrinking the 24px-row controls.
- `layout.input-capability-queries` on s0: Counter is a desktop keyboard-and-pointer tool; its four hover rules are row and link tints with no hover-revealed action, so touch hover leaves nothing hidden.
- `surface.dark-rim-light` on s88: Counter's one dialog, Cancel all, already has a --line border over a 50% black backdrop, so its edge reads against the dimmed positions page.
- `surface.alpha-borders` on s23: Counter has one panel colour on one background and no tinted sections or accents behind borders, so the opaque --line border never sits over colour.
- `surface.theme-color-chrome` on s0: Counter is a desktop trading tool, not an installed mobile PWA; the desktop browser bar ignores theme-color.
- `surface.overscroll-canvas-match` on s0: Counter's header (--panel) and page (--bg) are near-identical dark tones, so a desktop trackpad bounce shows no visible band.
- `motion.tokens` on s0: Counter has one animation in total (the 600ms price flash); a token file for one value is ceremony.
- `form.customizable-select` on s35: Counter's Type and Time-in-force selects hold three plain-text options and already take the app's colours; once color-scheme: dark is declared the popup matches, so base-select adds nothing the ticket needs.
- `nav.prerender-on-intent` on s0: Counter's pages are a few kilobytes of static HTML served from the same box; the ticket opens instantly from Enter/B/S already, and prerendering on hover would not touch the keyboard path traders use.
- `feedback.confirm-on-control` on s30: Counter already confirms every order in the #ticket-status line beside Send with the order id, side, size, price, type and TIF; a check on the button would repeat it on a frequent action.
- `list.partial-update` on s24: Counter filters 40 quotes in memory with no network call, well under 100ms, so the swap form is already what happens.
- `motion.top-layer-enter-exit` on s88: Counter's only dialog is the Cancel all confirmation, opened rarely by Shift+X or click in a utilitarian tool; an instant open suits it.
- `motion.stage-focus-dim` on s88: Counter's Cancel all dialog already dims the positions page with a static 50% black backdrop; a fade adds motion with no new meaning.
- `load.skeleton-layout-true` on s28: Counter's pages paint their real table headers at once and fill from a local API; a skeleton would flash on loads people barely see.
- `list.multi-select-bulk` on s234: Counter's blotter has no batch action on quotes beyond watching, which is one W per row; selection mode would add a second cursor to a J/K-driven board.
- `table.saved-views` on s24: Counter's blotter holds 40 symbols and its All/Watched/Movers tabs plus the / filter already cover the slices a trader switches between.
- `table.columns-persisted` on s24: Counter's blotter has eight columns that fit a desktop width with room to spare (see the wide Name column in the screenshot); there is nothing to hide for space.
- `table.density-toggle` on s24: Counter is already set at a single compact 24px row for traders; a comfortable mode has no audience here.
- `table.virtualise-findable` on s24: Counter's blotter has 40 rows; virtualising would only complicate the per-tick row lookups.
- `table.paging-model` on s24: Counter shows all 40 quotes in one scroller with a 'N of 40' count, which is the right model for a watchlist.
- `table.mobile-labels` on s24: Counter is a desktop keyboard-driven trading tool; nobody enters orders from the phone layout, and the phone screenshot still shows every column label.
- `search.autocomplete` on s14: Counter's blotter filter narrows the table itself as you type by symbol or name; the table is the suggestion list.
- `search.recents` on s14: Counter's filter covers 40 four-letter tickers; retyping one is faster than picking from a recents list, and Watched already holds the repeat symbols.
- `search.scope` on s14: Counter's filter placeholder already states 'symbol or name' and the active tab shows which set it filters.
- `overlay.back-closes` on s88: Counter's Cancel all dialog is a desktop confirmation closed by Escape or Keep orders; nobody reaches it as a new view.
- `form.paste-friendly` on s34: Counter's ticket blocks no paste and quantity already strips commas and spaces before checking.
- `status.activity-history` on s0: Counter is single-user and already lists today's fills; an audit timeline has no reader here.
- `nav.recents-pins` on s0: Counter's Watched tab is already the trader's pinned list over 40 symbols.
- `nav.remember-last-choice` on s0: Once Counter's blotter view lives in the URL, a bookmarked or reopened tab keeps it; a second remembered preference would compete with the URL.
- `viz.comparison-context` on s231: Counter's account tiles are live inventory figures (net liq, buying power, open count) with their basis already stated under each ('At 2x margin', 'Against average cost') and a Marked time beside the table.
- `kbd.command-palette` on s0: Counter has three pages and about a dozen actions, each already on a key (Alt+1..3, /, J/K, B/S, Ctrl+Enter, Shift+X); jumping to a symbol is / then Enter. A palette would be a second route to the same few commands.

**no-surface**
- `type.balance-pretty` on s18: Every Counter heading is a one-line toolbar label (Blotter, New order, Positions); nothing wraps.
- `overlay.find-in-page-collapsed` on s15: Counter's All/Watched/Movers tabs filter one quotes table rather than hiding text panels; there is no collapsed text for find to reach.
- `ai.plan-approve`: Named in survey v40, but no surface of the kind it needs was found or added.
- `start.sample-data` on s0: Counter always opens on a populated quote board and account; there is no empty first-run state.
- `list.drag-selection-stack` on s234: Counter's blotter has no multi-select and no drag; there is no gathered selection to decorate.

**conflict**
- `overlay.invoker-commands` on s88: Counter's Cancel all button rewrites the dialog title with the live order count before showModal(), so it needs its click handler anyway.
- `feedback.press-scale` on s30: Counter's Send order is fired by Ctrl+Enter on most orders and the watch stars repeat 40 to a column; the gate keeps keyboard-reached and repeated controls free of press motion.
- `feedback.press-scale` on s1: Counter's watch star is one of 40 in the blotter column and is toggled with W from the keyboard.
- `feedback.selection-glide` on s15: Counter's All/Watched/Movers tabs are switched with 1/2/3 many times a session; the keyboard path stays instant.
- `list.remove-collapse-undo` on s233: Counter's order cancels go to the exchange at once and cannot be brought back (its own dialog copy says so), so an Undo would promise something the product cannot do.
- `overlay.dialog-light-dismiss` on s88: Counter's only dialog is a destructive Cancel all confirmation, where leaving must be an explicit Keep orders.
- `surface.press-elevation` on s30: Counter's flat dark UI has no raised controls, and Send is pressed by Ctrl+Enter on most orders.
- `layout.actions-on-tab` on s0: Counter's pages hold several panels each (blotter and fills, positions and orders), and their actions (Refresh, Cancel all) sit in each panel's own toolbar.
- `gesture.hold-to-confirm` on s60: Counter's single-order Cancel is a routine action in a daily trading tool, used pointer-first in the orders table; a hold would be friction on every cancel and a timing barrier for keyboard users.
- `start.teaching-empty` on s233: Counter's empty Open orders table is covered by the list.empty-transition swap row ('No open orders' with a Ticket link); a second empty-state treatment would duplicate it.
- `start.contextual-tips` on s0: Counter's real gap is invisible keyboard shortcuts, which kbd.shortcut-hints covers at the controls themselves; tips would repeat it.
- `search.typo-tolerance` on s14: Counter filters exchange tickers, where silently matching a near ticker would point a trader at a different instrument.
- `form.forgiving-formats` on s34: Counter's quantity already accepts '2,500' and '2 500'; going further to 1k/1m shorthand on order size makes a one-letter slip a thousand-fold order.
- `form.one-thing-per-page` on s39: Counter's ticket is expert daily order entry, which the block itself says stays one dense page.
- `undo.instead-of-confirm` on s60: Counter's cancels go to the exchange at once and cannot be undone; an Undo would promise a restore the API does not have.
- `undo.soft-delete` on s60: A cancelled exchange order cannot sit in a trash; Counter would have to re-enter it as a new order at the back of the queue.
- `status.offline-queue` on s0: Counter sends orders against live prices; queuing them offline is exactly the staleness the block warns against for trading.
- `nav.back-restores` on s0: With the view in Counter's URL (nav.url-as-state) and the ticket beside the blotter (overlay.side-panel-over-modal), Back no longer leaves the blotter for an order; a restored price snapshot would also mislead on a live board.
- `nav.peek-split-view` on s235: Counter's blotter-plus-ticket split is already proposed as overlay.side-panel-over-modal on s24; this is the same change.
- `load.optimistic` on s57: Counter's order send goes to the exchange and is irreversible; showing 'accepted' before the server does would be a false confirmation.

**native-does-it**
- `list.no-dead-zones` on s234: Counter's blotter rows are table rows with collapsed borders and no gap, so hover and click already cover every pixel between rows.

**evidence-thin**
- `load.interaction-budget` on s0: Counter's J/K and filter handlers rebuild at most 40 rows of plain DOM; nothing measured or seen in the screens lags. The one real latency, the 350ms order POST, is covered by feedback.instant-pending on Send.
- `feedback.anti-flicker-guard` on s28: Counter shows no loading indicator at all; its pages render table headers and '–' placeholders and fill from a local API, so there is no spinner to guard.
- `table.inline-edit` on s87: Amending a working order's price in the Open orders table would suit Counter, but its API has no amend endpoint, only cancel and new; the proposal would invent a capability.
- `search.zero-results` on s14: Counter's blotter shows '0 of 40' beside the field on no match and the set is 40 tickers; nothing seen suggests traders get stuck there.
- `kbd.layout-aware` on s0: Counter formats for en-GB and its letter shortcuts are matched by e.key on the blotter; nothing says its traders use non-QWERTY layouts.
- `load.wait-ladder` on s28: Counter loads from a local API with no indicator and no wait long enough in the screens to choose one for.

**frequency**
- `feedback.number-roll` on s22: Counter's header Day P&L repaints every 400ms on the blotter; rolling digits at that rate is constant motion and would show values in transit.
- `surface.scrollability-hints` on s26: Counter's blotter scroller is the constant surface repainting every 400ms; edge shadows that toggle with scroll would add motion there, and the row count '40 of 40' already says there is more.
- `nav.cross-document-transitions` on s0: Counter's pages are switched with Alt+1..3 and Enter/B/S many times a session; page transitions on those keyboard hops would slow the trader.

**refuted**
- `motion.reduced-motion-complete` on s0: The only animation is the 600 ms background-tint fade on ticking price cells, which has no movement or travel and is the tick's feedback, so nothing here matches the motion this pattern removes.
- `scroll.contain-inner` on s26: The blotter scroller is a table region on a page whose only other content is the Recent fills panel below it, so letting the wheel carry on to the page at the table's end is the expected chaining the Avoid protects, and nothing overlays the page.
- `off-catalogue` on s86: The Unrealised P&L tile directly above the table already shows the summed unrealised figure (the Verify step only checks the footer against it), so the footer mostly repeats what the page already does another way.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.hue-consistent-neutrals`, `surface.banding-avoidance`, `type.proximity-grouping`, `layout.container-queries`, `layout.logical-properties`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `start.permission-priming`, `form.save-status`, `table.differences-only`, `load.long-job-survives`, `overlay.selection-toolbar`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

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
- `load.interaction-budget`: Counter's J/K and filter handlers rebuild at most 40 rows of plain DOM; nothing measured or seen in the screens lags. The one real latency, the 350ms order POST, is covered by feedback.instant-pending on Send.
- `feedback.anti-flicker-guard`: Counter shows no loading indicator at all; its pages render table headers and '–' placeholders and fill from a local API, so there is no spinner to guard.
- `table.inline-edit`: Amending a working order's price in the Open orders table would suit Counter, but its API has no amend endpoint, only cancel and new; the proposal would invent a capability.
- `search.zero-results`: Counter's blotter shows '0 of 40' beside the field on no match and the set is 40 tickers; nothing seen suggests traders get stuck there.
- `kbd.layout-aware`: Counter formats for en-GB and its letter shortcuts are matched by e.key on the blotter; nothing says its traders use non-QWERTY layouts.
- `load.wait-ladder`: Counter loads from a local API with no indicator and no wait long enough in the screens to choose one for.

## Coverage

- Screens: u1 http://127.0.0.1:5203/index.html (driven), u2 http://127.0.0.1:5203/ticket.html (driven), u3 http://127.0.0.1:5203/positions.html (driven), u4 http://127.0.0.1:5203/ticket.html?sym=ALDN (driven), u5 http://127.0.0.1:5203/ticket.html?sym=BRKS (driven), u6 http://127.0.0.1:5203/ticket.html?sym=CALV (driven), u7 http://127.0.0.1:5203/ticket.html?sym=DRMT (driven), u8 http://127.0.0.1:5203/ticket.html?sym=ELMR (driven)
- Packets answered: 12
- Changed by the reviewer: s24 frequency occasional → constant (The blotter is the home screen kept open all session; prices repaint every 400ms (public/blotter.js setInterval(tick, 400)).); s24 trigger pointer → both (Rows are driven by J/K/Enter/B/S/W as well as pointer (public/blotter.js keydown).); s26 frequency occasional → constant (The blotter scroller is the constant working surface.); s22 frequency occasional → constant (Header Day P&L repaints on every 400ms tick on the blotter.); s21 frequency occasional → constant (Header account strip is on every page all session.); s39 frequency occasional → frequent (Order entry is the product's reason to exist; the ticket is opened from every blotter row with B/S/Enter.); s39 trigger pointer → both (Submitted by Ctrl+Enter (aria-keyshortcuts on #ticket) and by click.); s30 frequency occasional → frequent (Send order is pressed for every order.); s30 trigger keyboard → both (Ctrl+Enter and click.); s15 frequency occasional → frequent (View tabs switched with 1/2/3 during the session.); s15 trigger keyboard → both (Keys 1-3 and click.); s14 frequency occasional → frequent (Filter is reached with / many times a session.); s14 trigger pointer → both (/ focuses it.); s1 frequency constant → frequent (Watch star toggled with W on the cursor row.); s1 trigger keyboard → both (W key and click.); s31 frequency occasional → frequent (Symbol field is focused on every ticket load.); s34 frequency occasional → frequent (Quantity typed on every order.); s36 frequency occasional → frequent (Price typed on most limit orders.)
- Assumptions: No README or .burnish.md; audience and frequency inferred from server.mjs header comment ('dense order-entry and watchlist tool') and the keyboard model. Desktop use; touch dropped from input since nothing targets touch and the blotter needs a wide screen. Register utilitarian: signature budget 0. Data is a fake in-memory API; real exchange semantics (cancels irreversible) taken from the cancel dialog copy.
- Scouting: skipped (--offline). Refute pass: {"stands":16,"falls":3,"unsure":2}.
- Requests held and aborted while probing: 8

## Offer

- Build first: type.tabular-nums (s24). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
