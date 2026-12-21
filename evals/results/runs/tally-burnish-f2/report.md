# burnish report: Tasks · tally

Reviewed 2026-12-21 · 7 screen(s) · 136 surfaces · burnish 1

## Where it stands

*1 surface(s) were stated by the reviewer, not detected.*

tally is a small team task and hours tool with good bones (optimistic ticks, an existing collapse animation, a tokenised palette) and several half-built features. The biggest upgrades finish what the code already started: Undo instead of a confirm dialog on delete (offerUndo and /restore exist but are unused), the task filter written to the URL so Copy link and Back work, the ? shortcut and Account menu items that do nothing, an unwired search field, a load error with no retry, and an assistant Stop that is a stub. Beyond that: a phone layout that keeps the 200px nav, tabular and locale-formatted numbers, a sticky Projects header, settings form fixes, and reduced-motion support. One signature item: a brief burst when the week's last open task is ticked.

Already there: 10 foundation, 9 feel, 9 flow, 0 signature.

First three moves: **overlay.invoker-commands** (s21); **list.no-dead-zones** (s17); **overlay.anchor-positioning** (s20).

## House rules

- **motion.** Motion in tally carries state only (the filter pill, a row leaving, a disclosure opening) and every motion ships with an instant reduced-motion form; no page or nav motion, since the side nav is constant. *(from p10, p14, r47, r59, r54)*
- **feedback and messages.** Success and failure in tally show on the control or in the page's own role=status line, never in a toast; an error says what failed, whether anything changed and offers Try again, as the Projects page already does. *(from p13, p26, p12, r45)* Check this rule: p13 fell in the refute pass.
- **forms.** tally's forms validate a field when it is left and clear the message on the fixing keystroke; personal fields carry autocomplete tokens and the code field takes pasted codes with spaces. *(from p17, p18, p19, p20)*
- **lists and data.** Numbers in tally use tabular figures and Intl formatting; deletes are undone, not confirmed; an empty list says why it is empty for the current filter or search. *(from p1, p2, p7, p25, p32, p24, r50)*
- **navigation and state.** Any view state in tally a person might share or return to (the task filter) lives in the URL; Copy link must copy what is on screen. *(from p30, r40)*
- **loading.** tally shows a skeleton matched to the task rows only for whole-list loads over about a second; no spinners or shimmer on short waits. *(from p16, r44, r52)*
- **keyboard.** Every shortcut tally advertises is bound, listed in the ? dialog, and single-key shortcuts can be switched off in Settings. *(from p28, p29, p6)*
- **emphasis.** tally spends its one signature moment on clearing the week's last open task; nothing else celebrates, and decoration that serves no task (the team picture) is removed. *(from p33, p22, r34, r38)*

## Roadmap

