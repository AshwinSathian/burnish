# burnish report: Tasks · tally

Reviewed 2026-12-20 · 7 screen(s) · 130 surfaces · burnish 1

## Where it stands

tally is already polished: of 89 candidate patterns most were present or rejected. Eight upgrades survive, all small and none with signature motion: format project hours and cost with Intl and one decimal count, make each task title part of its done checkbox's label, give the Projects table the same matched skeleton as Tasks, replace the first-use empty message shown under an empty Open or Done filter, add a Settings switch for the N, / and ? shortcuts, let the shortcuts dialog close on a backdrop click, size the projects scroller so a partial row shows there is more, and render the last task list at once on return visits.

Already there: 13 foundation, 10 feel, 16 flow, 0 signature.

First three moves: **i18n.locale-format** (s32); **list.no-dead-zones** (s16); **load.skeleton-layout-true** (s35).

## House rules

- **motion.** tally's motion stays on the three existing moves (filter pill, row collapse, Activity disclosure) and comes from --dur-1, --dur-2 and --ease-out; nothing on the done checkbox, the Open hours figure or keyboard-opened dialogs moves. *(from r13, r14, r20, r53, p5)*
- **feedback and messages.** Feedback goes inline: errors beside the list or table with Try again, confirmations in the one status region, never a toast; an empty message must say why it is empty. *(from r11, r12, p6)*
- **forms.** tally's forms keep submit enabled, validate on blur only where a value can be wrong, and keep autocomplete tokens on every account field; the new-task form stays a single title field. *(from r41, r42, r43)*
- **lists and data.** Numbers in tally use tabular figures and one locale-aware formatter with a fixed decimal count per unit; task rows give the done action the largest target in the row. *(from a3, p1, p2, r36, r38, r39)*
- **navigation and state.** View state lives in the URL and navigation uses real links; no saved views, recents or palette until tally has more than its four screens. *(from r35, r48, r51)*
- **loading.** Every 1 s-plus wait in tally shows a layout-matched static skeleton, and a revisited screen shows its last data before refreshing in place. *(from p4, p8, r10)*
- **keyboard.** Single-key shortcuts are printed where the action lives and can be turned off in Settings; keyboard paths never animate. *(from p7, r20, r49)*
- **emphasis.** tally spends no signature flourish: the green accent marks only primary submit buttons, and no magnetic, burst or glow effects are added. *(from r52, r53)*

## Roadmap

