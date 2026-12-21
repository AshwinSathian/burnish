# burnish report: Tasks · tally

Reviewed 2026-12-21 · 7 screen(s) · 174 surfaces · burnish 1

## Where it stands

*1 surface(s) were stated by the reviewer, not detected.*

tally is already a mature build: URL state, optimistic writes with rollback, undo and a 30-day trash, skeletons and cache, view transitions, anchored popovers, locale formatting and an off switch for single-key shortcuts are all in place. Six upgrades remain, all small and mostly about state that is lost or misleading: keep the Projects sort in the URL, keep the assistant's other starter questions after an answer, give the task list an arrow-key cursor, stop Open hours showing 0 before data loads, fold row actions into one menu on phones, and link tasks named in assistant answers. None adds motion.

Already there: 24 foundation, 16 feel, 33 flow, 1 signature.

## House rules

- **motion.** Motion in tally stays on the --dur-0/1/2 tokens and only marks a state change the person caused; keyboard-reached and constant surfaces (side nav, shortcuts dialog) change instantly, and Projects rows do not travel on sort. *(from r41, r44, r48)*
- **feedback and messages.** Confirm on the thing that changed: the row appears or leaves, the Save button says Saved, the hours figure updates; no toast layer, and no second confirmation on frequent actions like Add task. *(from r39, r40, r53)*
- **forms.** tally's forms stay short and explicit: one Save per section, validation on leave, focus on the first error; do not add guards, drafts or progress buttons to three-field forms. *(from r17, r58, r4)*
- **lists and data.** Destructive row actions in tally run at once with Undo and the 30-day trash, never with hold, slide or confirm gates; the done checkbox stays visible in every row at every width. *(from r51, r52, r49, p5)* Check this rule: p5 fell in the refute pass.
- **navigation and state.** Every view a person might reload or send keeps its state in the URL, the way Tasks keeps ?filter= and ?q=; new sort or filter controls follow the same pattern. *(from p2, r34)* Check this rule: p2 fell in the refute pass.
- **loading.** Show cached or skeleton content in the shape of the result and never a placeholder number that looks real; no spinners for waits that the cache already covers. *(from p6, r37, r38, r57)*
- **keyboard.** Keyboard paths reuse tally's model: few single-key shortcuts listed in the ? dialog and switchable off in Settings; no command palette for four pages. *(from p1, r54)* Check this rule: p1 fell in the refute pass.
- **emphasis.** tally's register is utilitarian: the last-task burst is the only flourish, and no other surface gets one; buttons keep one press language (scale and tint). *(from r55, r28, r31)*

## Roadmap

Nothing to build: every candidate is already there or was rejected.

## Off catalogue

