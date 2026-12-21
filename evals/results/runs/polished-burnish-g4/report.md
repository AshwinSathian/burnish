# burnish report: Tasks · tally

Reviewed 2026-12-21 · 7 screen(s) · 169 surfaces · burnish 1

## Where it stands

*1 surface(s) were stated by the reviewer, not detected.*

tally is already a carefully built daily task tool: optimistic writes with rollback, undoable delete with a 30-day trash, cache-first loading, URL state, scoped shortcuts with an off switch, and motion gated by input and reduced motion. Most catalogued patterns were found present. Six small upgrades survive: a keyboard row cursor so the core verb (ticking tasks) runs without thirty Tabs, dropping the bold weight that shifts the mobile nav, delaying the 'Updating…' label so fast refreshes do not blink, keeping assistant follow-ups after the first answer, listing the tasks each assistant answer counted, and pretty wrapping on the settings paragraphs. Only the row cursor and the assistant sources are medium effort.

Already there: 22 foundation, 19 feel, 32 flow, 0 signature.

First three moves: **type.stable-weight** (s13); **type.balance-pretty** (s43); **list.keyboard-navigation** (s19).

## House rules

- **motion.** Keyboard paths in tally stay instant: any motion added to a row, list or overlay checks the still() test in tasks.js (keyboard last used or reduced motion) and skips. New motion goes only on pointer paths, from --dur-* and --ease-* tokens. *(from p4, p2)*
- **feedback and messages.** Results are confirmed where they happen (the row, the button, the #status line), never in a toast; failures say what was kept and offer Try again. *(from p3, p6)* Check this rule: p3 fell in the refute pass.
- **forms.** One save model per form: settings save explicitly as a whole; task title, tick and rename apply at once with rollback. *(from p1)*
- **lists and data.** Delete stays undoable (Undo in place, 30-day Recently deleted); no confirm dialogs or hold/slide guards on task actions, and no tiered guard until tally has an irreversible action. *(from r60, p4)*
- **navigation and state.** View state that someone would share (filter, query) lives in the URL; remembered choices never override an explicit link. *(from p4)*
- **loading.** Show the cached task list first; an indicator appears only when a refresh is slow enough to notice, and never blinks on a fast reply. *(from p3)* Check this rule: p3 fell in the refute pass.
- **keyboard.** Every new single-letter key is scoped to a focused list or obeys the Single-key shortcuts setting, and is listed in the ? dialog in the same change. *(from p4)*
- **emphasis.** Selection and state are shown by shape and colour tokens, not weight changes; the completion burst on the last open task is tally's only flourish and no second one is added. *(from p2, p1)*

## Roadmap

### 1. Selection without a weight change · adopt
- What: `type.stable-weight`, form `indicator` [none]
- Where: [public/assistant.html:26](public/assistant.html#L26) (u1 nav)
- Because: tally's side nav marks the current page with both a --surface pill and font-weight 600; on the 390px screenshot the nav is a horizontal row of four links, so bolding the current one widens it and shifts its siblings between pages. The pill alone already carries the selection.
- Evidence: s13.count_in_container, p.register
- Cost: effort S; a11y: 1.4.1 kept: the pill background plus aria-current mark the page, not colour alone; risk: the current page reads slightly quieter on desktop
- Grade: C · tier foundation · refute: stands
- Verify: Navigate Tasks to Projects to Settings at 390px; the x position of each nav label is identical on every page.

### 2. Balanced headings, pretty paragraphs · adopt
- What: `type.balance-pretty`, form `prose-pretty` [none]
- Where: u2 section > p
- Because: The settings Your data paragraph and the shortcut hint in tally's settings screenshot wrap at a 360px column and can end on one word; pretty on these few short paragraphs costs nothing.
- Evidence: s43.balanced, p.purpose
- Cost: effort S; a11y: none, static layout; risk: none; unsupported browsers wrap normally
- Grade: V · tier foundation · support: text-wrap: pretty limited (Chrome 117, Safari 26, no Firefox); balance widely available; checked 2026-12-20 on webstatus.dev; fallback: norm · refute: stands
- Verify: At 1440 and 390 px, the settings Your data paragraph and the Single-key shortcuts hint have no single-word last line in Chrome and Safari.

### 3. Arrow-key cursor through lists · adapt
- What: `list.keyboard-navigation`, form `roving-cursor` [none], adapted: One tab stop for tally's task list with Up/Down (and j/k when single-key shortcuts are on) moving between rows; x or Space ticks the focused task done, Enter or F2 renames, Delete removes with the existing Undo. Rename and Delete stay as buttons for pointer. New keys join the ? dialog and obey the existing charKeys switch. No motion: the frequency gate keeps keyboard paths instant.
- Where: [public/app.js:20](public/app.js#L20) (u1 #tasks)
- Because: tally is ticked through daily and already invests in keys (N, /, ? with a help dialog and an off switch), but each task row is three tab stops (checkbox, Rename, Delete), so working down a list of ten tasks is thirty Tabs. A row cursor lets the core verb, completing a task, run from the keyboard alone.
- Evidence: s0.shortcuts, s0.shortcut_help, s19.count_in_container, p.frequency, p.core_verbs
- Cost: effort M; a11y: 2.1.4 kept via the existing Single-key shortcuts setting; 4.1.2 the list needs a composite role (grid) with row labels; 2.4.7 focused row must show a ring; risk: a composite widget changes what screen-reader users expect from a plain list; test with VoiceOver and NVDA
- Grade: V · tier flow · refute: stands
- Verify: Keyboard only: Tab lands on the first task row once, Down/Up move between rows, x ticks the focused task and focus stays on it, Delete removes it and Undo restores focus to it, Tab leaves the list in one press; with shortcuts off in Settings, j/k/x do nothing.

### 4. Prompt suggestions and follow-ups · adapt
- What: `ai.prompt-suggestions`, form `follow-ups` [none], adapted: After an answer completes, show the starters not yet asked as follow-ups under it instead of hiding the list for the rest of the visit.
- Where: [public/assistant.html:34](public/assistant.html#L34) (u4 #ask)
- Because: tally's assistant already opens with three starters in its own domain (open hours, open tasks, longest task), but hides them on the first ask and never brings them back, so after one answer the page offers only a blank field; the remaining starters are the natural next questions about the week.
- Evidence: p.audience, p.frequency, s77.count_in_container
- Cost: effort S; a11y: none; the list keeps its 'Suggested questions' label; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Click 'How many open hours are left?'; when the answer completes, the other two starters show below it and clicking one asks it.

### 5. Inline citations to the source passage · adapt
- What: `ai.citations`, form `sources-list` [none], adapted: Under each tally assistant answer, list the tasks the answer was computed from (title, project, hours), each linking to the task list filtered to it (/index.html?q=<title>). No model-written links: the list comes from the same task query the server ran.
- Where: [public/assistant.html:34](public/assistant.html#L34) (u4 #ask)
- Because: tally's assistant answers counts and totals about the team's own tasks ('3 tasks are open, with 5.25 hours left'); a person checking the week needs to see which tasks were counted, and the server already has that set when it builds the answer.
- Evidence: p.purpose, p.traits, s81.stream_stop
- Cost: effort M; a11y: 1.3.1 the list is a real list after the answer, announced once with the completed answer; risk: /api/ask must send the task ids it used as a final event; a free-form model answer later would need real retrieval to keep this honest
- Grade: C · tier flow · support: Scroll to Text Fragment (`#:~:text=`) is Baseline newly available (2024-10-01), checked 2026-12-20 on webstatus.dev; fallback: open the page · refute: stands
- Verify: Ask each of the three starter questions: every answer that states a count or total is followed by the tasks it counted, the number of links equals the count stated, and each link opens the task list filtered to that task.

## Off catalogue

None.

## Already there

- `motion.tokens` on s0 (s0.motion_tokens)
- `motion.reduced-motion-complete` on s0 (s0.reduced_motion)
- `scroll.contain-inner` on s21, s61, s102, s131, s160 (s21.contained, s61.contained, s102.contained, s131.contained, s160.contained)
- `surface.color-scheme` on s0 (s0.color_scheme)
- `surface.theme-color-chrome` on s0 (s0.theme_color)
- `type.tabular-nums` on s16, s60, s97, s126, s127, s155, s156 (s16.tabular, s60.tabular, s97.tabular, s126.tabular, s127.tabular, s155.tabular, s156.tabular)
- `layout.anchor-offset` on s14, s40, s57, s75, s95, s124, s153 (s14.anchor_offset, s40.anchor_offset, s57.anchor_offset, s75.anchor_offset, s95.anchor_offset, s124.anchor_offset, s153.anchor_offset)
- `layout.input-capability-queries` on s0 (s0.hover_gated)
- `type.hierarchy-roles` on s15 (p.register, s15.balanced)
- `type.line-height-by-size` on s15 (p.purpose, s15.balanced)
- `type.three-text-levels` on s43 (s0.dark_theme, p.register)
- `type.balance-pretty` on s15 (s15.balanced, s41.balanced)
- `overlay.anchor-positioning` on s23 (s23.origin, p.platforms)
- `overlay.invoker-commands` on s24 (p.platforms, p.purpose)
- `overlay.find-in-page-collapsed` on s22 (s22.height_animated, p.traits)
- `surface.alpha-borders` on s59 (s0.dark_theme, p.register)
- `surface.hue-consistent-neutrals` on s0 (s0.dark_theme, p.register)
- `surface.banding-avoidance` on s18 (s0.dark_theme, p.register)
- `i18n.locale-format` on s16 (s16.tabular, s16.live, p.traits)
- `list.no-dead-zones` on s19 (s19.count_in_container, p.input)
- `load.interaction-budget` on s0 (p.frequency, p.audience)
- `nav.prerender-on-intent` on s0 (p.platforms, p.purpose)
- `feedback.instant-pending` on s28, s29, s49, s109, s110, s138, s139, s167, s168 (s28.pending_state, s28.optimistic, s29.pending_state, s29.optimistic, s49.pending_state, s49.optimistic, s109.pending_state, s109.optimistic, s110.pending_state, s110.optimistic, s138.pending_state, s138.optimistic, s139.pending_state, s139.optimistic, s167.pending_state, s167.optimistic, s168.pending_state, s168.optimistic)
- `feedback.copied-in-place` on s5, s86, s115, s144 (s5.copied_feedback, s86.copied_feedback, s115.copied_feedback, s144.copied_feedback)
- `list.remove-collapse-undo` on s19, s100, s129, s158 (s19.row_removal, s100.row_removal, s129.row_removal, s158.row_removal)
- `motion.height-auto` on s22, s103, s132, s161 (s22.height_animated, s103.height_animated, s132.height_animated, s161.height_animated)
- `overlay.origin-aware` on s23, s44, s62, s78, s104, s133, s162 (s23.origin, s44.origin, s62.origin, s78.origin, s104.origin, s133.origin, s162.origin)
- `surface.scroll-edge-shade` on s14, s40, s57, s75, s95, s124, s153 (s14.edge_shade, s40.edge_shade, s57.edge_shade, s75.edge_shade, s95.edge_shade, s124.edge_shade, s153.edge_shade)
- `feedback.press-scale` on s2 (s2.press_feedback, s2.transition, s3.count_in_container)
- `feedback.confirm-on-control` on s31 (s31.transition, p.frequency)
- `feedback.selection-glide` on s169 (p.frequency, s13.count_in_container)
- `feedback.number-roll` on s16 (s16.live, s16.tabular, p.frequency)
- `motion.interruptible` on s22 (s22.height_animated, p.input)
- `motion.stage-focus-dim` on s24 (p.platforms, p.input)
- `ai.smooth-stream` on s81 (p.audience, p.purpose)
- `list.empty-transition` on s19 (s19.empty_state, s19.row_removal)
- `overlay.dialog-light-dismiss` on s24 (p.input, p.traits)
- `overlay.search-expand` on s9 (s9.shortcut, p.frequency)
- `surface.scrollability-hints` on s21 (s21.contained, s61.contained)
- `load.skeleton-layout-true` on s27 (s27.skeleton, s64.skeleton)
- `nav.cross-document-transitions` on s0 (s0.reduced_motion, s0.motion_tokens, p.frequency)
- `ai.streaming-stop` on s81 (s81.stream_stop)
- `start.teaching-empty` on s19, s100, s129, s158 (s19.empty_state, s100.empty_state, s129.empty_state, s158.empty_state)
- `form.submit-stays-enabled` on s12, s38, s73, s93, s122, s151 (s12.disabled_until_valid, s38.disabled_until_valid, s73.disabled_until_valid, s93.disabled_until_valid, s122.disabled_until_valid, s151.disabled_until_valid)
- `form.autocomplete-tokens` on s10, s11, s34, s35, s36, s37, s72, s91, s92, s120, s121, s149, s150 (s10.autocomplete_missing, s11.autocomplete_missing, s34.autocomplete_missing, s35.autocomplete_missing, s36.autocomplete_missing, s37.autocomplete_missing, s72.autocomplete_missing, s91.autocomplete_missing, s92.autocomplete_missing, s120.autocomplete_missing, s121.autocomplete_missing, s149.autocomplete_missing, s150.autocomplete_missing)
- `kbd.shortcut-hints` on s0 (s0.shortcut_help)
- `table.frozen-header-id` on s60 (s60.frozen_header)
- `nav.real-links` on s13, s39, s56, s74, s94, s123, s152 (s13.is_anchor, s39.is_anchor, s56.is_anchor, s74.is_anchor, s94.is_anchor, s123.is_anchor, s152.is_anchor)
- `overlay.message-routing` on s25, s26, s46, s48, s65, s80, s106, s107, s135, s136, s164, s165 (s25.toast_errors, s26.toast_errors, s46.toast_errors, s48.toast_errors, s65.toast_errors, s80.toast_errors, s106.toast_errors, s107.toast_errors, s135.toast_errors, s136.toast_errors, s164.toast_errors, s165.toast_errors)
- `undo.instead-of-confirm` on s4, s85, s114, s143 (s4.confirm, s4.restore_path, s85.confirm, s85.restore_path, s114.confirm, s114.restore_path, s143.confirm, s143.restore_path)
- `status.recoverable-error` on s25, s48, s65, s106, s135, s164 (s25.error_generic, s25.error_retry, s48.error_generic, s48.error_retry, s65.error_generic, s65.error_retry, s106.error_generic, s106.error_retry, s135.error_generic, s135.error_retry, s164.error_generic, s164.error_retry)
- `start.contextual-tips` on s0 (s19.empty_state, s0.shortcut_help)
- `search.scope` on s9 (s9.shortcut, p.audience)
- `search.zero-results` on s9 (s19.empty_state, p.purpose)
- `table.mobile-labels` on s60 (s60.frozen_header, s60.rows)
- `undo.soft-delete` on s4 (s4.restore_path, s4.confirm)
- `status.activity-history` on s0 (p.traits, p.audience)
- `form.validation-timing` on s38 (s38.validates_on, p.input)
- `form.focus-first-error` on s38 (s38.validates_on, p.input)
- `form.autosave-vs-explicit` on s38 (s49.pending_state, s49.optimistic)
- `form.paste-friendly` on s34 (s34.autocomplete_missing, s35.autocomplete_missing)
- `load.wait-ladder` on s27 (s27.skeleton, s27.load_ms, s47.skeleton)
- `load.optimistic` on s28 (s28.optimistic, s29.optimistic)
- `load.stale-while-revalidate` on s27 (s27.skeleton, s27.load_ms)
- `load.degraded-partial` on s0 (s25.error_retry, p.purpose)
- `nav.url-as-state` on s169 (p.traits, p.frequency)
- `nav.back-restores` on s0 (p.traits)
- `nav.remember-last-choice` on s0 (p.frequency, p.traits)
- `kbd.single-key-off-switch` on s0 (s0.shortcuts, s0.shortcut_help)
- `kbd.layout-aware` on s0 (s0.shortcuts, p.platforms)
- `pwa.install` on s0 (s0.theme_color, p.traits, p.frequency)
- `overlay.back-closes` on s24 (p.platforms, p.input)
- `trust.export` on s0 (p.traits, p.purpose)

## Considered and rejected

**native-does-it**
- `type.tracking-by-size` on s15: tally sets type in system-ui, which on Apple is SF with optical sizes; the h1 at about 30px already tightens, and the pattern's Avoid warns against double-counting.
- `gesture.keyboard-avoidance` on s10: On tally's 390px screenshots the new-task field sits about 330px from the top and the assistant question field about 180px, both with their button on the same row; the browser's own scroll-into-view keeps them above the keyboard and there is no fixed bottom bar.

**evidence-thin**
- `type.text-box-trim` on s2: tally's button labels (Add task, Delete, Save changes) sit optically centred in the screenshots with the system face; nothing to correct.
- `search.recents` on s9: tally searches are one-off lookups of a task title on a weekly list that turns over; nothing in the product suggests repeated queries, and the q parameter already survives Back.
- `table.inline-edit` on s60: tally's project hours and cost are roll-ups of logged work, not values edited one cell at a time; nothing on the page is editable today.
- `status.presence` on s0: tally's shared objects are one-line tasks edited for seconds; there is no long-lived document where knowing who else is viewing prevents duplicate work.
- `form.smart-defaults` on s12: tally's new-task form is one free-text title; project and hours are not chosen there, so there is no field to default.
- `pwa.badging` on s0: tally's list is every task across the projects a person follows, not tasks assigned to them; an icon count of the team's open tasks is a backlog the user does not own, which the pattern's Avoid names.
- `pwa.share-target` on s0: tally's tasks are short titles typed in place; nothing in the product shows tasks starting from links or text shared from other apps.

**cost-exceeds-gain**
- `layout.container-queries` on s0: tally's task row and table each live in one region only (main column), so a container wrapper would change nothing the 640px media query does not already handle.
- `layout.logical-properties` on s0: tally ships English UI strings only and no RTL locale is planned; a retrofit of app.css is work for no reader. New CSS already leans logical (margin-inline-start, float: inline-end).
- `motion.softer-exits` on s22: tally's Activity panel is reopened often to check who did what, which the pattern's Avoid names (a panel that will be recalled); the Account menu already exits faster with --dur-0 and --ease-in.
- `list.sort-rows-travel` on s60: tally's projects table rows hold no focus, selection or media, and focus stays on the header button through a sort; the travel form spends the utilitarian register's motion on a weekly review screen, and aria-sort already states the new order.
- `gesture.hold-to-confirm` on s4: Deleting a tally task is reversible twice over: an Undo appears in place and the task stays in Recently deleted for 30 days. A hold would add friction to a routine delete the pattern reserves for the irreversible.
- `gesture.slide-to-confirm` on s4: tally's task delete is undoable and used with pointer and keyboard; a drag gesture would need a tap path anyway (2.5.7) and guards nothing that Undo does not.
- `load.skeleton-layout-true` on s47: tally's settings form is three fields whose labels and inputs render at once; settings.js only fills values the user has not typed, so a skeleton would add a flash to a sub-second, rarely visited load.
- `search.autocomplete` on s9: tally's search filters a week's task list in place as you type; the set is a few dozen titles at most, which the pattern's Avoid says to filter, not suggest.
- `search.typo-tolerance` on s9: tally's matches update on every keystroke over a short visible list, so a typo shows at once and is fixed by the person; fuzzy ranking adds code for little.
- `table.saved-views` on s60: tally's projects table has one control, the sort; named views would wrap a single choice.
- `table.density-toggle` on s60: tally's projects table is a 30-row weekly review that already shows nine rows in its 420px box; a density setting is a choice nobody here needs.
- `table.virtualise-findable` on s60: tally's projects table holds 30 rows, under the 50-row threshold the pattern gives.
- `table.paging-model` on s60: tally shows all 30 projects in one scroll box with a sticky Total row; paging would split a set people read as one with its total.
- `ai.uncertainty` on s81: tally's assistant answers low-stakes questions computed from the team's own task list; hedging would be noise, and the sources list (ai.citations) gives people the check instead.
- `ai.disclosure` on s81: Answers appear only on tally's dedicated Assistant page and are never saved into tasks or activity, so nothing generated mixes with human work.
- `kbd.command-palette` on s0: tally has well under 15 actions (add, tick, rename, delete, search, filter, four pages); single keys and visible buttons cover them.

**no-surface**
- `layout.safe-areas` on s0: tally's viewport meta has no viewport-fit=cover and there is no fixed bottom bar, so the browser letterboxes and insets would be 0.
- `ai.stick-to-bottom` on s81: tally's assistant shows one short answer under the asked question with no scrolling conversation log; the question is already anchored above the answer.
- `ai.reasoning-disclosure` on s81: tally's /api/ask streams only answer text; there is no reasoning stream to disclose.
- `overlay.speed-dial` on s2: tally creates one kind of thing, a task, from an inline field; there are no kinds to fan out.
- `search.settings` on s0: tally's settings are four fields on one page; the one deep link that matters (#keys-pref) already exists.
- `table.columns-persisted` on s60: tally's projects table has four columns that all fit at 390px in the screenshot.
- `undo.tiered-guard` on s4: tally has no irreversible action in its UI: task delete goes to Recently deleted with Undo, and there is no workspace or account delete; Undo alone covers it.
- `nav.recents-pins` on s0: tally has four destinations, all always in the side nav.
- `i18n.language-switch` on s0: tally's UI ships in English only; it formats numbers and dates per locale but has no second language to switch to.

**frequency**
- `feedback.selection-glide` on s13: tally's side nav is constant and each click loads a new page; a gliding pill would only play across a view transition on every navigation.
- `motion.top-layer-enter-exit` on s24: tally's shortcut dialog opens from the ? key as well as the menu; the gate keeps keyboard-reached surfaces instant, and the pattern's Avoid names shortcut-opened overlays.

**conflict**
- `list.swipe-actions` on s19: The dominant action on a tally task row is ticking it done, not removing it; a delete swipe would make the rarer action the gesture, and Delete with Undo is already one tap away on every row.
- `surface.press-elevation` on s2: tally already presses with a 0.97 scale on its flat buttons; a second press language (sinking elevation) on Add task would break the flat surface system and the pattern names press-scale as its conflict.
- `start.sample-data` on s0: tally is a shared team workspace whose open-hours total and projects cost roll up every task; sample tasks would show in teammates' lists and sums, which the pattern's Avoid names.

**refuted**
- `feedback.anti-flicker-guard` on s27: In tasks.js load() the cached list is fully rendered and usable while /api/tasks refreshes, with only the small #sync label beside Open hours; the Avoid says regions that keep previous content visible and usable need no indicator, so tuning the label's delay is the wrong fix.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.dark-rim-light`, `type.proximity-grouping`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `ai.tool-call-card`, `ai.plan-approve`, `ai.progress-trace`, `ai.regenerate-branch`, `ai.edit-resend`, `ai.memory-controls`, `start.permission-priming`, `form.save-status`, `form.forgiving-formats`, `table.differences-only`, `load.long-job-survives`, `nav.peek-split-view`, `overlay.side-panel-over-modal`, `overlay.selection-toolbar`, `status.conflict`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

**deferred**
- `status.offline-queue` after status.conflict: tally is installable and paints its task list from a localStorage cache, but writes fail and roll back when offline. Queuing ticks and adds suits its daily use, yet tasks are shared by Ana, Ben, Chi and Dev, and the pattern's Avoid requires conflict handling before queued writes to shared records.

## Ruled out by profile

- `start.checklist`: needs trait:setup
- `start.defaults-postpone`: needs trait:setup
- `fl.magnetic-button`: needs register!=utilitarian
- `fl.particle-burst`: needs register!=utilitarian

## Scouted this run

Skipped: --offline.

## Fix first

Nothing seen in passing. burnish does not review defects; loupe does.

## Worth checking

- `type.text-box-trim`: tally's button labels (Add task, Delete, Save changes) sit optically centred in the screenshots with the system face; nothing to correct.
- `search.recents`: tally searches are one-off lookups of a task title on a weekly list that turns over; nothing in the product suggests repeated queries, and the q parameter already survives Back.
- `table.inline-edit`: tally's project hours and cost are roll-ups of logged work, not values edited one cell at a time; nothing on the page is editable today.
- `status.presence`: tally's shared objects are one-line tasks edited for seconds; there is no long-lived document where knowing who else is viewing prevents duplicate work.
- `form.smart-defaults`: tally's new-task form is one free-text title; project and hours are not chosen there, so there is no field to default.
- `pwa.badging`: tally's list is every task across the projects a person follows, not tasks assigned to them; an icon count of the team's open tasks is a backlog the user does not own, which the pattern's Avoid names.
- `pwa.share-target`: tally's tasks are short titles typed in place; nothing in the product shows tasks starting from links or text shared from other apps.

## Coverage

- Screens: u1 http://127.0.0.1:5401/index.html (driven), u2 http://127.0.0.1:5401/settings.html (driven), u3 http://127.0.0.1:5401/projects.html (driven), u4 http://127.0.0.1:5401/assistant.html (driven), u5 http://127.0.0.1:5401/index.html?filter=all (driven), u6 http://127.0.0.1:5401/index.html?filter=open (driven), u7 http://127.0.0.1:5401/index.html?filter=done (driven)
- Packets answered: 10; skipped: signature: no candidates
- Changed by the reviewer: s11 frequency occasional → frequent (Ticking a task done is the main repeated action on tally's task list; every session ends in several ticks.); s12 frequency occasional → frequent (Adding a task is tally's other core verb and has its own N shortcut, so it is used many times a day.); s12 trigger pointer → both (The new-task field is reached with the N shortcut (aria-keyshortcuts=N) as well as by pointer.); s10 frequency occasional → frequent (The new-task title field is where every added task is typed.); s10 trigger pointer → both (Focused by the N shortcut in app.js SHORTCUTS.); s2 frequency occasional → frequent (Add task button submits the frequent new-task form.); s19 frequency occasional → frequent (The task list is the home screen of tally and is read on every visit.); s9 frequency occasional → frequent (Search sits in the header on every screen and filters the task list as you type.); s9 trigger pointer → both (Focused by the / shortcut (aria-keyshortcuts=/).); s14 frequency occasional → constant (The sticky header is on screen at all times on every tally page.); s40 frequency occasional → constant (Same sticky header on the settings page.); s57 frequency occasional → constant (Same sticky header on the projects page.); s13 frequency occasional → constant (The side nav is visible on every tally page.); s39 frequency occasional → constant (Same side nav on settings.); s56 frequency occasional → constant (Same side nav on projects.); s16 frequency occasional → frequent (Open hours total changes on every tick and add, so it is read constantly while working the list.); s28 frequency occasional → frequent (The PATCH fires on every tick of the core verb.); s29 frequency occasional → frequent (The POST fires on every added task.); s4 frequency occasional → occasional (Deleting tasks happens but far less often than ticking them.); s24 trigger pointer → both (The shortcut dialog opens with the ? key as well as from the Account menu.); s38 frequency occasional → rare (Account settings are edited once or twice in the life of a tally account.); s32 frequency occasional → rare (Data export is a once-in-a-while action.); s60 frequency occasional → occasional (The projects table is a weekly review screen, not the daily list.); profile register balanced → utilitarian (set in the profile step)
- Assumptions: No .burnish.md and nobody to ask; purpose and audience read from server.mjs seed data and page copy. Register set to utilitarian: tally is a daily work tool with dense lists and a table, and nothing in the copy asks for expression. The existing completion burst is the only flourish. Dropped the subscription trait: server.mjs has no plan, billing or payment code; 'Billing' is only a seeded project name. Kept multi-locale: app.js formats dates, durations, currency and relative times with Intl using navigator.languages, though UI strings are English only. Surfaces repeated on u5-u7 are the same task screen with a filter query; frequencies are corrected on the u1 copies.
- Scouting: skipped (--offline). Refute pass: {"stands":5,"falls":1,"unsure":0}.
- Requests held and aborted while probing: 13

## Offer

- Build first: type.stable-weight (s13). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
