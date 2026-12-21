# burnish report: Tasks · tally

Reviewed 2026-12-21 · 7 screen(s) · 169 surfaces · burnish 1

## Where it stands

*1 surface(s) were stated by the reviewer, not detected.*

tally is already a carefully built task tool: optimistic updates with rollback, cached list with quiet refresh, URL-held filters, undoable soft delete, a single-key shortcut off switch, scroll-state edge shadows, anchored menus and view transitions were all measured or read as present. Of the catalogue candidates only one upgrade survives: an arrow-key cursor through the task list, so the keyboard-first daily list takes one tab stop instead of three per task. Everything else was rejected for frequency, register, a missing surface or because tally already does it. Outside burnish's scope and worth a look: new tasks are always created in Inbox with 0 hours and there is no control to set either, so the Open hours total never includes tasks people add; and the assistant answers any unmatched question, including its own placeholder 'Where did my hours go?', with a fixed sentence.

Already there: 25 foundation, 17 feel, 34 flow, 0 signature.

## House rules

- **motion.** tally's motion stays as it is: 80-200 ms ease-out tokens, skipped for keyboard input and reduced motion. Add no motion to the side nav, the keyboard-opened shortcut dialog or project-table sorting, and no second press effect on buttons. *(from r43, r45, r48, r54)*
- **feedback and messages.** Confirm in the place the result appears: the new row for Add task, the streamed answer for Ask, the button label only for the rare settings Save. Do not add a toast or a label change on actions done many times a day. *(from r41, r42)*
- **forms.** Keep forms short and explicit: one Save per form, validate on leave and clear on fix, free-text phone. Add no autosave, masks or prefilled sample data. *(from r17, r56)*
- **lists and data.** The task list is the core surface: deletes stay one click with Undo and the 30-day Recently deleted list, never a hold, slide or confirm dialog; keyboard movement through rows is the next upgrade. *(from p1, r52, r53, r49)* Check this rule: p1 fell in the refute pass.
- **navigation and state.** View state lives in the URL (?filter=, ?q=) with localStorage only as the default when the URL is silent. Pages stay plain documents with prefetch and cross-document transitions; no command palette, recents or collapsing search for four pages. *(from r51, r5, r6)*
- **loading.** Show cached or skeleton content in place and say 'Updating…' quietly; add no delayed spinners or loading guards on top. *(from r39, r40, r55)*
- **keyboard.** Every new shortcut must respect the Single-key shortcuts setting, ignore keys typed in fields, and appear in the ? dialog; list movement uses arrows, not new letter keys. *(from p1, r38)* Check this rule: p1 fell in the refute pass.
- **emphasis.** Utilitarian register: one bold h1 per page, roles split by weight and the three text levels; the only flourish remains the completion burst when the last open task is ticked. No new signature moments. *(from r28, r29, r30, r31)*

## Roadmap