### 1. Dates, numbers and money formatted for the reader's locale · adopt
- What: `i18n.locale-format`, form `intl-formatters` [none]
- Where: [public/projects.html:28](public/projects.html#L28) (u2 #sum-cost)
- Because: tally's Projects screen prints cost as a bare 169315.95 and hours as 592.5 with no grouping, and task rows show hours to two decimals while the table uses one; people reading a team's project costs need grouped, consistently formatted figures in their own locale.
- Evidence: s32.tabular, s31.tabular, s33.rows, p.audience
- Cost: effort S; a11y: 3.1.1: html lang is already en; formatted values read correctly; risk: the currency is not shown anywhere, so currency style waits on knowing the account's currency; until then grouped decimals only
- Grade: V · tier foundation
- Verify: Projects table Cost and the Totals line read 169,315.95 in en-US and 169.315,95 in de-DE; hours use the same decimal count on Tasks and Projects.

### 2. No dead zones between rows and menu items · adapt
- What: `list.no-dead-zones`, form `label-hit` [none], adapted: the label wraps only the checkbox and the task title, not the whole row, because each row also holds the hours figure and a Delete button that must keep their own targets
- Where: [public/index.html:43](public/index.html#L43) (u1 #tasks)
- Because: in tally's task list the checkbox is the only hit target for marking a task done, a 13 px box at the row's left edge, while the title beside it is a plain span; making the title part of the label gives the most repeated action in tally a larger target.
- Evidence: s16.count_in_container, p.input
- Cost: effort S; a11y: 2.5.8 targets grow; the existing aria-label Done: <title> moves to the label text; risk: a click on the title to select or copy text now toggles the task
- Grade: C · tier foundation
- Verify: Clicking a task title toggles its checkbox and sends one PATCH; clicking Delete or the hours figure does not toggle.

### 3. Skeletons that match the content, handed off in place · adopt
- What: `load.skeleton-layout-true`, form `static-matched` [none]
- Where: [public/projects.html:35](public/projects.html#L35) (u2 body)
- Because: tally's Projects screen waits 1.5 s for /api/projects with no placeholder while the Tasks screen shows matched skeleton rows; the projects table has a fixed four-column layout, so static rows in the same geometry make the two screens load the same way.
- Evidence: s35.skeleton, s35.load_ms, s33.rows
- Cost: effort S; a11y: aria-busy on the table region while loading, as the task list already does; risk: the skeleton must reuse the task list's .skeleton styles so it does not add a second look
- Grade: V · tier feel
- Verify: Throttle /api/projects: the table area shows header plus placeholder rows of the real row height, and the loaded table replaces them with no layout shift (CLS 0).

### 4. Backdrop click closes read-only modals · adopt
- What: `overlay.dialog-light-dismiss`, form `closedby-any` [none]
- Where: [public/app.js:5](public/app.js#L5) (u1 #keys)
- Because: tally's Keyboard shortcuts dialog is read-only (three key hints and a Close button), so a click outside should close it the way tally's Account popover already light-dismisses.
- Evidence: p.input, p.traits
- Cost: effort S; a11y: Escape and the visible Close button stay; no typed input can be lost; risk: closedby is unsupported in older Safari, where only Escape and Close work, which is today's behaviour
- Grade: V · tier feel · support: dialog-closedby Baseline newly available 2026-12-14 (Chrome 2025-03-04, Firefox 2025-07-22, Safari 2026-12-14), checked 2026-12-20 on websta
- Verify: Open the shortcuts dialog with ?, click the backdrop: it closes and focus returns to where it was; Escape and Close still work.

### 5. Edge hints only where more content is · adopt
- What: `surface.scrollability-hints`, form `edge-shadow` [micro]
- Where: u2 main > div
- Because: tally's Projects table holds 30 rows in an inner scroller that shows about 10 on a desktop screen; with overlay scrollbars on macOS nothing says 20 more projects sit below Project 10, right above the Totals line.
- Evidence: s34.contained, s33.rows
- Cost: effort S; a11y: 1.4.11 not relied on: the cut-off row stays the main cue; the scroller keeps keyboard focus; risk: scroll-state queries are Chromium-only; elsewhere no shadow shows, as today
- Grade: V · tier feel · support: container scroll-state queries limited (Chrome 144); scroll-driven animations newly available 2026-10-27; checked 2026-12-20 on webstatus.de
- Verify: On Projects, a bottom shadow shows over the table at load, disappears at the last row, and a top shadow appears under the frozen header once scrolled.

### 6. Single-key shortcuts can be turned off · adopt
- What: `kbd.single-key-off-switch`, form `settings-toggle` [none]
- Where: product
- Because: tally's N, / and ? are single-character shortcuts bound on every Tasks view; tally already has a Settings screen with an account form, so a Character key shortcuts on/off switch there lets speech-input users and anyone who triggers them by accident turn them off.
- Evidence: s0.shortcuts, s0.shortcut_help, p.input
- Cost: effort S; a11y: meets WCAG 2.1.4 Character Key Shortcuts; risk: the setting must be read before the key listener registers on every page
- Grade: V · tier flow
- Verify: Turn the setting off on Settings, go to Tasks, press N, / and ?: nothing happens; turn it on: each works again; the shortcut list says the setting exists.

### 7. Show cached data, refresh in the background, say so · adopt
- What: `load.stale-while-revalidate`, form `quiet-refresh` [none]
- Where: [public/index.html:43](public/index.html#L43) (u1 #tasks)
- Because: each move between tally's Tasks and Projects screens is a full page load that blanks the list behind a 1.5 s skeleton, though people go back and forth all day; rendering the last task list at once and refreshing in place keeps the week's tasks on screen.
- Evidence: s23.load_ms, s23.skeleton, p.frequency
- Cost: effort M; a11y: aria-busy on the list while refreshing; no announcement unless rows change; risk: the cache must be updated by tally's own ticks, adds and deletes, or a return visit shows a task undone that the person just ticked; teammates' changes appear up to 1.5 s late
- Grade: V · tier flow
- Verify: Load Tasks, tick a task, go to Projects and back: the list renders at once with the tick kept, a small updating mark shows, and fresh rows replace it in place with no layout shift.

## Off catalogue

### 1. A filtered list that comes up empty says which filter emptied it and offers the  · adopt
- What: A filtered list that comes up empty says which filter emptied it and offers the way back to the unfiltered list, instead of showing the first-use empty state.
- Where: [public/index.html:43](public/index.html#L43) (u1 #tasks)
- Because: tally's task list shows the same first-use message, 'Nothing here yet. Tasks you add appear in this list.', whenever the rendered list is empty, so a person who has ticked off every open task and views Open is told they have no tasks and offered Add your first task, which is wrong for a team that just finished its week's work.
- Evidence: s16.empty_state, s16.state_in_url, p.audience
- Cost: effort S; a11y: the new message goes in the existing status region so the change is announced; risk: two empty messages to keep worded consistently
- Grade: J · tier flow
- Verify: Tick every open task, choose Open: the list says No open tasks with a Show all tasks link that switches to ?filter=all; delete every task under All: the first-use message shows.

- Avoid when: Lists that are empty with no filter applied, which keep the first-use empty state; adding a create button to the filtered message.

## Already there

- `type.line-height-by-size` on s12 (p.purpose, s12.balanced)
- `type.balance-pretty` on s12 (s12.balanced, s29.balanced)
- `type.tabular-nums` on s13 (s13.tabular, s13.live, s33.tabular, s33.rows)
- `type.stable-weight` on s9 (s9.selection_indicator, s9.count_in_container)
- `layout.anchor-offset` on s11 (s0.anchor_offset, s11.sticky)
- `layout.input-capability-queries` on s0 (s0.hover_gated, s0.hover_rules)
- `overlay.find-in-page-collapsed` on s18 (s18.height_animated, p.purpose)
- `surface.color-scheme` on s0 (s0.color_scheme, s0.dark_theme)
- `surface.theme-color-chrome` on s0 (s0.theme_color, s0.color_scheme)
- `motion.tokens` on s0 (s0.motion_tokens, s0.motion_count)
- `motion.reduced-motion-complete` on s0 (s0.reduced_motion, s0.motion_count)
- `load.reserve-space` on s15 (s15.reserved_space)
- `scroll.contain-inner` on s17 (s17.contained, s34.contained)
- `feedback.press-scale` on s2 (s2.press_feedback, s2.transition, s3.press_feedback, s37.press_feedback)
- `feedback.instant-pending` on s25 (s25.pending_state, s47.pending_state)
- `feedback.instant-pending` on s24 (s24.optimistic, s24.pending_state)
- `feedback.copied-in-place` on s4 (s4.copied_feedback)
- `feedback.selection-glide` on s9 (s9.selection_indicator, s9.count_in_container)
- `list.remove-collapse-undo` on s16 (s16.row_removal, s3.restore_path)
- `motion.height-auto` on s18 (s18.height_animated)
- `overlay.origin-aware` on s19 (s19.origin)
- `load.skeleton-layout-true` on s23 (s23.skeleton, s23.load_ms)
- `surface.scroll-edge-shade` on s11 (s11.edge_shade, s11.sticky)
- `start.teaching-empty` on s16 (s16.empty_state)
- `table.frozen-header-id` on s33 (s33.frozen_header, s33.rows)
- `form.validation-timing` on s42 (s42.validates_on)
- `form.submit-stays-enabled` on s8 (s8.disabled_until_valid, s42.disabled_until_valid, s50.disabled_until_valid)
- `form.paste-friendly` on s41 (s41.otp_ready, s41.autocomplete_missing, s39.autocomplete_missing)
- `form.otp` on s41 (s41.otp_ready)
- `form.autocomplete-tokens` on s38 (s38.autocomplete_missing, s39.autocomplete_missing, s40.autocomplete_missing, s41.autocomplete_missing)
- `overlay.message-routing` on s21 (s21.error_retry, s21.error_generic, s36.error_retry, s0.toast_count)
- `undo.instead-of-confirm` on s3 (s3.confirm, s3.restore_path)
- `status.recoverable-error` on s21 (s21.error_generic, s21.error_retry, s36.error_retry)
- `kbd.shortcut-hints` on s0 (s0.shortcuts, s0.shortcut_help)
- `load.wait-ladder` on s23 (s23.load_ms, s23.skeleton)
- `load.optimistic` on s24 (s24.optimistic, s24.pending_state)
- `nav.url-as-state` on s9 (s9.state_in_url, s16.state_in_url)
- `nav.real-links` on s10 (s10.is_anchor)
- `ai.streaming-stop` on s55 (s55.stream_stop)

## Considered and rejected

**evidence-thin**
- `type.hierarchy-roles` on s12: tally's screenshots show one h1 per screen, a smaller Totals h2 on Projects and body text at one size, so no two roles compete for first stop on the task list, projects table, settings or assistant.
- `type.tracking-by-size` on s12: tally's headings are set in the system UI face, which carries its own optical tracking, and the app has no uppercase labels that would need opened spacing.
- `type.text-box-trim` on s2: in tally's screenshots the Add task, Delete and Account labels sit optically centred in their buttons, so trimming would correct nothing visible.
- `list.no-dead-zones` on s19: tally's Account menu has two items and nothing measured shows a gap between them.
- `feedback.anti-flicker-guard` on s23: tally's task and project loads measured 1500 ms, always past 1 s, where the pattern says show the skeleton at once; a show-delay would only add dead time.
- `ai.smooth-stream` on s55: nothing measured shows tally's assistant answers arriving in uneven bursts, and the --offline run did not capture a stream.
- `motion.stage-focus-dim` on s20: tally's only modal is the short shortcuts list and nothing measured shows its backdrop missing or too faint.
- `surface.scrollability-hints` on s17: tally's Activity feed is seven short lines inside a disclosure people open on purpose; nothing measured shows it clipping.
- `search.zero-results` on s5: the --offline run did not exercise tally header search with a query that matches nothing, so its zero-result state was not seen.
- `list.keyboard-navigation` on s16: tally's weekly task list measured four rows; Tab already reaches each checkbox, so a roving cursor adds a mode for little gain until weekly lists run long.
- `table.inline-edit` on s33: tally's projects table shows totals rolled up from logged task hours, not values people edit one at a time.
- `table.mobile-labels` on s33: in tally's mobile screenshot the four project columns still fit with their header pinned, so every value keeps its label.
- `form.focus-first-error` on s42: tally's account form has four fields that fit on one screen and validates each on blur; nothing measured shows focus left stranded on submit.
- `kbd.layout-aware` on s0: nothing in tally names a European audience for whom / and ? need extra modifiers, and N is a letter that already matches by key.

**cost-exceeds-gain**
- `type.stable-weight` on s10: tally's sidebar bolds the current page, but it is a vertical list with each link on its own line, so the weight change pushes no neighbour.
- `overlay.invoker-commands` on s20: tally's Keyboard shortcuts dialog also opens from the ? key, so app.js must keep its open handler anyway, and the Close button already uses a method=dialog form; declarative commandfor saves no script here.
- `surface.image-edge-outline` on s15: tally's team illustration has its own mint background that already separates it from the cream page, which the pattern's Avoid exempts.
- `feedback.confirm-on-control` on s37: tally's settings form already says Saved. in a status region directly under the form, close to the Save changes button.
- `feedback.number-roll` on s13: tally's Open hours figure changes each time a task is ticked, a frequent action, and the struck-through row already shows what moved; rolling digits would be motion on the core verb for no added information.
- `list.empty-transition` on s16: in tally ticking a task keeps it in the All list struck through, so the list only empties by deleting every task, which is not the goal of a session.
- `overlay.search-expand` on s5: tally's header has room for the full search field, which is already always visible and reachable with /; collapsing it into a button would add a step.
- `start.contextual-tips` on s0: tally is a small task list whose shortcuts are already printed in place (the N key beside New task, ? in the Account menu); a tip layer would interrupt a screen people use daily.
- `search.autocomplete` on s5: tally's search covers one week's task list, a few dozen items at most, which is faster to filter in place than to suggest.
- `search.recents` on s5: tally's search filters the visible weekly task list, where the list is already the memory and queries rarely repeat.
- `search.scope` on s5: tally's search covers one kind of record and its placeholder already says Search tasks.
- `search.typo-tolerance` on s5: tally's search runs over a handful of task titles the team wrote this week, where near-miss matching would surface most of the list.
- `table.paging-model` on s33: tally's projects table holds 30 rows, all loaded at once with totals below; paging would split the totals from the rows they sum.
- `undo.soft-delete` on s3: tally's tasks are short-lived weekly items with an immediate Undo; a Trash view would be a second screen for little that is lost.
- `kbd.command-palette` on s0: tally has four screens and a handful of actions, well under the roughly 15 where a palette pays off; N, / and ? already reach the main ones.

**conflict**
- `overlay.anchor-positioning` on s19: tally's one floating element, the Account menu, already opens origin-aware from its trigger; CSS flips would not move its transform-origin, and the menu sits at the top-right where flipping is not needed.
- `gesture.hold-to-confirm` on s3: tally's task Delete is reversible through Undo, and undo beats a timed guard on a routine delete in a daily tool.
- `gesture.slide-to-confirm` on s3: tally is pointer and keyboard first and its task Delete already has Undo; a drag gesture would fail WCAG 2.5.7 and protect nothing.
- `start.sample-data` on s0: tally is a shared team task list with hours and cost per project, so sample tasks would show in teammates' lists and in the project totals.
- `status.offline-queue` on s0: tally's task list is shared by a team, so queued offline ticks and deletes would often collide with teammates' changes, and no conflict handling exists.
- `load.optimistic` on s25: a new task in tally is seen by the whole team and gets its id from the server, so Add task keeps its on-click pending state rather than showing a row that may not exist.

**no-surface**
- `overlay.find-in-page-collapsed` on s9: tally's All/Open/Done tabs are URL filters over one task list, not hidden text panels, so there is nothing collapsed for find to reach.
- `feedback.confirm-on-control` on s2: on tally's Tasks screen the new row appearing in the list is the confirmation for Add task, and on the Assistant the streamed answer confirms Ask.
- `ai.stick-to-bottom` on s55: tally's Assistant shows one answer box under one question, not a growing conversation log, so there is no bottom to follow.
- `ai.reasoning-disclosure` on s55: tally's assistant shows no reasoning output, only the answer to a question about the week's hours.
- `load.blur-up` on s15: tally's team image is a small SVG illustration with reserved size, which the pattern's Avoid excludes.
- `table.saved-views` on s33: tally's projects table has no filters or sort to save; the Tasks filter is already in the URL.
- `table.columns-persisted` on s33: tally's projects table has four fixed columns: project, owner, hours, cost.
- `form.validation-timing` on s8: tally's new-task form has one free-text title field with no wrong answer beyond empty, which submit already reports.
- `form.smart-defaults` on s8: tally's new-task form asks only for a title, which has no likely default.
- `undo.tiered-guard` on s3: the only destructive action seen in tally is deleting one task, which Undo already covers; there is no serious or catastrophic tier to guard.
- `nav.recents-pins` on s0: tally's navigation is four fixed screens with no records to open, so there is nothing to keep recent.

**frequency**
- `feedback.selection-glide` on s10: tally's sidebar is on every screen and each link is a full page load, so a gliding indicator would run on a constant surface and could not carry across navigation anyway.
- `motion.top-layer-enter-exit` on s20: tally's Keyboard shortcuts dialog is opened by the ? key as well as the menu, and keyboard-reached surfaces take no motion.
- `fl.particle-burst` on s7: ticking a task done is tally's most repeated action, so a burst per tick is ruled out; the milestone form (last open task cleared) was weighed and declined too, because in tally clearing the week's open tasks already shows as Open hours dropping to 0.00 and every row struck through, and a team hours tool gains nothing from spending its one flourish there. No core-verb moment in tally takes a signature.

**native-does-it**
- `list.partial-update` on s16: tally's All/Open/Done filter re-renders the task list client-side from data already loaded, with pushState, so the swap is instant and any pending style would only flicker.
- `overlay.back-closes` on s20: tally's shortcuts list is a small modal dialog that Escape and the Android back gesture already close through the native dialog, and nobody deep-links to it.

**register**
- `table.density-toggle` on s33: tally's projects table is 30 rows and four columns in a balanced register; density is a design decision here, not a user setting.
- `fl.magnetic-button` on s2: tally's Add task button is an app control people return to all day beside the title field, where a drifting button would fight their aim; magnetism belongs on a once-a-visit marketing CTA.

## Ruled out by profile

None.

## Scouted this run

Skipped: --offline.

## Fix first

Nothing seen in passing. burnish does not review defects; loupe does.

## Worth checking

- `type.hierarchy-roles`: tally's screenshots show one h1 per screen, a smaller Totals h2 on Projects and body text at one size, so no two roles compete for first stop on the task list, projects table, settings or assistant.
- `type.tracking-by-size`: tally's headings are set in the system UI face, which carries its own optical tracking, and the app has no uppercase labels that would need opened spacing.
- `type.text-box-trim`: in tally's screenshots the Add task, Delete and Account labels sit optically centred in their buttons, so trimming would correct nothing visible.
- `list.no-dead-zones`: tally's Account menu has two items and nothing measured shows a gap between them.
- `feedback.anti-flicker-guard`: tally's task and project loads measured 1500 ms, always past 1 s, where the pattern says show the skeleton at once; a show-delay would only add dead time.
- `ai.smooth-stream`: nothing measured shows tally's assistant answers arriving in uneven bursts, and the --offline run did not capture a stream.
- `motion.stage-focus-dim`: tally's only modal is the short shortcuts list and nothing measured shows its backdrop missing or too faint.
- `surface.scrollability-hints`: tally's Activity feed is seven short lines inside a disclosure people open on purpose; nothing measured shows it clipping.
- `search.zero-results`: the --offline run did not exercise tally header search with a query that matches nothing, so its zero-result state was not seen.
- `list.keyboard-navigation`: tally's weekly task list measured four rows; Tab already reaches each checkbox, so a roving cursor adds a mode for little gain until weekly lists run long.
- `table.inline-edit`: tally's projects table shows totals rolled up from logged task hours, not values people edit one at a time.
- `table.mobile-labels`: in tally's mobile screenshot the four project columns still fit with their header pinned, so every value keeps its label.
- `form.focus-first-error`: tally's account form has four fields that fit on one screen and validates each on blur; nothing measured shows focus left stranded on submit.
- `kbd.layout-aware`: nothing in tally names a European audience for whom / and ? need extra modifiers, and N is a letter that already matches by key.

## Coverage

- Screens: u1 http://127.0.0.1:4931/index.html (driven), u2 http://127.0.0.1:4931/projects.html (driven), u3 http://127.0.0.1:4931/settings.html (driven), u4 http://127.0.0.1:4931/assistant.html (driven), u5 http://127.0.0.1:4931/index.html?filter=all (driven), u6 http://127.0.0.1:4931/index.html?filter=open (driven), u7 http://127.0.0.1:4931/index.html?filter=done (driven)
- Packets answered: 7
- Changed by the reviewer: s7 frequency occasional → frequent (ticking a task done in tally's weekly task list is the action people repeat many times a day); s8 frequency occasional → frequent (the new-task form on tally's Tasks screen is used every time work is logged); s8 trigger pointer → both (the New task label shows an N shortcut key, so tally reaches this form from the keyboard too); s16 frequency occasional → frequent (tally's task list is the home screen people return to all day); s10 frequency occasional → constant (tally's sidebar nav is on every screen); s11 frequency occasional → constant (tally's sticky header stays visible on every screen while scrolling)
- Assumptions: No .burnish.md and nobody to ask: purpose and audience inferred from page titles, headings and the task/project data in screenshots Register kept balanced: plain, dense work tool with one green accent; no reason to go expressive Core verbs are adding and completing tasks; projects table and assistant are secondary read surfaces subscription trait kept as the engine detected it, though no billing UI was seen
- Scouting: skipped (--offline). Refute pass: not run.
- Requests held and aborted while probing: 13

## Offer

- Build first: i18n.locale-format (s32). Each roadmap row is a slice that ships and checks alone.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
