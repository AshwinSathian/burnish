# burnish report: Tasks · tally

Reviewed 2026-12-21 · 7 screen(s) · 136 surfaces · burnish 1

## Where it stands

*1 surface(s) were stated by the reviewer, not detected.*

tally's gaps are mostly unfinished wiring, not missing polish: delete still asks via window.confirm while an Undo bar sits unused, filter tabs never write the URL, the ? shortcut list and assistant Stop are unreachable, Add task gives no feedback, and the Tasks load error has no retry. Fix those first, then make the layout reflow on mobile, freeze the Projects header, format cost and figures, and tidy the Settings fields. Remove the dead search field and the decorative team image rather than improve them. No signature motion: the register is utilitarian.

Already there: 5 foundation, 6 feel, 9 flow, 0 signature.

First three moves: **list.no-dead-zones** (s17); **overlay.invoker-commands** (s21); **i18n.locale-format** (s33).

## House rules

- **motion.** tally is utilitarian: no signature motion; frequent and constant surfaces (task list, tabs, side nav) take micro motion at most, and every animation in app.css ships with its prefers-reduced-motion form. *(from p10, r43, r45, r56, r50)*
- **feedback and messages.** An outcome shows on the control or region that caused it (Add task, Save changes, the failed list) and says what happened and what to do; no generic 'Something went wrong'. *(from p12, p14, p27, p25)* Check this rule: p14 fell in the refute pass.
- **forms.** Fields carry their real autocomplete, type and inputmode; validate on leave and clear on fix; never auto-submit the settings form. *(from p19, p20, p21, r42)*
- **lists and data.** Restorable deletes use Undo, not confirm; numbers that change or stack use tabular figures and Intl formatting; the whole task row is the tick target. *(from p26, p9, p2, p3, p8, p23, r46)*
- **navigation and state.** View state such as the task filter lives in the URL; the side nav must reflow on narrow screens instead of taking a fixed 200px. *(from p32, p24, r58)*
- **loading.** Loads under ~300ms show nothing; longer ones show static, layout-matched placeholders, never a bare Loading line or shimmer. *(from p13, p17, p18)* Check this rule: p13 fell in the refute pass.
- **keyboard.** Every advertised shortcut is bound and listed in the ? dialog, and single-key shortcuts can be switched off in Settings. *(from p5, p30, p31, p22)* Check this rule: p22 fell in the refute pass.
- **emphasis.** Nothing on the daily Tasks screen without a task purpose: dead controls (the unwired search) and decoration (the offsite image) are removed rather than polished. *(from p1, r36, r37, r59)*

## Roadmap

