# burnish report: Tasks · tally

Reviewed 2026-12-21 · 7 screen(s) · 174 surfaces · burnish 1

## Where it stands

*1 surface(s) were stated by the reviewer, not detected.*

tally is already a carefully built task tool: optimistic updates with rollback, undo plus 30-day trash, a teaching empty state, digit-rolling open hours, a milestone-only completion burst, URL-held filters, cross-document transitions, scroll-state fades and a single-key shortcut off switch. Three small upgrades remain. First, a roving keyboard cursor on the task list so ticking tasks off by keyboard costs one key per row instead of three Tab stops. Second, rows on the Projects table that travel to their new place on sort so a project can be followed between Hours and Cost orders. Third, dropping the bold weight from the current nav item so the horizontal mobile nav stops shifting between pages. Most catalogue patterns were already present or rejected as more than this four-page product needs.

Already there: 24 foundation, 17 feel, 36 flow, 1 signature.

First three moves: **type.stable-weight** (s13).

## House rules

- **motion.** Motion in tally stays on the --dur-0/1/2 and --ease-out/--ease-in tokens and is skipped for keyboard input and reduced motion (the still() rule); panels recalled in place keep one curve both ways, and keyboard-opened overlays stay instant. *(from p2, r40, r41, r38)* Check this rule: p2 fell in the refute pass.
- **feedback and messages.** Confirm on the thing that changed: the new row, the button label, the rolled number; no toasts or extra confirmations where the list or control already shows the result. *(from r37, r36, r42)*
- **forms.** Keep tally's forms short with one explicit save and defaults set by the server; add no fields, autosave or validation timing beyond what Settings already does. *(from r17, r53)*
- **lists and data.** Task rows keep one visible path per action (checkbox, Rename, Delete) and reversible deletes; add no second gesture or guard for an action that Undo and Recently deleted already cover. Table rows keep their identity across sorts. *(from p2, p3, r45, r46, r47)* Check this rule: p2, p3 fell in the refute pass.
- **navigation and state.** View state lives in the URL and Back restores it; selection in navigation is shown by the pill and aria-current, never by a weight change that moves neighbours. *(from p1, r38, r58)*
- **loading.** Show what is already known (cached list, matched skeleton) at once; add no delay timers or second skeleton layouts to sub-second loads. *(from r36, r52)*
- **keyboard.** Every single-key shortcut in tally, including new list keys, goes in the ? dialog and obeys the Single-key shortcuts off switch; keyboard movement is instant. *(from p3, r38, r41)* Check this rule: p3 fell in the refute pass.
- **emphasis.** tally spends its one balanced-register flourish on the last-task burst; no other surface gets pursuit, wipes or decorative motion. *(from r4, r49, r50)*

## Roadmap

