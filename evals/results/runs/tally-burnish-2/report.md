# burnish report: Tasks · tally

Reviewed 2026-12-20 · 7 screen(s) · 135 surfaces · burnish 1

## Where it stands

tally is a small team's daily task list with hours, a projects cost table, settings and an assistant. The review keeps 25 proposals, almost all S effort, and most of them finish code the app already half-wrote: the filter tabs never update the URL, so 'Copy link to this view' copies the wrong view (p24); Delete uses window.confirm although an Undo bar and a restore endpoint already exist (p22); the task title does not toggle its checkbox (p6); Add task can double-post (p8); the Tasks load error has no retry (p23); the shortcut dialog and ? key are unreachable (p4, p15); the header search filters nothing (p17); the assistant's Stop is a stub (p25). No signature motion: the register budget is 0. Fix first (loupe's territory, not reviewed here): the 200px side nav never collapses, so at phone width Settings inputs and the Projects table are squeezed or cut off (WCAG 1.4.10 reflow); global single-key shortcuts with no off switch (2.1.4) are carried as p16. Assumptions: no README or .burnish.md, so purpose, audience and register come from the code; offline run, no peers scouted; frequencies set by inference.

Already there: 10 foundation, 9 feel, 10 flow, 0 signature.

First three moves: **list.no-dead-zones** (s17); **overlay.invoker-commands** (s21); **overlay.anchor-positioning** (s20).

## House rules

- **motion.** Keep motion to the existing --dur-1/--dur-2 tokens and only on state changes already there (filter pill, menu, row collapse, Activity); add no new motion to frequent task-list controls, and every transition gets a prefers-reduced-motion form. *(from p7, p9, r48, r59, r50)*
- **feedback and messages.** Outcomes go in the page's own #status or #error region beside the list, in plain words that say what happened and whether anything changed; no toasts. *(from p23, p22, p8, r45)*
- **forms.** Every field carries its autocomplete token and keyboard type; inputs normalise what people paste rather than truncating it; errors show on leave and clear on the fixing keystroke. *(from p18, p19, p20, p21)*
- **lists and data.** Numbers that change or stack use tabular figures and Intl formatting; deletes are restorable and use Undo, never a confirm dialog; an empty filter says why it is empty. *(from p1, p2, p5, p22, p14, p6)*
- **navigation and state.** Anything a link can reproduce lives in the URL: the filter tab and the search query, so Copy link, reload and Back show the same view. *(from p24, p17, r56)*
- **loading.** Loads around 1.5 s show static placeholders of the real geometry at once, never zeros that look like data or a shimmer. *(from p11, p12, r44)*
- **keyboard.** Every shortcut is listed in the ? dialog built from the SHORTCUTS map, ignored inside fields, and can be switched off in Settings. *(from p15, p16, p4, p10)*
- **emphasis.** tally is utilitarian: no signature flourishes, no decoration on the Tasks page (the team illustration goes), one accent colour for the primary action. *(from r37, r40, r60, r33)*

## Roadmap

### 1. No dead zones between rows and menu items · adopt
- What: `list.no-dead-zones`, form `label-hit` [none]
- Where: [public/index.html:43](public/index.html#L43) (u1 #tasks)
- Because: On tally's task list only the 13px checkbox toggles done; clicking the task title beside it does nothing, though completing a task is the product's core verb.
- Evidence: s17.count_in_container, p.input, p.core_verbs
- Cost: effort S; a11y: 2.5.8 target grows; Delete button stays outside the label; risk: label must not wrap the Delete button
- Grade: C · tier foundation
- Verify: Click a task title on index.html; its checkbox toggles and #hours updates.

### 2. Declarative open and close with commandfor · adopt
- What: `overlay.invoker-commands`, form `declarative` [none]
- Where: [public/index.html:56](public/index.html#L56) (u1 #keys)
- Because: tally's Keyboard shortcuts dialog (#keys) has no opener: the Account menu item 'Keyboard shortcuts ?' has no handler and ? is not in app.js's SHORTCUTS, so the list of N and / is unreachable.
- Evidence: s0.shortcut_help, p.platforms
- Cost: effort S; a11y: 4.1.2 exposed by built-in command; risk: fallback click handler for engines without commandfor
- Grade: V · tier foundation · support: invoker-commands Baseline newly available 2025-12-12 (Chrome 2025-04-01, Firefox 2025-10-14, Safari 2025-12-12), checked 2026-12-20 on webst
- Verify: Click Account > Keyboard shortcuts; the #keys dialog opens modally and Close returns focus to the menu button.

### 3. CSS anchor positioning with flip fallbacks · adopt
- What: `overlay.anchor-positioning`, form `css-anchor` [none]
- Where: [public/index.html:16](public/index.html#L16) (u1 #acct-menu)
- Because: tally's Account menu is a top-layer popover with position:absolute and margin 0 but no anchor, so it opens at the viewport's inset rather than under the Account button; its transform-origin: top right shows it was meant to hang from the button.
- Evidence: s20.origin, p.platforms
- Cost: effort S; a11y: 1.4.10: flipped menu stays inside 320px; risk: older engines get the static fallback placement
- Grade: V · tier foundation · support: anchor-positioning Baseline newly available since 2026-12-08 (Safari 2026-09-14, Chrome 2026-11-03, Firefox 2026-12-08 for the full feature 
- Verify: Click Account on index.html at 1440px and 375px; the menu's top-right corner sits under the button's bottom-right.

### 4. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `live-figures` [none]
- Where: [public/index.html:36](public/index.html#L36) (u1 #hours)
- Because: tally's Open hours total changes on every check-off, so proportional digits make 5.25 shift width as tasks are completed; the per-row hours (3.50 h) stack in a column on the right of the task list.
- Evidence: s13.live, s13.tabular, p.purpose
- Cost: effort S; a11y: none (static); risk: system-ui must have tnum; SF and Segoe do
- Grade: C · tier foundation
- Verify: Check a task on index.html and confirm #hours keeps its width; computed font-variant-numeric on .num is tabular-nums.

### 5. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `table-figures` [none]
- Where: u2 table
- Because: tally's Projects table has 30 rows of right-aligned Hours and Cost; values like 7.3 and 14.6 or 913.37 and 1826.74 do not line their digits up without tabular figures.
- Evidence: s35.rows, s35.tabular, p.purpose
- Cost: effort S; a11y: none (static); risk: low
- Grade: C · tier foundation
- Verify: On projects.html, decimal points in the Hours and Cost columns line up vertically.

### 6. Dates, numbers and money formatted for the reader's locale · adopt
- What: `i18n.locale-format`, form `intl-formatters` [none]
- Where: [public/projects.html:28](public/projects.html#L28) (u2 #sum-cost)
- Because: tally's Projects totals print cost as a bare 169315.95 with no grouping or currency, and the Cost column as 1826.74; a team reading project cost needs grouped, currency-marked figures.
- Evidence: s33.tabular, p.purpose, p.audience
- Cost: effort S; a11y: 3.1.1 lang=en already set; risk: currency unknown in the repo; pick the team's currency or show a plain grouped number
- Grade: V · tier foundation
- Verify: On projects.html the total reads with group separators (169,315.95) and the Cost column uses the same formatter.

### 7. Reduced motion that keeps the feedback · adopt
- What: `motion.reduced-motion-complete`, form `instant` [none]
- Where: product
- Because: tally animates the filter pill glide, the Account menu scale, row collapse on delete, the Activity height and the header shadow, and app.css has no prefers-reduced-motion rule; under reduce the filter and rows should change instantly while the selected and done states still show.
- Evidence: s0.reduced_motion, s0.motion_count
- Cost: effort S; a11y: 2.3.3; risk: low
- Grade: V · tier foundation
- Verify: Emulate prefers-reduced-motion: reduce; switch filters, open Account, delete a task: no travel or scale, states still change.

### 8. Pending state on click · adopt
- What: `feedback.instant-pending`, form `busy-in-place` [none]
- Where: [public/index.html:37](public/index.html#L37) (u1 #new-task)
- Because: tally's Add task submit awaits POST /api/tasks with no pending state, yet its finally block already removes aria-busy and resets the label, so the busy half was planned and never set; a slow add currently lets a second Enter post the task twice.
- Evidence: s26.pending_state, s26.optimistic, p.frequency
- Cost: effort S; a11y: 4.1.3 outcome already announced by say('Task added.'); risk: ignore repeat submits while busy
- Grade: C · tier feel
- Verify: Throttle the network, press Enter twice in New task: one POST, the Add task button shows aria-busy until it returns.

### 9. Skeletons that match the content, handed off in place · adopt
- What: `load.skeleton-layout-true`, form `static-matched` [none]
- Where: [public/tasks.js:46](public/tasks.js#L46) (u1 body), [public/projects.html:35](public/projects.html#L35) (u2 body)
- Because: tally's Tasks list loads in about 1.5 s behind a single 'Loading…' row, then jumps to four 3.25rem rows; app.css already has unused .skeleton styles, so a few static rows of the real height fill the gap with no shift.
- Evidence: s24.skeleton, s24.load_ms, p.frequency
- Cost: effort S; a11y: 4.1.3 aria-busy on #tasks, cleared by render(); risk: drop the existing shimmer keyframes, keep the blocks static
- Grade: V · tier feel
- Verify: Throttle /api/tasks; #tasks shows placeholder rows of 3.25rem with aria-busy, then real rows replace them with no layout shift.
- Also on s37 (p12): tally's Projects page shows an empty table header and 'Hours: 0 · Cost: 0' for about 1.5 s, which reads as real zero totals; placeholder rows and blank totals say it is still loading. Verify: Throttle /api/projects; the totals show no 0 values and the table shows placeholder rows until data arrives.

### 10. Backdrop click closes read-only modals · adopt
- What: `overlay.dialog-light-dismiss`, form `closedby-any` [none]
- Where: [public/index.html:56](public/index.html#L56) (u1 #keys)
- Because: tally's Keyboard shortcuts dialog is read-only (N, /, ?), so clicking outside it should close it like the Account popover does.
- Evidence: p.input, p.traits
- Cost: effort S; a11y: 2.1.1 Escape and Close button stay; 2.4.3 focus returns; risk: fallback listener for engines without closedby
- Grade: V · tier feel · depends on overlay.invoker-commands · support: dialog-closedby Baseline newly available 2026-12-14 (Chrome 2025-03-04, Firefox 2025-07-22, Safari 2026-12-14), checked 2026-12-20 on websta
- Verify: Open the shortcuts dialog and click the backdrop; it closes and focus returns to the trigger.

### 11. The URL holds the view state · adopt
- What: `nav.url-as-state`, form `push-per-change` [none]
- Where: [public/index.html:30](public/index.html#L30) (u1 main > div:nth-of-type(1))
- Because: tally's All/Open/Done tabs are links to ?filter= but the click handler calls preventDefault without pushState, so the URL stays on the old filter; 'Copy link to this view' then copies the wrong view, and the popstate handler tasks.js already has never fires.
- Evidence: s9.state_in_url, p.frequency
- Cost: effort S; a11y: 4.1.2 aria-selected already synced; risk: none
- Grade: V · tier flow
- Verify: Click Open on index.html: URL becomes ?filter=open; Copy link copies it; Back returns to All with the pill on All.

### 12. Undo instead of confirm · adopt
- What: `undo.instead-of-confirm`, form `undo-message` [none]
- Where: u1 li:nth-of-type(1) > button
- Because: tally guards its routine task Delete with window.confirm, though the server restores tasks and tasks.js already builds an 'Deleted … Undo' bar for #status (offerUndo) that is never called; run the delete at once and show that bar.
- Evidence: s3.confirm, s3.restore_path, p.frequency
- Cost: effort S; a11y: 4.1.3 via #status role=status; 2.2.1 Undo stays until the next action; risk: the Undo click must handle a failed restore instead of swallowing it
- Grade: V · tier flow
- Verify: Delete a task: no browser confirm; '#status' shows Deleted “…”. Undo; Undo restores it and POSTs /api/tasks/:id/restore.

### 13. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: [public/index.html:42](public/index.html#L42) (u1 #error)
- Because: tally's Tasks load failure shows only 'Something went wrong.' with no retry, though tasks.js already listens for a data-act=retry click; say the tasks could not load, that nothing changed, and add the Try again button, as projects.html already does.
- Evidence: s22.error_generic, s22.error_retry
- Cost: effort S; a11y: 4.1.3 #error is role=alert; risk: none
- Grade: V · tier flow
- Verify: Block /api/tasks: #error reads 'Couldn't load your tasks. Nothing was changed.' with Try again; unblocking and clicking it loads the list.

### 14. Shortcut hints where the action lives · adopt
- What: `kbd.shortcut-hints`, form `help-sheet` [none]
- Where: product
- Because: tally registers N and / and advertises ? in the Account menu and in the shortcut dialog, but ? is not bound in app.js, so the help list is unreachable by key; bind ? and build the dialog text from the SHORTCUTS map so it cannot drift.
- Evidence: s0.shortcuts, s0.shortcut_help, p.input
- Cost: effort S; a11y: 2.1.4 covered by kbd.single-key-off-switch; ? ignored inside inputs as N and / already are; risk: low
- Grade: V · tier flow · depends on overlay.invoker-commands
- Verify: On index.html press ? outside a field: #keys opens listing N, / and ?; typing ? in New task types the character.

### 15. Stream with a Stop that keeps the partial answer · adopt
- What: `ai.streaming-stop`, form `send-becomes-stop` [none]
- Where: [public/assistant.html:21](public/assistant.html#L21) (u4 #ask)
- Because: tally's assistant page wires a Stop handler to a stub object ({hidden: true, addEventListener() {}}), so there is no way to stop an answer about the week once it starts; the Ask button should become Stop while streaming and keep the partial text, as the existing 'Stopped. The answer so far is kept.' message intends.
- Evidence: s57.stream_stop, p.traits
- Cost: effort S; a11y: 4.1.3 outcome via #status; button keeps its place and size; risk: close the EventSource on error too, or it reconnects forever
- Grade: V · tier flow
- Verify: Ask on assistant.html, click Stop mid-answer: the stream closes, the partial answer stays, #status says it stopped, the button reads Ask again.

### 16. Zero-result recovery · adopt
- What: `search.zero-results`, form `relax-filters` [none]
- Where: [public/app.js:5](public/app.js#L5) (u1 #search)
- Because: tally reuses its first-run empty state ('Nothing here yet… Add your first task') whenever a filter matches nothing, so the Done tab with nothing done tells a user with open tasks to add their first one; a zero-match state should name the active filter or query and offer Show all.
- Evidence: s17.empty_state, p.purpose
- Cost: effort S; a11y: 4.1.3 announce the count in #status; risk: keep the teaching state for a truly empty list
- Grade: R · tier flow · depends on off-catalogue
- Verify: With no done tasks, pick Done: the list says no tasks are done and offers Show all; with zero tasks at all, the teaching empty state still shows.

### 17. Frozen header row and identifier column · adopt
- What: `table.frozen-header-id`, form `sticky-header` [none]
- Where: u2 table
- Because: tally's Projects table runs to 30 rows, taller than the viewport once its 420px cap goes, and the right-aligned Hours and Cost columns are unreadable without their header; the first column is already sticky.
- Evidence: s35.frozen_header, s35.rows, p.platforms
- Cost: effort S; a11y: none; header stays a real <th>; risk: offset the sticky top by the sticky .top header height (72px, matching scroll-padding-top)
- Grade: V · tier flow
- Verify: Scroll projects.html past row 15; the Project/Owner/Hours/Cost header stays visible under the tally header.

### 18. Validate on leave, clear on fix · adopt
- What: `form.validation-timing`, form `blur-then-live` [none]
- Where: [public/settings.html:21](public/settings.html#L21) (u3 #account)
- Because: tally's settings.js comment says errors appear when a field is left, but only an input listener exists, so a bad email in Settings is reported only on Save; add the blur check the comment promises, for fields that have had input.
- Evidence: s44.validates_on, p.input
- Cost: effort S; a11y: 3.3.1 message stays tied via aria-describedby; risk: skip blur on untouched empty fields
- Grade: R · tier flow
- Verify: Type 'ana@' in Email and Tab away: 'Enter an email address like name@example.com.' appears; typing 'ana@x.io' clears it on that keystroke.

### 19. One-field one-time code · adopt
- What: `form.otp`, form `single-field` [none]
- Where: [public/settings.html:25](public/settings.html#L25) (u3 #code)
- Because: tally's 'Code from your authenticator app' is a bare input with no inputmode or autocomplete, so phones show a letter keyboard and cannot offer the code.
- Evidence: s43.otp_ready, s43.autocomplete_missing, p.platforms
- Cost: effort S; a11y: 1.3.5; risk: do not auto-submit; Save also saves profile fields
- Grade: V · tier flow · support: WebOTP limited (Chrome 93, Chrome Android 84, Edge 93, Safari 27 listed), checked 2026-12-20 on webstatus.dev; fallback: `autocomplete="one-
- Verify: settings.html #code has inputmode=numeric autocomplete=one-time-code; a phone shows the numeric keypad.

### 20. Paste always works and is cleaned up · adopt
- What: `form.paste-friendly`, form `normalise-on-paste` [none]
- Where: [public/settings.html:25](public/settings.html#L25) (u3 #code)
- Because: tally's authenticator code field has maxlength=6, so a code pasted from an authenticator as '123 456' is cut to '123 45'; strip spaces on input and keep six digits.
- Evidence: s43.otp_ready, s43.autocomplete_missing, p.audience
- Cost: effort S; a11y: none; risk: low
- Grade: V · tier flow · depends on form.otp
- Verify: Paste '123 456' into the code field on settings.html: it shows 123456.

### 21. Correct autocomplete, type and inputmode · adopt
- What: `form.autocomplete-tokens`, form `tokens` [none]
- Where: [public/settings.html:23](public/settings.html#L23) (u3 #email)
- Because: tally's Settings Email field lacks autocomplete="email" while Full name and Phone have their tokens, so the browser cannot fill it.
- Evidence: s41.autocomplete_missing, p.platforms
- Cost: effort S; a11y: 1.3.5; risk: none
- Grade: V · tier flow
- Verify: settings.html #email carries autocomplete=email and spellcheck=false.

### 22. Single-key shortcuts can be turned off · adopt
- What: `kbd.single-key-off-switch`, form `settings-toggle` [none]
- Where: product
- Because: tally's N, / and soon ? are global single-character shortcuts on every page with no way to turn them off, which speech-input users trip; tally already has a Settings page to hold the switch.
- Evidence: s0.shortcuts, p.input
- Cost: effort S; a11y: 2.1.4; risk: store per account with the other settings, default on
- Grade: V · tier flow
- Verify: Turn off 'Character key shortcuts' in Settings, reload index.html, press N: focus does not move.

### 23. Prompt suggestions and follow-ups · adopt
- What: `ai.prompt-suggestions`, form `starters` [none]
- Where: [public/assistant.html:21](public/assistant.html#L21) (u4 #ask)
- Because: tally's assistant shows one prefilled question and an empty box, so a team member cannot tell it can answer about open tasks or project cost; three starters in tally's own terms (where did my hours go, what is still open, which project cost most) show the range.
- Evidence: p.audience, p.purpose, p.traits
- Cost: effort S; a11y: starters are real buttons with text; risk: a starter fills the field, it does not send
- Grade: V · tier flow
- Verify: assistant.html shows three starter buttons; clicking one puts its text in the Question field without submitting.

## Off catalogue

### 1. The header search filters the task list in place as you type, combined with the  · adapt
- What: The header search filters the task list in place as you type, combined with the All/Open/Done tab, with the query kept in the URL., adapted: tally's #search input has no listener at all, though it has a / shortcut and aria-keyshortcuts; the cheapest fix is to filter tasks in render() by title substring.
- Where: [public/app.js:5](public/app.js#L5) (u1 #search)
- Because: tally's header search is dead: typing in 'Search tasks' changes nothing, yet / focuses it, so users are sent to a control that does not work.
- Evidence: p.purpose, p.input, s0.shortcuts
- Cost: effort S; a11y: 4.1.3 announce match count in #status; risk: the field is in the shared header on Tasks only; other pages have no search
- Grade: J · tier flow
- Verify: Type 'venue' in Search tasks on index.html: only 'Call the venue' stays; clearing restores the list; the URL carries ?q=venue.

- Avoid when: Server-side search or a results page; this is a filter over a week's list already in memory.

## Already there

- `motion.tokens` on s0 (s0.motion_tokens)
- `surface.color-scheme` on s0 (s0.color_scheme)
- `surface.theme-color-chrome` on s0 (s0.theme_color)
- `type.balance-pretty` on s12, s30, s31, s47, s55, s69, s95, s121 (s12.balanced, s30.balanced, s31.balanced, s47.balanced, s55.balanced, s69.balanced, s95.balanced, s121.balanced)
- `layout.anchor-offset` on s0, s11, s29, s46, s54, s68, s94, s120 (s0.anchor_offset, s11.anchor_offset, s29.anchor_offset, s46.anchor_offset, s54.anchor_offset, s68.anchor_offset, s94.anchor_offset, s120.anchor_offset)
- `layout.input-capability-queries` on s0 (s0.hover_gated)
- `type.stable-weight` on s9 (s9.selection_indicator, s9.count_in_container)
- `surface.alpha-borders` on s34 (s0.dark_theme, s0.color_scheme)
- `overlay.find-in-page-collapsed` on s19 (s19.height_animated, p.purpose)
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
- `kbd.layout-aware` on s0 (s0.shortcuts)
- `form.focus-first-error` on s44 (s44.validates_on)
- `form.autosave-vs-explicit` on s44 (s49.pending_state)
- `form.autocomplete-tokens` on s40 (s40.autocomplete_missing, s42.autocomplete_missing)
- `status.recoverable-error` on s38 (s38.error_generic, s38.error_retry)
- `load.optimistic` on s25 (s25.optimistic)

## Considered and rejected

**evidence-thin**
- `type.hierarchy-roles` on s12: tally's screens stack only an h1 over 15px body text; the screenshots show one clear first stop on Tasks, Projects, Settings and Assistant, with no competing eyebrow or near-equal roles.
- `type.line-height-by-size` on s12: tally's app.css already sets h1/h2 line-height 1.15 and body 1.5, which is the stepped form; the wrapped Tasks h1 on mobile reads as one block.
- `load.interaction-budget` on s0: tally's check-off already updates the row and hours synchronously before the PATCH, and the week's list holds four tasks; there is no field data showing a budget miss.
- `scroll.contain-inner` on s18: tally's Activity feed is a short 180px region inside the Tasks page, not an overlay; once it ends, letting the wheel carry on to the page is the expected behaviour the block names under Avoid.
- `feedback.confirm-on-control` on s39: tally's Settings 'Saved.' status sits directly under the Save changes button inside the form, so the confirmation is already where the click happened.
- `ai.smooth-stream` on s57: tally's assistant appends EventSource chunks as they arrive; offline there is no evidence that the stream is bursty enough to need pacing.
- `list.partial-update` on s17: tally filters All/Open/Done in memory with no fetch, so the swap is instant and a pending dim would only flicker.
- `overlay.search-expand` on s5: tally's search is already an always-visible field in the header with a / shortcut; collapsing it to a button would hide it.
- `list.keyboard-navigation` on s17: tally's weekly task list holds about four rows, each with a checkbox and a Delete button; Tab through that is short, and a composite widget would add a mode for little gain.
- `table.inline-edit` on s35: tally's Projects table is a read-only rollup of hours logged on tasks; nothing in the repo edits a project row.
- `table.virtualise-findable` on s35: tally's Projects table renders 30 rows, below the ~50 threshold where virtualising pays.
- `table.paging-model` on s35: tally's 30 project rows fit one scroll; paging would split a rollup people read whole down to the Totals line.
- `table.mobile-labels` on s35: tally's table has four short columns that fit at phone width; the mobile screenshot is cramped by the 200px side nav, which is a reflow defect listed under Fix first, not a table pattern.
- `start.contextual-tips` on s0: tally's four screens are plain and labelled; the one thing users cannot find, the shortcut list, is fixed by wiring ? instead of a tip.
- `search.autocomplete` on s5: tally's search covers a week's handful of tasks, which is faster to filter in place than to suggest.
- `search.recents` on s5: tally's search is a filter over the visible task list, where the list itself is the memory.
- `search.scope` on s5: tally's header search only ever means tasks and its placeholder already says 'Search tasks'.
- `search.typo-tolerance` on s5: tally's task titles are short and few; substring match over one week's list is enough.
- `kbd.command-palette` on s0: tally has well under 15 actions (add, complete, delete, filter, search, four pages).
- `form.validation-timing` on s8: tally's New task form has one free-text title field with nothing to validate beyond non-empty.
- `form.smart-defaults` on s8: tally's New task form has only a title; there is no project or hours field to default.
- `undo.tiered-guard` on s3: tally's only destructive action is deleting a restorable task; one tier, Undo, covers it.
- `nav.back-restores` on s0: tally is plain multi-page HTML with no unload listeners; nothing seen blocks bfcache, and nav.url-as-state covers the filter on Back.
- `ai.disclosure` on s57: tally's answers appear only on the page titled Assistant, under 'Ask about your week', and are never stored or exported, so the page itself is the label.
- `load.stale-while-revalidate` on s24: tally's task list is shared with teammates who check things off; a cached list shown first could show a closed task as open, and nothing measured says the 1.5 s load needs it once the skeleton exists.

**register**
- `type.tracking-by-size` on s12: tally uses system-ui, which tracks by optical size itself, and has no uppercase labels; hand-tuned tracking adds nothing to a utilitarian task list.
- `feedback.number-roll` on s13: tally is a utilitarian task tool and Open hours changes on every check-off; a digit roll on that frequent total is decoration the frequency gate does not allow beyond micro, and tabular figures already stop the jitter.
- `list.empty-transition` on s17: tally is utilitarian; render() already swaps the empty state in at once, which is the swap form, and an entrance adds nothing.

**cost-exceeds-gain**
- `type.text-box-trim` on s2: tally's buttons use system-ui, whose labels sit centred in the screenshots (Add task, Delete, Save changes); trimming adds a new property for no visible gain.
- `type.stable-weight` on s10: tally's side nav bolds the current page, but it is a vertical list of four fixed-width rows, so the weight change pushes nothing.
- `surface.hue-consistent-neutrals` on s0: tally's background #fbfaf7 is only faintly warm; the 12% black line already reads as a shade of it in the screenshots, and tinting would be invisible.
- `nav.prerender-on-intent` on s0: tally's four pages are tiny static HTML whose wait is the /api fetch after load; prerendering would fire those API calls on hover for a gain nobody would see.
- `feedback.anti-flicker-guard` on s24: tally's task and project loads measured about 1.5 s, always over a second, so a show-delay only adds dead time; the block says show the placeholder at once there.
- `motion.softer-exits` on s19: tally's Activity panel stays in place and is reopened, the case the block says keeps its standard curve; it closes in 200 ms already.
- `surface.scrollability-hints` on s18: tally's Activity feed holds seven short lines in a 180px box inside a closed disclosure; a hint there adds code for a glance-only panel.
- `table.density-toggle` on s35: tally has one 30-row table seen occasionally; a density setting is more control than the page needs.
- `undo.soft-delete` on s3: tally's tasks are a week's to-dos; an immediate Undo covers mistakes and a Trash view adds a screen nobody would visit.
- `status.offline-queue` on s0: tally's check-off and add already revert with a message on failure; an outbox and sync layer is far more than a small team's task list needs.
- `nav.remember-last-choice` on s0: Once tally's filter lives in the URL, a bookmark of ?filter=open is the remembered choice; a stored default would also fight shared links.

**no-surface**
- `surface.dark-rim-light` on s34: The surfaces listed in tally are resting panels (the projects table wrapper and the activity feed); the block says resting things stay flat, and tally's only floating pane, the Account menu, is not in this list.
- `overlay.find-in-page-collapsed` on s9: tally's All/Open/Done tabs filter one list rather than hide text panels, so there is nothing collapsed to find.
- `ai.stick-to-bottom` on s57: tally's assistant shows one answer in a growing box, not a scrolling conversation log.
- `ai.reasoning-disclosure` on s57: tally's /api/ask stream carries only answer text and a done event; there is no reasoning to disclose.
- `overlay.speed-dial` on s2: tally creates one kind of thing, a task, from an inline form; there is no set of create actions to fan out.
- `table.saved-views` on s35: tally's Projects table has no filters, sort or column choices to save.
- `table.columns-persisted` on s35: tally's Projects table has four fixed columns every reader needs.
- `start.sample-data` on s0: tally is a shared team workspace already holding real tasks and projects; sample rows would show in teammates' hours and cost.
- `search.settings` on s0: tally's Settings page has four fields.
- `nav.recents-pins` on s0: tally has four pages, all in the side nav.

**better-removed**
- `surface.image-edge-outline` on s15: The team illustration (team.svg, three circles) fills about 440px under tally's Tasks list on desktop and adds nothing to checking off the week's tasks; remove it instead of framing it.
- `load.reserve-space` on s15: The only image in tally is the decorative team illustration below the Tasks list, which this review proposes removing; nothing else loads media.
- `load.blur-up` on s15: The only image in tally is the decorative team illustration under the Tasks list, which this review proposes removing.
- `surface.scrollability-hints` on s36: tally's Projects table is capped at 420px inside a page that is otherwise empty below Totals, so on macOS it cuts off at row 10 with no visible scrollbar; let the table take its height and the page scroll rather than adding hints to an inner scroller.

**frequency**
- `feedback.confirm-on-control` on s2: Adding a task is frequent in tally and the new row appearing in the list is the confirmation.
- `feedback.selection-glide` on s10: tally's side nav is a constant surface that navigates between documents, so it keeps an instant current-page highlight.
- `motion.top-layer-enter-exit` on s21: tally's shortcut list is meant to be opened by the ? key, a keyboard-reached surface, so it opens instantly.
- `nav.cross-document-transitions` on s0: tally's side nav is used many times a day between four pages; the gate says no motion on a constant navigation surface.

**native-does-it**
- `motion.stage-focus-dim` on s21: tally's #keys is a native <dialog>; showModal() gives it a ::backdrop, and a read-only shortcut list needs no extra scrim.
- `overlay.back-closes` on s21: tally's shortcut list is a modal <dialog>, which Android back and Escape already close; it is not a view anyone deep-links.

**conflict**
- `gesture.hold-to-confirm` on s3: tally's task delete is restorable (POST /api/tasks/:id/restore exists) and frequent, so it takes Undo, not a timed guard.
- `gesture.slide-to-confirm` on s3: tally's task delete is pointer and keyboard driven and restorable; Undo replaces the confirm instead.
- `surface.press-elevation` on s2: tally's buttons already use press-scale on :active, and the flat utilitarian look has no raised controls.
- `form.forgiving-formats` on s43: The one formatted field in tally that rejects input, the authenticator code, is covered by form.paste-friendly and form.otp; the phone field already accepts any text.
- `load.wait-ladder` on s24: tally's whole-screen loads of about 1.5 s already get the skeleton rung through load.skeleton-layout-true; a second verdict would duplicate it.
- `load.optimistic` on s26: tally's Add task needs the server-assigned id for later PATCH and DELETE, so it takes the busy-in-place pending state adopted under feedback.instant-pending.

**withdrawn**
- `list.remove-collapse-undo` on s17: Names tally's delete.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `gesture.keyboard-avoidance`, `surface.banding-avoidance`, `layout.container-queries`, `layout.logical-properties`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `ai.tool-call-card`, `ai.plan-approve`, `ai.progress-trace`, `ai.regenerate-branch`, `ai.edit-resend`, `ai.memory-controls`, `start.permission-priming`, `form.save-status`, `table.differences-only`, `load.long-job-survives`, `load.degraded-partial`, `nav.peek-split-view`, `overlay.side-panel-over-modal`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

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

- `type.hierarchy-roles`: tally's screens stack only an h1 over 15px body text; the screenshots show one clear first stop on Tasks, Projects, Settings and Assistant, with no competing eyebrow or near-equal roles.
- `type.line-height-by-size`: tally's app.css already sets h1/h2 line-height 1.15 and body 1.5, which is the stepped form; the wrapped Tasks h1 on mobile reads as one block.
- `load.interaction-budget`: tally's check-off already updates the row and hours synchronously before the PATCH, and the week's list holds four tasks; there is no field data showing a budget miss.
- `scroll.contain-inner`: tally's Activity feed is a short 180px region inside the Tasks page, not an overlay; once it ends, letting the wheel carry on to the page is the expected behaviour the block names under Avoid.
- `feedback.confirm-on-control`: tally's Settings 'Saved.' status sits directly under the Save changes button inside the form, so the confirmation is already where the click happened.
- `ai.smooth-stream`: tally's assistant appends EventSource chunks as they arrive; offline there is no evidence that the stream is bursty enough to need pacing.
- `list.partial-update`: tally filters All/Open/Done in memory with no fetch, so the swap is instant and a pending dim would only flicker.
- `overlay.search-expand`: tally's search is already an always-visible field in the header with a / shortcut; collapsing it to a button would hide it.
- `list.keyboard-navigation`: tally's weekly task list holds about four rows, each with a checkbox and a Delete button; Tab through that is short, and a composite widget would add a mode for little gain.
- `table.inline-edit`: tally's Projects table is a read-only rollup of hours logged on tasks; nothing in the repo edits a project row.
- `table.virtualise-findable`: tally's Projects table renders 30 rows, below the ~50 threshold where virtualising pays.
- `table.paging-model`: tally's 30 project rows fit one scroll; paging would split a rollup people read whole down to the Totals line.
- `table.mobile-labels`: tally's table has four short columns that fit at phone width; the mobile screenshot is cramped by the 200px side nav, which is a reflow defect listed under Fix first, not a table pattern.
- `start.contextual-tips`: tally's four screens are plain and labelled; the one thing users cannot find, the shortcut list, is fixed by wiring ? instead of a tip.
- `search.autocomplete`: tally's search covers a week's handful of tasks, which is faster to filter in place than to suggest.
- `search.recents`: tally's search is a filter over the visible task list, where the list itself is the memory.
- `search.scope`: tally's header search only ever means tasks and its placeholder already says 'Search tasks'.
- `search.typo-tolerance`: tally's task titles are short and few; substring match over one week's list is enough.
- `kbd.command-palette`: tally has well under 15 actions (add, complete, delete, filter, search, four pages).
- `form.validation-timing`: tally's New task form has one free-text title field with nothing to validate beyond non-empty.
- `form.smart-defaults`: tally's New task form has only a title; there is no project or hours field to default.
- `undo.tiered-guard`: tally's only destructive action is deleting a restorable task; one tier, Undo, covers it.
- `nav.back-restores`: tally is plain multi-page HTML with no unload listeners; nothing seen blocks bfcache, and nav.url-as-state covers the filter on Back.
- `ai.disclosure`: tally's answers appear only on the page titled Assistant, under 'Ask about your week', and are never stored or exported, so the page itself is the label.
- `load.stale-while-revalidate`: tally's task list is shared with teammates who check things off; a cached list shown first could show a closed task as open, and nothing measured says the 1.5 s load needs it once the skeleton exists.

## Coverage

- Screens: u1 http://127.0.0.1:5102/index.html (driven), u2 http://127.0.0.1:5102/projects.html (driven), u3 http://127.0.0.1:5102/settings.html (driven), u4 http://127.0.0.1:5102/assistant.html (driven), u5 http://127.0.0.1:5102/index.html?filter=all (driven), u6 http://127.0.0.1:5102/index.html?filter=open (driven), u7 http://127.0.0.1:5102/index.html?filter=done (driven)
- Packets answered: 10; skipped: signature: no candidates
- Changed by the reviewer: s7 frequency occasional → frequent (Checking off a task is tally's main action, done many times a day on the Tasks list.); s8 frequency occasional → frequent (Adding a task is the second core verb on tally's Tasks page and happens several times a day.); s6 frequency occasional → frequent (The new-task title field is used every time a task is added.); s6 trigger pointer → both (app.js binds N to focus #new-title.); s17 frequency occasional → frequent (The task list is the screen tally users return to all day.); s9 frequency occasional → frequent (All/Open/Done filter is switched routinely while working the list.); s5 trigger pointer → both (app.js binds / to focus #search and the input declares aria-keyshortcuts="/".); s3 frequency occasional → frequent (Every task row carries a Delete button; pruning the week's list is routine.); s10 frequency occasional → constant (The side nav is on every tally page.); s11 frequency occasional → constant (The sticky header is on every tally page.); s13 frequency occasional → frequent (Open hours total updates on every check-off.); s25 frequency occasional → frequent (PATCH fires on every check-off.); s26 frequency occasional → frequent (POST fires on every add.); s15 frequency occasional → rare (The team photo is decoration below the list; nobody acts on it.); s19 frequency occasional → rare (The Activity disclosure is closed by default and secondary to the list.); s21 frequency occasional → rare (Shortcut help is looked at once or twice.); s21 trigger pointer → both (The menu item advertises ? as its shortcut.); s44 frequency occasional → rare (Account settings are edited rarely.); s52 frequency occasional → occasional (The assistant is consulted at most a few times a week.); profile register balanced → utilitarian (set in the profile step)
- Assumptions: No .burnish.md and no README; purpose and audience are inferred from page titles, headings and the activity feed. Register set to utilitarian: tally is a daily work tool with dense lists and numbers; the README-free draft said balanced without decisive evidence. Dropped the subscription trait: index.html:49 is the activity feed, not billing; nothing in the repo mentions plans or payment. Surfaces repeated on u5-u7 (the same Tasks page with ?filter=) share the frequencies set for their u1 counterparts. Nobody was available to ask; every value above is an assumption from the code.
- Scouting: skipped (--offline). Refute pass: not run.
- Requests held and aborted while probing: 9

## Offer

- Build first: list.no-dead-zones (s17). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
