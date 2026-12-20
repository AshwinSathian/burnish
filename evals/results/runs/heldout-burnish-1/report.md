# burnish report: Desk · Mill Lane Library

Reviewed 2026-12-20 · 3 screen(s) · 67 surfaces · burnish 1

## Where it stands

Mill Lane's circulation desk is a utilitarian staff tool built around a scan-and-Enter loop for checkout and return. The strongest upgrades are all about that loop and about honest feedback: block repeat submits while POST /api/loans is in flight (p4, p5), select the failing field so the next scan overwrites it (p12), strip spaces from card numbers (p14), and put errors beside their cause instead of in a 2 s toast or a generic 'Something went wrong.' (p19-p22, p6). Smaller wins: sticky catalogue header (p10), tabular figures (p1-p3), clear-search fixed in No matches (p9), plain loading and empty lines (p8, p17, p18). All motion, flourish, sample-data, palette and saved-view patterns were rejected for this register. Fix first (defects for loupe, not reviewed here): on Members, #member-card's display:grid overrides the hidden attribute, so an empty card with 'Fines owed:' shows beside 'Pick a member from the list.'; Copy card number toasts success even when the clipboard write fails; cancelling a hold has no error handling; member table rows are clickable but not keyboard-reachable.

Already there: 1 foundation, 0 feel, 2 flow, 0 signature.

First three moves: **type.tabular-nums** (s48, s23, s63); **feedback.instant-pending** (s29, s30); **feedback.copied-in-place** (s31).

## House rules

- **motion.** Mill Lane is utilitarian: no motion on the scan loop or any desk control; the toast's opacity fade is the only animation and stays that way. *(from r15, r16, r8, r9, r24, r20)*
- **feedback and messages.** Errors sit beside the form, row or panel that failed, in the server's own words, and stay until the next action; toasts carry only success that is already visible. Never report success before the write resolves. *(from p6, p19, p20, p21, p22, r21, r18)*
- **forms.** Scan fields (card, barcode) take no blur validation and no autofill; they strip spaces, block repeat submits while in flight, and on failure select the field named so the next scan replaces it. Member forms validate on leave and focus the first error. *(from p4, p5, p12, p14, p15, p11, p13, p16, r42, a2)*
- **lists and data.** Numeric columns (barcodes, cards, fines, dates) use tabular figures; long tables keep their header in view; empty lists say they are empty in one muted line. No samples, saved views or column menus. *(from p1, p2, p3, p10, p8, r26, r34, r37, r39)*
- **navigation and state.** Navigation stays three real links; no recents or pins on a shared desk terminal. *(from a3, r47, r29)*
- **loading.** Loads over a second show a plain 'Loading…' line in the region, never a skeleton or a delayed spinner; no optimistic loans or cached loan status. *(from p17, p18, r17, r23, r45, r46)*
- **keyboard.** The scanner is the keyboard: Enter submits, focus returns to the barcode field, and nothing animates or confirms on that path. No command palette or list cursor for so few actions. *(from p4, p12, r49, r32)*
- **emphasis.** Emphasis budget is zero: weight-led headings at one size, accent only for the current page and primary submit, --warn only for overdue and errors. *(from r1, r2, r3, r6)*

## Roadmap

