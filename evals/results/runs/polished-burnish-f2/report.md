# burnish report: Tasks · tally

Reviewed 2026-12-21 · 7 screen(s) · 174 surfaces · burnish 1

## Where it stands

*1 surface(s) were stated by the reviewer, not detected.*

tally is already a well-finished small task tool: optimistic writes with rollback, Undo plus a 30-day Recently deleted, URL-held filters, cached first paint, Intl formatting, switchable single-key shortcuts and data export are all in place, so most catalogue patterns came back present or rejected. Six proposals remain: put the Projects sort in the URL (p4), add arrow-key movement through the task list (p3), link assistant answers to the task view they describe (p6), fix the two-tone Projects table background (p1), let people set a task's hours where they read them, since new tasks are stuck at 0 h and the Open hours total drifts (p5), and fold Rename and Delete into a row menu on phones so titles stop wrapping to three lines (p2).

Already there: 23 foundation, 17 feel, 35 flow, 0 signature.

## House rules

- **motion.** tally moves only to show a result of the person's own pointer action (row collapse, filter pill, digit roll) at --dur-1/--dur-2 with --ease-out; keyboard input and reduced motion get the same state instantly. No new motion on constant chrome, the keyboard-opened shortcut sheet, or sorts. *(from r45, r49, r51, r54, r8, r9)*
- **feedback and messages.** Feedback lands on the thing that changed (the row, the button label, the Open hours figure) plus one sentence in the page's role=status line; no toasts, and no extra confirm on actions whose result is already visible. *(from r43, r44, r5, r20)*
- **forms.** Forms stay short with an explicit Save; fields are usable while their saved values load, errors show on leave and clear on fix, and nothing gates typing behind a skeleton. *(from r59, r60, r21, r40)*
- **lists and data.** Every value a total depends on must be editable where it is shown (p5); destructive row actions stay one step with Undo and Recently deleted, never hold or slide gates; per-row controls collapse into one menu only where width forces it (p2). *(from p5, p2, r57, r58, r50, p1)* Check this rule: p2 fell in the refute pass.
- **navigation and state.** Any view state a person sets (filter, query, sort) lives in the URL so reload, Back and Copy link return it (p4); answers that summarise tasks link to the view they summarise (p6). *(from p4, p6, r12, r24)* Check this rule: p4, p6 fell in the refute pass.
- **loading.** Show cached or matched-skeleton content at once and say 'Updating…' while it refreshes; no spinners with delay timers for single short fetches. *(from r40, r41, r42, r59, r23)*
- **keyboard.** Single-letter shortcuts stay few, listed in the ? sheet and switchable off in Settings; lists people work through get arrow-key movement instead of more shortcuts (p3), and no command palette while actions number under 15. *(from p3, r53, r45)* Check this rule: p3 fell in the refute pass.
- **emphasis.** Utilitarian register: one accent colour, system type, no signature flourishes added; the existing completion burst on clearing the last open task is the only celebratory moment. *(from r32, r34, r35, r31, r10)*

## Roadmap

Nothing to build: every candidate is already there or was rejected.

## Off catalogue

### 1. The whole scrolling table body sits on one surface colour, so sticky columns and · adopt
- What: The whole scrolling table body sits on one surface colour, so sticky columns and headers do not read as separate strips., adapted: Catalogue has no block for a two-tone sticky column; this is a one-line token fix.
- Where: u3 main > div
- Because: On tally's Projects page the sticky Project column and header are painted --surface while every other cell shows --bg through the transparent table-wrap, so the first column reads as a lighter strip in both desktop and mobile screenshots.
- Evidence: p.purpose, s63.contained
- Cost: effort S; a11y: none; text contrast against --surface is the same as on --bg rows already in the header; risk: none
- Grade: J · tier foundation · refute: stands
- Verify: Open /projects.html in light and dark; the Project column and other columns show one background colour, and the sticky column still hides cells scrolled under it.

- Avoid when: Zebra striping or a second surface colour added to fix it; the problem is a missing background, not a missing contrast step.

