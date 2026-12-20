# burnish report: Tasks · tally

Reviewed 2026-12-20 · 7 screen(s) · 168 surfaces · burnish 1

## Where it stands

tally is already a carefully finished small team task and hours tool: almost every catalogued foundation, feel and flow pattern measured or read as present, including optimistic updates with rollback, undo plus a 30-day trash, URL state for the Tasks view, matched skeletons with a cached list, gated motion and a single milestone burst. Two upgrades survive: a roving arrow-key cursor through the task list so the daily tick-off needs no tabbing past Rename and Delete, and putting the Projects sort in the URL like the Tasks filter. Offline queued writes are deferred until shared edits carry a version check.

Already there: 21 foundation, 16 feel, 30 flow, 1 signature.

First three moves: **list.keyboard-navigation** (s19).

## House rules

- **motion.** tally's motion is micro and pointer-only: keyboard input and reduced motion get the instant form (digit roll, row collapse, empty-state rise and the completion burst all check still()). Overlays opened by key, like the ? dialog, stay instant. *(from r44, r42, p1)*
- **feedback and messages.** Confirm in place and in words: the changed row or button shows the result and #status announces it; failures say what was undone and offer Try again. No toasts. *(from r40, r41, r39)*
- **forms.** tally forms stay short and explicit: one Save per form, validate on blur then live, focus the first error; single-field inline forms (New task, rename) get no validation chrome. *(from r21)*
- **lists and data.** Task deletes are reversible (Undo, then 30 days in Recently deleted), so no confirm, hold or swipe guard is added; tables under about 50 rows are not paged, virtualised or given column controls. *(from r49, r52, r53, r48)*
- **navigation and state.** Every view a person can reach in tally is a URL: filter, query and sort live in the query string, a remembered preference never overrides the URL, and Back restores the view. *(from p2)* Check this rule: p2 fell in the refute pass.
- **loading.** Whole-list loads show a geometry-matched static skeleton at once, or the cached list with 'Updating…'; no show-delay, since measured loads are over 1 s. *(from r39, r55)*
- **keyboard.** Single-key shortcuts are few, listed in the ? dialog, matched by e.key, ignored while typing, and switchable off in Settings; any new key (j, k, x) joins that same list and switch. *(from p1)*
- **emphasis.** tally's one signature is the burst on clearing the last open task; nothing else gets a flourish, and primary buttons keep the plain press scale with no magnetism or elevation. *(from r54, r50)*

## Roadmap

