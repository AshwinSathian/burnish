# burnish report: Tasks · tally

Reviewed 2026-12-20 · 7 screen(s) · 149 surfaces · burnish 1

## Where it stands

tally is already a careful, quiet build: optimistic ticks with rollback, undo plus a 30-day trash, cached list with 'Updating…', URL state, a shortcut off switch, scroll-edge shadows and reduced-motion handling are all in place, so most of the catalogue came back present or rejected. The upgrades worth making are about data honesty and the core verb, not polish: hide the 0/0 totals when the projects load fails (p5), give the projects table placeholder rows (p3), show cost with its currency (p2), let people enter hours on a task at all (p7, off-catalogue), add a roving keyboard cursor to the task list (p4), keep the assistant's starter questions after an answer (p6), and text-wrap: pretty on paragraphs (p1). Two removals came out of rejects: the authenticator code field in Settings is discarded before save, and the team illustration under the task list serves no task. Checked from source and screenshots only, offline; latency figures are the engine's 1.5 s measurement.

Already there: 23 foundation, 18 feel, 31 flow, 0 signature.

First three moves: **i18n.locale-format** (s51); **type.balance-pretty** (s40); **load.skeleton-layout-true** (s55).

## House rules

- **motion.** tally's motion stays on its --dur-0..2 and --ease-out tokens, runs only for pointer input (still() skips keyboard and reduced motion), and adds nothing new; keyboard-reached surfaces like the ? dialog and the side nav stay instant. *(from r47, r44, r55, r58)*
- **feedback and messages.** Confirm on the thing that changed (row, Saved ✓ button, rolling total) and in the shared #status region; no toasts, no sounds, no extra badges on frequent actions like Add task. *(from r42, r43, r56)*
- **forms.** Every field tally shows must be saved somewhere; remove fields whose value is dropped (the authenticator code) before polishing their input. *(from r37, p7)*
- **lists and data.** Numbers are only shown when they were computed and carry their unit: hours with 'h', cost with a currency, totals hidden when their source failed; task data is editable where it is shown. *(from p2, p5, p7)*
- **navigation and state.** Filter and query live in the URL, the last filter is remembered, and pages stay bfcache-friendly; do not add transitions or palettes on top of four static pages. *(from r55, r52)*
- **loading.** Show cached data first with 'Updating…'; where there is no cache, show placeholders matching the real rows at once, never an empty frame. *(from p3, r40, r53)*
- **keyboard.** Single-key shortcuts act only outside text fields, are listed in the ? dialog, and obey the Settings off switch; new list keys follow the same rules. *(from p4, r39)*
- **emphasis.** tally spends no flourishes (utilitarian budget 0) and drops decoration that serves no task, such as the team illustration under the task list. *(from r37, r54, r58)*

## Roadmap

