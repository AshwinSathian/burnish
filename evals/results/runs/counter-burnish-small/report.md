# burnish report: Blotter · Counter

Reviewed 2026-12-20 · 8 screen(s) · 202 surfaces · burnish 1

## Where it stands

Fourteen upgrades survive the six questions, all of them small and static, plus the present verdicts: the ticket focus-on-error and submit-stays-enabled behaviour, the watch toggle's optimistic update, real navigation links, and the inline message routing. Most candidates were rejected for thin evidence or conflict, and no motion flourish is added. Fix first, for loupe: the Blotter's single-key shortcuts (/, 1 to 3, j, k, w) fire page-wide with no off switch or focus scope (WCAG 2.1.4, Level A).

Already there: 0 foundation, 0 feel, 5 flow, 0 signature.

First three moves: **type.tabular-nums** (s22); **scroll.contain-inner** (s24); **layout.input-capability-queries** (s0).

## House rules

- **motion.** The blotter is a constant surface: quote ticks change the value with no flash or travel, for every user (p3; s0 is constant, r13 and r16 stay out). No new motion on the desk. *(from p3)*
- **feedback and messages.** A failed request is named in the region that failed, with Retry only when the cause is transient. Messages stay inline; no toasts (p11, p12; a5 already holds, r15 stays out). *(from p11, p12)*
- **forms.** The ticket checks a field once it has input, moves focus to the first error on Send, and marks Send busy while the order is in flight. Cancelling an order names the order and its outcome in a dialog first (p10, p5, p13; a1 and a2 hold). *(from p10, p5, p13)*
- **lists and data.** Numeric columns use tabular figures, the header stays pinned in the blotter scroller, and scrolling stops at the list's end instead of moving the page (p1, p7, p4). *(from p1, p7, p4)*
- **navigation and state.** The Blotter's view tabs and filter state are in the URL so a reload keeps them; navigation stays real links (p8; a4 holds, r43 stays out). *(from p8)*
- **loading.** A load over about a second shows a row-shaped placeholder at the real row height, so the panel does not move when rows arrive (p6; r41 and r42 stay out). *(from p6)*
- **keyboard.** The shortcut sheet is built from the aria-keyshortcuts values the controls already expose, so it cannot drift from the handlers (p14; r46 stays out). *(from p14)*
- **emphasis.** Counter takes no signature flourish: the budget is 0 for a utilitarian register, so press scale, selection glide and number roll stay out (r13, r16, r17). *(from p2)*

## Roadmap

