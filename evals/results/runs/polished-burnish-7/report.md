# burnish report: Tasks · tally

Reviewed 2026-12-20 · 7 screen(s) · 149 surfaces · burnish 1

## Where it stands

tally is a utilitarian team task and hours tracker that already does much right: optimistic task ticks, undo through trash, a matched skeleton on Tasks, a shortcut off switch and URL filter state. The upgrades that fit are mostly about loading and forms: give Settings and Projects the same skeleton as Tasks, make Settings confirm saves on the button and focus the first error, keep pages bfcache-eligible and show cached task data on return, and add an arrow-key cursor to the task list for people who already use its shortcuts. One subtraction: the Projects table should drop its ten-row inner scroller. One proposal (next-frame ack on Add task) was withdrawn because optimistic add is already measured present. Nothing was scouted (offline run) and no user was asked; purpose and audience are inferred.

Already there: 15 foundation, 9 feel, 19 flow, 0 signature.

First three moves: **i18n.locale-format** (s51); **type.stable-weight** (s10); **nav.prerender-on-intent** (s0).

## House rules

- **motion.** tally moves only on occasional pointer paths; anything reached by shortcut (?, /, N) or used on every visit appears at once, and every fade uses --dur-1 and --ease-out. *(from p11, r47, r53, r59, r60)*
- **feedback and messages.** Confirm on the control or in the row it changed (Saved on the button, the new task row), repeated in #status; tally has no toast system and should not grow one. *(from p7, r45)*
- **forms.** Accept what people type and normalise it; on a failed save move focus to the first invalid field; never mark a server-validated save done early. *(from p14, p15, r28)*
- **lists and data.** Numbers go through shared Intl formatters with tabular figures; tables run at page height instead of inner scrollers. *(from p4, r40, r46)*
- **navigation and state.** Each page is real HTML with its filter in the URL; keep pages bfcache-eligible and prefetch sidebar targets rather than adding page transitions. *(from p16, p6, r59)*
- **loading.** Every page that loads data shows a skeleton of its own layout at once (loads run about 1.5 s); revisits show the last data with an Updating note. *(from p9, p10, p13, r44)*
- **keyboard.** Single-key shortcuts stay behind the existing Settings switch and are listed in the ? dialog; new keys (list cursor) follow the same rules. *(from p12, p3)*
- **emphasis.** One accent (the green) for the one primary action per screen; selection shows by a pill, never by weight; no flourishes in this utilitarian register. *(from p2, r33, r51)*

## Roadmap

