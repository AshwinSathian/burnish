# burnish report: Today · Hollins & Pike Field

Reviewed 2026-12-20 · 8 screen(s) · 231 surfaces · burnish 1

## Where it stands

Hollins & Pike Field is a plain, sound phone tool for gas engineers, and most catalogue patterns do not fit it: 42 were rejected, mainly because its lists are small and its register is utilitarian. What it lacks sits around the visit itself, under a weak signal. The safety-check rows have dead tap zones and a failed tick reverts silently, a dropped connection shows 'Visit not found', and Complete visit only names the missing checks after the server refuses. The roadmap starts there (p5, p14, p16, p19), then fixes touch feedback (p3, p7), the blank Today load and refetch (p9, p15) and offline queueing for visit writes (p18, effort L). Smaller Van stock helpers follow. One motion change is a removal (p8). Nothing here was tested on engineers or real devices; the verify steps are the checks to run.

Already there: 2 foundation, 1 feel, 4 flow, 0 signature.

First three moves: **list.no-dead-zones** (s113); **layout.input-capability-queries** (s0); **type.balance-pretty** (s138).

## House rules

- **motion.** Hollins & Pike Field is a utilitarian field tool: no motion on controls, menus or navigation. The only motion is a spinner where it is the sole sign of work in progress. *(from p8, r6, r15, r16)*
- **feedback and messages.** Every write that fails says what was not saved, in words beside the thing that failed, with Retry; nothing reverts silently. Messages to the office and restock requests show as sent only after the server confirms. *(from p14, p16, p17, r40, r41, a7)*
- **forms.** Prefill from what the page already knows (shortfalls, codes, check states) and check part codes on leaving the field; keep submit buttons enabled and let the server's message stand as the last word. *(from p12, p13, p10, p19, a4, r34)*
- **lists and data.** Van stock and the day's visits are small sets: filter in place by exact substring, show every column, keep the header in view; no saved views, density toggles, paging or fuzzy matching on part codes. *(from p11, r23, r26, r27, r29, r31, r32)*
- **navigation and state.** Three real-link tabs on every screen, current tab marked without a weight change; deep links carry ?q= into Van stock and nothing more. *(from a6, a2, r37, r38)*
- **loading.** Assume a weak mobile signal: show the last known list at once with its age, a static matched skeleton on the first load, live data for stock levels, and queue reversible visit writes when offline; Complete visit stays an online action. *(from p9, p15, p18, r42, r12)*
- **keyboard.** Touch is primary; keyboard paths stay native (Escape closes More and returns focus) and there are no shortcuts or command palette to learn. *(from p3, p7, r9)*
- **emphasis.** Emphasis budget is zero: the brand green marks the primary action and the current tab only; the safety checks and Complete visit get emphasis through larger targets and plain status lines, not decoration. *(from p5, p7, p19, r3, r4)*

## Roadmap