Nothing to build: every candidate is already there or was rejected.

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
- `type.line-height-by-size` on s15 (s15.balanced, p.purpose)
- `type.three-text-levels` on s43 (s0.dark_theme, p.register)
- `type.proximity-grouping` on s43 (s43.count_in_container, p.purpose)
- `type.balance-pretty` on s15 (s15.balanced, p.purpose)
- `surface.dark-rim-light` on s23 (s0.dark_theme, s0.color_scheme)
- `surface.alpha-borders` on s59 (s0.dark_theme, p.register)
- `surface.hue-consistent-neutrals` on s0 (s0.dark_theme, p.register)
- `surface.banding-avoidance` on s59 (s0.dark_theme, p.register)
- `overlay.anchor-positioning` on s23 (s23.origin, p.platforms)
- `overlay.invoker-commands` on s24 (p.platforms, p.purpose)
- `overlay.find-in-page-collapsed` on s22 (s22.height_animated, p.purpose)
- `i18n.locale-format` on s16 (s16.live, s16.tabular, p.traits)
- `list.no-dead-zones` on s19 (s19.count_in_container, p.input)
- `list.no-dead-zones` on s23 (p.input, s0.hover_rules)
- `load.interaction-budget` on s0 (p.frequency, p.audience)
- `nav.prerender-on-intent` on s0 (p.platforms, p.purpose)
- `feedback.instant-pending` on s28, s29, s49, s109, s110, s138, s139, s167, s168 (s28.pending_state, s28.optimistic, s29.pending_state, s29.optimistic, s49.pending_state, s49.optimistic, s109.pending_state, s109.optimistic, s110.pending_state, s110.optimistic, s138.pending_state, s138.optimistic, s139.pending_state, s139.optimistic, s167.pending_state, s167.optimistic, s168.pending_state, s168.optimistic)
- `feedback.copied-in-place` on s5, s86, s115, s144 (s5.copied_feedback, s86.copied_feedback, s115.copied_feedback, s144.copied_feedback)
- `list.remove-collapse-undo` on s19, s100, s129, s158 (s19.row_removal, s100.row_removal, s129.row_removal, s158.row_removal)
- `motion.height-auto` on s22, s103, s132, s161 (s22.height_animated, s103.height_animated, s132.height_animated, s161.height_animated)
- `overlay.origin-aware` on s23, s44, s62, s78, s104, s133, s162 (s23.origin, s44.origin, s62.origin, s78.origin, s104.origin, s133.origin, s162.origin)
- `surface.scroll-edge-shade` on s14, s40, s57, s75, s95, s124, s153 (s14.edge_shade, s40.edge_shade, s57.edge_shade, s75.edge_shade, s95.edge_shade, s124.edge_shade, s153.edge_shade)
- `feedback.press-scale` on s2 (s2.press_feedback, s2.transition)
- `feedback.confirm-on-control` on s31 (p.frequency, s31.transition)
- `feedback.number-roll` on s16 (s16.live, s16.tabular)
- `motion.interruptible` on s22 (s22.height_animated, p.frequency)
- `motion.stage-focus-dim` on s24 (p.platforms, p.input)
- `ai.smooth-stream` on s81 (p.audience, p.motion_character)
- `list.empty-transition` on s19 (s19.empty_state, s19.row_removal)
- `overlay.dialog-light-dismiss` on s24 (p.input, p.traits)
- `surface.scrollability-hints` on s61 (s61.contained, p.input)
- `load.skeleton-layout-true` on s27 (s27.skeleton, s27.load_ms)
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
- `search.scope` on s9 (p.input, p.audience)
- `search.zero-results` on s9 (p.purpose, p.input)
- `table.mobile-labels` on s60 (s60.frozen_header, s60.rows)
- `undo.tiered-guard` on s4 (s4.restore_path, s4.confirm)
- `undo.soft-delete` on s4 (s4.restore_path, p.traits)
- `status.activity-history` on s0 (p.traits, p.audience)
- `form.validation-timing` on s38 (s38.validates_on, p.input)
- `form.focus-first-error` on s38 (s38.validates_on, p.input)
- `form.autosave-vs-explicit` on s38 (p.platforms, s49.pending_state)
- `form.paste-friendly` on s10 (s10.autocomplete_missing, p.audience)
- `form.forgiving-formats` on s10 (s10.autocomplete_missing, p.input)
- `ai.prompt-suggestions` on s81 (p.audience, p.core_verbs)
- `load.wait-ladder` on s27 (s27.skeleton, s27.load_ms)
- `load.optimistic` on s28 (s28.optimistic, s29.optimistic)
- `load.stale-while-revalidate` on s27 (s27.skeleton, s27.load_ms)
- `load.degraded-partial` on s0 (p.purpose, p.traits)
- `nav.url-as-state` on s169 (p.traits, p.frequency)
- `nav.back-restores` on s0 (p.traits, p.frequency)
- `nav.remember-last-choice` on s0 (p.frequency, p.traits)
- `kbd.single-key-off-switch` on s0 (s0.shortcuts, p.input)
- `kbd.layout-aware` on s0 (s0.shortcuts, p.platforms)
- `pwa.install` on s0 (s0.theme_color, p.frequency)
- `overlay.back-closes` on s24 (p.platforms, p.input)
- `trust.export` on s0 (p.traits, p.purpose)

## Considered and rejected

**native-does-it**
- `type.tracking-by-size` on s15: tally's headings are about 30px in system-ui, which on Apple platforms is SF with optical sizing; extra negative tracking would double-count, and tally has no all-caps labels to open up.
- `layout.safe-areas` on s0: tally's viewport meta has no viewport-fit=cover and no fixed bottom bar, so the browser already keeps content clear of notches and the insets would be 0.
- `gesture.keyboard-avoidance` on s10: tally's new-task field and Add task button sit high on the mobile screen (u1-mobile) and the assistant prompt sits under the h1; there are no fixed bottom bars, so the browser's own scroll-into-view keeps them visible.
- `form.validation-timing` on s12: tally's new-task form is one required field; the browser's required check and the trim guard cover it, and there is no format to get wrong.