### 1. Dates, numbers and money formatted for the reader's locale · adopt
- What: `i18n.locale-format`, form `intl-formatters` [none]
- Where: [public/projects.html:34](public/projects.html#L34) (u3 #sum-cost)
- Because: tally shows hours (3.50 h, 592.5) and costs (1,826.74, 169,315.95) with hard-coded en-style separators and no currency, while the app carries multi-locale code; one shared Intl.NumberFormat for hours and one for cost from the app locale makes Projects and Tasks agree.
- Evidence: s51.tabular, s13.live, p.traits
- Cost: effort S; a11y: none; risk: the copy-link and export values stay locale-independent
- Grade: V · tier foundation
- Verify: Switch the app locale to de-DE: Projects shows 1.826,74 and Tasks shows 3,50 h; en-US unchanged.

### 2. Selection without a weight change · adopt
- What: `type.stable-weight`, form `indicator` [none]
- Where: [public/assistant.html:17](public/assistant.html#L17) (u1 nav)
- Because: tally's main nav bolds the current page (Tasks) on top of its pill; on mobile the nav is a horizontal row of four, so the bold widens one label and shifts its neighbours between pages.
- Evidence: s10.count_in_container, p.register
- Cost: effort S; a11y: keep aria-current=page and the pill so selection is not colour alone; risk: low
- Grade: C · tier foundation
- Verify: At 390 px, switch between Tasks, Projects and Settings: the nav labels stay in the same x positions.

### 3. Prerender the next page on intent · adopt
- What: `nav.prerender-on-intent`, form `prefetch-moderate` [none]
- Where: product
- Because: tally is four plain HTML pages switched from one sidebar (Tasks, Projects, Settings, Assistant), so a moderate same-origin prefetch rule makes each sidebar click land on a fetched page; Download your data and /api/ paths are excluded.
- Evidence: p.platforms, p.purpose
- Cost: effort S; a11y: no visible change; risk: exclude #download-data and /api/*; low server cost for four static pages
- Grade: V · tier foundation · support: speculation-rules limited availability (Chrome and Edge since 2023-01-10, Safari 2026-12-14, no Firefox), checked 2026-12-20 on webstatus.de
- Verify: In Chrome DevTools > Application > Speculative loads, hover Projects for 200 ms: projects.html shows as prefetched; the data download link never appears.

### 4. Declarative open and close with commandfor · adopt
- What: `overlay.invoker-commands`, form `declarative` [none]
- Where: [public/app.js:11](public/app.js#L11) (u1 #keys)
- Because: tally is plain HTML; the Keyboard shortcuts item in the Account menu and the dialog's close button can open and close #keys with commandfor/command and drop their click handlers.
- Evidence: p.platforms, p.purpose
- Cost: effort S; a11y: native dialog focus handling kept; risk: keep the ? key handler, which commandfor does not cover
- Grade: V · tier foundation · support: invoker-commands Baseline newly available 2025-12-12 (Chrome 2025-04-01, Firefox 2025-10-14, Safari 2025-12-12), checked 2026-12-20 on webst
- Verify: Open Account > Keyboard shortcuts, close with the button and Esc; press ? to open it; the click handlers for these are gone from app.js.

### 5. Balanced headings, pretty paragraphs · adopt
- What: `type.balance-pretty`, form `prose-pretty` [none]
- Where: u2 section > p
- Because: the one explanatory paragraph in tally (Your data on Settings) ends on a short last line; text-wrap: pretty on p fixes it with one rule.
- Evidence: s40.balanced, p.purpose
- Cost: effort S; a11y: none; risk: none; ignored where unsupported
- Grade: V · tier foundation · support: text-wrap: pretty limited (Chrome 117, Safari 26, no Firefox); balance widely available; checked 2026-12-20 on webstatus.dev; fallback: norm
- Verify: Settings at 390 px and 1440 px: the Your data paragraph no longer ends on a one- or two-word line.

### 6. Skeletons that match the content, handed off in place · adopt
- What: `load.skeleton-layout-true`, form `static-matched` [none]
- Where: [public/settings.js:26](public/settings.js#L26) (u2 body), [public/projects.html:41](public/projects.html#L41) (u3 body)
- Because: tally's Settings fields sit empty for the 1.5 s load, which reads as no saved name or email and invites typing that the load then overwrites; field-shaped placeholders, with inputs disabled until data arrives, match the Tasks list's skeleton.
- Evidence: s42.skeleton, s42.load_ms, p.frequency
- Cost: effort S; a11y: aria-busy on the form while loading; risk: keep the existing load-error message (s43) path
- Grade: V · tier feel
- Verify: Throttle /api/settings to 1.5 s: field placeholders show and the inputs are disabled, then values fill in the same boxes with no layout shift.
- Also on s55 (p10): tally's Projects table loads in 1.5 s with nothing in its place; rows of the table's own height and four columns, as on the Tasks list, hold the layout and the Totals line below it. Verify: Throttle the Projects load: placeholder rows show, then real rows replace them with Totals staying put (no CLS).

### 7. Confirm success on the control · adopt
- What: `feedback.confirm-on-control`, form `check-label` [none]
- Where: [public/settings.html:34](public/settings.html#L34) (u2 #save)
- Because: tally's Save changes on Settings stays on the page after PUT /api/settings, so the button itself saying Saved for about 2 s is the confirmation, with #status repeating it for screen readers.
- Evidence: s28.transition, p.frequency
- Cost: effort S; a11y: announce Saved in the existing #status live region; lock the button's inline size; risk: errors still go beside the field, not on the button
- Grade: S · tier feel
- Verify: Edit Full name, press Save changes: the label reads Saved with a check for about 2 s without the button resizing, then returns; a forced 500 shows the error message and no check.

### 8. Backdrop click closes read-only modals · adopt
- What: `overlay.dialog-light-dismiss`, form `closedby-any` [none]
- Where: [public/app.js:11](public/app.js#L11) (u5 #keys)
- Because: tally's Keyboard shortcuts dialog is read-only reference text, so a backdrop click closing it loses nothing.
- Evidence: p.input, p.traits
- Cost: effort S; a11y: Escape and the close button still work; risk: none; ignored where unsupported
- Grade: V · tier feel · support: dialog-closedby Baseline newly available 2026-12-14 (Chrome 2025-03-04, Firefox 2025-07-22, Safari 2026-12-14), checked 2026-12-20 on websta
- Verify: Open Account > Keyboard shortcuts, click outside the dialog: it closes and focus returns to the Account button.

### 9. Dialog and popover enter and exit in CSS · adopt
- What: `motion.top-layer-enter-exit`, form `fade-only` [micro]
- Where: [public/app.js:11](public/app.js#L11) (u5 #keys)
- Because: tally's Keyboard shortcuts dialog opened from the Account menu can fade in and out with @starting-style on its existing motion tokens; opened with ? it stays instant per the frequency gate.
- Evidence: p.frequency, s0.motion_tokens
- Cost: effort S; a11y: none under reduced motion (existing reduced_motion rule); risk: Firefox exit falls back to instant
- Grade: V · tier feel · support: @starting-style newly available since 2024-08-06; overlay limited (Chromium 117 only), checked 2026-12-20 on webstatus.dev; fallback: entry 
- Verify: Open the dialog from the menu: it fades over --dur-1; press ?: it appears at once; with reduced motion on, both are instant.

### 10. Focus the first error on submit · adopt
- What: `form.focus-first-error`, form `focus-field` [none]
- Where: [public/settings.html:26](public/settings.html#L26) (u2 #account)
- Because: tally's Settings form has four fields (name, email, phone, authenticator code) and Save changes sits below them; a failed save should move focus to the first invalid field so keyboard users are not left on the button.
- Evidence: s35.validates_on, p.input, p.audience
- Cost: effort S; a11y: the inline message stays linked by aria-describedby; risk: low
- Grade: V · tier flow
- Verify: Clear Email, type a 3-digit code, press Save changes with the keyboard: focus lands in Email and its message is read.

### 11. Back restores position and state · adopt
- What: `nav.back-restores`, form `bfcache-eligible` [none]
- Where: product
- Because: tally is separate HTML pages whose task list takes 1.5 s to load and whose filter lives in the URL, so going Projects then Back should restore Tasks from bfcache at the same filter and scroll instead of reloading behind a skeleton.
- Evidence: s9.state_in_url, p.traits, p.frequency
- Cost: effort S; a11y: none; risk: refresh task data on pageshow when persisted, since teammates may have changed it
- Grade: R · tier flow
- Verify: Chrome DevTools > Application > Back/forward cache > Test on index.html?filter=open: restored from bfcache, no blocking reasons.

### 12. Arrow-key cursor through lists · adopt
- What: `list.keyboard-navigation`, form `roving-cursor` [none]
- Where: [public/index.html:47](public/index.html#L47) (u1 #tasks)
- Because: tally already has single-key shortcuts (N, /, ?) with a help dialog and a Settings switch to turn them off, but the task list itself is reached only by Tab through every checkbox and Delete; arrow keys (and j/k when single-key shortcuts are on) moving a row cursor, with Space to tick done, fit people who tick tasks off all day.
- Evidence: s0.shortcuts, s0.shortcut_help, p.input, p.audience
- Cost: effort M; a11y: one tab stop into the list; focus ring on the current row; j/k respect the existing single-key shortcuts setting (2.1.4); risk: must not steal arrows while typing in New task or Search
- Grade: V · tier flow
- Verify: Tab into the task list once, press Down twice and Space: the third task toggles done; with Single-key shortcuts off, j/k do nothing; ? lists the new keys.

### 13. Show cached data, refresh in the background, say so · adopt
- What: `load.stale-while-revalidate`, form `quiet-refresh` [none]
- Where: [public/index.html:47](public/index.html#L47) (u1 #tasks)
- Because: tally's sidebar moves between separate HTML pages, so every return to Tasks pays the 1.5 s load behind a skeleton; rendering the last task list from sessionStorage at once and refreshing it in place, with a small Updating note by Open hours, suits people who hop between Tasks and Projects all day.
- Evidence: s25.load_ms, s25.skeleton, p.frequency, p.audience
- Cost: effort M; a11y: the Updating note is text in the existing #status region, not motion; risk: a teammate's change shows a second late; never cache across users or sessions
- Grade: V · tier flow
- Verify: Open Tasks, go to Projects, come back: the list shows at once with Updating, then any teammate change appears in place with no skeleton flash.

### 14. Accept any reasonable format · adopt
- What: `form.forgiving-formats`, form `normalise-on-blur` [none]
- Where: [public/settings.html:29](public/settings.html#L29) (u2 #phone)
- Because: tally's optional Phone field on Settings is typed by teammates in their own formats (spaces, dashes, +country); accept any of them and normalise on blur instead of rejecting.
- Evidence: s32.autocomplete_missing, p.audience
- Cost: effort S; a11y: show the normalised value; the error names the expected parts, not a pattern; risk: store the normalised value server-side too
- Grade: V · tier flow
- Verify: Type '+44 (0)20 7946-0958' in Phone and tab out: it is accepted and shown normalised; Save succeeds.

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
- `type.three-text-levels` on s40 (s0.color_scheme, s0.dark_theme)
- `type.proximity-grouping` on s40 (s40.count_in_container)
- `type.balance-pretty` on s12 (s12.balanced, s48.balanced)
- `type.stable-weight` on s9 (s9.selection_indicator)
- `overlay.find-in-page-collapsed` on s20 (s20.height_animated)
- `list.no-dead-zones` on s17 (s17.count_in_container)
- `feedback.press-scale` on s1, s2, s3, s4, s28, s57, s58, s59, s60, s69, s70, s71, s72, s96, s97, s98, s99, s123, s124, s125, s126 (s1.press_feedback, s2.press_feedback, s3.press_feedback, s4.press_feedback, s28.press_feedback, s57.press_feedback, s58.press_feedback, s59.press_feedback, s60.press_feedback, s69.press_feedback, s70.press_feedback, s71.press_feedback, s72.press_feedback, s96.press_feedback, s97.press_feedback, s98.press_feedback, s99.press_feedback, s123.press_feedback, s124.press_feedback, s125.press_feedback, s126.press_feedback)
- `feedback.instant-pending` on s26, s27, s44, s94, s95, s121, s122, s148, s149 (s26.pending_state, s26.optimistic, s27.pending_state, s27.optimistic, s44.pending_state, s44.optimistic, s94.pending_state, s94.optimistic, s95.pending_state, s95.optimistic, s121.pending_state, s121.optimistic, s122.pending_state, s122.optimistic, s148.pending_state, s148.optimistic, s149.pending_state, s149.optimistic)
- `feedback.copied-in-place` on s4, s72, s99, s126 (s4.copied_feedback, s72.copied_feedback, s99.copied_feedback, s126.copied_feedback)
- `list.remove-collapse-undo` on s17, s85, s112, s139 (s17.row_removal, s85.row_removal, s112.row_removal, s139.row_removal)
- `motion.height-auto` on s20, s88, s115, s142 (s20.height_animated, s88.height_animated, s115.height_animated, s142.height_animated)
- `overlay.origin-aware` on s21, s89, s116, s143 (s21.origin, s89.origin, s116.origin, s143.origin)
- `surface.scroll-edge-shade` on s11, s37, s47, s64, s79, s106, s133 (s11.edge_shade, s37.edge_shade, s47.edge_shade, s64.edge_shade, s79.edge_shade, s106.edge_shade, s133.edge_shade)
- `feedback.selection-glide` on s9 (s9.selection_indicator)
- `load.skeleton-layout-true` on s25 (s25.skeleton)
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
- `load.wait-ladder` on s25 (s25.skeleton, s25.load_ms)
- `load.optimistic` on s26 (s26.optimistic, s27.optimistic)
- `load.degraded-partial` on s0 (s43.error_retry, s23.error_retry)
- `form.validation-timing` on s35 (s35.validates_on)
- `kbd.single-key-off-switch` on s0 (s0.shortcuts, s0.shortcut_help)
- `undo.soft-delete` on s3 (s3.restore_path, s3.confirm)
- `ai.prompt-suggestions` on s68 (s66.count_in_container)

## Considered and rejected

**evidence-thin**
- `type.hierarchy-roles` on s12: tally's screenshots already show one bold display h1 per page over regular-weight body and list text; no screen stacks competing roles.
- `type.line-height-by-size` on s12: the three-line mobile h1 on tally's Tasks page is already set tight and reads as one block; settings paragraphs are open.
- `type.tracking-by-size` on s12: tally's h1s already look slightly tightened and there are no all-caps labels to open up.
- `type.text-box-trim` on s2: tally's buttons (Add task, Delete, Save changes) show centred labels in the screenshots; nothing sits visibly low.
- `layout.safe-areas` on s0: tally has no fixed bottom bar or full-bleed edge content in the mobile screenshots; insets would be 0 without viewport-fit=cover.
- `surface.alpha-borders` on s52: tally has one warm page colour and a white table and list surface; the --line border already reads cleanly in the screenshots, with no tinted sections for alpha to adapt to.
- `surface.hue-consistent-neutrals` on s0: tally already has --shadow-hsl and --rim tokens and the screenshots show no grey cast on the warm page; nothing measured says the neutrals are untinted.
- `gesture.keyboard-avoidance` on s6: on tally's mobile Tasks screen the New task field and Add task sit in the top half with no fixed bottom bar, so the browser's own scroll-into-view keeps them above the keyboard.
- `ai.smooth-stream` on s68: no answer was captured on tally's Assistant (the answer box is empty in the screenshot), so nothing shows bursty streaming.
- `list.partial-update` on s17: tally's All/Open/Done filter works over a handful of tasks; nothing measured shows a slow filter worth a pending style.
- `motion.stage-focus-dim` on s90: tally already defines a --scrim token and no screenshot of the open dialog shows the backdrop missing.
- `surface.scrollability-hints` on s19: tally's Activity panel shows two short entries in the screenshots; nothing shows it overflowing.
- `table.mobile-labels` on s53: the mobile Projects screenshot shows tally's four columns readable at 390 px with the header kept.
- `load.optimistic` on s44: tally's Settings save carries email and authenticator code that the server validates; a false Saved there would mislead.
- `form.autosave-vs-explicit` on s35: tally's Settings already uses one explicit Save changes for text fields and a checkbox, the section-explicit model, with no switches mixed in.
- `form.paste-friendly` on s33: tally's fields measured no autocomplete gaps and the authenticator code field is OTP-ready; nothing shows paste being blocked.
- `kbd.layout-aware` on s0: tally's shortcuts N, / and ? were not tested on another layout, and nothing measured shows positional key codes.

**conflict**
- `overlay.anchor-positioning` on s21: tally's Account menu is already origin-aware; a CSS flip would not move its transform-origin.
- `gesture.hold-to-confirm` on s3: tally's Delete has a restore path (the trash list), so undo covers it and a hold would slow a routine delete.
- `gesture.slide-to-confirm` on s3: tally's deletes are recoverable from trash and the app is pointer and keyboard first.
- `surface.press-elevation` on s2: tally's buttons already use press-scale feedback (measured on every button); a sink on top would double the press signal.
- `start.sample-data` on s0: tally is a shared team workspace where sample tasks would show in teammates' lists and hour totals; its task list already has a teaching empty state.
- `load.wait-ladder` on s42: Settings and Projects in tally take the skeleton rung through the load.skeleton-layout-true adopts already recorded.
- `nav.remember-last-choice` on s0: tally keeps the All/Open/Done filter in the URL so it can be shared by Copy link to this view; a remembered default would make the same link differ per person.

**no-surface**
- `overlay.find-in-page-collapsed` on s9: tally's All/Open/Done tabs filter one list; there are no hidden text panels behind them.
- `feedback.selection-glide` on s10: each item in tally's sidebar loads a separate HTML page, so there is no shared indicator in one document to slide.
- `ai.stick-to-bottom` on s68: tally's Assistant shows one answer box under the question, not a scrolling conversation.
- `ai.reasoning-disclosure` on s68: tally's Assistant answers questions about hours and tasks with no reasoning trace to disclose.
- `overlay.speed-dial` on s2: tally creates only one kind of thing, a task, and Add task already does it in one step.
- `load.blur-up` on s15: tally's team image is an SVG illustration with reserved space; a blurred preview of an illustration is noise.
- `search.scope` on s5: tally searches one entity, and the placeholder already says Search tasks.
- `table.saved-views` on s53: tally's Projects table has no filters or sort to save.
- `table.inline-edit` on s53: tally's Projects hours and cost are totals derived from tasks, not values to type.
- `form.validation-timing` on s8: tally's New task form is a single title field with nothing to validate per field.
- `form.smart-defaults` on s8: tally's New task takes only a title; there is no project, assignee or hours field to default.
- `nav.recents-pins` on s0: tally has four fixed pages and no per-item pages to recall.
- `undo.tiered-guard` on s3: tally's only destructive action is deleting a task, which is restorable from trash; there is no second tier to class.

**cost-exceeds-gain**
- `surface.image-edge-outline` on s15: tally's team illustration is a flat green-tinted panel that already contrasts with the page; an outline would box an illustration.
- `feedback.anti-flicker-guard` on s25: tally's task list load measured 1500 ms and already shows a matched skeleton; for loads over a second the skeleton should show at once, so a show-delay only adds dead time.
- `overlay.search-expand` on s5: tally's Search tasks is already a full field in the header reached by /; collapsing it to a button adds a step.
- `start.contextual-tips` on s0: tally has four plain pages with labelled controls and a shortcut list; tips would interrupt a daily work screen.
- `search.autocomplete` on s5: tally's Search tasks filters a week's handful of tasks in place, faster than a suggestion list.
- `search.recents` on s5: tally's search is a filter over the visible task list; queries rarely repeat.
- `search.typo-tolerance` on s5: tally's search runs over a short weekly task list the person wrote themselves.
- `search.settings` on s0: tally's Settings page has five fields and one download, short enough to scan.
- `table.columns-persisted` on s53: tally's Projects table has four fixed columns that all fit at 390 px.
- `table.density-toggle` on s53: tally has one 30-row table already at a compact row height.
- `table.virtualise-findable` on s53: tally's Projects table has 30 rows, under the threshold.
- `table.paging-model` on s53: tally's 30 projects fit on one page once the inner scroller is removed.
- `kbd.command-palette` on s0: tally has four pages in an always-visible sidebar and three shortcuts; a palette would list little that is not one click away.
- `ai.disclosure` on s68: tally's assistant answers appear only on the page titled Assistant and are never written into tasks or exports, so the page itself discloses them.

**frequency**
- `feedback.confirm-on-control` on s2: Add task is a frequent core verb in tally and the new row appearing in the list is already the confirmation.
- `nav.cross-document-transitions` on s0: tally's sidebar is used many times a day and its pages load in about 1.5 s; a transition would wait on the slow page.

**register**
- `feedback.number-roll` on s13: Open hours in tally changes on every tick of a frequent core verb in a utilitarian tool; an instant swap reads fastest.
- `list.empty-transition` on s17: tally is utilitarian; its list already has a teaching empty state and animated row removal, so the empty message can swap in without an entrance.

**better-removed**
- `surface.scrollability-hints` on s54: on tally's Projects page the table scrolls inside a box cut at ten rows while the page below Totals is empty at 1440x900; letting the table run at page height removes the inner scroller, and with it the need for edge hints.

**native-does-it**
- `overlay.back-closes` on s90: tally's Keyboard shortcuts is a native modal dialog, which Android back already closes through its close watcher.

**withdrawn**
- `load.interaction-budget` on s0: names tally's Add task

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.dark-rim-light`, `surface.banding-avoidance`, `layout.container-queries`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.interruptible`, `motion.softer-exits`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `ai.tool-call-card`, `ai.plan-approve`, `ai.progress-trace`, `ai.regenerate-branch`, `ai.edit-resend`, `ai.memory-controls`, `start.permission-priming`, `form.save-status`, `table.differences-only`, `load.long-job-survives`, `nav.peek-split-view`, `overlay.side-panel-over-modal`, `overlay.selection-toolbar`, `status.conflict`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

**deferred**
- `layout.logical-properties` after an RTL locale scheduled for tally: tally has locale code but no RTL language is visible; a retrofit of the sidebar and list rows pays off only once one is planned.
- `search.zero-results` after seeing what tally's Tasks list shows when a search matches nothing under the Open or Done filter: tally combines search with the All/Open/Done filter, so a no-match search under Done should name the filter and offer All; the scan did not capture that state, so it is unverified.
- `status.offline-queue` after a service worker that caches tally's pages and task list for the installed PWA: tally offers Install app in the Account menu, so an offline task tick should queue, but queuing writes needs an offline shell first.

## Ruled out by profile

- `fl.magnetic-button`: needs register!=utilitarian
- `fl.particle-burst`: needs register!=utilitarian
- `fl.avatar-fan`: needs register!=utilitarian

## Scouted this run

Skipped: --offline.

## Fix first

Nothing seen in passing. burnish does not review defects; loupe does.

## Worth checking

- `type.hierarchy-roles`: tally's screenshots already show one bold display h1 per page over regular-weight body and list text; no screen stacks competing roles.
- `type.line-height-by-size`: the three-line mobile h1 on tally's Tasks page is already set tight and reads as one block; settings paragraphs are open.
- `type.tracking-by-size`: tally's h1s already look slightly tightened and there are no all-caps labels to open up.
- `type.text-box-trim`: tally's buttons (Add task, Delete, Save changes) show centred labels in the screenshots; nothing sits visibly low.
- `layout.safe-areas`: tally has no fixed bottom bar or full-bleed edge content in the mobile screenshots; insets would be 0 without viewport-fit=cover.
- `surface.alpha-borders`: tally has one warm page colour and a white table and list surface; the --line border already reads cleanly in the screenshots, with no tinted sections for alpha to adapt to.
- `surface.hue-consistent-neutrals`: tally already has --shadow-hsl and --rim tokens and the screenshots show no grey cast on the warm page; nothing measured says the neutrals are untinted.
- `gesture.keyboard-avoidance`: on tally's mobile Tasks screen the New task field and Add task sit in the top half with no fixed bottom bar, so the browser's own scroll-into-view keeps them above the keyboard.
- `ai.smooth-stream`: no answer was captured on tally's Assistant (the answer box is empty in the screenshot), so nothing shows bursty streaming.
- `list.partial-update`: tally's All/Open/Done filter works over a handful of tasks; nothing measured shows a slow filter worth a pending style.
- `motion.stage-focus-dim`: tally already defines a --scrim token and no screenshot of the open dialog shows the backdrop missing.
- `surface.scrollability-hints`: tally's Activity panel shows two short entries in the screenshots; nothing shows it overflowing.
- `table.mobile-labels`: the mobile Projects screenshot shows tally's four columns readable at 390 px with the header kept.
- `load.optimistic`: tally's Settings save carries email and authenticator code that the server validates; a false Saved there would mislead.
- `form.autosave-vs-explicit`: tally's Settings already uses one explicit Save changes for text fields and a checkbox, the section-explicit model, with no switches mixed in.
- `form.paste-friendly`: tally's fields measured no autocomplete gaps and the authenticator code field is OTP-ready; nothing shows paste being blocked.
- `kbd.layout-aware`: tally's shortcuts N, / and ? were not tested on another layout, and nothing measured shows positional key codes.

## Coverage

- Screens: u1 http://127.0.0.1:5407/index.html (driven), u2 http://127.0.0.1:5407/settings.html (driven), u3 http://127.0.0.1:5407/projects.html (driven), u4 http://127.0.0.1:5407/assistant.html (driven), u5 http://127.0.0.1:5407/index.html?filter=all (driven), u6 http://127.0.0.1:5407/index.html?filter=open (driven), u7 http://127.0.0.1:5407/index.html?filter=done (driven)
- Packets answered: 9; skipped: signature: no candidates
- Changed by the reviewer: s8 frequency occasional → frequent (adding a task is one of the two things tally exists for; done several times a day); s8 trigger pointer → both (the N shortcut focuses the new-task field (shown in the label and the shortcut dialog)); s7 frequency occasional → frequent (ticking tasks done is the other core verb on the Tasks list); s17 frequency occasional → frequent (the task list is the home screen and is seen on every visit); s5 trigger pointer → both (the / shortcut focuses Search tasks); s22 trigger pointer → keyboard (the shortcuts dialog opens with ?); s13 frequency occasional → frequent (Open hours updates each time a task is ticked or added)
- Assumptions: No .burnish.md and nobody to ask: purpose and audience inferred from page titles, headings and seeded data (owners Ana/Ben/Chi/Dev). Utilitarian register kept: a work tool with dense lists and tables and a single restrained green accent. Subscription and multi-locale traits kept as the engine detected them in code; not seen on screen. Run was --offline, so no peer products were opened.
- Scouting: skipped (--offline). Refute pass: not run.
- Requests held and aborted while probing: 13

## Offer

- Build first: i18n.locale-format (s51). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
