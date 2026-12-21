# burnish report: Tasks · tally

Reviewed 2026-12-21 · 7 screen(s) · 175 surfaces · burnish 1

## Where it stands

*2 surface(s) were stated by the reviewer, not detected.*

tally is already a careful product: undo and trash, optimistic writes with rollback, cached loads, URL-backed filters, locale formatting, shortcuts with an off switch, and a single milestone flourish. Six small changes survive. Make the task list one keyboard stop with arrow keys between rows (p1); keep the assistant's starter questions after an answer (p3) and link the tasks an answer names back to the list (p2); give task titles their own line on phones (p4); put the projects sort in the URL (p6); and give every projects-table cell the same fill (p5). Everything else in the catalogue is either already there or does not fit a small, daily, keyboard-led team task list.

Already there: 25 foundation, 19 feel, 34 flow, 1 signature.

## House rules

- **motion.** Keep motion to the three existing tokens (80, 120, 200ms, ease-out) and only on pointer input: tally drops motion for keyboard and reduced motion, and new motion must do the same. Rows re-sorted, tables and recalled panels get none. *(from r46, r41, r42, r43)*
- **feedback and messages.** Confirm in place and in words: the new row, the Saved label, the Undo bar and the #status line. No second confirmation on an action whose result is already visible, and no toasts. *(from r37, r38, r48, r49)*
- **forms.** One declarative form per page with one Save, errors on blur and cleared on fix, first error focused; no masks, autosave or extra steps on tally's short forms. *(from r16, r55, r35)*
- **lists and data.** Lists and the projects table stay plain and readable at phone width: titles get the full row width before actions do, no swipe-only or hover-only actions, no virtualising, paging, column pickers or density settings at tally's sizes. *(from p4, p5, r47, r46, r56)*
- **navigation and state.** Every view choice a person makes (filter, query, sort) lives in the URL and comes back on reload and Back; remembered defaults never override a link. *(from p6, r39)* Check this rule: p6 fell in the refute pass.
- **loading.** Show cached data first with a quiet 'Updating…'; skeletons only on a cold load and only shaped like the rows; fail by region with a Try again and say nothing was lost. *(from r36, r54, r18)*
- **keyboard.** Every new keyboard path is listed in the ? dialog, respects the Single-key shortcuts switch, and never fires inside inputs; lists are one tab stop with arrows inside. *(from p1, r59, r60)* Check this rule: p1 fell in the refute pass.
- **emphasis.** One flourish only, the burst when the last open task is ticked; no glows, springs, gradients or added decoration, and type stays at one h1 per screen over 15px body. *(from r27, r29, r52, r51)*

## Roadmap

Nothing to build: every candidate is already there or was rejected.

## Off catalogue

