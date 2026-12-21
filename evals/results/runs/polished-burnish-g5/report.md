# burnish report: Tasks · tally

Reviewed 2026-12-21 · 7 screen(s) · 169 surfaces · burnish 1

## Where it stands

*1 surface(s) were stated by the reviewer, not detected.*

tally is already a carefully built daily task tool: optimistic writes with rollback, undo and a 30-day trash, URL state, skeletons and cached lists, motion tokens gated by input and reduced motion, and a single milestone burst. Three upgrades remain: a roving keyboard cursor on the task list to match its shortcuts, a service worker so the installed app opens read-only offline instead of failing, and keeping the unasked starter questions visible after an Assistant answer.

Already there: 21 foundation, 16 feel, 34 flow, 1 signature.

## House rules

- **motion.** Motion in tally stays on --dur-0..--dur-2 with --ease-out, is skipped for keyboard input and reduced motion, and is never added to constant chrome (nav, header) or keyboard-opened overlays like the shortcuts dialog. *(from r42, r44, r43)*
- **feedback and messages.** Confirm results where they happen (the new row, Saved ✓ on the button, Copied) and report failures in the status line or an inline alert with Try again; no toasts, no confirmation on the core verbs. *(from r41, r54)*
- **forms.** Forms keep one explicit Save, validate on blur and clear on the fix, and accept free-form input such as phone numbers without masks. *(from r18, r39)*
- **lists and data.** Deletes stay reversible through Undo and Recently deleted, never guarded by holds, slides or dialogs; the projects table stays a plain 30-row report without paging, views or virtualisation. *(from r52, r53, r48, r49)*
- **navigation and state.** View state (filter, query) lives in the URL and is remembered locally; pages stay plain multi-page links with cross-document transitions, no SPA router, no palette. *(from r6, r7, r51)*
- **loading.** Whole-list loads use matched skeletons and cached data first; offline should open the last saved list read-only rather than fail write by write. *(from p2, r40, r55)* Check this rule: p2 fell in the refute pass.
- **keyboard.** Every keyboard addition goes through the existing shortcut map, is listed in the ? dialog and obeys the single-key setting; lists get one tab stop with arrow movement. *(from p1)* Check this rule: p1 fell in the refute pass.
- **emphasis.** tally's one flourish is the burst when the last open task is ticked; no other control gets a signature effect, and type stays one h1 per screen in system-ui. *(from r29, r30, r33)*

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
- `type.line-height-by-size` on s15 (s15.balanced, p.purpose)
- `type.three-text-levels` on s43 (s0.dark_theme, s0.color_scheme)
- `type.balance-pretty` on s15 (s15.balanced, s41.balanced)
- `overlay.anchor-positioning` on s23 (s23.origin)
- `overlay.invoker-commands` on s24 (p.platforms, p.purpose)
- `overlay.find-in-page-collapsed` on s22 (s22.height_animated)
- `surface.alpha-borders` on s59 (s0.dark_theme)
- `surface.hue-consistent-neutrals` on s0 (s0.dark_theme)
- `surface.banding-avoidance` on s59 (s0.dark_theme)
- `i18n.locale-format` on s16 (s16.tabular, s16.live)
- `list.no-dead-zones` on s19 (s19.count_in_container, s0.hover_rules)
- `load.interaction-budget` on s0 (p.frequency, p.audience)
- `nav.prerender-on-intent` on s0 (p.platforms, p.purpose)
- `feedback.instant-pending` on s28, s29, s49, s109, s110, s138, s139, s167, s168 (s28.pending_state, s28.optimistic, s29.pending_state, s29.optimistic, s49.pending_state, s49.optimistic, s109.pending_state, s109.optimistic, s110.pending_state, s110.optimistic, s138.pending_state, s138.optimistic, s139.pending_state, s139.optimistic, s167.pending_state, s167.optimistic, s168.pending_state, s168.optimistic)
- `feedback.copied-in-place` on s5, s86, s115, s144 (s5.copied_feedback, s86.copied_feedback, s115.copied_feedback, s144.copied_feedback)
- `list.remove-collapse-undo` on s19, s100, s129, s158 (s19.row_removal, s100.row_removal, s129.row_removal, s158.row_removal)
- `motion.height-auto` on s22, s103, s132, s161 (s22.height_animated, s103.height_animated, s132.height_animated, s161.height_animated)
- `overlay.origin-aware` on s23, s44, s62, s78, s104, s133, s162 (s23.origin, s44.origin, s62.origin, s78.origin, s104.origin, s133.origin, s162.origin)
- `surface.scroll-edge-shade` on s14, s40, s57, s75, s95, s124, s153 (s14.edge_shade, s40.edge_shade, s57.edge_shade, s75.edge_shade, s95.edge_shade, s124.edge_shade, s153.edge_shade)
- `feedback.press-scale` on s2 (s2.press_feedback, s2.transition)
- `feedback.confirm-on-control` on s31 (s31.transition, p.frequency)
- `feedback.number-roll` on s16 (s16.live, s16.tabular)
- `motion.interruptible` on s22 (s22.height_animated)
- `motion.stage-focus-dim` on s24 (p.platforms, p.input)
- `list.empty-transition` on s19 (s19.empty_state, s19.row_removal)
- `overlay.dialog-light-dismiss` on s24 (p.input, p.traits)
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
- `search.scope` on s9 (p.input, p.audience)
- `search.zero-results` on s9 (s19.empty_state, p.purpose)
- `table.mobile-labels` on s60 (s60.frozen_header)
- `undo.tiered-guard` on s4 (s4.confirm, s4.restore_path)
- `undo.soft-delete` on s4 (s4.restore_path, p.traits)
- `status.activity-history` on s0 (p.traits, p.audience)
- `form.validation-timing` on s38 (s38.validates_on)
- `form.focus-first-error` on s38 (s38.validates_on, p.input)
- `form.autosave-vs-explicit` on s38 (s49.pending_state, p.platforms)
- `form.paste-friendly` on s34 (s34.autocomplete_missing, s36.autocomplete_missing)
- `form.forgiving-formats` on s36 (s36.autocomplete_missing, p.input)
- `ai.prompt-suggestions` on s81 (p.audience, p.core_verbs)
- `load.wait-ladder` on s27 (s27.load_ms, s27.skeleton)
- `load.optimistic` on s28 (s28.optimistic, s29.optimistic)
- `load.stale-while-revalidate` on s27 (s27.skeleton, s27.load_ms)
- `load.degraded-partial` on s0 (s25.error_retry, p.purpose)
- `nav.url-as-state` on s169 (p.traits, p.frequency)
- `nav.back-restores` on s0 (p.traits)
- `nav.remember-last-choice` on s0 (p.frequency, p.traits)
- `overlay.back-closes` on s24 (p.platforms, p.input)
- `kbd.single-key-off-switch` on s0 (s0.shortcuts, p.input)
- `kbd.layout-aware` on s0 (s0.shortcuts, p.platforms)
- `pwa.install` on s0 (s0.theme_color, p.traits)
- `trust.export` on s0 (p.traits, p.audience)
- `fl.particle-burst` on s11 (s11.count_in_container, p.core_verbs, p.register)

