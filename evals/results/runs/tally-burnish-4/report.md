# burnish report: Tasks · tally

Reviewed 2026-12-20 · 7 screen(s) · 135 surfaces · burnish 1

## Where it stands

tally is a small team task and hours tool in plain HTML that already has good bones: motion tokens, a dark theme, optimistic check-off with rollback, and an honest Projects error. Most of the 23 kept rows finish code that is half written: tab clicks drop the ?filter= URL change (p27), a written but unused Undo sits behind a window.confirm on every delete (p24), the task title is not part of the checkbox's hit area (p7), the Tasks load error has a retry handler but no button (p25), Add task clears a busy state it never sets (p9), and the Assistant's Stop is a stub (p28). Measured in a browser: the Account menu opens at the top-left corner of the page, not under its button (p3). Fix first (defects, for loupe, not reviewed here): at phone width the 200px side nav column stays, squeezing the Tasks and Projects content (u1-mobile, u2-mobile); the header search field has no handler and filters nothing; the Assistant answer region is aria-live=off and its EventSource has no error handler. Six proposals were withdrawn as duplicates or too small (p5, p10, p11, p12, p13, p15).

Already there: 11 foundation, 8 feel, 10 flow, 0 signature.

First three moves: **list.no-dead-zones** (s17); **overlay.anchor-positioning** (s20); **overlay.invoker-commands** (s21).

## House rules

- **motion.** tally is utilitarian: no new motion on the task list, tabs or nav beyond what exists, and every existing transition gets an instant form under prefers-reduced-motion. *(from p8, p11, p15, r43, r44, r51, r55)*
- **feedback and messages.** Success and failure go through the existing #status line in words, and only after the operation resolves; never announce 'Copied' or 'Saved' before the promise settles. *(from p16, p24, p28, p10, r41)*
- **forms.** Every field carries its autocomplete token and keyboard type; validate on leave once typed in and clear on the fixing keystroke; codes take one numeric field that strips spaces. *(from p21, p22, p23, r30)*
- **lists and data.** Numbers that change or stack use tabular figures and one shared Intl formatter; a total never shows 0 for data that has not loaded or failed. *(from p1, p2, p6, p14, p26, p17)*
- **navigation and state.** Any view a person can pick (the Tasks filter today) lives in the URL, so Back, reload and Copy link agree. *(from p27, p16, r52)*
- **loading.** A failed region says what failed, that nothing changed, and offers Try again in place; Projects' error is the model for Tasks. *(from p25, p26, p13, r40)*
- **keyboard.** Every shortcut is listed in the #keys dialog, reachable by ? and the Account menu, and single-key shortcuts act only where scoped or can be turned off. *(from p19, p20, p4)*
- **emphasis.** No signature flourish: the accent green is reserved for the one primary action per screen (Add task, Save changes, Ask). *(from r44, r59, r56)*

## Roadmap