### 1. No dead zones between rows and menu items · adopt
- What: `list.no-dead-zones`, form `label-hit` [none]
- Where: [public/job.html:47](public/job.html#L47) (u5 #checks)
- Because: Ticking the six safety checks is a core verb of every visit, often with gloves or a dirty thumb; today the 10 px row padding and the 12 px gap beside the 22 px checkbox are dead, so a tap near the box does nothing. Making the whole row the label turns each check into a full-width target.
- Evidence: s113.count_in_container, p.input, p.core_verbs
- Cost: effort S; a11y: 2.5.8 met with room to spare; rows must not overlap; risk: the row's disabled state while saving must also cover the label
- Grade: C · tier foundation
- Verify: On job.html?id=4181 at 390 px, tap the left padding and the gap beside each checkbox; each toggles its check and posts once.

### 2. Hover styles keyed to input, not width · adopt
- What: `layout.input-capability-queries`, form `gated-hover` [none]
- Where: product
- Because: Engineers use Hollins & Pike Field by touch on a phone, and six ungated :hover rules (job card border, .btn darkening, menu rows) stick after a tap, so a tapped Send or Complete visit stays dark as if still pressed. The mobile tab bar already cancels its hover by hand at app.css:197; one query replaces that patch.
- Evidence: s0.hover_rules, s0.hover_gated, p.input
- Cost: effort S; a11y: none; focus styles stay outside the query; risk: touch laptops lose hover tint, which is acceptable
- Grade: V · tier foundation
- Verify: In device emulation with touch, tap Send and a job card; no darkened or bordered hover state remains after release. With a mouse, hover still shows.

### 3. Balanced headings, pretty paragraphs · adopt
- What: `type.balance-pretty`, form `headings-balance` [none]
- Where: [public/job.html:22](public/job.html#L22) (u6 #job-title)
- Because: Visit titles are customer and site names of very different lengths ('The Larches Care Home', 'Sunita & Paul Webb'); on a phone beside the More button they wrap with one orphaned word. Balancing the h1 keeps the name readable at a glance on arrival.
- Evidence: s138.balanced, p.purpose
- Cost: effort S; a11y: none; risk: none; falls back to normal wrapping
- Grade: V · tier foundation · support: text-wrap: pretty limited (Chrome 117, Safari 26, no Firefox); balance widely available; checked 2026-12-20 on webstatus.dev; fallback: norm
- Verify: At 390 px open job.html?id=4182 and 4184; the h1 breaks into two even lines, not one line plus a single word.

### 4. Leading that tightens as size grows · adopt
- What: `type.line-height-by-size`, form `stepped` [none]
- Where: [public/job.html:22](public/job.html#L22) (u6 #job-title)
- Because: Every heading inherits body line-height 1.5 from app.css:20, so a long visit title such as 'The Larches Care Home' or 'Sunita & Paul Webb' that wraps on the engineer's phone splits into two loose lines above the address. A heading step of about 1.2 keeps the customer name as one block.
- Evidence: p.purpose, p.platforms, s138.balanced
- Cost: effort S; a11y: 1.4.12: no fixed heights on headings, so user spacing still fits; risk: none; one rule on h1-h3
- Grade: C · tier foundation
- Verify: At 390 px wide open job.html?id=4182; the two-line h1 lines sit about 1.2 apart and nothing clips with a user line-height of 1.5.

### 5. Browser chrome matches the page · adapt
- What: `surface.theme-color-chrome`, form `per-scheme` [none], adapted: One tag only, since there is no dark theme: <meta name="theme-color" content="#0e5a4a"> matching --brand.
- Where: product
- Because: Hollins & Pike Field's top bar is solid brand green on every page, and on Android Chrome the white browser bar above it splits the header in two on the engineer's phone.
- Evidence: s0.theme_color, s0.dark_theme
- Cost: effort S; a11y: none; risk: ignored by Firefox and possibly iOS Safari
- Grade: C · tier foundation · support: meta theme-color limited (Chrome Android 92, Safari 15; no Firefox), checked 2026-12-20 on webstatus.dev; fallback: the browser's default ch
- Verify: Open index.html in Chrome on Android (or devtools mobile); the browser bar is #0e5a4a and meets the top bar with no seam.

### 6. Press scale · adapt
- What: `feedback.press-scale`, form `tint-only` [none], adapted: No transform: an :active fill of --brand-dark on .btn and #e8eef0 on .btn.quiet, applied outside the hover query so it shows on touch.
- Where: [public/job.html:79](public/job.html#L79) (u5 #complete)
- Because: Once hover is gated for touch, Hollins & Pike's Complete visit and Send buttons have no pressed state at all on the engineer's phone, and Complete visit is the one press that sends the job sheet and safety record. A darker fill while the thumb is down acknowledges the tap; a utilitarian field tool needs no squish.
- Evidence: s92.press_feedback, s92.transition, p.input, p.register
- Cost: effort S; a11y: 2.3.3 not engaged (no motion); risk: none
- Grade: C · tier feel · depends on layout.input-capability-queries
- Verify: In touch emulation hold Complete visit on job.html?id=4181; the fill turns --brand-dark while held and returns on release.

### 7. Skeletons that match the content, handed off in place · adopt
- What: `load.skeleton-layout-true`, form `static-matched` [none]
- Where: [public/index.html:33](public/index.html#L33) (u1 body)
- Because: Today's visits is the first screen an engineer opens each morning, and for the measured 1.5 s the list is a blank page under the heading with no sign it is loading. Six grey card shapes at the job-card size (time column, name, address) show the day is coming and hand off in place.
- Evidence: s15.skeleton, s15.load_ms, p.frequency
- Cost: effort S; a11y: 4.1.3: aria-busy on #jobs, cleared when cards render; risk: the skeleton must follow .job-card if its grid changes
- Grade: V · tier feel
- Verify: Throttle to Slow 3G and load index.html; six static placeholders at card size show, then cards replace them with no layout shift (CLS 0 in the performance panel).

### 8. Origin-aware menus and popovers · adopt
- What: `overlay.origin-aware`, form `instant` [none]
- Where: [public/job.html:27](public/job.html#L27) (u5 #more-menu)
- Because: The visit page's More menu (Call customer, Directions, Print job sheet) scales in from its own centre (app.css:113), so it blooms in mid-air rather than from the More button it hangs from. For a utilitarian field tool the cheaper correct fix is to drop the pop: the menu appears at once under the button, which also settles reduced motion for it.
- Evidence: s117.origin, p.input, p.frequency
- Cost: effort S; a11y: 2.3.3 met by removing the motion; focus already moves into the menu on open; risk: none
- Grade: C · tier feel · support: popover is Baseline newly available (2025-01-27) and @starting-style newly available (2024-08-06), checked 2026-12-20 on webstatus.dev; fall
- Verify: Open More on job.html?id=4181; the menu is fully visible on the first frame with no scale, and focus is on Call customer.

### 9. Optimistic update with visible rollback · adapt
- What: `load.optimistic`, form `local-optimistic` [none], adapted: The safety-check box already shows its new state natively; stop disabling it during the POST, and on failure revert it with an inline 'Not saved: <check>. Retry' line under the checks list instead of the silent flip back at job.html:124.
- Where: u5 #c0
- Because: Engineers tick six safety checks per visit and today each tick greys the box for the round trip, then on a failed request quietly unticks it (job.html:124). On a weak signal an engineer can walk away believing 'Flue integrity' was recorded when it was not, and Complete visit then fails with 409. The tick should stay instant and a failure must be said in words.
- Evidence: s121.optimistic, s121.pending_state, p.core_verbs, p.audience
- Cost: effort S; a11y: 4.1.3: failure announced in a polite status region; 1.4.1: message in text; risk: two quick toggles of one check can race; send the latest state per check
- Grade: C · tier flow
- Verify: Block /api/jobs/*/checks in devtools, tick Burner pressure on job.html?id=4181; it stays enabled, reverts, and 'Not saved: Burner pressure. Retry' appears; Retry with the block removed saves it.

### 10. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: u5 body, u2 body
- Because: If the visit request fails for any reason, including no signal, the visit page says 'Visit not found' with the raw error, and the engineer standing at the door loses the gate code, phone number and checks with no way back but the browser. The failure should say the visit could not be loaded, whether because offline, and offer Retry in place.
- Evidence: s120.error_generic, s120.error_retry, p.audience
- Cost: effort S; a11y: 4.1.3: role=alert on the failure; 3.3.3; risk: a real 404 must still read as not found
- Grade: V · tier flow
- Verify: Set devtools offline and load job.html?id=4181; the page says it could not load the visit because there is no connection and shows Retry; going online and pressing Retry loads it.

### 11. Show cached data, refresh in the background, say so · adopt
- What: `load.stale-while-revalidate`, form `timestamp` [none]
- Where: [public/index.html:33](public/index.html#L33) (u1 body)
- Because: The engineer returns to Today's visits after every job, and each return blanks the list for 1.5 s while it refetches the same six visits. Rendering the last list at once with 'Updated 13:42' and replacing it in place when fresh data lands keeps the next address on screen; the timestamp matters because the office can reschedule a visit during the day.
- Evidence: s15.load_ms, s15.skeleton, p.frequency, p.audience
- Cost: effort S; a11y: 4.1.3: announce only when the list changed; risk: a completed visit must show as done on return, so the cache updates after Complete visit
- Grade: V · tier flow · depends on load.skeleton-layout-true
- Verify: Open Today, open a visit, go back with Slow 3G throttling; the previous list shows immediately with an Updated time, and swaps in place when the request finishes.

### 12. Offline state with queued writes · adapt
- What: `status.offline-queue`, form `banner-and-queue` [none], adapted: Scoped to the visit page: cache each of today's visits for reading offline (notes, phone, checks), queue safety-check ticks and office messages in an outbox with a pending mark, flush on the online event, and keep Complete visit online-only with a line saying it will be available when back online.
- Where: product
- Because: Hollins & Pike engineers work inside customers' homes, plant rooms and rural villages such as Heptonstall and Mytholm, where signal drops mid-visit. Today every check tick and message fails on a dropped connection; the checks are reversible, one engineer owns each visit, and they replay safely, so they can wait for the signal. Completing the visit sends the safety record and stays a live action.
- Evidence: p.platforms, p.traits, p.audience, p.frequency
- Cost: effort L; a11y: 4.1.3: announce offline and back online; pending marks in text, not colour; risk: replay must be idempotent per check; a check changed by the office while offline needs last-write-wins
- Grade: V · tier flow · depends on load.optimistic, status.recoverable-error · support: background-sync limited (Chromium only), checked 2026-12-20 on webstatus.dev; fallback: flush the outbox on the `online` event and on next a
- Verify: Open job.html?id=4181, go offline in devtools, tick two checks and send a message; a banner says offline, each item is marked pending; go online and both checks and the message reach the server once.

### 13. Defaults chosen for the user · adapt
- What: `form.smart-defaults`, form `typical-value` [none], adapted: Each line in the Below minimum box gets a 'Request' action that fills Request restock with that part's code and the shortfall (minimum minus on van) as Quantity.
- Where: [public/stock.html:33](public/stock.html#L33) (u2 #restock-form)
- Because: Van stock already lists the four parts below minimum with '0 of 2' counts right above the restock form, yet requesting them means retyping each code and working out the quantity. The page knows both values; filling them leaves the engineer to confirm and send.
- Evidence: p.purpose, p.frequency, p.audience
- Cost: effort S; a11y: 3.3.2: prefilled fields keep their labels; focus moves to Quantity after filling; risk: none; the engineer still presses Send request
- Grade: V · tier flow
- Verify: On stock.html press Request on Flame sensing electrode (0 of 2); Part code reads BX-5114068 and Quantity 2, with focus in Quantity.

### 14. Zero-result recovery · adapt
- What: `search.zero-results`, form `create-it` [none], adapted: The no-match row ('No parts match …') gains one action, 'Request from stores', which scrolls to Request restock with the typed text in Part code when it matches a known code from the datalist.
- Where: [public/stock.html:73](public/stock.html#L73) (u2 #filter)
- Because: When an engineer filters Van stock for a part and it is not on the van, the next move is always to ask stores for it, and today the dead-end row leaves them to scroll down and retype the code. The Request restock form is already on the same page.
- Evidence: p.purpose, p.audience
- Cost: effort S; a11y: 4.1.3: the no-match row is announced as status; the action is a real button; risk: a free-text name must not be pasted into Part code as if it were a code
- Grade: R · tier flow
- Verify: On stock.html type 'GW-9999'; the row says no parts match and offers Request from stores; activating it focuses Part code with GW-9999 filled.

### 15. Validate on leave, clear on fix · adopt
- What: `form.validation-timing`, form `blur-then-live` [none]
- Where: [public/stock.html:33](public/stock.html#L33) (u2 #restock-form)
- Because: The Request restock form is novalidate with no client checks, so an engineer who types a part code with a slip or a quantity over 50 only learns it from the server after pressing Send request. Checking Part code against the van's own code list on leaving the field, and clearing the message as it is fixed, catches the slip while the engineer is still on the field.
- Evidence: s22.validates_on, s22.required, p.audience
- Cost: effort S; a11y: 3.3.1 and 3.3.3 with aria-describedby on each field; no focus moves on blur; risk: codes not on the van but valid at stores must still be allowed, so an unknown code warns rather than blocks
- Grade: R · tier flow
- Verify: On stock.html type 'BX-511' in Part code and tab out; a message under the field says it is not a known code; completing it to BX-5114068 clears the message on that keystroke.

### 16. Frozen header row and identifier column · adopt
- What: `table.frozen-header-id`, form `sticky-header` [none]
- Where: u2 table
- Because: The Van stock table runs 18 rows, longer than a screen, with two bare numeric columns side by side: On van and Minimum. Once the header scrolls away an engineer checking whether there is a spare fan assembly can read '1 1' without knowing which is which.
- Evidence: s30.rows, s30.frozen_header, p.audience
- Cost: effort S; a11y: 2.4.11: scroll-padding so focused rows are not hidden under the header; real th with scope; risk: the sticky header must sit below nothing on mobile, since the top bar does not stick
- Grade: V · tier flow
- Verify: On stock.html at 1440 and 390 px, scroll to Compression olives; the Part / On van / Minimum header stays visible at the top.

## Off catalogue

### 1. Complete visit shows how many safety checks remain and names them before it is p · adapt
- What: Complete visit shows how many safety checks remain and names them before it is pressed, instead of only after the server refuses., adapted: Under 'Finish visit', a live line '2 checks left: Flue integrity, Safety devices' that updates on each tick and reads 'All checks done' at six of six; the button stays enabled and still shows the server's 409 message if pressed early.
- Where: [public/job.html:79](public/job.html#L79) (u5 #complete)
- Because: Completing the visit is the engineer's core verb, and the server refuses it with 409 'Finish these checks first' when any of the six safety checks is unticked. On a phone the checks list is two screens above Finish visit, so the engineer only learns what is missing after pressing. The page already has the check states, so it can say so where the engineer is about to press.
- Evidence: p.core_verbs, s92.press_feedback, p.audience
- Cost: effort S; a11y: 4.1.3: the line is a polite status; 1.4.1 text not colour; risk: the client list of required checks must match the server's
- Grade: J · tier flow
- Verify: On job.html?id=4181 with 4 of 6 ticked, Finish visit reads '2 checks left: …'; tick both and it reads 'All checks done'; Complete visit then succeeds.

- Avoid when: Disabling the button with no reason given; blocking completion on checks that the server does not require.

### 2. A long-running export shows determinate progress from the server's done and tota · adapt
- What: A long-running export shows determinate progress from the server's done and total counts instead of an indefinite spinner., adapted: The export status shows 'Building export: 23 of 63 job sheets' with a native <progress> element, updated on each 2 s poll from /api/exports/:id, which already returns done and total.
- Where: [public/reports.html:44](public/reports.html#L44) (u3 #export)
- Because: Reports' payroll export says 'Keep this page open, it can take a minute' over a spinner, while the server already reports done of total on every poll. An engineer finishing paperwork in the van before the 24th can see whether to wait or come back.
- Evidence: s53.pending_state, s53.optimistic, p.audience
- Cost: effort S; a11y: 4.1.3: progress has an accessible name; announce completion once; risk: none
- Grade: J · tier flow
- Verify: On reports.html press Build export; the status shows a progress bar and 'n of 63' rising on each poll, then Download export.

- Avoid when: Inventing an estimate the server does not give; a progress bar that jumps backwards.

## Already there

- `type.tabular-nums` on s11, s30, s49 (s11.tabular, s30.tabular, s49.tabular)
- `type.stable-weight` on s100 (s100.count_in_container, p.register)
- `feedback.instant-pending` on s33, s53, s87, s88, s121, s122, s123, s157, s158, s159, s193, s194, s195, s229, s230, s231 (s33.pending_state, s33.optimistic, s53.pending_state, s53.optimistic, s87.pending_state, s87.optimistic, s88.pending_state, s88.optimistic, s121.pending_state, s121.optimistic, s122.pending_state, s122.optimistic, s123.pending_state, s123.optimistic, s157.pending_state, s157.optimistic, s158.pending_state, s158.optimistic, s159.pending_state, s159.optimistic, s193.pending_state, s193.optimistic, s194.pending_state, s194.optimistic, s195.pending_state, s195.optimistic, s229.pending_state, s229.optimistic, s230.pending_state, s230.optimistic, s231.pending_state, s231.optimistic)
- `form.submit-stays-enabled` on s22, s37, s65, s99, s135, s171, s207 (s22.disabled_until_valid, s37.disabled_until_valid, s65.disabled_until_valid, s99.disabled_until_valid, s135.disabled_until_valid, s171.disabled_until_valid, s207.disabled_until_valid)
- `form.autocomplete-tokens` on s19, s20, s21, s36, s63, s64, s97, s98, s133, s134, s169, s170, s205, s206 (s19.autocomplete_missing, s20.autocomplete_missing, s21.autocomplete_missing, s36.autocomplete_missing, s63.autocomplete_missing, s64.autocomplete_missing, s97.autocomplete_missing, s98.autocomplete_missing, s133.autocomplete_missing, s134.autocomplete_missing, s169.autocomplete_missing, s170.autocomplete_missing, s205.autocomplete_missing, s206.autocomplete_missing)
- `nav.real-links` on s8, s23, s38, s66, s100, s136, s172, s208 (s8.is_anchor, s23.is_anchor, s38.is_anchor, s66.is_anchor, s100.is_anchor, s136.is_anchor, s172.is_anchor, s208.is_anchor)
- `overlay.message-routing` on s14, s32, s50, s52, s84, s86, s118, s120, s154, s156, s190, s192, s226, s228 (s14.toast_errors, s32.toast_errors, s50.toast_errors, s52.toast_errors, s84.toast_errors, s86.toast_errors, s118.toast_errors, s120.toast_errors, s154.toast_errors, s156.toast_errors, s190.toast_errors, s192.toast_errors, s226.toast_errors, s228.toast_errors)

## Considered and rejected

**evidence-thin**
- `type.hierarchy-roles` on s10: Hollins & Pike Field already runs a short scale (h1 1.65rem, h2 1.15rem, body 1rem, stat values 2.5rem) and the Today, Van stock and visit screenshots read in a clear order: customer name, card heading, body. Nothing competes.
- `type.three-text-levels` on s75: The office notes on a visit (gate codes, dogs, sign-in rules) are primary content the engineer must read, so they rightly take --ink; secondary text already uses --ink-2. A third level would only fade information the engineer needs on the doorstep.
- `type.text-box-trim` on s57: Hollins & Pike buttons are 44 px flex-centred with system-ui, whose vertical metrics are even; the Complete visit and Send labels sit centred in the screenshots.
- `layout.optical-alignment` on s110: The three tab icons are symmetric stroke glyphs (calendar, box, bar chart) and sit centred over their labels in the mobile screenshots of Hollins & Pike Field; there is no play or arrow glyph to correct.
- `i18n.locale-format` on s44: Hours, visits and miles on Reports are small integers (113, 63, 537) for one UK firm, and fmtDate already formats with en-GB; there is no second locale to serve.
- `feedback.confirm-on-control` on s16: After a restock request the Van stock form already prints 'Requested 2 × Pressure sensor.' directly under Send request and resets, so the confirmation is beside the control already.
- `list.partial-update` on s30: The Van stock filter runs in memory over 18 parts and repaints the table on each keystroke with no fetch, so there is no pending period to show.
- `surface.scrollability-hints` on s116: The visit message thread holds a few messages per job and scrolls to the latest on load, and the analyser log fills top-down as readings arrive; neither hides content an engineer would miss.
- `search.autocomplete` on s18: Van stock holds 18 lines and the filter already narrows the table on each keystroke; a suggestion list over 18 parts adds a layer for nothing.
- `search.recents` on s18: The Van stock filter is a filter over a visible 18-row table, so the table itself is the memory.
- `search.scope` on s18: The filter searches one thing, this van's parts, and its placeholder already says 'Filter by name or code'.
- `table.saved-views` on s30: Van stock is one 18-row table with a single text filter; there is no combination of filters worth naming.
- `table.columns-persisted` on s30: Van stock has three columns and every engineer needs all three; there is nothing to hide.
- `table.inline-edit` on s30: Van stock counts come from the stores system and change when parts are allocated to visits; the engineer's way to change them is the restock request, not editing a cell.
- `table.paging-model` on s30: One van carries about 18 lines; the whole list fits on one page.
- `table.mobile-labels` on s30: On a phone Van stock already drops the Minimum column (hide-sm) and keeps Part and On van, which read fine at 390 px in the mobile screenshot.
- `form.paste-friendly` on s19: Nothing in Hollins & Pike Field blocks paste, and part codes keep their dash and case, so there is nothing to normalise safely.
- `nav.url-as-state` on s30: Van stock already reads ?q= so a part link from a visit opens filtered; writing every keystroke back serves a single engineer who can retype a filter over 18 rows in a second.
- `nav.recents-pins` on s0: An engineer's day is six visits, all listed on Today; recents would duplicate the home screen.
- `load.wait-ladder` on s31: Van stock already shows a module spinner with 'Loading van stock…' for its 1.5 s load, which is the ladder's looped-module rung; the Today screen's blank wait is handled by the skeleton adopted in feel.

**native-does-it**
- `type.tracking-by-size` on s10: The app sets system-ui, whose SF and Segoe faces already track by size; the largest heading is 26 px and there are no uppercase labels in Hollins & Pike Field to open up.

**cost-exceeds-gain**
- `motion.tokens` on s0: The whole app has two animations (the More menu pop and the loading spinner); a token file for a utilitarian field tool with two values is ceremony.
- `overlay.anchor-positioning` on s117: The visit's More menu is placed by plain CSS (absolute, right 0, below the button) with no JS measuring, and the button always sits at the top right of the visit header, so there is no edge to flip from.
- `scroll.contain-inner` on s116: On the engineer's phone the 280 px message thread fills much of the screen in a long visit page; with contain, a swipe that starts on the thread stops dead at its end instead of carrying on down to Parts and Finish visit. Chaining is the right behaviour here.
- `scroll.contain-inner` on s115: Same as the thread: the 220 px analyser log sits mid-page on the visit screen, and the engineer expects a swipe there to keep scrolling toward Messages and Finish visit.
- `feedback.anti-flicker-guard` on s15: Every Hollins & Pike data load measured 1.5 s, and on a van's mobile signal they will be slower still; a show-delay would only add dead time before the engineer sees anything.
- `form.focus-first-error` on s22: Request restock has two required fields, both on screen with the Send button; once errors show beside the fields there is no off-screen first error to jump to.

**conflict**
- `list.no-dead-zones` on s13: The Today visit cards are deliberately separate bordered cards 12 px apart, each a 44 px+ touch target; the gap is what separates one customer from the next.
- `feedback.confirm-on-control` on s91: Sending a message to the office appends the engineer's own bubble to the thread and clears the field; the new message is the confirmation, and a 'Sent' label on the button would say it twice.
- `overlay.search-expand` on s18: On Van stock, finding a part by name or code is the main task, and the filter is rightly an always-visible field; collapsing it behind a button would add a tap every time an engineer checks for a part.
- `search.typo-tolerance` on s18: Half of what engineers type into the Van stock filter is part codes such as BX-5114068, where a one-edit match is a different part; with 18 lines exact substring matching is the safe choice.
- `load.optimistic` on s122: A message to the office is seen by another person; showing it as sent before the server confirms would let an engineer believe the office knows about a no-access visit when it does not. The current wait-then-append is right.
- `load.optimistic` on s33: A restock request goes to the stores team for packing; a false 'Requested' would leave the engineer without the part next morning.
- `load.stale-while-revalidate` on s31: Van stock levels change as parts are allocated; a stale 'On van 1' could send an engineer to a job expecting a part that is gone. Stock should load fresh.

**frequency**
- `feedback.selection-glide` on s100: The Today, Van stock and Reports tab bar is on every screen and each tab is a separate HTML page load, so there is no persisting indicator to slide and a constant surface takes no motion.
- `load.skeleton-layout-true` on s51: Reports is opened about once a month for payroll and already shows '–' in each stat card while loading; a matched skeleton is a second layout to maintain for a rare screen.
- `start.contextual-tips` on s0: Engineers work these same three screens every day; a tip on the visit page would interrupt a person standing in a customer's kitchen. Unclear controls should be relabelled instead.
- `table.frozen-header-id` on s49: The Reports By day table is read once a month at payroll time and its four columns are labelled clearly enough; pinning adds nothing for a rare screen.

**no-surface**
- `feedback.number-roll` on s11: The 08:00-style visit times on Today are appointment slots from the server; they never change while the engineer watches.
- `start.sample-data` on s0: Hollins & Pike Field opens on visits the office has already dispatched to the engineer; there is no blank workspace, and a sample visit or part could be mistaken for a real job or safety record.
- `form.otp` on s19: #r-code is a stores part code (VA-0020135), not a one-time code; the app has no sign-in step.

**register**
- `table.density-toggle` on s30: A utilitarian touch tool used on phones by engineers; compact rows would shrink touch targets and nobody spends hours in this table.

**withdrawn**
- `motion.reduced-motion-complete` on s0: It named this app's menu pop.

## Ruled out by profile

- `kbd.command-palette`: needs input:keyboard
- `list.keyboard-navigation`: needs input:keyboard
- `fl.magnetic-button`: needs register!=utilitarian
- `fl.particle-burst`: needs register!=utilitarian
- `fl.mouse-spotlight`: needs register!=utilitarian
- `fl.border-glow`: needs register!=utilitarian
- `fl.card-tilt`: needs register=expressive
- `fl.card-parallax`: needs register=expressive
- `fl.card-flip`: needs register!=utilitarian

## Scouted this run

Skipped: --offline.

## Fix first

- u2: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u3: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u4: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u5: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u6: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u7: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u8: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- Motion with no prefers-reduced-motion handling (WCAG 2.3.3). A defect, not an upgrade: run loupe for the full defect review.

## Worth checking

- `feedback.selection-glide` on s8: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s23: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s38: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s66: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s100: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s136: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s172: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s208: presence unknown (selection_indicator not measured)
- `type.hierarchy-roles`: Hollins & Pike Field already runs a short scale (h1 1.65rem, h2 1.15rem, body 1rem, stat values 2.5rem) and the Today, Van stock and visit screenshots read in a clear order: customer name, card heading, body. Nothing competes.
- `type.three-text-levels`: The office notes on a visit (gate codes, dogs, sign-in rules) are primary content the engineer must read, so they rightly take --ink; secondary text already uses --ink-2. A third level would only fade information the engineer needs on the doorstep.
- `type.text-box-trim`: Hollins & Pike buttons are 44 px flex-centred with system-ui, whose vertical metrics are even; the Complete visit and Send labels sit centred in the screenshots.
- `layout.optical-alignment`: The three tab icons are symmetric stroke glyphs (calendar, box, bar chart) and sit centred over their labels in the mobile screenshots of Hollins & Pike Field; there is no play or arrow glyph to correct.
- `i18n.locale-format`: Hours, visits and miles on Reports are small integers (113, 63, 537) for one UK firm, and fmtDate already formats with en-GB; there is no second locale to serve.
- `feedback.confirm-on-control`: After a restock request the Van stock form already prints 'Requested 2 × Pressure sensor.' directly under Send request and resets, so the confirmation is beside the control already.
- `list.partial-update`: The Van stock filter runs in memory over 18 parts and repaints the table on each keystroke with no fetch, so there is no pending period to show.
- `surface.scrollability-hints`: The visit message thread holds a few messages per job and scrolls to the latest on load, and the analyser log fills top-down as readings arrive; neither hides content an engineer would miss.
- `search.autocomplete`: Van stock holds 18 lines and the filter already narrows the table on each keystroke; a suggestion list over 18 parts adds a layer for nothing.
- `search.recents`: The Van stock filter is a filter over a visible 18-row table, so the table itself is the memory.
- `search.scope`: The filter searches one thing, this van's parts, and its placeholder already says 'Filter by name or code'.
- `table.saved-views`: Van stock is one 18-row table with a single text filter; there is no combination of filters worth naming.
- `table.columns-persisted`: Van stock has three columns and every engineer needs all three; there is nothing to hide.
- `table.inline-edit`: Van stock counts come from the stores system and change when parts are allocated to visits; the engineer's way to change them is the restock request, not editing a cell.
- `table.paging-model`: One van carries about 18 lines; the whole list fits on one page.
- `table.mobile-labels`: On a phone Van stock already drops the Minimum column (hide-sm) and keeps Part and On van, which read fine at 390 px in the mobile screenshot.
- `form.paste-friendly`: Nothing in Hollins & Pike Field blocks paste, and part codes keep their dash and case, so there is nothing to normalise safely.
- `nav.url-as-state`: Van stock already reads ?q= so a part link from a visit opens filtered; writing every keystroke back serves a single engineer who can retype a filter over 18 rows in a second.
- `nav.recents-pins`: An engineer's day is six visits, all listed on Today; recents would duplicate the home screen.
- `load.wait-ladder`: Van stock already shows a module spinner with 'Loading van stock…' for its 1.5 s load, which is the ladder's looped-module rung; the Today screen's blank wait is handled by the skeleton adopted in feel.

## Coverage

- Screens: u1 http://127.0.0.1:5041/index.html (driven), u2 http://127.0.0.1:5041/stock.html (driven), u3 http://127.0.0.1:5041/reports.html (driven), u4 http://127.0.0.1:5041/job.html?id=4180 (driven), u5 http://127.0.0.1:5041/job.html?id=4181 (driven), u6 http://127.0.0.1:5041/job.html?id=4182 (driven), u7 http://127.0.0.1:5041/job.html?id=4183 (driven), u8 http://127.0.0.1:5041/job.html?id=4184 (driven)
- Packets answered: 6; skipped: signature: no candidates
- Changed by the reviewer: s3 frequency occasional → frequent (The Today list is the engineer's home; each visit card is opened several times a day between jobs.); s4 frequency occasional → frequent (Same Today visit card list as s3, opened between every job.); s113 frequency occasional → frequent (Six safety checks are ticked on every gas visit, several visits a day.); s97 frequency occasional → frequent (Safety check checkbox, ticked on every visit.); s92 frequency occasional → frequent (Complete visit is pressed once per visit, five or six times a day.); s100 frequency occasional → constant (The bottom tab bar (Today, Van stock, Reports) is on every screen on mobile.); s40 frequency occasional → rare (Reports is a monthly payroll export page, visited around the 24th.); s34 frequency occasional → rare (Payroll export is built once a month.); profile register balanced → utilitarian (set in the profile step)
- Assumptions: No README or .burnish.md; purpose and audience inferred from page copy (Today's visits, Safety checks, Flue gas analyser, Van stock, Export for payroll). Engineers use it on a phone in customer homes and vans, often with poor signal; register set to utilitarian because it is a work tool used under time pressure. Nobody available to answer profile questions; nothing is ruled out.
- Scouting: skipped (--offline). Refute pass: not run.
- Requests held and aborted while probing: 17

## Offer

- Build first: list.no-dead-zones (s113). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