## Considered and rejected

**evidence-thin**
- `type.hierarchy-roles` on s15: Every tally screen in the screenshots has one bold h1 as the only large text, with labels, rows and buttons at body size; no two roles compete.
- `type.text-box-trim` on s2: In tally's screenshots the system-ui labels on Add task, Delete and Account sit centred in their buttons; there is no low-sitting label to correct.
- `start.contextual-tips` on s0: tally's controls are labelled in plain words, the N and / hints sit beside their fields, and each empty state already says what to do next; no control in the screenshots needs a tip.
- `table.inline-edit` on s60: tally's projects table is a read-only report of hours rolled up from tasks; there are no project fields people edit here.
- `ai.citations` on s81: tally's assistant answers from the team's own task list and names the tasks in its sentences; there are no external passages to cite.
- `ai.uncertainty` on s81: tally's assistant answers count and list the team's own tasks; nothing in the answers seen is a guess that a hedge would mark.
- `ai.disclosure` on s81: tally's assistant output lives only on the page titled 'Ask about your week' and is never saved into tasks, the activity feed or the export, so there is nothing to mislabel.
- `pwa.badging` on s0: tally's open count spans every project the person follows, a shared backlog rather than items they must act on, so an icon badge would sit on permanently.
- `pwa.share-target` on s0: tally tasks are short titles typed in place; nothing in the product suggests tasks arrive as links or text shared from other apps, and its desktop-first audience would not see the share sheet.