### 1. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `table-figures` [none]
- Where: [public/members.html:23](public/members.html#L23) (u2 #members-table), [public/desk.js:4](public/desk.js#L4) (u1 #loans), [public/catalogue.html:38](public/catalogue.html#L38) (u3 #catalogue-table)
- Because: The Members table's right-aligned Fines column (£0.00 to £12.40) and 14-digit card numbers are compared down the column by desk staff settling fines; equal-width figures make the decimals line up.
- Evidence: s48.tabular, s48.rows, p.purpose
- Cost: effort S; a11y: none; risk: system-ui must carry tnum; check on the desk terminals' OS
- Grade: C · tier foundation
- Verify: On members.html the £ decimal points in the Fines column sit in one vertical line; computed font-variant-numeric on td is tabular-nums.

### 2. Pending state on click · adopt
- What: `feedback.instant-pending`, form `busy-in-place` [none]
- Where: [public/index.html:23](public/index.html#L23) (u1 #checkout-form), [public/index.html:38](public/index.html#L38) (u1 #return-form)
- Because: POST /api/loans takes about 0.9 s and Check out shows nothing until it answers, so a second scanner Enter or click re-sends the same barcode and the desk sees '<title> is already on loan.' instead of the loan it just made. Marking #checkout-btn busy in the submit handler ignores the repeat.
- Evidence: s29.pending_state, s29.optimistic, p.frequency, p.core_verbs
- Cost: effort S; a11y: 4.1.3: the existing #checkout-msg status announces the outcome once; button keeps its label and width; risk: a fast next scan during the 0.9 s is ignored rather than queued; staff must wait for the message
- Grade: C · tier feel
- Verify: On index.html submit a valid card and barcode and press Enter twice quickly: one POST /api/loans is sent, #checkout-btn has aria-busy=true until the reply, and the message reads '<title> due <date>' with no 'already on loan' error.

### 3. Copied in place · adopt
- What: `feedback.copied-in-place`, form `label-text` [none]
- Where: [public/members.html:33](public/members.html#L33) (u2 #copy-card)
- Because: Members' 'Copy card number' reports success through a corner toast and shows 'Copied to clipboard' even when writeText rejects (members.js swallows the error), so desk staff can paste nothing into the council system. The label should become 'Copied' only after the promise resolves, and 'Couldn't copy' otherwise.
- Evidence: s31.copied_feedback, p.frequency
- Cost: effort S; a11y: 4.1.3: route the result through a polite status near the button; accessible name stays 'Copy card number'; risk: low
- Grade: S · tier feel
- Verify: Select a member, click Copy card number: the button reads 'Copied' for about 2 s with unchanged width and the clipboard holds the 14-digit card; with clipboard permission denied it reads 'Couldn't copy'.

### 4. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: u2 body, u1 body, u3 body
- Because: On Members, a failed /api/members load leaves an empty table, and Record payment has no catch at all, so a refused payment does nothing visible while the member stands at the desk with cash. The failure belongs in the selected-member panel, with the amount kept in the field.
- Evidence: s52.error_silent, s52.error_retry, s52.error_generic
- Cost: effort S; a11y: 4.1.3, 3.3.1; risk: low
- Grade: V · tier flow
- Verify: Block POST /api/members/*/payments: an error line appears under Payment, the amount stays in the field, and fines are unchanged.

### 5. Focus the first error on submit · adapt
- What: `form.focus-first-error`, form `focus-field` [none], adapted: On a server error, select the field the error names: 'No member with that card number.' selects #card-input, 'No item with that barcode.' or '…already on loan.' selects #item-input, so the next scan overwrites it.
- Where: [public/index.html:23](public/index.html#L23) (u1 #checkout-form), [public/members.html:46](public/members.html#L46) (u2 #member-form)
- Because: When a checkout fails at the Mill Lane desk, focus stays wherever the scanner left it and the bad value remains, so the next scan appends digits to it. Selecting the named field makes the rescan replace the bad number.
- Evidence: p.input, p.core_verbs, s8.required
- Cost: effort S; a11y: 2.4.3 focus moves only on submit failure; #checkout-msg still announces; risk: relies on server error wording; better to return a field key
- Grade: V · tier flow
- Verify: Submit an unknown card: #card-input is focused with its text selected; scanning a valid card replaces it.

### 6. Paste always works and is cleaned up · adopt
- What: `form.paste-friendly`, form `normalise-on-paste` [none]
- Where: [public/index.html:24](public/index.html#L24) (u1 #card-input)
- Because: The Members page shows card numbers grouped in fours ('2148 3000 1234 00'), but the checkout card field sends whatever is typed and the server only trims, so a card keyed or pasted from that display fails with 'No member with that card number.'. Stripping spaces from card and barcode fields before submit removes that failure.
- Evidence: s5.autocomplete_missing, p.audience
- Cost: effort S; a11y: none; risk: low; strip only spaces and dashes from digit-only identifiers
- Grade: V · tier flow
- Verify: Type '2148 3000 1234 00' in Card number and a valid barcode: checkout succeeds.

### 7. A routing rule for feedback channels · adapt
- What: `overlay.message-routing`, form `inline-errors-only` [none], adapted: Keep the success toasts ('Hold placed for <name>', 'Item written off'); move the failures ('Enter a card number first', 'Unknown card or item.', write-off errors) to an inline message beside the Hold for card field or in the failed row.
- Where: [public/catalogue.html:50](public/catalogue.html#L50) (u3 #toast)
- Because: The Catalogue and Desk send errors to a corner toast that vanishes after 2 s: a failed hold or a failed £18 write-off is gone before staff look up from the member. Errors belong where the action was taken.
- Evidence: s0.toast_count, p.traits
- Cost: effort S; a11y: 3.3.1, 4.1.3; 2.2.1 no timed dismissal for errors; risk: low; seven toast calls in three files
- Grade: V · tier flow
- Verify: Place hold with an unknown card: the error stays beside Hold for card until the next action; with a valid card the success toast still shows.

### 8. Zero-result recovery · adapt
- What: `search.zero-results`, form `relax-filters` [none], adapted: Keep the existing #empty copy; name the active filters ('Format: DVDs · Branch: Eastgate') and make the button clear the search text too, or add a separate 'Clear search'.
- Where: [public/catalogue.html:22](public/catalogue.html#L22) (u3 #q)
- Because: The catalogue's No matches panel offers 'Clear filters', but catalogue.js resets only format and branch and leaves state.q, so when the search text is the cause the button changes nothing and the panel stays.
- Evidence: p.purpose
- Cost: effort S; a11y: 4.1.3: #count already reports 'N of 64 items'; make it role=status; risk: low
- Grade: R · tier flow
- Verify: Type 'zzz' with DVDs selected: the panel names 'Format: DVDs'; pressing the clear action empties #q, resets filters and shows 64 of 64 items.

### 9. Frozen header row and identifier column · adopt
- What: `table.frozen-header-id`, form `sticky-header` [none]
- Where: [public/catalogue.html:38](public/catalogue.html#L38) (u3 #catalogue-table)
- Because: The 64-row catalogue scrolls inside a 440 px box, so after a few rows staff lose which column is Shelf, Year or Branch; th already has a --panel background, so a sticky thead inside #catalogue-scroll is one rule.
- Evidence: s63.frozen_header, s63.rows
- Cost: effort S; a11y: 2.4.11: focused Place hold buttons scroll clear of the header (scroll-padding-top on #catalogue-scroll); risk: low
- Grade: V · tier flow
- Verify: On catalogue.html scroll the table to row 40: the Barcode…Status header row stays at the top of the box, opaque, with its bottom border.

### 10. Teaching empty state · adopt
- What: `start.teaching-empty`, form `text-only` [none]
- Where: [public/index.html:59](public/index.html#L59) (u1 #holds)
- Because: Holds waiting on the Desk renders nothing when empty. Holds are placed from the Catalogue, so one line, 'No holds waiting. Holds placed in the Catalogue appear here.', tells desk staff the queue is clear and where it fills from.
- Evidence: s22.empty_state, s22.count_in_container, p.audience
- Cost: effort S; a11y: none beyond plain text; shown only after /api/holds settles; risk: low
- Grade: V · tier flow
- Verify: With no holds (cancel all three), #holds shows the line in --muted after the request settles, never during load.

### 11. Indicator chosen by the length of the wait · adapt
- What: `load.wait-ladder`, form `looped-module` [micro], adapted: No spinner: a single 'Loading loans…' row in the loans tbody and '–' kept in Items out today, as Overdue reminders already does, replaced when /api/loans settles.
- Where: [public/desk.js:16](public/desk.js#L16) (u1 body), [public/catalogue.js:3](public/catalogue.js#L3) (u3 body)
- Because: The Desk's Current loans table shows only its header for about 1.2 s at load while Holds has already filled, which reads as no loans; a text row says it is loading in the register the page already uses.
- Evidence: s27.load_ms, s27.skeleton, p.frequency
- Cost: effort S; a11y: 4.1.3: aria-busy on the table until loaded; risk: low
- Grade: R · tier flow
- Verify: Reload index.html: 'Loading loans…' shows in the table until rows arrive; no empty table frame.

### 12. Correct autocomplete, type and inputmode · adapt
- What: `form.autocomplete-tokens`, form `keyboard` [none], adapted: autocomplete="off" and inputmode="numeric" on #card-input, matching #hold-card; no personal token.
- Where: [public/index.html:24](public/index.html#L24) (u1 #card-input), [public/members.html:50](public/members.html#L50) (u2 #m-email)
- Because: Checkout's card field has no autocomplete attribute, so the browser offers earlier members' card numbers under the field on a shared desk terminal; the Catalogue's hold-card field already sets it off.
- Evidence: s5.autocomplete_missing, p.platforms
- Cost: effort S; a11y: 1.3.5 does not apply: the card belongs to the member, not the user; risk: low
- Grade: V · tier flow
- Verify: Focus Card number after several checkouts: no history dropdown appears.

### 13. Validate on leave, clear on fix · adopt
- What: `form.validation-timing`, form `blur-then-live` [none]
- Where: [public/members.html:46](public/members.html#L46) (u2 #member-form)
- Because: Register a member checks email and phone only on submit and lists errors above the row; checking each on leave and clearing on fix lets desk staff correct a mistyped email while the member is still at the counter.
- Evidence: p.frequency, p.input, s39.required
- Cost: effort S; a11y: 3.3.1 errors in text next to the field via aria-describedby; never move focus on blur; risk: low
- Grade: R · tier flow
- Verify: Type 'priya@' in Email and Tab away: 'Enter a valid email address.' appears by the field; typing '.org' to complete it clears the message on that keystroke.

## Off catalogue

None.

## Already there

- `surface.color-scheme` on s0 (s0.color_scheme)
- `form.submit-stays-enabled` on s8 (s8.disabled_until_valid, s9.disabled_until_valid, s38.disabled_until_valid, s39.disabled_until_valid)
- `nav.real-links` on s10 (s10.is_anchor, s40.is_anchor, s61.is_anchor)

## Considered and rejected

**cost-exceeds-gain**
- `type.hierarchy-roles` on s12: Mill Lane's desk is a dense staff tool and already splits roles by weight at one size: section h2 at 14/600, body 14/400, field labels 12 muted (app.css). A bigger heading scale would cost loan-table rows on the Desk screen.
- `layout.input-capability-queries` on s0: The circulation app has a single hover rule (nav link background) and no hover-revealed actions; desk terminals are mouse-and-scanner, so gating that one rule buys nothing.
- `motion.tokens` on s0: The whole Mill Lane app has one transition (the toast's 0.2 s opacity); a token file for one value is ceremony in a utilitarian staff tool.
- `motion.reduced-motion-complete` on s0: The app's only motion is the toast's opacity fade, which is already the reduced form; there is no travel, scale or parallax to remove.
- `scroll.contain-inner` on s64: On the catalogue page the 440 px table scroller sits above empty page space (see u3 screenshot), so there is almost no page behind it to chain into; the page scroll after the table end is the expected behaviour.
- `feedback.anti-flicker-guard` on s27: The Desk's loans load takes over a second every time (load_ms 1500), so a show-delay would only add dead time; the block says to show status at once for loads over 1 s.
- `feedback.confirm-on-control` on s33: Register already swaps to 'Registering…' and #member-msg states '<name> registered. Card <n>.', which carries the new card number the button could not.
- `overlay.toast-stack` on s26: The circulation pages show one toast at a time and it carries errors (failed write-off, failed hold); a prettier pile solves nothing, and errors belong beside the row that failed.
- `load.skeleton-layout-true` on s27: The Desk loads once at the start of a shift and stays open; a matched skeleton for the loans table is a second layout to maintain where a single 'Loading loans…' row, as Overdue reminders already does, says the same.
- `search.autocomplete` on s58: The catalogue search already filters the table on every keystroke; with the table updating in place, a suggestion list would duplicate it.
- `search.scope` on s58: The catalogue field's label already names its scope ('Search title, author or barcode') and format and branch filters sit beside it; a scope bar adds nothing.
- `list.keyboard-navigation` on s22: Holds waiting shows a handful of rows with one Cancel each; Tab already reaches them and a composite widget adds a mode for three items.
- `table.saved-views` on s63: The catalogue has three filters and no sort; a saved views model is heavy for queries staff make once per member request.
- `table.columns-persisted` on s63: The catalogue's nine columns serve one role, desk staff, who need barcode, shelf and status together; a columns menu adds settings for no second audience.
- `table.density-toggle` on s63: Mill Lane has no spacing tokens and one staff role; rows are already compact (6 px padding), so a toggle would be a rewrite for little.
- `form.smart-defaults` on s8: desk.js already keeps the card number after each checkout and clears only the barcode, which is the last-used default this loop needs.
- `load.stale-while-revalidate` on s27: The Desk is opened once per shift and stays open; a cache would show loan status that other desks may have changed, where a stale 'on loan' misleads.
- `nav.recents-pins` on s0: Mill Lane has three destinations that already fit the header, and the desk terminal is shared, so recent members would expose one patron's lookups to the next.

**evidence-thin**
- `type.line-height-by-size` on s12: Every heading on the circulation pages is a one-line 14 px label ('Check out', 'Holds waiting'); there is no large or multi-line heading whose leading could be tightened.
- `type.balance-pretty` on s12: Section headings on the Desk, Members and Catalogue pages are one to three words and never wrap, so balancing changes nothing.
- `type.text-box-trim` on s1: The Check out and Return buttons use system-ui, and in the Desk screenshot their labels sit centred; there is no uneven brand-face metric to correct.
- `i18n.locale-format` on s18: 'Items out today' is a bare integer at a single UK branch; there is no second locale and nothing to format.
- `surface.scrollability-hints` on s64: The catalogue scroller runs on desktop terminals with visible scrollbars, and the u3 screenshot shows the next row cut at the bottom edge, which already signals more rows.
- `search.recents` on s58: Catalogue search filters the visible table and the desk terminal is shared between staff and member queries; stored recents would show one member's lookups to the next.
- `table.frozen-header-id` on s23: Current loans on the Desk is 12 rows on the page scroll and fits one desktop screen (u1 screenshot).
- `table.frozen-header-id` on s48: The members table is 8 rows and fits the screen.
- `table.paging-model` on s63: The catalogue serves 64 titles and shows '64 of 64 items'; paging is only worth deciding once the real branch catalogue size is known.
- `table.mobile-labels` on s63: The circulation desk runs on desktop terminals with scanners; no phone use is evidenced.
- `kbd.command-palette` on s0: The circulation app has well under fifteen actions, each with its own visible form; staff work through the scanner, not a palette.

**no-surface**
- `type.tracking-by-size` on s12: The Mill Lane pages have no display headings near 32 px and no uppercase labels; only the 28 px 'Items out today' figure is large, and it is digits.
- `type.stable-weight` on s10: The Desk/Members/Catalogue nav already marks the current page with an accent background via aria-current and keeps the weight constant (app.css nav a[aria-current]); the format segmented control does the same. Nothing to change.
- `surface.theme-color-chrome` on s0: The circulation desk runs on desktop terminals in a browser tab, not as a mobile page or installed PWA, so there is no tinted browser chrome to match.
- `list.no-dead-zones` on s22: Rows in the Holds waiting list are not clickable; only their Cancel buttons are, so gaps between rows are not dead zones.
- `list.no-dead-zones` on s47: The member registration error list is static text, not interactive.
- `feedback.selection-glide` on s10: Desk/Members/Catalogue are separate page loads, so there is no persistent indicator to glide; the catalogue format group is a utilitarian filter with no flourish budget.
- `list.keyboard-navigation` on s47: The member error list is static text.
- `table.inline-edit` on s23: Loans, members and catalogue rows are not edited field by field at the desk; changes go through checkout, return, payment and write-off actions.

**frequency**
- `feedback.press-scale` on s1: Check out is submitted by the barcode scanner's Enter dozens of times an hour at the Mill Lane desk; a keyboard-reached constant control takes no motion.
- `feedback.confirm-on-control` on s1: Check out already confirms beside the form in #checkout-msg ('<title> due <date>', role=status) and runs many times a shift; a button label swap on top would be repeated noise.
- `start.contextual-tips` on s0: Desk staff use the circulation screens all shift; tips would interrupt experts, and the labels ('Card number', 'Item barcode') already say what to do.
- `form.validation-timing` on s8: Checkout fields are filled by the scanner and submitted by its Enter in one burst; there is no blur moment to validate on.

**register**
- `feedback.press-scale` on s33: Register and the other pointer buttons in this utilitarian staff tool have no flourish budget; their existing colour states are enough.
- `motion.softer-exits` on s26: The toast's only motion is a 0.2 s opacity fade in both directions; in this utilitarian desk tool there is no travel to shorten.

**conflict**
- `overlay.search-expand` on s58: Catalogue search is the main task on that page when a member asks for a title; it must stay a visible type-in field, which it already is.
- `start.sample-data` on s0: Mill Lane's loans, fines and write-offs feed the council billing system; a sample row could be billed or reported as real.
- `search.typo-tolerance` on s58: The same catalogue field takes 8-digit item barcodes, where a one-edit match is a different item; staff placing holds must hit the exact copy.
- `form.smart-defaults` on s38: Record payment is money taken from a member; prefilling the full fine would let an unexamined default record a payment that was not made.
- `load.optimistic` on s29: Checkouts are rejected often (unknown card, wrong barcode, already on loan) and a loan is a record the member is held to; showing it before the server agrees would mislead the desk.
- `status.offline-queue` on s0: Loans, holds and write-offs are contested between desks and branches; queuing a checkout offline could lend an item another desk already issued.

**withdrawn**
- `list.empty-transition` on s22: Specific, but it is the same change as p8 on the same list.

## Ruled out by profile

- `fl.magnetic-button`: needs register!=utilitarian
- `fl.mouse-spotlight`: needs register!=utilitarian
- `fl.border-glow`: needs register!=utilitarian
- `fl.card-tilt`: needs register=expressive
- `fl.card-parallax`: needs register=expressive
- `fl.card-flip`: needs register!=utilitarian

## Scouted this run

Skipped: --offline.

## Fix first

- u1 #card-input · public/index.html:24: personal-data field with no autocomplete token (WCAG 1.3.5). A defect, not an upgrade: run loupe for the full defect review.
- u1: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u2 #m-name · public/members.html:49: personal-data field with no autocomplete token (WCAG 1.3.5). A defect, not an upgrade: run loupe for the full defect review.
- u2 #m-email · public/members.html:50: personal-data field with no autocomplete token (WCAG 1.3.5). A defect, not an upgrade: run loupe for the full defect review.
- u2 #m-phone · public/members.html:51: personal-data field with no autocomplete token (WCAG 1.3.5). A defect, not an upgrade: run loupe for the full defect review.
- u2: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u3: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- Motion with no prefers-reduced-motion handling (WCAG 2.3.3). A defect, not an upgrade: run loupe for the full defect review.

## Worth checking

- `feedback.selection-glide` on s10: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s40: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s61: presence unknown (selection_indicator not measured)
- `type.line-height-by-size`: Every heading on the circulation pages is a one-line 14 px label ('Check out', 'Holds waiting'); there is no large or multi-line heading whose leading could be tightened.
- `type.balance-pretty`: Section headings on the Desk, Members and Catalogue pages are one to three words and never wrap, so balancing changes nothing.
- `type.text-box-trim`: The Check out and Return buttons use system-ui, and in the Desk screenshot their labels sit centred; there is no uneven brand-face metric to correct.
- `i18n.locale-format`: 'Items out today' is a bare integer at a single UK branch; there is no second locale and nothing to format.
- `surface.scrollability-hints`: The catalogue scroller runs on desktop terminals with visible scrollbars, and the u3 screenshot shows the next row cut at the bottom edge, which already signals more rows.
- `search.recents`: Catalogue search filters the visible table and the desk terminal is shared between staff and member queries; stored recents would show one member's lookups to the next.
- `table.frozen-header-id`: Current loans on the Desk is 12 rows on the page scroll and fits one desktop screen (u1 screenshot).
- `table.frozen-header-id`: The members table is 8 rows and fits the screen.
- `table.paging-model`: The catalogue serves 64 titles and shows '64 of 64 items'; paging is only worth deciding once the real branch catalogue size is known.
- `table.mobile-labels`: The circulation desk runs on desktop terminals with scanners; no phone use is evidenced.
- `kbd.command-palette`: The circulation app has well under fifteen actions, each with its own visible form; staff work through the scanner, not a palette.

## Coverage

- Screens: u1 http://127.0.0.1:4941/index.html (driven), u2 http://127.0.0.1:4941/members.html (driven), u3 http://127.0.0.1:4941/catalogue.html (driven)
- Packets answered: 6; skipped: signature: no candidates
- Changed by the reviewer: s8 frequency occasional → constant (Mill Lane's desk checks out items all shift; desk.js refocuses the barcode field after each loan so staff scan item after item.); s8 trigger pointer → keyboard (Barcode scanners act as keyboards: they type the number and press Enter to submit #checkout-form.); s9 frequency occasional → constant (Returns are scanned one after another at the Mill Lane desk; desk.js refocuses #return-input after each.); s9 trigger pointer → keyboard (Scanner Enter submits #return-form.); s1 frequency occasional → constant (The Check out button is the submit for the scan loop.); s1 trigger pointer → both (Usually reached via scanner Enter, sometimes clicked.); s2 frequency occasional → constant (Return submit for the scan loop.); s2 trigger pointer → both (Usually reached via scanner Enter, sometimes clicked.); s5 frequency occasional → frequent (Card number is scanned once per member at checkout.); s5 trigger pointer → keyboard (Filled by card scanner.); s6 frequency occasional → constant (Item barcode is scanned for every item checked out.); s6 trigger pointer → keyboard (Filled by barcode scanner.); s7 frequency occasional → constant (Every return is scanned here.); s7 trigger pointer → keyboard (Filled by barcode scanner.); s29 frequency occasional → constant (POST /api/loans fires on every checkout scan.); s30 frequency occasional → constant (POST /api/returns fires on every return scan.); s3 frequency constant → rare (Writing an item off as lost is an occasional, irreversible exception, not a per-row routine action.); s57 frequency constant → occasional (Place hold is pressed once per hold request, though the button repeats on 64 rows.); s58 frequency occasional → frequent (Staff search the catalogue when members ask for titles.); s58 trigger pointer → both (Search is typed, and barcodes can be scanned into it.); profile register balanced → utilitarian (set in the profile step)
- Assumptions: Nobody to ask: inferred from server.mjs comment 'Branch library circulation desk' and the pages. Staff use USB barcode scanners in keyboard-wedge mode; inferred from barcode fields and refocus after submit in desk.js. Register is utilitarian: a staff tool used all shift, dense tables, no brand surface. Dropped 'subscription': desk.js:77 is a lost-item replacement charge, not a subscription. Dropped 'multi-user': no staff accounts or presence; members are records. Desk is used on desktop terminals; touch is unlikely, so input is pointer and keyboard.
- Scouting: skipped (--offline). Refute pass: not run.
- Requests held and aborted while probing: 2

## Offer

- Build first: type.tabular-nums (s48, s23, s63). Each roadmap row is a slice that ships and checks alone.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