**evidence-thin**
- `type.balance-pretty` on s43: The one paragraph on tally's rare settings page ends on 'JSON file.' with no orphan in either screenshot; adding pretty there fixes nothing visible.
- `type.text-box-trim` on s2: tally's buttons use system-ui, whose labels sit centred in every screenshot (Add task, Delete, Save changes); there is no low or high label to correct.
- `type.stable-weight` on s13: tally's side nav is a fixed 200px vertical list on desktop where bold pushes nothing, and on mobile each page is its own document so the selected weight never changes in place.
- `status.presence` on s0: tally's team edits short task rows a few times a day, and the activity feed already says who changed what; live avatars on a four-person weekly list have nothing in the screens to anchor to.
- `ai.uncertainty` on s81: tally's assistant answers counts and titles computed from the task list; the screens give no case where a hedge would point at a specific doubtful claim.
- `pwa.share-target` on s0: tally's tasks are short titles people type themselves; nothing in the screens or data shows tasks starting from shared links or files.

**cost-exceeds-gain**
- `layout.container-queries` on s0: tally's task rows, table and forms each live in one region of one page and never move into a narrow panel, so the 640px viewport query already matches their container width.
- `layout.logical-properties` on s0: tally ships English strings only with no RTL locale planned, and most new CSS already uses inline/block properties; a retrofit of the few physical ones (sticky first column, menu fallback right) serves no current reader.
- `feedback.anti-flicker-guard` on s27: tally's task list paints the last cached list at once with a quiet 'Updating…' note, and only a first-ever load shows the matched skeleton, so there is no brief spinner to flicker.
- `feedback.confirm-on-control` on s2: Adding a task in tally is the confirmation itself: the new row appears in the list at once and the status line says 'Task added.'; a label change on Add task, pressed many times a day, would only repeat it.
- `list.sort-rows-travel` on s60: tally's 30 project rows hold no focus, selection or inputs, and a header click re-sorts them with the arrow on the sorted column saying what changed; rows sliding past each other in a utilitarian table add motion and no kept state.
- `list.swipe-actions` on s19: On tally's 390px layout every task row already shows its checkbox and Delete in thumb reach, and deletes are undoable; a swipe would add a hidden second route that people on desktop never find.
- `start.contextual-tips` on s0: tally has four screens with labelled controls and teaching empty states; the only hidden features, the N, / and ? keys, are already shown as kbd hints beside the field and in the account menu.
- `search.autocomplete` on s9: tally's search filters a week's task list of a few dozen titles in place as you type; a suggestion list would sit over results that are already filtering.
- `search.recents` on s9: tally's search is a live filter over the visible task list, and the query already lives in the URL (?q=) so Back and shared links bring it back.
- `search.typo-tolerance` on s9: tally searches a short list of task titles people wrote themselves this week; with so few rows a near-miss is visible by eye, and a miss offers to add the task.
- `table.saved-views` on s60: tally's projects table has one sort and no filters, so there is no combination worth naming.
- `table.columns-persisted` on s60: tally's projects table has four fixed columns (Project, Owner, Hours, Cost) that all fit at 390px.
- `table.density-toggle` on s60: tally's one table has 30 rows of four columns inside a 420px scroller with sticky header and totals; a density setting would serve one occasional screen.
- `table.virtualise-findable` on s60: tally's projects table has 30 rows, under the threshold where skipping rendering matters.
- `nav.recents-pins` on s0: tally has four pages in a side nav and no openable objects; there is nothing to list as recent or pin.
- `kbd.command-palette` on s0: tally has about a dozen actions across four pages, all visible on screen or behind N, / and ?; a palette would mostly list the side nav again.