**native-does-it**
- `type.tracking-by-size` on s15: tally sets type in system-ui, which on Apple is SF with optical sizing, and has no uppercase labels; the face already tracks by size.
- `layout.safe-areas` on s0: tally does not set viewport-fit=cover and has no fixed bottom bar, so the browser letterboxes and insets are 0.
- `gesture.keyboard-avoidance` on s10: tally's new-task field, Assistant question field and Settings fields sit near the top of their pages with no fixed bottom bar, so the browser's scroll-into-view keeps them and their buttons above the keyboard (mobile screenshots).

**frequency**
- `type.proximity-grouping` on s43: The only paired-text block is the 'Your data' section on tally's Settings page, which people open rarely, and its spacing already separates it from the form above.
- `type.balance-pretty` on s43: The one multi-line paragraph is the export note on tally's rarely visited Settings page; a short last line there costs nothing in the daily task flow.
- `feedback.confirm-on-control` on s2: Add task is tally's core verb, used many times a day; the new row appearing in the list and the 'Task added.' status already confirm it.
- `feedback.selection-glide` on s13: tally's side nav is constant and every item is a full page load; the All/Open/Done segment already has the gliding pill where the switch happens in place.
- `motion.top-layer-enter-exit` on s24: tally's shortcuts dialog is opened by the ? key as well as the menu, so the gate keeps it instant; it is a read-only list.
- `overlay.search-expand` on s9: tally's header search filters tasks live, is reached with /, and is used often; it stays an always-visible field.
- `load.skeleton-layout-true` on s47: tally's Settings form is visited rarely; its fields fill in after load without moving and typed values are never overwritten.

**cost-exceeds-gain**
- `type.stable-weight` on s13: tally's side nav already marks the current page with a surface background plus aria-current; the 600 weight only shifts siblings in the mobile row on a full page load, which people never watch happen.
- `layout.container-queries` on s0: tally's task rows, table and forms each live in one place (main column); no component moves between a wide and a narrow region, so viewport breakpoints already match container width.
- `layout.logical-properties` on s0: tally ships English only with no RTL locale planned; a retrofit has no user, and much of its newer CSS already uses margin-inline and margin-block.
- `feedback.anti-flicker-guard` on s27: tally's task and project loads measured 1.5 s, and the Tasks page paints the cached list from localStorage first; the skeleton shows at once, which the pattern's Avoid prescribes for loads over a second.
- `motion.softer-exits` on s22: tally's Activity panel closes back into its own summary and is reopened in place; the pattern's Avoid keeps the standard curve for recalled panels, and the account menu already exits faster on --dur-0 with --ease-in.
- `ai.smooth-stream` on s81: tally's assistant answers are one or two sentences and already arrive one word every 120 ms, an even cadence.
- `list.sort-rows-travel` on s60: tally's projects table is a read-only report of 30 rows with no focus, selection or media in rows; the sort button keeps focus since only tbody is rewritten.
- `list.swipe-actions` on s19: Every tally task row already shows a named Delete button with undo and a 30-day Recently deleted list; on a desktop-first tool a hidden swipe adds a second path for little.
- `gesture.hold-to-confirm` on s4: Deleting a tally task is reversible: an Undo appears in the status line and the task stays 30 days in Recently deleted, so a hold would only slow a routine daily delete.
- `gesture.slide-to-confirm` on s4: tally's delete is undoable and pointer/keyboard driven; a drag track adds friction and a WCAG 2.5.7 alternative for an action that already has Undo.
- `search.autocomplete` on s9: tally's search filters a week's task list of a few dozen rows live as you type; the filtered list is already the suggestion.
- `search.recents` on s9: tally's search narrows a short weekly list and the query is kept in the URL; recent queries would repeat what typing two letters already shows.
- `search.typo-tolerance` on s9: tally searches a handful of short task titles the team wrote themselves; a fuzzy index would add near-miss matches to a list people can scan.
- `search.settings` on s0: tally's Settings page has four fields and a data export, short enough to scan; the keyboard preference already has its own #keys-pref link.
- `table.saved-views` on s60: tally's projects table has one sort and no filters or columns to choose; named views would store a single click.
- `table.columns-persisted` on s60: tally's projects table has four columns (Project, Owner, Hours, Cost) that fit a 390 px phone.
- `table.density-toggle` on s60: tally has one 30-row table and no spacing tokens; a density setting would be a rewrite for one screen.
- `table.virtualise-findable` on s60: tally's projects table has 30 rows, under the 50-row threshold.
- `table.paging-model` on s60: tally's 30 projects fit one scroller with a sticky totals row; paging would split a sum people read whole.
- `status.presence` on s0: tally's objects are one-line tasks edited in seconds with no detail view, so there is nowhere two people dwell on the same record; presence would need realtime infrastructure the fake API lacks.
- `nav.recents-pins` on s0: tally has four pages and a short weekly task list, all already one click away in the side nav.
- `kbd.command-palette` on s0: tally has four pages and a handful of actions (add, tick, rename, delete, search), under the roughly 15 actions where a palette pays; the side nav and N, / shortcuts already reach them.

