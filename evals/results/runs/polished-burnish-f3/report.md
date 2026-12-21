# burnish report: Tasks · tally

Reviewed 2026-12-21 · 7 screen(s) · 175 surfaces · burnish 1

## Where it stands

*2 surface(s) were stated by the reviewer, not detected.*

tally is already a carefully built small team task tool: optimistic writes with rollback, Undo plus a 30-day Recently deleted list, URL-held filters, cached-first loading, a switchable single-key shortcut layer, and one rare completion burst. Most catalogue patterns are present or do not fit its short lists. The upgrades left are about getting to things and making the numbers mean something: keep the Projects sort in the URL, give the task list an arrow-key cursor, keep the assistant's starter questions available after an answer, let people set hours on tasks so Open hours reflects their own work, link assistant answers to the tasks they used, and accept shared links as new tasks on installed Android.

Already there: 24 foundation, 16 feel, 34 flow, 1 signature.

## House rules

- **motion.** tally moves only to report a state change the person caused: the filter pill, a collapsing row, rolled digits. Dialogs, sorts and panels people reach by keyboard or rarely open stay instant; do not add motion to tables or help overlays. *(from r38, r41, r42, r40)*
- **feedback and messages.** Results show on the control or in the region that changed (Saved ✓ on the button, Copied on the link button, Undo in the status line under the list); there is no toast layer and none should be added. *(from r35, r49, r47)*
- **forms.** Quick add stays one required field; anything else (hours) is optional and editable later in place. Settings keeps one explicit Save for its declarative controls. *(from p6, r54, r18)*
- **lists and data.** Lists and tables in tally are short (a week of tasks, 30 projects): no paging, virtualising, density or column controls; spend effort on reaching rows and on the meaning of the numbers. *(from p2, p6, r60, r38)* Check this rule: p2 fell in the refute pass.
- **navigation and state.** Any view someone could send to a teammate keeps its state in the URL, as Tasks already does with ?filter and ?q; Projects sort follows. *(from p3)* Check this rule: p3 fell in the refute pass.
- **loading.** Static skeletons shaped like the content, replaced in place, and cached tasks first with 'Updating…'; no spinners or shimmer. *(from r35, r46)*
- **keyboard.** Every keyboard path is listed in the ? dialog and single-key shortcuts stay switchable in Settings; new keys (arrows in the list) join that list. *(from p2, r36)* Check this rule: p2 fell in the refute pass.
- **emphasis.** The only flourish is the burst when the last open task is ticked; register is utilitarian with a signature budget of 0, so no other celebratory or decorative effect is added. *(from r47, r49)*

## Roadmap

Nothing to build: every candidate is already there or was rejected.

## Off catalogue