**no-surface**
- `surface.overscroll-canvas-match` on s0: tally's sticky header and page share --bg and the html root is already painted --bg, so overscroll shows the same colour at both ends.
- `overlay.find-in-page-collapsed` on s169: tally's All/Open/Done control filters one list; it has no hidden panels of text to find.
- `list.no-dead-zones` on s77: tally's suggested questions are three separate pill buttons, not a list of rows; the gap between them is the separation between distinct targets.
- `feedback.confirm-on-control` on s67: tally's Ask button is replaced by Stop while the answer streams; the streamed answer is the result, so a success label on Ask has nothing to confirm.
- `ai.stick-to-bottom` on s81: tally's assistant shows one short answer under the question, which stays anchored at the top; there is no growing conversation to follow.
- `ai.reasoning-disclosure` on s81: tally's /api/ask stream returns only answer words; there is no reasoning to disclose.
- `overlay.speed-dial` on s2: tally creates one kind of thing, a task, from an inline field with an N shortcut; there are no sibling create actions to fan out.
- `load.skeleton-layout-true` on s47: tally's settings form renders its real labels and empty fields at once and only fills values in, so there is no placeholder geometry to stand in.
- `search.settings` on s0: tally's settings page has four controls and one data section, short enough to scan.
- `table.inline-edit` on s60: tally's project rows are read-only totals derived from tasks; there is no value to edit there.
- `table.paging-model` on s60: tally's 30 projects load at once in one scroll region with a sticky total; there is no second page to model.
- `form.smart-defaults` on s12: tally's new-task form has a single title field; new tasks land in Inbox with no other field to prefill.
- `ai.citations` on s81: tally's assistant answers from the team's own task list, not retrieved documents, so there is no passage to cite.
- `ai.disclosure` on s81: tally's answers appear only on the page named Assistant and are never saved into tasks, activity or the export, so there is no human content to tell them apart from.
- `i18n.language-switch` on s0: tally ships English strings only; its locale work is number, money and date formatting, so there is no language to switch.

**frequency**
- `feedback.anti-flicker-guard` on s47: tally's settings form is visited rarely and its fields simply fill in without overwriting anything the person already typed (settings.js load).
- `feedback.selection-glide` on s13: tally's side nav is on screen constantly and each item is a full page load; the current page is marked instantly by aria-current with a filled background.
- `motion.top-layer-enter-exit` on s24: tally's shortcut list is opened mostly with the ? key; the frequency gate keeps keyboard-reached surfaces instant, and the account menu already animates with @starting-style.
- `load.stale-while-revalidate` on s64: tally's projects table is opened now and then to check totals, and its matched skeleton covers the wait.

**conflict**
- `motion.softer-exits` on s22: tally's Activity panel stays in place and is reopened often during the day, so the return trip matters as much as the exit; the account menu, which leaves, already exits faster with --dur-0 and --ease-in.
- `overlay.search-expand` on s9: Search is a main way into tally's task list and is reached with /; it is already a visible type-in field in the header, which a collapsed button would hide.
- `gesture.hold-to-confirm` on s4: Deleting a task in tally is reversible: an Undo appears at once and Recently deleted keeps it 30 days, so a hold on a delete used during daily tidying would be friction with nothing to guard.
- `gesture.slide-to-confirm` on s4: tally's task delete is undoable and used by pointer and keyboard; a drag path would fail single-pointer use and guard a reversible action.
- `surface.press-elevation` on s2: tally's buttons are flat and already use press-scale on :active; adding a sink on Add task would stack two press effects in a utilitarian tool.
- `start.sample-data` on s0: tally's task list is a shared team workspace whose open-hours total and activity feed everyone reads; sample tasks would show up in teammates' counts.
- `load.optimistic` on s49: tally's account save is a validated form whose fields must pass checks first; it rightly shows Saving… then Saved on the button instead of pretending success.
- `pwa.badging` on s0: tally's open count is the whole team's week backlog, not items waiting on the person; a badge that rarely reaches zero would be ignored.

**refuted**
- `list.keyboard-navigation` on s19: The task list is a short weekly list (4 rows) in a pointer-first small-team tool rather than a high-volume triage queue, every row control already works by Tab and Space with focus kept across re-renders (render() restores focus by row id), so a roving cursor is a refinement of working keyboard access, not a fix for a defect or a problem met in ordinary use, which the mature-product bar rules out.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `ai.tool-call-card`, `ai.plan-approve`, `ai.progress-trace`, `ai.regenerate-branch`, `ai.edit-resend`, `ai.memory-controls`, `start.permission-priming`, `form.save-status`, `table.differences-only`, `load.long-job-survives`, `nav.peek-split-view`, `overlay.side-panel-over-modal`, `overlay.selection-toolbar`, `status.conflict`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

