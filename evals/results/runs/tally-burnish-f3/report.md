# burnish report: Tasks · tally

Reviewed 2026-12-21 · 7 screen(s) · 135 surfaces · burnish 1

## Where it stands

tally is a small, tidy task and hours tool whose code already holds half-built upgrades: an unused Undo bar and /restore route behind a confirm() delete, filter tabs that never update the URL, a shortcut dialog nothing opens, a stop handler with no button, and a search field with no handler. The roadmap finishes those first, then fixes the mobile layout, the Projects table (sticky header, scroll hint, formatted cost) and the settings form details. Motion is already restrained; the only motion change is a reduced-motion rule. Remove the decorative team image from the Tasks page.

Already there: 10 foundation, 7 feel, 10 flow, 0 signature.

First three moves: **list.no-dead-zones** (s17); **overlay.invoker-commands** (s21); **type.tabular-nums** (s13).

## House rules

- **motion.** tally moves only where something changes place: the filter pill, a deleted row, the Activity panel. Each uses --dur-1 or --dur-2 with --ease-out and has an instant form under reduced motion; keyboard-opened surfaces such as the shortcuts dialog appear at once. *(from p7, p11, r44, r51, r56)*
- **feedback and messages.** Every write in tally shows its state on the control that started it (Adding…, Saved, Copied) and reports failures in #status in words that say what was kept; success is never claimed before the request resolves. *(from p9, p10, p15, p25)* Check this rule: p10 fell in the refute pass.
- **lists and data.** Task delete is undone, not confirmed: the row leaves, Undo restores it in place. No hold, slide or typed-name guards. *(from p24, p11, r60)*
- **lists and data.** Hours and cost use tabular figures and one shared Intl formatter; exports carry plain numbers. *(from p1, p2, p5, p28)*
- **keyboard.** Shortcuts are defined once in SHORTCUTS, listed by ? from that map, and can be turned off in Settings. *(from p29, p30, p20)*
- **emphasis.** Decoration that does not serve tracking tasks goes: the team.svg illustration is removed rather than sized or outlined. *(from r34, r37, r59)*
- **forms.** tally's settings fields validate when left and clear on the fixing keystroke; each field carries its autocomplete token and keyboard, and the code field accepts pasted codes with spaces. *(from p16, p17, p18, p19)*
- **navigation and state.** The task filter and search live in tally's URL, so Back, reload and Copy link all reproduce the view. *(from p31, p23, p15)*
- **loading.** tally's task list loads into static row-shaped placeholders and a failed load says what failed with Try again, as the Projects page already does. *(from p13, p25, r53)*

## Roadmap