### 1. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `table-figures` [none]
- Where: [public/blotter.js:3](public/blotter.js#L3) (u1 #blotter)
- Because: Counter's blotter rewrites bid, ask, last and volume in place on every quote tick, and the numeric columns carry no tabular figures, so digits shift width and the decimal points drift as prices move. Only the two header figures (s20, s21) are tabular today.
- Evidence: s22.tabular, s22.rows, p.purpose
- Cost: effort S; a11y: none; risk: Inter-style numerals change shape under tnum; check the 1 and 7 in the brand face before shipping.
- Grade: C · tier foundation
- Verify: On the blotter, getComputedStyle of td.num in #blotter and #fills reports font-variant-numeric containing tabular-nums, and the Bid column digits keep their width across a quote update.

### 2. Contained inner scroll · adopt
- What: `scroll.contain-inner`, form `contain` [none]
- Where: [public/index.html:33](public/index.html#L33) (u1 #blotter-scroll)
- Because: The blotter's 40-row quote list is its own scroller inside the page, and at its end a wheel or trackpad scroll passes through to the page behind it, which moves the header and the fills panel out from under the rows.
- Evidence: s24.contained, p.input
- Cost: effort S; a11y: 2.1.1 holds: rows already hold focusable links and buttons; risk: None for the page root, which this does not touch.
- Grade: V · tier foundation · support: limited per webstatus (Chrome 144, Firefox 150, no Safari entry) and MDN, checked 2026-12-20 on webstatus.dev; the basic `contain` value has
- Verify: On #blotter-scroll, computed overscroll-behavior is contain, and a wheel scroll past the last row does not move the page.

### 3. Hover styles keyed to input, not width · adopt
- What: `layout.input-capability-queries`, form `gated-hover` [none]
- Where: product
- Because: Counter's row hover and star hover are plain :hover rules with no hover media query, and the desk is driven by pointer, touch and keyboard. On a touch screen a tapped row keeps its hover fill until the next tap, so the blotter reads as selected when it is not.
- Evidence: s0.hover_rules, s0.hover_gated, p.input
- Cost: effort S; a11y: 1.4.13 and 2.1.1 hold because the star stays visible and keyboard-reachable; no hover-only control is added; risk: Hover feedback disappears on touch-only devices, which is the intent.
- Grade: V · tier foundation
- Verify: With the four hover rules wrapped in @media (hover: hover) and (pointer: fine), emulated touch in devtools shows no sticky row fill after a tap.

### 4. Reduced motion that keeps the feedback · adapt
- What: `motion.reduced-motion-complete`, form `instant` [none], adapted: Under prefers-reduced-motion, drop the 600 ms rise and fall keyframes on td.up and td.down so the new price appears at once; the changed value is the feedback that remains.
- Where: product
- Because: Counter has one motion, the price flash on the blotter, which fires on each live quote tick with no reduced-motion rule, so a user who asked the OS for less motion still gets it on every tick.
- Evidence: s0.reduced_motion, s0.motion_count, p.platforms
- Cost: effort S; a11y: 2.3.3; risk: The flash is lost for reduced-motion users; the value change still shows.
- Grade: V · tier foundation
- Verify: With emulated prefers-reduced-motion: reduce, td.up and td.down have animation-name none, and a quote update still changes the cell text.

### 5. Pending state on click · adopt
- What: `feedback.instant-pending`, form `busy-in-place` [none]
- Where: [public/ticket.html:21](public/ticket.html#L21) (u2 #ticket)
- Because: Sending an order on Counter's ticket posts to /api/orders with no pending state, so the Send button looks idle for the whole round trip and a second press can submit the same order twice.
- Evidence: s51.pending_state, p.frequency
- Cost: effort S; a11y: 4.1.3: announce the outcome once through the existing ticket status line, not each state; risk: The server should accept an idempotency key so a retried POST is not applied twice; without it the guard only blocks the double click.
- Grade: C · tier feel
- Verify: While POST /api/orders is in flight, #send has aria-disabled=true and aria-busy=true, its width is unchanged, and a second Enter does not send a second request.

### 6. Skeletons that match the content, handed off in place · adopt
- What: `load.skeleton-layout-true`, form `static-matched` [none]
- Where: [public/blotter.js:110](public/blotter.js#L110) (u1 body)
- Because: The Blotter's quote table loads from /api/quotes in about 1.5 s with no skeleton, so the panel shows an empty table body with a blank toolbar until the rows arrive; a static row-shaped placeholder at the 24 px row height keeps the layout still when the quotes land.
- Evidence: s26.load_ms, s26.skeleton, p.frequency
- Cost: effort M; a11y: 4.1.3: aria-busy on #blotter-scroll while loading, a status once the rows are in; risk: The placeholder is a second layout of the 24 px rows and must be kept in step with the real columns.
- Grade: V · tier feel
- Verify: With /api/quotes delayed, the table body shows placeholder rows at 24 px height, the panel height does not change when the real rows replace them, and #blotter-scroll has aria-busy=true until load completes.

### 7. Guard strength by what is lost · adopt
- What: `undo.tiered-guard`, form `consequence-dialog` [none]
- Where: u3 tr:nth-of-type(1) > td:nth-of-type(9) > button
- Because: Cancel all open orders on Positions asks for a dialog, but the per-row Cancel order button on the same page cancels straight to the exchange with no guard, and cancels there cannot be undone.
- Evidence: s54.confirm, s54.restore_path, p.traits
- Cost: effort S; a11y: 2.4.3: focus moves into the dialog and returns to the row button; risk: Six rows each open a dialog, so each cancel costs one extra step; that is the trade for an irreversible action.
- Grade: V · tier flow
- Verify: Clicking Cancel order on a row opens a dialog naming order 1036 and its outcome, and focus returns to the row button after Cancel or Keep.

### 8. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: [public/blotter.js:5](public/blotter.js#L5) (u1 #feed-status), u2 body
- Because: When the Blotter feed fails the status line says a generic error with no Retry, so a trader on a live desk cannot tell whether the quotes are stale or the connection is gone.
- Evidence: s25.error_generic, s25.error_retry, p.purpose
- Cost: effort S; a11y: 3.3.1 and 4.1.3: role=alert kept, the message names what failed; risk: A Retry that re-fetches on a dead connection only loops; show it only when the failure is transient.
- Grade: V · tier flow
- Verify: With /api/quotes failing, the feed status names the quote feed and offers Retry, and the rows already shown stay on screen.

### 9. Frozen header row and identifier column · adopt
- What: `table.frozen-header-id`, form `sticky-header` [none]
- Where: [public/blotter.js:3](public/blotter.js#L3) (u1 #blotter)
- Because: The Blotter lists 40 quotes in a scroll region capped at the viewport, and the column header scrolls out of view, so a trader far down the list cannot tell which column holds the Bid or Chg % figure without scrolling back up.
- Evidence: s22.frozen_header, s22.rows, p.platforms
- Cost: effort S; a11y: 2.4.11: scroll-padding on the scroller so a focused row is never hidden under the header; risk: The header cells already carry a panel background, so the sticky row does not show content through it.
- Grade: V · tier flow
- Verify: Scrolling #blotter-scroll to the bottom keeps the thead row visible at its top edge, and tabbing to a row near the bottom scrolls it fully into view above the header.

### 10. Validate on leave, clear on fix · adopt
- What: `form.validation-timing`, form `blur-then-live` [none]
- Where: [public/ticket.html:21](public/ticket.html#L21) (u2 #ticket)
- Because: The New order ticket checks its three required fields only on Send, so a missing limit price is found after the trader has already committed to the order; checking each field once it has input catches it earlier.
- Evidence: s37.validates_on, s37.required, p.input
- Cost: effort S; a11y: 3.3.1: error text linked by aria-describedby, focus never moved on blur; risk: Errors on the symbol field could show while the trader is still typing; validate only after the field has had input.
- Grade: R · tier flow
- Verify: Typing a symbol then leaving it empty again shows its error on blur, and fixing it clears the message on the keystroke that fixes it.

### 11. Zero-result recovery · adopt
- What: `search.zero-results`, form `relax-filters` [none]
- Where: [public/blotter.js:4](public/blotter.js#L4) (u1 #filter)
- Because: Typing a symbol that is not on the Blotter empties the table with only the count changing, so a trader cannot tell a missing symbol from a loading fault; naming the filter and offering Clear makes the next move obvious.
- Evidence: p.purpose
- Cost: effort S; a11y: 4.1.3: the zero count announced through the existing count region; risk: None; the filter is the only control that excludes rows, and Watched and Movers already name themselves.
- Grade: R · tier flow
- Verify: Typing a non-matching string shows a message naming the filter with a Clear control, and clearing it restores all 40 rows.

### 12. Shortcut hints where the action lives · adopt
- What: `kbd.shortcut-hints`, form `help-sheet` [none]
- Where: product
- Because: Counter registers 48 shortcuts and its help flag is off, so a trader cannot find J, K, W, 1 to 3 or the Alt keys without reading the source; a ? sheet listing the bindings already on each control's aria-keyshortcuts gives the desk one place to learn them.
- Evidence: s0.shortcut_help, s0.shortcuts, p.input
- Cost: effort M; a11y: 4.1.2: the sheet is a labelled dialog; the list reads from the same aria-keyshortcuts values the controls expose; risk: Hand-written bindings drift from the handlers, so the list should be built from the attributes, not typed out.
- Grade: V · tier flow
- Verify: Pressing ? outside a text field opens a dialog listing every binding that has an aria-keyshortcuts value on the current page, and Escape closes it.

### 13. Saved, named views of a table · adopt
- What: `table.saved-views`, form `url-only` [none]
- Where: [public/blotter.js:3](public/blotter.js#L3) (u1 #blotter)
- Because: The Blotter's All, Watched and Movers tabs are not in the URL, so a reload drops a trader back to All and clears the filter; putting the view in the URL keeps the Watched list on refresh and makes a link to it work.
- Evidence: s15.state_in_url, p.frequency
- Cost: effort S; a11y: none beyond the existing tab semantics; risk: Ticket and Positions links from the blotter must still resolve without the view parameter.
- Grade: C · tier flow
- Verify: Selecting Watched sets ?view=watched in the URL, and a reload of that URL opens with the Watched tab selected.

## Off catalogue

None.

## Already there

- `form.focus-first-error` on s37 (s37.validates_on)
- `form.submit-stays-enabled` on s37 (s37.disabled_until_valid)
- `load.optimistic` on s27 (s27.optimistic, s27.pending_state)
- `nav.real-links` on s16 (s16.is_anchor, s2.is_anchor)
- `overlay.message-routing` on s25 (s0.toast_count, s25.error_retry)

## Considered and rejected

**evidence-thin**
- `type.hierarchy-roles`: Counter already runs two text roles at distinct sizes: the 15 px Blotter title and the 13 px uppercase muted section labels. Nothing on the desk stacks at the same weight, so there is no first-stop failure to fix.
- `type.line-height-by-size`: Every text role on Counter is 13 to 15 px in fixed 24 px table rows, and no heading wraps to a second line, so one leading value already fits the whole product.
- `type.tracking-by-size`: Counter has no display headings at 32 px or above; its largest text is the 20 px header figure, and the uppercase labels already carry 0.04em.
- `type.balance-pretty`: Counter's headings are single-line labels and its only prose is short status text, so balance and pretty have no multi-line block to act on.
- `type.text-box-trim`: Counter's buttons are plain text in 24 px rows with no badges or pills, so trimming would change no label's position that a person would notice.
- `type.stable-weight`: Counter's selected tab already uses colour and an underline with no weight change, and the nav uses an inset shadow indicator, so the layout-shift problem is absent.
- `i18n.locale-format`: Counter already formats numbers through Intl with a fixed en-GB locale and has no second locale to serve, so the only change would be moving one string into a constant.
- `surface.theme-color-chrome`: Counter is a dark-only desk tool used at a workstation; nothing in the product points to mobile browser chrome as a place people spend time.
- `feedback.anti-flicker-guard`: The Blotter's quote load runs about 1.5 s, past the band where a show-delay helps; delaying the indicator would only add dead time, so the fix on this load is the placeholder verdict above.
- `feedback.confirm-on-control`: The ticket already writes 'Order N accepted' with the side, size and price into #ticket-status beside the Send button, so the outcome is stated where the action happened.
- `motion.stage-focus-dim`: The cancel-all dialog is already a native modal with a dialog::backdrop scrim at 50 percent black, so the page is already dimmed while the prompt is open.
- `surface.scrollability-hints`: The Blotter scrolls vertically inside its panel with a visible scrollbar on desktop and no horizontally clipped content, so there is no edge the trader cannot see.
- `search.autocomplete`: The Blotter filter narrows a 40-row list in place, which the pattern names as faster than a suggestion layer for a set of a few dozen items.
- `search.recents`: The Blotter filter narrows a visible 40-row list, so the list is already the memory and recent queries would add a second list to dismiss.
- `table.columns-persisted`: The Blotter has nine fixed columns serving one role, and the pattern names fixed-purpose tables with a handful of columns as the case against a columns menu.
- `table.density-toggle`: The Blotter already runs at its densest setting with 24 px rows from one row token, and a comfortable option would move away from the scanning the trader does.
- `table.paging-model`: The Blotter holds 40 rows in one scroll region, which is not a long result set that needs paging, load-more or a feed.
- `table.mobile-labels`: Counter's profile is a desk tool on desktop width; nothing in the product points to phones reading the nine-column blotter.
- `form.paste-friendly`: The ticket has no credential, code or personal-data fields, and paste into a symbol or quantity already works.
- `form.autocomplete-tokens`: The ticket's fields are app-internal trading inputs with no personal-data purpose, so autofill tokens would not apply.
- `load.wait-ladder`: The Blotter's 1.5 s quote load is already covered by the skeleton verdict, and the ladder needs field p75 latency per surface, which this review does not have; the case server reports one fixed load_ms.
- `nav.recents-pins`: Counter's object count is 40 symbols and three pages, which the navigation already holds, and the Watched tab already serves as the pinned list.
- `overlay.back-closes`: Counter is a desktop desk and its one overlay is the cancel-all confirmation, which is not a view a Back press would be expected to close.
- `kbd.single-key-off-switch`: Single-key shortcuts such as / and 1 to 3 on the Blotter are not scoped to a focused control; the WCAG 2.1.4 gap this points at is an accessibility defect and is listed under Fix first, not a burnish upgrade.
- `kbd.layout-aware`: Counter is a single-trader internal desk on one layout, and its shortcuts are letters and digits with no punctuation bindings to break.

**cost-exceeds-gain**
- `motion.tokens`: Counter has one transition in total, the 600 ms price flash; a token file for a single duration is ceremony for this desk.
- `overlay.invoker-commands`: The cancel-all dialog on Positions opens through a click handler that also serves the Shift+X shortcut, and its close handler reads dialog.returnValue; moving the open to commandfor would split that path for no gain on this page.
- `motion.top-layer-enter-exit`: Counter has one transition in the whole product and no token set for durations; a fade on the cancel-all dialog would add a second motion value with nothing shared to take it from, and the dialog already appears with its scrim.
- `kbd.command-palette`: Counter's visible gap is that its 48 shortcuts cannot be found, which the ? sheet above fixes at a fraction of the effort; a palette is a second command system to build and maintain for the same desk.

**no-surface**
- `overlay.find-in-page-collapsed`: Counter's Blotter tabs switch which rows the same table shows rather than hiding panels, and there is no collapsed prose for find-in-page to miss.
- `overlay.search-expand`: The Blotter filter is already a full field in the toolbar beside the tabs, so there is no collapsed search to expand.
- `search.scope`: The Blotter filter searches one kind of record, quotes by symbol or name, so a scope control would be clutter beside it.
- `table.inline-edit`: No value on the Blotter is meant to change in place; quotes come from the feed and orders are placed on the ticket.
- `undo.soft-delete`: Counter has no user-created records to trash; orders and fills are exchange state, not content a trader deletes.

**register**
- `feedback.press-scale`: Counter is a utilitarian desk where the buttons are 24 px rows and the tint already shows the press; a scale on those rows would read as jitter rather than feedback.
- `feedback.selection-glide`: Counter's three Blotter tabs switch which rows the same table shows, and a sliding highlight adds motion to a utilitarian control with no spatial meaning for the reader.

**frequency**
- `feedback.number-roll`: The Net liq and Day P&L figures change with the live feed, not with the trader's own action, and would update faster than a roll can be read.
- `start.contextual-tips`: Counter's trader uses the blotter all day with 48 keyboard shortcuts, so a tip on every first arrival would be an interruption to a screen they already know.

**conflict**
- `overlay.dialog-light-dismiss`: The cancel-all dialog cancels every open order on the exchange, so a stray backdrop click must not dismiss it into a cancel; leaving should stay an explicit choice.
- `gesture.hold-to-confirm`: A timed hold would be the only timed control on a desk driven by 48 keyboard shortcuts and fails keyboard users under 2.1.1; if a row cancel needs a guard, a named confirmation is the form to weigh, not a hold.
- `start.sample-data`: Sample rows on a trading blotter could be read as real positions and orders, which is the risk the pattern itself names for financial records.
- `search.typo-tolerance`: Blotter filter text is matched against symbols, and a near-miss symbol names a different instrument, so fuzzy matching could show the wrong stock.
- `form.smart-defaults`: A prefilled quantity or limit on the Counter ticket would be sent by Send order as a real order, so a last-used default could submit a stale size the trader did not check.
- `undo.instead-of-confirm`: Cancels on Counter go to the exchange at once, which the page itself says, so an Undo would not restore the order.
- `status.offline-queue`: Queued orders on a trading desk would be replayed after the market has moved, so the pattern's own rule for trading applies: a read-only offline banner, not a write queue.
- `load.optimistic`: Send order on Counter's ticket goes to the exchange, and a false Order accepted before the reply would show a fill that never happened, so the pending state from the earlier verdict is the right form here.
- `load.stale-while-revalidate`: Counter's quotes are live prices and the ticket acts on them, so a cached quote shown as current could mislead a trader who sends on it; the ticket's own q-time is the only freshness cue and must not be hidden behind a cache.
- `nav.url-as-state`: The Blotter tab state goes to the URL under table.saved-views (url-only); a history entry per tab switch would fill Back with view changes a trader does not need to step through.

## Ruled out by profile

- `gesture.slide-to-confirm`: needs input:touch
- `fl.toggle-squash`: needs register!=utilitarian
- `fl.bouncy-switch`: needs register=expressive
- `fl.liquid-fill`: needs register=expressive
- `fl.like-pop`: needs register!=utilitarian
- `fl.mouse-spotlight`: needs register!=utilitarian
- `fl.border-glow`: needs register!=utilitarian
- `fl.card-tilt`: needs register=expressive
- `fl.card-parallax`: needs register=expressive
- `fl.card-flip`: needs register!=utilitarian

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
- `feedback.selection-glide` on s38: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s67: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s93: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s117: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s141: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s165: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s189: presence unknown (selection_indicator not measured)
- `type.hierarchy-roles`: Counter already runs two text roles at distinct sizes: the 15 px Blotter title and the 13 px uppercase muted section labels. Nothing on the desk stacks at the same weight, so there is no first-stop failure to fix.
- `type.line-height-by-size`: Every text role on Counter is 13 to 15 px in fixed 24 px table rows, and no heading wraps to a second line, so one leading value already fits the whole product.
- `type.tracking-by-size`: Counter has no display headings at 32 px or above; its largest text is the 20 px header figure, and the uppercase labels already carry 0.04em.
- `type.balance-pretty`: Counter's headings are single-line labels and its only prose is short status text, so balance and pretty have no multi-line block to act on.
- `type.text-box-trim`: Counter's buttons are plain text in 24 px rows with no badges or pills, so trimming would change no label's position that a person would notice.
- `type.stable-weight`: Counter's selected tab already uses colour and an underline with no weight change, and the nav uses an inset shadow indicator, so the layout-shift problem is absent.
- `i18n.locale-format`: Counter already formats numbers through Intl with a fixed en-GB locale and has no second locale to serve, so the only change would be moving one string into a constant.
- `surface.theme-color-chrome`: Counter is a dark-only desk tool used at a workstation; nothing in the product points to mobile browser chrome as a place people spend time.
- `feedback.anti-flicker-guard`: The Blotter's quote load runs about 1.5 s, past the band where a show-delay helps; delaying the indicator would only add dead time, so the fix on this load is the placeholder verdict above.
- `feedback.confirm-on-control`: The ticket already writes 'Order N accepted' with the side, size and price into #ticket-status beside the Send button, so the outcome is stated where the action happened.
- `motion.stage-focus-dim`: The cancel-all dialog is already a native modal with a dialog::backdrop scrim at 50 percent black, so the page is already dimmed while the prompt is open.
- `surface.scrollability-hints`: The Blotter scrolls vertically inside its panel with a visible scrollbar on desktop and no horizontally clipped content, so there is no edge the trader cannot see.
- `search.autocomplete`: The Blotter filter narrows a 40-row list in place, which the pattern names as faster than a suggestion layer for a set of a few dozen items.
- `search.recents`: The Blotter filter narrows a visible 40-row list, so the list is already the memory and recent queries would add a second list to dismiss.
- `table.columns-persisted`: The Blotter has nine fixed columns serving one role, and the pattern names fixed-purpose tables with a handful of columns as the case against a columns menu.
- `table.density-toggle`: The Blotter already runs at its densest setting with 24 px rows from one row token, and a comfortable option would move away from the scanning the trader does.
- `table.paging-model`: The Blotter holds 40 rows in one scroll region, which is not a long result set that needs paging, load-more or a feed.
- `table.mobile-labels`: Counter's profile is a desk tool on desktop width; nothing in the product points to phones reading the nine-column blotter.
- `form.paste-friendly`: The ticket has no credential, code or personal-data fields, and paste into a symbol or quantity already works.
- `form.autocomplete-tokens`: The ticket's fields are app-internal trading inputs with no personal-data purpose, so autofill tokens would not apply.
- `load.wait-ladder`: The Blotter's 1.5 s quote load is already covered by the skeleton verdict, and the ladder needs field p75 latency per surface, which this review does not have; the case server reports one fixed load_ms.
- `nav.recents-pins`: Counter's object count is 40 symbols and three pages, which the navigation already holds, and the Watched tab already serves as the pinned list.
- `overlay.back-closes`: Counter is a desktop desk and its one overlay is the cancel-all confirmation, which is not a view a Back press would be expected to close.
- `kbd.single-key-off-switch`: Single-key shortcuts such as / and 1 to 3 on the Blotter are not scoped to a focused control; the WCAG 2.1.4 gap this points at is an accessibility defect and is listed under Fix first, not a burnish upgrade.
- `kbd.layout-aware`: Counter is a single-trader internal desk on one layout, and its shortcuts are letters and digits with no punctuation bindings to break.

## Coverage

- Screens: u1 http://127.0.0.1:4913/index.html (driven), u2 http://127.0.0.1:4913/ticket.html (driven), u3 http://127.0.0.1:4913/positions.html (driven), u4 http://127.0.0.1:4913/ticket.html?sym=ALDN (driven), u5 http://127.0.0.1:4913/ticket.html?sym=BRKS (driven), u6 http://127.0.0.1:4913/ticket.html?sym=CALV (driven), u7 http://127.0.0.1:4913/ticket.html?sym=DRMT (driven), u8 http://127.0.0.1:4913/ticket.html?sym=ELMR (driven)
- Packets answered: 6; skipped: signature: no candidates
- Changed by the reviewer: nothing
- Assumptions: Purpose and audience inferred from the page titles, the ticket fields (side, type, TIF, post-only) and the positions page; no README in the case. Input treated as pointer and keyboard; touch was reported by the engine but no touch-specific layout was judged. Frequencies accepted as the engine drafted them.
- Scouting: skipped (--offline). Refute pass: not run.
- Requests held and aborted while probing: 8

## Offer

- Build first: type.tabular-nums (s22). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
