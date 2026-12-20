# burnish report: Tasks · tally

Reviewed 2026-12-20 · 7 screen(s) · 135 surfaces · burnish 1

## Where it stands

tally's strongest upgrades are finishing code it already half-wrote: push the filter into the URL so Copy link and Back work (p21), replace window.confirm with the unused offerUndo bar and /restore route (p9), anchor the Account menu that currently opens at the viewport's top-left (p3), and give the unreachable shortcuts dialog an opener and the ? key (p4, p12). Then Add task pending state against double adds (p8), a real Stop on the Assistant (p22), a retry on the tasks load error (p20) and the forms fixes on Settings. Fix first (defects, not reviewed here): the header search #search has no handler, so typing filters nothing; remove the decorative team.svg from the Tasks screen, the unused .skeleton shimmer CSS and the projects table's 420px inner scroller. No signature motion: register is utilitarian.

Already there: 11 foundation, 9 feel, 9 flow, 0 signature.

First three moves: **overlay.anchor-positioning** (s20); **overlay.invoker-commands** (s21); **list.no-dead-zones** (s17).

## House rules

- **motion.** tally's motion stays on the --dur-1/--dur-2 tokens with --ease-out, micro only, and every transition gets an instant form under prefers-reduced-motion; no signature motion (budget 0). *(from p7, p9, r45, r51, r55)*
- **feedback and messages.** Results and failures go to the page's role=status/role=alert region next to the work, naming the task and saying whether anything was saved; no toasts. *(from p20, p9, r42, r43)*
- **forms.** Fields carry their autocomplete token and inputmode, accept pasted values with separators, and validate on leave once touched; one explicit Save per form. *(from p15, p16, p17, p18)*
- **lists and data.** Numbers use tabular figures and Intl formatting; reversible deletes run at once with Undo, never window.confirm; tables flow with the page under a sticky header instead of inner scrollers. *(from p1, p2, p5, p9, p11, r59, r60)*
- **navigation and state.** View state such as the task filter lives in the URL so Copy link, reload and Back reproduce it; the four page links stay visible at every width. *(from p21, p14, r40)*
- **loading.** Writes that the server assigns ids for show a pending state on the control; check-offs stay optimistic with visible rollback; no skeletons without measured slow loads. *(from p8, r56, r41)*
- **keyboard.** Every shortcut tally advertises is bound, listed in the ? dialog generated from the SHORTCUTS map, and single-key shortcuts can be switched off in Settings. *(from p4, p12, p13)*
- **emphasis.** Decoration earns no space on working screens: no illustrations, glows or reveals; the accent is kept for the primary action. *(from r34, r35, r58)*

## Roadmap