### 1. On narrow screens a task row puts the title on its own full-width line and moves · adopt
- What: On narrow screens a task row puts the title on its own full-width line and moves project, hours, Rename and Delete to a second line, so titles stop wrapping into a two-word column.
- Where: [public/app.js:20](public/app.js#L20) (u1 #tasks)
- Because: On tally's mobile Tasks screen the Rename button, hours and Delete take about two thirds of each row, so 'Draft the Q3 plan' and 'Review onboarding copy' wrap to two or three lines of one or two words; the title is what people scan to tick tasks off.
- Evidence: s20.count_in_container, p.audience, p.core_verbs
- Cost: effort S; a11y: 1.4.10 reflow improves; 2.5.8 targets stay 24px+; DOM order unchanged so 1.3.2 holds; risk: the existing max-width: 640px grid rules for .hit must be reworked, not stacked on
- Grade: J · tier flow · refute: stands
- Verify: At 390px width, every seed task title fits on one line where it fits the width, with project, hours, Rename and Delete on the line below; at 1440px the row is unchanged.

- Avoid when: Hiding Rename or Delete behind a menu (an extra tap for daily actions); changing the desktop row, which has room; letting the checkbox hit area shrink below 24px.

### 2. Every body cell of the projects table sits on the same --surface fill, not only  · adopt
- What: Every body cell of the projects table sits on the same --surface fill, not only the sticky first column.
- Where: u3 table
- Because: In tally's projects table only td:first-child carries var(--surface) (for stickiness), so on desktop a white first column runs beside cells showing the warm page background, reading as a highlight the table does not mean.
- Evidence: s62.rows, s62.frozen_header, p.platforms
- Cost: effort S; a11y: none; contrast of body text on --surface is already used by the first column; risk: none
- Grade: J · tier flow · refute: stands
- Verify: On projects.html at 1440px, the Project, Owner, Hours and Cost cells share one background in light and dark themes.

- Avoid when: Zebra striping or a new colour; changing the sticky column's own fill, which it needs to cover cells scrolling under it.

## Already there

- `motion.tokens` on s0 (s0.motion_tokens)
- `motion.reduced-motion-complete` on s0 (s0.reduced_motion)
- `scroll.contain-inner` on s22, s63, s105, s135, s165 (s22.contained, s63.contained, s105.contained, s135.contained, s165.contained)
- `surface.color-scheme` on s0 (s0.color_scheme)
- `surface.theme-color-chrome` on s0 (s0.theme_color)
- `layout.anchor-offset` on s14, s15, s41, s58, s59, s77, s97, s98, s127, s128, s157, s158 (s14.anchor_offset, s15.anchor_offset, s41.anchor_offset, s58.anchor_offset, s59.anchor_offset, s77.anchor_offset, s97.anchor_offset, s98.anchor_offset, s127.anchor_offset, s128.anchor_offset, s157.anchor_offset, s158.anchor_offset)
- `layout.input-capability-queries` on s0 (s0.hover_gated)
- `type.line-height-by-size` on s16 (s16.balanced, p.purpose)
- `type.three-text-levels` on s44 (s0.dark_theme, p.register)
- `type.proximity-grouping` on s44 (s44.count_in_container, p.purpose)
- `type.balance-pretty` on s16 (s16.balanced)
- `type.tabular-nums` on s17 (s17.tabular, s17.live)
- `type.tabular-nums` on s62 (s62.tabular, s62.rows)
- `surface.dark-rim-light` on s24 (s0.dark_theme, s0.color_scheme)
- `surface.alpha-borders` on s19 (s0.dark_theme)
- `surface.hue-consistent-neutrals` on s0 (s0.dark_theme)
- `surface.overscroll-canvas-match` on s0 (s0.dark_theme)
- `surface.banding-avoidance` on s61 (s0.dark_theme)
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
- `feedback.press-scale` on s2 (s2.press_feedback, s2.transition)
- `feedback.anti-flicker-guard` on s28 (s28.skeleton, s28.load_ms)
- `feedback.confirm-on-control` on s32 (s32.transition, p.frequency)
- `feedback.selection-glide` on s174 (s174.asserted, p.frequency)
- `feedback.number-roll` on s17 (s17.live, s17.tabular)
- `motion.interruptible` on s23 (s23.height_animated)
- `motion.stage-focus-dim` on s25 (p.platforms, p.input)
- `list.empty-transition` on s20 (s20.empty_state, s20.row_removal)
- `overlay.dialog-light-dismiss` on s25 (p.input)
- `surface.scroll-edge-shade` on s14 (s14.sticky, s14.edge_shade)
- `surface.scrollability-hints` on s63 (s63.contained)
- `surface.scrollability-hints` on s22 (s22.contained)
- `load.skeleton-layout-true` on s28 (s28.skeleton, s28.load_ms)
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
- `search.scope` on s9 (s9.state_in_url, p.input)
- `search.zero-results` on s9 (s20.empty_state, p.purpose)
- `table.mobile-labels` on s62 (s62.frozen_header, s62.rows)
- `form.validation-timing` on s39 (s39.validates_on)
- `form.focus-first-error` on s39 (s39.validates_on)
- `form.autosave-vs-explicit` on s39 (s50.pending_state, p.platforms)
- `form.paste-friendly` on s35 (s35.autocomplete_missing)
- `form.forgiving-formats` on s37 (s37.autocomplete_missing, p.input)
- `form.name-fields` on s35 (s35.autocomplete_missing)
- `undo.tiered-guard` on s4 (s4.restore_path, s4.confirm)
- `undo.soft-delete` on s4 (s4.restore_path)
- `status.activity-history` on s0 (p.traits, p.audience)
- `load.wait-ladder` on s28 (s28.skeleton, s28.load_ms)
- `load.optimistic` on s29 (s29.optimistic, s30.optimistic)
- `load.stale-while-revalidate` on s28 (s28.skeleton, s28.load_ms)
- `load.degraded-partial` on s0 (s26.error_retry, s26.error_generic)
- `kbd.single-key-off-switch` on s0 (s0.shortcuts)
- `kbd.layout-aware` on s0 (s0.shortcuts)
- `nav.url-as-state` on s174 (s174.asserted, p.frequency)
- `nav.back-restores` on s0 (p.traits)
- `nav.remember-last-choice` on s0 (p.frequency, p.traits)
- `pwa.install` on s0 (s0.theme_color, p.traits)
- `overlay.back-closes` on s25 (p.platforms)
- `trust.export` on s0 (p.traits, p.audience)
- `fl.particle-burst` on s11 (s11.frequency, p.core_verbs, s0.reduced_motion)

## Considered and rejected

**evidence-thin**
- `type.hierarchy-roles` on s16: Every tally screen in the screenshots has one bold h1 as the only large text, with 15px body and muted secondary text below it; no roles compete, so there is nothing for a scale to fix.
- `type.text-box-trim` on s2: tally's buttons use system-ui, whose labels sit centred in every screenshot (Add task, Delete, Save changes); there is no low-sitting label to trim.
- `feedback.anti-flicker-guard` on s48: tally's settings load fills three empty fields and never overwrites one the person has started typing in; there is no indicator to flicker.
- `ai.smooth-stream` on s83: tally's assistant answers are one sentence and already arrive one word per event at an even 120ms; a release buffer would add nothing.
- `search.recents` on s9: tally's searches are over a few titles the person wrote this week and the query is kept in the URL; repeat queries are unlikely enough that recents would be clutter.
- `ai.uncertainty` on s83: tally's assistant answers are counts and lists computed from the task data itself, not generated claims; there is no uncertain claim to hedge.
- `pwa.share-target` on s0: tally's tasks are short titles typed in the week's list; nothing in the product suggests people capture tasks from links or text in other apps.

**native-does-it**
- `type.tracking-by-size` on s16: tally sets type in system-ui, which on Apple resolves to SF with its Display cut at heading sizes, and it has no uppercase labels; added tracking would double-count.
- `layout.safe-areas` on s0: tally's pages do not set viewport-fit=cover and have no fixed bottom bar, so the browser letterboxes and the insets are 0.

**cost-exceeds-gain**
- `type.balance-pretty` on s44: The Your data note is the only multi-line paragraph in tally and its last line already holds two words in the screenshot; pretty buys nothing visible.
- `type.stable-weight` on s13: tally's sidebar bolds the current page, but on desktop it is a vertical list with nothing to push, and on mobile the weight only changes across a page load; the in-page filter tabs already use a pill at constant weight.
- `layout.container-queries` on s0: tally's components never move between regions: the task list, table and form each live only in the main column, so the 640px viewport query already tracks their width.
- `layout.logical-properties` on s0: tally ships in English only (lang=en, no locale strings) and already uses inline/block properties in newer rules; a retrofit has no RTL user.
- `feedback.confirm-on-control` on s2: On tally's Add task button the new row appearing at once in the list (optimistic, dimmed until saved) is the confirmation; changing the button too would repeat it on an action done many times a day.
- `motion.softer-exits` on s23: tally's Activity panel stays in place and is reopened; the block's Avoid keeps the standard curve for recalled panels, and the account menu already exits at 80ms ease-in.
- `motion.top-layer-enter-exit` on s25: tally's shortcuts dialog is a rarely opened help card, often opened with the ? key; it already has a static scrim and light dismiss, and the account menu already animates with @starting-style.
- `list.sort-rows-travel` on s62: tally's projects table has 30 rows with no row state (no selection, focus or media) to keep, in a utilitarian register; rows travelling would be motion the person re-sorting to compare hours does not need.
- `list.swipe-actions` on s20: tally's task rows already show a one-tap Delete with Undo and a trash, and the mobile side nav scrolls horizontally just above; a swipe would duplicate a visible action at gesture-conflict risk.
- `overlay.search-expand` on s9: tally's header search is already a visible type-in field on every page with the / shortcut; collapsing it to a button would add a step.
- `load.skeleton-layout-true` on s48: tally's settings form is three short fields that render at once and fill when /api/settings answers; a skeleton over a form the person can already type in would hide it.
- `start.contextual-tips` on s0: tally is a small daily tool whose empty states already teach (Add your first task, Show all tasks) and whose shortcuts are in the label and the ? dialog; a tip layer would interrupt daily users.
- `search.autocomplete` on s9: tally searches a week's handful of task titles and already filters the list in place as you type; a suggestion list would sit over the results it duplicates.
- `search.typo-tolerance` on s9: tally's search covers a few task titles the person typed themselves and the list is visible beside it; fuzzy matching would add false hits to a list short enough to scan.
- `search.settings` on s0: tally's settings are four controls on one page, and the one setting other pages point to already has an anchor (#keys-pref).
- `table.saved-views` on s62: tally's projects table has one sort and no filters; putting the sort in the URL (nav.url-as-state) already makes a bookmark the saved view.
- `table.columns-persisted` on s62: tally's projects table is a fixed four-column table (project, owner, hours, cost) that fits a phone; there is nothing to hide.
- `table.density-toggle` on s62: tally has one 30-row table already in a contained scroller with sticky header and totals; a density setting would be a product-wide control for one view.
- `table.virtualise-findable` on s62: tally's projects table has 30 rows, under the 50-row threshold where virtualising pays.
- `table.paging-model` on s62: tally's 30 projects fit one contained scroller with sticky totals; paging would split a list people compare by sorting.
- `ai.edit-resend` on s83: tally's question field keeps the question after asking, so editing and re-asking is already one edit and Enter; answers are single and stateless, so there is no thread to fork.
- `ai.disclosure` on s83: Every output on tally's Assistant page is the assistant's, under the heading 'Ask about your week'; a badge on each answer would be noise, and answers are not saved anywhere else.
- `status.presence` on s0: tally's tasks are short rows edited in seconds by their owner; avatars on rows would be noise and there is no long-lived document to co-edit.
- `kbd.command-palette` on s0: tally has four pages and three shortcut actions (new task, search, help), far under the 15 actions where a palette pays; the sidebar and shortcuts already reach everything.
- `nav.recents-pins` on s0: tally has four destinations that all fit in the sidebar and no per-object pages to return to.

**no-surface**
- `gesture.keyboard-avoidance` on s10: tally's inputs (new task, settings fields, assistant question) all sit in the top half of the mobile screens with no fixed bottom bar, so the browser's scroll-into-view already keeps them visible.
- `feedback.confirm-on-control` on s69: tally's Ask button hides and the streamed answer appears in place; the answer is the result.
- `feedback.selection-glide` on s13: tally's sidebar links load a new page; there is no in-page indicator to glide, and the sidebar is already held still by its view-transition name.
- `feedback.icon-morph` on s1: tally's Account button is a text label opening a small popover menu, not a hamburger; there is no icon to morph.
- `ai.stick-to-bottom` on s83: tally's assistant shows one short answer under the question with no scrolling conversation view.
- `ai.reasoning-disclosure` on s83: tally's /api/ask streams only the answer; there is no reasoning to disclose.
- `overlay.speed-dial` on s2: tally creates one kind of thing from the Tasks page, a task, through an always-visible field with the N shortcut; there are no related create actions to fan out.
- `surface.scroll-edge-shade` on s15: In tally this element is the sticky scroll-edge sentinel inside the Activity feed or projects table, not a header.
- `form.draft-recovery-guard`: Named in survey v1, but no surface of the kind it needs was found or added.
- `list.multi-select-bulk`: Named in survey v6, but no surface of the kind it needs was found or added.
- `table.inline-edit` on s62: tally's projects table is a read-only rollup of logged hours and cost; nothing in it is edited.
- `form.validation-timing` on s12: tally's new-task form is one required title field; an empty submit is simply ignored and there is no format to check.
- `form.focus-first-error` on s12: tally's new-task form has one field and focus is already in it.
- `form.smart-defaults` on s12: tally's new-task form asks only for a title; project and hours are set by the server, so there is no field to default.
- `form.smart-defaults` on s39: tally's settings ask for name, email and phone, which have no likely default beyond the browser's autofill.
- `i18n.language-switch` on s0: tally ships one language (English strings, lang=en); there is nothing to switch to.
- `fl.particle-burst` on s38: tally's Single-key shortcuts checkbox is a setting choice, not a completion.

**conflict**
- `gesture.hold-to-confirm` on s4: tally's task delete is reversible through Undo and Recently deleted for 30 days; a hold would add friction to a routine daily action.
- `gesture.slide-to-confirm` on s4: tally's task delete is reversible through Undo and the trash, and it is used with pointer and keyboard; a slide is neither needed nor allowed as the only path.
- `surface.press-elevation` on s2: tally's buttons are flat with a 1px line and press by scale; one raised control would break that flat system.
- `start.sample-data` on s0: tally is a shared team workspace (activity from Ana, Ben, Chi, Dev); sample tasks would show in teammates' lists and in the open-hours total.
- `pwa.badging` on s0: tally's open-task count is a team backlog that rarely reaches zero; an always-on badge would be ignored.
- `viz.comparison-context` on s175: tally's open-hours figure is an inventory of remaining work this week, listed task by task right below it, with a transient +/- delta after each change; the block's Avoid covers inventory counters, where a period comparison is noise.

**refuted**
- `list.keyboard-navigation` on s20: The task list is a short weekly list of about four rows, not a triage queue, so its Avoid (short lists) holds, and the N, / and ? shortcuts already cover the frequent keyboard paths.
- `ai.citations` on s83: The answers are short replies about the user's own few tasks, which already sit one click away on Tasks, and /api/ask streams plain text with no task ids, so the client would have to attach links after the fact by matching titles, which is the false-authority case the Avoid warns about.
- `ai.prompt-suggestions` on s83: The starters already teach the empty prompt and the input stays ready after an answer, so showing them again after an answer refines something that works rather than fixing a defect in a core task.
- `off-catalogue` on s62: Projects is an occasional page with 30 rows that one click re-sorts, and the filter and search state already live in the URL, so putting the sort there too only refines a table that already works.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `ai.tool-call-card`, `ai.plan-approve`, `ai.progress-trace`, `ai.regenerate-branch`, `ai.memory-controls`, `start.permission-priming`, `form.save-status`, `table.differences-only`, `load.long-job-survives`, `nav.peek-split-view`, `overlay.side-panel-over-modal`, `overlay.selection-toolbar`, `status.conflict`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

**deferred**
- `status.offline-queue` after status.conflict: tally already shows its cached task list when offline and rolls failed writes back with a message; queuing writes on a shared team list needs conflict handling first, which tally does not have.

## Ruled out by profile

- `start.checklist`: needs trait:setup
- `start.defaults-postpone`: needs trait:setup
- `fl.magnetic-button`: needs register!=utilitarian

## Scouted this run

Skipped: --offline.

## Fix first

Nothing seen in passing. burnish does not review defects; loupe does.

## Worth checking

- `type.hierarchy-roles`: Every tally screen in the screenshots has one bold h1 as the only large text, with 15px body and muted secondary text below it; no roles compete, so there is nothing for a scale to fix.
- `type.text-box-trim`: tally's buttons use system-ui, whose labels sit centred in every screenshot (Add task, Delete, Save changes); there is no low-sitting label to trim.
- `feedback.anti-flicker-guard`: tally's settings load fills three empty fields and never overwrites one the person has started typing in; there is no indicator to flicker.
- `ai.smooth-stream`: tally's assistant answers are one sentence and already arrive one word per event at an even 120ms; a release buffer would add nothing.
- `search.recents`: tally's searches are over a few titles the person wrote this week and the query is kept in the URL; repeat queries are unlikely enough that recents would be clutter.
- `ai.uncertainty`: tally's assistant answers are counts and lists computed from the task data itself, not generated claims; there is no uncertain claim to hedge.
- `pwa.share-target`: tally's tasks are short titles typed in the week's list; nothing in the product suggests people capture tasks from links or text in other apps.

## Coverage

- Screens: u1 http://127.0.0.1:5401/index.html (driven), u2 http://127.0.0.1:5401/settings.html (driven), u3 http://127.0.0.1:5401/projects.html (driven), u4 http://127.0.0.1:5401/assistant.html (driven), u5 http://127.0.0.1:5401/index.html?filter=all (driven), u6 http://127.0.0.1:5401/index.html?filter=open (driven), u7 http://127.0.0.1:5401/index.html?filter=done (driven)
- Packets answered: 12
- Changed by the reviewer: s11 frequency occasional → frequent (ticking tasks done is what tally's list exists for; several times a day); s11 trigger pointer → both (checkbox is tabbed to and toggled with Space as well as clicked; tasks.js tracks lastInput to drop motion on keys); s12 frequency occasional → frequent (new-task form is the other core verb and has the N shortcut); s12 trigger pointer → both (reached with the N shortcut and submitted with Enter); s10 frequency occasional → frequent (the new-task field, focused by N); s10 trigger pointer → both (focused by the N shortcut); s20 frequency occasional → frequent (the task list is the home screen, re-rendered on every tick, add and delete); s17 frequency occasional → frequent (open hours re-renders on every tick and add); s9 trigger pointer → both (focused by the / shortcut); profile register balanced → utilitarian (set in the profile step)
- Assumptions: Register utilitarian: a work tool used daily; the app's own tokens are short (80-200ms) and decoration is minimal. Trait subscription dropped: nothing in the source bills or gates features; server.mjs:16 is seed task data. Nobody to ask; audience and frequency inferred from the seed data, activity feed and keyboard shortcuts.
- Scouting: skipped (--offline). Refute pass: {"stands":2,"falls":4,"unsure":0}.
- Requests held and aborted while probing: 13

## Offer

- Nothing to build.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