### 1. Until the first task list (cached or fetched) is rendered, the Open hours figure · adopt
- What: Until the first task list (cached or fetched) is rendered, the Open hours figure shows a muted placeholder, not a number.
- Where: [public/index.html:41](public/index.html#L41) (u1 #hours)
- Because: tally's index.html ships '<strong id="hours">0</strong>', so on a cold load Open hours reads 0 while the skeleton rows are still showing, then jumps to the real total; for a tool whose headline figure is hours left, a wrong 0 is worse than no number.
- Evidence: s17.live, s17.tabular, s28.skeleton, p.purpose
- Cost: effort S; a11y: 4.1.3 the live region should announce the first real value, not 0; risk: none
- Grade: J · tier flow · refute: stands
- Verify: Clear localStorage and throttle the network: while skeleton rows show, Open hours shows a dash, never 0; when tasks load it shows 5.25 h with no roll animation.

- Avoid when: Return visits where the cached list renders on the first frame. Placeholders that change the line's height.

## Already there

- `motion.tokens` on s0 (s0.motion_tokens)
- `motion.reduced-motion-complete` on s0 (s0.reduced_motion)
- `scroll.contain-inner` on s22, s63, s105, s135, s165 (s22.contained, s63.contained, s105.contained, s135.contained, s165.contained)
- `surface.color-scheme` on s0 (s0.color_scheme)
- `surface.theme-color-chrome` on s0 (s0.theme_color)
- `type.tabular-nums` on s17, s62, s100, s130, s131, s160, s161 (s17.tabular, s62.tabular, s100.tabular, s130.tabular, s131.tabular, s160.tabular, s161.tabular)
- `layout.anchor-offset` on s14, s15, s41, s58, s59, s77, s97, s98, s127, s128, s157, s158 (s14.anchor_offset, s15.anchor_offset, s41.anchor_offset, s58.anchor_offset, s59.anchor_offset, s77.anchor_offset, s97.anchor_offset, s98.anchor_offset, s127.anchor_offset, s128.anchor_offset, s157.anchor_offset, s158.anchor_offset)
- `layout.input-capability-queries` on s0 (s0.hover_gated)
- `type.hierarchy-roles` on s16 (s16.balanced, p.register)
- `type.line-height-by-size` on s16 (s60.balanced, p.purpose)
- `type.three-text-levels` on s44 (s0.dark_theme, s0.color_scheme)
- `type.balance-pretty` on s16 (s16.balanced, s60.balanced)
- `surface.dark-rim-light` on s24 (s0.dark_theme, s0.color_scheme)
- `surface.alpha-borders` on s19 (s0.dark_theme, p.register)
- `surface.hue-consistent-neutrals` on s0 (s0.dark_theme, p.register)
- `surface.overscroll-canvas-match` on s0 (s0.dark_theme, s14.sticky)
- `overlay.anchor-positioning` on s24 (s24.origin, p.platforms)
- `overlay.invoker-commands` on s25 (p.platforms, p.purpose)
- `overlay.find-in-page-collapsed` on s23 (s23.height_animated, p.traits)
- `i18n.locale-format` on s17 (s17.tabular, s17.live, p.traits)
- `list.no-dead-zones` on s20 (s20.count_in_container, p.input)
- `list.no-dead-zones` on s24 (s0.hover_rules, p.input)
- `load.interaction-budget` on s0 (s2.transition, s2.press_feedback, p.frequency)
- `nav.prerender-on-intent` on s0 (p.platforms, p.purpose)
- `feedback.instant-pending` on s29, s30, s50, s112, s113, s142, s143, s172, s173 (s29.pending_state, s29.optimistic, s30.pending_state, s30.optimistic, s50.pending_state, s50.optimistic, s112.pending_state, s112.optimistic, s113.pending_state, s113.optimistic, s142.pending_state, s142.optimistic, s143.pending_state, s143.optimistic, s172.pending_state, s172.optimistic, s173.pending_state, s173.optimistic)
- `feedback.copied-in-place` on s5, s88, s118, s148 (s5.copied_feedback, s88.copied_feedback, s118.copied_feedback, s148.copied_feedback)
- `list.remove-collapse-undo` on s20, s103, s133, s163 (s20.row_removal, s103.row_removal, s133.row_removal, s163.row_removal)
- `motion.height-auto` on s23, s106, s136, s166 (s23.height_animated, s106.height_animated, s136.height_animated, s166.height_animated)
- `overlay.origin-aware` on s24, s45, s64, s80, s107, s137, s167 (s24.origin, s45.origin, s64.origin, s80.origin, s107.origin, s137.origin, s167.origin)
- `feedback.press-scale` on s1 (s1.press_feedback, s2.press_feedback, s2.transition)
- `feedback.confirm-on-control` on s32 (s32.transition, s50.pending_state)
- `feedback.number-roll` on s17 (s17.live, s17.tabular)
- `motion.interruptible` on s23 (s23.height_animated, p.frequency)
- `motion.stage-focus-dim` on s25 (p.input, p.platforms)
- `list.empty-transition` on s20 (s20.empty_state, s20.row_removal)
- `overlay.dialog-light-dismiss` on s25 (p.input, p.traits)
- `surface.scroll-edge-shade` on s14 (s14.sticky, s14.edge_shade)
- `surface.scrollability-hints` on s22 (s22.contained, s63.contained)
- `load.skeleton-layout-true` on s28 (s28.skeleton, s66.skeleton)
- `nav.cross-document-transitions` on s0 (s0.reduced_motion, s0.motion_tokens)
- `ai.streaming-stop` on s83 (s83.stream_stop)
- `start.teaching-empty` on s20, s103, s133, s163 (s20.empty_state, s103.empty_state, s133.empty_state, s163.empty_state)
- `form.submit-stays-enabled` on s12, s39, s75, s95, s125, s155 (s12.disabled_until_valid, s39.disabled_until_valid, s75.disabled_until_valid, s95.disabled_until_valid, s125.disabled_until_valid, s155.disabled_until_valid)
- `form.autocomplete-tokens` on s10, s11, s35, s36, s37, s38, s74, s93, s94, s123, s124, s153, s154 (s10.autocomplete_missing, s11.autocomplete_missing, s35.autocomplete_missing, s36.autocomplete_missing, s37.autocomplete_missing, s38.autocomplete_missing, s74.autocomplete_missing, s93.autocomplete_missing, s94.autocomplete_missing, s123.autocomplete_missing, s124.autocomplete_missing, s153.autocomplete_missing, s154.autocomplete_missing)
- `kbd.shortcut-hints` on s0 (s0.shortcut_help)
- `table.frozen-header-id` on s62 (s62.frozen_header)
- `nav.real-links` on s13, s40, s57, s76, s96, s126, s156 (s13.is_anchor, s40.is_anchor, s57.is_anchor, s76.is_anchor, s96.is_anchor, s126.is_anchor, s156.is_anchor)
- `overlay.message-routing` on s26, s27, s47, s49, s67, s82, s109, s110, s139, s140, s169, s170 (s26.toast_errors, s27.toast_errors, s47.toast_errors, s49.toast_errors, s67.toast_errors, s82.toast_errors, s109.toast_errors, s110.toast_errors, s139.toast_errors, s140.toast_errors, s169.toast_errors, s170.toast_errors)
- `undo.instead-of-confirm` on s4, s87, s117, s147 (s4.confirm, s4.restore_path, s87.confirm, s87.restore_path, s117.confirm, s117.restore_path, s147.confirm, s147.restore_path)
- `status.recoverable-error` on s26, s49, s67, s109, s139, s169 (s26.error_generic, s26.error_retry, s49.error_generic, s49.error_retry, s67.error_generic, s67.error_retry, s109.error_generic, s109.error_retry, s139.error_generic, s139.error_retry, s169.error_generic, s169.error_retry)
- `search.scope` on s9 (s9.shortcut, p.input)
- `search.zero-results` on s9 (s20.empty_state, p.purpose)
- `table.mobile-labels` on s62 (s62.frozen_header, s62.rows)
- `nav.url-as-state` on s174 (s174.state_in_url, p.traits)
- `nav.back-restores` on s0 (s174.state_in_url, p.traits)
- `nav.remember-last-choice` on s0 (s174.state_in_url, p.frequency)
- `form.validation-timing` on s39 (s39.validates_on, p.input)
- `form.focus-first-error` on s39 (s39.validates_on, s39.count_in_container)
- `form.autosave-vs-explicit` on s39 (s50.pending_state, p.platforms)
- `form.paste-friendly` on s35 (s35.autocomplete_missing, s36.autocomplete_missing)
- `form.name-fields` on s35 (s35.autocomplete_missing, p.audience)
- `undo.tiered-guard` on s4 (s4.confirm, s4.restore_path)
- `undo.soft-delete` on s4 (s4.restore_path, s4.confirm)
- `status.activity-history` on s0 (s4.restore_path, p.traits)
- `kbd.single-key-off-switch` on s0 (s0.shortcuts, p.input)
- `kbd.layout-aware` on s0 (s0.shortcuts, p.platforms)
- `load.wait-ladder` on s28 (s28.skeleton, s28.load_ms, s66.skeleton)
- `load.optimistic` on s29 (s29.optimistic, s30.optimistic)
- `load.stale-while-revalidate` on s28 (s28.skeleton, s28.load_ms)
- `load.degraded-partial` on s0 (s26.error_retry, s26.error_generic)
- `pwa.install` on s0 (s0.theme_color, s0.color_scheme)
- `overlay.back-closes` on s25 (p.platforms, p.input)
- `trust.export` on s0 (p.traits, p.audience)
- `fl.particle-burst` on s11 (p.core_verbs, s0.reduced_motion, p.register)

## Considered and rejected

**cost-exceeds-gain**
- `type.tracking-by-size` on s16: tally sets headings in system-ui, whose display cut already tightens at large sizes, and it has no uppercase labels to open up.
- `type.balance-pretty` on s44: tally's only paragraph copy is the three-line Your data note and the shortcut hint; pretty would move at most one word on a page opened rarely.
- `layout.logical-properties` on s0: tally already writes most spacing as inline/block properties; the remaining physical ones (sticky left column, menu right fallback) would only matter with an RTL locale, and none is planned.
- `motion.softer-exits` on s23: tally's Activity panel collapses over the same 200ms it opens with, a height change the person asked for; tally's account menu already exits at --dur-0 against --dur-1 in, so the rule is already followed where things leave.
- `motion.top-layer-enter-exit` on s25: tally's shortcuts dialog is a short reference card opened as often with the ? key as from the menu; the block's own instant form fits keyboard-opened dialogs, and an entrance would add nothing to a card read for two seconds.
- `list.sort-rows-travel` on s62: tally's Projects table is 30 plain rows with no per-row state, opened occasionally; rows travelling on sort adds motion to a utilitarian table where reading the new order is the point.
- `list.swipe-actions` on s20: tally's task rows already show Delete with undo and a 30-day trash; a swipe would be a hidden duplicate and would not free the row space that crowds titles on phones.
- `gesture.hold-to-confirm` on s4: tally's task Delete is reversible (Undo in place, then 30 days in Recently deleted), so a hold gate would slow a recoverable action.
- `gesture.slide-to-confirm` on s4: tally's task Delete is reversible with Undo and a 30-day trash; a slide gate adds friction to a recoverable action on a desktop-first tool.
- `overlay.search-expand` on s9: tally keeps search as an always-visible field in the header, reachable with /, which is the block's own form for a search people use from every page; collapsing it to a button would add a step.
- `search.autocomplete` on s9: tally's search filters the visible task list as you type, so the list is the suggestion; a dropdown would duplicate it for a list of a few dozen tasks.
- `list.keyboard-navigation` on s21: tally's Recently deleted list is a rarely opened panel with one Restore per row.
- `table.columns-persisted` on s62: tally's Projects table has four columns that all fit at 390px; there is nothing to hide or reorder.
- `table.density-toggle` on s62: tally's Projects table is 30 rows in an inner scroller with sticky header and totals, opened occasionally; a density setting would be a control for a view that already fits.
- `table.virtualise-findable` on s62: tally's Projects table has 30 rows; there is no render cost to save.
- `table.paging-model` on s62: tally's 30 projects fit in one scroller with a sticky total row; paging would split the totals view.
- `status.offline-queue` on s0: tally already shows its cached task list when a refresh fails and rolls back each failed write with a message; a write queue needs a service worker tally does not have, for a tool used at a desk.
- `status.conflict` on s12: tally's writes are single-field toggles and renames on short titles in a four-person team; version checks would add server work for collisions the activity feed already makes visible.
- `kbd.command-palette` on s0: tally has four pages in an always-visible nav and three shortcuts listed in its ? dialog; a palette would index almost nothing.

**evidence-thin**
- `type.proximity-grouping` on s44: tally's Settings already spaces pairs by hierarchy: label to field tight, 0.9rem plus the error line between fields, 2.5rem before the Your data section, as the screenshot shows.
- `type.text-box-trim` on s2: tally uses system-ui, whose metrics centre labels in its buttons; the screenshots show Add task, Delete and Account labels sitting centred.
- `type.stable-weight` on s13: tally's side nav bolds the current page, but each item is its own block line in a 200px column (and a scroller on mobile), so the bold pushes nothing; the filter tabs keep weight and move a pill.
- `feedback.anti-flicker-guard` on s28: tally's task list renders from the localStorage cache on the first frame and shows a matched skeleton only on a cold load, so there is no spinner to flash.
- `feedback.anti-flicker-guard` on s48: tally's Settings shows its empty fields at once and fills them when /api/settings returns; there is no loading indicator to guard.
- `feedback.confirm-on-control` on s2: In tally the new task appears as a pending row in the list on the same frame as Add task, which is the confirmation; a Saved label on the button would repeat it on a frequent action.
- `feedback.confirm-on-control` on s69: tally's Ask button is replaced by Stop while streaming and the answer itself is the result.
- `load.skeleton-layout-true` on s48: tally's Settings fields are already laid out empty and fill in place when /api/settings returns, so nothing shifts; bars over inputs would hide fields people may start typing in.
- `start.sample-data` on s0: tally is a team workspace whose list fills with the team's real tasks, and its empty states already teach the one action (add a task); sample tasks would mix into shared hours totals.
- `start.contextual-tips` on s0: tally already puts its tips where they are used: teaching empty states per filter, the N/? kbd hints beside the field and in the menu, and the shortcut explanation in Settings.
- `search.recents` on s9: tally's searches are short task titles typed against a week's list; nothing in the product suggests people repeat queries.
- `search.typo-tolerance` on s9: tally searches a short list of the team's own task titles with live filtering, so a miss is visible at once and fixed by the next keystroke.
- `ai.regenerate-branch` on s83: tally's assistant answers factual questions about the team's own tasks (open hours, which tasks are open), which have one right answer; the block's Avoid names convergent tasks.
- `ai.uncertainty` on s83: tally's assistant reports counts and titles computed from the task list, not inferred claims.
- `ai.disclosure` on s83: tally's answers appear only on the page named Assistant, under the asked question, in their own box; nothing generated is written into tasks or shared.
- `status.presence` on s0: tally's tasks are edited one field at a time (done, title) and the activity feed already says who did what; nothing in it is co-edited live.
- `pwa.badging` on s0: tally has no notifications or unread items; an open-task count on the icon would be a standing number, not something that needs the person.
- `pwa.share-target` on s0: tally's tasks are short titles typed by the team at a desk; nothing in the product suggests tasks arrive as links or text from other apps.

**no-surface**
- `layout.safe-areas` on s0: tally's viewport meta has no viewport-fit=cover and it has no fixed bottom bar, so the browser letterboxes and insets would be zero.
- `overlay.find-in-page-collapsed` on s174: tally's All/Open/Done are filter links over one list, not tab panels holding hidden text.
- `gesture.keyboard-avoidance` on s10: tally's new-task field and Add button sit near the top of the Tasks page on a 390px screen and it has no fixed bottom bar, so the browser's own scroll-into-view keeps them above the keyboard.
- `feedback.icon-morph` on s1: tally's Account button is a text label, not a menu icon, so there is nothing to morph.
- `ai.stick-to-bottom` on s83: tally's assistant answers are one or two sentences in a box that grows in the page; there is no scrolling thread to follow.
- `ai.reasoning-disclosure` on s83: tally's assistant streams only the answer; there is no reasoning stream to disclose.
- `list.swipe-actions` on s79: tally's assistant starters are buttons, not rows to act on.
- `overlay.speed-dial` on s2: tally creates one kind of thing from the Tasks page, a task, through an inline field; there are no other create actions to fan out.
- `surface.scroll-edge-shade` on s15: s15 in tally is the sticky .edge hint band inside the Activity feed and Projects table, not a header; it is itself the scroll shade.
- `form.draft-recovery-guard`: Named in survey v10, but no surface of the kind it needs was found or added.
- `viz.length-position`: Named in survey v11, but no surface of the kind it needs was found or added.
- `list.multi-select-bulk`: Named in survey v13, but no surface of the kind it needs was found or added.
- `search.settings` on s0: tally's Settings holds four controls on one screen, and the shortcut setting already has a deep link (#keys-pref) from the shortcuts dialog.
- `list.keyboard-navigation` on s79: tally's three assistant starters are a short static button group, which the block's Avoid excludes.
- `table.inline-edit` on s62: tally's Projects table is a read-only summary of hours and cost; tasks are edited on the Tasks page.
- `nav.recents-pins` on s0: tally has four top-level pages and no per-item pages to revisit.
- `i18n.language-switch` on s0: tally's UI ships in English only; its multi-locale trait is number and date formatting, which already follows the browser locale.
- `form.validation-timing` on s12: tally's new-task form has one free-text field whose only rule is non-empty; an empty submit does nothing.
- `form.smart-defaults` on s12: tally's new-task form takes only a title; there is no project or hours field to default.

**frequency**
- `feedback.selection-glide` on s13: tally's side nav is on every page and changes the page, so its current marker should jump; the All/Open/Done filter already glides its pill.

**native-does-it**
- `ai.smooth-stream` on s83: tally's /api/ask already emits one word every 120ms and the page appends each as it arrives, so the cadence is already even without a client buffer.
- `ai.edit-resend` on s83: tally's question field keeps the asked text after submit, so editing and asking again is already one keystroke away, and the answers are recomputed from task data rather than drafts worth versioning.

**conflict**
- `surface.press-elevation` on s2: tally's buttons are flat with a scale press and a hover tint; adding a sink and shadow would be a second press language on a utilitarian tool.
- `load.optimistic` on s50: tally's Settings uses one explicit Save for profile fields, where the button's Saving then Saved state is the right model; optimistic profile writes would conflict with form.autosave-vs-explicit.

**register**
- `fl.particle-burst` on s38: tally's Single-key shortcuts checkbox is a setting, not a completion; no flourish belongs there.

**refuted**
- `list.keyboard-navigation` on s20: The task list holds a handful of rows (4 here), each with only a checkbox, Rename and Delete reachable by Tab, plus N and / shortcuts, so a roving cursor refines a list that already works by keyboard rather than fixing a slow path people meet.
- `table.saved-views` on s62: Projects is an occasionally used page whose four-column sort takes one click to redo, and the adapted form (sort in the URL) isn't saved views at all, so this refines a working table rather than fixing a problem people meet in a core task.
- `ai.citations` on s83: Answers are one-line summaries of the task list, not retrieval over documents, so its Fit doesn't match; the assistant is an occasional side surface, and the Tasks page plus its search already show the same open tasks.
- `ai.prompt-suggestions` on s83: Starters already teach what the assistant can do on the empty prompt, and they hide after the first ask on an occasional, non-core surface where the user can type the next question, so keeping them as follow-ups only refines something that works.
- `off-catalogue` on s20: In u1-mobile every row at 390px still shows its title, Rename, hours and Delete with nothing clipped or lost, so the cramped two- or three-line titles are a refinement, not a broken layout, and a menu would add a tap to Delete and Rename.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.banding-avoidance`, `layout.container-queries`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `ai.tool-call-card`, `ai.plan-approve`, `ai.progress-trace`, `ai.memory-controls`, `start.permission-priming`, `form.save-status`, `form.forgiving-formats`, `table.differences-only`, `load.long-job-survives`, `nav.peek-split-view`, `overlay.side-panel-over-modal`, `overlay.selection-toolbar`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

## Ruled out by profile

- `start.checklist`: needs trait:setup
- `start.defaults-postpone`: needs trait:setup
- `fl.magnetic-button`: needs register!=utilitarian

## Scouted this run

Skipped: --offline.

## Fix first

Nothing seen in passing. burnish does not review defects; loupe does.

## Worth checking

- `feedback.selection-glide` on s13: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s40: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s57: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s76: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s96: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s126: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s156: presence unknown (selection_indicator not measured)
- `type.proximity-grouping`: tally's Settings already spaces pairs by hierarchy: label to field tight, 0.9rem plus the error line between fields, 2.5rem before the Your data section, as the screenshot shows.
- `type.text-box-trim`: tally uses system-ui, whose metrics centre labels in its buttons; the screenshots show Add task, Delete and Account labels sitting centred.
- `type.stable-weight`: tally's side nav bolds the current page, but each item is its own block line in a 200px column (and a scroller on mobile), so the bold pushes nothing; the filter tabs keep weight and move a pill.
- `feedback.anti-flicker-guard`: tally's task list renders from the localStorage cache on the first frame and shows a matched skeleton only on a cold load, so there is no spinner to flash.
- `feedback.anti-flicker-guard`: tally's Settings shows its empty fields at once and fills them when /api/settings returns; there is no loading indicator to guard.
- `feedback.confirm-on-control`: In tally the new task appears as a pending row in the list on the same frame as Add task, which is the confirmation; a Saved label on the button would repeat it on a frequent action.
- `feedback.confirm-on-control`: tally's Ask button is replaced by Stop while streaming and the answer itself is the result.
- `load.skeleton-layout-true`: tally's Settings fields are already laid out empty and fill in place when /api/settings returns, so nothing shifts; bars over inputs would hide fields people may start typing in.
- `start.sample-data`: tally is a team workspace whose list fills with the team's real tasks, and its empty states already teach the one action (add a task); sample tasks would mix into shared hours totals.
- `start.contextual-tips`: tally already puts its tips where they are used: teaching empty states per filter, the N/? kbd hints beside the field and in the menu, and the shortcut explanation in Settings.
- `search.recents`: tally's searches are short task titles typed against a week's list; nothing in the product suggests people repeat queries.
- `search.typo-tolerance`: tally searches a short list of the team's own task titles with live filtering, so a miss is visible at once and fixed by the next keystroke.
- `ai.regenerate-branch`: tally's assistant answers factual questions about the team's own tasks (open hours, which tasks are open), which have one right answer; the block's Avoid names convergent tasks.
- `ai.uncertainty`: tally's assistant reports counts and titles computed from the task list, not inferred claims.
- `ai.disclosure`: tally's answers appear only on the page named Assistant, under the asked question, in their own box; nothing generated is written into tasks or shared.
- `status.presence`: tally's tasks are edited one field at a time (done, title) and the activity feed already says who did what; nothing in it is co-edited live.
- `pwa.badging`: tally has no notifications or unread items; an open-task count on the icon would be a standing number, not something that needs the person.
- `pwa.share-target`: tally's tasks are short titles typed by the team at a desk; nothing in the product suggests tasks arrive as links or text from other apps.

## Coverage

- Screens: u1 http://127.0.0.1:5401/index.html (driven), u2 http://127.0.0.1:5401/settings.html (driven), u3 http://127.0.0.1:5401/projects.html (driven), u4 http://127.0.0.1:5401/assistant.html (driven), u5 http://127.0.0.1:5401/index.html?filter=all (driven), u6 http://127.0.0.1:5401/index.html?filter=open (driven), u7 http://127.0.0.1:5401/index.html?filter=done (driven)
- Packets answered: 12
- Changed by the reviewer: s11 frequency occasional → frequent (Ticking a task done is tally's main repeated action, many times a day); s94 frequency occasional → frequent (Same done checkbox on the all-filter view); s124 frequency occasional → frequent (Same done checkbox on the open-filter view, where most ticking happens); s154 frequency occasional → frequent (Same done checkbox on the done-filter view (unticking)); s20 frequency occasional → frequent (The task list is the home screen, scanned every visit); s133 frequency occasional → frequent (Task list on the open filter, the main working view); s12 frequency occasional → frequent (Adding tasks is the second core verb, several times a day); s10 frequency occasional → frequent (New-task field, reached with N); s10 trigger pointer → both (N shortcut focuses #new-title (public/app.js SHORTCUTS)); s9 trigger pointer → both (/ shortcut focuses #search (public/app.js SHORTCUTS)); s25 trigger pointer → both (? opens the shortcuts dialog); s17 frequency occasional → frequent (Open hours changes on every tick, add and delete); s14 frequency occasional → constant (Sticky header on every page); s13 frequency occasional → constant (Main nav on every page); profile register balanced → utilitarian (set in the profile step)
- Assumptions: No one to ask; profile inferred from source and screenshots. Register set to utilitarian (not balanced): a work tool for logging hours, plain system type, one accent; the existing completion burst is the only flourish. Dropped the subscription trait: server.mjs has no billing or plan, the match at server.mjs:16 is not a subscription. Projects sort is in-memory only; no filtered table surface exists, so the sort-in-URL survey item rides on the table rather than a filter. Settings form is three fields, not a long form; no draft guard surface is claimed.
- Scouting: skipped (--offline). Refute pass: {"stands":1,"falls":5,"unsure":0}.
- Requests held and aborted while probing: 13

## Offer

- Nothing to build.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