### 1. Arrow-key cursor through lists · adopt
- What: `list.keyboard-navigation`, form `roving-cursor` [none]
- Where: [public/app.js:20](public/app.js#L20) (u1 #tasks)
- Because: tally is already keyboard-led (N, / and ? shortcuts with a help dialog and an off switch in Settings), yet each task row costs three Tab stops (checkbox, Rename, Delete); a roving cursor with arrow keys and x to tick lets the daily tick-off run without tabbing.
- Evidence: s19.count_in_container, s0.shortcuts, s0.shortcut_help, p.input, p.frequency
- Cost: effort M; a11y: 2.1.4: j/k/x letter keys must obey tally's existing charKeys off switch; 2.4.7 focus stays visible on the cursor row; arrows stay native inside the rename input; risk: render() rebuilds rows on every change, so the roving tabindex must be restored after each render along with the current focus logic
- Grade: V · tier flow · refute: stands
- Verify: On the Tasks page Tab once into the list lands on one row; ArrowDown/ArrowUp move between rows, x ticks the focused row, Tab leaves the list; with single-key shortcuts off only the arrows work; the ? dialog lists the new keys.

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
- `type.hierarchy-roles` on s15 (s15.balanced, p.register)
- `type.line-height-by-size` on s15 (s15.balanced, p.platforms)
- `type.three-text-levels` on s43 (s0.dark_theme, p.register)
- `type.balance-pretty` on s15 (s15.balanced)
- `overlay.anchor-positioning` on s23 (s23.origin, p.platforms)
- `overlay.invoker-commands` on s24 (p.platforms)
- `overlay.find-in-page-collapsed` on s22 (s22.height_animated, p.purpose)
- `surface.alpha-borders` on s18 (s0.dark_theme, p.register)
- `surface.hue-consistent-neutrals` on s0 (s0.dark_theme)
- `i18n.locale-format` on s16 (s16.live, s16.tabular, p.audience)
- `list.no-dead-zones` on s19 (s19.count_in_container, p.input)
- `load.interaction-budget` on s0 (p.frequency, p.audience)
- `nav.prerender-on-intent` on s0 (p.platforms)
- `feedback.instant-pending` on s28, s29, s49, s109, s110, s138, s139, s167, s168 (s28.pending_state, s28.optimistic, s29.pending_state, s29.optimistic, s49.pending_state, s49.optimistic, s109.pending_state, s109.optimistic, s110.pending_state, s110.optimistic, s138.pending_state, s138.optimistic, s139.pending_state, s139.optimistic, s167.pending_state, s167.optimistic, s168.pending_state, s168.optimistic)
- `feedback.copied-in-place` on s5, s86, s115, s144 (s5.copied_feedback, s86.copied_feedback, s115.copied_feedback, s144.copied_feedback)
- `list.remove-collapse-undo` on s19, s100, s129, s158 (s19.row_removal, s100.row_removal, s129.row_removal, s158.row_removal)
- `motion.height-auto` on s22, s103, s132, s161 (s22.height_animated, s103.height_animated, s132.height_animated, s161.height_animated)
- `overlay.origin-aware` on s23, s44, s62, s78, s104, s133, s162 (s23.origin, s44.origin, s62.origin, s78.origin, s104.origin, s133.origin, s162.origin)
- `surface.scroll-edge-shade` on s14, s40, s57, s75, s95, s124, s153 (s14.edge_shade, s40.edge_shade, s57.edge_shade, s75.edge_shade, s95.edge_shade, s124.edge_shade, s153.edge_shade)
- `feedback.press-scale` on s2 (s2.press_feedback, s3.press_feedback)
- `feedback.confirm-on-control` on s31 (s31.transition)
- `feedback.number-roll` on s16 (s16.live, s16.tabular)
- `motion.interruptible` on s22 (s22.height_animated)
- `motion.stage-focus-dim` on s24 (s24.transition)
- `list.empty-transition` on s19 (s19.empty_state, s19.row_removal)
- `overlay.dialog-light-dismiss` on s24 (s24.transition)
- `surface.scrollability-hints` on s61 (s61.contained, s21.contained)
- `load.skeleton-layout-true` on s27 (s27.skeleton, s64.skeleton)
- `nav.cross-document-transitions` on s0 (s0.reduced_motion, s0.motion_tokens)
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
- `start.contextual-tips` on s0 (s0.shortcut_help, s19.empty_state)
- `search.scope` on s9 (s9.shortcut)
- `search.zero-results` on s9 (s19.empty_state)
- `ai.prompt-suggestions` on s81 (s81.stream_stop)
- `overlay.back-closes` on s24 (s24.transition)
- `form.validation-timing` on s38 (s38.validates_on)
- `form.focus-first-error` on s38 (s38.validates_on)
- `form.autosave-vs-explicit` on s38 (s38.validates_on)
- `form.paste-friendly` on s10 (s10.autocomplete_missing)
- `form.forgiving-formats` on s36 (s36.autocomplete_missing)
- `load.wait-ladder` on s27 (s27.load_ms, s27.skeleton)
- `load.optimistic` on s28 (s28.optimistic, s29.optimistic)
- `load.stale-while-revalidate` on s27 (s27.skeleton, s27.load_ms)
- `load.degraded-partial` on s0 (s19.empty_state)
- `kbd.single-key-off-switch` on s0 (s0.shortcuts)
- `kbd.layout-aware` on s0 (s0.shortcuts)
- `nav.back-restores` on s0 (s0.anchor_offset)
- `nav.remember-last-choice` on s0 (s0.anchor_offset)
- `undo.tiered-guard` on s4 (s4.confirm, s4.restore_path)
- `undo.soft-delete` on s4 (s4.restore_path)
- `fl.particle-burst` on s11 (s11.shortcut, s0.reduced_motion)

## Considered and rejected

**native-does-it**
- `type.tracking-by-size` on s15: tally's headings are system-ui, which on Apple is SF with its Display cut, so the face already tightens at the 32px h1; a negative value would double-count.
- `layout.safe-areas` on s0: tally's pages do not set viewport-fit=cover and have no fixed bottom bar, so the browser letterboxes and env() insets would be 0.
- `gesture.keyboard-avoidance` on s10: tally's New task field and Add task button sit in the top third of the mobile Tasks screen and there is no fixed bottom bar, so the browser's own scroll-into-view keeps them above the keyboard.
- `feedback.confirm-on-control` on s67: On tally's Assistant page the Ask button turns into Stop and the streamed answer is the confirmation.

**evidence-thin**
- `type.balance-pretty` on s43: tally's only paragraphs are two short settings descriptions, and neither ends on a lone word in the desktop or mobile screenshots.
- `type.text-box-trim` on s2: tally's buttons use system-ui with even metrics; in the screenshots Add task, Delete and Account labels sit centred in their padding.
- `ai.smooth-stream` on s81: tally's assistant answers already arrive one word per 120 ms and are one sentence long, so there are no bursts to even out.
- `table.mobile-labels` on s60: tally's four-column Projects table is fully readable at 390 px in the mobile screenshot, with the first column already frozen.
- `ai.uncertainty` on s81: tally's answers are counts and lists computed from the task data, with nothing uncertain to mark in what the screens show.

**cost-exceeds-gain**
- `type.stable-weight` on s13: tally's side nav is a multi-page link list whose current item is set on page load, so the bold never toggles in place; the in-page Tasks filter already uses a sliding pill with constant weight.
- `layout.logical-properties` on s0: tally's UI is English only with no RTL locale planned; app.css already uses logical properties in newer rules, and a retrofit of the rest serves no current reader.
- `feedback.anti-flicker-guard` on s27: tally's task and project loads were measured at 1500 ms, over the 1 s where a show-delay only adds dead time; tally already shows a matched skeleton at once and the cached list from localStorage while it refreshes.
- `motion.softer-exits` on s22: tally's Activity panel stays in place and is reopened, the Avoid case where the return trip matters; it already closes in 200 ms.
- `list.sort-rows-travel` on s60: tally's Projects rows carry no focus, selection or inputs, and the 30-row table is sorted occasionally; rebuilding the rows loses nothing a person would notice.
- `list.swipe-actions` on s19: tally's task rows already have a visible Delete button with Undo and a 30-day Recently deleted list, so a swipe would save no step.
- `load.skeleton-layout-true` on s47: tally's Settings form already has its final geometry while it loads; only the field values fill in, so a skeleton would be a second layout for no visible shift.
- `search.autocomplete` on s9: tally's search filters this week's few tasks in place as you type, the small-set case where a suggestion list is slower than the list itself.
- `search.recents` on s9: tally's search is a live filter over the visible task list and the query is kept in the URL, so there is no results page to return to.
- `search.typo-tolerance` on s9: tally's search covers a handful of task titles visible on one screen, so a near miss is seen at a glance; fuzzy matching would add false matches to a substring filter.
- `search.settings` on s0: tally's Settings page has four fields and one data export, short enough to scan, and the keyboard setting is already deep-linked as #keys-pref.
- `table.columns-persisted` on s60: tally's Projects table has four columns that fit on a 390 px phone screen, so hiding columns gains nothing.
- `table.density-toggle` on s60: tally's Projects table is 30 rows of four columns opened occasionally and already scrolls inside a frame with a sticky total.
- `table.virtualise-findable` on s60: tally's Projects table has 30 rows, under the roughly 50 where virtualising pays.
- `table.paging-model` on s60: tally's 30 projects fit one scrolling frame with a sticky header and total row; pages would split a list people sort and scan.
- `ai.citations` on s81: tally's assistant answers one sentence about the person's own tasks, which sit one click away on the Tasks page; per-claim markers would outweigh the answer.
- `ai.disclosure` on s81: Everything on tally's Assistant page is generated and the page is named Assistant; the question is shown above the answer, so a per-answer badge would be noise. Answers are not saved or exported.
- `form.validation-timing` on s12: tally's New task form has one title field; an empty title simply does not submit, so there is nothing to validate on blur.
- `form.focus-first-error` on s12: tally's New task form is a single inline field, the case the Avoid names; focus never leaves it.
- `kbd.command-palette` on s0: tally has four destinations and a handful of actions, under the roughly 15 where a palette pays, and all of them are already on screen.
- `nav.recents-pins` on s0: tally has four pages and a few tasks per week, all already visible in the side nav and list.

**frequency**
- `feedback.confirm-on-control` on s2: Adding a task is one of tally's core verbs, done many times a day; the new row appearing in the list plus the 'Task added.' status already confirms it.
- `feedback.selection-glide` on s13: tally's side nav is a constant surface on every page and selection changes by page load (with a view transition); the Tasks filter already glides its pill.
- `motion.top-layer-enter-exit` on s24: tally's shortcuts dialog is opened by the ? key as often as from the menu, and the gate keeps keyboard-opened overlays instant; the Account menu already animates in CSS.

**no-surface**
- `ai.stick-to-bottom` on s81: tally's Assistant shows one short answer under the question with no scrolling conversation view.
- `ai.reasoning-disclosure` on s81: tally's /api/ask streams only answer text; there is no reasoning to disclose.
- `overlay.speed-dial` on s2: tally has one create action, Add task, so there is nothing to fan out.
- `table.inline-edit` on s60: tally's Projects table is a read-only report of logged hours and cost; nothing in it is edited.
- `form.smart-defaults` on s12: tally's New task form asks only for a title; there is no project, assignee or hours field to prefill.
- `fl.particle-burst` on s37: tally's Single-key shortcuts checkbox is a settings choice, not a completion.

**conflict**
- `overlay.search-expand` on s9: tally's search is an always-visible field with a / shortcut in the header of every page; collapsing it into a button would add a step for a frequent action.
- `gesture.hold-to-confirm` on s4: tally's task Delete is reversible: it offers Undo in the status line and keeps the task in Recently deleted for 30 days, so a hold would only add friction to a routine action.
- `gesture.slide-to-confirm` on s4: tally's task Delete already has Undo and a 30-day restore path, and the Tasks page is used with pointer and keyboard as much as touch.
- `surface.press-elevation` on s2: tally's buttons already take feedback.press-scale on :active, and the Avoid rules out running both on one button; tally's flat bordered style has no raised controls.
- `start.sample-data` on s0: tally is a shared team workspace (Ana, Ben, Chi, Dev in Activity), so sample tasks would show in teammates' lists and hour totals; tally already has teaching empty states for each filter.

**register**
- `fl.magnetic-button` on s2: tally's Add task button is pressed several times a day in a balanced work tool and sits next to the title field; a pull toward the cursor would fight the aim it is used for.

**refuted**
- `table.saved-views` on s60: projects.html has no filters, grouping or column choices, only a click-to-sort on four columns of 30 rows that people visit occasionally, so a named, shared saved view has nothing to save. The Avoid's own fix applies: putting the sort in the URL is the saved view, which is a url-as-state change rather than saved views.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.dark-rim-light`, `surface.banding-avoidance`, `type.proximity-grouping`, `layout.container-queries`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `ai.tool-call-card`, `ai.plan-approve`, `ai.progress-trace`, `ai.regenerate-branch`, `ai.edit-resend`, `ai.memory-controls`, `start.permission-priming`, `form.save-status`, `table.differences-only`, `load.long-job-survives`, `nav.peek-split-view`, `overlay.side-panel-over-modal`, `overlay.selection-toolbar`, `status.conflict`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

**deferred**
- `status.offline-queue` after status.conflict: tally is a PWA that already shows its cached task list offline, but tasks are shared across the team, so queued writes would collide without a version check on rename and done; add that first.

## Ruled out by profile

- `start.checklist`: needs trait:setup
- `start.defaults-postpone`: needs trait:setup

## Scouted this run

Skipped: --offline.

## Fix first

Nothing seen in passing. burnish does not review defects; loupe does.

## Worth checking

- `feedback.selection-glide` on s13: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s39: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s56: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s74: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s94: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s123: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s152: presence unknown (selection_indicator not measured)
- `type.balance-pretty`: tally's only paragraphs are two short settings descriptions, and neither ends on a lone word in the desktop or mobile screenshots.
- `type.text-box-trim`: tally's buttons use system-ui with even metrics; in the screenshots Add task, Delete and Account labels sit centred in their padding.
- `ai.smooth-stream`: tally's assistant answers already arrive one word per 120 ms and are one sentence long, so there are no bursts to even out.
- `table.mobile-labels`: tally's four-column Projects table is fully readable at 390 px in the mobile screenshot, with the first column already frozen.
- `ai.uncertainty`: tally's answers are counts and lists computed from the task data, with nothing uncertain to mark in what the screens show.

## Coverage

- Screens: u1 http://127.0.0.1:5401/index.html (driven), u2 http://127.0.0.1:5401/settings.html (driven), u3 http://127.0.0.1:5401/projects.html (driven), u4 http://127.0.0.1:5401/assistant.html (driven), u5 http://127.0.0.1:5401/index.html?filter=all (driven), u6 http://127.0.0.1:5401/index.html?filter=open (driven), u7 http://127.0.0.1:5401/index.html?filter=done (driven)
- Packets answered: 10
- Changed by the reviewer: s11 frequency occasional → frequent (tally's done checkbox is ticked many times a day; it is one of the two reasons the Tasks page exists); s92 frequency occasional → frequent (tally's done checkbox is ticked many times a day; it is one of the two reasons the Tasks page exists); s121 frequency occasional → frequent (tally's done checkbox is ticked many times a day; it is one of the two reasons the Tasks page exists); s150 frequency occasional → frequent (tally's done checkbox is ticked many times a day; it is one of the two reasons the Tasks page exists); s12 frequency occasional → frequent (adding a task in tally is a core verb used several times a day); s93 frequency occasional → frequent (adding a task in tally is a core verb used several times a day); s122 frequency occasional → frequent (adding a task in tally is a core verb used several times a day); s151 frequency occasional → frequent (adding a task in tally is a core verb used several times a day); s10 frequency occasional → frequent (adding a task in tally is a core verb used several times a day); s91 frequency occasional → frequent (adding a task in tally is a core verb used several times a day); s120 frequency occasional → frequent (adding a task in tally is a core verb used several times a day); s149 frequency occasional → frequent (adding a task in tally is a core verb used several times a day); s10 trigger pointer → both (tally binds N to focus the new-task field (app.js SHORTCUTS)); s91 trigger pointer → both (tally binds N to focus the new-task field (app.js SHORTCUTS)); s120 trigger pointer → both (tally binds N to focus the new-task field (app.js SHORTCUTS)); s149 trigger pointer → both (tally binds N to focus the new-task field (app.js SHORTCUTS)); s19 frequency occasional → frequent (the task list is the main surface of tally, read on every visit); s100 frequency occasional → frequent (the task list is the main surface of tally, read on every visit); s129 frequency occasional → frequent (the task list is the main surface of tally, read on every visit); s158 frequency occasional → frequent (the task list is the main surface of tally, read on every visit); s16 frequency occasional → frequent (open hours update on every tick or add in tally); s97 frequency occasional → frequent (open hours update on every tick or add in tally); s126 frequency occasional → frequent (open hours update on every tick or add in tally); s155 frequency occasional → frequent (open hours update on every tick or add in tally); s9 trigger pointer → both (tally binds / to focus search); s33 trigger pointer → both (tally binds / to focus search); s55 trigger pointer → both (tally binds / to focus search); s71 trigger pointer → both (tally binds / to focus search); s90 trigger pointer → both (tally binds / to focus search); s119 trigger pointer → both (tally binds / to focus search); s148 trigger pointer → both (tally binds / to focus search); s13 frequency occasional → constant (the header and side nav are on every tally screen); s39 frequency occasional → constant (the header and side nav are on every tally screen); s56 frequency occasional → constant (the header and side nav are on every tally screen); s74 frequency occasional → constant (the header and side nav are on every tally screen); s94 frequency occasional → constant (the header and side nav are on every tally screen); s123 frequency occasional → constant (the header and side nav are on every tally screen); s152 frequency occasional → constant (the header and side nav are on every tally screen); s14 frequency occasional → constant (the header and side nav are on every tally screen); s40 frequency occasional → constant (the header and side nav are on every tally screen); s57 frequency occasional → constant (the header and side nav are on every tally screen); s75 frequency occasional → constant (the header and side nav are on every tally screen); s95 frequency occasional → constant (the header and side nav are on every tally screen); s124 frequency occasional → constant (the header and side nav are on every tally screen); s153 frequency occasional → constant (the header and side nav are on every tally screen); s24 trigger pointer → both (tally opens the shortcuts dialog with ? as well as from the Account menu); s45 trigger pointer → both (tally opens the shortcuts dialog with ? as well as from the Account menu); s63 trigger pointer → both (tally opens the shortcuts dialog with ? as well as from the Account menu); s79 trigger pointer → both (tally opens the shortcuts dialog with ? as well as from the Account menu); s105 trigger pointer → both (tally opens the shortcuts dialog with ? as well as from the Account menu); s134 trigger pointer → both (tally opens the shortcuts dialog with ? as well as from the Account menu); s163 trigger pointer → both (tally opens the shortcuts dialog with ? as well as from the Account menu)
- Assumptions: Nobody to ask; profile inferred from the source. Dropped 'subscription': server.mjs:16 matched 'invoice' in a seeded task title, there is no billing or plan in tally. Dropped 'multi-locale': tally formats numbers and dates with Intl from navigator.languages, but its UI text is English only (lang=en) with no translations. Register kept balanced: a work tool with one existing flourish (the completion burst when the last open task is ticked). u5-u7 are the Tasks page with a filter applied; their surfaces mirror u1.
- Scouting: skipped (--offline). Refute pass: {"stands":1,"falls":1,"unsure":0}.
- Requests held and aborted while probing: 13

## Offer

- Build first: list.keyboard-navigation (s19). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
