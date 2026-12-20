# burnish report: Tasks · tally

Reviewed 2026-12-20 · 7 screen(s) · 149 surfaces · burnish 1

## Where it stands

tally is already a carefully built utilitarian task tool: optimistic writes with rollback, undo plus a 30-day trash, URL-backed filters, a cached list on load, shortcut help with an off switch, and motion gated off for keyboard and reduced motion. The review found five small upgrades and two removals. Most important: the Projects page shows 'Hours: 0 · Cost: 0' both while loading and after a failed load, so hide the totals and use the Tasks skeleton rows there (p4, p3). On the Assistant, bring the starter questions back after an answer (p5). Shrink the h1 that takes three lines on mobile (p1) and set text-wrap: pretty on settings prose (p2). Remove the placeholder team image under the task list and the authenticator-code field, which settings.js and the server both throw away. Seen in passing, for loupe: the team image's alt text describes a photo the SVG does not show, and the Projects table's sticky first column has a --surface fill while the other cells show the page --bg.

Already there: 25 foundation, 19 feel, 31 flow, 0 signature.

First three moves: **type.hierarchy-roles** (s12); **type.balance-pretty** (s40); **load.skeleton-layout-true** (s55).

## House rules

- **motion.** tally keeps motion to its 80-200 ms tokens on pointer input only; keyboard input and reduced motion get instant changes, and page-to-page navigation stays instant. *(from r51, r41)*
- **feedback and messages.** Frequent task actions confirm through the list itself (the new row, the ticked row, the rolling total) and the status line, not through extra button states. *(from r39, r42)*
- **loading.** A screen with fetched numbers shows skeletons or nothing until data lands and never shows a 0 total for data it failed to load. *(from p3, p4, r38)*
- **lists and data.** Task delete stays one click with Undo and a 30-day Recently deleted list; no confirm, hold or slide guards. *(from r52, r53)*
- **keyboard.** The ?-opened shortcut dialog and other keyboard-reached overlays open and close without animation. *(from r44)*
- **emphasis.** Nothing decorative competes with the task list: remove the placeholder team image rather than polish it, and keep headings short and modest so the list starts high on a phone. *(from r35, r50, p1)*

## Roadmap