### 1. Each tally task's hours figure can be set when adding (optional field) and chang · adopt
- What: Each tally task's hours figure can be set when adding (optional field) and changed in place on the row, so the Open hours total reflects real estimates.
- Where: [public/app.js:20](public/app.js#L20) (u1 #tasks)
- Because: tally's headline number is Open hours, but tasks added in the app are fixed at 0 h in Inbox with no control to change the hours, so the total only moves for seeded tasks.
- Evidence: s17.live, s20.count_in_container, p.core_verbs
- Cost: effort M; a11y: 3.3.2: labelled number input with unit; 1.3.1; risk: PATCH already accepts any field; validate hours server-side
- Grade: J · tier flow · refute: stands
- Verify: Add a task with 2 h: Open hours rises by 2 h; change a row's hours from 2 to 1.5: the total rolls down by 30 min.

- Avoid when: Adding a required field to the quick add; turning the row into a form; timers.

## Already there

- `motion.tokens` on s0 (s0.motion_tokens)
- `motion.reduced-motion-complete` on s0 (s0.reduced_motion)
- `scroll.contain-inner` on s22, s63, s105, s135, s165 (s22.contained, s63.contained, s105.contained, s135.contained, s165.contained)
- `surface.color-scheme` on s0 (s0.color_scheme)
- `surface.theme-color-chrome` on s0 (s0.theme_color)
- `type.tabular-nums` on s17, s62, s100, s130, s131, s160, s161 (s17.tabular, s62.tabular, s100.tabular, s130.tabular, s131.tabular, s160.tabular, s161.tabular)
- `layout.anchor-offset` on s14, s15, s41, s58, s59, s77, s97, s98, s127, s128, s157, s158 (s14.anchor_offset, s15.anchor_offset, s41.anchor_offset, s58.anchor_offset, s59.anchor_offset, s77.anchor_offset, s97.anchor_offset, s98.anchor_offset, s127.anchor_offset, s128.anchor_offset, s157.anchor_offset, s158.anchor_offset)
- `layout.input-capability-queries` on s0 (s0.hover_gated)
- `type.hierarchy-roles` on s16 (s16.balanced)
- `type.line-height-by-size` on s16 (s16.balanced)
- `type.tracking-by-size` on s16 (s16.balanced)
- `type.three-text-levels` on s44 (s0.dark_theme, s0.color_scheme)
- `type.proximity-grouping` on s44 (s44.count_in_container)
- `surface.dark-rim-light` on s24 (s0.dark_theme, s0.color_scheme)
- `surface.alpha-borders` on s61 (s0.dark_theme)
- `surface.hue-consistent-neutrals` on s0 (s0.dark_theme)
- `surface.overscroll-canvas-match` on s0 (s0.dark_theme, s14.sticky)
- `overlay.anchor-positioning` on s24 (s24.origin)
- `overlay.invoker-commands` on s25 (s0.shortcut_help)
- `overlay.find-in-page-collapsed` on s23 (s23.height_animated)
- `i18n.locale-format` on s17 (s17.tabular, s17.live)
- `list.no-dead-zones` on s20 (s20.count_in_container)
- `load.interaction-budget` on s0 (s29.optimistic)
- `nav.prerender-on-intent` on s0 (s0.prefetch)
- `feedback.instant-pending` on s29, s30, s50, s112, s113, s142, s143, s172, s173 (s29.pending_state, s29.optimistic, s30.pending_state, s30.optimistic, s50.pending_state, s50.optimistic, s112.pending_state, s112.optimistic, s113.pending_state, s113.optimistic, s142.pending_state, s142.optimistic, s143.pending_state, s143.optimistic, s172.pending_state, s172.optimistic, s173.pending_state, s173.optimistic)
- `feedback.copied-in-place` on s5, s88, s118, s148 (s5.copied_feedback, s88.copied_feedback, s118.copied_feedback, s148.copied_feedback)
- `list.remove-collapse-undo` on s20, s103, s133, s163 (s20.row_removal, s103.row_removal, s133.row_removal, s163.row_removal)
- `motion.height-auto` on s23, s106, s136, s166 (s23.height_animated, s106.height_animated, s136.height_animated, s166.height_animated)
- `overlay.origin-aware` on s24, s45, s64, s80, s107, s137, s167 (s24.origin, s45.origin, s64.origin, s80.origin, s107.origin, s137.origin, s167.origin)
- `feedback.press-scale` on s2 (s2.press_feedback, s2.transition)
- `feedback.confirm-on-control` on s32 (s50.pending_state)
- `feedback.number-roll` on s17 (s17.live, s17.tabular)
- `list.empty-transition` on s20 (s20.empty_state, s20.row_removal)
- `list.partial-update` on s175 (s20.row_removal)
- `motion.interruptible` on s23 (s23.height_animated)
- `load.skeleton-layout-true` on s28 (s28.skeleton, s66.skeleton)
- `overlay.dialog-light-dismiss` on s25 (s0.shortcut_help)
- `surface.scroll-edge-shade` on s14 (s14.sticky, s14.edge_shade)
- `surface.scrollability-hints` on s63 (s63.contained, s22.contained)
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
- `start.contextual-tips` on s0 (s0.shortcut_help)
- `search.scope` on s9 (s0.shortcut_help)
- `search.zero-results` on s9 (s20.empty_state)
- `table.mobile-labels` on s62 (s62.frozen_header)
- `form.validation-timing` on s39 (s39.validates_on)
- `form.focus-first-error` on s39 (s39.validates_on)
- `form.autosave-vs-explicit` on s39 (s50.pending_state)
- `form.paste-friendly` on s35 (s35.autocomplete_missing)
- `form.name-fields` on s35 (s35.autocomplete_missing)
- `undo.tiered-guard` on s4 (s4.confirm, s4.restore_path)
- `undo.soft-delete` on s4 (s4.restore_path)
- `status.activity-history` on s0 (s4.restore_path)
- `load.wait-ladder` on s28 (s28.skeleton, s28.load_ms)
- `load.optimistic` on s29 (s29.optimistic, s30.optimistic)
- `load.stale-while-revalidate` on s28 (s28.skeleton)
- `load.degraded-partial` on s0 (s26.error_retry)
- `nav.url-as-state` on s174 (s20.row_removal)
- `nav.back-restores` on s0 (s0.reduced_motion)
- `nav.remember-last-choice` on s0 (s20.row_removal)
- `kbd.single-key-off-switch` on s0 (s0.shortcuts)
- `kbd.layout-aware` on s0 (s0.shortcuts)
- `pwa.install` on s0 (s0.theme_color)
- `overlay.back-closes` on s25 (s0.shortcut_help)
- `trust.export` on s0 (s33.is_anchor)
- `fl.particle-burst` on s11 (s0.reduced_motion)

## Considered and rejected

**cost-exceeds-gain**
- `type.text-box-trim` on s1: tally's buttons are bordered pills with system-ui text already optically centred in the screenshots; trimming would change every button's height for no visible gain.
- `type.stable-weight` on s13: tally's side nav changes weight only between pages of a multi-page app, so the bold current item never shifts neighbours within a page.
- `feedback.anti-flicker-guard` on s28: tally's loading indicator is a static, unanimated skeleton baked into the HTML and replaced in place (or the cached list shows first), so there is no spinner to flash.
- `list.sort-rows-travel` on s62: tally's Projects rows hold no selection, focus or edit state, the sort button keeps focus in the header, and the arrow plus aria-sort already say what changed; animating 30 rows on an occasional table adds motion for little.
- `list.swipe-actions` on s20: Every tally task row already shows Rename and Delete buttons and ticks by tapping anywhere on the label, so a swipe would duplicate a visible one-tap path on a short list.
- `motion.softer-exits` on s23: tally's Activity panel closes in the same 200 ms it opens; the person closing it is looking away already, and the account menu, the one overlay, already exits faster with --dur-0 and --ease-in.
- `motion.top-layer-enter-exit` on s25: tally's shortcuts dialog is a three-line help card opened both from the ? key and the Account menu; it appears instantly, which suits the keyboard path, and a fade would add motion to the one path that should have none for little gain on the other.
- `motion.stage-focus-dim` on s25: tally's shortcuts dialog already dims the page with a static --scrim backdrop; fading it in on a small help card opened partly by keyboard adds nothing people need.
- `ai.smooth-stream` on s83: tally's assistant already receives one word every 120 ms from /api/ask and appends it as it arrives, so the cadence is already even.
- `ai.stick-to-bottom` on s83: tally's assistant answers are one or two sentences in a box under the question and never scroll the page.
- `load.skeleton-layout-true` on s48: tally's Settings fields are already on the page at their final size and fill in when /api/settings returns; a skeleton over three inputs would only hide them.
- `overlay.speed-dial` on s2: tally creates one kind of thing, a task, and the new-task field with Add task is already inline above the list and reachable with N.
- `overlay.search-expand` on s9: tally's header search is already an always-visible field reached with /, and the header has room for it on both desktop and phone.
- `surface.press-elevation` on s2: tally's buttons are flat bordered or filled faces that already scale on press; adding lift and sink would stack a second press effect on the same control.
- `gesture.hold-to-confirm` on s4: Deleting a tally task is recoverable: Undo appears at once and Recently deleted keeps it for 30 days, so a hold would slow a reversible action.
- `gesture.slide-to-confirm` on s4: Deleting a tally task has Undo and a 30-day Recently deleted list, so nothing irreversible needs a slide.
- `start.sample-data` on s0: tally is a shared team workspace whose tasks and activity are real team data from the start; there is no first-run empty account to seed.
- `search.autocomplete` on s9: tally's search filters the task list itself as you type, so the results already are the suggestions.
- `search.recents` on s9: tally searches one short list of a team's weekly tasks; queries are a word or two and rarely repeated.
- `search.typo-tolerance` on s9: tally searches a handful of task titles the team wrote this week, visible on the same screen, so a near miss is seen at once.
- `search.settings` on s0: tally's Settings is one short page of four controls, and the keyboard setting already has its own anchor (#keys-pref) linked from the shortcut dialog.
- `table.columns-persisted` on s62: tally's Projects table has four columns that all fit on a phone (u3-mobile); there is nothing to hide.
- `table.density-toggle` on s62: tally's Projects table is 30 rows of four short columns in a 420px scroller; one density serves it.
- `table.virtualise-findable` on s62: tally's Projects table renders 30 rows; there is nothing to virtualise.
- `table.paging-model` on s62: tally's 30 projects scroll inside one box with a sticky total row; paging would split a list people scan whole.
- `ai.edit-resend` on s83: tally's question field keeps the question after Ask, so editing it and pressing Ask already reruns it; the conversation is one answer long.
- `ai.disclosure` on s83: tally's answers appear only on the page named Assistant under the question that was asked, and are never saved into tasks or sent anywhere, so a label would repeat the page title.
- `form.smart-defaults` on s12: tally's quick add takes only a title; every new task lands in Inbox, so there is no choice to default.
- `status.offline-queue` on s0: tally has a manifest but no service worker, so it does not open offline; while online-but-failing, each write already rolls back with a message and the cached list is labelled as last saved.
- `status.presence` on s0: tally's tasks are one-line items ticked in a second; there is no long-lived shared editing surface where seeing who else is here changes what people do.
- `load.stale-while-revalidate` on s66: tally's Projects page is opened occasionally and its skeleton covers the short load; caching hours and cost figures risks showing stale money.
- `nav.recents-pins` on s0: tally has four pages and one task list, all in the side nav.
- `kbd.command-palette` on s0: tally has four pages in an always-visible side nav and three single-key shortcuts that cover its two core verbs and search; a palette would list little more than those.

**native-does-it**
- `layout.safe-areas` on s0: tally's viewport meta does not set viewport-fit=cover, so the browser and the standalone PWA keep content inside the safe area already.
- `gesture.keyboard-avoidance` on s10: tally's new-task field and Add button sit in the upper half of the Tasks page on a phone (u1-mobile) and settings fields are near the top, so the browser's scroll-into-view keeps them visible; there is no bottom-fixed bar.

**evidence-thin**
- `layout.logical-properties` on s0: tally ships English only (lang=en) and formats numbers by locale but has no right-to-left language; the few physical left/right rules are on the sticky table column and menu fallback.
- `ai.uncertainty` on s83: tally's assistant answers counts and titles computed from the task list, with nothing uncertain to flag.
- `pwa.badging` on s0: tally has no unread or waiting-on-you items; open tasks are a weekly plan, and a permanent count on the icon would not mean 'something needs you'.
- `i18n.language-switch` on s0: tally's interface ships in English only; it formats numbers and dates by locale but has no translations to switch between.

**frequency**
- `feedback.selection-glide` on s13: tally's side nav is on every page and changes only across page loads; the filter tabs on Tasks already glide their pill (tasks.js placePill).

**no-surface**
- `feedback.icon-morph` on s1: tally's Account button is a text label, not a hamburger icon, so there is nothing to morph.
- `ai.reasoning-disclosure` on s83: tally's assistant streams no reasoning, only the answer.
- `surface.scroll-edge-shade` on s15: In tally this element is the Activity feed's sticky edge hint, not a header; the feed's top and bottom hints are judged under scrollability-hints.
- `list.multi-select-bulk`: Named in survey v5, but no surface of the kind it needs was found or added.
- `form.draft-recovery-guard`: Named in survey v12, but no surface of the kind it needs was found or added.
- `table.inline-edit` on s62: tally's Projects table is a read-out of logged hours and cost; nothing in it is edited by people.

**withdrawn**
- `type.balance-pretty` on s44: Fails: 'short paragraphs may leave a lone word' is true of any product with paragraphs; I saw no widow in the screenshots of tally's Settings or empty states.

**refuted**
- `list.keyboard-navigation` on s20: The Tasks list is a short list of four rows whose checkbox, Rename and Delete already work with Tab, so a roving cursor only refines a path that works rather than fixing a defect or a problem people meet in ordinary use of this small list.
- `table.saved-views` on s62: The Projects table has one sort control, no filters, grouping or column choice, and is used occasionally, which is the Avoid case where a URL holding the sort would already be the saved view, so named shared views have nothing to save.
- `ai.citations` on s83: The assistant is a secondary, occasional surface whose answers already name the open tasks in the text (server.mjs /api/ask), so linking sources is a refinement of something that works, not a core-task problem or a defect.
- `ai.prompt-suggestions` on s83: assistant.html already shows three labelled, data-specific starter questions on the empty prompt, so the product already teaches what the assistant can do, and follow-ups after an answer would only refine it.
- `pwa.share-target` on s0: tally's core verbs (add, tick, total task hours) do not start from content shared out of other apps, so this hits the Avoid case of an app with no clear thing to do with a shared item, and a share-sheet entry would serve no ordinary use.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.banding-avoidance`, `layout.container-queries`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `ai.tool-call-card`, `ai.plan-approve`, `ai.progress-trace`, `ai.regenerate-branch`, `ai.memory-controls`, `start.permission-priming`, `form.save-status`, `form.forgiving-formats`, `table.differences-only`, `load.long-job-survives`, `nav.peek-split-view`, `overlay.side-panel-over-modal`, `overlay.selection-toolbar`, `status.conflict`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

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
- `layout.logical-properties`: tally ships English only (lang=en) and formats numbers by locale but has no right-to-left language; the few physical left/right rules are on the sticky table column and menu fallback.
- `ai.uncertainty`: tally's assistant answers counts and titles computed from the task list, with nothing uncertain to flag.
- `pwa.badging`: tally has no unread or waiting-on-you items; open tasks are a weekly plan, and a permanent count on the icon would not mean 'something needs you'.
- `i18n.language-switch`: tally's interface ships in English only; it formats numbers and dates by locale but has no translations to switch between.

## Coverage

- Screens: u1 http://127.0.0.1:5403/index.html (driven), u2 http://127.0.0.1:5403/settings.html (driven), u3 http://127.0.0.1:5403/projects.html (driven), u4 http://127.0.0.1:5403/assistant.html (driven), u5 http://127.0.0.1:5403/index.html?filter=all (driven), u6 http://127.0.0.1:5403/index.html?filter=open (driven), u7 http://127.0.0.1:5403/index.html?filter=done (driven)
- Packets answered: 12
- Changed by the reviewer: s11 frequency occasional → frequent (ticking tasks done is the main thing people do on the Tasks page several times a day); s20 frequency occasional → frequent (the task list is the home screen and is read on every visit); s12 frequency occasional → frequent (adding a task is the second core verb, done many times a day); s10 frequency occasional → frequent (the new-task field is reached by N and used for every add); s10 trigger pointer → both (N focuses it (aria-keyshortcuts=N in index.html:44)); s9 trigger pointer → both (/ focuses search (app.js SHORTCUTS)); s14 frequency occasional → constant (sticky header is on screen on every page at all times); s13 frequency occasional → constant (the side nav is on every page); s17 frequency occasional → frequent (open hours changes on every tick and add); profile register balanced → utilitarian (set in the profile step)
- Assumptions: No .burnish.md and nobody to ask: purpose and audience read from page titles, server.mjs seed data and copy. Register set to utilitarian: a work tool with dense list and table surfaces and one quiet completion burst. Dropped the subscription trait: server.mjs has no plan or billing; cost column is project cost, not a subscription. Projects is consulted occasionally, not daily. form.draft-recovery-guard dropped from survey: the settings form is three short fields, not a long form.
- Scouting: skipped (--offline). Refute pass: {"stands":1,"falls":5,"unsure":0}.
- Requests held and aborted while probing: 13

## Offer

- Nothing to build.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