**no-surface**
- `overlay.find-in-page-collapsed` on s169: tally's All/Open/Done segment is a set of filter links, not tab panels; there is no hidden panel text to find.
- `ai.stick-to-bottom` on s81: tally's Assistant shows one question and one short answer below it in the page flow; there is no scrolling conversation to follow.
- `ai.reasoning-disclosure` on s81: tally's /api/ask streams only answer text; there is no reasoning to show.
- `overlay.speed-dial` on s2: tally has one create action, a task, already a labelled field and button at the top of the list.
- `form.smart-defaults` on s12: tally's add-task form has a single title field; there is no project, hours or assignee choice to prefill.

**conflict**
- `surface.press-elevation` on s2: tally's buttons are flat with a 1 px line and already acknowledge presses with a 0.97 scale; adding a sink on Add task alone would break that flat system.
- `start.sample-data` on s0: tally is a shared team workspace (Ana, Ben, Chi, Dev in the activity feed); sample tasks would show in teammates' lists and in the open-hours total, and the empty states already teach the first add.
- `load.optimistic` on s49: tally's Settings save validates fields first, so it correctly waits with 'Saving…' rather than showing a false 'Saved'.

**register**
- `fl.magnetic-button` on s2: tally's Add task button is used many times a day next to the field it submits; a pull toward the cursor would fight aim on a daily tool, and tally's one flourish is already spent on completion.