### 1. No dead zones between rows and menu items · adopt
- What: `list.no-dead-zones`, form `label-hit` [none]
- Where: [public/index.html:43](public/index.html#L43) (u1 #tasks)
- Because: in tally's task list only the 13px checkbox toggles a task; clicking the task title does nothing, though ticking tasks done is the main daily action
- Evidence: s17.count_in_container, p.input
- Cost: effort S; a11y: 2.5.8 row target well over 24px; keep Delete outside the label; risk: Delete button must not sit inside the label
- Grade: C · tier foundation · refute: stands
- Verify: Clicking a task title toggles its checkbox; clicking Delete does not

### 2. Declarative open and close with commandfor · adopt
- What: `overlay.invoker-commands`, form `declarative` [none]
- Where: [public/index.html:56](public/index.html#L56) (u1 #keys)
- Because: tally's Keyboard shortcuts dialog #keys has no opener: the Account menu item and the advertised ? key do nothing, so the list is unreachable
- Evidence: p.platforms, p.purpose
- Cost: effort S; a11y: 4.1.2 built-in commands expose state; risk: add a click fallback for engines without commandfor
- Grade: V · tier foundation · support: invoker-commands Baseline newly available 2025-12-12 (Chrome 2025-04-01, Firefox 2025-10-14, Safari 2025-12-12), checked 2026-12-20 on webst · refute: stands
- Verify: Clicking Account > Keyboard shortcuts opens #keys as a modal; Close returns focus to the menu button

### 3. Dates, numbers and money formatted for the reader's locale · adopt
- What: `i18n.locale-format`, form `intl-formatters` [none]
- Where: [public/projects.html:28](public/projects.html#L28) (u2 #sum-cost)
- Because: tally prints project cost as raw toFixed(2) with no currency or grouping (169315.95 total), which is hard to read for a money figure
- Evidence: p.traits, p.audience
- Cost: effort S; a11y: 3.1.1 lang already set; risk: currency unknown; needs the owner's currency
- Grade: V · tier foundation · refute: stands
- Verify: Projects total cost reads with grouping and a currency symbol, e.g. 169,315.95 formatted by Intl.NumberFormat

### 4. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `live-figures` [none]
- Where: [public/index.html:36](public/index.html#L36) (u1 #hours)
- Because: tally's Open hours total changes every time a task is ticked and the per-row hours stack in a right-aligned column, so proportional figures jitter and misalign
- Evidence: s13.live, s13.tabular, p.purpose
- Cost: effort S; a11y: none; risk: low
- Grade: C · tier foundation · refute: stands
- Verify: Computed font-variant-numeric is tabular-nums on #hours and .num; ticking a task does not change the width of the total

### 5. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `table-figures` [none]
- Where: u2 table
- Because: tally's Projects table lists 30 rows of hours and cost in right-aligned columns that should line up by decimal point
- Evidence: s35.rows, s35.tabular
- Cost: effort S; a11y: none; risk: low
- Grade: C · tier foundation · refute: stands
- Verify: Hours and Cost columns in projects.html use tabular-nums; decimal points align across rows

### 6. Reduced motion that keeps the feedback · adopt
- What: `motion.reduced-motion-complete`, form `instant` [none]
- Where: [public/app.css:27](public/app.css#L27) (product)
- Because: tally animates the button press scale, the filter pill glide, the Account menu scale-in, row collapse and the Activity height with no prefers-reduced-motion rule anywhere in app.css
- Evidence: s0.reduced_motion, s0.motion_count, p.platforms
- Cost: effort S; a11y: 2.3.3; risk: low
- Grade: V · tier foundation · refute: stands
- Verify: With reduced motion emulated, the pill jumps, the menu appears without scaling, and deleted rows still visibly leave

### 7. Browser chrome matches the page · adopt
- What: `surface.theme-color-chrome`, form `per-scheme` [none]
- Where: [public/projects.html:6](public/projects.html#L6) (product)
- Because: tally's Tasks page sets light and dark theme-color, but Projects, Settings and Assistant declare only the light #fbfaf7, so in dark mode the browser bar turns light on three of tally's four pages
- Evidence: s0.theme_color, s0.dark_theme, s0.color_scheme
- Cost: effort S; a11y: none; risk: ignored by Firefox
- Grade: C · tier foundation · support: meta theme-color limited (Chrome Android 92, Safari 15; no Firefox), checked 2026-12-20 on webstatus.dev; fallback: the browser's default ch · refute: stands
- Verify: projects.html, settings.html and assistant.html each have two theme-color tags matching --bg in light and dark

### 8. CSS anchor positioning with flip fallbacks · adopt
- What: `overlay.anchor-positioning`, form `css-anchor` [none]
- Where: [public/index.html:16](public/index.html#L16) (u1 #acct-menu)
- Because: tally's Account menu is a top-layer popover with position:absolute and margin 0 and no anchor, so it does not sit under the Account button that opens it
- Evidence: s20.origin, p.platforms
- Cost: effort S; a11y: 1.4.10 stays inside 320px; risk: older engines fall back to static placement under @supports
- Grade: V · tier foundation · support: anchor-positioning Baseline newly available since 2026-12-08 (Safari 2026-09-14, Chrome 2026-11-03, Firefox 2026-12-08 for the full feature  · refute: stands
- Verify: Open Account at desktop and 390px: the menu sits below the button, right-aligned, and flips when near an edge

### 9. Hierarchy by role · adapt
- What: `type.hierarchy-roles`, form `weight-led` [none], adapted: Shorten the Tasks h1 to 'Tasks' and move 'this week, across every project you follow' to a muted line under it, keeping tally's two sizes
- Where: [public/index.html:29](public/index.html#L29) (u1 h1)
- Because: tally's Tasks h1 is a full sentence that wraps to three lines on the mobile screenshot and pushes the filter tabs and list down on the screen people open daily
- Evidence: p.register, p.purpose, s12.balanced
- Cost: effort S; a11y: 1.3.1 keep the h1 as the heading element; risk: low; copy change
- Grade: C · tier foundation · refute: stands
- Verify: At 390px wide the Tasks h1 is one line and the tabs sit above the fold

### 10. Contained inner scroll · adopt
- What: `scroll.contain-inner`, form `contain` [none]
- Where: u1 details > div
- Because: tally's Activity feed scrolls inside a 180px box on the Tasks page; reaching its end chains into the page
- Evidence: s18.contained, p.input
- Cost: effort S; a11y: 2.1.1 tabindex=0 on the feed so keyboard can scroll it; risk: low
- Grade: V · tier foundation · support: limited per webstatus (Chrome 144, Firefox 150, no Safari entry) and MDN, checked 2026-12-20 on webstatus.dev; the basic `contain` value has · refute: stands
- Verify: Wheel to the end of the Activity feed: the page does not scroll

### 11. Pending state on click · adopt
- What: `feedback.instant-pending`, form `label-swap` [none]
- Where: [public/index.html:37](public/index.html#L37) (u1 #new-task)
- Because: tally's Add task button shows nothing while the POST runs (tasks.js:92-99 only clears aria-busy in finally), so a slow add looks ignored and invites a double add
- Evidence: s26.pending_state, s26.optimistic
- Cost: effort S; a11y: 4.1.3 announce 'Task added' once, which say() already does; risk: lock the button width so 'Adding…' does not shift the field
- Grade: C · tier feel · refute: stands
- Verify: With throttled network, pressing Add task sets aria-busy and 'Adding…' on #add immediately and a second press does nothing

### 12. Skeletons that match the content, handed off in place · adopt
- What: `load.skeleton-layout-true`, form `static-matched` [none]
- Where: [public/tasks.js:46](public/tasks.js#L46) (u1 body), [public/projects.html:35](public/projects.html#L35) (u2 body)
- Because: tally's task list shows a 'Loading…' line for the 1.5s load and then jumps to four 52px rows; unused .skeleton .bar styles in app.css:45 show row placeholders were intended
- Evidence: s24.skeleton, s24.load_ms
- Cost: effort S; a11y: aria-busy on the list; risk: low
- Grade: V · tier feel · depends on feedback.anti-flicker-guard · refute: stands
- Verify: On a 1.5s load the list shows three row-height placeholders with no animation, replaced in place by tasks
- Also on s37 (p18): tally's Projects page shows an empty table header for the 1.5s load, then 30 rows push the Totals down Verify: During the projects load the table keeps its 420px box with placeholder rows and Totals does not move when data arrives

### 13. Backdrop click closes read-only modals · adopt
- What: `overlay.dialog-light-dismiss`, form `closedby-any` [none]
- Where: [public/index.html:56](public/index.html#L56) (u1 #keys)
- Because: tally's Keyboard shortcuts dialog is a read-only list with only a Close button; a backdrop click should close it too
- Evidence: p.input, p.traits
- Cost: effort S; a11y: Esc and Close still work; risk: closedby unsupported engines keep the Close button
- Grade: V · tier feel · depends on overlay.invoker-commands · support: dialog-closedby Baseline newly available 2026-12-14 (Chrome 2025-03-04, Firefox 2025-07-22, Safari 2026-12-14), checked 2026-12-20 on websta · refute: stands
- Verify: Open the shortcuts dialog and click outside it: it closes and focus returns to the opener

### 14. Undo instead of confirm · adopt
- What: `undo.instead-of-confirm`, form `undo-message` [none]
- Where: u1 li:nth-of-type(1) > button
- Because: tally deletes tasks behind a window.confirm although the server has a restore endpoint and tasks.js already has an unused offerUndo() bar; deleting a finished-with task should be one click with Undo
- Evidence: s3.confirm, s3.restore_path, s3.count_in_container
- Cost: effort S; a11y: 4.1.3 the Undo message lives in the existing role=status region; it stays until the next action; risk: the server delete must wait or be reversible; it is reversible via /restore
- Grade: V · tier flow · refute: stands
- Verify: Click Delete on a task: no browser dialog; 'Deleted “X”. Undo' appears; Undo restores the task and calls /api/tasks/:id/restore

### 15. The URL holds the view state · adopt
- What: `nav.url-as-state`, form `push-per-change` [none]
- Where: [public/index.html:30](public/index.html#L30) (u1 main > div:nth-of-type(1))
- Because: tally's All/Open/Done tabs preventDefault and never push the ?filter= URL, so the existing popstate handler never fires, Back skips the filter, and 'Copy link to this view' copies the wrong view
- Evidence: s9.state_in_url, p.frequency
- Cost: effort S; a11y: none; risk: none; the popstate handler already exists
- Grade: V · tier flow · refute: stands
- Verify: Click Open: URL becomes ?filter=open; Back returns to All; Copy link copies the ?filter=open URL

### 16. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: [public/index.html:42](public/index.html#L42) (u1 #error)
- Because: when tally's task list fails to load it says only 'Something went wrong.' with no retry, though tasks.js already listens for a data-act=retry click and Projects shows the right message
- Evidence: s22.error_generic, s22.error_retry
- Cost: effort S; a11y: 4.1.3 #error is role=alert; risk: none
- Grade: V · tier flow · refute: stands
- Verify: With /api/tasks failing, the Tasks page says the tasks could not load, that nothing was changed, and Try again reloads the list

### 17. Stream with a Stop that keeps the partial answer · adopt
- What: `ai.streaming-stop`, form `send-becomes-stop` [none]
- Where: [public/assistant.html:21](public/assistant.html#L21) (u4 #ask)
- Because: tally's assistant page wires a Stop handler to a stub object, so once a question is asked there is no way to stop the answer; Ask should turn into Stop while streaming and keep the partial text
- Evidence: s57.stream_stop, p.traits
- Cost: effort S; a11y: 4.1.3 'Stopped. The answer so far is kept.' already written for say(); risk: none
- Grade: V · tier flow · refute: stands
- Verify: Ask a question and press Stop mid-answer: the stream closes, the partial text stays, status says Stopped, and Ask returns

### 18. Shortcut hints where the action lives · adopt
- What: `kbd.shortcut-hints`, form `help-sheet` [none]
- Where: [public/app.js:5](public/app.js#L5) (product)
- Because: tally advertises ? for its shortcut list in the Account menu and the dialog, but app.js registers only N and /, so ? does nothing and the list is never seen
- Evidence: s0.shortcut_help, s0.shortcuts, p.input
- Cost: effort S; a11y: 2.1.4 covered by the off-switch row; risk: none
- Grade: V · tier flow · depends on overlay.invoker-commands · refute: stands
- Verify: Pressing ? outside a field opens the Keyboard shortcuts dialog, which lists exactly the keys app.js registers

### 19. Single-key shortcuts can be turned off · adopt
- What: `kbd.single-key-off-switch`, form `settings-toggle` [none]
- Where: [public/app.js:6](public/app.js#L6) (product)
- Because: tally binds bare N and / (and soon ?) on every page with no way to turn them off, which speech-input users trigger by accident
- Evidence: s0.shortcuts, p.input, p.audience
- Cost: effort S; a11y: 2.1.4 Character Key Shortcuts; risk: store per account with the other Settings fields
- Grade: V · tier flow · refute: stands
- Verify: Turn off 'Single-key shortcuts' in Settings; pressing N on Tasks no longer focuses the new-task field

### 20. Frozen header row and identifier column · adopt
- What: `table.frozen-header-id`, form `sticky-header` [none]
- Where: u2 table
- Because: tally's Projects table scrolls 30 rows inside a 420px box with the first column frozen but the header row not, so Hours and Cost lose their labels after ten rows
- Evidence: s35.frozen_header, s35.rows
- Cost: effort S; a11y: none; risk: the header-and-first-column corner cell needs the higher z-index
- Grade: V · tier flow · refute: stands
- Verify: Scroll the Projects table: the header row stays at the top of the box and the top-left cell stays above both

### 21. Validate on leave, clear on fix · adopt
- What: `form.validation-timing`, form `blur-then-live` [none]
- Where: [public/settings.html:21](public/settings.html#L21) (u3 #account)
- Because: tally's Settings code comment promises errors when a field is left, but settings.js only validates on submit; name and email errors should appear on blur and clear on the fixing keystroke
- Evidence: s44.validates_on, p.input
- Cost: effort S; a11y: 3.3.1 errors linked by aria-describedby, already wired; risk: only validate on blur after the field had input
- Grade: R · tier flow · refute: stands
- Verify: Type a bad email and tab away: the error shows; fix one character: it clears; an untouched empty field shows nothing on blur

### 22. One-field one-time code · adopt
- What: `form.otp`, form `single-field` [none]
- Where: [public/settings.html:25](public/settings.html#L25) (u3 #code)
- Because: tally's 'Code from your authenticator app' field has maxlength=6 but no one-time-code autocomplete, numeric keyboard or pattern, so a pasted '123 456' is truncated and phones show a text keyboard
- Evidence: s43.otp_ready, s43.autocomplete_missing, p.platforms
- Cost: effort S; a11y: 1.3.5 autocomplete=one-time-code; risk: do not auto-submit; it is part of a larger settings form
- Grade: V · tier flow · support: WebOTP limited (Chrome 93, Chrome Android 84, Edge 93, Safari 27 listed), checked 2026-12-20 on webstatus.dev; fallback: `autocomplete="one- · refute: stands
- Verify: #code has autocomplete=one-time-code, inputmode=numeric, pattern \d{6}; pasting '123 456' yields 123456

### 23. Correct autocomplete, type and inputmode · adopt
- What: `form.autocomplete-tokens`, form `tokens` [none]
- Where: [public/settings.html:23](public/settings.html#L23) (u3 #email)
- Because: tally's Settings email field lacks autocomplete=email, so autofill does not offer the account email
- Evidence: s41.autocomplete_missing, p.platforms
- Cost: effort S; a11y: 1.3.5; risk: none
- Grade: V · tier flow · refute: stands
- Verify: #email has autocomplete=email, spellcheck=false, autocapitalize=off

### 24. Prompt suggestions and follow-ups · adopt
- What: `ai.prompt-suggestions`, form `starters` [none]
- Where: [public/assistant.html:21](public/assistant.html#L21) (u4 #ask)
- Because: tally's assistant opens with one question prefilled in the input; three or four starters about this week's hours, open tasks and projects would show what it can answer
- Evidence: p.audience, p.purpose
- Cost: effort S; a11y: starters are buttons with their full question as label; risk: low
- Grade: V · tier flow · refute: stands
- Verify: The assistant page shows 3-4 question buttons; choosing one fills the field and asks it

### 25. Export your data · adopt
- What: `trust.export`, form `per-view-csv` [none]
- Where: [public/projects.html:27](public/projects.html#L27) (product)
- Because: tally holds the team's tasks and logged hours, and the Projects table of hours and cost has no way out except copying from the screen
- Evidence: p.traits, p.purpose
- Cost: effort S; a11y: 4.1.3 announce the download; risk: a full account archive is still owed; this is the everyday slice
- Grade: LAW · tier flow · refute: stands
- Verify: An Export CSV control on Projects downloads a CSV with Project, Owner, Hours, Cost for all 30 rows that opens in a spreadsheet

## Off catalogue

### 1. Below about 640px the 200px side nav becomes a horizontal row of links under the · adapt
- What: Below about 640px the 200px side nav becomes a horizontal row of links under the header (or a menu), and main takes the full width., adapted: One media query on .layout: single column under 640px, .side as a scrolling row of the same four links
- Where: [public/assistant.html:13](public/assistant.html#L13) (u1 nav)
- Because: tally's .layout keeps a fixed 200px sidebar at every width, so on the mobile screenshots the Settings fields are clipped at the right edge and the task list and Projects table get under half the screen
- Evidence: p.platforms, p.input
- Cost: effort S; a11y: 1.4.10 reflow at 320px; risk: low
- Grade: J · tier flow · refute: stands
- Verify: At 390px wide, Settings fields are fully visible and the task list spans the width with the four nav links still reachable

- Avoid when: Hiding the nav behind an icon on desktop, where four links fit; a drawer with motion on a constant surface.

### 2. When the assistant stream fails or drops, the client closes the EventSource, kee · adapt
- What: When the assistant stream fails or drops, the client closes the EventSource, keeps the partial answer, and says what happened with a Try again button., adapted: es.onerror closes the stream and calls end() with a message and a retry
- Where: [public/assistant.html:21](public/assistant.html#L21) (u4 #ask)
- Because: tally's assistant sets no onerror, so if /api/ask drops, EventSource reconnects and appends a second copy of the answer, and aria-busy never clears
- Evidence: s57.stream_stop, p.traits
- Cost: effort S; a11y: 4.1.3 status message announced; risk: low
- Grade: J · tier flow · refute: stands
- Verify: Kill the server mid-answer: the partial answer stays, aria-busy clears, a message and Try again appear, and no duplicate text is appended

- Avoid when: Letting EventSource auto-reconnect and re-append the answer from the start; a generic 'Something went wrong'.

## Already there

- `motion.tokens` on s0 (s0.motion_tokens)
- `surface.color-scheme` on s0 (s0.color_scheme)
- `type.balance-pretty` on s12, s30, s31, s47, s55, s69, s95, s121 (s12.balanced, s30.balanced, s31.balanced, s47.balanced, s55.balanced, s69.balanced, s95.balanced, s121.balanced)
- `layout.anchor-offset` on s0, s11, s29, s46, s54, s68, s94, s120 (s0.anchor_offset, s11.anchor_offset, s29.anchor_offset, s46.anchor_offset, s54.anchor_offset, s68.anchor_offset, s94.anchor_offset, s120.anchor_offset)
- `layout.input-capability-queries` on s0 (s0.hover_gated)
- `feedback.press-scale` on s1, s2, s3, s4, s39, s50, s58, s59, s60, s61, s84, s85, s86, s87, s110, s111, s112, s113 (s1.press_feedback, s2.press_feedback, s3.press_feedback, s4.press_feedback, s39.press_feedback, s50.press_feedback, s58.press_feedback, s59.press_feedback, s60.press_feedback, s61.press_feedback, s84.press_feedback, s85.press_feedback, s86.press_feedback, s87.press_feedback, s110.press_feedback, s111.press_feedback, s112.press_feedback, s113.press_feedback)
- `feedback.copied-in-place` on s4, s61, s87, s113 (s4.copied_feedback, s61.copied_feedback, s87.copied_feedback, s113.copied_feedback)
- `motion.height-auto` on s19, s76, s102, s128 (s19.height_animated, s76.height_animated, s102.height_animated, s128.height_animated)
- `overlay.origin-aware` on s20, s77, s103, s129 (s20.origin, s77.origin, s103.origin, s129.origin)
- `surface.scroll-edge-shade` on s11, s29, s46, s54, s68, s94, s120 (s11.edge_shade, s29.edge_shade, s46.edge_shade, s54.edge_shade, s68.edge_shade, s94.edge_shade, s120.edge_shade)
- `feedback.selection-glide` on s9 (s9.selection_indicator)
- `start.teaching-empty` on s17, s74, s100, s126 (s17.empty_state, s74.empty_state, s100.empty_state, s126.empty_state)
- `form.submit-stays-enabled` on s8, s44, s52, s65, s91, s117 (s8.disabled_until_valid, s44.disabled_until_valid, s52.disabled_until_valid, s65.disabled_until_valid, s91.disabled_until_valid, s117.disabled_until_valid)
- `nav.real-links` on s10, s28, s45, s53, s67, s93, s119 (s10.is_anchor, s28.is_anchor, s45.is_anchor, s53.is_anchor, s67.is_anchor, s93.is_anchor, s119.is_anchor)
- `overlay.message-routing` on s22, s23, s38, s48, s56, s79, s80, s105, s106, s131, s132 (s22.toast_errors, s23.toast_errors, s38.toast_errors, s48.toast_errors, s56.toast_errors, s79.toast_errors, s80.toast_errors, s105.toast_errors, s106.toast_errors, s131.toast_errors, s132.toast_errors)
- `form.focus-first-error` on s44 (s44.validates_on)
- `form.name-fields` on s40 (s40.autocomplete_missing)
- `status.recoverable-error` on s38 (s38.error_retry, s38.error_generic)
- `kbd.layout-aware` on s0 (s0.shortcuts)
- `load.optimistic` on s25 (s25.optimistic)

## Considered and rejected

**evidence-thin**
- `type.line-height-by-size` on s12: tally already sets h1 and h2 to line-height 1.15 and body to 1.5 (app.css:6, :14), which is the stepped form
- `type.tracking-by-size` on s12: tally sets headings in system-ui, whose display cut already tightens, and has no uppercase labels to open up
- `type.text-box-trim` on s2: tally's button labels in system-ui sit centred in the screenshots; nothing to correct
- `type.stable-weight` on s10: tally's side nav bolds the current page but each item is its own fixed-width line, so nothing shifts; the filter tabs already use a gliding pill, not weight
- `surface.alpha-borders` on s16: tally's --line token is already rgb(0 0 0 / 0.12) and rgb(255 255 255 / 0.12) in dark (app.css:3, :9); borders are translucent today
- `surface.overscroll-canvas-match` on s0: tally's sticky header and page share --bg (app.css:12, :17), which the block's Avoid excludes
- `gesture.keyboard-avoidance` on s6: tally's New task field sits near the top of the Tasks page on mobile, where the browser's own scroll-into-view keeps it visible
- `nav.prerender-on-intent` on s0: tally's four pages are small static HTML files from the same server with one small API call each; there is no slow navigation to hide
- `feedback.shake-on-error` on s43: tally's authenticator code field is not validated at all, so there is no refused input to shake
- `list.empty-transition` on s17: tally's lists hold a handful of tasks and the teaching empty state already replaces the last row; a sequenced animation adds little
- `list.partial-update` on s17: tally filters its task list in memory with no request, so there is no wait to dim through
- `ai.smooth-stream` on s57: tally's assistant already receives one word every 120ms (server.mjs:37), an even cadence
- `ai.stick-to-bottom` on s57: tally's assistant answers are a sentence or two in a box that never scrolls
- `overlay.search-expand` on s5: tally's search is already a visible field in the header; its problem is that it does nothing, not how it opens
- `surface.press-elevation` on s2: tally's buttons already scale to 0.97 on press with a hover fill (app.css:27-30)
- `surface.scrollability-hints` on s36: tally's Projects table box already cuts a row in half at its bottom edge, which shows more rows follow
- `form.autosave-vs-explicit` on s44: tally's Settings is one short form with one Save changes button, which is already the section-explicit model
- `form.smart-defaults` on s8: tally's new-task form has one title field; there is no project or hours choice to default
- `table.saved-views` on s35: tally's Projects table has no filters or sort to save
- `table.columns-persisted` on s35: tally's Projects table has four columns that all fit
- `table.inline-edit` on s35: tally's Projects table is a read-only rollup of logged hours; nothing there is edited
- `table.density-toggle` on s35: tally's Projects table is already compact at 0.45rem cell padding and has 30 rows
- `table.virtualise-findable` on s35: tally's Projects table has 30 rows; nothing to virtualise
- `table.paging-model` on s35: tally's 30 projects fit one scroll box with totals below; paging would split the totals from the rows
- `table.mobile-labels` on s35: on the mobile screenshot tally's Projects table keeps all four labelled columns in its scroll box; the squeeze comes from the 200px sidebar, handled by the responsive nav row
- `viz.comparison-context` on s136: tally's project totals have no target, budget or earlier period in the data to compare against
- `start.sample-data` on s0: tally is a team tool whose task and project data comes from the team; there is no first-run state to seed
- `start.contextual-tips` on s0: tally has four plain pages and a teaching empty state already; nothing needs a tip
- `search.autocomplete` on s5: tally's header search has no handler at all, so there is nothing to autocomplete
- `search.recents` on s5: tally's header search does not run, so there are no recent searches
- `search.scope` on s5: tally's header search does not run; its placeholder already names tasks as the scope
- `search.typo-tolerance` on s5: tally's header search does not run
- `search.settings` on s0: tally's Settings is four fields on one page
- `undo.tiered-guard` on s3: tally has one destructive action, deleting a task, which is restorable and so tier 1
- `status.offline-queue` on s0: tally is an online team tool with no cache or service worker; its write failures already roll back with a message
- `status.activity-history` on s0: tally's API has no history data; the Activity feed is fixed text in index.html
- `ai.uncertainty` on s57: tally's assistant answers from the team's own task data; there is no outside source to be unsure of
- `ai.disclosure` on s57: tally's assistant lives on its own page titled Assistant, and its answers are not written into tasks or projects
- `kbd.command-palette` on s0: tally has four pages in a side nav and two shortcuts; a palette would index almost nothing
- `nav.recents-pins` on s0: tally has four fixed pages and no records to open, so nothing to pin

**cost-exceeds-gain**
- `surface.dark-rim-light` on s20: tally's Account menu and shortcut dialog already carry a 12% white border in dark mode (app.css:9, :54), which separates them from the page
- `feedback.number-roll` on s13: tally's Open hours total changes on every tick; tabular figures already keep it steady and a roll would add motion to the core tick action
- `list.swipe-actions` on s17: tally's task rows show a named Delete button on every row at every width; a swipe adds a hidden second route for a short list
- `motion.softer-exits` on s19: tally's Activity panel is opened occasionally and its 200ms close is already short
- `motion.top-layer-enter-exit` on s21: tally's shortcut dialog is a rarely opened reference list; it first needs an opener, not an entrance
- `undo.soft-delete` on s3: tally's tasks are short-lived weekly items; an immediate Undo covers the mistake without a Trash view
- `ai.citations` on s57: tally's assistant answers short questions about the user's own task list, which is one click away on the Tasks page
- `load.stale-while-revalidate` on s24: tally's task data is shared and changed by teammates; showing a cached list as current needs a freshness label and cache layer for a 1.5s load

**better-removed**
- `surface.image-edge-outline` on s15: the team.svg offsite illustration under tally's task list is a 440px decorative block on the daily working screen with no task purpose; remove it rather than outline it
- `load.reserve-space` on s15: the only image in tally is the decorative offsite team.svg at the bottom of the Tasks page; dropping it removes the unsized box altogether
- `load.blur-up` on s15: the only image in tally is the decorative team.svg on the Tasks page, which should go
- `search.zero-results` on s5: tally's 'Search tasks' field and its / shortcut do nothing (no listener in app.js or tasks.js); a dead control on the daily screen should go until search exists

**native-does-it**
- `overlay.find-in-page-collapsed` on s19: tally's Activity disclosure is a native details element, whose text find-in-page already matches
- `motion.interruptible` on s19: tally's Activity panel animates with a CSS height transition, which already retargets when toggled mid-run
- `motion.stage-focus-dim` on s21: tally's #keys is a native dialog whose showModal backdrop already dims the page
- `overlay.back-closes` on s21: tally's shortcut list is a native modal dialog, which Escape and Android back already close

**frequency**
- `feedback.selection-glide` on s10: tally's side nav is on every page and changes page on click; a glide there would play on every navigation
- `nav.cross-document-transitions` on s0: tally's side nav switches pages constantly; the gate allows no motion on that surface

**no-surface**
- `feedback.icon-morph` on s1: tally's Account button is a text label, not a menu icon
- `ai.reasoning-disclosure` on s57: tally's assistant streams no reasoning, only the answer
- `overlay.speed-dial` on s2: tally creates one kind of thing on the Tasks page, a task, with a labelled Add task button
- `form.draft-recovery-guard`: Named in survey v30, but no surface of the kind it needs was found or added.

**conflict**
- `gesture.hold-to-confirm` on s3: deleting a task in tally is reversible (a restore endpoint exists), so it takes Undo, not a stronger guard
- `gesture.slide-to-confirm` on s3: deleting a task in tally is reversible; Undo replaces the confirm rather than a slide
- `form.save-status` on s44: tally's Settings save result is moved onto the Save button by feedback.confirm-on-control; a second status near it would repeat it
- `form.paste-friendly` on s43: paste cleanup for tally's authenticator code is part of the form.otp row; nothing on other fields blocks paste
- `form.forgiving-formats` on s43: stripping spaces from tally's pasted authenticator code is covered by the form.otp row
- `nav.back-restores` on s0: in tally, Back restoring the task filter is the nav.url-as-state row; the pages are static HTML already bfcache-eligible
- `nav.remember-last-choice` on s0: tally's filter will live in the URL (nav.url-as-state); a stored default would make a shared or bookmarked Tasks link open differently per person
- `load.wait-ladder` on s24: tally's 1.5s task load is covered by the anti-flicker guard and matched skeleton rows already adopted
- `load.optimistic` on s26: tally's Add task takes the pending state instead: the server assigns the id and project, which the row needs before it can be ticked or deleted

**withdrawn**
- `load.interaction-budget` on s0: duplicates p12 on Add task
- `list.remove-collapse-undo` on s17: overlaps p26 on task delete

**refuted**
- `feedback.anti-flicker-guard` on s24: The measured tasks load is 1500 ms, which falls under the Avoid for loads always over about 1 s (show the placeholder at once), and p17's skeleton covers that load better.
- `feedback.confirm-on-control` on s39: settings.js already confirms in place: on success, say() writes 'Saved.' into the #status line directly under Save, inside the same form, so the toast-far-from-the-click problem in the Fit does not exist here.
- `list.keyboard-navigation` on s17: The task list is a short weekly checklist of native checkbox and Delete rows, not a triage queue, so a roving composite-widget mode adds behaviour people won't expect where Tab already works, and nothing here matches the Fit.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.hue-consistent-neutrals`, `surface.banding-avoidance`, `layout.container-queries`, `layout.logical-properties`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `ai.tool-call-card`, `ai.plan-approve`, `ai.progress-trace`, `ai.regenerate-branch`, `ai.edit-resend`, `ai.memory-controls`, `start.permission-priming`, `table.differences-only`, `load.long-job-survives`, `load.degraded-partial`, `nav.peek-split-view`, `overlay.side-panel-over-modal`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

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

- `type.line-height-by-size`: tally already sets h1 and h2 to line-height 1.15 and body to 1.5 (app.css:6, :14), which is the stepped form
- `type.tracking-by-size`: tally sets headings in system-ui, whose display cut already tightens, and has no uppercase labels to open up
- `type.text-box-trim`: tally's button labels in system-ui sit centred in the screenshots; nothing to correct
- `type.stable-weight`: tally's side nav bolds the current page but each item is its own fixed-width line, so nothing shifts; the filter tabs already use a gliding pill, not weight
- `surface.alpha-borders`: tally's --line token is already rgb(0 0 0 / 0.12) and rgb(255 255 255 / 0.12) in dark (app.css:3, :9); borders are translucent today
- `surface.overscroll-canvas-match`: tally's sticky header and page share --bg (app.css:12, :17), which the block's Avoid excludes
- `gesture.keyboard-avoidance`: tally's New task field sits near the top of the Tasks page on mobile, where the browser's own scroll-into-view keeps it visible
- `nav.prerender-on-intent`: tally's four pages are small static HTML files from the same server with one small API call each; there is no slow navigation to hide
- `feedback.shake-on-error`: tally's authenticator code field is not validated at all, so there is no refused input to shake
- `list.empty-transition`: tally's lists hold a handful of tasks and the teaching empty state already replaces the last row; a sequenced animation adds little
- `list.partial-update`: tally filters its task list in memory with no request, so there is no wait to dim through
- `ai.smooth-stream`: tally's assistant already receives one word every 120ms (server.mjs:37), an even cadence
- `ai.stick-to-bottom`: tally's assistant answers are a sentence or two in a box that never scrolls
- `overlay.search-expand`: tally's search is already a visible field in the header; its problem is that it does nothing, not how it opens
- `surface.press-elevation`: tally's buttons already scale to 0.97 on press with a hover fill (app.css:27-30)
- `surface.scrollability-hints`: tally's Projects table box already cuts a row in half at its bottom edge, which shows more rows follow
- `form.autosave-vs-explicit`: tally's Settings is one short form with one Save changes button, which is already the section-explicit model
- `form.smart-defaults`: tally's new-task form has one title field; there is no project or hours choice to default
- `table.saved-views`: tally's Projects table has no filters or sort to save
- `table.columns-persisted`: tally's Projects table has four columns that all fit
- `table.inline-edit`: tally's Projects table is a read-only rollup of logged hours; nothing there is edited
- `table.density-toggle`: tally's Projects table is already compact at 0.45rem cell padding and has 30 rows
- `table.virtualise-findable`: tally's Projects table has 30 rows; nothing to virtualise
- `table.paging-model`: tally's 30 projects fit one scroll box with totals below; paging would split the totals from the rows
- `table.mobile-labels`: on the mobile screenshot tally's Projects table keeps all four labelled columns in its scroll box; the squeeze comes from the 200px sidebar, handled by the responsive nav row
- `viz.comparison-context`: tally's project totals have no target, budget or earlier period in the data to compare against
- `start.sample-data`: tally is a team tool whose task and project data comes from the team; there is no first-run state to seed
- `start.contextual-tips`: tally has four plain pages and a teaching empty state already; nothing needs a tip
- `search.autocomplete`: tally's header search has no handler at all, so there is nothing to autocomplete
- `search.recents`: tally's header search does not run, so there are no recent searches
- `search.scope`: tally's header search does not run; its placeholder already names tasks as the scope
- `search.typo-tolerance`: tally's header search does not run
- `search.settings`: tally's Settings is four fields on one page
- `undo.tiered-guard`: tally has one destructive action, deleting a task, which is restorable and so tier 1
- `status.offline-queue`: tally is an online team tool with no cache or service worker; its write failures already roll back with a message
- `status.activity-history`: tally's API has no history data; the Activity feed is fixed text in index.html
- `ai.uncertainty`: tally's assistant answers from the team's own task data; there is no outside source to be unsure of
- `ai.disclosure`: tally's assistant lives on its own page titled Assistant, and its answers are not written into tasks or projects
- `kbd.command-palette`: tally has four pages in a side nav and two shortcuts; a palette would index almost nothing
- `nav.recents-pins`: tally has four fixed pages and no records to open, so nothing to pin

## Coverage

- Screens: u1 http://127.0.0.1:5101/index.html (driven), u2 http://127.0.0.1:5101/projects.html (driven), u3 http://127.0.0.1:5101/settings.html (driven), u4 http://127.0.0.1:5101/assistant.html (driven), u5 http://127.0.0.1:5101/index.html?filter=all (driven), u6 http://127.0.0.1:5101/index.html?filter=open (driven), u7 http://127.0.0.1:5101/index.html?filter=done (driven)
- Packets answered: 12; skipped: signature: no candidates
- Changed by the reviewer: s7 frequency occasional → frequent (ticking tasks done is the main daily action on the Tasks list); s64 frequency occasional → frequent (same task checkbox on the All filter); s90 frequency occasional → frequent (same task checkbox on the Open filter); s116 frequency occasional → frequent (same task checkbox on the Done filter); s8 frequency occasional → frequent (adding tasks is the second core action, done several times a day); s6 frequency occasional → frequent (new-task field is used every time a task is added); s6 trigger pointer → both (N shortcut in app.js focuses it); s5 trigger pointer → both (/ shortcut in app.js focuses search); s9 frequency occasional → frequent (filter tabs are switched on most visits to the task list); s17 frequency occasional → frequent (the task list is the home screen, seen on every visit); s11 frequency occasional → constant (sticky header is on screen on every page); s10 frequency occasional → constant (side nav is on every page); profile register balanced → utilitarian (set in the profile step)
- Assumptions: Nobody to ask; profile inferred from source and screenshots. Register set to utilitarian: a daily work tool with dense tables and lists, no brand expression. subscription trait dropped: the cited line public/index.html:49 is activity feed text, no billing exists. No product owner input on what is ruled out; nothing declined.
- Scouting: skipped (--offline). Refute pass: {"stands":28,"falls":3,"unsure":0}.
- Requests held and aborted while probing: 9

## Offer

- Build first: list.no-dead-zones (s17). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