### 1. CSS anchor positioning with flip fallbacks · adopt
- What: `overlay.anchor-positioning`, form `css-anchor` [none]
- Where: [public/index.html:16](public/index.html#L16) (u1 #acct-menu)
- Because: tally's Account menu is a popover with position:absolute and margin:0, so it opens at the viewport's top-left (measured left 15px, top 0) while its button sits at x≈1099 on a 1200px viewport; anchoring it to #menu-btn puts it under the button with no JS.
- Evidence: s20.origin, p.platforms
- Cost: effort S; a11y: 1.4.10: the flipped menu stays inside 320px; aria-haspopup already wired; risk: older engines get the @supports static fallback (right-aligned under the header)
- Grade: V · tier foundation · support: anchor-positioning Baseline newly available since 2026-12-08 (Safari 2026-09-14, Chrome 2026-11-03, Firefox 2026-12-08 for the full feature 
- Verify: Open Account at 1200px and 320px wide: the menu's top-left sits under #menu-btn, right edges aligned, and it flips inward at the viewport edge.

### 2. Declarative open and close with commandfor · adopt
- What: `overlay.invoker-commands`, form `declarative` [none]
- Where: [public/index.html:56](public/index.html#L56) (u1 #keys)
- Because: tally's Keyboard shortcuts dialog (#keys) has no opener: the Account menu item has no handler and the ? key it advertises is not in app.js SHORTCUTS, so the dialog is unreachable; commandfor=keys command=show-modal on the menu item opens it with no script.
- Evidence: p.platforms, s0.shortcut_help
- Cost: effort S; a11y: 4.1.2 built-in commands expose state; risk: add a ? entry to SHORTCUTS calling showModal() too, since the menu advertises it
- Grade: V · tier foundation · support: invoker-commands Baseline newly available 2025-12-12 (Chrome 2025-04-01, Firefox 2025-10-14, Safari 2025-12-12), checked 2026-12-20 on webst
- Verify: Click Account > Keyboard shortcuts and press ? on the Tasks page: the dialog opens, Close returns focus to the trigger.

### 3. No dead zones between rows and menu items · adopt
- What: `list.no-dead-zones`, form `label-hit` [none]
- Where: [public/index.html:43](public/index.html#L43) (u1 #tasks)
- Because: in tally's task list only the 13px checkbox toggles done; the task title beside it is a plain span, so clicking the title of 'Draft the Q3 plan' does nothing on the screen's main action.
- Evidence: s17.count_in_container, p.input
- Cost: effort S; a11y: 2.5.8 target grows; keep the Delete button outside the label so it does not overlap; risk: the label must not wrap the hours or Delete button
- Grade: C · tier foundation
- Verify: Click a task's title text: the checkbox toggles, the PATCH fires once, and clicking Delete still only deletes.

### 4. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `live-figures` [none]
- Where: [public/index.html:36](public/index.html#L36) (u1 #hours)
- Because: tally's Open hours total (#hours) recomputes on every check-off and the per-task hours (3.50 h, 1.25 h) stack in a column in the task list; proportional figures make the total jitter and the row figures misalign.
- Evidence: s13.live, s13.tabular, s97.live
- Cost: effort S; a11y: none, static; risk: none; system-ui has tnum
- Grade: C · tier foundation
- Verify: Check a task off and on: #hours keeps its width; per-row .num figures line up on the decimal point. Computed font-variant-numeric on .num is tabular-nums.

### 5. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `table-figures` [none]
- Where: u2 table
- Because: tally's Projects table lists 30 rows of Hours and Cost that people compare down the column; columns are already right-aligned with fixed decimals, so tabular lining figures are the missing piece.
- Evidence: s35.rows, s35.tabular
- Cost: effort S; a11y: none, static; risk: none
- Grade: C · tier foundation
- Verify: On /projects.html the decimal points in Hours and Cost align vertically across all 30 rows.

### 6. Dates, numbers and money formatted for the reader's locale · adopt
- What: `i18n.locale-format`, form `intl-formatters` [none]
- Where: [public/projects.html:28](public/projects.html#L28) (u2 #sum-cost)
- Because: tally's Projects totals print Cost as a bare 169315.95 and per-row costs like 11873.81 with no grouping or currency, built with toFixed; one shared Intl.NumberFormat for money and one for hours makes the cost column readable at a glance.
- Evidence: s33.tabular, p.traits
- Cost: effort S; a11y: 3.1.1 lang=en already declared; risk: the currency is not in the data; assume one app currency and say so, or show grouping only
- Grade: V · tier foundation
- Verify: On /projects.html the Cost total reads with grouping separators (e.g. 169,315.95) and every row uses the same formatter; hours keep one fixed decimal count.

### 7. Reduced motion that keeps the feedback · adopt
- What: `motion.reduced-motion-complete`, form `instant` [none]
- Where: product
- Because: tally animates the Account menu scale, the filter pill glide, the row collapse on delete, the Activity height and the scroll-linked header shadow, and app.css has no prefers-reduced-motion block; under reduce these should change instantly while the states still show.
- Evidence: s0.reduced_motion, s0.motion_count
- Cost: effort S; a11y: 2.3.3; risk: set --dur-1/--dur-2 to 0s under reduce so every tokenised transition follows; the header shadow keeps its end state
- Grade: V · tier foundation
- Verify: With reduced motion emulated: switching filters, opening the menu and deleting a row change state with no travel or scale; the selected pill and the removed row still update.

### 8. Removed rows collapse, Undo restores in place · adopt
- What: `list.remove-collapse-undo`, form `collapse-undo` [micro]
- Where: [public/index.html:43](public/index.html#L43) (u1 #tasks)
- Because: tally's Delete asks a blocking window.confirm, then collapses the row; tasks.js already defines offerUndo() and the server has POST /api/tasks/:id/restore, but nothing calls them. Dropping the confirm and calling offerUndo after the collapse makes deleting a task one click with a way back.
- Evidence: s3.confirm, s3.restore_path, s17.count_in_container, p.frequency
- Cost: effort S; a11y: 4.1.3 the Undo bar is in the role=status region; 2.2.1 Undo stays until the next delete, no timer; risk: Undo re-render must restore the row at its old index, which render() does since order is kept in tasks[]
- Grade: S · tier feel
- Verify: Delete 'Call the venue': no confirm dialog, the row collapses, 'Deleted "Call the venue". Undo' appears; Undo puts it back in the same position, focuses its checkbox and sends POST /restore.

### 9. Pending state on click · adopt
- What: `feedback.instant-pending`, form `busy-in-place` [none]
- Where: [public/index.html:37](public/index.html#L37) (u1 #new-task)
- Because: tally's Add task submit awaits the POST with no pending state: the finally block clears aria-busy and resets the label, but nothing ever sets them, so a second Enter while the POST is in flight adds the task twice.
- Evidence: s26.pending_state, s26.optimistic, p.frequency
- Cost: effort S; a11y: 4.1.3 the existing 'Task added.' status stays the one announcement; risk: keep the button's width fixed so the form row does not shift
- Grade: C · tier feel
- Verify: Throttle the network and press Enter twice in New task: one POST is sent, #add shows aria-busy until it resolves, then one row appears.

### 10. Backdrop click closes read-only modals · adopt
- What: `overlay.dialog-light-dismiss`, form `closedby-any` [none]
- Where: [public/index.html:56](public/index.html#L56) (u1 #keys)
- Because: tally's Keyboard shortcuts dialog is read-only text with a Close button; a backdrop click should close it too.
- Evidence: p.input, p.traits
- Cost: effort S; a11y: none; Escape and Close still work; risk: browsers without closedby keep Escape and Close
- Grade: V · tier feel · depends on overlay.invoker-commands · support: dialog-closedby Baseline newly available 2026-12-14 (Chrome 2025-03-04, Firefox 2025-07-22, Safari 2026-12-14), checked 2026-12-20 on websta
- Verify: Open the shortcuts dialog and click outside it: it closes and focus returns to the trigger.

### 11. The URL holds the view state · adopt
- What: `nav.url-as-state`, form `push-per-change` [none]
- Where: [public/index.html:30](public/index.html#L30) (u1 main > div:nth-of-type(1))
- Because: tally's All/Open/Done tabs are links to ?filter=…, but the click handler calls preventDefault and never pushes history, so the URL stays put: 'Copy link to this view' copies the wrong view, reload drops the filter, and the popstate listener in tasks.js never fires. pushState on click makes the existing code work.
- Evidence: s9.state_in_url, s17.state_in_url, p.frequency
- Cost: effort S; a11y: none; risk: push only when the filter changes, not on a click of the current tab
- Grade: V · tier flow
- Verify: Click Open: the URL becomes ?filter=open; Copy link copies it; reload keeps Open; Back returns to All with the pill moved.

### 12. Shortcut hints where the action lives · adopt
- What: `kbd.shortcut-hints`, form `help-sheet` [none]
- Where: product
- Because: tally's Account menu and its shortcuts dialog both advertise ? and N, but app.js SHORTCUTS binds only n and /, so ? does nothing; bind ? to the #keys dialog (built from the SHORTCUTS map so it cannot drift) and add aria-keyshortcuts=n to #new-title as search already has for /.
- Evidence: s0.shortcut_help, s0.shortcuts, p.input
- Cost: effort S; a11y: 2.1.4 single-key, see kbd.single-key-off-switch; risk: ? must not fire in text fields; the existing closest('input, textarea') guard covers it
- Grade: V · tier flow · depends on overlay.invoker-commands
- Verify: On Tasks press ? with focus outside a field: the shortcuts dialog opens listing N, / and ?; typing ? in New task types a character.

### 13. Stream with a Stop that keeps the partial answer · adopt
- What: `ai.streaming-stop`, form `send-becomes-stop` [none]
- Where: [public/assistant.html:21](public/assistant.html#L21) (u4 #ask)
- Because: tally's Assistant page wires a Stop handler to a stub object ({hidden, addEventListener(){}}) with no button behind it, and Ask stays live during the stream, so asking again opens a second EventSource while the first keeps appending to the same answer. Turning Ask into Stop while streaming uses the end() function that already keeps the partial answer.
- Evidence: s57.stream_stop, p.traits
- Cost: effort S; a11y: 4.1.3 end() already announces 'Stopped. The answer so far is kept.'; risk: close the previous EventSource before opening a new one either way
- Grade: V · tier flow
- Verify: Ask, then press the same button (now Stop) mid-answer: words stop arriving, the partial text stays, status says Stopped; asking again while streaming is impossible and only one /api/ask request is open.

### 14. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: [public/index.html:42](public/index.html#L42) (u1 #error)
- Because: when tally's task list fails to load it shows only 'Something went wrong.' in #error with no retry, though tasks.js already listens for a [data-act=retry] click that calls load(); say the tasks could not load, that nothing was changed, and add the Try again button, as the Projects page already does.
- Evidence: s22.error_generic, s22.error_retry, s38.error_retry
- Cost: effort S; a11y: 4.1.3 #error is role=alert; risk: none
- Grade: V · tier flow
- Verify: Block /api/tasks and load Tasks: the message names the tasks and offers Try again; unblocking and pressing it loads the list.

### 15. Validate on leave, clear on fix · adopt
- What: `form.validation-timing`, form `blur-then-live` [none]
- Where: [public/settings.html:21](public/settings.html#L21) (u3 #account)
- Because: tally's settings.js comment says errors appear when a field is left, but only an input listener exists and it acts only after a field is already invalid, so Full name and Email are checked on submit alone; add the blur check the comment promises, once the field has had input.
- Evidence: s44.validates_on, p.input
- Cost: effort S; a11y: 3.3.1 messages already linked via aria-describedby; risk: do not fire on blur of an untouched empty field
- Grade: R · tier flow
- Verify: On Settings type 'ana@' in Email and Tab away: 'Enter an email address like name@example.com.' appears; finishing the address clears it on that keystroke; tabbing through empty fields shows nothing.

### 16. Frozen header row and identifier column · adapt
- What: `table.frozen-header-id`, form `sticky-header` [none], adapted: pin thead to the page scroll (top equal to the sticky .top header height) instead of inside the 420px inner scroller, which feel marked better-removed; the first column is already sticky.
- Where: u2 table
- Because: tally's Projects table runs 30 rows of Hours and Cost; once the inner scroller is gone the column headers must stay in view under tally's sticky header while scrolling the page.
- Evidence: s35.frozen_header, s35.rows, p.platforms
- Cost: effort S; a11y: 1.4.10 one slim header line; keeps thead semantics; risk: the top offset must match the .top header height (scroll-padding-top already uses 72px)
- Grade: V · tier flow
- Verify: On /projects.html scroll to row 25 at 1200px and at 560px: Project/Owner/Hours/Cost stay visible just below the tally header and rows do not slide under it.

### 17. Paste always works and is cleaned up · adopt
- What: `form.paste-friendly`, form `normalise-on-paste` [none]
- Where: [public/settings.html:25](public/settings.html#L25) (u3 #code)
- Because: tally's authenticator code field has maxlength=6, so pasting a code copied as '123 456' is cut to '123 45'; strip spaces and dashes on paste before the length limit applies.
- Evidence: s43.otp_ready, s43.autocomplete_missing, p.audience
- Cost: effort S; a11y: none; risk: only digits are stripped of separators; do not touch other fields
- Grade: V · tier flow
- Verify: Paste '123 456' into the code field: it shows 123456.

### 18. One-field one-time code · adopt
- What: `form.otp`, form `single-field` [none]
- Where: [public/settings.html:25](public/settings.html#L25) (u3 #code)
- Because: tally's 'Code from your authenticator app' is a bare text input with no inputmode or autocomplete, so phones show a letter keyboard and the OS cannot offer the code.
- Evidence: s43.otp_ready, s43.autocomplete_missing, p.platforms
- Cost: effort S; a11y: 1.3.5 purpose exposed; risk: no auto-submit, since Save changes also saves name and email
- Grade: V · tier flow · support: WebOTP limited (Chrome 93, Chrome Android 84, Edge 93, Safari 27 listed), checked 2026-12-20 on webstatus.dev; fallback: `autocomplete="one-
- Verify: The field has inputmode=numeric, autocomplete=one-time-code and pattern \d{6}; on a phone a numeric keypad opens.

### 19. Correct autocomplete, type and inputmode · adopt
- What: `form.autocomplete-tokens`, form `tokens` [none]
- Where: [public/settings.html:23](public/settings.html#L23) (u3 #email)
- Because: tally's Settings Email field is the one known-purpose field without autocomplete=email (name and tel have theirs), so browsers do not fill it.
- Evidence: s41.autocomplete_missing, p.platforms
- Cost: effort S; a11y: 1.3.5; risk: none
- Grade: V · tier flow
- Verify: #email has autocomplete=email, spellcheck=false and autocapitalize=off; the browser offers the saved address.

### 20. Single-key shortcuts can be turned off · adopt
- What: `kbd.single-key-off-switch`, form `settings-toggle` [none]
- Where: product
- Because: tally binds the single keys n, / and (once added) ? at window level on every page; a 'Character key shortcuts' switch on the Settings page lets speech-input users turn them off.
- Evidence: s0.shortcuts, p.input
- Cost: effort S; a11y: 2.1.4; risk: stored per device in localStorage unless /api/settings gains the field
- Grade: V · tier flow
- Verify: Turn the switch off in Settings, return to Tasks, press n and ?: nothing happens; turn it on and they work.

### 21. Prompt suggestions and follow-ups · adopt
- What: `ai.prompt-suggestions`, form `starters` [none]
- Where: [public/assistant.html:21](public/assistant.html#L21) (u4 #ask)
- Because: tally's Assistant opens with one prefilled question in the field and no other hint of what it can answer about the week; three chips in tally's own terms ('Where did my hours go?', 'What is still open?', 'Which project took longest?') that fill the field without sending show the scope.
- Evidence: p.audience, p.purpose, s57.stream_stop
- Cost: effort S; a11y: chips are buttons with text labels; risk: the questions must match what /api/ask can actually answer
- Grade: V · tier flow
- Verify: On Assistant the field starts empty with three labelled chips; clicking one fills the field and focuses Ask without sending.

## Off catalogue

### 1. Below about 640px the side nav becomes a single horizontal row of the four page  · adapt
- What: Below about 640px the side nav becomes a single horizontal row of the four page links under the header, and main takes the full width., adapted: tally-specific: .layout switches from grid 200px 1fr to one column with nav.side as an inline flex row, under @media (width < 40rem).
- Where: [public/assistant.html:13](public/assistant.html#L13) (u1 nav)
- Because: on tally's 560px screenshots the fixed 200px side column takes over a third of the width, so the Tasks h1 wraps to three lines and every task title wraps; the four links fit in one row.
- Evidence: p.platforms, p.input, s10.count_in_container
- Cost: effort S; a11y: 1.4.10 reflow at 320px; aria-current stays on the link; risk: the header search and Account button must also fit at 320px
- Grade: J · tier flow
- Verify: At 375px and 560px on Tasks and Projects, the four links sit in one row above the content, main is full width and no task title wraps that fits at 1200px.

- Avoid when: Hiding the links behind a hamburger: there are only four, and they fit in one row.

## Already there

- `motion.tokens` on s0 (s0.motion_tokens)
- `surface.color-scheme` on s0 (s0.color_scheme)
- `surface.theme-color-chrome` on s0 (s0.theme_color)
- `type.balance-pretty` on s12, s30, s31, s47, s55, s69, s95, s121 (s12.balanced, s30.balanced, s31.balanced, s47.balanced, s55.balanced, s69.balanced, s95.balanced, s121.balanced)
- `layout.anchor-offset` on s0, s11, s29, s46, s54, s68, s94, s120 (s0.anchor_offset, s11.anchor_offset, s29.anchor_offset, s46.anchor_offset, s54.anchor_offset, s68.anchor_offset, s94.anchor_offset, s120.anchor_offset)
- `layout.input-capability-queries` on s0 (s0.hover_gated)
- `type.line-height-by-size` on s12 (s12.balanced, p.purpose)
- `type.stable-weight` on s9 (s9.selection_indicator, s9.count_in_container)
- `surface.alpha-borders` on s16 (s0.dark_theme)
- `overlay.find-in-page-collapsed` on s19 (s19.height_animated)
- `scroll.contain-inner` on s36 (s36.contained)
- `feedback.press-scale` on s1, s2, s3, s4, s39, s50, s58, s59, s60, s61, s84, s85, s86, s87, s110, s111, s112, s113 (s1.press_feedback, s2.press_feedback, s3.press_feedback, s4.press_feedback, s39.press_feedback, s50.press_feedback, s58.press_feedback, s59.press_feedback, s60.press_feedback, s61.press_feedback, s84.press_feedback, s85.press_feedback, s86.press_feedback, s87.press_feedback, s110.press_feedback, s111.press_feedback, s112.press_feedback, s113.press_feedback)
- `feedback.copied-in-place` on s4, s61, s87, s113 (s4.copied_feedback, s61.copied_feedback, s87.copied_feedback, s113.copied_feedback)
- `motion.height-auto` on s19, s76, s102, s128 (s19.height_animated, s76.height_animated, s102.height_animated, s128.height_animated)
- `overlay.origin-aware` on s20, s77, s103, s129 (s20.origin, s77.origin, s103.origin, s129.origin)
- `surface.scroll-edge-shade` on s11, s29, s46, s54, s68, s94, s120 (s11.edge_shade, s29.edge_shade, s46.edge_shade, s54.edge_shade, s68.edge_shade, s94.edge_shade, s120.edge_shade)
- `feedback.instant-pending` on s25 (s25.optimistic)
- `feedback.instant-pending` on s49 (s49.pending_state)
- `feedback.selection-glide` on s9 (s9.selection_indicator)
- `motion.interruptible` on s19 (s19.height_animated)
- `start.teaching-empty` on s17, s74, s100, s126 (s17.empty_state, s74.empty_state, s100.empty_state, s126.empty_state)
- `form.submit-stays-enabled` on s8, s44, s52, s65, s91, s117 (s8.disabled_until_valid, s44.disabled_until_valid, s52.disabled_until_valid, s65.disabled_until_valid, s91.disabled_until_valid, s117.disabled_until_valid)
- `nav.real-links` on s10, s28, s45, s53, s67, s93, s119 (s10.is_anchor, s28.is_anchor, s45.is_anchor, s53.is_anchor, s67.is_anchor, s93.is_anchor, s119.is_anchor)
- `overlay.message-routing` on s22, s23, s38, s48, s56, s79, s80, s105, s106, s131, s132 (s22.toast_errors, s23.toast_errors, s38.toast_errors, s48.toast_errors, s56.toast_errors, s79.toast_errors, s80.toast_errors, s105.toast_errors, s106.toast_errors, s131.toast_errors, s132.toast_errors)
- `form.focus-first-error` on s44 (s44.validates_on)
- `form.autosave-vs-explicit` on s44 (s49.pending_state)
- `form.autocomplete-tokens` on s40 (s40.autocomplete_missing)
- `status.recoverable-error` on s38 (s38.error_retry, s38.error_generic)
- `load.optimistic` on s25 (s25.optimistic)

## Considered and rejected

**evidence-thin**
- `type.hierarchy-roles` on s12: tally's screens stack only three roles (h1, body, button label) and the screenshots show one clear first stop on each; the long Tasks h1 is a copy length issue, not a scale problem.
- `load.interaction-budget` on s0: tally's task list re-renders a handful of rows and updates optimistically before the network; nothing measured suggests it misses the budget.
- `ai.smooth-stream` on s57: tally's /api/ask stream already sends one word every 120ms, an even cadence; buffering would add nothing.
- `load.skeleton-layout-true` on s24: tally's task list loads four rows from one GET and shows a 'Loading…' row meanwhile; nothing beyond the scan's timeout says loads pass 1s. The unused .skeleton shimmer rules in app.css (never applied; tasks.js only removes the class) should be deleted rather than wired up.
- `load.skeleton-layout-true` on s37: tally's Projects table fills from one small GET of 30 rows; no measured slow load justifies matched placeholders.
- `table.mobile-labels` on s35: in tally's 560px screenshot the four-column table stays readable; what crowds it is the 200px side nav that never collapses (off-catalogue row below).
- `start.sample-data` on s0: tally has no new-workspace flow in the source; tasks come from a shared team list and the empty state already teaches.
- `search.zero-results` on s5: tally's search does not filter anything yet, so there is no zero-result state to design; when it is wired, the existing empty template should name the query.
- `kbd.layout-aware` on s0: tally already matches e.key for n, and its audience is a small English-speaking team; nothing shows non-QWERTY users.
- `status.offline-queue` on s0: tally's writes are optimistic and roll back with a message on failure; nothing in the source shows offline use.
- `load.wait-ladder` on s24: tally has no field latency data; its loads are single small GETs with a text 'Loading…' row.

**native-does-it**
- `type.tracking-by-size` on s12: tally sets type in system-ui, which on Apple resolves to SF with optical sizing; manual tracking would double-count on its headings.
- `gesture.keyboard-avoidance` on s6: tally's New task field sits in normal flow, not in a fixed bottom bar; the browser's scroll-into-view keeps it and Add task visible.
- `motion.stage-focus-dim` on s21: tally's shortcuts dialog is a native modal dialog, whose default ::backdrop already dims the page; it is small and read-only.
- `overlay.back-closes` on s21: tally's shortcuts dialog is a native modal dialog, which Android back closes through its close watcher.

**cost-exceeds-gain**
- `type.text-box-trim` on s2: in tally's screenshots the system-ui labels on Add task, Delete and Account sit optically centred; nothing to correct.
- `type.stable-weight` on s10: tally's side nav is a vertical list with one item per line and a fixed 200px column; the 600 weight on the current page pushes nothing.
- `layout.logical-properties` on s0: tally ships English only (lang=en) with no RTL locale planned in the repo; a retrofit of app.css serves no user.
- `surface.hue-consistent-neutrals` on s0: tally's warm tint (#fbfaf7 / #151412) is so slight that its 12% black lines and shadows read neutral in the screenshots; retinting the palette buys little.
- `scroll.contain-inner` on s18: tally's Activity feed is a short 180px region inside the Tasks page; once it ends the wheel should carry on to the page, so chaining is right.
- `nav.prerender-on-intent` on s0: tally's four pages are small static HTML files with one fetch each; their loads are already near instant, so speculation rules add config for no felt change.
- `feedback.anti-flicker-guard` on s24: tally's only loading indicator is a one-line 'Loading…' row in the task list; a show-delay and hold timer around it costs more code than the flash it saves.
- `feedback.confirm-on-control` on s39: tally's Settings already says 'Saved.' in the status line directly under Save changes; a second confirmation on the button repeats it.
- `motion.softer-exits` on s19: tally's Activity panel stays in place and is reopened, so its symmetric 200ms height transition is right; shortening the close gains nothing visible.
- `list.partial-update` on s17: tally filters the four-row list in memory, well under 100ms, so the swap with no pending style is already correct.
- `surface.scrollability-hints` on s18: tally's Activity feed is seven short lines in a 180px box inside a collapsed panel; the cut-off line already shows there is more.
- `list.keyboard-navigation` on s17: tally's weekly task list holds a handful of rows whose checkbox and Delete are already Tab stops; a roving cursor adds a mode for a list this short.
- `table.columns-persisted` on s35: tally's Projects table has four fixed columns that all matter; a columns menu is clutter.
- `table.density-toggle` on s35: tally has one table and no spacing tokens; a density setting would be a rewrite for one screen.
- `table.virtualise-findable` on s35: tally's Projects table has 30 rows, under the ~50 where skipping rendering pays.
- `table.paging-model` on s35: tally shows all 30 projects on one page with a totals line, which is right at this size.
- `start.contextual-tips` on s0: tally is a small daily tool with four screens; clearer labels beat tips.
- `search.autocomplete` on s5: tally's task set is a few dozen at most and faster to filter in place; and today #search has no handler at all (Fix first).
- `search.recents` on s5: tally searches one short weekly task list; queries do not repeat enough to keep.
- `search.typo-tolerance` on s5: tally's weekly task titles are few and visible on one screen; fuzzy ranking is not worth its code.
- `search.settings` on s0: tally's Settings page has four fields, short enough to scan.
- `kbd.command-palette` on s0: tally has well under 15 actions (add, check, delete, filter, search, four pages).
- `form.smart-defaults` on s8: tally's New task form has a single title field; the server files new tasks into Inbox, so there is no choice to default.
- `undo.soft-delete` on s3: tally's tasks are a weekly list; an immediate Undo covers the mistake case without a Trash screen.
- `nav.recents-pins` on s0: tally has four destinations that already fit in the side nav.
- `ai.disclosure` on s57: everything on tally's Assistant page, titled Assistant and 'Ask about your week', is generated, and the answer is not saved into tasks or projects; a badge on the one answer box is noise.
- `load.stale-while-revalidate` on s24: tally's task and project data come from one fast GET per page; caching and refresh markers would add more than they save.

**no-surface**
- `layout.container-queries` on s0: tally's components (task list, projects table, settings form) each render in one region only; the narrow-screen problem is the page grid keeping its 200px side column, which answers to the viewport.
- `surface.dark-rim-light` on s16: the surfaces listed in tally (Activity feed box, projects table wrap) are resting, not floating; resting things stay flat.
- `feedback.selection-glide` on s10: tally's side nav links load a new page, so there is no shared indicator to slide.
- `ai.stick-to-bottom` on s57: tally's Assistant shows one short answer in a fixed box, with no scrolling conversation to follow.
- `ai.reasoning-disclosure` on s57: tally's assistant stream returns answer text only, no reasoning.
- `overlay.speed-dial` on s2: tally creates one kind of thing, a task, from an inline field; there is nothing to fan out.
- `overlay.search-expand` on s5: tally's search is already an always-visible field in the header; note that tasks.js attaches no handler to #search, so typing filters nothing (see Fix first).
- `table.saved-views` on s35: tally's Projects table has no filters, sort or column choices to save.
- `table.inline-edit` on s35: tally's project hours and cost are read-only summaries with no write endpoint in server.mjs.
- `search.scope` on s5: tally's search covers one entity, tasks, and its placeholder already says so.
- `form.validation-timing` on s8: tally's New task form has one free-text title with nothing to validate beyond non-empty.
- `undo.tiered-guard` on s3: tally has no irreversible or catastrophic action; task delete is its only destructive one and it is restorable.

**better-removed**
- `surface.image-edge-outline` on s15: team.svg is a placeholder illustration of three circles that takes the largest block of tally's daily Tasks screen below the list and does no job there; remove it rather than frame it.
- `load.reserve-space` on s15: the only image in tally is the decorative team.svg on the Tasks screen, which should go; with it gone there is no media to size.
- `load.blur-up` on s15: tally's only image is the decorative team.svg on the Tasks screen, already marked for removal; it is an SVG illustration in any case.
- `surface.scrollability-hints` on s36: tally's Projects page boxes a 30-row table into a 420px inner scroller on a page that holds nothing else but the totals; let the table flow with the page and make its header sticky, and the inner scroller and any edge hint go away.

**frequency**
- `feedback.confirm-on-control` on s2: adding tasks is frequent in tally, and the new row appearing in the list is the confirmation.

**register**
- `feedback.number-roll` on s13: tally is a utilitarian work tool; Open hours swapping at once (with tabular figures) is enough, and rolling digits on every check-off is decoration on a frequent action.
- `list.empty-transition` on s17: tally is utilitarian; its empty template already swaps in at once with an 'Add your first task' action, which is the dense-tool form.
- `nav.cross-document-transitions` on s0: tally is a utilitarian tool moved between Tasks, Projects and Settings by side nav; a crossfade on each hop is motion with no information.
- `motion.masked-reveal` on s0: tally's register is utilitarian with an emphasis budget of zero, and its arrivals (a new task, a check-off) repeat many times a day; new rows should simply be there.

**conflict**
- `gesture.hold-to-confirm` on s3: deleting a task in tally is reversible (POST /restore exists) and is getting Undo via list.remove-collapse-undo; a hold guard on a routine daily delete is friction.
- `gesture.slide-to-confirm` on s3: tally's task delete is reversible and pointer and keyboard driven; Undo replaces any confirm gesture.
- `surface.press-elevation` on s2: tally's buttons are flat and already press with scale(0.97) (feedback.press-scale present); a raised resting state would break that system.
- `form.forgiving-formats` on s43: tally's code field is covered by form.paste-friendly and form.otp; the optional phone field already accepts any format with no mask.
- `nav.remember-last-choice` on s0: tally's filter belongs in the URL (nav.url-as-state) so shared links carry the view; a remembered default would fight those links for a one-click, three-option filter.
- `load.optimistic` on s26: tally's server assigns the new task's id and project, and Add task is getting a pending state (feedback.instant-pending); showing the row before the POST would contradict that.

**withdrawn**
- `undo.instead-of-confirm` on s3: Same build as p9 on the same rows.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.banding-avoidance`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `ai.tool-call-card`, `ai.plan-approve`, `ai.progress-trace`, `ai.regenerate-branch`, `ai.edit-resend`, `ai.memory-controls`, `start.permission-priming`, `form.save-status`, `table.differences-only`, `load.long-job-survives`, `load.degraded-partial`, `nav.peek-split-view`, `overlay.side-panel-over-modal`, `notif.granular`, `notif.panel`, `trust.all-in-price`

**deferred**
- `motion.top-layer-enter-exit` after overlay.invoker-commands: tally's Keyboard shortcuts dialog cannot be opened today; once it has an opener a fade-only entrance using --dur-1 can be weighed.
- `nav.back-restores` after nav.url-as-state: tally's pages are plain MPA documents with no unload listeners, so bfcache works; the missing piece is the filter state, which nav.url-as-state supplies.

## Ruled out by profile

- `status.conflict`: needs trait:multi-user
- `fl.magnetic-button`: needs register!=utilitarian
- `fl.particle-burst`: needs register!=utilitarian
- `fl.avatar-fan`: needs register!=utilitarian

## Scouted this run

Skipped: --offline.

## Fix first

- u3 #email · public/settings.html:23: personal-data field with no autocomplete token (WCAG 1.3.5). A defect, not an upgrade: run loupe for the full defect review.
- u3 #code · public/settings.html:25: personal-data field with no autocomplete token (WCAG 1.3.5). A defect, not an upgrade: run loupe for the full defect review.
- Motion with no prefers-reduced-motion handling (WCAG 2.3.3). A defect, not an upgrade: run loupe for the full defect review.

## Worth checking

- `type.hierarchy-roles`: tally's screens stack only three roles (h1, body, button label) and the screenshots show one clear first stop on each; the long Tasks h1 is a copy length issue, not a scale problem.
- `load.interaction-budget`: tally's task list re-renders a handful of rows and updates optimistically before the network; nothing measured suggests it misses the budget.
- `ai.smooth-stream`: tally's /api/ask stream already sends one word every 120ms, an even cadence; buffering would add nothing.
- `load.skeleton-layout-true`: tally's task list loads four rows from one GET and shows a 'Loading…' row meanwhile; nothing beyond the scan's timeout says loads pass 1s. The unused .skeleton shimmer rules in app.css (never applied; tasks.js only removes the class) should be deleted rather than wired up.
- `load.skeleton-layout-true`: tally's Projects table fills from one small GET of 30 rows; no measured slow load justifies matched placeholders.
- `table.mobile-labels`: in tally's 560px screenshot the four-column table stays readable; what crowds it is the 200px side nav that never collapses (off-catalogue row below).
- `start.sample-data`: tally has no new-workspace flow in the source; tasks come from a shared team list and the empty state already teaches.
- `search.zero-results`: tally's search does not filter anything yet, so there is no zero-result state to design; when it is wired, the existing empty template should name the query.
- `kbd.layout-aware`: tally already matches e.key for n, and its audience is a small English-speaking team; nothing shows non-QWERTY users.
- `status.offline-queue`: tally's writes are optimistic and roll back with a message on failure; nothing in the source shows offline use.
- `load.wait-ladder`: tally has no field latency data; its loads are single small GETs with a text 'Loading…' row.

## Coverage

- Screens: u1 http://127.0.0.1:5103/index.html (driven), u2 http://127.0.0.1:5103/projects.html (driven), u3 http://127.0.0.1:5103/settings.html (driven), u4 http://127.0.0.1:5103/assistant.html (driven), u5 http://127.0.0.1:5103/index.html?filter=all (driven), u6 http://127.0.0.1:5103/index.html?filter=open (driven), u7 http://127.0.0.1:5103/index.html?filter=done (driven)
- Packets answered: 11
- Changed by the reviewer: s7 frequency occasional → frequent (checking off tasks is the main daily action in tally's task list); s8 frequency occasional → frequent (adding tasks happens several times a day; N shortcut focuses it); s8 trigger pointer → both (app.js registers N to focus #new-title); s6 frequency occasional → frequent (the new-task field is the entry point of the add verb); s6 trigger pointer → both (N shortcut focuses #new-title (app.js:5)); s17 frequency occasional → frequent (the task list is the home screen people work in daily); s9 frequency occasional → frequent (All/Open/Done filter is switched routinely on the home screen); s5 trigger pointer → both (/ shortcut focuses search (app.js:5, aria-keyshortcuts)); s11 frequency occasional → constant (sticky header is on screen on every page at all times); s10 frequency occasional → constant (side nav is on every page); s25 frequency occasional → frequent (PATCH fires on every check-off); s26 frequency occasional → frequent (POST fires on every added task); s3 frequency occasional → occasional (deleting tasks is less common than completing them); s15 frequency occasional → rare (decorative team image under the list; nobody acts on it); profile register balanced → utilitarian (set in the profile step)
- Assumptions: No .burnish.md and nobody to ask; profile inferred from the source and server.mjs fake API. subscription trait dropped: no billing, plan or subscription UI exists in public/*; the detector misread something at index.html:49. register set utilitarian: a dense personal work tool with tables, hours and forms; no brand flourishes. Daily use by a small team, desktop first; mobile screenshots exist but layout is a fixed 200px sidebar grid.
- Scouting: skipped (--offline). Refute pass: not run.
- Requests held and aborted while probing: 9

## Offer

- Build first: overlay.anchor-positioning (s20). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