### 1. No dead zones between rows and menu items · adopt
- What: `list.no-dead-zones`, form `label-hit` [none]
- Where: [public/index.html:43](public/index.html#L43) (u1 #tasks)
- Because: on tally's task list only the small checkbox toggles a task done; clicking the task title or row space does nothing, and ticking done is the core verb.
- Evidence: s17.count_in_container, p.input
- Cost: effort S; a11y: 2.5.8 target grows; Delete button must stay outside the label; risk: a click on the title must not also trigger Delete
- Grade: C · tier foundation · refute: stands
- Verify: Click the text 'Call the venue' on the Tasks page; its checkbox ticks and Open hours drops by 0.50.

### 2. Declarative open and close with commandfor · adopt
- What: `overlay.invoker-commands`, form `declarative` [none]
- Where: [public/index.html:56](public/index.html#L56) (u1 #keys)
- Because: tally's Keyboard shortcuts dialog exists in index.html but nothing opens it; the account menu's 'Keyboard shortcuts' item can open it with commandfor and no new script.
- Evidence: p.platforms, p.purpose
- Cost: effort S; a11y: 4.1.2 built-in command exposes state; risk: fallback click handler for engines without commandfor
- Grade: V · tier foundation · support: invoker-commands Baseline newly available 2025-12-12 (Chrome 2025-04-01, Firefox 2025-10-14, Safari 2025-12-12), checked 2026-12-20 on webst · refute: stands
- Verify: Click Account then Keyboard shortcuts; the #keys dialog opens modally and Close returns focus to the menu button.

### 3. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `live-figures` [none]
- Where: [public/index.html:36](public/index.html#L36) (u1 #hours)
- Because: tally's Open hours figure updates on every tick and add and the per-task hours stack right-aligned in the list, so proportional digits shift as values change.
- Evidence: s13.live, s13.tabular, p.purpose
- Cost: effort S; a11y: none; risk: system-ui must have tnum; SF and Segoe do
- Grade: C · tier foundation · refute: stands
- Verify: Tick a task on the Tasks page and check #hours and the .num spans keep the same width; computed font-variant-numeric on .num is tabular-nums.

### 4. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `table-figures` [none]
- Where: u2 table
- Because: tally's Projects table stacks 30 rows of hours and cost right-aligned; tabular lining figures line the decimals up.
- Evidence: s35.rows, s35.tabular
- Cost: effort S; a11y: none; risk: none
- Grade: C · tier foundation · refute: stands
- Verify: On projects.html, the decimal points in the Hours and Cost columns sit in one vertical line.

### 5. Dates, numbers and money formatted for the reader's locale · adopt
- What: `i18n.locale-format`, form `intl-formatters` [none]
- Where: [public/projects.html:28](public/projects.html#L28) (u2 #sum-cost)
- Because: tally's Projects page prints cost as a raw toFixed string (169315.95, 913.37) with no grouping or currency, and hours with toFixed; one shared Intl.NumberFormat makes the totals and the 30-row table readable.
- Evidence: s33.tabular, p.audience
- Cost: effort S; a11y: 3.1.1 lang=en already declared; risk: the API carries no currency code; pick one app-wide or show grouped numbers without a symbol
- Grade: V · tier foundation · refute: stands
- Verify: projects.html shows Cost totals as e.g. 169,315.95 with grouping, and every cost cell uses the same formatter.

### 6. Reduced motion that keeps the feedback · adopt
- What: `motion.reduced-motion-complete`, form `instant` [none]
- Where: [public/app.css:33](public/app.css#L33) (product)
- Because: tally animates the filter pill glide, the account menu scale, the row collapse on delete and the details height, with no prefers-reduced-motion rule anywhere; under reduce these should change instantly while the selected and pressed states stay visible.
- Evidence: s0.reduced_motion, s0.motion_count
- Cost: effort S; a11y: 2.3.3; risk: the JS delete path waits 200ms on setTimeout; shorten it under reduce too
- Grade: V · tier foundation · refute: stands
- Verify: With reduced motion emulated, switch All/Open/Done and delete a task: the pill jumps, the row disappears at once, selection stays visible.

### 7. CSS anchor positioning with flip fallbacks · adopt
- What: `overlay.anchor-positioning`, form `css-anchor` [none]
- Where: [public/index.html:16](public/index.html#L16) (u1 #acct-menu)
- Because: tally's account menu is a popover with position:absolute and margin:0 but no anchor, so in the top layer it lands at the viewport's corner rather than under the Account button it has transform-origin top right for.
- Evidence: s20.origin, p.platforms
- Cost: effort S; a11y: 1.4.10 menu stays inside 320px; risk: older engines take the @supports fallback placement
- Grade: V · tier foundation · support: anchor-positioning Baseline newly available since 2026-12-08 (Safari 2026-09-14, Chrome 2026-11-03, Firefox 2026-12-08 for the full feature  · refute: stands
- Verify: Open Account on index.html at desktop and 320px widths; the menu's top-right corner sits under the button's bottom-right.

### 8. Browser chrome matches the page · adopt
- What: `surface.theme-color-chrome`, form `per-scheme` [none]
- Where: [public/projects.html:6](public/projects.html#L6) (product)
- Because: tally's index.html already pairs #fbfaf7 and #151412 theme-color tags by scheme, but projects.html, settings.html and assistant.html carry only the light one, so the browser bar stays light over tally's dark theme on three of four pages.
- Evidence: s0.dark_theme, s0.theme_color
- Cost: effort S; a11y: none; risk: ignored by Firefox
- Grade: C · tier foundation · support: meta theme-color limited (Chrome Android 92, Safari 15; no Firefox), checked 2026-12-20 on webstatus.dev; fallback: the browser's default ch · refute: stands
- Verify: In dark mode on Android Chrome, open projects.html, settings.html and assistant.html; the bar is #151412 on each.

### 9. Undo instead of confirm · adopt
- What: `undo.instead-of-confirm`, form `undo-message` [none]
- Where: u1 li:nth-of-type(1) > button
- Because: tally's task Delete opens a window.confirm on every use, although the server only flags the task deleted and has a /restore route and tasks.js already builds an Undo bar in offerUndo() that nothing calls.
- Evidence: s3.confirm, s3.count_in_container, p.frequency
- Cost: effort S; a11y: 4.1.3 the Undo bar sits in role=status; Undo button reachable by Tab; risk: if DELETE fails, the existing rollback message replaces the Undo bar
- Grade: V · tier flow · refute: stands
- Verify: Click Delete on 'Call the venue': no dialog, the row leaves and 'Deleted “Call the venue”. Undo' shows; Undo brings it back and GET /api/tasks shows it without deleted.

### 10. The URL holds the view state · adopt
- What: `nav.url-as-state`, form `push-per-change` [none]
- Where: [public/index.html:30](public/index.html#L30) (u1 main > div:nth-of-type(1))
- Because: tally's All/Open/Done tabs are links to ?filter= but the click handler prevents the navigation without pushing history, so the URL stays put, Back skips the filter, and 'Copy link to this view' copies the wrong view; tasks.js already handles popstate.
- Evidence: s9.state_in_url, p.frequency
- Cost: effort S; a11y: none; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Click Open: the address bar shows ?filter=open; click Done then Back: the Open view returns; Copy link copies the ?filter=done URL on Done.

### 11. Removed rows collapse, Undo restores in place · adopt
- What: `list.remove-collapse-undo`, form `collapse-undo` [micro]
- Where: [public/index.html:43](public/index.html#L43) (u1 #tasks)
- Because: tally's task list already collapses a deleted row in 200ms, and tasks.js holds an unused offerUndo() plus a server /restore route; wiring Undo to re-insert the row at its index finishes the removal path on the list people work through all day.
- Evidence: s17.count_in_container, p.frequency
- Cost: effort S; a11y: 4.1.3 Undo bar is in the role=status region; focus returns to the restored row; risk: the 200ms setTimeout must not race a fast Undo
- Grade: S · tier feel · depends on undo.instead-of-confirm · refute: stands
- Verify: Delete 'Call the venue': no confirm dialog, the row collapses, 'Deleted “Call the venue”. Undo' appears; Undo puts it back in the same position with focus on its checkbox.

### 12. Pending state on click · adopt
- What: `feedback.instant-pending`, form `label-swap` [none]
- Where: [public/index.html:37](public/index.html#L37) (u1 #new-task)
- Because: tally's Add task handler resets aria-busy and the label in finally() but never sets them, so the button shows nothing while the POST runs and a second Enter can add the task twice.
- Evidence: s26.pending_state, s26.optimistic, p.frequency
- Cost: effort S; a11y: 4.1.3 the existing 'Task added.' status announces the outcome; risk: server has no idempotency key; the disabled state is the only double-submit guard
- Grade: C · tier feel · refute: stands
- Verify: Throttle the network, add a task: the button reads 'Adding…' with aria-busy=true at once and a second Enter adds nothing.

### 13. Skeletons that match the content, handed off in place · adopt
- What: `load.skeleton-layout-true`, form `static-matched` [none]
- Where: [public/tasks.js:46](public/tasks.js#L46) (u1 body)
- Because: tally's task list shows a lone 'Loading…' line for about 1.5 s, then four rows of checkbox, title, hours and Delete jump in; app.css already has an unused .skeleton row style, so row-shaped blocks can hold the list's height and swap in place.
- Evidence: s24.skeleton, s24.load_ms, p.frequency
- Cost: effort S; a11y: aria-busy on #tasks while loading, already removed in render(); risk: drop the shimmer animation in app.css so it stays static
- Grade: V · tier feel · refute: stands
- Verify: Throttle /api/tasks; the list shows four row-height grey bars, then the tasks replace them with no shift in the content below.

### 14. Edge hints only where more content is · adopt
- What: `surface.scrollability-hints`, form `edge-shadow` [micro]
- Where: u2 main > div
- Because: tally's Projects table shows ten of thirty rows in a 420px box and in the screenshot ends on a clean row edge, so it reads as the whole list while the Totals below sum all thirty.
- Evidence: s36.contained, p.input
- Cost: effort S; a11y: none, decorative; risk: scroll-state queries are new; without them no shadow shows
- Grade: V · tier feel · support: container scroll-state queries limited (Chrome 144); scroll-driven animations newly available 2026-10-27; checked 2026-12-20 on webstatus.de · refute: stands
- Verify: On projects.html a shadow shows at the bottom edge of the table box at rest, and disappears at the last row.

### 15. Copied in place · adapt
- What: `feedback.copied-in-place`, form `label-text` [none], adapted: tally's button already swaps its label; change it to swap only after writeText resolves, lock the inline size, and on rejection keep the label and say 'Couldn't copy the link' in #status.
- Where: [public/index.html:45](public/index.html#L45) (u1 #copy-link)
- Because: tally's Copy link to this view shows 'Copied' and announces 'Link copied.' even when navigator.clipboard.writeText rejects, because the catch swallows the error before the label changes.
- Evidence: s4.copied_feedback, p.frequency
- Cost: effort S; a11y: 4.1.3 one status message per outcome; risk: none
- Grade: S · tier feel · depends on nav.url-as-state · refute: stands
- Verify: Deny clipboard permission and click Copy link: the label stays and #status reports the failure; allow it and the label reads 'Copied' for 2 s at the same width.

### 16. Backdrop click closes read-only modals · adopt
- What: `overlay.dialog-light-dismiss`, form `closedby-any` [none]
- Where: [public/index.html:56](public/index.html#L56) (u1 #keys)
- Because: tally's Keyboard shortcuts dialog is a read-only list with one Close button; a click outside it should close it too.
- Evidence: p.input, p.traits
- Cost: effort S; a11y: Escape and Close still work; risk: closedby is newer; Close and Escape remain the fallback
- Grade: V · tier feel · depends on overlay.invoker-commands · support: dialog-closedby Baseline newly available 2026-12-14 (Chrome 2025-03-04, Firefox 2025-07-22, Safari 2026-12-14), checked 2026-12-20 on websta · refute: stands
- Verify: Open the shortcuts dialog from the account menu and click the backdrop; it closes and focus returns to the trigger.

### 17. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: [public/index.html:42](public/index.html#L42) (u1 #error)
- Because: when tally's task list fails to load it says only 'Something went wrong.' with no retry, although tasks.js already listens for a data-act=retry click; the Projects page shows the wording to copy: what failed, nothing changed, Try again.
- Evidence: s22.error_generic, s22.error_retry
- Cost: effort S; a11y: 4.1.3 keep role=alert on #error; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Block /api/tasks and load index.html: the alert reads 'Couldn't load your tasks. Nothing was changed.' with Try again; unblock and click it, the list loads.

### 18. Stream with a Stop that keeps the partial answer · adopt
- What: `ai.streaming-stop`, form `send-becomes-stop` [none]
- Where: [public/assistant.html:21](public/assistant.html#L21) (u4 #ask)
- Because: tally's assistant script already has an end() that keeps the partial answer and says 'Stopped. The answer so far is kept.', but the stop control is a stub object with no button, so an answer cannot be stopped; Ask should become Stop while streaming.
- Evidence: s57.stream_stop, p.core_verbs
- Cost: effort S; a11y: 4.1.3 the existing say() announces the stop; risk: also close the EventSource on error, which today retries forever
- Grade: V · tier flow · refute: stands
- Verify: On assistant.html click Ask, then Stop after three words: the words stay, the stream closes in the network panel, and #status says 'Stopped. The answer so far is kept.'

### 19. Zero-result recovery · adapt
- What: `search.zero-results`, form `relax-filters` [none], adapted: tally's search has no handler at all, so first make input on #search filter the rendered tasks by title; when nothing matches, show 'No tasks match “x”' and, if the Open or Done tab excluded matches, a one-click 'Search All tasks' instead of the teaching empty state.
- Where: [public/app.js:5](public/app.js#L5) (u1 #search)
- Because: tally's header search, reached with /, filters nothing today, and once it does, a query on the Done tab that misses would show the 'Add your first task' empty state, which is wrong for a filtered list.
- Evidence: p.purpose
- Cost: effort S; a11y: 4.1.3 announce the match count in #status; risk: keep the query when switching tabs
- Grade: R · tier flow · depends on nav.url-as-state · refute: stands
- Verify: Press /, type 'venue': only 'Call the venue' shows. On the Done tab type 'venue': the list says no done tasks match and offers All, which shows the row.

### 20. Shortcut hints where the action lives · adopt
- What: `kbd.shortcut-hints`, form `help-sheet` [none]
- Where: [public/app.js:5](public/app.js#L5) (product)
- Because: tally advertises ? for its shortcut list in the account menu and in the #keys dialog, but SHORTCUTS binds only n and /, so ? does nothing and the dialog never opens; binding ? to open it, built from the same SHORTCUTS map, makes the advertised help real.
- Evidence: s0.shortcut_help, s0.shortcuts, p.input
- Cost: effort S; a11y: 2.1.4 covered by the off-switch row; ? ignored inside text fields by the existing guard; risk: list must be generated from SHORTCUTS so it does not drift
- Grade: V · tier flow · depends on overlay.invoker-commands · refute: stands
- Verify: On index.html with focus outside a field, press ?: the Keyboard shortcuts dialog opens listing N, / and ?.

### 21. Frozen header row and identifier column · adopt
- What: `table.frozen-header-id`, form `sticky-header` [none]
- Where: u2 table
- Because: tally's Projects table scrolls 30 rows inside a 420px box and the Project/Owner/Hours/Cost header scrolls away with them, while the first column is already sticky.
- Evidence: s35.frozen_header, s35.rows
- Cost: effort S; a11y: none; risk: the sticky th needs the --surface background like the first column
- Grade: V · tier flow · refute: stands
- Verify: Scroll the Projects table to row 25; the header row stays at the top of the box.

### 22. Validate on leave, clear on fix · adopt
- What: `form.validation-timing`, form `blur-then-live` [none]
- Where: [public/settings.html:21](public/settings.html#L21) (u3 #account)
- Because: tally's settings.js comment says errors appear when a field is left, but only an input listener exists, so name and email errors show only after Save; a blur check makes the code match its own stated rule.
- Evidence: s44.validates_on, p.input
- Cost: effort S; a11y: 3.3.1 errors already tied by aria-describedby; risk: do not flag a field the person tabbed through without typing
- Grade: R · tier flow · refute: stands
- Verify: On settings.html type 'x' in Email and Tab away: 'Enter an email address like name@example.com.' appears; finish typing a valid address and it clears on the keystroke.

### 23. One-field one-time code · adopt
- What: `form.otp`, form `single-field` [none]
- Where: [public/settings.html:25](public/settings.html#L25) (u3 #code)
- Because: tally's 'Code from your authenticator app' is a bare text input with no numeric keyboard, no one-time-code autofill and no pattern, so phones show a full keyboard for six digits.
- Evidence: s43.otp_ready, s43.autocomplete_missing, p.platforms
- Cost: effort S; a11y: 1.3.5 autocomplete purpose; risk: no auto-submit: the code is part of a larger Save
- Grade: V · tier flow · support: WebOTP limited (Chrome 93, Chrome Android 84, Edge 93, Safari 27 listed), checked 2026-12-20 on webstatus.dev; fallback: `autocomplete="one- · refute: stands
- Verify: On a phone, focus the code field: a numeric keypad shows; markup has inputmode=numeric autocomplete=one-time-code pattern=\d{6}.

### 24. Paste always works and is cleaned up · adopt
- What: `form.paste-friendly`, form `normalise-on-paste` [none]
- Where: [public/settings.html:25](public/settings.html#L25) (u3 #code)
- Because: tally's authenticator code field has maxlength=6, so a code pasted as '123 456' from an authenticator app is cut to '123 45'; stripping spaces on paste keeps the six digits.
- Evidence: s43.otp_ready, s43.autocomplete_missing
- Cost: effort S; a11y: none; risk: none
- Grade: V · tier flow · depends on form.otp · refute: stands
- Verify: Paste '123 456' into the code field on settings.html; it shows 123456.

### 25. Correct autocomplete, type and inputmode · adopt
- What: `form.autocomplete-tokens`, form `tokens` [none]
- Where: [public/settings.html:23](public/settings.html#L23) (u3 #email)
- Because: tally's settings email field has type=email but no autocomplete=email, so browsers do not offer the saved address.
- Evidence: s41.autocomplete_missing, p.platforms
- Cost: effort S; a11y: 1.3.5; risk: none
- Grade: V · tier flow · refute: stands
- Verify: settings.html #email carries autocomplete=email and spellcheck=false; the browser offers the saved address.

### 26. Single-key shortcuts can be turned off · adopt
- What: `kbd.single-key-off-switch`, form `settings-toggle` [none]
- Where: [public/settings.html:25](public/settings.html#L25) (product)
- Because: tally binds the bare keys n and / on every page, so speech-input users can fire them by accident, and there is no way to turn them off.
- Evidence: s0.shortcuts, p.input
- Cost: effort S; a11y: 2.1.4; risk: store per browser until the API has a preference field
- Grade: V · tier flow · refute: stands
- Verify: Turn 'Single-key shortcuts' off on settings.html, go to Tasks and press n: focus does not move.

### 27. Arrow-key cursor through lists · adopt
- What: `list.keyboard-navigation`, form `roving-cursor` [none]
- Where: [public/index.html:43](public/index.html#L43) (u1 #tasks)
- Because: tally already serves keyboard users with N and / shortcuts, but each task row costs two Tab stops (checkbox, Delete), so walking the list to tick tasks is slow; one roving row stop with arrows fits a list people work through daily.
- Evidence: s17.count_in_container, p.input, p.frequency
- Cost: effort M; a11y: 2.1.1 and 2.4.3; Space still toggles the checkbox; risk: must keep working after render() replaces the rows
- Grade: V · tier flow · refute: stands
- Verify: Tab into the task list, press Down twice and Space: the third task ticks; Tab leaves the list in one step.

### 28. Export your data · adopt
- What: `trust.export`, form `per-view-csv` [none]
- Where: [public/projects.html:27](public/projects.html#L27) (product)
- Because: tally's Projects page is the record of hours and cost per project, which people take into invoices and reports, and there is no way to get it out but copying the table.
- Evidence: p.traits, p.purpose
- Cost: effort S; a11y: a labelled button; risk: format numbers plainly in the CSV, not locale-formatted
- Grade: LAW · tier flow · refute: stands
- Verify: Click Download CSV on projects.html; the file has 30 rows with Project, Owner, Hours, Cost.

### 29. Prompt suggestions and follow-ups · adopt
- What: `ai.prompt-suggestions`, form `starters` [none]
- Where: [public/assistant.html:21](public/assistant.html#L21) (u4 #ask)
- Because: tally's assistant opens with one prefilled question; two or three more starters in tally's own terms (What is still open? Which project took most hours?) show what it can answer about the week.
- Evidence: p.audience, p.frequency
- Cost: effort S; a11y: starters are buttons that fill #q, not auto-send; risk: only offer questions the endpoint can answer
- Grade: V · tier flow · refute: stands
- Verify: assistant.html shows three question buttons under the field; clicking one fills #q without sending.

## Off catalogue

### 1. On narrow screens tally's side nav becomes a single row of links above the conte · adapt
- What: On narrow screens tally's side nav becomes a single row of links above the content instead of a fixed 200px column., adapted: A media query under about 640px sets .layout to one column and lays .side out as a horizontal row of its four links.
- Where: [public/assistant.html:13](public/assistant.html#L13) (u1 nav)
- Because: tally's .layout grid keeps a 200px nav column at every width, so in the mobile screenshots the task list and Projects table get under half the screen and titles wrap to two lines.
- Evidence: p.platforms, p.input
- Cost: effort S; a11y: 1.4.10 reflow at 320px; risk: none
- Grade: J · tier flow · refute: stands
- Verify: At 390px wide, index.html shows the four nav links in one row above the heading and task rows span the full width.

- Avoid when: Hiding the four links behind a menu button: four short labels fit in one row.

## Already there

- `motion.tokens` on s0 (s0.motion_tokens)
- `surface.color-scheme` on s0 (s0.color_scheme)
- `type.balance-pretty` on s12, s30, s31, s47, s55, s69, s95, s121 (s12.balanced, s30.balanced, s31.balanced, s47.balanced, s55.balanced, s69.balanced, s95.balanced, s121.balanced)
- `layout.anchor-offset` on s0, s11, s29, s46, s54, s68, s94, s120 (s0.anchor_offset, s11.anchor_offset, s29.anchor_offset, s46.anchor_offset, s54.anchor_offset, s68.anchor_offset, s94.anchor_offset, s120.anchor_offset)
- `layout.input-capability-queries` on s0 (s0.hover_gated)
- `type.line-height-by-size` on s12 (p.purpose)
- `type.stable-weight` on s9 (s9.selection_indicator)
- `surface.alpha-borders` on s34 (p.register)
- `overlay.find-in-page-collapsed` on s19 (s19.height_animated)
- `scroll.contain-inner` on s36 (s36.contained)
- `feedback.press-scale` on s1, s2, s3, s4, s39, s50, s58, s59, s60, s61, s84, s85, s86, s87, s110, s111, s112, s113 (s1.press_feedback, s2.press_feedback, s3.press_feedback, s4.press_feedback, s39.press_feedback, s50.press_feedback, s58.press_feedback, s59.press_feedback, s60.press_feedback, s61.press_feedback, s84.press_feedback, s85.press_feedback, s86.press_feedback, s87.press_feedback, s110.press_feedback, s111.press_feedback, s112.press_feedback, s113.press_feedback)
- `motion.height-auto` on s19, s76, s102, s128 (s19.height_animated, s76.height_animated, s102.height_animated, s128.height_animated)
- `overlay.origin-aware` on s20, s77, s103, s129 (s20.origin, s77.origin, s103.origin, s129.origin)
- `surface.scroll-edge-shade` on s11, s29, s46, s54, s68, s94, s120 (s11.edge_shade, s29.edge_shade, s46.edge_shade, s54.edge_shade, s68.edge_shade, s94.edge_shade, s120.edge_shade)
- `feedback.instant-pending` on s49 (s49.pending_state)
- `feedback.selection-glide` on s9 (s9.selection_indicator)
- `motion.interruptible` on s19 (s19.height_animated)
- `start.teaching-empty` on s17, s74, s100, s126 (s17.empty_state, s74.empty_state, s100.empty_state, s126.empty_state)
- `form.submit-stays-enabled` on s8, s44, s52, s65, s91, s117 (s8.disabled_until_valid, s44.disabled_until_valid, s52.disabled_until_valid, s65.disabled_until_valid, s91.disabled_until_valid, s117.disabled_until_valid)
- `nav.real-links` on s10, s28, s45, s53, s67, s93, s119 (s10.is_anchor, s28.is_anchor, s45.is_anchor, s53.is_anchor, s67.is_anchor, s93.is_anchor, s119.is_anchor)
- `overlay.message-routing` on s22, s23, s38, s48, s56, s79, s80, s105, s106, s131, s132 (s22.toast_errors, s23.toast_errors, s38.toast_errors, s48.toast_errors, s56.toast_errors, s79.toast_errors, s80.toast_errors, s105.toast_errors, s106.toast_errors, s131.toast_errors, s132.toast_errors)
- `form.focus-first-error` on s44 (s44.validates_on)
- `form.autosave-vs-explicit` on s44 (p.platforms)
- `form.name-fields` on s40 (s40.autocomplete_missing)
- `search.scope` on s5 (p.input)
- `status.recoverable-error` on s38 (s38.error_retry)
- `load.optimistic` on s25 (s25.optimistic)

## Considered and rejected

**evidence-thin**
- `type.hierarchy-roles` on s12: tally's screens already read in order in the screenshots: one bold h1, 15px body, bold strong for Open hours; a dense task tool gains nothing from a new scale.
- `type.tracking-by-size` on s12: tally sets type in system-ui, which on Apple uses SF with its own optical tracking; the h1 does not look loose in the screenshots.
- `type.text-box-trim` on s2: tally's button labels (Add task, Delete, Account) sit centred in the screenshots with system-ui; there is no low-sitting label to fix.
- `type.stable-weight` on s10: tally's side nav bolds the current page, but each link is a full-width block in a vertical list, so the weight change pushes nothing.
- `surface.dark-rim-light` on s20: tally's account menu and shortcuts dialog already draw a 12% white --line border plus a raised --surface fill in dark mode, so their edge does not vanish.
- `surface.hue-consistent-neutrals` on s0: tally's paper background #fbfaf7 is barely tinted; 12% black over it already reads as a warm grey in the screenshots.
- `surface.overscroll-canvas-match` on s0: tally's header, page and html all use --bg, so overscroll already shows the same colour.
- `scroll.contain-inner` on s18: tally's Activity feed is a short 180px region in a page; letting the wheel carry on to the page at its end is the expected behaviour.
- `gesture.keyboard-avoidance` on s6: tally's new-task field sits high on the Tasks page with Add task beside it and no fixed bottom bar; the browser's scroll-into-view covers it.
- `feedback.confirm-on-control` on s2: on tally's Tasks page the new row appearing in the list is the confirmation of Add task.
- `feedback.shake-on-error` on s43: tally's settings never validates or refuses the authenticator code, so there is no refusal to shake on.
- `list.partial-update` on s17: tally filters its task list client-side with no request, so the swap is instant and no pending style is needed; the URL part is judged under nav.url-as-state.
- `motion.stage-focus-dim` on s21: tally's shortcuts dialog is a short read-only list; the default backdrop is enough.
- `ai.smooth-stream` on s57: tally's /api/ask already sends one word every 120ms, an even cadence, so a client buffer adds nothing.
- `ai.stick-to-bottom` on s57: tally's assistant answer is one or two sentences in a single box; there is no scrolling log to follow.
- `overlay.speed-dial` on s2: tally has one create action, Add task, already a labelled button beside its field.
- `overlay.search-expand` on s5: tally's search is already an always-visible field in the header; collapsing it would hide it.
- `form.save-status` on s44: tally's settings #status already sits directly under Save changes and says 'Saved.' or the failure; confirm-on-control covers the rest.
- `form.save-status` on s8: tally's new task appears in the list and #status says 'Task added.'; there is nothing more to report.
- `form.forgiving-formats` on s42: tally's phone field is type=tel with no validation, so it already accepts any format.
- `form.smart-defaults` on s8: tally's new-task form has one title field; the server files it to Inbox, so there is no choice to default.
- `table.saved-views` on s35: tally's Projects table has no sort, filter or column state to save.
- `table.columns-persisted` on s35: tally's Projects table has four columns that all matter.
- `table.inline-edit` on s35: tally's Projects table is a read-only report; the API has no project write.
- `table.virtualise-findable` on s35: tally's Projects table has 30 rows.
- `table.paging-model` on s35: tally's 30 projects fit one scroll box; paging would split a short list.
- `table.mobile-labels` on s35: in tally's mobile screenshot the four short columns fit; the cramping comes from the 200px sidebar, which the layout proposal fixes.
- `start.sample-data` on s0: tally's tasks come from the user's own week; there is no sample data to mark or remove.
- `start.contextual-tips` on s0: tally's screens are a list, a table, a form and one question box; the teaching empty state already explains the task list.
- `search.autocomplete` on s5: tally's search covers one week's tasks, a handful of rows filtered in place; suggestions would repeat the list.
- `search.recents` on s5: tally's task search is a quick in-place filter on a short list; recent queries have nothing to save.
- `search.typo-tolerance` on s5: tally's search matches a few task titles the user typed themselves this week.
- `search.settings` on s0: tally's settings page has four fields.
- `status.activity-history` on s0: tally's Activity feed is fixed text in the HTML and the API records no events, so there is no history to show yet.
- `ai.citations` on s57: tally's /api/ask streams bare words with no source references, and the facts it cites are the user's own tasks one click away.
- `ai.uncertainty` on s57: tally's assistant answers from the user's own task hours, not open-world facts.
- `ai.disclosure` on s57: tally shows answers only on its page titled Assistant, under 'Ask about your week'; nothing generated is placed among human content.
- `kbd.command-palette` on s0: tally has about ten actions across four pages, all one click away in the nav or on the page.
- `kbd.layout-aware` on s0: tally already matches shortcuts on event.key, so the printed letter works on any layout.
- `nav.recents-pins` on s0: tally's nav has four fixed pages that already fit.
- `nav.remember-last-choice` on s0: tally's only view choice is the task filter, which the URL will carry; remembering it as well would fight shared links.
- `load.stale-while-revalidate` on s24: tally loads one small task list per visit with no client cache to show first.

**cost-exceeds-gain**
- `layout.logical-properties` on s0: tally ships English only with no RTL locale planned; a retrofit of app.css serves no user now.
- `nav.prerender-on-intent` on s0: tally's four pages are small static HTML files that load at once from the same origin; speculation rules add nothing a person would notice.
- `feedback.number-roll` on s13: tally's Open hours is a two-decimal figure where most digits change on each tick; rolling them adds motion on a frequent surface for no extra meaning.
- `list.swipe-actions` on s17: tally's task rows each carry a visible Delete button and the list is short; a swipe adds a second route on touch with gesture conflicts for little gain.
- `list.empty-transition` on s17: tally is a dense work tool; its teaching empty state can swap in at once without an entrance.
- `motion.softer-exits` on s19: tally's Activity panel opens and closes on the same 200ms height transition on an occasional surface; a shorter exit would not be noticed.
- `motion.top-layer-enter-exit` on s21: tally's shortcuts dialog is a three-line help list that will mostly be opened with the ? key; an entrance adds motion to a lookup people want at once.
- `surface.scrollability-hints` on s18: tally's Activity feed holds seven short lines in a 180px box that the user just opened to read.
- `table.density-toggle` on s35: tally's Projects table is 30 short rows seen occasionally; one density is enough.
- `undo.tiered-guard` on s3: tally has one destructive action, deleting a task, which is restorable; there is no higher tier to class.
- `undo.soft-delete` on s3: tally's tasks are a week's short items and Undo covers the slip; a Trash view would be a new screen for rare recoveries.
- `status.offline-queue` on s0: tally is a small online team tool whose writes already roll back with a message on failure; an outbox is a large build for it.

**better-removed**
- `surface.image-edge-outline` on s15: the team.svg illustration on tally's Tasks page is decorative and fills the space below the list; it should go rather than gain an outline.
- `load.reserve-space` on s15: the team.svg on tally's Tasks page adds nothing to ticking and adding tasks and pushes nothing useful; remove the img instead of sizing it.
- `load.blur-up` on s15: the team.svg on tally's Tasks page is decorative and should be removed, not given a placeholder.

**conflict**
- `feedback.instant-pending` on s25: tally's Done checkbox is already optimistic with rollback; a pending state would contradict the tick already shown.
- `gesture.hold-to-confirm` on s3: tally's task delete is reversible through the server's /restore route; undo.instead-of-confirm replaces the guard.
- `gesture.slide-to-confirm` on s3: tally's task delete is reversible; undo replaces any guard, and a slide fails pointer and keyboard users.
- `surface.press-elevation` on s2: tally's buttons already scale to 0.97 on press; elevation on top would double the press feedback.
- `load.optimistic` on s26: tally's Add task waits for the server id before inserting the row; the pending label row covers it.

**frequency**
- `feedback.selection-glide` on s10: tally's side nav is on every page and changes page on click; a glide across a page load is not possible and the surface is constant.
- `nav.cross-document-transitions` on s0: tally's four pages are switched many times a session from the constant side nav; plain navigation is right.

**no-surface**
- `feedback.icon-morph` on s1: tally's Account button is a text label opening a small popover, not a hamburger icon.
- `ai.reasoning-disclosure` on s57: tally's assistant streams only answer text; no reasoning is returned.
- `viz.comparison-context`: Named in survey v21, but no surface of the kind it needs was found or added.
- `form.draft-recovery-guard`: Named in survey v33, but no surface of the kind it needs was found or added.

**native-does-it**
- `overlay.back-closes` on s21: tally's shortcuts dialog is a native modal dialog, which Android back already closes.

**refuted**
- `feedback.confirm-on-control` on s39: Settings already confirms in place: the button reads 'Saving…' during the request and the role=status line directly under it says 'Saved.', so it is not a far-off toast and nothing goes unseen.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.banding-avoidance`, `layout.container-queries`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `ai.tool-call-card`, `ai.plan-approve`, `ai.progress-trace`, `ai.regenerate-branch`, `ai.edit-resend`, `ai.memory-controls`, `start.permission-priming`, `table.differences-only`, `load.long-job-survives`, `load.degraded-partial`, `nav.peek-split-view`, `overlay.side-panel-over-modal`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

**deferred**
- `load.interaction-budget` after undo.instead-of-confirm, feedback.instant-pending: tally's slow paths are the confirm() before delete and the silent Add task wait; those rows fix them, and no field data exists to measure INP beyond that.
- `feedback.anti-flicker-guard` after load.skeleton-layout-true: tally's task list shows a plain 'Loading…' line; the guard only matters once a skeleton replaces it.
- `nav.back-restores` after nav.url-as-state: tally's pages are plain HTML with no unload handlers; once the filter is in the URL, Back already restores the view.
- `load.wait-ladder` after load.skeleton-layout-true: tally's task list wait is picked on the skeleton row; the other loads are the same small JSON fetch.

## Ruled out by profile

- `start.checklist`: needs trait:setup
- `start.defaults-postpone`: needs trait:setup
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

- `type.hierarchy-roles`: tally's screens already read in order in the screenshots: one bold h1, 15px body, bold strong for Open hours; a dense task tool gains nothing from a new scale.
- `type.tracking-by-size`: tally sets type in system-ui, which on Apple uses SF with its own optical tracking; the h1 does not look loose in the screenshots.
- `type.text-box-trim`: tally's button labels (Add task, Delete, Account) sit centred in the screenshots with system-ui; there is no low-sitting label to fix.
- `type.stable-weight`: tally's side nav bolds the current page, but each link is a full-width block in a vertical list, so the weight change pushes nothing.
- `surface.dark-rim-light`: tally's account menu and shortcuts dialog already draw a 12% white --line border plus a raised --surface fill in dark mode, so their edge does not vanish.
- `surface.hue-consistent-neutrals`: tally's paper background #fbfaf7 is barely tinted; 12% black over it already reads as a warm grey in the screenshots.
- `surface.overscroll-canvas-match`: tally's header, page and html all use --bg, so overscroll already shows the same colour.
- `scroll.contain-inner`: tally's Activity feed is a short 180px region in a page; letting the wheel carry on to the page at its end is the expected behaviour.
- `gesture.keyboard-avoidance`: tally's new-task field sits high on the Tasks page with Add task beside it and no fixed bottom bar; the browser's scroll-into-view covers it.
- `feedback.confirm-on-control`: on tally's Tasks page the new row appearing in the list is the confirmation of Add task.
- `feedback.shake-on-error`: tally's settings never validates or refuses the authenticator code, so there is no refusal to shake on.
- `list.partial-update`: tally filters its task list client-side with no request, so the swap is instant and no pending style is needed; the URL part is judged under nav.url-as-state.
- `motion.stage-focus-dim`: tally's shortcuts dialog is a short read-only list; the default backdrop is enough.
- `ai.smooth-stream`: tally's /api/ask already sends one word every 120ms, an even cadence, so a client buffer adds nothing.
- `ai.stick-to-bottom`: tally's assistant answer is one or two sentences in a single box; there is no scrolling log to follow.
- `overlay.speed-dial`: tally has one create action, Add task, already a labelled button beside its field.
- `overlay.search-expand`: tally's search is already an always-visible field in the header; collapsing it would hide it.
- `form.save-status`: tally's settings #status already sits directly under Save changes and says 'Saved.' or the failure; confirm-on-control covers the rest.
- `form.save-status`: tally's new task appears in the list and #status says 'Task added.'; there is nothing more to report.
- `form.forgiving-formats`: tally's phone field is type=tel with no validation, so it already accepts any format.
- `form.smart-defaults`: tally's new-task form has one title field; the server files it to Inbox, so there is no choice to default.
- `table.saved-views`: tally's Projects table has no sort, filter or column state to save.
- `table.columns-persisted`: tally's Projects table has four columns that all matter.
- `table.inline-edit`: tally's Projects table is a read-only report; the API has no project write.
- `table.virtualise-findable`: tally's Projects table has 30 rows.
- `table.paging-model`: tally's 30 projects fit one scroll box; paging would split a short list.
- `table.mobile-labels`: in tally's mobile screenshot the four short columns fit; the cramping comes from the 200px sidebar, which the layout proposal fixes.
- `start.sample-data`: tally's tasks come from the user's own week; there is no sample data to mark or remove.
- `start.contextual-tips`: tally's screens are a list, a table, a form and one question box; the teaching empty state already explains the task list.
- `search.autocomplete`: tally's search covers one week's tasks, a handful of rows filtered in place; suggestions would repeat the list.
- `search.recents`: tally's task search is a quick in-place filter on a short list; recent queries have nothing to save.
- `search.typo-tolerance`: tally's search matches a few task titles the user typed themselves this week.
- `search.settings`: tally's settings page has four fields.
- `status.activity-history`: tally's Activity feed is fixed text in the HTML and the API records no events, so there is no history to show yet.
- `ai.citations`: tally's /api/ask streams bare words with no source references, and the facts it cites are the user's own tasks one click away.
- `ai.uncertainty`: tally's assistant answers from the user's own task hours, not open-world facts.
- `ai.disclosure`: tally shows answers only on its page titled Assistant, under 'Ask about your week'; nothing generated is placed among human content.
- `kbd.command-palette`: tally has about ten actions across four pages, all one click away in the nav or on the page.
- `kbd.layout-aware`: tally already matches shortcuts on event.key, so the printed letter works on any layout.
- `nav.recents-pins`: tally's nav has four fixed pages that already fit.

## Coverage

- Screens: u1 http://127.0.0.1:5103/index.html (driven), u2 http://127.0.0.1:5103/projects.html (driven), u3 http://127.0.0.1:5103/settings.html (driven), u4 http://127.0.0.1:5103/assistant.html (driven), u5 http://127.0.0.1:5103/index.html?filter=all (driven), u6 http://127.0.0.1:5103/index.html?filter=open (driven), u7 http://127.0.0.1:5103/index.html?filter=done (driven)
- Packets answered: 13; skipped: signature: no candidates
- Changed by the reviewer: s17 frequency occasional → frequent (the task list is the home screen of tally and is read and edited every visit); s7 frequency occasional → frequent (ticking tasks done is the core verb on tally's task list); s8 frequency occasional → frequent (adding a task is tally's other core verb, reached by the N shortcut); s8 trigger pointer → both (app.js binds N to focus #new-title); s6 frequency occasional → frequent (the new-task field is focused on every add); s6 trigger pointer → both (app.js binds N to focus it); s5 trigger pointer → both (app.js binds / to focus search); s9 frequency occasional → frequent (All/Open/Done filter is switched on most visits to the task list); s9 trigger pointer → both (tabs are links reachable by Tab key and role=tab); s11 frequency occasional → constant (sticky header is on screen on every tally page); s10 frequency occasional → constant (side nav is on every tally page); s13 frequency occasional → frequent (Open hours updates on every tick and add); s3 frequency occasional → occasional (tasks are deleted less often than ticked); profile register balanced → utilitarian (set in the profile step)
- Assumptions: Nobody to ask; register set utilitarian because tally is a dense work tool of lists, tables and forms, no brand moments Dropped the subscription trait: it was read from 'every project you follow' in the heading, which is about following projects, not a paid plan Settings form has four fields, so it is not a long form; no draft-recovery surface added Projects totals are plain sums with no comparison data in the API, so no KPI surface added Activity feed is static sample text, not a record history the product keeps
- Scouting: skipped (--offline). Refute pass: {"stands":30,"falls":1,"unsure":0}.
- Requests held and aborted while probing: 9

## Offer

- Build first: list.no-dead-zones (s17). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