**deferred**
- `status.offline-queue` after status.conflict: tally is installable and already shows the last cached task list offline, but its tasks are shared by a team; queued ticks and renames replayed later would overwrite teammates' edits until saves are checked against the version they started from.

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

- `feedback.selection-glide` on s13: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s39: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s56: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s74: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s94: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s123: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s152: presence unknown (selection_indicator not measured)
- `type.balance-pretty`: The one paragraph on tally's rare settings page ends on 'JSON file.' with no orphan in either screenshot; adding pretty there fixes nothing visible.
- `type.text-box-trim`: tally's buttons use system-ui, whose labels sit centred in every screenshot (Add task, Delete, Save changes); there is no low or high label to correct.
- `type.stable-weight`: tally's side nav is a fixed 200px vertical list on desktop where bold pushes nothing, and on mobile each page is its own document so the selected weight never changes in place.
- `status.presence`: tally's team edits short task rows a few times a day, and the activity feed already says who changed what; live avatars on a four-person weekly list have nothing in the screens to anchor to.
- `ai.uncertainty`: tally's assistant answers counts and titles computed from the task list; the screens give no case where a hedge would point at a specific doubtful claim.
- `pwa.share-target`: tally's tasks are short titles people type themselves; nothing in the screens or data shows tasks starting from shared links or files.

## Coverage

- Screens: u1 http://127.0.0.1:5401/index.html (driven), u2 http://127.0.0.1:5401/settings.html (driven), u3 http://127.0.0.1:5401/projects.html (driven), u4 http://127.0.0.1:5401/assistant.html (driven), u5 http://127.0.0.1:5401/index.html?filter=all (driven), u6 http://127.0.0.1:5401/index.html?filter=open (driven), u7 http://127.0.0.1:5401/index.html?filter=done (driven)
- Packets answered: 10; skipped: signature: no candidates
- Changed by the reviewer: s19 frequency occasional → frequent (The task list is the home screen of tally and every tick and delete happens in it, many times a day.); s11 frequency occasional → frequent (Ticking a task done is the core verb of tally; people do it many times a day.); s11 trigger pointer → both (Checkboxes are reached by Tab and toggled by Space as often as by click in tally's keyboard-first list.); s12 frequency occasional → frequent (Adding tasks is tally's second core verb and is used several times a day.); s12 trigger pointer → both (The N shortcut focuses the new-task field (public/app.js:22) and Enter submits.); s10 frequency occasional → frequent (The new-task field is where every tally task starts.); s10 trigger pointer → both (Reached by the N shortcut as well as by click.); s9 trigger pointer → both (Search is reached by the / shortcut (public/app.js:19) as well as by click.); s14 frequency occasional → constant (The sticky header is on screen on every tally page at all times.); s13 frequency occasional → constant (The side nav is shown on every tally page.); s16 frequency occasional → frequent (Open hours updates on every tick, add and delete in the tally list.); s4 frequency occasional → frequent (Delete sits on every task row and is used during daily tidying.); s28 frequency occasional → frequent (PATCH on tick fires on every core-verb action in tally.); s29 frequency occasional → frequent (POST on add fires on every new task in tally.); s24 trigger pointer → keyboard (The shortcut dialog opens with ? and is meant for keyboard users.); s24 frequency occasional → rare (People open tally's shortcut list once to learn it.); s5 frequency occasional → rare (Copying a link to a filtered tally view is an occasional sharing act.); s32 frequency occasional → rare (Data export in tally settings is used once in a long while.); s31 frequency occasional → rare (Profile settings in tally are saved rarely.); s38 frequency occasional → rare (The tally account form is visited rarely.); profile register balanced → utilitarian (set in the profile step)
- Assumptions: Nobody to ask; profile is inferred from the source and screenshots. Register set to utilitarian: a dense daily work tool with a 15px system font, muted palette and short motion tokens; the one flourish (completion burst in tasks.js) is the only expressive touch. Dropped the subscription trait: server.mjs:16 is seed task data, no plan, billing or paywall exists in tally. multi-locale kept for formatting only: numbers, money, durations and relative times use Intl with navigator.languages; UI strings are English only. frequent-use surfaces on u5-u7 are the same task screen as u1 with a filter applied; corrections on u1 ids stand for them.
- Scouting: skipped (--offline). Refute pass: {"stands":0,"falls":1,"unsure":0}.
- Requests held and aborted while probing: 13

## Offer

- Nothing to build.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
