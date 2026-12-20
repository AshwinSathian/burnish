# burnish report: Blotter · Counter

Reviewed 2026-12-20 · 8 screen(s) · 202 surfaces · burnish 1

## Where it stands

Counter is a dense desktop trading tool, and most of the catalogue does not fit it: 45 patterns rejected, 4 deferred, 8 already present. What survives is about trust in prices and orders. First, stop duplicate orders by giving Send order a busy state the moment the POST starts (also needs a server idempotency key). Second, stop failing silently: the ticket page shows nothing when its data requests fail, and the blotter's feed error is generic with no retry, so a trader can act on stale quotes. Then fix how the data reads (pinned blotter header, tabular figures in every numeric column), make the ticket validate before send and focus the field to fix, have the cancel-all dialog state how many orders go, and surface the 48 shortcuts that nothing lists today. Deferred for the owner: inline amend of working orders (needs a cancel/replace endpoint), locale number formats for European venues, and an audit of whether any shortcuts are bare letters. Noticed in passing, for loupe: the header overflows horizontally at phone width.

Already there: 2 foundation, 1 feel, 5 flow, 0 signature.

First three moves: **type.tabular-nums** (s22, s78); **motion.reduced-motion-complete** (s0); **feedback.instant-pending** (s51).

## House rules

- **motion.** Counter's blotter and header are watched all session: nothing on them animates beyond the existing price-change cue, and that cue changes instantly under reduced motion. Dialogs and tabs appear without transitions. *(from p5, r14, r16, r17, r7)*
- **feedback and messages.** Errors sit in the inline status region beside what failed, say what is stale and since when, and offer Retry; no toasts. Success is shown by the data changing (the order appearing as working), not by a check on the button. *(from p17, p18, a8, r13)*
- **forms.** The order ticket checks fields on leave, keeps Send order enabled until the POST starts, then blocks repeats until the reply; a failed send focuses the field to fix. Money and quantity fields never carry over a previous order's value. *(from p9, p14, p15, a4, r37)*
- **lists and data.** Every numeric column uses tabular figures aligned to the decimal point; the blotter header stays pinned; fuzzy matching never applies to symbols. *(from p1, p2, p13, r30, r35)*
- **navigation and state.** Blotter view and filter live in the URL so Back from the ticket returns to the same list; navigation stays real links. *(from p21, a7, p12)*
- **loading.** Whole-screen loads show static rows matching the table; quotes are never served from cache, and when the connection is gone order controls say so instead of queuing. *(from p10, p11, r43, p19)*
- **keyboard.** Every shortcut is listed in a ? sheet generated from the real bindings and shown on its control with aria-keyshortcuts; keyboard-triggered actions get no motion. *(from p20, d3, d4, r40)*
- **emphasis.** Counter's register is utilitarian with a flourish budget of 0: colour is reserved for buy, sell and change direction, and press feedback is a tint on Send order only, not a product-wide kit. *(from p7, r11, r22)*

## Roadmap