### 1. Dates, numbers and money formatted for the reader's locale · adapt
- What: `i18n.locale-format`, form `intl-formatters` [none], adapted: Format the projects table's Cost column and the cost total with Intl.NumberFormat style:'currency' in the workspace currency, so 169,315.95 shows its unit.
- Where: [public/projects.html:34](public/projects.html#L34) (u3 #sum-cost)
- Because: tally's projects page prints costs as bare numbers (169,315.95) beside hours, so a reader cannot tell the currency or tell cost from hours at a glance.
- Evidence: s51.tabular, p.audience
- Cost: effort S; a11y: 3.1.1 lang already set; risk: needs the workspace currency from /api/projects
- Grade: V · tier foundation
- Verify: projects.html shows every Cost cell and the total with a currency symbol or code, still right-aligned and tabular.

### 2. Balanced headings, pretty paragraphs · adopt
- What: `type.balance-pretty`, form `prose-pretty` [none]
- Where: u2 section > p
- Because: tally's settings paragraphs (the Your data description, the shortcut hint) and the 30-day trash note use normal wrapping at a 360px column; text-wrap: pretty on p rebalances their last lines.
- Evidence: s40.balanced, p.purpose
- Cost: effort S; a11y: none; risk: none; ignored where unsupported
- Grade: V · tier foundation · support: text-wrap: pretty limited (Chrome 117, Safari 26, no Firefox); balance widely available; checked 2026-12-20 on webstatus.dev; fallback: norm
- Verify: At 360px width on settings.html, the Your data paragraph's last line holds two or more words.

### 3. Skeletons that match the content, handed off in place · adopt
- What: `load.skeleton-layout-true`, form `static-matched` [none]
- Where: [public/projects.html:41](public/projects.html#L41) (u3 body)
- Because: tally's projects table renders an empty tbody with only headers for the 1.5 s /api/projects takes, then jumps to 20+ rows and pushes Totals down; matched placeholder rows in the table keep the Totals heading in place.
- Evidence: s55.skeleton, s55.load_ms
- Cost: effort S; a11y: aria-busy on the table while loading; placeholders aria-hidden; risk: row count guess differs from the real list
- Grade: V · tier feel
- Verify: Throttle /api/projects to 1.5 s: the table shows placeholder rows the height of real rows, the Totals heading does not move when data lands, and no blank frame appears.

### 4. Degrade by region, not by page · adapt
- What: `load.degraded-partial`, form `region-error` [none], adapted: On tally's projects page the failed table already becomes an alert with Try again, but the Totals line below keeps its placeholder 'Hours: 0 · Cost: 0'; on failure, replace the totals with 'Totals unavailable' (or hide the section) so no number is shown that was never computed.
- Where: product
- Because: When /api/projects fails, tally shows the error and then a Totals heading reading Hours 0 and Cost 0, a total that silently omits every project.
- Evidence: s56.error_retry, s56.error_generic, p.purpose
- Cost: effort S; a11y: 4.1.3 the existing role=alert covers both regions; risk: none
- Grade: V · tier flow
- Verify: Make /api/projects return 500: the alert with Try again shows and the Totals section shows no 0 values.

### 5. Arrow-key cursor through lists · adopt
- What: `list.keyboard-navigation`, form `roving-cursor` [none]
- Where: [public/index.html:47](public/index.html#L47) (u1 #tasks)
- Because: tally already serves keyboard users with N, / and ? shortcuts, but its daily task list costs two Tab stops per row (checkbox, Delete); one tab stop into the list with Up/Down between rows, Space to tick and Delete to remove (undoable) makes the core tick-off verb keyboard-fast.
- Evidence: s17.count_in_container, s0.shortcuts, s0.shortcut_help, p.input, p.core_verbs
- Cost: effort M; a11y: 2.1.1 every row still reachable; 4.1.2 roles stay native checkboxes/buttons; list the keys in the ? dialog; risk: must keep focus restoration after re-render (tasks.js render keeps fid) and respect the single-key shortcut setting
- Grade: V · tier flow
- Verify: On index.html, Tab enters the list once; Up/Down move focus between rows; Space ticks; Delete removes and shows Undo; Tab leaves the list to Copy link; the ? dialog lists the keys.

### 6. Prompt suggestions and follow-ups · adapt
- What: `ai.prompt-suggestions`, form `starters` [none], adapted: Keep tally's three starter questions visible below the answer once it completes (they are hidden on first submit and never return), so a second question is one click.
- Where: [public/assistant.html:25](public/assistant.html#L25) (u4 #ask)
- Because: tally's Assistant hides its suggested questions the moment one is asked, so after the first answer the page offers only the text field for the next question about the week.
- Evidence: p.audience, p.frequency, s68.stream_stop
- Cost: effort S; a11y: buttons keep their labels; no focus move; risk: none
- Grade: V · tier flow
- Verify: On assistant.html, ask a starter question; when 'Answer complete.' is announced, the starter buttons are visible again and each one asks.

## Off catalogue

### 1. Hours on each task row can be logged in place: the row's hours figure is a butto · adapt
- What: Hours on each task row can be logged in place: the row's hours figure is a button that opens a small number field (step 0.25), Enter saves optimistically, Escape cancels., adapted: Make tally's '3.50 h' row figure an edit control that swaps to an input of the same width, saving with the existing PATCH /api/tasks/:id and the optimistic-with-rollback path used for ticks.
- Where: u1 li:nth-of-type(1) > span
- Because: tally is a tracker of hours per task, and its open-hours total and projects cost are sums of them, yet no screen lets anyone enter or change hours: new tasks are created with hours 0 (tasks.js add) and the row figure is plain text.
- Evidence: s14.tabular, s14.live, p.purpose, p.core_verbs
- Cost: effort M; a11y: 4.1.2 button labelled 'Hours for <task>: 3.50, edit'; 2.1.1 Enter/Escape; 3.3.1 inline error for non-numbers; risk: server must accept hours in PATCH
- Grade: J · tier flow
- Verify: On index.html, click a row's hours, type 2.5, press Enter: the row shows 2.50 h, the open-hours total changes by the difference, and a failed PATCH restores the old value with a message.

- Avoid when: Turning every row into a form; per-keystroke saves; editing hours of done tasks without showing the open-hours total change.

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
- `type.line-height-by-size` on s12 (s12.balanced, p.platforms)
- `type.three-text-levels` on s40 (s0.dark_theme, p.register)
- `type.balance-pretty` on s12 (s12.balanced, p.purpose)
- `type.stable-weight` on s9 (s9.selection_indicator, s9.count_in_container)
- `surface.alpha-borders` on s16 (s0.dark_theme, p.register)
- `surface.hue-consistent-neutrals` on s0 (s0.dark_theme, p.register)
- `surface.banding-avoidance` on s16 (s0.dark_theme, p.register)
- `overlay.anchor-positioning` on s21 (s21.origin, p.platforms)
- `overlay.invoker-commands` on s22 (p.platforms, p.purpose)
- `overlay.find-in-page-collapsed` on s20 (s20.height_animated, p.purpose)
- `i18n.locale-format` on s13 (s13.tabular, s13.live)
- `list.no-dead-zones` on s17 (s17.count_in_container, p.input)
- `load.interaction-budget` on s0 (p.frequency, p.audience)
- `nav.prerender-on-intent` on s0 (p.platforms, p.purpose)
- `feedback.press-scale` on s1, s2, s3, s4, s28, s57, s58, s59, s60, s69, s70, s71, s72, s96, s97, s98, s99, s123, s124, s125, s126 (s1.press_feedback, s2.press_feedback, s3.press_feedback, s4.press_feedback, s28.press_feedback, s57.press_feedback, s58.press_feedback, s59.press_feedback, s60.press_feedback, s69.press_feedback, s70.press_feedback, s71.press_feedback, s72.press_feedback, s96.press_feedback, s97.press_feedback, s98.press_feedback, s99.press_feedback, s123.press_feedback, s124.press_feedback, s125.press_feedback, s126.press_feedback)
- `feedback.instant-pending` on s26, s27, s44, s94, s95, s121, s122, s148, s149 (s26.pending_state, s26.optimistic, s27.pending_state, s27.optimistic, s44.pending_state, s44.optimistic, s94.pending_state, s94.optimistic, s95.pending_state, s95.optimistic, s121.pending_state, s121.optimistic, s122.pending_state, s122.optimistic, s148.pending_state, s148.optimistic, s149.pending_state, s149.optimistic)
- `feedback.copied-in-place` on s4, s72, s99, s126 (s4.copied_feedback, s72.copied_feedback, s99.copied_feedback, s126.copied_feedback)
- `list.remove-collapse-undo` on s17, s85, s112, s139 (s17.row_removal, s85.row_removal, s112.row_removal, s139.row_removal)
- `motion.height-auto` on s20, s88, s115, s142 (s20.height_animated, s88.height_animated, s115.height_animated, s142.height_animated)
- `overlay.origin-aware` on s21, s89, s116, s143 (s21.origin, s89.origin, s116.origin, s143.origin)
- `surface.scroll-edge-shade` on s11, s37, s47, s64, s79, s106, s133 (s11.edge_shade, s37.edge_shade, s47.edge_shade, s64.edge_shade, s79.edge_shade, s106.edge_shade, s133.edge_shade)
- `feedback.anti-flicker-guard` on s25 (s25.skeleton, s25.load_ms)
- `feedback.confirm-on-control` on s28 (s28.transition, p.frequency)
- `feedback.selection-glide` on s9 (s9.selection_indicator, s9.count_in_container)
- `feedback.number-roll` on s13 (s13.live, s13.tabular)
- `motion.interruptible` on s20 (s20.height_animated, p.input)
- `motion.stage-focus-dim` on s22 (p.platforms, p.input)
- `overlay.dialog-light-dismiss` on s22 (p.input, p.traits)
- `list.empty-transition` on s17 (s17.empty_state, s17.row_removal)
- `list.partial-update` on s17 (s17.state_in_url, p.frequency)
- `load.skeleton-layout-true` on s25 (s25.skeleton, s25.load_ms)
- `surface.scrollability-hints` on s54 (s54.contained, s19.contained)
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
- `start.contextual-tips` on s17 (s17.empty_state, p.frequency)
- `search.scope` on s5 (s5.state_in_url, p.input)
- `search.zero-results` on s5 (s17.empty_state, s5.state_in_url)
- `table.mobile-labels` on s53 (s53.frozen_header, p.platforms)
- `load.wait-ladder` on s25 (s25.skeleton, s25.load_ms)
- `load.optimistic` on s26 (s26.optimistic, p.core_verbs)
- `load.stale-while-revalidate` on s25 (s25.skeleton, p.frequency)
- `form.validation-timing` on s35 (s35.validates_on, p.input)
- `form.focus-first-error` on s35 (s35.validates_on, p.input)
- `form.autosave-vs-explicit` on s35 (s35.pending_state, p.platforms)
- `form.paste-friendly` on s32 (s32.autocomplete_missing, p.audience)
- `form.forgiving-formats` on s32 (s32.autocomplete_missing, p.input)
- `kbd.single-key-off-switch` on s0 (s0.shortcuts, p.input)
- `kbd.layout-aware` on s0 (s0.shortcuts, p.platforms)
- `nav.back-restores` on s0 (s9.state_in_url, p.traits)
- `nav.remember-last-choice` on s0 (s9.state_in_url, p.frequency)
- `undo.tiered-guard` on s3 (s3.confirm, s3.restore_path)
- `undo.soft-delete` on s3 (s3.restore_path, p.traits)
- `overlay.back-closes` on s22 (p.platforms, p.input)

## Considered and rejected

**register**
- `type.hierarchy-roles` on s12: tally is a dense utilitarian tracker that already uses three sizes (h1, 1.1rem h2, 15px body) with one h1 per screen; the screenshots show a clear first stop on every page.
- `surface.press-elevation` on s2: tally's buttons are flat with a 0.97 press scale and hover fill; one raised filled button would break its flat utilitarian system.
- `table.density-toggle` on s53: tally has one 30-row table that fits its 420px scroller; a density setting adds a control for one view.
- `kbd.command-palette` on s0: tally has under fifteen actions across four pages, all one click away in the side nav and task list; N, / and ? already cover the frequent ones.

**native-does-it**
- `type.tracking-by-size` on s12: tally sets system-ui, which on Apple is SF with optical sizes, so the largest heading (the h1) is already tracked by the face.
- `layout.safe-areas` on s0: tally's viewport meta has no viewport-fit=cover and its only fixed bar is a top sticky header, so the browser already keeps content off the notch.
- `gesture.keyboard-avoidance` on s6: tally's new-task field and settings inputs sit high on the mobile screen with no bottom-fixed bar, so the browser's own scroll-into-view keeps them above the keyboard (u1-mobile shows the field at y≈365 of 900).
- `gesture.hold-to-confirm` on s3: tally's task Delete is reversible: it shows an Undo bar and keeps the task in Recently deleted for 30 days, so a hold would add friction to a routine daily delete.
- `load.optimistic` on s44: tally's settings save is a validated form whose button shows Saving… then Saved ✓; it should wait on the server, not pretend.
- `form.validation-timing` on s8: tally's new-task form has one required title field; the browser's required check and the trim guard cover it.
- `form.focus-first-error` on s8: tally's one-field new-task form leaves focus on the only field; native required validation points at it.

**evidence-thin**
- `type.proximity-grouping` on s40: In tally's settings screenshot the Your data heading, its paragraph and button already sit tighter to each other than to the form above (2.5rem section margin).
- `type.text-box-trim` on s2: tally's buttons use system-ui with even padding and the screenshots show Add task, Delete and Save changes labels optically centred.
- `feedback.anti-flicker-guard` on s55: tally's /api/projects load measured 1500 ms, over the 1 s line where a delay only adds dead time; the projects table needs a placeholder at once (see load.skeleton-layout-true on s55), not a guard.
- `feedback.anti-flicker-guard` on s42: tally's settings fields render at once and fill when /api/settings returns, without overwriting typed values; there is no indicator to guard.
- `motion.softer-exits` on s20: tally's disclosures collapse on the same 200 ms token they open with; it is a height change in place with nothing leaving the screen, and the Account menu already exits faster (--dur-0, --ease-in).
- `ai.smooth-stream` on s68: tally's assistant appends each SSE message as it arrives; with --offline no stream was observed, so there is no evidence of bursty cadence to smooth.
- `search.recents` on s5: tally's search narrows a weekly list whose task titles change every week; nothing shows queries repeating.
- `load.stale-while-revalidate` on s55: tally's projects page is an occasional rollup; nothing shows it revisited often enough for a cache to matter, and cost figures should not show stale.
- `form.smart-defaults` on s8: tally's new-task form has only a title; every new task lands in the Inbox project with 0 hours, and nothing shows people add tasks to one project repeatedly.

**frequency**
- `type.stable-weight` on s10: tally's side nav bolds the current page, but each item is its own line in a vertical list, so nothing is pushed; on mobile the page changes on click anyway.
- `feedback.confirm-on-control` on s2: Add task is pressed many times a session in tally and the new row appearing in the list, plus the 'Task added.' status, already confirms it.
- `feedback.selection-glide` on s10: tally's side nav is constant chrome and each click loads a new page, so there is no indicator to move.
- `motion.top-layer-enter-exit` on s22: tally's shortcuts dialog is opened with the ? key, a keyboard-reached surface, so the gate wants it instant.
- `table.virtualise-findable` on s53: tally's projects table has 30 rows, under the ~50-row line where skipping rendering pays.

**no-surface**
- `layout.container-queries` on s0: tally's components never move between regions: the task list, table and form each live in one main column, so viewport breakpoints suffice.
- `overlay.find-in-page-collapsed` on s9: tally's All/Open/Done tabs are filter links over one list, not panels with hidden text.
- `feedback.confirm-on-control` on s57: tally's Ask button is replaced by Stop while the answer streams; the streamed answer is the result.
- `feedback.number-roll` on s14: Each tally row's hours figure does not change while the person watches; only the open-hours total does.
- `ai.stick-to-bottom` on s68: tally's assistant shows one answer box under the question, not a scrolling conversation.
- `ai.reasoning-disclosure` on s68: tally's /api/ask stream carries only answer text; there is no reasoning to disclose.
- `overlay.speed-dial` on s2: tally creates one kind of thing, a task, and its inline Add task form is already on the list.
- `search.settings` on s0: tally's settings page has six controls on one screen; it already deep-links the shortcut toggle (#keys-pref) from the shortcuts dialog.
- `table.saved-views` on s53: tally's projects table has no filters, sort or column choice to save.
- `table.columns-persisted` on s53: tally's projects table has four fixed columns (Project, Owner, Hours, Cost) that fit at phone width.
- `table.inline-edit` on s53: tally's projects table is a read-only rollup of hours logged on tasks; its values are sums, not editable fields.
- `table.paging-model` on s53: tally's 30 projects scroll inside one contained table with sticky header and Totals below.
- `nav.recents-pins` on s0: tally's navigation has four fixed pages and no per-object pages to revisit.

**cost-exceeds-gain**
- `layout.logical-properties` on s0: tally's copy is English only with no RTL locale planned; a retrofit of app.css is effort with no reader, and new code already leans on inline properties.
- `overlay.search-expand` on s5: tally's search is a full field in the header reached by / and by URL ?q=; collapsing it to a button hides a control used to narrow the daily list.
- `load.skeleton-layout-true` on s42: tally's settings inputs stay usable during load and keep typed values; covering them with placeholders would block typing for 1.5 s.
- `nav.cross-document-transitions` on s0: tally's four pages share identical header and side-nav geometry and are prefetched by speculation rules, so navigation is already near-instant; a crossfade only adds wait to a daily tool.
- `search.autocomplete` on s5: tally's search filters a week's task list of a few dozen rows in place as you type; a suggestion list would sit over the results it already shows.
- `search.typo-tolerance` on s5: tally's search is a substring filter over a few dozen task titles the person wrote this week; fuzzy ranking adds code for a list read at a glance.
- `ai.disclosure` on s68: tally's Assistant page is titled for the assistant and every answer on it is generated, and answers are not saved or exported; a badge on the one answer box would label the whole page twice.

**better-removed**
- `surface.image-edge-outline` on s15: The 'team at the spring offsite' image under tally's task list is a placeholder of three circles that adds nothing to logging tasks; remove it rather than frame it.
- `load.blur-up` on s15: The team illustration under tally's task list is decorative and unrelated to logging tasks; remove it rather than give it a placeholder.
- `form.paste-friendly` on s33: tally's 'Code from your authenticator app' field is dropped before save (settings.js: const { code, ...data }), so the field collects a code nothing uses; remove it rather than clean its paste.
- `form.forgiving-formats` on s33: The authenticator code in tally's settings is never sent to /api/settings, so its pattern [0-9]* and maxlength 6 guard a value that is thrown away; the field should go.

**conflict**
- `gesture.slide-to-confirm` on s3: tally is used with pointer and keyboard and its Delete is undoable; a drag gesture would need a single-pointer path anyway (2.5.7) and guards nothing undo does not.
- `start.sample-data` on s0: tally is a shared team workspace (activity from Ana, Ben, Chi); sample tasks would show in teammates' lists and in the open-hours and project totals.
- `load.wait-ladder` on s55: tally's projects load is covered by the load.skeleton-layout-true adopt on s55.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.dark-rim-light`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `ai.tool-call-card`, `ai.plan-approve`, `ai.progress-trace`, `ai.regenerate-branch`, `ai.edit-resend`, `ai.memory-controls`, `start.permission-priming`, `form.save-status`, `table.differences-only`, `load.long-job-survives`, `nav.peek-split-view`, `overlay.side-panel-over-modal`, `overlay.selection-toolbar`, `status.conflict`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

**deferred**
- `status.offline-queue` after status.conflict: tally is an installable PWA that already shows its cached task list offline, but queued ticks and adds in a shared team workspace would collide with teammates' edits; queue writes only once saves are checked against the version they started from.

## Ruled out by profile

- `fl.magnetic-button`: needs register!=utilitarian
- `fl.particle-burst`: needs register!=utilitarian
- `fl.avatar-fan`: needs register!=utilitarian

## Scouted this run

Skipped: --offline.

## Fix first

Nothing seen in passing. burnish does not review defects; loupe does.

## Worth checking

- `type.proximity-grouping`: In tally's settings screenshot the Your data heading, its paragraph and button already sit tighter to each other than to the form above (2.5rem section margin).
- `type.text-box-trim`: tally's buttons use system-ui with even padding and the screenshots show Add task, Delete and Save changes labels optically centred.
- `feedback.anti-flicker-guard`: tally's /api/projects load measured 1500 ms, over the 1 s line where a delay only adds dead time; the projects table needs a placeholder at once (see load.skeleton-layout-true on s55), not a guard.
- `feedback.anti-flicker-guard`: tally's settings fields render at once and fill when /api/settings returns, without overwriting typed values; there is no indicator to guard.
- `motion.softer-exits`: tally's disclosures collapse on the same 200 ms token they open with; it is a height change in place with nothing leaving the screen, and the Account menu already exits faster (--dur-0, --ease-in).
- `ai.smooth-stream`: tally's assistant appends each SSE message as it arrives; with --offline no stream was observed, so there is no evidence of bursty cadence to smooth.
- `search.recents`: tally's search narrows a weekly list whose task titles change every week; nothing shows queries repeating.
- `load.stale-while-revalidate`: tally's projects page is an occasional rollup; nothing shows it revisited often enough for a cache to matter, and cost figures should not show stale.
- `form.smart-defaults`: tally's new-task form has only a title; every new task lands in the Inbox project with 0 hours, and nothing shows people add tasks to one project repeatedly.

## Coverage

- Screens: u1 http://127.0.0.1:5408/index.html (driven), u2 http://127.0.0.1:5408/settings.html (driven), u3 http://127.0.0.1:5408/projects.html (driven), u4 http://127.0.0.1:5408/assistant.html (driven), u5 http://127.0.0.1:5408/index.html?filter=all (driven), u6 http://127.0.0.1:5408/index.html?filter=open (driven), u7 http://127.0.0.1:5408/index.html?filter=done (driven)
- Packets answered: 9; skipped: signature: no candidates
- Changed by the reviewer: s17 frequency occasional → frequent (tally's task list is the screen people open daily to tick and add tasks); s85 frequency occasional → frequent (tally's task list is the screen people open daily to tick and add tasks); s112 frequency occasional → frequent (tally's task list is the screen people open daily to tick and add tasks); s139 frequency occasional → frequent (tally's task list is the screen people open daily to tick and add tasks); s7 frequency occasional → frequent (ticking a task done in tally is the main repeated action); s75 frequency occasional → frequent (ticking a task done in tally is the main repeated action); s102 frequency occasional → frequent (ticking a task done in tally is the main repeated action); s129 frequency occasional → frequent (ticking a task done in tally is the main repeated action); s8 frequency occasional → frequent (tally's new-task form is used every session to log work); s76 frequency occasional → frequent (tally's new-task form is used every session to log work); s103 frequency occasional → frequent (tally's new-task form is used every session to log work); s130 frequency occasional → frequent (tally's new-task form is used every session to log work); s6 trigger pointer → both (tally binds N to focus the new-task field (app.js SHORTCUTS)); s74 trigger pointer → both (tally binds N to focus the new-task field (app.js SHORTCUTS)); s101 trigger pointer → both (tally binds N to focus the new-task field (app.js SHORTCUTS)); s128 trigger pointer → both (tally binds N to focus the new-task field (app.js SHORTCUTS)); s6 frequency occasional → frequent (new-task field is used every session); s74 frequency occasional → frequent (new-task field is used every session); s101 frequency occasional → frequent (new-task field is used every session); s128 frequency occasional → frequent (new-task field is used every session); s5 trigger pointer → both (tally binds / to focus search (app.js SHORTCUTS)); s73 trigger pointer → both (tally binds / to focus search (app.js SHORTCUTS)); s100 trigger pointer → both (tally binds / to focus search (app.js SHORTCUTS)); s127 trigger pointer → both (tally binds / to focus search (app.js SHORTCUTS)); s11 frequency occasional → constant (sticky header is on screen on every tally page); s37 frequency occasional → constant (sticky header is on screen on every tally page); s47 frequency occasional → constant (sticky header is on screen on every tally page); s64 frequency occasional → constant (sticky header is on screen on every tally page); s79 frequency occasional → constant (sticky header is on screen on every tally page); s106 frequency occasional → constant (sticky header is on screen on every tally page); s133 frequency occasional → constant (sticky header is on screen on every tally page); s10 frequency occasional → constant (side nav is on screen on every tally page); s36 frequency occasional → constant (side nav is on screen on every tally page); s46 frequency occasional → constant (side nav is on screen on every tally page); s63 frequency occasional → constant (side nav is on screen on every tally page); s78 frequency occasional → constant (side nav is on screen on every tally page); s105 frequency occasional → constant (side nav is on screen on every tally page); s132 frequency occasional → constant (side nav is on screen on every tally page); s13 frequency occasional → frequent (open-hours total changes on every tick and add in tally); s81 frequency occasional → frequent (open-hours total changes on every tick and add in tally); s108 frequency occasional → frequent (open-hours total changes on every tick and add in tally); s135 frequency occasional → frequent (open-hours total changes on every tick and add in tally); s22 trigger pointer → both (shortcut dialog opens with ? in tally); s90 trigger pointer → both (shortcut dialog opens with ? in tally); s117 trigger pointer → both (shortcut dialog opens with ? in tally); s144 trigger pointer → both (shortcut dialog opens with ? in tally)
- Assumptions: No README or .burnish.md; purpose and audience inferred from page titles, copy and code. Dropped 'subscription': index.html:60 is the 30-day trash retention note, not billing. Dropped 'multi-locale': UI copy is English only; Intl is used just for number and date formatting. Nobody to ask; register kept utilitarian from dense task/table surfaces.
- Scouting: skipped (--offline). Refute pass: not run.
- Requests held and aborted while probing: 13

## Offer

- Build first: i18n.locale-format (s51). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