### 1. Declarative open and close with commandfor · adopt
- What: `overlay.invoker-commands`, form `declarative` [none]
- Where: [public/index.html:56](public/index.html#L56) (u1 #keys)
- Because: tally's Keyboard shortcuts dialog has no opener: the Account menu item and the advertised ? key do nothing, and a commandfor button opens it with no script
- Evidence: p.platforms, p.purpose
- Cost: effort S; a11y: built-in command exposes expanded state; risk: fallback click handler for engines without commandfor
- Grade: V · tier foundation · support: invoker-commands Baseline newly available 2025-12-12 (Chrome 2025-04-01, Firefox 2025-10-14, Safari 2025-12-12), checked 2026-12-20 on webst · refute: stands
- Verify: Account > Keyboard shortcuts opens the #keys dialog; Close dismisses it and focus returns to the menu button

### 2. No dead zones between rows and menu items · adopt
- What: `list.no-dead-zones`, form `label-hit` [none]
- Where: [public/index.html:43](public/index.html#L43) (u1 #tasks)
- Because: in tally's task list only the small checkbox ticks a task; clicking the task title beside it does nothing, though ticking is the core verb
- Evidence: s17.count_in_container, p.input
- Cost: effort S; a11y: 2.5.8 bigger target; Delete stays outside the label; risk: label must not wrap the Delete button
- Grade: C · tier foundation · refute: stands
- Verify: Click a task title on index.html; the task toggles done and Open hours updates; clicking Delete does not toggle

### 3. CSS anchor positioning with flip fallbacks · adopt
- What: `overlay.anchor-positioning`, form `css-anchor` [none]
- Where: [public/index.html:16](public/index.html#L16) (u1 #acct-menu)
- Because: tally's Account popover sets position:absolute and margin:0 with no inset, so in the top layer it lands at the viewport corner, not under the Account button its transform-origin assumes
- Evidence: s20.origin, p.platforms
- Cost: effort S; a11y: popover stays inside a 320px viewport; risk: older engines take the @supports fallback placement
- Grade: V · tier foundation · support: anchor-positioning Baseline newly available since 2026-12-08 (Safari 2026-09-14, Chrome 2026-11-03, Firefox 2026-12-08 for the full feature  · refute: stands
- Verify: Click Account at 1440 and 390 widths; the menu opens below the button, right edges aligned, and stays on screen

### 4. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `live-figures` [none]
- Where: [public/index.html:36](public/index.html#L36) (u1 #hours)
- Because: tally's Open hours total and the per-task hours change on every tick and add, and .num in app.css only aligns them
- Evidence: s13.live, s13.tabular
- Cost: effort S; a11y: none; risk: system-ui has tnum; none
- Grade: C · tier foundation · refute: stands
- Verify: Tick a task on index.html and check the Open hours figure keeps its width; computed font-variant-numeric on .num is tabular-nums

### 5. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `table-figures` [none]
- Where: u2 table
- Because: tally's Projects table stacks 30 rows of Hours and Cost that should line up on the decimal point
- Evidence: s35.rows, s35.tabular
- Cost: effort S; a11y: none; risk: none
- Grade: C · tier foundation · refute: stands
- Verify: On projects.html the Hours and Cost columns line up digit for digit down all 30 rows

### 6. Dates, numbers and money formatted for the reader's locale · adopt
- What: `i18n.locale-format`, form `intl-formatters` [none]
- Where: [public/projects.html:28](public/projects.html#L28) (u2 #sum-cost)
- Because: tally's Projects page prints cost as 169315.95 with no grouping or currency, and hours with toFixed in several places
- Evidence: s33.tabular, p.audience
- Cost: effort S; a11y: lang=en already declared; risk: currency code is an assumption; pick the team's
- Grade: V · tier foundation · refute: stands
- Verify: projects.html totals read like 169,315.95 with a currency symbol; per-row costs match; hours keep one decimal

### 7. Reduced motion that keeps the feedback · adopt
- What: `motion.reduced-motion-complete`, form `instant` [none]
- Where: [public/app.css:1](public/app.css#L1) (product)
- Because: tally animates the filter pill, the Account menu scale, the row collapse on delete, the Activity disclosure height and the scroll-linked header shadow, and app.css has no prefers-reduced-motion rule
- Evidence: s0.reduced_motion, s0.motion_count
- Cost: effort S; a11y: 2.3.3; risk: selected pill and pressed states must still change, only travel removed
- Grade: V · tier foundation · refute: stands
- Verify: With reduced motion emulated, switch filters, open Account and delete a task: each state changes at once with no travel or scale; the pill still marks the selected tab

### 8. Browser chrome matches the page · adapt
- What: `surface.theme-color-chrome`, form `per-scheme` [none], adapted: copy index.html's two media-scoped tags to the three pages that have one static light tag
- Where: [public/projects.html:6](public/projects.html#L6) (product)
- Because: tally's index.html already pairs #fbfaf7 and #151412 theme-color tags, but projects, settings and assistant carry only the light one, so their browser bar stays light over the dark page
- Evidence: s0.theme_color, s0.dark_theme
- Cost: effort S; a11y: none; risk: ignored by Firefox
- Grade: C · tier foundation · support: meta theme-color limited (Chrome Android 92, Safari 15; no Firefox), checked 2026-12-20 on webstatus.dev; fallback: the browser's default ch · refute: stands
- Verify: In dark mode on Android Chrome, projects.html, settings.html and assistant.html show a dark browser bar matching index.html

### 9. Rim light on dark floating panes · adopt
- What: `surface.dark-rim-light`, form `rim` [none]
- Where: [public/index.html:16](public/index.html#L16) (u1 #acct-menu)
- Because: in dark mode tally's Account menu is #1d1c19 over a #151412 page and its black shadow vanishes, so the menu edge rests on a 12% line alone
- Evidence: s0.dark_theme, s0.color_scheme
- Cost: effort S; a11y: not the only boundary; the --line border stays; risk: forced colours drops it, border remains
- Grade: S · tier foundation · refute: stands
- Verify: In dark mode open Account on index.html; the menu top edge shows a faint highlight, light mode unchanged

### 10. Rim light on dark floating panes · adopt
- What: `surface.dark-rim-light`, form `rim` [none]
- Where: [public/index.html:56](public/index.html#L56) (u1 #keys)
- Because: tally's Keyboard shortcuts dialog uses the same --surface over the dark page and needs the same edge
- Evidence: s0.dark_theme
- Cost: effort S; a11y: border stays; risk: none
- Grade: S · tier foundation · depends on overlay.invoker-commands · refute: stands
- Verify: In dark mode open the shortcuts dialog; top edge highlight visible

### 11. Undo instead of confirm · adopt
- What: `undo.instead-of-confirm`, form `undo-message` [none]
- Where: u1 li:nth-of-type(1) > button
- Because: tally asks window.confirm on every task delete although the server keeps deleted tasks and exposes POST /api/tasks/:id/restore, and tasks.js already has an unused offerUndo() that writes Deleted ... Undo into #status
- Evidence: s3.confirm, s3.count_in_container, p.frequency
- Cost: effort S; a11y: Undo in the existing role=status region, stays until the next action; risk: restore_path was measured false because offerUndo is never called; the endpoint exists in server.mjs
- Grade: V · tier flow · refute: stands
- Verify: Delete a task: no browser dialog; #status shows Deleted "title". Undo; Undo restores the task and a reload still shows it

### 12. Removed rows collapse, Undo restores in place · adopt
- What: `list.remove-collapse-undo`, form `collapse-undo` [micro]
- Where: [public/index.html:43](public/index.html#L43) (u1 #tasks)
- Because: tally already collapses a deleted task row (.leaving, --dur-2) but asks window.confirm first and never shows the Undo bar that offerUndo() and POST /restore already support
- Evidence: s17.count_in_container, p.frequency
- Cost: effort S; a11y: Undo announced in the status region; focus returns to the restored row's checkbox; risk: restore must reinsert at the original index
- Grade: S · tier feel · depends on undo.instead-of-confirm · refute: stands
- Verify: Delete a task on index.html: no confirm dialog, the row collapses, Deleted ... Undo appears; Undo puts the row back in its old position with focus on its checkbox

### 13. Pending state on click · adopt
- What: `feedback.instant-pending`, form `busy-in-place` [none]
- Where: [public/index.html:37](public/index.html#L37) (u1 #new-task)
- Because: tally's Add task submit awaits POST /api/tasks with the button unchanged; the finally block clears an aria-busy that was never set, so a second Enter adds the task twice
- Evidence: s26.pending_state, s26.optimistic
- Cost: effort S; a11y: aria-busy on the button, status already announces Task added; risk: none
- Grade: C · tier feel · refute: stands
- Verify: Throttle the network, press Enter twice in New task: one POST is sent and Add task shows busy until it returns

### 14. Skeletons that match the content, handed off in place · adopt
- What: `load.skeleton-layout-true`, form `static-matched` [none]
- Where: [public/tasks.js:46](public/tasks.js#L46) (u1 body)
- Because: tally's task list shows a lone Loading… line for about 1.5 s, then four 52px rows push the page down; app.css already has an unused .skeleton row style to match them
- Evidence: s24.skeleton, s24.load_ms
- Cost: effort S; a11y: aria-busy on #tasks while loading; render() already removes it; risk: use the static form, not the existing infinite shimmer
- Grade: V · tier feel · refute: stands
- Verify: Throttle /api/tasks: #tasks shows four grey rows of the same height as real rows, swapped in place with no layout shift

### 15. Backdrop click closes read-only modals · adopt
- What: `overlay.dialog-light-dismiss`, form `closedby-any` [none]
- Where: [public/index.html:56](public/index.html#L56) (u1 #keys)
- Because: tally's Keyboard shortcuts dialog is a read-only help card with one Close button; a click outside it should mean done
- Evidence: p.input, p.traits
- Cost: effort S; a11y: Close button and Escape stay; risk: engines without closedby keep the Close button
- Grade: V · tier feel · depends on overlay.invoker-commands · support: dialog-closedby Baseline newly available 2026-12-14 (Chrome 2025-03-04, Firefox 2025-07-22, Safari 2026-12-14), checked 2026-12-20 on websta · refute: stands
- Verify: Open the shortcuts dialog and click the backdrop: it closes and focus returns to the opener

### 16. The URL holds the view state · adopt
- What: `nav.url-as-state`, form `push-per-change` [none]
- Where: [public/index.html:30](public/index.html#L30) (u1 main > div:nth-of-type(1))
- Because: tally's All/Open/Done tabs call preventDefault and never update the URL, yet the page reads ?filter= on load, listens for popstate and offers Copy link to this view, which therefore always copies the unfiltered view
- Evidence: s9.state_in_url, p.frequency
- Cost: effort S; a11y: aria-selected already synced by placePill; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Click Open: the URL becomes ?filter=open; Copy link and paste in a new tab opens Open; Back returns to All with the pill moved

### 17. Shortcut hints where the action lives · adopt
- What: `kbd.shortcut-hints`, form `help-sheet` [none]
- Where: [public/app.js:5](public/app.js#L5) (product)
- Because: tally's Account menu and shortcuts dialog both advertise ? for the shortcut list, but app.js binds only N and /, so the only shortcut help in the product cannot be opened
- Evidence: s0.shortcuts, s0.shortcut_help, p.input
- Cost: effort S; a11y: aria-keyshortcuts on the menu item; ? ignored inside text fields (already guarded); risk: ? needs Shift; match on e.key
- Grade: V · tier flow · depends on overlay.invoker-commands · refute: stands
- Verify: On index.html press ? outside a field: the Keyboard shortcuts dialog opens; inside New task, ? types a question mark

### 18. Zero-result recovery · adapt
- What: `search.zero-results`, form `relax-filters` [none], adapted: first wire #search to filter the task list by title in place (it is unwired today), then on no match say 'No tasks match "q"' in the list region with Clear search, and name the Open/Done filter when it is the one hiding matches
- Where: [public/app.js:5](public/app.js#L5) (u1 #search)
- Because: tally's Search tasks field, reached by the / shortcut, filters nothing: typing in it changes no row, so a person looking for a task gets no answer at all
- Evidence: s17.empty_state, p.purpose, s0.shortcuts
- Cost: effort S; a11y: result count announced through the status region; risk: the empty template must not show 'Add your first task' for a search miss
- Grade: R · tier flow · refute: stands
- Verify: Type 'venue' in Search tasks: only Call the venue shows; type 'zzz': the list says No tasks match "zzz" with Clear search; on the Done tab, searching 'venue' says the Done filter hides 1 match

### 19. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: [public/index.html:42](public/index.html#L42) (u1 #error)
- Because: when tally's task list fails to load it shows only 'Something went wrong.' with no retry, although tasks.js already listens for a data-act=retry click that no button carries; the Projects page already does this right
- Evidence: s22.error_generic, s22.error_retry
- Cost: effort S; a11y: role=alert on #error already announces it; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Block /api/tasks: the Tasks page says it couldn't load tasks, that nothing was changed, and shows Try again; unblock and Try again loads the list

### 20. Stream with a Stop that keeps the partial answer · adopt
- What: `ai.streaming-stop`, form `send-becomes-stop` [none]
- Where: [public/assistant.html:21](public/assistant.html#L21) (u4 #ask)
- Because: tally's assistant page already writes 'Stopped. The answer so far is kept.' but its stop control is a stub object with no button, so an answer cannot be stopped once asked
- Evidence: s57.stream_stop, p.audience
- Cost: effort S; a11y: Stop is a real button in the same place as Ask; status announces Stopped; risk: close the EventSource on stop so the server interval clears
- Grade: V · tier flow · refute: stands
- Verify: Ask on assistant.html and press Stop mid-answer: words stop arriving, the partial answer stays, status reads Stopped. The answer so far is kept.

### 21. Validate on leave, clear on fix · adopt
- What: `form.validation-timing`, form `blur-then-live` [none]
- Where: [public/settings.html:21](public/settings.html#L21) (u3 #account)
- Because: tally's settings.js says errors appear when a field is left, but only an input listener exists, so name and email errors show only after Save changes
- Evidence: s44.validates_on, p.frequency
- Cost: effort S; a11y: messages already tied by aria-describedby; aria-invalid set by check(); risk: skip blur on untouched empty fields
- Grade: R · tier flow · refute: stands
- Verify: On settings.html type 'ana@' in Email and Tab out: the email message appears; fix it and the message clears on the keystroke that makes it valid

### 22. Teaching empty state · adapt
- What: `start.teaching-empty`, form `first-use` [none], adapted: keep the first-use text and Add your first task only when no tasks exist at all; on the Open tab with every task ticked say 'No open tasks. Everything this week is done.' and on Done with none ticked say 'No finished tasks yet', each with a link to All instead of the create button
- Where: [public/index.html:43](public/index.html#L43) (u1 #tasks)
- Because: tally renders one empty template for every filter, so ticking the last open task on the Open tab tells the person 'Nothing here yet. Tasks you add appear in this list' and offers Add your first task to someone with four tasks
- Evidence: s17.empty_state, s17.count_in_container, p.frequency
- Cost: effort S; a11y: focus stays on the tab; the message is plain text in the list region; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Open the Open tab and tick every task: the list says no open tasks are left with a link to All; with zero tasks on All it still shows Add your first task

### 23. Frozen header row and identifier column · adopt
- What: `table.frozen-header-id`, form `sticky-header` [none]
- Where: u2 table
- Because: tally's Projects table scrolls 30 rows inside a 420px box and its Project/Owner/Hours/Cost header scrolls away after six rows; the first column is already sticky
- Evidence: s35.frozen_header, s35.rows, p.platforms
- Cost: effort S; a11y: none; risk: header cell needs the --surface background and a higher z-index than the sticky first column
- Grade: V · tier flow · refute: stands
- Verify: Scroll the Projects table to row 25: the header row stays visible above it, and the top-left cell stays over both

### 24. One-field one-time code · adopt
- What: `form.otp`, form `single-field` [none]
- Where: [public/settings.html:25](public/settings.html#L25) (u3 #code)
- Because: tally's 'Code from your authenticator app' field is plain text with no inputmode or autocomplete, so phones show a letter keyboard and password managers cannot fill it
- Evidence: s43.otp_ready, s43.autocomplete_missing, p.platforms
- Cost: effort S; a11y: 1.3.5, 3.3.8; risk: no auto-submit; it is part of the account form
- Grade: V · tier flow · support: WebOTP limited (Chrome 93, Chrome Android 84, Edge 93, Safari 27 listed), checked 2026-12-20 on webstatus.dev; fallback: `autocomplete="one- · refute: stands
- Verify: On a phone the code field opens a numeric keypad; autocomplete=one-time-code, inputmode=numeric and pattern \d{6} are on the element

### 25. Paste always works and is cleaned up · adopt
- What: `form.paste-friendly`, form `normalise-on-paste` [none]
- Where: [public/settings.html:25](public/settings.html#L25) (u3 #code)
- Because: tally's authenticator code field has maxlength=6, so pasting a code shown as '123 456' keeps '123 45' and the save fails
- Evidence: s43.otp_ready, p.audience
- Cost: effort S; a11y: 3.3.8 paste works; risk: strip only spaces and dashes
- Grade: V · tier flow · depends on form.otp · refute: stands
- Verify: Paste '123 456' into the code field on settings.html: it reads 123456

### 26. Correct autocomplete, type and inputmode · adopt
- What: `form.autocomplete-tokens`, form `tokens` [none]
- Where: [public/settings.html:23](public/settings.html#L23) (u3 #email)
- Because: tally's Settings email field has type=email but no autocomplete=email, the one personal field there the browser cannot fill
- Evidence: s41.autocomplete_missing, p.platforms
- Cost: effort S; a11y: 1.3.5; risk: none
- Grade: V · tier flow · refute: stands
- Verify: settings.html #email carries autocomplete=email and the browser offers the saved address

### 27. Single-key shortcuts can be turned off · adopt
- What: `kbd.single-key-off-switch`, form `settings-toggle` [none]
- Where: [public/app.js:6](public/app.js#L6) (product)
- Because: tally binds bare N and / on every page with no off switch, so a speech-input user saying a word starting with n jumps focus to New task
- Evidence: s0.shortcuts, p.input
- Cost: effort S; a11y: 2.1.4 (Level A); risk: store per device in localStorage until accounts carry preferences
- Grade: V · tier flow · refute: stands
- Verify: Turn Character key shortcuts off in Settings, return to Tasks and press N: focus does not move; turn it on and N focuses New task

### 28. Export your data · adopt
- What: `trust.export`, form `per-view-csv` [none]
- Where: [public/projects.html:27](public/projects.html#L27) (product)
- Because: tally holds the team's logged hours and costs per project, and the only way to get them out today is retyping the Projects table
- Evidence: p.traits, p.audience
- Cost: effort S; a11y: a real link or button labelled Download CSV; risk: CSV values unformatted so spreadsheets read numbers
- Grade: LAW · tier flow · refute: stands
- Verify: On projects.html, Download CSV saves a file with 30 rows of Project, Owner, Hours, Cost that opens in a spreadsheet with numeric columns

### 29. Particle burst on completion · adopt
- What: `fl.particle-burst`, form `milestone-burst` [micro]
- Where: u1 li:nth-of-type(1) > input
- Because: ticking tasks done is tally's core verb, and clearing the last open task of the week happens about once a week; only that tick gets a short burst, every other tick stays the plain check and strike-through
- Evidence: p.core_verbs, p.register, p.frequency
- Cost: effort S; a11y: decorative, aria-hidden; skipped under reduced motion; the status line says All tasks done; risk: must not fire on reload or when the Open filter is already empty
- Grade: S · tier signature · depends on motion.reduced-motion-complete · refute: unsure
- Verify: With one open task left, tick it: a burst of a few accent dots fades within about 360 ms from the checkbox; ticking any other task shows no burst; with reduced motion on, no burst

## Off catalogue

### 1. Below about 40rem the side nav moves above main as a horizontal row of links and · adapt
- What: Below about 40rem the side nav moves above main as a horizontal row of links and the grid becomes one column, adapted: viewport query rather than container query, since this is page layout
- Where: [public/assistant.html:13](public/assistant.html#L13) (u1 nav)
- Because: on a 390px phone tally keeps its 200px side nav beside main, so task titles wrap to two lines and the Projects table is squeezed to a few characters per cell (u1-mobile, u2-mobile)
- Evidence: s10.count_in_container, p.platforms
- Cost: effort S; a11y: fixes 1.4.10 reflow at 320px; risk: none
- Grade: J · tier foundation · refute: stands
- Verify: At 390px width the nav sits above the heading and task rows run full width; at 320px nothing scrolls sideways except the table

- Avoid when: Hiding the nav behind a hamburger on a four-link app; changing nav order

### 2. Remove the decorative team picture from the bottom of the Tasks page · adapt
- What: Remove the decorative team picture from the bottom of the Tasks page, adapted: subtraction, not a pattern
- Where: [public/index.html:52](public/index.html#L52) (u1 img)
- Because: tally's team.svg is a 1180px-wide block of three circles under the task list that takes more height than the list itself and serves no task
- Evidence: s15.reserved_space, p.purpose
- Cost: effort S; a11y: removes an image whose alt describes a photo it is not; risk: none
- Grade: J · tier flow · refute: stands
- Verify: index.html ends with the Activity disclosure; no img in main

- Avoid when: Keeping decoration on a working screen people visit many times a day

### 3. Every item in the Account menu does what it says · adapt
- What: Every item in the Account menu does what it says, adapted: wire existing items rather than add new ones
- Where: [public/index.html:16](public/index.html#L16) (u1 #acct-menu)
- Because: tally's Account menu offers Profile and Keyboard shortcuts but neither button has a handler, so both clicks do nothing
- Evidence: s20.origin, p.audience
- Cost: effort S; a11y: menuitem links keep role; risk: none
- Grade: J · tier flow · depends on overlay.invoker-commands · refute: stands
- Verify: Account > Profile opens settings.html; Account > Keyboard shortcuts opens the dialog

- Avoid when: Menu items that do nothing

## Already there

- `motion.tokens` on s0 (s0.motion_tokens)
- `surface.color-scheme` on s0 (s0.color_scheme)
- `type.balance-pretty` on s12, s30, s31, s47, s55, s69, s95, s121 (s12.balanced, s30.balanced, s31.balanced, s47.balanced, s55.balanced, s69.balanced, s95.balanced, s121.balanced)
- `layout.anchor-offset` on s0, s11, s29, s46, s54, s68, s94, s120 (s0.anchor_offset, s11.anchor_offset, s29.anchor_offset, s46.anchor_offset, s54.anchor_offset, s68.anchor_offset, s94.anchor_offset, s120.anchor_offset)
- `layout.input-capability-queries` on s0 (s0.hover_gated)
- `type.line-height-by-size` on s12 (s12.balanced)
- `type.stable-weight` on s9 (s9.selection_indicator)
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
- `form.submit-stays-enabled` on s8, s44, s52, s65, s91, s117 (s8.disabled_until_valid, s44.disabled_until_valid, s52.disabled_until_valid, s65.disabled_until_valid, s91.disabled_until_valid, s117.disabled_until_valid)
- `nav.real-links` on s10, s28, s45, s53, s67, s93, s119 (s10.is_anchor, s28.is_anchor, s45.is_anchor, s53.is_anchor, s67.is_anchor, s93.is_anchor, s119.is_anchor)
- `overlay.message-routing` on s22, s23, s38, s48, s56, s79, s80, s105, s106, s131, s132 (s22.toast_errors, s23.toast_errors, s38.toast_errors, s48.toast_errors, s56.toast_errors, s79.toast_errors, s80.toast_errors, s105.toast_errors, s106.toast_errors, s131.toast_errors, s132.toast_errors)
- `form.focus-first-error` on s44 (s44.validates_on)
- `form.autosave-vs-explicit` on s44 (s49.pending_state)
- `form.name-fields` on s40 (s40.autocomplete_missing)
- `status.recoverable-error` on s38 (s38.error_retry)
- `kbd.layout-aware` on s0 (s0.shortcuts)
- `load.optimistic` on s25 (s25.optimistic)

## Considered and rejected

**evidence-thin**
- `type.hierarchy-roles` on s12: tally's screens are dense tools with one bold h1 and 15px body; the screenshots show a clear first stop, no competing roles
- `type.tracking-by-size` on s12: tally sets everything in system-ui, which has its own display cut, and has no uppercase labels to open up
- `type.text-box-trim` on s2: tally's button labels sit centred in the screenshots; system-ui metrics give no visible offset to trim
- `type.stable-weight` on s10: tally's side nav is a vertical list of fixed-width rows; the 600 weight on the current page pushes nothing
- `surface.hue-consistent-neutrals` on s0: tally's borders are alpha black over the warm #fbfaf7 page, so they already take its hue; shadows appear only on the small menu
- `load.interaction-budget` on s0: tally re-renders a handful of rows per interaction; nothing measured shows a slow paint (the blocking confirm() is handled under undo.instead-of-confirm)
- `nav.prerender-on-intent` on s0: tally's four pages are a few KB of static HTML with data fetched after load, so prerendering saves almost nothing
- `scroll.contain-inner` on s18: tally's Activity feed is a short 180px region on the task page, where letting the wheel carry on to the page once it ends is the expected behaviour
- `gesture.keyboard-avoidance` on s6: tally's New task field sits in the upper third of the phone screenshot with Add beside it; there is no bottom-anchored bar for the keyboard to cover and the browser scrolls the field into view
- `feedback.confirm-on-control` on s2: in tally the new task row appearing in the list is the confirmation for Add task, a frequent action
- `feedback.number-roll` on s13: tally's Open hours changes by fractional hours far from the checkbox ticked; rolling 5.25 to 1.75 says nothing the swap does not
- `list.empty-transition` on s17: tally's task list rarely reaches empty by removal; its empty-state problem is the wording on the Open filter, judged under start.teaching-empty
- `list.partial-update` on s17: tally filters tasks client-side from the array already loaded, so the swap happens within a frame and the page never blanks
- `motion.softer-exits` on s19: tally's Activity disclosure stays in place and is reopened, where the block itself keeps the standard curve for the return trip
- `motion.top-layer-enter-exit` on s21: tally's Keyboard shortcuts dialog is a two-line help card meant to be opened from the ? key and the Account menu; it snaps open today and nothing is lost by that
- `motion.stage-focus-dim` on s21: tally's shortcuts dialog is a two-line read-only help card opened with showModal, which already draws the native backdrop
- `ai.smooth-stream` on s57: tally's /api/ask already sends one word every 120 ms, an even cadence
- `overlay.search-expand` on s5: tally's header has room for the always-visible Search tasks field; its problem is that the field is wired to nothing, judged under search.zero-results
- `surface.scrollability-hints` on s36: tally's Projects table already shows a half-cut row at the bottom of its 420px box, which tells people there is more
- `form.save-status` on s44: tally's account form is explicit-save, where the button's own state carries the status (adopted as confirm-on-control)
- `form.smart-defaults` on s8: tally's new-task form has one free-text title field with no dominant answer to prefill
- `list.keyboard-navigation` on s17: tally's weekly task list holds a handful of rows with a checkbox and one button each; Tab is short and a roving cursor adds a mode
- `table.saved-views` on s35: tally's Projects table has no filters or sort to save
- `table.columns-persisted` on s35: tally's Projects table has four fixed columns
- `table.inline-edit` on s35: tally's Projects table is a read-only summary of logged hours; nothing in it is edited
- `table.density-toggle` on s35: tally's one table has four columns and 30 rows; a density setting is more than it needs
- `table.virtualise-findable` on s35: tally's Projects table has 30 rows, under the threshold
- `table.paging-model` on s35: tally's 30 projects fit one scroll box with totals below
- `viz.comparison-context` on s136: tally's totals are all-time sums with no budget or prior period in the data to compare against
- `start.sample-data` on s0: tally is a shared team workspace where sample tasks would show up in teammates' hour totals
- `start.contextual-tips` on s0: tally has four plainly labelled pages; its unclear spots are dead controls to fix, not tips to add
- `search.autocomplete` on s5: tally searches a week's handful of tasks, a set faster to filter in place
- `search.recents` on s5: tally's search would be a filter over the visible task list, which is already the memory
- `search.scope` on s5: tally searches one entity and the placeholder already says Search tasks
- `search.typo-tolerance` on s5: tally's task titles are few and visible; substring match is enough
- `search.settings` on s0: tally's settings are four fields on one page
- `undo.tiered-guard` on s3: tally has no catastrophic deletes; Undo covers the task delete
- `undo.soft-delete` on s3: tally's tasks are this week's to-dos; an immediate Undo covers the loss, and a Trash view is more than they need
- `status.offline-queue` on s0: tally is a desk tool for a small team with in-memory server data; nothing points to offline use
- `status.activity-history` on s0: tally's server records no activity; the Activity feed on the Tasks page is fixed text in index.html, so a history feature has no data under it
- `ai.citations` on s57: tally's assistant gives a two-sentence summary of the user's own week with no retrieval behind it to cite
- `ai.prompt-suggestions` on s57: tally's question field is prefilled with 'Where did my hours go?', which already shows what to ask
- `ai.uncertainty` on s57: tally's assistant summarises the team's own hours, a low-stakes read
- `ai.disclosure` on s57: tally's Assistant page holds only generated answers, and its title already names it
- `kbd.command-palette` on s0: tally has about ten actions across four pages, well under the size where a palette pays
- `nav.recents-pins` on s0: tally's four pages fit the side nav; there are no many objects to revisit
- `load.wait-ladder` on s24: tally's whole-list load is covered by the matched skeleton proposal; there is no other wait to grade
- `load.stale-while-revalidate` on s24: tally fetches its task list once per page load, a single quick request

**cost-exceeds-gain**
- `layout.container-queries` on s0: tally's components never move between regions; its narrow-screen problem is the page grid (200px side nav kept on a phone), which answers to the viewport, proposed off-catalogue
- `layout.logical-properties` on s0: tally has no RTL locale planned (lang=en only); a retrofit of app.css is work for no current user
- `feedback.anti-flicker-guard` on s24: tally's task list loads once per page from its own API; the Loading… row is a single line of text, so a show-delay and hold add code for no visible flash

**better-removed**
- `surface.image-edge-outline` on s15: the team.svg picture under tally's task list is a decorative illustration that pushes the Activity feed and nothing in the task workflow uses it
- `load.reserve-space` on s15: the decorative team.svg under tally's task list should go; sizing it fixes a picture nobody needs
- `load.blur-up` on s15: the decorative team.svg under tally's task list should be removed, not given a placeholder

**no-surface**
- `surface.overscroll-canvas-match` on s0: tally's sticky header is painted var(--bg), the same colour as the page and html, so overscroll shows no band
- `overlay.find-in-page-collapsed` on s9: tally's All/Open/Done tabs filter one list rather than hide panels of text
- `list.sort-rows-travel`: Named in survey v36, but no surface of the kind it needs was found or added.
- `feedback.shake-on-error` on s43: tally's authenticator code field is never checked or refused, so there is no refused-entry moment
- `feedback.icon-morph` on s1: tally's Account control is a text button opening a popover, not a hamburger toggling navigation
- `ai.stick-to-bottom` on s57: tally's assistant shows one short answer in a fixed box, not a growing chat log
- `ai.reasoning-disclosure` on s57: tally's /api/ask streams only answer text, no reasoning
- `overlay.speed-dial` on s2: tally creates one kind of thing, a task, from an inline form; there is no floating create button or second kind
- `form.draft-recovery-guard`: Named in survey v21, but no surface of the kind it needs was found or added.

**frequency**
- `feedback.selection-glide` on s10: tally's side nav is constant and each link loads a new page, so there is nothing to glide between
- `nav.cross-document-transitions` on s0: tally's side nav is constant and moved through many times a session, where the gate allows no page motion

**conflict**
- `list.swipe-actions` on s17: tally's Delete button is always visible per row and remove-collapse-undo covers removal; a swipe adds a second path on a mostly desktop task list
- `gesture.hold-to-confirm` on s3: deleting a task in tally is reversible through POST /api/tasks/:id/restore, so Undo beats any guard on this routine delete
- `gesture.slide-to-confirm` on s3: tally's task delete is reversible and pointer-driven; Undo replaces the guard
- `surface.press-elevation` on s2: tally's buttons already use press-scale; the block forbids running both on one button
- `form.forgiving-formats` on s43: the only formatted input in tally, the code field, is covered by the paste-friendly and otp proposals; the phone field is free text with no validation to relax
- `table.mobile-labels` on s35: once the side nav leaves the row on phones, tally's four-column table fits 390px with its frozen first column, which this block conflicts with
- `nav.remember-last-choice` on s0: tally's task filter belongs in the URL (nav.url-as-state), and a remembered default would fight links that carry ?filter=
- `load.optimistic` on s26: tally's server assigns task ids and project 'Inbox' on create, so Add task takes the busy-in-place pending state instead

**native-does-it**
- `overlay.back-closes` on s21: tally's shortcuts dialog opens with showModal, so Android Back already closes it with no history entry

**register**
- `fl.magnetic-button` on s2: tally's Add task, Save and Ask buttons are on working screens people return to daily; a pull toward the cursor fights their aim

**refuted**
- `feedback.confirm-on-control` on s39: The product already confirms the save another way: the button reads Saving… while the request runs, and 'Saved.' appears in the role=status line directly under the button, not in a distant toast.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.banding-avoidance`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `ai.tool-call-card`, `ai.plan-approve`, `ai.progress-trace`, `ai.regenerate-branch`, `ai.edit-resend`, `ai.memory-controls`, `start.permission-priming`, `table.differences-only`, `load.long-job-survives`, `load.degraded-partial`, `nav.peek-split-view`, `overlay.side-panel-over-modal`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `fl.avatar-fan`, `motion.masked-reveal`

**deferred**
- `nav.back-restores` after nav.url-as-state: tally's popstate handler already restores the filter; it starts working once tab clicks push the filter into the URL

## Ruled out by profile

- `start.checklist`: needs trait:setup
- `start.defaults-postpone`: needs trait:setup
- `status.conflict`: needs trait:multi-user

## Scouted this run

Skipped: --offline.

## Fix first

- u3 #email · public/settings.html:23: personal-data field with no autocomplete token (WCAG 1.3.5). A defect, not an upgrade: run loupe for the full defect review.
- u3 #code · public/settings.html:25: personal-data field with no autocomplete token (WCAG 1.3.5). A defect, not an upgrade: run loupe for the full defect review.
- Motion with no prefers-reduced-motion handling (WCAG 2.3.3). A defect, not an upgrade: run loupe for the full defect review.

## Worth checking

- `type.hierarchy-roles`: tally's screens are dense tools with one bold h1 and 15px body; the screenshots show a clear first stop, no competing roles
- `type.tracking-by-size`: tally sets everything in system-ui, which has its own display cut, and has no uppercase labels to open up
- `type.text-box-trim`: tally's button labels sit centred in the screenshots; system-ui metrics give no visible offset to trim
- `type.stable-weight`: tally's side nav is a vertical list of fixed-width rows; the 600 weight on the current page pushes nothing
- `surface.hue-consistent-neutrals`: tally's borders are alpha black over the warm #fbfaf7 page, so they already take its hue; shadows appear only on the small menu
- `load.interaction-budget`: tally re-renders a handful of rows per interaction; nothing measured shows a slow paint (the blocking confirm() is handled under undo.instead-of-confirm)
- `nav.prerender-on-intent`: tally's four pages are a few KB of static HTML with data fetched after load, so prerendering saves almost nothing
- `scroll.contain-inner`: tally's Activity feed is a short 180px region on the task page, where letting the wheel carry on to the page once it ends is the expected behaviour
- `gesture.keyboard-avoidance`: tally's New task field sits in the upper third of the phone screenshot with Add beside it; there is no bottom-anchored bar for the keyboard to cover and the browser scrolls the field into view
- `feedback.confirm-on-control`: in tally the new task row appearing in the list is the confirmation for Add task, a frequent action
- `feedback.number-roll`: tally's Open hours changes by fractional hours far from the checkbox ticked; rolling 5.25 to 1.75 says nothing the swap does not
- `list.empty-transition`: tally's task list rarely reaches empty by removal; its empty-state problem is the wording on the Open filter, judged under start.teaching-empty
- `list.partial-update`: tally filters tasks client-side from the array already loaded, so the swap happens within a frame and the page never blanks
- `motion.softer-exits`: tally's Activity disclosure stays in place and is reopened, where the block itself keeps the standard curve for the return trip
- `motion.top-layer-enter-exit`: tally's Keyboard shortcuts dialog is a two-line help card meant to be opened from the ? key and the Account menu; it snaps open today and nothing is lost by that
- `motion.stage-focus-dim`: tally's shortcuts dialog is a two-line read-only help card opened with showModal, which already draws the native backdrop
- `ai.smooth-stream`: tally's /api/ask already sends one word every 120 ms, an even cadence
- `overlay.search-expand`: tally's header has room for the always-visible Search tasks field; its problem is that the field is wired to nothing, judged under search.zero-results
- `surface.scrollability-hints`: tally's Projects table already shows a half-cut row at the bottom of its 420px box, which tells people there is more
- `form.save-status`: tally's account form is explicit-save, where the button's own state carries the status (adopted as confirm-on-control)
- `form.smart-defaults`: tally's new-task form has one free-text title field with no dominant answer to prefill
- `list.keyboard-navigation`: tally's weekly task list holds a handful of rows with a checkbox and one button each; Tab is short and a roving cursor adds a mode
- `table.saved-views`: tally's Projects table has no filters or sort to save
- `table.columns-persisted`: tally's Projects table has four fixed columns
- `table.inline-edit`: tally's Projects table is a read-only summary of logged hours; nothing in it is edited
- `table.density-toggle`: tally's one table has four columns and 30 rows; a density setting is more than it needs
- `table.virtualise-findable`: tally's Projects table has 30 rows, under the threshold
- `table.paging-model`: tally's 30 projects fit one scroll box with totals below
- `viz.comparison-context`: tally's totals are all-time sums with no budget or prior period in the data to compare against
- `start.sample-data`: tally is a shared team workspace where sample tasks would show up in teammates' hour totals
- `start.contextual-tips`: tally has four plainly labelled pages; its unclear spots are dead controls to fix, not tips to add
- `search.autocomplete`: tally searches a week's handful of tasks, a set faster to filter in place
- `search.recents`: tally's search would be a filter over the visible task list, which is already the memory
- `search.scope`: tally searches one entity and the placeholder already says Search tasks
- `search.typo-tolerance`: tally's task titles are few and visible; substring match is enough
- `search.settings`: tally's settings are four fields on one page
- `undo.tiered-guard`: tally has no catastrophic deletes; Undo covers the task delete
- `undo.soft-delete`: tally's tasks are this week's to-dos; an immediate Undo covers the loss, and a Trash view is more than they need
- `status.offline-queue`: tally is a desk tool for a small team with in-memory server data; nothing points to offline use
- `status.activity-history`: tally's server records no activity; the Activity feed on the Tasks page is fixed text in index.html, so a history feature has no data under it

## Coverage

- Screens: u1 http://127.0.0.1:5102/index.html (driven), u2 http://127.0.0.1:5102/projects.html (driven), u3 http://127.0.0.1:5102/settings.html (driven), u4 http://127.0.0.1:5102/assistant.html (driven), u5 http://127.0.0.1:5102/index.html?filter=all (driven), u6 http://127.0.0.1:5102/index.html?filter=open (driven), u7 http://127.0.0.1:5102/index.html?filter=done (driven)
- Packets answered: 14
- Changed by the reviewer: s7 frequency occasional → frequent (ticking tasks done is the main thing people do in tally's task list); s17 frequency occasional → frequent (the task list is the home screen and is read and changed on every visit); s8 frequency occasional → frequent (adding a task is a core verb, done many times a day); s6 frequency occasional → frequent (new task field is used on each add); s6 trigger pointer → both (the N shortcut in app.js focuses #new-title); s5 trigger pointer → both (the / shortcut in app.js focuses #search); s9 frequency occasional → frequent (All/Open/Done filter is switched on most visits to the task list); s10 frequency occasional → constant (side nav is on every page); s11 frequency occasional → constant (sticky header is on screen on every page); s13 frequency occasional → frequent (Open hours total changes on every tick and add); s14 frequency occasional → frequent (per-task hours are read on every list view); s3 frequency occasional → occasional (deleting a task happens a few times a week)
- Assumptions: Nobody to ask; audience and frequency inferred from server.mjs seed data (four team members, this week's tasks) subscription trait dropped: nothing in the app bills or subscribes; 'projects you follow' is a filter, not a plan register balanced: a work tool with a few existing motions (tab pill, press scale, menu scale), no brand expressiveness settings form is 4 fields, not a long form; activity feed is static text, not a records history
- Scouting: skipped (--offline). Refute pass: {"stands":31,"falls":1,"unsure":1}.
- Requests held and aborted while probing: 9

## Offer

- Build first: overlay.invoker-commands (s21). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