### 1. Selection without a weight change · adopt
- What: `type.stable-weight`, form `indicator` [none]
- Where: [public/assistant.html:26](public/assistant.html#L26) (u1 nav)
- Because: On phones tally's side nav becomes a horizontal row (u1-mobile, u3-mobile) and the current item turns 600 weight, so Tasks/Projects/Settings/Assistant shift sideways between pages while the nav cross-fades under its view-transition-name; the current item already has a surface-coloured pill, so the weight change can go.
- Evidence: s13.count_in_container, p.register
- Cost: effort S; a11y: aria-current=page stays set by app.js; the pill background plus aria-current carry selection, not colour alone; risk: the pill on --surface over --bg is a light cue; keep it or add an inset ring
- Grade: C · tier foundation · refute: stands
- Verify: At 390px width, switch between Tasks and Projects and confirm the nav labels keep the same x positions.

## Off catalogue

None.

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
- `type.line-height-by-size` on s16 (s60.balanced, p.platforms)
- `type.three-text-levels` on s44 (s0.dark_theme, p.register)
- `type.proximity-grouping` on s44 (s44.count_in_container, p.purpose)
- `type.balance-pretty` on s16 (s16.balanced, s60.balanced)
- `surface.dark-rim-light` on s24 (s0.dark_theme, s0.color_scheme)
- `surface.alpha-borders` on s19 (s0.dark_theme, p.register)
- `surface.hue-consistent-neutrals` on s0 (s0.dark_theme, p.register)
- `surface.banding-avoidance` on s19 (s0.dark_theme, p.register)
- `overlay.anchor-positioning` on s24 (s24.origin, p.platforms)
- `overlay.invoker-commands` on s25 (p.platforms, p.purpose)
- `overlay.find-in-page-collapsed` on s23 (s23.height_animated, p.purpose)
- `i18n.locale-format` on s17 (s17.tabular, s17.live)
- `list.no-dead-zones` on s20 (s20.count_in_container, p.input)
- `load.interaction-budget` on s0 (p.frequency, p.audience)
- `nav.prerender-on-intent` on s0 (p.platforms, p.purpose)
- `feedback.instant-pending` on s29, s30, s50, s112, s113, s142, s143, s172, s173 (s29.pending_state, s29.optimistic, s30.pending_state, s30.optimistic, s50.pending_state, s50.optimistic, s112.pending_state, s112.optimistic, s113.pending_state, s113.optimistic, s142.pending_state, s142.optimistic, s143.pending_state, s143.optimistic, s172.pending_state, s172.optimistic, s173.pending_state, s173.optimistic)
- `feedback.copied-in-place` on s5, s88, s118, s148 (s5.copied_feedback, s88.copied_feedback, s118.copied_feedback, s148.copied_feedback)
- `list.remove-collapse-undo` on s20, s103, s133, s163 (s20.row_removal, s103.row_removal, s133.row_removal, s163.row_removal)
- `motion.height-auto` on s23, s106, s136, s166 (s23.height_animated, s106.height_animated, s136.height_animated, s166.height_animated)
- `overlay.origin-aware` on s24, s45, s64, s80, s107, s137, s167 (s24.origin, s45.origin, s64.origin, s80.origin, s107.origin, s137.origin, s167.origin)
- `feedback.press-scale` on s2 (s2.press_feedback, s2.transition)
- `feedback.confirm-on-control` on s32 (s32.transition, p.frequency)
- `feedback.selection-glide` on s174 (p.frequency, s13.count_in_container)
- `feedback.number-roll` on s17 (s17.live, s17.tabular)
- `motion.interruptible` on s23 (s23.height_animated, p.frequency)
- `motion.stage-focus-dim` on s25 (p.platforms, p.input)
- `list.empty-transition` on s20 (s20.empty_state, s20.row_removal)
- `overlay.dialog-light-dismiss` on s25 (p.input, p.traits)
- `surface.scroll-edge-shade` on s14 (s14.sticky, s14.edge_shade)
- `surface.scrollability-hints` on s63 (s63.contained, s22.contained)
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
- `search.scope` on s9 (p.input, p.audience)
- `search.zero-results` on s9 (s20.empty_state, p.purpose)
- `table.mobile-labels` on s62 (s62.frozen_header, s62.rows)
- `undo.tiered-guard` on s4 (s4.confirm, s4.restore_path)
- `undo.soft-delete` on s4 (s4.restore_path, p.traits)
- `status.activity-history` on s0 (p.traits, p.audience)
- `form.validation-timing` on s39 (s39.validates_on, p.input)
- `form.focus-first-error` on s39 (s39.validates_on, p.input)
- `form.autosave-vs-explicit` on s39 (p.frequency, p.traits)
- `form.paste-friendly` on s35 (s35.autocomplete_missing, s36.autocomplete_missing)
- `form.forgiving-formats` on s37 (s37.autocomplete_missing, p.audience)
- `form.name-fields` on s35 (s35.autocomplete_missing, p.audience)
- `ai.prompt-suggestions` on s83 (p.traits, p.purpose)
- `ai.disclosure` on s83 (p.traits, p.purpose)
- `load.wait-ladder` on s28 (s28.skeleton, s28.load_ms)
- `load.optimistic` on s29 (s29.optimistic, s30.optimistic)
- `load.stale-while-revalidate` on s28 (s28.skeleton, p.frequency)
- `load.degraded-partial` on s0 (p.traits, p.purpose)
- `nav.url-as-state` on s174 (p.input, p.frequency)
- `nav.back-restores` on s0 (p.platforms, p.traits)
- `nav.remember-last-choice` on s0 (p.frequency, p.input)
- `kbd.single-key-off-switch` on s0 (s0.shortcuts, p.input)
- `kbd.layout-aware` on s0 (s0.shortcuts, p.platforms)
- `pwa.install` on s0 (s0.theme_color, p.traits)
- `overlay.back-closes` on s25 (p.platforms, p.input)
- `trust.export` on s0 (p.traits, p.purpose)
- `fl.particle-burst` on s11 (p.core_verbs, p.register, s11.count_in_container)

## Considered and rejected

**native-does-it**
- `type.tracking-by-size` on s16: tally sets every heading in system-ui, whose Apple cut (SF) switches to its Display optical size at heading sizes; a negative tracking value would double-count.
- `layout.safe-areas` on s0: tally's pages do not set viewport-fit=cover and have no fixed bottom bar, so the browser already letterboxes and the insets would be 0.
- `gesture.keyboard-avoidance` on s10: tally's new-task field and Add task button sit near the top of the page under the header (u1-mobile) and there is no fixed bottom bar, so the browser's own scroll-into-view keeps them visible.
- `feedback.confirm-on-control` on s2: Adding a task in tally puts the new row in the list straight away and announces 'Task added.'; the row is the confirmation.

**cost-exceeds-gain**
- `type.balance-pretty` on s44: The only paragraphs in tally are one- to three-line hints in a 360px column; u2-desktop shows no lone-word last line to fix.
- `layout.container-queries` on s0: tally's components (task rows, trash list, projects table) each live in one region, the main column; none move into a sidebar, so the viewport breakpoint at 640px already matches the container.
- `layout.logical-properties` on s0: tally ships English copy only with no RTL locale planned; a retrofit of app.css would be work for no current user.
- `feedback.anti-flicker-guard` on s28: tally paints the last saved task list from localStorage at once and refreshes under a small 'Updating…' note, so the region keeps usable content while loading and a delay timer would add nothing.
- `motion.softer-exits` on s23: tally's Activity panel is opened and closed in place and recalled often; Avoid says panels that stay nearby keep the same curve both ways. The account menu already exits faster (--dur-0, --ease-in).
- `motion.top-layer-enter-exit` on s25: tally's shortcuts dialog is a rarely opened help card, reached with the ? key as often as from the menu; Avoid says shortcut-opened overlays stay instant, and a fade only for the pointer path would add a second behaviour for little.
- `ai.smooth-stream` on s83: tally's assistant already receives one word per event at an even 120 ms from /api/ask, so a re-chunking buffer would change nothing.
- `list.swipe-actions` on s20: Every tally task row already has a visible Delete button with undo and a 30-day Recently deleted list; a swipe would add a second path for the same action and risks clashing with the horizontally scrolling mobile nav.
- `overlay.search-expand` on s9: Search is a frequent, /-reachable field in tally's header and already fits as a full field on the 390px layout (u1-mobile); collapsing it to a button would add a click to a frequent action.
- `load.skeleton-layout-true` on s48: tally's Settings form renders its empty fields at once and fills three values when /api/settings returns; the layout does not move, so a second skeleton layout would add nothing.
- `start.sample-data` on s0: tally's task list is a shared team workspace (Ana, Ben, Chi, Dev in Activity), where sample tasks would show in teammates' lists and open-hours totals; its teaching empty state already points at Add your first task.
- `start.contextual-tips` on s0: tally has four short pages and already shows its one hidden feature, the N and / shortcuts, inline as <kbd> hints and in the ? dialog.
- `search.autocomplete` on s9: tally's search filters the week's task list in place on every keystroke, so the list itself is the suggestion; a dropdown would repeat it.
- `search.recents` on s9: tally searches one short weekly task list by title, and the query stays in the URL (?q=) for re-use; recent-search history adds little.
- `search.typo-tolerance` on s9: tally's search runs over a handful of task titles the user wrote this week, visible on the same screen; fuzzy matching would mostly add false hits.
- `table.saved-views` on s62: tally's Projects table has four columns and one sort, nothing worth saving as a named view.
- `table.columns-persisted` on s62: tally's Projects table shows four columns that all fit at 390px (u3-mobile); none needs hiding.
- `table.density-toggle` on s62: tally's Projects table is 30 short rows already at a compact padding; a density setting would be a control for no task.
- `table.paging-model` on s62: tally shows all 30 projects in one scrolling box with a sticky total row, which suits a sum people read whole.
- `status.presence` on s0: tally's shared objects are short task rows; per-row avatars across a list are on the Avoid list, and the Activity feed already says who changed what.
- `form.smart-defaults` on s12: tally's new-task form asks only for a title; project (Inbox) and hours (0) are already defaulted server-side.
- `load.optimistic` on s50: tally's Settings save is rare and already shows Saving… then Saved on the button; an optimistic path would hide a failed email change.
- `nav.recents-pins` on s0: tally has four destinations, all always visible in the side nav.
- `kbd.command-palette` on s0: tally has well under 15 actions (add, tick, rename, delete, filter, search, sort, ask) and each already has a visible control; a palette would be a second index of the same few things.
- `pwa.badging` on s0: tally's natural count is open tasks across every followed project, a shared team backlog the user does not own; Avoid says such a badge is always on and gets ignored.

**evidence-thin**
- `type.text-box-trim` on s2: tally's system-ui button labels (Add task, Delete, Save changes) sit visually centred in u1 and u2 screenshots; nothing to correct.
- `ai.citations` on s83: tally's assistant answers from the user's own task list with no retrieval of documents; there is no source passage to cite.
- `ai.uncertainty` on s83: tally's assistant answers short count and list questions about the user's own tasks; nothing in the product shows where a hedge would point.
- `pwa.share-target` on s0: tally's tasks carry only a title, project and hours; nothing in the product shows tasks starting from shared links or files.

**no-surface**
- `surface.overscroll-canvas-match` on s0: tally's sticky header, page and html all paint the same --bg, so overscroll shows the same colour already.
- `overlay.find-in-page-collapsed` on s174: The All/Open/Done control in tally filters one list; it has no hidden panels to search.
- `feedback.icon-morph` on s1: tally's menu button is a text 'Account' button with no hamburger icon to morph.
- `ai.stick-to-bottom` on s83: tally's assistant shows one short answer below the question, not a scrolling conversation.
- `ai.reasoning-disclosure` on s83: tally's assistant streams no reasoning, only the answer text.
- `overlay.speed-dial` on s2: tally has one create action, Add task, beside its field; there is nothing to fan out.
- `surface.scroll-edge-shade` on s15: This detection in tally is a sticky .edge fade element inside a scroller, not a header.
- `search.settings` on s0: tally's Settings is one short page of four fields; the one setting linked from elsewhere already has an anchor (#keys-pref).
- `table.inline-edit` on s62: tally's Projects table is a read-only summary of logged hours and cost; there are no editable project fields.
- `table.virtualise-findable` on s62: tally's Projects table has 30 rows; nothing is slow enough to virtualise.

**frequency**
- `feedback.selection-glide` on s13: tally's side nav is a constant surface on every page and each click loads a new page; its current-page pill should stay put.

**conflict**
- `gesture.hold-to-confirm` on s4: tally's task delete is reversible (Undo bar plus 30-day Recently deleted), so undo already guards it; a hold would add friction to a frequent action.
- `gesture.slide-to-confirm` on s4: tally's task delete is reversible with Undo and Recently deleted, and the app is pointer and keyboard as well as touch.
- `surface.press-elevation` on s2: tally's buttons already use press-scale on :active; Avoid says pick one press language, and tally's flat look has no raised buttons.

**register**
- `fl.magnetic-button` on s2: tally's one signature moment is already the last-task burst on its 'tick a task done' verb, and Add task is a working button people return to many times a day, not a hero CTA.
- `motion.masked-reveal` on s0: tally's balanced budget of one flourish is spent on the completion burst; new task rows and assistant answers are repeated arrivals that should simply appear.

**refuted**
- `list.sort-rows-travel` on s62: projects.html:56 does rebuild #rows with innerHTML, but the cells are plain text with no focusable controls, selection or media, and focus stays on the sort button in the untouched thead. Node reuse would save nothing, the motion would only polish a sort that already works on an occasional-use 30-row table, and the mature-product bar drops refinements like that.
- `list.keyboard-navigation` on s20: #tasks is a short weekly list (4 rows in u1) of native checkboxes and Rename/Delete buttons that already work with Tab and Space. tally is not a triage queue, and a roving-cursor composite would add a mode on a short list, which the Avoid warns against. That makes it a refinement of keyboard access that already works, not a fix for a defect.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `ai.tool-call-card`, `ai.plan-approve`, `ai.progress-trace`, `ai.regenerate-branch`, `ai.edit-resend`, `ai.memory-controls`, `start.permission-priming`, `form.save-status`, `table.differences-only`, `load.long-job-survives`, `nav.peek-split-view`, `overlay.side-panel-over-modal`, `overlay.selection-toolbar`, `status.conflict`, `notif.granular`, `notif.panel`, `trust.all-in-price`

**deferred**
- `status.offline-queue` after status.conflict: tally is installable and already shows the last saved task list when a load fails, but its tasks are shared by the team and writes carry no version check, so queued offline edits would collide; build conflict detection first.

## Ruled out by profile

- `start.checklist`: needs trait:setup
- `start.defaults-postpone`: needs trait:setup

## Scouted this run

Skipped: --offline.

## Fix first

Nothing seen in passing. burnish does not review defects; loupe does.

## Worth checking

- `type.text-box-trim`: tally's system-ui button labels (Add task, Delete, Save changes) sit visually centred in u1 and u2 screenshots; nothing to correct.
- `ai.citations`: tally's assistant answers from the user's own task list with no retrieval of documents; there is no source passage to cite.
- `ai.uncertainty`: tally's assistant answers short count and list questions about the user's own tasks; nothing in the product shows where a hedge would point.
- `pwa.share-target`: tally's tasks carry only a title, project and hours; nothing in the product shows tasks starting from shared links or files.

## Coverage

- Screens: u1 http://127.0.0.1:5401/index.html (driven), u2 http://127.0.0.1:5401/settings.html (driven), u3 http://127.0.0.1:5401/projects.html (driven), u4 http://127.0.0.1:5401/assistant.html (driven), u5 http://127.0.0.1:5401/index.html?filter=all (driven), u6 http://127.0.0.1:5401/index.html?filter=open (driven), u7 http://127.0.0.1:5401/index.html?filter=done (driven)
- Packets answered: 11
- Changed by the reviewer: s11 frequency occasional → frequent (Ticking tasks done is the core loop of the tally task list; done many times a day.); s12 frequency occasional → frequent (The new-task form is the other core verb of tally and is reached with the N shortcut.); s12 trigger pointer → both (tally binds N to focus the new-task field (public/app.js SHORTCUTS).); s10 frequency occasional → frequent (The #new-title field is used every time a task is added.); s10 trigger pointer → both (N focuses it from anywhere on the tasks page.); s9 trigger pointer → both (tally binds / to focus search.); s9 frequency occasional → frequent (Search sits in the header of every tally page and filters the task list as you type.); s20 frequency occasional → constant (The task list is the home screen of tally and is on screen whenever the user is working.); s14 frequency occasional → constant (Sticky header on every tally page.); s13 frequency occasional → constant (Side nav present on every tally page.); s17 frequency occasional → frequent (Open hours update every time a task is ticked, added or deleted.); s4 frequency occasional → frequent (Delete sits on every task row and is used when clearing the week's list.); s6 frequency occasional → frequent (The All/Open/Done filter is switched often on the task list.); s25 trigger pointer → both (The shortcuts dialog opens with ?.)
- Assumptions: Nobody was available to ask; audience and frequency inferred from the activity feed and the task list being the start page. Dropped the subscription trait: server.mjs has no plan, billing or subscription code; 'Billing' is only a project name. Dropped multi-locale: only number and date formatting follow the browser locale (Intl in public/app.js); all copy is English-only. Register kept balanced: the app is dense and work-focused but already carries one completion burst and rolling digits on open hours.
- Scouting: skipped (--offline). Refute pass: {"stands":1,"falls":2,"unsure":0}.
- Requests held and aborted while probing: 13

## Offer

- Build first: type.stable-weight (s13). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