### 1. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `table-figures` [none]
- Where: [public/blotter.js:3](public/blotter.js#L3) (u1 #blotter), [public/positions.html:33](public/positions.html#L33) (u3 #positions)
- Because: Counter's blotter shows 40 rows of bid, ask, last and volume that tick in place; proportional figures make the columns jitter and the decimal points drift as a trader scans prices.
- Evidence: s22.tabular, s22.rows, p.purpose
- Cost: effort S; a11y: none; risk: check the 1 and 7 in the current face under tnum
- Grade: C · tier foundation · refute: stands
- Verify: With quotes ticking, the Bid/Ask/Last columns keep their decimal points in one vertical line and cell widths do not change between ticks.

### 2. Reduced motion that keeps the feedback · adopt
- What: `motion.reduced-motion-complete`, form `instant` [none]
- Where: product
- Because: Counter's one motion runs on the constant blotter and nothing checks prefers-reduced-motion; on a screen watched all session the reduced form should change instantly while keeping the state visible.
- Evidence: s0.reduced_motion, s0.motion_count, p.register
- Cost: effort S; a11y: 2.3.3; risk: none
- Grade: V · tier foundation · refute: unsure
- Verify: With reduced motion emulated, the existing animation becomes an instant change and the changed state still shows.

### 3. Pending state on click · adopt
- What: `feedback.instant-pending`, form `busy-in-place` [none]
- Where: [public/ticket.html:21](public/ticket.html#L21) (u2 #ticket)
- Because: Counter's order ticket POSTs /api/orders with no pending state, so during the round trip Send order still looks idle and a second click or Enter can send a duplicate order to the exchange.
- Evidence: s51.pending_state, s51.optimistic, p.frequency
- Cost: effort S; a11y: 4.1.3 announce the outcome once in #ticket-status; risk: server should also accept an idempotency key so a retried POST is not filled twice
- Grade: C · tier feel · refute: stands
- Verify: With the API throttled, clicking Send order sets aria-busy on the button at once, a second click or Enter sends no second POST, and the button returns to rest when the reply lands.

### 4. Skeletons that match the content, handed off in place · adopt
- What: `load.skeleton-layout-true`, form `static-matched` [none]
- Where: [public/blotter.js:110](public/blotter.js#L110) (u1 body), [public/blotter.js:110](public/blotter.js#L110) (u3 body)
- Because: Counter's blotter takes about 1.5 s to load /api/quotes and shows nothing meanwhile; its 40-row table layout is fixed, so static rows in the --row tone hold the geometry until quotes arrive.
- Evidence: s26.skeleton, s26.load_ms, p.frequency
- Cost: effort M; a11y: 4.1.3 aria-busy on the table region, cleared on load; risk: placeholder rows must match real row height or the table shifts
- Grade: V · tier feel · refute: stands
- Verify: With /api/quotes delayed, the blotter shows muted placeholder rows of real row height, and when quotes arrive no element below the table moves.

### 5. Press scale · adopt
- What: `feedback.press-scale`, form `tint-only` [none]
- Where: [public/ticket.html:59](public/ticket.html#L59) (u2 #send)
- Because: Counter's Send order button shows no pressed state at all, and it is the action the product exists for; a darker fill on press acknowledges the click without motion, which fits the utilitarian register and the keyboard path.
- Evidence: s28.press_feedback, s28.shortcut, p.register
- Cost: effort S; a11y: none; no motion; risk: none
- Grade: C · tier feel · refute: stands
- Verify: Holding the mouse down on Send order shows a darker fill derived from --accent; nothing moves or scales.

### 6. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: u2 body, [public/blotter.js:5](public/blotter.js#L5) (u1 #feed-status)
- Because: When Counter's ticket page data requests fail nothing is shown, so a trader may send an order against a last quote and account totals that never loaded.
- Evidence: s50.error_silent, s50.error_retry, s50.error_generic
- Cost: effort S; a11y: 4.1.3; risk: none
- Grade: V · tier flow · refute: stands
- Verify: With /api/account failing, the ticket page shows which data failed and a Retry, and the last quote panel says it is not current.

### 7. Frozen header row and identifier column · adopt
- What: `table.frozen-header-id`, form `sticky-header` [none]
- Where: [public/blotter.js:3](public/blotter.js#L3) (u1 #blotter)
- Because: Counter's blotter scrolls 40 rows inside its own container with an unpinned header, so a trader scrolled to XLRT reads 159.73 without seeing whether it is the bid or the ask column.
- Evidence: s22.frozen_header, s22.rows, p.platforms
- Cost: effort S; a11y: 2.4.11 set scroll-padding-top so focused rows are not hidden under the header; risk: header needs an opaque --panel background
- Grade: V · tier flow · refute: stands
- Verify: Scrolling the blotter to its last row keeps the Symbol / Bid / Ask / Last header row visible at the top of the scroller.

### 8. Validate on leave, clear on fix · adopt
- What: `form.validation-timing`, form `blur-then-live` [none]
- Where: [public/ticket.html:21](public/ticket.html#L21) (u2 #ticket)
- Because: Counter's order ticket validates only on submit, so a bad quantity or price is found only after the trader presses Send order, at the moment they want the order gone.
- Evidence: s37.validates_on, p.frequency
- Cost: effort S; a11y: 3.3.1 error in text, read via aria-describedby; focus never moves on blur; risk: do not flag an untouched field on first pass
- Grade: R · tier flow · refute: stands
- Verify: Typing 0 in Quantity and tabbing away shows the error under the field; typing 100 clears it on that keystroke.

### 9. Focus the first error on submit · adopt
- What: `form.focus-first-error`, form `focus-field` [none]
- Where: [public/ticket.html:21](public/ticket.html#L21) (u2 #ticket)
- Because: Counter's ticket has seven fields and validates on submit; when Send order fails, focus should land on the field to fix so a keyboard trader can correct and resend without hunting.
- Evidence: s37.validates_on, p.input
- Cost: effort S; a11y: 2.4.3, 3.3.1; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Clearing Price on a Limit order and pressing Enter moves focus to Price with its message read.

### 10. Guard strength by what is lost · adapt
- What: `undo.tiered-guard`, form `consequence-dialog` [none], adapted: the existing cancel-all dialog names the count and the partially filled ones ('Cancel 6 open orders? 2 are partly filled; fills stay.') and its buttons name outcomes
- Where: [public/positions.html:42](public/positions.html#L42) (u3 #cancel-all)
- Because: Counter guards single cancels with nothing, which suits a routine action, and cancel-all with a dialog; that dialog should say how many orders go and that fills already done stay, since the trader cannot undo it.
- Evidence: s53.confirm, s53.restore_path, p.traits
- Cost: effort S; a11y: 2.4.3 focus starts on the safe button; risk: count must be read when the dialog opens, not cached
- Grade: V · tier flow · refute: stands
- Verify: With 6 working orders, Cancel all opens a dialog that states 6 and the partly filled count, and the buttons read 'Cancel 6 orders' and 'Keep orders'.

### 11. Shortcut hints where the action lives · adopt
- What: `kbd.shortcut-hints`, form `help-sheet` [none]
- Where: product
- Because: Counter registers 48 shortcuts and shows none of them, so a trader can only send or cancel by key if someone told them; a ? sheet generated from the bindings, plus a kbd hint and aria-keyshortcuts on Send order, makes them findable.
- Evidence: s0.shortcuts, s0.shortcut_help, p.input, p.audience
- Cost: effort S; a11y: 2.1.4 if any listed shortcut is a single character; ? must not fire inside the ticket inputs; risk: the list must come from the real bindings or it drifts
- Grade: V · tier flow · refute: stands
- Verify: Pressing ? on the blotter opens a list of that page's shortcuts; pressing ? while typing in the symbol filter types a ?.

### 12. Offline state with queued writes · adapt
- What: `status.offline-queue`, form `read-only-offline` [none], adapted: no queued writes at all: when offline, a persistent banner marks quotes and totals as stale with their last update time, and Send order and Cancel explain they need a connection
- Where: product
- Because: Counter shows live prices and sends orders; queuing an order offline would fire it at a stale price later, so the right offline state is read-only with the staleness stated.
- Evidence: p.traits, p.platforms
- Cost: effort M; a11y: 4.1.3 announce offline and back online; risk: must never replay a write on reconnect
- Grade: V · tier flow · support: background-sync limited (Chromium only), checked 2026-12-20 on webstatus.dev; fallback: flush the outbox on the `online` event and on next a · refute: unsure
- Verify: With the network offline in devtools, a banner appears with the last quote time, Send order explains it needs a connection, and no request is sent on reconnect.

### 13. Zero-result recovery · adapt
- What: `search.zero-results`, form `relax-filters` [none], adapted: when the symbol filter plus the Watched or Movers tab leaves 0 of 40 rows, the empty blotter names both and offers 'Clear filter' and 'Show All'
- Where: [public/blotter.js:4](public/blotter.js#L4) (u1 #filter)
- Because: Counter combines a text filter with All / Watched / Movers tabs, so a trader can empty the blotter by typing a symbol that is not watched; the 0 of 40 count alone is easy to miss on a screen of prices.
- Evidence: p.purpose, s15.count_in_container
- Cost: effort S; a11y: 4.1.3 the row count stays a status; risk: none
- Grade: R · tier flow · refute: stands
- Verify: On Watched, typing an unwatched symbol shows a message naming the filter and the tab, and each action restores rows in one click.

## Off catalogue

None.

## Already there

- `type.tabular-nums` on s20 (s20.tabular, s20.live)
- `type.tabular-nums` on s21 (s21.tabular, s21.live)
- `feedback.instant-pending` on s27 (s27.pending_state, s27.optimistic)
- `form.submit-stays-enabled` on s37 (s37.disabled_until_valid)
- `form.autocomplete-tokens` on s29 (s29.autocomplete_missing)
- `load.optimistic` on s27 (s27.optimistic, s27.pending_state)
- `nav.real-links` on s16 (s16.is_anchor)
- `overlay.message-routing` on s48 (s0.toast_count, s0.toast_errors)

## Considered and rejected

**cost-exceeds-gain**
- `type.hierarchy-roles` on s18: Counter's screenshots already split roles at two sizes by weight (bold panel titles like Blotter, muted uppercase section labels like RECENT FILLS); a larger scale would cost blotter rows on a dense trading screen.
- `type.text-box-trim` on s28: Counter's buttons (Send order, Cancel, Refresh) use the system face with labels that sit centred in the screenshots; trimming adds a new property for no visible gain.
- `motion.tokens` on s0: Counter's census shows a single motion in the whole product; a token file for one transition is ceremony.
- `overlay.invoker-commands` on s80: Counter's cancel-all dialog already opens from its button and confirms a destructive exchange action that needs script anyway; moving the open to commandfor changes nothing a trader sees.
- `feedback.anti-flicker-guard` on s26: Counter's blotter and account loads measured 1500 ms, always past the 1 s line, so a show-delay only adds dead time before the trader sees anything.
- `gesture.hold-to-confirm` on s53: Counter's cancel-all already confirms with a dialog and is reached by keyboard shortcut, which a timed hold would break.
- `surface.scrollability-hints` on s24: Counter's blotter scroller is a price table, where edge fades would cover quotes, and its scrollbar shows on the desktop the product targets.
- `search.autocomplete` on s14: Counter's blotter filter narrows 40 symbols in place, a set small enough that the filtered rows already are the suggestion list.
- `table.saved-views` on s22: Counter's blotter has one text filter and three tabs; the Watched tab is already the saved view a trader needs.
- `table.columns-persisted` on s22: Counter's blotter has nine columns every trader reads together; one role uses it and no column is optional.
- `table.density-toggle` on s22: Counter's blotter is already compact in the screenshots, and its tokens have no spacing set for a second density to swap.
- `kbd.command-palette` on s0: Counter has three pages and a handful of actions (send, cancel, cancel all, refresh, watch, switch view), all with direct shortcuts; a palette adds a registry and a second route for well under fifteen actions.
- `load.wait-ladder` on s26: Counter's only measured wait is the 1.5 s whole-screen load, already covered by the matched skeleton rows adopted in feel; a ladder adds nothing for one band.

**evidence-thin**
- `type.line-height-by-size` on s18: Every Counter heading is one or two words on a single line, so heading leading never shows; row leading in the blotter is already dense and even in the screenshots.
- `type.tracking-by-size` on s19: Counter has no large display headings, and its uppercase labels (RECENT FILLS, LAST QUOTE, NET LIQUIDATION) already read as letterspaced in the screenshots.
- `type.stable-weight` on s15: Counter's view tabs and page nav mark selection with an underline and colour in the screenshots; nothing shows a weight change shifting neighbours.
- `motion.stage-focus-dim` on s80: No Counter screenshot shows the cancel-all dialog open, so whether its backdrop already dims the positions page was not observed.
- `form.paste-friendly` on s29: Nothing in Counter's ticket was seen blocking paste, and its fields take short symbols and numbers that need no normalising.

**no-surface**
- `type.balance-pretty` on s18: Counter's headings are single words or short labels that never wrap, and it has no paragraph copy, so balance and pretty have nothing to act on.
- `overlay.find-in-page-collapsed` on s15: Counter's All / Watched / Movers tabs filter rows of one live table rather than hiding text panels, which the block's Avoid excludes.
- `feedback.selection-glide` on s16: Counter's Blotter / Ticket / Positions nav is anchor links that load a new page, so there is no shared indicator to slide between.
- `search.scope` on s14: Counter's filter searches one entity, symbols in the blotter, and its placeholder already says 'Filter symbol or name'.
- `table.paging-model` on s22: Counter's tables hold 40 quotes, 12 positions and 6 orders, all loaded at once; there is nothing to page.
- `nav.recents-pins` on s0: Counter has three pages and 40 symbols, and the Watched tab already works as pins.

**conflict**
- `scroll.contain-inner` on s24: Counter's blotter scroller sits above the recent fills panel on the same page, so a trader expects the wheel to carry on to the fills once the quotes end; chaining is right here.
- `feedback.confirm-on-control` on s28: Counter already has a #ticket-status line beside Send order; a sent order needs its order id and state there, and a transient check on the button could be read as filled rather than accepted.
- `overlay.dialog-light-dismiss` on s80: Counter's dialog confirms cancelling every open order at the exchange; leaving it must be an explicit choice, not a stray click on the backdrop.
- `overlay.search-expand` on s14: Filtering Counter's blotter by symbol is a frequent route into the ticket, so the filter should stay the always-visible field it already is.
- `gesture.slide-to-confirm` on s53: Counter is a pointer and keyboard desktop trading tool; a drag gesture fits neither and the dialog already guards cancel-all.
- `start.sample-data` on s0: Counter shows positions, orders and fills; a sample row in a trading account could be mistaken for a real position or fill.
- `search.recents` on s14: Counter's symbol box filters the visible blotter, so the list is already the memory, and the Watched tab covers names a trader returns to.
- `search.typo-tolerance` on s14: Counter's symbols are exact identifiers; a one-edit match such as KSTL for KSTE would put a trader on a different instrument.
- `table.mobile-labels` on s22: Counter's blotter is read across rows to compare bid, ask and change; stacking would break that, and the mobile screenshot shows the grid still fits.
- `form.smart-defaults` on s37: Counter already prefills the limit price from the last quote; prefilling quantity from the last order is an unexamined default on a money field, where a carried-over 2,000 instead of 100 is a fat-finger order.
- `undo.instead-of-confirm` on s54: A Counter cancel goes to the exchange at once and cannot be taken back; an Undo would promise a restore the market does not allow.
- `undo.soft-delete` on s54: Cancelled Counter orders are gone at the exchange; a trash with restore would imply they can come back.
- `load.optimistic` on s51: A Counter order goes to the exchange; showing it as working before the server accepts it is a false done on an irreversible send.
- `load.stale-while-revalidate` on s26: Counter's blotter shows live prices; rendering cached quotes on return would put stale bids in front of a trader about to click into the ticket.

**frequency**
- `feedback.press-scale` on s1: Counter's watch stars repeat 40 times down the constant blotter and also fire by shortcut; a squish on each would be noise on the screen a trader watches all day.
- `feedback.selection-glide` on s15: Counter's All / Watched / Movers tabs have shortcuts, and keyboard-reached selection stays instant; a glide also adds motion above the constant blotter.
- `feedback.number-roll` on s20: Counter's net liq and Day P&L update with the market, not the trader's own action, and can change more than once a second; rolling money digits would show values that were never true.
- `gesture.hold-to-confirm` on s54: Cancelling a single working order is routine in Counter and done many times a session; a timed hold would slow traders who need to pull orders fast.
- `start.contextual-tips` on s0: Counter's traders work in it all session; a tip on the blotter or ticket would interrupt experts who already know what bid, ask and TIF mean.

**register**
- `motion.top-layer-enter-exit` on s80: Counter's cancel-all dialog guards an exchange action in a utilitarian tool; it should appear and close instantly.

**native-does-it**
- `overlay.back-closes` on s80: Counter's cancel-all confirmation is a native dialog on a desktop tool; Escape and the Android back gesture close a modal dialog without a history entry.

**withdrawn**
- `type.tabular-nums` on s23: Fits Counter, but the fills table is eight rows read once in a while.
- `surface.theme-color-chrome` on s0: Would fit any dark site; Counter is desktop-first and the mobile layout already overflows.
- `feedback.press-scale` on s54: Weak: the Cancel rows update on reply anyway.

**refuted**
- `layout.input-capability-queries` on s0: Counter is a desktop mouse-and-keyboard trading tool (input is pointer, the blotter is a 9-column desktop table), so sticky hover on touch is not a problem its users hit.
- `nav.url-as-state` on s15: Pushing a history entry on every change would add one per keystroke in the symbol filter, so Back would step through letters; replaceState gives the same reload and return-from-ticket behaviour without that.

**deferred**
- `i18n.locale-format` after owner confirms which locales Counter's traders read numbers in: Counter quotes London, Paris and Amsterdam venues but prints en-US grouping; whether traders want locale grouping or one house format for prices is an owner decision, since a decimal comma in a price field is a real misread risk.
- `table.inline-edit` after an order amend (cancel/replace) endpoint on the Counter server: Editing a working order's price or quantity in the open orders table is how traders chase a market, but Counter shows only Cancel per order, and amending needs a server route this review did not see.
- `kbd.single-key-off-switch` after list Counter's 48 bindings and confirm whether any are single printable keys outside a focused grid: If Counter's blotter shortcuts are bare letters they fire on dictated words and need an off switch under WCAG 2.1.4, but this review did not see the bindings themselves.
- `kbd.layout-aware` after the same binding list; whether handlers match event.key or event.code: Counter quotes London, Paris and Amsterdam venues, so AZERTY users are likely, but whether its letter shortcuts break on those layouts depends on code this review did not read.

## Ruled out by profile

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
- `type.line-height-by-size`: Every Counter heading is one or two words on a single line, so heading leading never shows; row leading in the blotter is already dense and even in the screenshots.
- `type.tracking-by-size`: Counter has no large display headings, and its uppercase labels (RECENT FILLS, LAST QUOTE, NET LIQUIDATION) already read as letterspaced in the screenshots.
- `type.stable-weight`: Counter's view tabs and page nav mark selection with an underline and colour in the screenshots; nothing shows a weight change shifting neighbours.
- `motion.stage-focus-dim`: No Counter screenshot shows the cancel-all dialog open, so whether its backdrop already dims the positions page was not observed.
- `form.paste-friendly`: Nothing in Counter's ticket was seen blocking paste, and its fields take short symbols and numbers that need no normalising.

## Coverage

- Screens: u1 http://127.0.0.1:4911/index.html (driven), u2 http://127.0.0.1:4911/ticket.html (driven), u3 http://127.0.0.1:4911/positions.html (driven), u4 http://127.0.0.1:4911/ticket.html?sym=ALDN (driven), u5 http://127.0.0.1:4911/ticket.html?sym=BRKS (driven), u6 http://127.0.0.1:4911/ticket.html?sym=CALV (driven), u7 http://127.0.0.1:4911/ticket.html?sym=DRMT (driven), u8 http://127.0.0.1:4911/ticket.html?sym=ELMR (driven)
- Packets answered: 6; skipped: signature: no candidates
- Changed by the reviewer: s22 frequency occasional → constant (The Counter blotter is the screen a trader watches all session; quotes are its live data.); s20 frequency occasional → constant (Net liq in the Counter header is visible on every screen and updates live.); s21 frequency occasional → constant (Day P&L in the Counter header is visible on every screen and updates live.); s28 frequency occasional → frequent (Sending orders is what Counter exists for; an active trader sends many per session.); s28 trigger keyboard → both (Send order has a registered shortcut and is also clicked.); s37 frequency occasional → frequent (The Counter order ticket form is filled for every order.); s54 frequency occasional → frequent (Traders cancel and replace working orders often during a session.); s14 frequency occasional → frequent (Filtering the 40-row Counter blotter by symbol is how a trader finds a name to act on.); s2 frequency occasional → frequent (Clicking a symbol in the Counter blotter opens the ticket for it, the main route into order entry.); s1 trigger keyboard → both (The watch star in the Counter blotter has a shortcut and is clicked with the pointer.)
- Assumptions: No .burnish.md and nobody to ask: purpose and audience inferred from page titles (Blotter, Ticket, Positions) and screenshots. Desktop-first use during market hours; mobile is secondary. Utilitarian register: a dense trading tool where motion and flourish cost attention. Nothing is ruled out by the owner.
- Scouting: skipped (--offline). Refute pass: {"stands":13,"falls":2,"unsure":3}.
- Requests held and aborted while probing: 8

## Offer

- Build first: type.tabular-nums (s22, s78). Each roadmap row is a slice that ships and checks alone.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