### 1. Hierarchy by role · adopt
- What: `type.hierarchy-roles`, form `weight-led` [none]
- Where: [public/index.html:33](public/index.html#L33) (u1 h1)
- Because: tally's Tasks h1 is a sentence set at the default 2em bold, so on the mobile screenshot it wraps to three lines above the filter and list; in this utilitarian tool the h1 can drop to about 1.4rem and keep its 700 weight so the list starts higher.
- Evidence: p.register, s12.balanced
- Cost: effort S; a11y: size in rem so 1.4.4 holds; stays an h1; risk: projects and settings h1s change with it; check they still read as page titles
- Grade: C · tier foundation
- Verify: u1-mobile at 390px: the h1 takes at most two lines and the first task row is visible without scrolling

### 2. Balanced headings, pretty paragraphs · adopt
- What: `type.balance-pretty`, form `prose-pretty` [none]
- Where: u2 section > p
- Because: The 'Your data' paragraph on tally's settings page ends on a short 'JSON file.' line in the desktop screenshot; text-wrap: pretty on .section p and .status fixes it with no layout cost.
- Evidence: s40.balanced, p.purpose
- Cost: effort S; a11y: none; risk: no Firefox support; falls back to normal wrapping
- Grade: V · tier foundation · support: text-wrap: pretty limited (Chrome 117, Safari 26, no Firefox); balance widely available; checked 2026-12-20 on webstatus.dev; fallback: norm
- Verify: u2-desktop: the Your data paragraph no longer ends with a one- or two-word line in Chrome or Safari

### 3. Skeletons that match the content, handed off in place · adopt
- What: `load.skeleton-layout-true`, form `static-matched` [none]
- Where: [public/projects.html:41](public/projects.html#L41) (u3 body)
- Because: tally's Projects page shows an empty table and 'Hours: 0 · Cost: 0' totals for about 1.5 s before /api/projects answers, which reads as zero hours logged; reuse the Tasks list's static .skeleton .bar rows in the table body and mark the totals busy until data lands.
- Evidence: s55.skeleton, s55.load_ms, p.frequency
- Cost: effort S; a11y: aria-busy on the table wrapper; totals not announced as 0; risk: the error path must remove the skeleton rows too
- Grade: V · tier feel
- Verify: Throttle /api/projects: grey bars fill the table body and totals show no number until rows arrive; error path shows the alert with no bars left

### 4. Degrade by region, not by page · adopt
- What: `load.degraded-partial`, form `region-error` [none]
- Where: product
- Because: When /api/projects fails, tally's Projects page swaps the table for an alert but leaves the Totals line reading 'Hours: 0 · Cost: 0', a total that hides the failure; hide the Totals section, or show a dash with 'not loaded', in the same catch.
- Evidence: s56.error_retry, s56.error_generic, p.purpose
- Cost: effort S; a11y: the alert already has role=alert; totals must not announce 0; risk: the #totals anchor in the header then points at a hidden section; hide that link too
- Grade: V · tier flow
- Verify: Make /api/projects return 500: the alert shows, and no 0 hours or 0 cost appears anywhere on the page

### 5. Prompt suggestions and follow-ups · adapt
- What: `ai.prompt-suggestions`, form `follow-ups` [none], adapted: reuse the existing starter buttons as follow-ups: after the done event, show #starters again without the question just asked, instead of hiding them for the rest of the visit
- Where: [public/assistant.html:25](public/assistant.html#L25) (u4 #ask)
- Because: tally's Assistant hides its three starter questions on the first Ask and never shows them again, so after one answer the only path is typing; showing the other two questions again keeps the weekly hours questions one click away.
- Evidence: p.audience, p.frequency
- Cost: effort S; a11y: buttons stay in DOM order after the answer; focus stays where end() puts it; risk: none beyond the asked question needing to be filtered out
- Grade: V · tier flow
- Verify: Click 'Which tasks are still open?': after 'Answer complete.' the other two starter buttons show below the answer and the asked one does not

## Off catalogue

None.

## Already there

- `load.reserve-space` on s15, s83, s110, s137 (s15.reserved_space, s83.reserved_space, s110.reserved_space, s137.reserved_space)
- `motion.tokens` on s0 (s0.motion_tokens)
- `motion.reduced-motion-complete` on s0 (s0.reduced_motion)
- `scroll.contain-inner` on s19, s54, s87, s114, s141 (s19.contained, s54.contained, s87.contained, s114.contained, s141.contained)
- `surface.color-scheme` on s0 (s0.color_scheme)
- `surface.theme-color-chrome` on s0 (s0.theme_color)
- `type.tabular-nums` on s13, s14, s53, s81, s108, s109, s135, s136 (s13.tabular, s14.tabular, s53.tabular, s81.tabular, s108.tabular, s109.tabular, s135.tabular, s136.tabular)
- `layout.anchor-offset` on s0, s11, s37, s47, s64, s79, s106, s133 (s0.anchor_offset, s11.anchor_offset, s37.anchor_offset, s47.anchor_offset, s64.anchor_offset, s79.anchor_offset, s106.anchor_offset, s133.anchor_offset)
- `layout.input-capability-queries` on s0 (s0.hover_gated)
- `type.line-height-by-size` on s12 (p.register, s12.balanced)
- `type.three-text-levels` on s40 (s0.dark_theme, s0.color_scheme)
- `type.proximity-grouping` on s40 (s40.count_in_container)
- `type.balance-pretty` on s12 (s12.balanced)
- `type.stable-weight` on s9 (s9.selection_indicator, s9.count_in_container)
- `surface.alpha-borders` on s16 (s0.dark_theme)
- `surface.hue-consistent-neutrals` on s0 (s0.dark_theme)
- `surface.banding-avoidance` on s16 (s0.dark_theme)
- `overlay.anchor-positioning` on s21 (s21.origin)
- `overlay.invoker-commands` on s22 (p.platforms)
- `overlay.find-in-page-collapsed` on s20 (s20.height_animated)
- `i18n.locale-format` on s13 (s13.tabular, s13.live)
- `list.no-dead-zones` on s17 (s17.count_in_container, p.input)
- `list.no-dead-zones` on s21 (p.input)
- `load.interaction-budget` on s0 (p.frequency, p.audience)
- `nav.prerender-on-intent` on s0 (p.platforms)
- `feedback.press-scale` on s1, s2, s3, s4, s28, s57, s58, s59, s60, s69, s70, s71, s72, s96, s97, s98, s99, s123, s124, s125, s126 (s1.press_feedback, s2.press_feedback, s3.press_feedback, s4.press_feedback, s28.press_feedback, s57.press_feedback, s58.press_feedback, s59.press_feedback, s60.press_feedback, s69.press_feedback, s70.press_feedback, s71.press_feedback, s72.press_feedback, s96.press_feedback, s97.press_feedback, s98.press_feedback, s99.press_feedback, s123.press_feedback, s124.press_feedback, s125.press_feedback, s126.press_feedback)
- `feedback.instant-pending` on s26, s27, s44, s94, s95, s121, s122, s148, s149 (s26.pending_state, s26.optimistic, s27.pending_state, s27.optimistic, s44.pending_state, s44.optimistic, s94.pending_state, s94.optimistic, s95.pending_state, s95.optimistic, s121.pending_state, s121.optimistic, s122.pending_state, s122.optimistic, s148.pending_state, s148.optimistic, s149.pending_state, s149.optimistic)
- `feedback.copied-in-place` on s4, s72, s99, s126 (s4.copied_feedback, s72.copied_feedback, s99.copied_feedback, s126.copied_feedback)
- `list.remove-collapse-undo` on s17, s85, s112, s139 (s17.row_removal, s85.row_removal, s112.row_removal, s139.row_removal)
- `motion.height-auto` on s20, s88, s115, s142 (s20.height_animated, s88.height_animated, s115.height_animated, s142.height_animated)
- `overlay.origin-aware` on s21, s89, s116, s143 (s21.origin, s89.origin, s116.origin, s143.origin)
- `surface.scroll-edge-shade` on s11, s37, s47, s64, s79, s106, s133 (s11.edge_shade, s37.edge_shade, s47.edge_shade, s64.edge_shade, s79.edge_shade, s106.edge_shade, s133.edge_shade)
- `feedback.confirm-on-control` on s28 (s28.transition, p.frequency)
- `feedback.selection-glide` on s9 (s9.selection_indicator, s9.count_in_container)
- `feedback.number-roll` on s13 (s13.live, s13.tabular)
- `motion.interruptible` on s20 (p.frequency, p.input)
- `motion.stage-focus-dim` on s22 (p.input, p.platforms)
- `overlay.dialog-light-dismiss` on s22 (p.input, p.traits)
- `overlay.search-expand` on s5 (p.input, p.core_verbs)
- `list.empty-transition` on s17 (s17.empty_state, s17.row_removal)
- `list.partial-update` on s17 (s17.state_in_url)
- `load.skeleton-layout-true` on s25 (s25.skeleton, s25.load_ms)
- `surface.scrollability-hints` on s19 (s19.contained)
- `surface.scrollability-hints` on s54 (s54.contained)
- `ai.streaming-stop` on s68 (s68.stream_stop)
- `start.teaching-empty` on s17, s85, s112, s139 (s17.empty_state, s85.empty_state, s112.empty_state, s139.empty_state)
- `form.submit-stays-enabled` on s8, s35, s62, s76, s103, s130 (s8.disabled_until_valid, s35.disabled_until_valid, s62.disabled_until_valid, s76.disabled_until_valid, s103.disabled_until_valid, s130.disabled_until_valid)
- `form.otp` on s33 (s33.otp_ready)
- `form.autocomplete-tokens` on s6, s7, s30, s31, s32, s33, s34, s61, s74, s75, s101, s102, s128, s129 (s6.autocomplete_missing, s7.autocomplete_missing, s30.autocomplete_missing, s31.autocomplete_missing, s32.autocomplete_missing, s33.autocomplete_missing, s34.autocomplete_missing, s61.autocomplete_missing, s74.autocomplete_missing, s75.autocomplete_missing, s101.autocomplete_missing, s102.autocomplete_missing, s128.autocomplete_missing, s129.autocomplete_missing)
- `kbd.shortcut-hints` on s0 (s0.shortcut_help)
- `table.frozen-header-id` on s53 (s53.frozen_header)
- `nav.url-as-state` on s9, s17, s18, s77, s85, s86, s104, s112, s113, s131, s139, s140 (s9.state_in_url, s17.state_in_url, s18.state_in_url, s77.state_in_url, s85.state_in_url, s86.state_in_url, s104.state_in_url, s112.state_in_url, s113.state_in_url, s131.state_in_url, s139.state_in_url, s140.state_in_url)
- `nav.real-links` on s10, s36, s46, s63, s78, s105, s132 (s10.is_anchor, s36.is_anchor, s46.is_anchor, s63.is_anchor, s78.is_anchor, s105.is_anchor, s132.is_anchor)
- `overlay.message-routing` on s23, s24, s41, s43, s56, s67, s91, s92, s118, s119, s145, s146 (s23.toast_errors, s24.toast_errors, s41.toast_errors, s43.toast_errors, s56.toast_errors, s67.toast_errors, s91.toast_errors, s92.toast_errors, s118.toast_errors, s119.toast_errors, s145.toast_errors, s146.toast_errors)
- `undo.instead-of-confirm` on s3, s71, s98, s125 (s3.confirm, s3.restore_path, s71.confirm, s71.restore_path, s98.confirm, s98.restore_path, s125.confirm, s125.restore_path)
- `status.recoverable-error` on s23, s43, s56, s91, s118, s145 (s23.error_generic, s23.error_retry, s43.error_generic, s43.error_retry, s56.error_generic, s56.error_retry, s91.error_generic, s91.error_retry, s118.error_generic, s118.error_retry, s145.error_generic, s145.error_retry)
- `search.zero-results` on s5 (s17.empty_state, s5.state_in_url)
- `table.mobile-labels` on s53 (s53.frozen_header, s53.rows)
- `load.wait-ladder` on s25 (s25.load_ms, s25.skeleton)
- `load.optimistic` on s26 (s26.optimistic, s27.optimistic)
- `load.stale-while-revalidate` on s25 (s25.skeleton, s25.load_ms)
- `load.degraded-partial` on s0 (s23.error_retry, s56.error_retry)
- `form.validation-timing` on s35 (s35.validates_on)
- `form.focus-first-error` on s35 (s35.validates_on)
- `form.autosave-vs-explicit` on s35 (s44.pending_state, p.platforms)
- `form.paste-friendly` on s31 (s31.autocomplete_missing, s33.otp_ready)
- `form.forgiving-formats` on s32 (s32.autocomplete_missing, p.input)
- `kbd.single-key-off-switch` on s0 (s0.shortcuts, p.input)
- `kbd.layout-aware` on s0 (s0.shortcuts, p.platforms)
- `nav.back-restores` on s0 (s9.state_in_url, p.traits)
- `nav.remember-last-choice` on s0 (s9.state_in_url, p.frequency)
- `undo.tiered-guard` on s3 (s3.confirm, s3.restore_path)
- `undo.soft-delete` on s3 (s3.restore_path, s3.confirm)
- `ai.prompt-suggestions` on s68 (p.audience, p.core_verbs)
- `overlay.back-closes` on s22 (p.platforms, p.input)

## Considered and rejected

**native-does-it**
- `type.tracking-by-size` on s12: tally sets type in system-ui, whose Apple and Segoe faces already adjust tracking by size; a manual negative value on the h1 would double-count.
- `layout.safe-areas` on s0: tally does not set viewport-fit=cover and has no fixed bottom bar, so the browser already keeps content inside the safe area.
- `gesture.keyboard-avoidance` on s6: tally's new-task field and Add task button sit near the top of the mobile Tasks screen with no fixed bottom bar, so the browser's scroll-into-view keeps them above the keyboard.

**evidence-thin**
- `type.text-box-trim` on s2: tally's buttons are system-ui labels that sit centred in the screenshots; nothing shows the uneven metrics this fixes.
- `search.recents` on s5: tally's search narrows a short weekly task list by title words, and nothing suggests people repeat the same queries.

**cost-exceeds-gain**
- `type.stable-weight` on s10: tally's side nav bolds the current page, but each page is a separate HTML load, so the label never widens in front of the user; on desktop it is a vertical list with nothing to push.
- `layout.logical-properties` on s0: tally ships English only with no RTL locale planned; app.css already uses logical properties in newer rules, and a retrofit of the rest serves no current reader.
- `feedback.anti-flicker-guard` on s25: tally's task load takes about 1.5 s and already shows the cached list with 'Updating…', or a matched skeleton when nothing is cached; a show-delay would only add dead time.
- `motion.softer-exits` on s20: tally's Activity panel stays in place and is reopened, so the close should retrace the open; the account menu already exits faster with --dur-0 and --ease-in.
- `ai.smooth-stream` on s68: tally's /api/ask already sends one word per event every 120 ms, so the answer arrives at an even cadence and a buffer would add nothing.
- `load.skeleton-layout-true` on s42: tally's settings form is opened rarely, and settings.js only fills fields that are still empty, so the 1.5 s blank fields lose nothing a skeleton would save.
- `gesture.hold-to-confirm` on s3: Deleting a task in tally is reversible: an Undo appears at once and the task stays in Recently deleted for 30 days, so a hold would only slow a routine action.
- `gesture.slide-to-confirm` on s3: tally's task delete already has Undo and a 30-day Recently deleted list, and tally is used with pointer and keyboard, where a drag gesture needs a separate path anyway.
- `start.contextual-tips` on s0: tally has four plain screens, empty states that already say what to do, and a shortcut list in the Account menu; tips on a daily tool would only interrupt.
- `search.autocomplete` on s5: tally's search filters a week's handful of tasks in place as you type; a suggestion list over that set adds a step.
- `search.typo-tolerance` on s5: tally's search runs over a few task titles the user wrote this week, visible on the same screen; fuzzy ranking would mostly add false matches.
- `list.keyboard-navigation` on s17: tally's task rows are native checkboxes and Delete buttons that Tab already reaches, the list holds a week's few tasks, and N, / and ? cover the frequent keyboard jumps.
- `table.density-toggle` on s53: tally's one table has 30 rows and four columns in a 420px scroller, and tally has no spacing tokens to swap.
- `table.virtualise-findable` on s53: tally's Projects table renders 30 rows, below where virtualising pays.
- `table.paging-model` on s53: tally's 30 project rows fit one bounded scroller with a sticky header and the totals right below; pages would split a list people scan once.
- `kbd.command-palette` on s0: tally has well under 15 actions across four screens, all one click or one key (N, /, ?) away.

**no-surface**
- `layout.container-queries` on s0: tally's list, table and form each live in one region of a fixed two-column layout; no component moves between a wide and a narrow container.
- `surface.dark-rim-light` on s16: The activity feed box is a resting surface in tally's page flow; the floating panes (account menu, shortcut dialog) already carry --rim and --raised in dark mode.
- `overlay.find-in-page-collapsed` on s9: tally's All/Open/Done tabs are filter links over one list, not panels holding hidden text.
- `feedback.confirm-on-control` on s57: On tally's Assistant the streamed answer is the confirmation of Ask; the button is swapped for Stop while it runs.
- `feedback.number-roll` on s14: Per-task hours in tally's rows are not edited in the UI, so they never change in front of the user.
- `ai.stick-to-bottom` on s68: tally's Assistant shows one short answer in a box that does not scroll; there is no thread to follow.
- `ai.reasoning-disclosure` on s68: tally's assistant returns only answer text; no reasoning is streamed.
- `overlay.speed-dial` on s2: tally creates one kind of thing, a task, from an inline field; there is nothing to fan out.
- `search.scope` on s5: tally's search covers one entity, tasks, and its zero-result state already offers 'Search all tasks' when a filter narrowed it.
- `search.settings` on s0: tally's settings page holds five controls on one screen, and the keyboard option already has a #keys-pref deep link used by the shortcut dialog.
- `table.saved-views` on s53: tally's Projects table has no filters or sort to save.
- `table.columns-persisted` on s53: tally's Projects table has four fixed columns that all fit at 390px in the mobile screenshot.
- `table.inline-edit` on s53: tally's project rows are read-only totals derived from logged hours; nothing in them is edited.
- `form.validation-timing` on s8: tally's new-task form has one free-text title with no wrong answer; an empty submit is simply ignored.
- `form.smart-defaults` on s8: tally's new-task form asks only for a title; project and hours have no field to default.
- `nav.recents-pins` on s0: tally's four screens all fit in its side nav; there are no objects to pin.
- `ai.disclosure` on s68: Every answer in tally appears only on the screen named Assistant and never leaves it: it is not saved to tasks, history or the data export, so there is nothing to footprint.

**better-removed**
- `surface.image-edge-outline` on s15: The team image at the foot of tally's task list is a three-circle placeholder SVG under an alt text that calls it an offsite photo; it serves no task, so remove it rather than outline it.
- `load.blur-up` on s15: The team SVG at the foot of tally's task list is a placeholder illustration with no task purpose; remove it.
- `form.paste-friendly` on s33: tally's 'Code from your authenticator app' field is pulled out and discarded by settings.js ({ code, ...data }) and again by the server, so the field asks for a code that does nothing; remove it rather than make it paste-friendly.
- `form.forgiving-formats` on s33: The authenticator code in tally's settings form is thrown away on save, so its strict [0-9]* maxlength 6 format matters only because the field should not be there.

**frequency**
- `feedback.confirm-on-control` on s2: Adding a task is a core verb in tally done many times a day, and the new row appearing in the list plus 'Task added.' already confirms it.
- `feedback.selection-glide` on s10: tally's side nav is on every screen and each item is a full page load, so there is no indicator to glide.
- `motion.top-layer-enter-exit` on s22: tally's shortcut list is opened mainly with the ? key, and the gate keeps keyboard-reached surfaces instant, as the dialog already is.
- `nav.cross-document-transitions` on s0: tally is a daily tool moved between Tasks, Projects, Settings and Assistant many times a session, so page changes stay instant.

**register**
- `surface.press-elevation` on s2: tally is a flat, utilitarian interface whose buttons already press with a 0.97 scale; one raised, shadowed button would break that system.

**conflict**
- `start.sample-data` on s0: tally is a shared team workspace (the activity feed shows Ana, Ben, Chi and Dev), so one person's sample tasks would land in teammates' lists and in the open-hours total.
- `load.optimistic` on s44: tally's settings save is validated and rarely used, and its Saving… then Saved ✓ button is the honest form there.
- `status.offline-queue` on s0: tally is a shared team task list with no conflict check on PATCH, so queued offline writes would overwrite teammates; it already keeps the cached list readable and rolls back failed writes with a message.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `ai.tool-call-card`, `ai.plan-approve`, `ai.progress-trace`, `ai.regenerate-branch`, `ai.edit-resend`, `ai.memory-controls`, `start.permission-priming`, `form.save-status`, `table.differences-only`, `load.long-job-survives`, `nav.peek-split-view`, `overlay.side-panel-over-modal`, `overlay.selection-toolbar`, `status.conflict`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

## Ruled out by profile

- `fl.magnetic-button`: needs register!=utilitarian
- `fl.particle-burst`: needs register!=utilitarian
- `fl.avatar-fan`: needs register!=utilitarian

## Scouted this run

Skipped: --offline.

## Fix first

Nothing seen in passing. burnish does not review defects; loupe does.

## Worth checking

- `type.text-box-trim`: tally's buttons are system-ui labels that sit centred in the screenshots; nothing shows the uneven metrics this fixes.
- `search.recents`: tally's search narrows a short weekly task list by title words, and nothing suggests people repeat the same queries.

## Coverage

- Screens: u1 http://127.0.0.1:5409/index.html (driven), u2 http://127.0.0.1:5409/settings.html (driven), u3 http://127.0.0.1:5409/projects.html (driven), u4 http://127.0.0.1:5409/assistant.html (driven), u5 http://127.0.0.1:5409/index.html?filter=all (driven), u6 http://127.0.0.1:5409/index.html?filter=open (driven), u7 http://127.0.0.1:5409/index.html?filter=done (driven)
- Packets answered: 9; skipped: signature: no candidates
- Changed by the reviewer: s7 frequency occasional → frequent (ticking tasks done is one of tally's two core verbs, done many times a day); s8 frequency occasional → frequent (adding a task is tally's other core verb); s6 frequency occasional → frequent (the new-task title field is used for every add); s6 trigger pointer → both (reached with the N shortcut (app.js SHORTCUTS) as well as by pointer); s8 trigger pointer → both (N focuses the field and Enter submits); s5 frequency occasional → frequent (search over the task list is used whenever the list grows); s5 trigger pointer → both (reached with the / shortcut); s17 frequency occasional → frequent (the task list is the home screen of tally and is read on every visit); s9 frequency occasional → frequent (All/Open/Done filter is switched on the main task screen); s10 frequency occasional → constant (side nav is on every tally screen); s11 frequency occasional → constant (sticky header is on every tally screen); s13 frequency occasional → frequent (open-hours total changes on every tick and add); s22 trigger pointer → keyboard (shortcut help opens with ? and is for keyboard users); s22 frequency occasional → rare (shortcut list is consulted rarely once learned); s29 frequency occasional → rare (data export is a rare action); s35 frequency occasional → rare (account settings are edited rarely); s15 frequency occasional → rare (decorative team image at the foot of the task page)
- Assumptions: No .burnish.md and nobody to ask; profile inferred from the source and the fake API in server.mjs. Dropped the 'subscription' trait: nothing in the source sells or gates a plan; the detector hit at index.html:60 is an empty-state template. Dropped 'multi-locale': strings are English only (lang=en); Intl is used only to format numbers and dates in the browser locale. Kept 'multi-user': the activity feed and 'every task in the workspace' show a shared team workspace. Core verbs are adding and ticking tasks on the Tasks screen; the u5-u7 filter URLs are the same screen as u1.
- Scouting: skipped (--offline). Refute pass: not run.
- Requests held and aborted while probing: 13

## Offer

- Build first: type.hierarchy-roles (s12). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