**refuted**
- `list.keyboard-navigation` on s19: The #tasks list is a short weekly list (4 seeded rows in server.mjs) that already works with Tab, focus is restored after render/leave in tasks.js, and N and / already reach add and search, so a roving cursor is a refinement of a working list, and a short list with a composite widget is what the proposal's own Avoid rules out, not a core-task problem or a defect.
- `status.offline-queue` on s0: tasks.js load() already shows the localStorage list with 'Couldn't refresh your tasks. You're seeing the last saved list; nothing was lost.', and every write (tick, add, rename, delete, restore) rolls back with a specific message, and add puts the title back with a Try again button, so offline is already handled another way (degraded-partial plus recoverable-error), and losing connection is not ordinary use of this shared desktop tracker.
- `ai.prompt-suggestions` on s81: After an answer the end() handler in assistant.html returns focus to the #q input, so a second question is one typed line away, and re-showing the two unused canned starters is a refinement of something that already works on an occasional-use page, not a defect, which fails the mature-product bar.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.dark-rim-light`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `ai.tool-call-card`, `ai.plan-approve`, `ai.progress-trace`, `ai.regenerate-branch`, `ai.edit-resend`, `ai.memory-controls`, `start.permission-priming`, `form.save-status`, `table.differences-only`, `load.long-job-survives`, `nav.peek-split-view`, `overlay.side-panel-over-modal`, `overlay.selection-toolbar`, `status.conflict`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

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
- `type.hierarchy-roles`: Every tally screen in the screenshots has one bold h1 as the only large text, with labels, rows and buttons at body size; no two roles compete.
- `type.text-box-trim`: In tally's screenshots the system-ui labels on Add task, Delete and Account sit centred in their buttons; there is no low-sitting label to correct.
- `start.contextual-tips`: tally's controls are labelled in plain words, the N and / hints sit beside their fields, and each empty state already says what to do next; no control in the screenshots needs a tip.
- `table.inline-edit`: tally's projects table is a read-only report of hours rolled up from tasks; there are no project fields people edit here.
- `ai.citations`: tally's assistant answers from the team's own task list and names the tasks in its sentences; there are no external passages to cite.
- `ai.uncertainty`: tally's assistant answers count and list the team's own tasks; nothing in the answers seen is a guess that a hedge would mark.
- `ai.disclosure`: tally's assistant output lives only on the page titled 'Ask about your week' and is never saved into tasks, the activity feed or the export, so there is nothing to mislabel.
- `pwa.badging`: tally's open count spans every project the person follows, a shared backlog rather than items they must act on, so an icon badge would sit on permanently.
- `pwa.share-target`: tally tasks are short titles typed in place; nothing in the product suggests tasks arrive as links or text shared from other apps, and its desktop-first audience would not see the share sheet.

## Coverage

- Screens: u1 http://127.0.0.1:5401/index.html (driven), u2 http://127.0.0.1:5401/settings.html (driven), u3 http://127.0.0.1:5401/projects.html (driven), u4 http://127.0.0.1:5401/assistant.html (driven), u5 http://127.0.0.1:5401/index.html?filter=all (driven), u6 http://127.0.0.1:5401/index.html?filter=open (driven), u7 http://127.0.0.1:5401/index.html?filter=done (driven)
- Packets answered: 11
- Changed by the reviewer: s11 frequency occasional → frequent (ticking tasks done is a core verb on the Tasks list, used many times per day); s12 frequency occasional → frequent (adding a task is the other core verb on Tasks); s12 trigger pointer → both (N shortcut focuses #new-title (public/app.js:22)); s10 frequency occasional → frequent (the new-task field is used every time a task is added); s10 trigger pointer → both (N shortcut focuses it (public/app.js:22)); s19 frequency occasional → frequent (the task list is the home screen, seen on every visit); s9 frequency occasional → frequent (header search filters tasks live and is on every page); s9 trigger pointer → both (/ shortcut focuses search (public/app.js:22)); s14 frequency occasional → constant (sticky header is on screen on every page at all times); s13 frequency occasional → constant (side nav is on every page); s16 frequency occasional → frequent (open-hours total changes on every tick and add); s28 frequency occasional → frequent (PATCH on every tick); s29 frequency occasional → frequent (POST on every add); s24 trigger pointer → both (? opens the shortcuts dialog (public/app.js:22)); s4 frequency occasional → frequent (delete sits on every task row of the daily list); s3 frequency occasional → occasional (renames are less common than ticks); s31 frequency occasional → rare (account settings are saved rarely); s32 frequency occasional → rare (data export is a rare action)
- Assumptions: No .burnish.md and nobody to ask; purpose and audience inferred from server.mjs seed data and page titles. Dropped 'subscription': server.mjs:16 is the seeded task list, there is no billing or plan code. Dropped 'multi-locale': Intl formatters follow navigator.languages but every string is hard-coded English and html lang=en; there is no translation. Core verbs are adding and ticking tasks; the assistant and projects table are secondary. Register balanced: restrained palette and motion tokens, one completion burst already present.
- Scouting: skipped (--offline). Refute pass: {"stands":0,"falls":3,"unsure":0}.
- Requests held and aborted while probing: 13

## Offer

- Nothing to build.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