### 1. No dead zones between rows and menu items · adopt
- What: `list.no-dead-zones`, form `label-hit` [none]
- Where: [public/index.html:43](public/index.html#L43) (u1 #tasks)
- Because: checking off a task is tally's core verb, but only the small checkbox toggles it: the task title beside it is a plain span (tasks.js:27), so a click on 'Draft the Q3 plan' does nothing.
- Evidence: s17.count_in_container, p.input, p.core_verbs
- Cost: effort S; a11y: 2.5.8 target grows; keep Delete outside the label; risk: the checkbox's aria-label must move to the label text
- Grade: C · tier foundation
- Verify: Click a task title on Tasks; the task toggles done and Open hours updates. Clicking Delete still only deletes.

### 2. CSS anchor positioning with flip fallbacks · adopt
- What: `overlay.anchor-positioning`, form `css-anchor` [none]
- Where: [public/index.html:16](public/index.html#L16) (u1 #acct-menu)
- Because: tally's Account menu is a popover with position:absolute and margin 0 (app.css:54) and nothing ties it to the Account button, while its transform-origin assumes it opens below the button's right edge.
- Evidence: s20.origin, p.platforms
- Cost: effort S; a11y: 1.4.10: the flipped menu stays inside 320px; risk: older engines get the static below-trigger fallback
- Grade: V · tier foundation · support: anchor-positioning Baseline newly available since 2026-12-08 (Safari 2026-09-14, Chrome 2026-11-03, Firefox 2026-12-08 for the full feature 
- Verify: Open Account on desktop and at 320px wide; the menu opens under the button, right-aligned to it, and stays on screen.

### 3. Declarative open and close with commandfor · adopt
- What: `overlay.invoker-commands`, form `declarative` [none]
- Where: [public/index.html:56](public/index.html#L56) (u1 #keys)
- Because: tally's Keyboard shortcuts dialog (#keys) has no opener: the 'Keyboard shortcuts ?' menu item has no handler and app.js registers no ? key, so the only shortcut help is unreachable; a commandfor button opens it without new script on this plain-HTML app.
- Evidence: p.platforms, p.purpose, s0.shortcut_help
- Cost: effort S; a11y: 4.1.2 built-in command exposes state; risk: older engines need the showModal() click fallback
- Grade: V · tier foundation · support: invoker-commands Baseline newly available 2025-12-12 (Chrome 2025-04-01, Firefox 2025-10-14, Safari 2025-12-12), checked 2026-12-20 on webst
- Verify: Choose Account > Keyboard shortcuts; the dialog opens, focus moves into it and Close returns focus to the menu button.

### 4. Reduced motion that keeps the feedback · adopt
- What: `motion.reduced-motion-complete`, form `instant` [none]
- Where: product
- Because: tally moves the filter pill, collapses deleted rows, scales the Account menu, grows the Activity panel and fades a scroll-linked header shadow, and app.css has no prefers-reduced-motion rule at all.
- Evidence: s0.reduced_motion, s0.motion_count, p.platforms
- Cost: effort S; a11y: 2.3.3; risk: keep the pressed and selected states; drop only travel
- Grade: V · tier foundation
- Verify: With Reduce motion on, switch tabs, delete a task and open Account and Activity; every change is instant and the selected tab still shows its pill.

### 5. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `live-figures` [none]
- Where: [public/index.html:36](public/index.html#L36) (u1 #hours)
- Because: tally's Open hours figure changes on every check-off, and proportional digits make it jump width as 5.25 becomes 1.75.
- Evidence: s13.live, s13.tabular, p.purpose
- Cost: effort S; a11y: none; risk: none; system-ui has tnum
- Grade: C · tier foundation
- Verify: Check off and uncheck a task on Tasks; the Open hours number keeps its width.

### 6. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `table-figures` [none]
- Where: u2 table
- Because: tally's Projects table stacks 30 rows of hours and cost in right-aligned columns (td.num), where proportional digits keep the decimal points from lining up.
- Evidence: s35.rows, s35.tabular, p.purpose
- Cost: effort S; a11y: none; risk: none
- Grade: C · tier foundation
- Verify: On Projects, the decimal points in the Hours and Cost columns line up row to row.

### 7. Dates, numbers and money formatted for the reader's locale · adopt
- What: `i18n.locale-format`, form `intl-formatters` [none]
- Where: [public/projects.html:28](public/projects.html#L28) (u2 #sum-cost)
- Because: tally's Projects totals print cost as a bare 169315.95 with no currency or grouping (projects.html:42), and the Cost column does the same for each row, so a team reading money has to count digits.
- Evidence: s33.tabular, p.traits, p.audience
- Cost: effort S; a11y: 3.1.1 lang already set; risk: the currency is not in the data; assume one app-wide currency and say so
- Grade: V · tier foundation
- Verify: Projects shows Cost as a grouped currency amount (for example 169,315.95) in both the table and Totals, formatted by one shared Intl.NumberFormat.

### 8. Pending state on click · adopt
- What: `feedback.instant-pending`, form `label-swap` [none]
- Where: [public/index.html:37](public/index.html#L37) (u1 #new-task)
- Because: tally's New task form shows nothing between pressing Add task and the POST returning, though its finally block already restores 'Add task' and clears aria-busy (tasks.js:99) that nothing ever set; adding a task is a core verb.
- Evidence: s26.pending_state, s26.optimistic, p.frequency
- Cost: effort S; a11y: 4.1.3 announce Task added once via #status (already done); risk: lock the button's inline size so 'Adding…' does not reflow the row
- Grade: C · tier feel
- Verify: Throttle to Slow 3G and add a task; the button reads Adding… with aria-busy at once, ignores a second press, and returns to Add task when the row appears.

### 9. Skeletons that match the content, handed off in place · adopt
- What: `load.skeleton-layout-true`, form `static-matched` [none]
- Where: [public/projects.html:35](public/projects.html#L35) (u2 body)
- Because: tally's Projects table renders an empty tbody for about 1.5 s while Totals below it already reads 'Hours: 0 · Cost: 0', a false figure on a page about money.
- Evidence: s37.skeleton, s37.load_ms, p.purpose
- Cost: effort S; a11y: aria-busy on the table wrapper while loading; risk: Totals must show a placeholder too, not 0
- Grade: V · tier feel
- Verify: Reload Projects with throttling; placeholder rows fill the table box and Totals shows a dash until the data arrives.

### 10. Copied in place · adapt
- What: `feedback.copied-in-place`, form `label-text` [none], adapted: Show 'Copied' only after writeText resolves; on rejection keep the label and say 'Couldn't copy the link' in #status. Copy the URL of the filter on screen, which needs the tab click to write ?filter= into history.
- Where: [public/index.html:45](public/index.html#L45) (u1 #copy-link)
- Because: tally's Copy link to this view already swaps its label to 'Copied', but it does so after a swallowed clipboard error (tasks.js:104), and the link it copies lacks the filter the person picked because tab clicks never touch the URL.
- Evidence: s4.copied_feedback, s17.state_in_url, p.frequency
- Cost: effort S; a11y: 4.1.3 the status message is the announcement; risk: pushState on tab click must keep the existing popstate handler in step
- Grade: S · tier feel
- Verify: Pick Done, press Copy link; paste shows ?filter=done. Deny clipboard permission and press again; the label stays and #status says the copy failed.

### 11. The URL holds the view state · adopt
- What: `nav.url-as-state`, form `push-per-change` [none]
- Where: [public/index.html:30](public/index.html#L30) (u1 main > div:nth-of-type(1))
- Because: tally's tabs are links to ?filter=open and ?filter=done, and a popstate handler already reads the filter back (tasks.js:21), but the click handler calls preventDefault without pushState, so the URL, Back and 'Copy link to this view' all keep the old filter.
- Evidence: s9.state_in_url, s17.state_in_url, p.frequency
- Cost: effort S; a11y: none; risk: keep aria-selected in step with the URL on popstate (placePill already does)
- Grade: V · tier flow
- Verify: Click Open then Done; the address bar shows ?filter=done, Back returns to Open with the pill on Open, and reloading keeps the filter.

### 12. Undo instead of confirm · adopt
- What: `undo.instead-of-confirm`, form `undo-message` [none]
- Where: u1 li:nth-of-type(1) > button
- Because: tally asks window.confirm before every task delete, yet the server only flags the task deleted and has a restore route (server.mjs:28-29), and tasks.js already holds an unused offerUndo that renders 'Deleted … Undo' into #status.
- Evidence: s3.confirm, s3.count_in_container, p.frequency
- Cost: effort S; a11y: 4.1.3 #status is role=status; Undo is a real button; risk: the Undo must stay until the next action, not time out
- Grade: V · tier flow · depends on list.remove-collapse-undo
- Verify: Delete a task: no dialog; 'Deleted "Call the venue". Undo' appears in the status line; Undo restores it and a reload shows it still there.

### 13. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: [public/index.html:42](public/index.html#L42) (u1 #error)
- Because: when tally's task list fails to load it shows only 'Something went wrong.' (tasks.js:49), with no cause or Retry, although a click handler for a data-act=retry button is already wired (tasks.js:90) and nothing renders that button.
- Evidence: s22.error_generic, s22.error_retry, p.frequency
- Cost: effort S; a11y: #error is role=alert; focus Retry only if the list had focus; risk: none
- Grade: V · tier flow
- Verify: Block /api/tasks and load Tasks; the alert says the tasks couldn't load and nothing was changed, with a Try again button that reloads the list when the API returns.

### 14. Stream with a Stop that keeps the partial answer · adopt
- What: `ai.streaming-stop`, form `send-becomes-stop` [none]
- Where: [public/assistant.html:21](public/assistant.html#L21) (u4 #ask)
- Because: tally's Assistant script already has a Stop path that keeps the partial answer ('Stopped. The answer so far is kept.', assistant.html:39), but 'stop' is a stub object, so there is no Stop control and a second Ask while streaming opens a second EventSource over the first.
- Evidence: s57.stream_stop, p.core_verbs, p.traits
- Cost: effort S; a11y: 4.1.3 announce Stopped and Answer complete via #status (already wired); risk: close the EventSource on error too, or it reconnects forever
- Grade: V · tier flow
- Verify: Ask a question; the Ask button reads Stop while words arrive; press it mid-answer and the text so far stays with 'Stopped' announced; Ask again starts one new stream.

### 15. Shortcut hints where the action lives · adopt
- What: `kbd.shortcut-hints`, form `help-sheet` [none]
- Where: product
- Because: tally's shortcut dialog lists N, / and ? but app.js binds only n and /, so ? does nothing and the dialog never opens; binding ? to the existing #keys dialog and adding aria-keyshortcuts=n to New task puts the hints where the actions are.
- Evidence: s0.shortcuts, s0.shortcut_help, p.input
- Cost: effort S; a11y: 2.1.4 the ? key goes under the same off switch; risk: ? is Shift+/ on US layouts; match e.key === '?' so it does not also fire /
- Grade: V · tier flow · depends on overlay.invoker-commands
- Verify: On Tasks press ?; the Keyboard shortcuts dialog opens. Press N; focus moves to New task. Hovering New task's label exposes the N hint.

### 16. Frozen header row and identifier column · adopt
- What: `table.frozen-header-id`, form `sticky-header` [none]
- Where: u2 table
- Because: tally's Projects table scrolls 30 rows inside its own 420px box and already freezes the Project column (app.css:67), but the Project/Owner/Hours/Cost header scrolls away, so by row 10 the Hours and Cost columns are unlabelled.
- Evidence: s35.frozen_header, s35.rows, p.platforms
- Cost: effort S; a11y: none; th stays a real header; risk: the frozen first header cell needs a higher z-index than both
- Grade: V · tier flow
- Verify: Scroll the Projects table to the bottom; the header row stays at the top of the box, and the Project header cell stays above both scrolls.

### 17. Degrade by region, not by page · adapt
- What: `load.degraded-partial`, form `region-error` [none], adapted: On Projects, when /api/projects fails, the Totals line says 'Totals unavailable' instead of keeping its placeholder 0 values; the table region keeps its existing error and Try again.
- Where: product
- Because: tally's Projects page already swaps the table for an error with Try again, but the Totals below still read 'Hours: 0 · Cost: 0', a false total on the page people open to see hours and cost.
- Evidence: s38.error_retry, p.purpose
- Cost: effort S; a11y: none; risk: none
- Grade: V · tier flow
- Verify: Block /api/projects and load Projects; the table area shows the error and Try again, and Totals says unavailable instead of 0.

### 18. Zero-result recovery · adapt
- What: `search.zero-results`, form `create-it` [none], adapted: When a search or the Open/Done filter leaves no rows, show 'No tasks match' with Clear search or Show all, plus 'Add task "<query>"' prefilled into New task, instead of the first-run template.
- Where: [public/app.js:5](public/app.js#L5) (u1 #search)
- Because: tally reuses its first-run empty template ('Nothing here yet… Add your first task', index.html:53) for every empty result, so an empty Done tab tells someone with four open tasks to add their first; and a missing task in tally is something the person can just add.
- Evidence: s17.empty_state, s17.state_in_url, p.purpose
- Cost: effort S; a11y: 4.1.3 announce the result count in #status; risk: the search field does not filter yet (no input handler in tasks.js); this row depends on that fix
- Grade: R · tier flow
- Verify: Pick Done with no done tasks; the list says no tasks match with Show all. Type 'venue x' in search; it offers Add task "venue x" and pressing it fills New task.

### 19. One-field one-time code · adopt
- What: `form.otp`, form `single-field` [none]
- Where: [public/settings.html:25](public/settings.html#L25) (u3 #code)
- Because: tally's 'Code from your authenticator app' is a plain text input with maxlength=6 and no inputmode or autocomplete (settings.html:25), so phones show a letter keyboard, password managers cannot fill it and a pasted '123 456' loses its last digit.
- Evidence: s43.otp_ready, s43.autocomplete_missing, p.platforms
- Cost: effort S; a11y: 1.3.5 autocomplete=one-time-code; risk: do not auto-submit: Save also writes name and email
- Grade: V · tier flow · support: WebOTP limited (Chrome 93, Chrome Android 84, Edge 93, Safari 27 listed), checked 2026-12-20 on webstatus.dev; fallback: `autocomplete="one-
- Verify: On a phone the code field opens the numeric keypad; pasting '123 456' leaves 123456; a password manager offers the code.

### 20. Correct autocomplete, type and inputmode · adopt
- What: `form.autocomplete-tokens`, form `tokens` [none]
- Where: [public/settings.html:23](public/settings.html#L23) (u3 #email)
- Because: tally's Settings Email field has type=email but no autocomplete token (settings.html:23) while Name and Phone have theirs, so autofill skips the one field the form validates hardest.
- Evidence: s41.autocomplete_missing, p.platforms
- Cost: effort S; a11y: 1.3.5; risk: none
- Grade: V · tier flow
- Verify: On Settings, the browser offers the saved email in Email; the field has autocomplete=email and spellcheck=false.

### 21. Validate on leave, clear on fix · adopt
- What: `form.validation-timing`, form `blur-then-live` [none]
- Where: [public/settings.html:21](public/settings.html#L21) (u3 #account)
- Because: tally's settings.js says errors appear when a field is left (line 15), but it only re-checks on input after a submit has already failed; there is no blur listener, so a mistyped email on the Settings form waits for Save changes.
- Evidence: s44.validates_on, p.input, p.audience
- Cost: effort S; a11y: 3.3.1 messages stay in the aria-describedby spans; risk: skip blur on a field never typed in
- Grade: R · tier flow
- Verify: On Settings type 'ana@' in Email and Tab away; the email message appears. Add 'x.io'; it clears on that keystroke. Tabbing through empty fields shows nothing.

### 22. Single-key shortcuts can be turned off · adopt
- What: `kbd.single-key-off-switch`, form `focus-scoped` [none]
- Where: product
- Because: tally binds bare N and / on the whole Tasks page (app.js:5-10) with no way to turn them off, so a speech-input user saying a word with an n jumps focus to New task.
- Evidence: s0.shortcuts, p.input, p.audience
- Cost: effort S; a11y: 2.1.4; risk: a settings toggle is the alternative if the team wants the keys page-wide
- Grade: V · tier flow
- Verify: With focus on the Activity summary or a link, pressing n types nothing and moves nothing unless the setting is on, or the keys act only while focus is in the task list region.

### 23. Prompt suggestions and follow-ups · adopt
- What: `ai.prompt-suggestions`, form `starters` [none]
- Where: [public/assistant.html:21](public/assistant.html#L21) (u4 #ask)
- Because: tally's Assistant offers one prefilled question ('Where did my hours go?') and nothing else, so a teammate has no hint that it can answer about tasks, projects and hours this week.
- Evidence: p.audience, p.traits
- Cost: effort S; a11y: starters are buttons that fill the field, not auto-send; risk: write starters only for questions the backend can answer
- Grade: V · tier flow
- Verify: Open Assistant; three or four labelled starters about this week's tasks and project hours sit under the field, and choosing one fills the question without sending.

## Off catalogue

None.

## Already there

- `motion.tokens` on s0 (s0.motion_tokens)
- `surface.color-scheme` on s0 (s0.color_scheme)
- `surface.theme-color-chrome` on s0 (s0.theme_color)
- `type.balance-pretty` on s12, s30, s31, s47, s55, s69, s95, s121 (s12.balanced, s30.balanced, s31.balanced, s47.balanced, s55.balanced, s69.balanced, s95.balanced, s121.balanced)
- `layout.anchor-offset` on s0, s11, s29, s46, s54, s68, s94, s120 (s0.anchor_offset, s11.anchor_offset, s29.anchor_offset, s46.anchor_offset, s54.anchor_offset, s68.anchor_offset, s94.anchor_offset, s120.anchor_offset)
- `layout.input-capability-queries` on s0 (s0.hover_gated)
- `type.line-height-by-size` on s12 (s12.balanced, p.purpose)
- `type.stable-weight` on s9 (s9.selection_indicator, s9.count_in_container)
- `overlay.find-in-page-collapsed` on s19 (s19.height_animated, p.purpose)
- `surface.alpha-borders` on s16 (s0.dark_theme, p.register)
- `scroll.contain-inner` on s36 (s36.contained)
- `feedback.press-scale` on s1, s2, s3, s4, s39, s50, s58, s59, s60, s61, s84, s85, s86, s87, s110, s111, s112, s113 (s1.press_feedback, s2.press_feedback, s3.press_feedback, s4.press_feedback, s39.press_feedback, s50.press_feedback, s58.press_feedback, s59.press_feedback, s60.press_feedback, s61.press_feedback, s84.press_feedback, s85.press_feedback, s86.press_feedback, s87.press_feedback, s110.press_feedback, s111.press_feedback, s112.press_feedback, s113.press_feedback)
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
- `form.forgiving-formats` on s42 (s42.autocomplete_missing)
- `status.recoverable-error` on s38 (s38.error_retry, s38.error_generic)
- `load.optimistic` on s25 (s25.optimistic)

## Considered and rejected

**evidence-thin**
- `type.hierarchy-roles` on s12: tally's screens already have one h1 per page at the top size with plain body text under it (screenshots u1-u4); no two roles compete for the first stop.
- `type.text-box-trim` on s2: tally's button labels in system-ui sit centred in their boxes in the u1 and u3 screenshots; there is no low-sitting label to correct.
- `feedback.anti-flicker-guard` on s24: tally's task list load was measured at 1500 ms, past the window the guard is for; a delay would only add dead time before 'Loading…'.
- `ai.smooth-stream` on s57: tally's /api/ask already sends one word every 120 ms (server.mjs:37), so the cadence is even with no client buffer.
- `table.mobile-labels` on s35: tally's four-column Projects table keeps its grid on a phone (u2 mobile) with the Project column frozen; the header fix covers the remaining label loss.

**native-does-it**
- `type.tracking-by-size` on s12: tally sets everything in system-ui (app.css:6), whose display cut already tightens large headings, and it has no uppercase labels to open up.
- `motion.stage-focus-dim` on s21: once tally opens #keys with showModal, the native ::backdrop already dims the page behind the shortcuts list.
- `overlay.back-closes` on s21: tally's #keys is a native dialog; opened with showModal, Android Back closes it through the built-in close watcher.

**cost-exceeds-gain**
- `type.stable-weight` on s10: tally's side nav bolds the current page (app.css:24), but each item is its own full-width line in a 200px column, so the weight change pushes nothing.
- `layout.logical-properties` on s0: tally ships one English locale (lang=en on every page) and no RTL locale is planned, so retrofitting app.css's physical properties serves no reader.
- `surface.image-edge-outline` on s15: tally's team.svg is an illustration with its own filled green-grey background (u1 screenshot), so an outline would only box a shape that already has an edge.
- `surface.hue-consistent-neutrals` on s0: tally's borders are already low-alpha black over a barely-warm #fbfaf7, so they take the page tint; the only black is the small header and menu shadows, not worth a palette pass in a utilitarian tool.
- `load.reserve-space` on s15: tally's team image is the last element in main on Tasks, so its late arrival pushes no text; the visible shift on that page comes from the task list loading, not the image.
- `nav.prerender-on-intent` on s0: tally's four pages are tiny static HTML and each fetches its data after load, so prerendering saves almost nothing a person would notice.
- `scroll.contain-inner` on s18: tally's Activity feed is a 180px read-only strip in the middle of the Tasks page; once it ends, letting the wheel carry on to the page is what a reader expects.
- `feedback.confirm-on-control` on s50: on tally's Assistant the streaming answer is the result of Ask; a Done label on the button adds nothing.
- `motion.softer-exits` on s19: tally's Activity panel stays in place and is reopened; its return trip matters as much as its exit, and both are already a short --dur-2.
- `list.partial-update` on s17: tally filters its task list in memory (tasks.js:38) and swaps it in the same frame, so there is no pending period to show.
- `overlay.search-expand` on s5: tally's header has room for the search field at every width shown (u1 desktop and mobile), and / already focuses it.
- `load.blur-up` on s15: tally's team.svg is a small flat illustration, where a blurred preview is noise.
- `surface.scrollability-hints` on s18: tally's Activity feed is seven one-line entries in a 180px strip; a cut line already shows there is more.
- `list.keyboard-navigation` on s17: tally's weekly task list holds a handful of rows (four in the seed data) with two controls each; Tab already reaches them and a composite widget would add a mode for little travel.
- `table.columns-persisted` on s35: tally's Projects table has four columns that all fit on a phone (u2 mobile); there is nothing to hide.
- `table.density-toggle` on s35: tally has one 30-row table seen occasionally; a density setting is a preference nobody here needs.
- `table.virtualise-findable` on s35: tally's Projects table is 30 rows; it renders instantly in full.
- `table.paging-model` on s35: 30 projects fit in tally's scroll box; paging would split a list people read whole for its total.
- `start.contextual-tips` on s0: tally has four screens with labelled controls and an empty state that already says what to do.
- `search.autocomplete` on s5: tally's search covers one week's tasks, a short list where suggestions would repeat the list itself.
- `search.recents` on s5: tally's task search runs over a short weekly list; queries are not worth recalling.
- `search.scope` on s5: tally searches one kind of thing and its placeholder already says 'Search tasks'.
- `search.typo-tolerance` on s5: tally's search runs over a few task titles the person wrote this week; a substring match is enough.
- `search.settings` on s0: tally's Settings is four fields on one screen.
- `kbd.command-palette` on s0: tally has four pages in an always-visible side nav and two real commands (new task, search), both already on single keys.
- `undo.tiered-guard` on s3: tally has one destructive action, deleting a task, and it is restorable; Undo alone covers it.
- `undo.soft-delete` on s3: tally's tasks are a weekly list; Undo right after the delete covers the mistakes a trash view would, for a fraction of the UI.
- `status.offline-queue` on s0: tally's tasks are shared by a team and written straight to the server; an outbox would collide with teammates' edits for a tool used at a desk.
- `load.stale-while-revalidate` on s24: tally's task list changes with teammates' edits and is reloaded on each page visit; the skeleton row keeps the 1.5 s wait legible without a cache layer.
- `nav.recents-pins` on s0: tally has four destinations, all in the side nav.
- `nav.remember-last-choice` on s0: tally's only view choice is the All/Open/Done filter, picked for the moment; once it lives in the URL, a remembered default would fight shared links.
- `ai.disclosure` on s57: tally's AI output appears only on the page titled Assistant, under 'Ask about your week', and is never saved or shared; the page itself is the label.

**frequency**
- `feedback.confirm-on-control` on s2: tally's Add task is pressed many times a day and the new row appearing in the list is the confirmation.
- `feedback.selection-glide` on s10: tally's side nav is on every page and each item is a full page load, so there is nothing for a glide to travel between.
- `motion.top-layer-enter-exit` on s21: tally's Keyboard shortcuts dialog is meant to open from the ? key (its own text lists ?), and keyboard-opened surfaces stay instant.
- `nav.cross-document-transitions` on s0: tally's pages are switched from the always-visible side nav many times a session, and each page's header differs (only Tasks has search and Account), so nothing would hold still.

**register**
- `feedback.number-roll` on s13: tally is a utilitarian work tool and Open hours changes on every check-off; tabular figures keep it steady, and a roll on each tick would be motion on a frequent surface for no information.
- `list.empty-transition` on s17: tally is utilitarian; the empty state swapping in at once is enough, without an entrance.

**no-surface**
- `ai.stick-to-bottom` on s57: tally's Assistant shows one short answer in a box that grows with the page; there is no conversation scroller to follow.
- `ai.reasoning-disclosure` on s57: tally's /api/ask streams answer text only; there is no reasoning to show.
- `overlay.speed-dial` on s2: tally creates one kind of thing, a task, from an inline form; there are no create kinds to fan out.
- `table.saved-views` on s35: tally's Projects table has no filters, sorts or grouping to save; it is one fixed report.
- `table.inline-edit` on s35: tally's Projects table is a read-only report of logged hours and cost; nothing in it is editable.
- `start.sample-data` on s0: tally is a team tool whose tasks and projects come from the team; there is no blank first-run workspace to fill.
- `form.smart-defaults` on s8: tally's New task form is a single title field; the server sets project and hours, so there is no choice to default.

**conflict**
- `gesture.hold-to-confirm` on s3: deleting a task in tally is reversible through the restore route, so Undo (list.remove-collapse-undo) replaces the guard instead of a hold.
- `gesture.slide-to-confirm` on s3: tally is used with pointer and keyboard and task deletes are reversible; Undo replaces the guard.
- `surface.press-elevation` on s2: tally's buttons already press-scale to 0.97 (app.css:28) in a flat system with no raised controls.
- `form.paste-friendly` on s43: the only paste problem in tally is the authenticator code field truncating '123 456', which the form.otp row fixes on the same field.
- `form.forgiving-formats` on s43: tally's authenticator code field is covered by the form.otp row, which strips spaces as part of the one-field code.
- `load.wait-ladder` on s24: tally's 1.5 s loads are already handled by the load.skeleton-layout-true rows on Tasks and Projects.
- `load.optimistic` on s26: a new tally task gets its id from the server, so Add task takes the feedback.instant-pending row instead of a guessed row.
- `nav.back-restores` on s0: tally is plain multi-page HTML that bfcache handles; the one Back failure, the Tasks filter, is fixed by the nav.url-as-state row.

**withdrawn**
- `load.interaction-budget` on s0: Overlaps p9 (Add task pending) and p24 (no confirm on delete), which name the same two tally fixes concretely.
- `feedback.confirm-on-control` on s39: Settings is rarely visited in tally and already says 'Saved.' in #status beside the button.
- `list.remove-collapse-undo` on s17: The collapse already exists in tally (app.css:42); the real change is dropping the confirm, which p24 carries.
- `overlay.dialog-light-dismiss` on s21: Too small to earn a row: a read-only dialog that already closes on Escape and Close.
- `load.skeleton-layout-true` on s24: The 1.5 s is the crawler's throttled reading of a local fake API; tally's 'Loading…' row is honest and the shift only moves controls below the list.
- `surface.scrollability-hints` on s36: p17's sticky header and the half-cut last row already show tally's Projects table scrolls.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `gesture.keyboard-avoidance`, `surface.dark-rim-light`, `surface.banding-avoidance`, `layout.container-queries`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `ai.tool-call-card`, `ai.plan-approve`, `ai.progress-trace`, `ai.regenerate-branch`, `ai.edit-resend`, `ai.memory-controls`, `start.permission-priming`, `form.save-status`, `table.differences-only`, `load.long-job-survives`, `nav.peek-split-view`, `overlay.side-panel-over-modal`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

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

- `type.hierarchy-roles`: tally's screens already have one h1 per page at the top size with plain body text under it (screenshots u1-u4); no two roles compete for the first stop.
- `type.text-box-trim`: tally's button labels in system-ui sit centred in their boxes in the u1 and u3 screenshots; there is no low-sitting label to correct.
- `feedback.anti-flicker-guard`: tally's task list load was measured at 1500 ms, past the window the guard is for; a delay would only add dead time before 'Loading…'.
- `ai.smooth-stream`: tally's /api/ask already sends one word every 120 ms (server.mjs:37), so the cadence is even with no client buffer.
- `table.mobile-labels`: tally's four-column Projects table keeps its grid on a phone (u2 mobile) with the Project column frozen; the header fix covers the remaining label loss.

## Coverage

- Screens: u1 http://127.0.0.1:5104/index.html (driven), u2 http://127.0.0.1:5104/projects.html (driven), u3 http://127.0.0.1:5104/settings.html (driven), u4 http://127.0.0.1:5104/assistant.html (driven), u5 http://127.0.0.1:5104/index.html?filter=all (driven), u6 http://127.0.0.1:5104/index.html?filter=open (driven), u7 http://127.0.0.1:5104/index.html?filter=done (driven)
- Packets answered: 11; skipped: signature: no candidates
- Changed by the reviewer: s17 frequency occasional → frequent (tally's task list is the home screen and checking tasks off is the daily core verb); s7 frequency occasional → frequent (the done checkbox on each tally task row is hit many times a day); s8 frequency occasional → frequent (adding a task in tally's New task form is the second core verb); s6 frequency occasional → frequent (the New task input is used every time a task is added); s6 trigger pointer → both (app.js:5 binds the N key to focus #new-title); s5 trigger pointer → both (app.js:5 binds / to focus #search and index.html:14 declares aria-keyshortcuts=/); s2 frequency occasional → frequent (Add task is pressed on every task added); s11 frequency occasional → constant (the sticky header is on screen on every tally page); s10 frequency occasional → constant (the side nav is shown on every tally page); s9 frequency occasional → frequent (All/Open/Done filter tabs are switched while working through the week's tasks); s13 frequency occasional → frequent (Open hours updates on every check-off); profile register balanced → utilitarian (set in the profile step)
- Assumptions: Nobody to ask: audience and frequency inferred from server.mjs seed data and page titles. Register set to utilitarian: a work tool for tasks and hours, with no brand expression beyond the wordmark. Dropped the subscription trait: index.html:49 is an activity feed line, there is no billing or plan surface. Surfaces on u5-u7 are the same Tasks page with a filter query; frequencies changed on u1 ids stand for them.
- Scouting: skipped (--offline). Refute pass: not run.
- Requests held and aborted while probing: 9

## Offer

- Build first: list.no-dead-zones (s17). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