### 2. A task row's hours figure can be set in place, the same way its title is renamed · adopt
- What: A task row's hours figure can be set in place, the same way its title is renamed in place., adapted: Catalogue table.inline-edit applies to tables only; this applies its cell-edit form to the hours figure in a task list row.
- Where: [public/app.js:20](public/app.js#L20) (u1 #tasks)
- Because: tally sums task hours into Open hours, but a task's hours can only be seeded server-side: every task added in the app is 0 h, so the headline figure stops reflecting the week. Making the hours figure editable in place, like Rename, lets people set it where they read it.
- Evidence: s20.count_in_container, p.core_verbs, p.purpose
- Cost: effort M; a11y: 4.1.2: the hours figure becomes a button named 'Set hours for <title>' and a number input with inputmode=decimal and a visible unit; risk: Accept minutes or hours ("30 min", "1.5"); the PATCH /api/tasks/:id path already accepts any field
- Grade: J · tier flow · refute: stands
- Verify: Add a task, set its hours to 2, press Enter: the row shows 2 h, Open hours rises by 2 h with the delta badge, and a reload keeps it.

- Avoid when: A separate edit dialog or a time-tracking timer; hours entry that only accepts one format.

## Already there

- `motion.tokens` on s0 (s0.motion_tokens)
- `motion.reduced-motion-complete` on s0 (s0.reduced_motion)
- `scroll.contain-inner` on s22, s63, s105, s135, s165 (s22.contained, s63.contained, s105.contained, s135.contained, s165.contained)
- `surface.color-scheme` on s0 (s0.color_scheme)
- `surface.theme-color-chrome` on s0 (s0.theme_color)
- `type.tabular-nums` on s17, s62, s100, s130, s131, s160, s161 (s17.tabular, s62.tabular, s100.tabular, s130.tabular, s131.tabular, s160.tabular, s161.tabular)
- `layout.anchor-offset` on s14, s15, s41, s58, s59, s77, s97, s98, s127, s128, s157, s158 (s14.anchor_offset, s15.anchor_offset, s41.anchor_offset, s58.anchor_offset, s59.anchor_offset, s77.anchor_offset, s97.anchor_offset, s98.anchor_offset, s127.anchor_offset, s128.anchor_offset, s157.anchor_offset, s158.anchor_offset)
- `layout.input-capability-queries` on s0 (s0.hover_gated)
- `type.hierarchy-roles` on s16 (p.register)
- `type.line-height-by-size` on s16 (p.purpose)
- `type.three-text-levels` on s44 (s0.dark_theme, p.register)
- `type.balance-pretty` on s16 (s16.balanced)
- `surface.dark-rim-light` on s24 (s0.dark_theme, s0.color_scheme)
- `surface.alpha-borders` on s19 (s0.dark_theme)
- `surface.hue-consistent-neutrals` on s0 (s0.dark_theme)
- `surface.overscroll-canvas-match` on s0 (s0.dark_theme, p.input)
- `overlay.anchor-positioning` on s24 (s24.origin)
- `overlay.invoker-commands` on s25 (p.platforms)
- `overlay.find-in-page-collapsed` on s23 (s23.height_animated)
- `i18n.locale-format` on s17 (s17.tabular, p.traits)
- `list.no-dead-zones` on s20 (s20.count_in_container, p.input)
- `load.interaction-budget` on s0 (p.frequency, s0.motion_tokens)
- `nav.prerender-on-intent` on s0 (p.platforms)
- `feedback.instant-pending` on s29, s30, s50, s112, s113, s142, s143, s172, s173 (s29.pending_state, s29.optimistic, s30.pending_state, s30.optimistic, s50.pending_state, s50.optimistic, s112.pending_state, s112.optimistic, s113.pending_state, s113.optimistic, s142.pending_state, s142.optimistic, s143.pending_state, s143.optimistic, s172.pending_state, s172.optimistic, s173.pending_state, s173.optimistic)
- `feedback.copied-in-place` on s5, s88, s118, s148 (s5.copied_feedback, s88.copied_feedback, s118.copied_feedback, s148.copied_feedback)
- `list.remove-collapse-undo` on s20, s103, s133, s163 (s20.row_removal, s103.row_removal, s133.row_removal, s163.row_removal)
- `motion.height-auto` on s23, s106, s136, s166 (s23.height_animated, s106.height_animated, s136.height_animated, s166.height_animated)
- `overlay.origin-aware` on s24, s45, s64, s80, s107, s137, s167 (s24.origin, s45.origin, s64.origin, s80.origin, s107.origin, s137.origin, s167.origin)
- `feedback.press-scale` on s1 (s1.press_feedback, s1.transition)
- `feedback.confirm-on-control` on s32 (s32.transition, p.frequency)
- `feedback.number-roll` on s17 (s17.live, s17.tabular)
- `ai.smooth-stream` on s83 (p.motion_character)
- `list.empty-transition` on s20 (s20.empty_state, s20.row_removal)
- `motion.interruptible` on s23 (s23.height_animated)
- `motion.stage-focus-dim` on s25 (p.platforms)
- `overlay.dialog-light-dismiss` on s25 (p.input)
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
- `search.scope` on s9 (p.input, s0.shortcut_help)
- `search.zero-results` on s9 (s20.empty_state, p.purpose)
- `search.settings` on s0 (s0.anchor_offset)
- `table.mobile-labels` on s62 (s62.frozen_header)
- `ai.prompt-suggestions` on s83 (p.audience, p.core_verbs)
- `form.validation-timing` on s39 (s39.validates_on)
- `form.focus-first-error` on s39 (s39.validates_on, p.input)
- `form.autosave-vs-explicit` on s39 (p.platforms, s29.optimistic)
- `form.paste-friendly` on s10 (s10.autocomplete_missing, s35.autocomplete_missing)
- `form.name-fields` on s35 (s35.autocomplete_missing)
- `undo.tiered-guard` on s4 (s4.confirm, s4.restore_path)
- `undo.soft-delete` on s4 (s4.restore_path, p.traits)
- `status.activity-history` on s0 (p.traits, p.audience)
- `load.wait-ladder` on s28 (s28.skeleton, s28.load_ms)
- `load.optimistic` on s29 (s29.optimistic, s30.optimistic, p.core_verbs)
- `load.stale-while-revalidate` on s28 (s28.skeleton, p.frequency)
- `load.degraded-partial` on s0 (s26.error_retry, s26.error_generic)
- `nav.url-as-state` on s174 (p.traits, p.frequency)
- `nav.back-restores` on s0 (p.traits)
- `nav.remember-last-choice` on s0 (p.frequency, p.traits)
- `kbd.single-key-off-switch` on s0 (s0.shortcuts, p.input)
- `kbd.layout-aware` on s0 (s0.shortcuts)
- `pwa.install` on s0 (s0.theme_color, p.traits)
- `overlay.back-closes` on s25 (p.platforms)
- `trust.export` on s0 (p.traits, p.purpose)

## Considered and rejected

**native-does-it**
- `type.tracking-by-size` on s16: tally sets headings in system-ui, which on Apple devices switches to SF Pro Display at large sizes and already tightens; there are no uppercase labels to open up.
- `layout.safe-areas` on s0: tally's viewport meta has no viewport-fit=cover and no fixed bottom bar, so the browser already keeps content clear of the notch and home indicator.

**cost-exceeds-gain**
- `type.balance-pretty` on s44: The one tally prose paragraph (Your data on Settings) is three short lines; pretty wrapping changes nothing a person would notice there.
- `type.stable-weight` on s13: tally's side nav is a multi-page link list: the bold current item is set on page load, not toggled in place, and on desktop the list is vertical with nothing to push.
- `layout.container-queries` on s0: tally's task rows, table and forms each live in one region (main) and never move into a narrower column; the existing 640px media query is the right switch. The crowded mobile row is handled as its own proposal.
- `layout.logical-properties` on s0: tally ships English only (lang=en, no RTL locale); app.css already uses inline/block properties in most new rules, and a retrofit of the few physical ones serves no current reader.
- `feedback.anti-flicker-guard` on s28: tally's Tasks page paints the cached list from localStorage at once and shows the matched skeleton only on a first visit, so there is no flashing indicator to delay.
- `feedback.anti-flicker-guard` on s48: tally's Settings form shows its empty fields while /api/settings loads and fills only untouched ones; there is no indicator to guard.
- `feedback.anti-flicker-guard` on s66: tally's Projects table shows a matched skeleton once per visit for a single fetch; no refresh cycles that could blink.
- `feedback.confirm-on-control` on s2: Adding a task in tally puts the new row in the list (dimmed until saved) and says 'Task added.'; the row is the confirmation, and Add is repeated many times a session.
- `feedback.confirm-on-control` on s69: In tally's assistant the streamed answer is the result of Ask; the button swaps to Stop while it runs.
- `ai.stick-to-bottom` on s83: tally's assistant answers in one or two sentences under the question; nothing grows past the viewport to follow.
- `list.sort-rows-travel` on s62: tally's Projects rows hold no focusable or stateful content; focus stays on the header sort button, so rebuilding rows loses nothing and the 30 short rows are re-read at a glance.
- `list.swipe-actions` on s20: tally's task rows already show Delete and Rename as visible buttons with Undo; a swipe adds a hidden duplicate path on a utilitarian list.
- `motion.top-layer-enter-exit` on s25: tally's only dialog is a three-line shortcut reference opened now and then, mostly with the ? key; it already has a scrim, and a fade adds motion to a sheet people glance at and close.
- `overlay.search-expand` on s9: Search is a frequent action in tally reached by /; the always-visible header field is the right form and fits at 390px.
- `load.skeleton-layout-true` on s48: tally's Settings fields render at once and stay typeable while /api/settings loads, filling only untouched fields; a skeleton would block a form the user can already use.
- `start.contextual-tips` on s0: tally's controls are labelled in words and the shortcut keys are shown inline (New task N, Keyboard shortcuts ?); there is no hidden feature a tip would reveal.
- `search.autocomplete` on s9: tally's task search filters the visible list on every keystroke; the list itself is the suggestion set for a week's handful of tasks.
- `search.recents` on s9: tally's search query is kept in the URL (?q=) and the task list is a short weekly list; recents would repeat titles already on screen.
- `search.typo-tolerance` on s9: tally searches a few task titles by substring; with the whole week's list one Escape away, fuzzy ranking adds nothing.
- `table.columns-persisted` on s62: tally's Projects table has four columns that all fit at 390px; there is nothing to hide or reorder.
- `table.density-toggle` on s62: tally's Projects table is 30 rows by four columns in a scroll box with sticky totals; one density serves it.
- `table.virtualise-findable` on s62: tally's Projects table renders 30 rows; there is no performance problem to solve.
- `table.paging-model` on s62: tally's 30 projects fit in one scroll box with sticky header and totals; paging would split a list people compare as a whole.
- `ai.regenerate-branch` on s83: tally's assistant computes answers from the current task data, so asking again returns the same figure; there are no alternative versions to keep.
- `ai.uncertainty` on s83: tally's assistant answers are counts and sums computed from task data, not model guesses; there is no uncertain claim to mark.
- `ai.disclosure` on s83: tally's assistant lives on its own page titled Assistant and its answers are not written into tasks or shared content, so the actor is already clear and there is no footprint to keep.
- `form.validation-timing` on s12: tally's New task form is one title field; an empty submit simply does nothing, so there is no message to time.
- `form.validation-timing` on s75: tally's assistant form is one question field with starters; nothing to validate beyond non-empty.
- `form.focus-first-error` on s12: tally's New task form has a single field that already holds focus.
- `status.presence` on s0: tally's shared objects are one-line tasks edited in a second or two; presence avatars would cost a realtime channel for collisions that rarely happen.
- `load.wait-ladder` on s48: tally's Settings fields are usable while their values load; an indicator would suggest a wait that does not block anything.
- `load.optimistic` on s50: tally's profile Save is rare and explicit, with a Saving… state on the button; optimism there would show 'Saved' before it is.
- `nav.recents-pins` on s0: tally has four top-level pages, all in the side nav; there is no long set of records to pin.
- `kbd.command-palette` on s0: tally has four pages in a visible side nav and three single-key shortcuts; with well under 15 actions a palette would list what is already one click or key away.
- `pwa.badging` on s0: tally's natural count is open tasks for the week, a backlog that rarely reaches zero; an always-on badge would be ignored.
- `pwa.share-target` on s0: tally has no service worker and tasks are typed one-line titles; a share-sheet entry would mostly receive URLs that need retyping into a title anyway.

**evidence-thin**
- `type.text-box-trim` on s2: tally's buttons use system-ui, whose labels sit centred in the screenshots; no button shows a low or high label.

**no-surface**
- `overlay.find-in-page-collapsed` on s174: tally's All/Open/Done control is a set of filter links, not tab panels holding hidden text.
- `feedback.icon-morph` on s1: tally's Account trigger is a text button with no icon to morph.
- `ai.reasoning-disclosure` on s83: tally's assistant streams a direct answer with no reasoning phase.
- `overlay.speed-dial` on s2: tally has one create kind (a task) and a desktop-first inline form; there is nothing to fan out.
- `surface.scroll-edge-shade` on s15: In tally this node is the .edge shade div inside the Activity feed and the Projects table wrap, not a header; it is itself the scroll hint.
- `surface.scroll-edge-shade` on s59: In tally this node is the .edge shade div inside the Projects table wrap, not a header.
- `form.draft-recovery-guard`: Named in survey v1, but no surface of the kind it needs was found or added.
- `list.multi-select-bulk`: Named in survey v12, but no surface of the kind it needs was found or added.
- `table.inline-edit` on s62: tally's Projects rows are read-only totals computed from logged hours; there is no per-project value a person sets.
- `form.smart-defaults` on s12: tally's New task form has only a title; project and hours are not chosen there, so there is no field to default.
- `i18n.language-switch` on s0: tally ships one language (English); numbers and dates already follow the browser locale.

**frequency**
- `feedback.selection-glide` on s13: tally's side nav is constant and multi-page; each click loads a new document, so there is nothing to glide. The All/Open/Done pill already glides.

**conflict**
- `surface.press-elevation` on s2: tally's buttons already use press-scale (0.97 on :active) and are flat with no shadow to sink; stacking a sink on the scale would double the press.
- `gesture.hold-to-confirm` on s4: tally's task Delete is reversible: Undo appears in place and Recently deleted keeps the task 30 days, so a hold gate would slow a recoverable action.
- `gesture.slide-to-confirm` on s4: tally's task Delete is reversible through Undo and Recently deleted; a slide gate belongs to irreversible actions.
- `start.sample-data` on s0: tally is a shared team workspace (activity shows Ana, Ben, Chi, Dev) with a teaching empty state per filter already; sample tasks would show up in teammates' lists and the Open hours total.

**refuted**
- `off-catalogue` on s20: At 390px (u1-mobile) the rows wrap titles to two or three lines but every title, hours figure, Rename and Delete stays visible and usable, so nothing is broken, and putting Delete and Rename behind a menu adds a tap to a frequent action as a cosmetic refinement.
- `list.keyboard-navigation` on s20: Its Avoid holds: the Tasks list holds four seeded rows with Tab-reachable checkbox, Rename and Delete per row, a short list where a roving-cursor composite adds a mode people do not expect, not a triage queue.
- `table.saved-views` on s62: The Projects table is 30 rows with a four-column sort and no filters, used occasionally in a single-user tool, so its Avoid holds and persisting the sort is a refinement of a sort that already works.
- `ai.citations` on s83: The assistant gives short canned answers (server.mjs /api/ask), some of which, like 'What took longest', have no filtered view to link to, so a source link is a refinement for an occasional feature where nobody hits a problem in ordinary use.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `gesture.keyboard-avoidance`, `surface.banding-avoidance`, `type.proximity-grouping`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.softer-exits`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `ai.tool-call-card`, `ai.plan-approve`, `ai.progress-trace`, `ai.edit-resend`, `ai.memory-controls`, `start.permission-priming`, `form.save-status`, `form.forgiving-formats`, `table.differences-only`, `load.long-job-survives`, `nav.peek-split-view`, `overlay.side-panel-over-modal`, `overlay.selection-toolbar`, `status.conflict`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

**deferred**
- `status.offline-queue` after a service worker that caches tally's pages so the PWA opens offline at all: tally ships a manifest but no service worker, so offline the pages do not load; queuing task writes only helps once the shell opens offline. Today a failed tick, add or rename rolls back with a plain message, which is honest.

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
- `feedback.selection-glide` on s40: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s57: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s76: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s96: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s126: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s156: presence unknown (selection_indicator not measured)
- `type.text-box-trim`: tally's buttons use system-ui, whose labels sit centred in the screenshots; no button shows a low or high label.

## Coverage

- Screens: u1 http://127.0.0.1:5402/index.html (driven), u2 http://127.0.0.1:5402/settings.html (driven), u3 http://127.0.0.1:5402/projects.html (driven), u4 http://127.0.0.1:5402/assistant.html (driven), u5 http://127.0.0.1:5402/index.html?filter=all (driven), u6 http://127.0.0.1:5402/index.html?filter=open (driven), u7 http://127.0.0.1:5402/index.html?filter=done (driven)
- Packets answered: 11; skipped: signature: no candidates
- Changed by the reviewer: s11 frequency occasional → frequent (Ticking a task done on the tally Tasks list is the main repeated action, several times per session.); s94 frequency occasional → frequent (Ticking a task done on the tally Tasks list is the main repeated action, several times per session.); s124 frequency occasional → frequent (Ticking a task done on the tally Tasks list is the main repeated action, several times per session.); s154 frequency occasional → frequent (Ticking a task done on the tally Tasks list is the main repeated action, several times per session.); s12 frequency occasional → frequent (Adding a task through the tally New task form happens many times a day, often via the N shortcut.); s95 frequency occasional → frequent (Adding a task through the tally New task form happens many times a day, often via the N shortcut.); s125 frequency occasional → frequent (Adding a task through the tally New task form happens many times a day, often via the N shortcut.); s155 frequency occasional → frequent (Adding a task through the tally New task form happens many times a day, often via the N shortcut.); s10 frequency occasional → frequent (Adding a task through the tally New task form happens many times a day, often via the N shortcut.); s93 frequency occasional → frequent (Adding a task through the tally New task form happens many times a day, often via the N shortcut.); s123 frequency occasional → frequent (Adding a task through the tally New task form happens many times a day, often via the N shortcut.); s153 frequency occasional → frequent (Adding a task through the tally New task form happens many times a day, often via the N shortcut.); s20 frequency occasional → frequent (The tally task list is the screen every session starts on and is edited throughout.); s103 frequency occasional → frequent (The tally task list is the screen every session starts on and is edited throughout.); s133 frequency occasional → frequent (The tally task list is the screen every session starts on and is edited throughout.); s163 frequency occasional → frequent (The tally task list is the screen every session starts on and is edited throughout.); s9 frequency occasional → frequent (Search in the tally header is reached by / and used repeatedly to find a task.); s92 frequency occasional → frequent (Search in the tally header is reached by / and used repeatedly to find a task.); s122 frequency occasional → frequent (Search in the tally header is reached by / and used repeatedly to find a task.); s152 frequency occasional → frequent (Search in the tally header is reached by / and used repeatedly to find a task.); s14 frequency occasional → constant (The tally header and side nav are on every screen for the whole session.); s41 frequency occasional → constant (The tally header and side nav are on every screen for the whole session.); s58 frequency occasional → constant (The tally header and side nav are on every screen for the whole session.); s77 frequency occasional → constant (The tally header and side nav are on every screen for the whole session.); s97 frequency occasional → constant (The tally header and side nav are on every screen for the whole session.); s127 frequency occasional → constant (The tally header and side nav are on every screen for the whole session.); s157 frequency occasional → constant (The tally header and side nav are on every screen for the whole session.); s13 frequency occasional → constant (The tally header and side nav are on every screen for the whole session.); s40 frequency occasional → constant (The tally header and side nav are on every screen for the whole session.); s57 frequency occasional → constant (The tally header and side nav are on every screen for the whole session.); s76 frequency occasional → constant (The tally header and side nav are on every screen for the whole session.); s96 frequency occasional → constant (The tally header and side nav are on every screen for the whole session.); s126 frequency occasional → constant (The tally header and side nav are on every screen for the whole session.); s156 frequency occasional → constant (The tally header and side nav are on every screen for the whole session.); s39 frequency occasional → rare (The tally profile form is edited a few times in the life of an account.); s32 frequency occasional → rare (The tally profile form is edited a few times in the life of an account.); s35 frequency occasional → rare (The tally profile form is edited a few times in the life of an account.); s36 frequency occasional → rare (The tally profile form is edited a few times in the life of an account.); s37 frequency occasional → rare (The tally profile form is edited a few times in the life of an account.); s38 frequency occasional → rare (The tally profile form is edited a few times in the life of an account.); s10 trigger pointer → both (Reached with the N and / single-key shortcuts in tally as well as by click.); s93 trigger pointer → both (Reached with the N and / single-key shortcuts in tally as well as by click.); s123 trigger pointer → both (Reached with the N and / single-key shortcuts in tally as well as by click.); s153 trigger pointer → both (Reached with the N and / single-key shortcuts in tally as well as by click.); s9 trigger pointer → both (Reached with the N and / single-key shortcuts in tally as well as by click.); s92 trigger pointer → both (Reached with the N and / single-key shortcuts in tally as well as by click.); s122 trigger pointer → both (Reached with the N and / single-key shortcuts in tally as well as by click.); s152 trigger pointer → both (Reached with the N and / single-key shortcuts in tally as well as by click.); profile register balanced → utilitarian (set in the profile step)
- Assumptions: No .burnish.md and nobody to ask; profile inferred from source and screenshots. Dropped the subscription trait: server.mjs:16 is the settings object, there is no plan, price or billing surface. Register set to utilitarian: plain system font, one accent colour, no decoration beyond a single completion burst. Core verbs are ticking and adding tasks; projects, assistant and settings are secondary.
- Scouting: skipped (--offline). Refute pass: {"stands":2,"falls":4,"unsure":0}.
- Requests held and aborted while probing: 13

## Offer

- Nothing to build.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
