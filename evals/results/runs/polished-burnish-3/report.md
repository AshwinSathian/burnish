# burnish report: Tasks · tally

Reviewed 2026-12-20 · 7 screen(s) · 149 surfaces · burnish 1

## Where it stands

tally is already a carefully built task tool: optimistic ticks and adds with rollback, undo plus a 30-day trash, a cached list with 'Updating…', URL-held filters, switchable single-key shortcuts, anchored popover menus and tokenised, gated motion are all in place, so most catalogue patterns came back present or rejected. The upgrades worth building are mostly about gaps around the core verbs: make the task title the checkbox's label so the whole row ticks (p3); stop the settings form saving or failing silently before its data loads (p6, p11); stop the projects page showing 'Hours: 0 · Cost: 0' while loading or after a failure (p5, p9); and, the largest product question, give tally a way to enter hours at all (p10, which the owner must confirm). Smaller: add-from-search on no match (p7), j/k/x in the task list (p8), instant pill for keyboard (p4), assistant follow-ups and an empty question field (p12), and two spacing and wrapping fixes on settings (p1, p2). Remove the authenticator-code field that is never sent, the team image under the task list, and the dot burst on the last tick, which exceeds the utilitarian flourish budget. Not measured by this run: the first-column white fill in the projects table against the off-white page (visible in the screenshots) and the header's lone 'Totals' link, both worth a look.

Already there: 22 foundation, 16 feel, 28 flow, 0 signature.

First three moves: **list.no-dead-zones** (s17); **type.proximity-grouping** (s40); **type.balance-pretty** (s40).

## House rules

- **motion.** Motion in tally comes only from the --dur-0/1/2 and --ease tokens, stays at or under 200 ms, and is skipped whenever still() is true (last input a key, or reduced motion); frequent and keyboard-reached surfaces get none, and page-to-page navigation gets no transition. *(from p4, r44, r51, r41)*
- **feedback and messages.** Every request failure in tally is said in the region that failed, states whether anything was lost, and offers Try again; no catch block ends silently, and totals never show a number computed from data that did not load. *(from p11, p9, p5)*
- **forms.** A tally form field exists only if its value is sent; settings fields stay locked until their saved values load, and spacing between label-field pairs is one even step whether or not a field can show an error. *(from p6, p1, r34)*
- **lists and data.** On a task row the title is the checkbox's label, Delete and any other control sit outside that label, and deletes stay one tap with Undo and the 30-day Recently deleted list rather than a confirm. *(from p3, p10, r53, r54)*
- **navigation and state.** Filter and search state in tally lives in the URL first and localStorage second; a link's ?filter= always wins, and Back restores it without a reload. *(from r30, p7)*
- **loading.** Whole-screen loads in tally show static, geometry-matched placeholders (no shimmer) and numbers show a dash until real; revisits paint the cached list with 'Updating…' rather than a skeleton. *(from p5, p6, r38)*
- **keyboard.** Every single-key shortcut in tally goes through charKeysOn(), is ignored while typing, is listed in the ? dialog and the Settings hint, and moves focus instantly with no animation. *(from p8, p4)*
- **emphasis.** tally is utilitarian with a flourish budget of 0: no decorative images on working screens and no celebratory effects; the team image under the task list and the 12-dot burst on ticking the last open task both go. *(from r34, r50, r27, r52)*

## Roadmap

### 1. No dead zones between rows and menu items · adopt
- What: `list.no-dead-zones`, form `label-hit` [none]
- Where: [public/index.html:47](public/index.html#L47) (u1 #tasks)
- Because: Ticking a task is tally's core verb, but only the native checkbox (about 13px in the screenshots) toggles it; the task title beside it is a plain span, so a click on 'Draft the Q3 plan' does nothing. Making the title the checkbox's label gives the whole left of the row as the target.
- Evidence: s17.count_in_container, p.input, p.core_verbs
- Cost: effort S; a11y: 2.5.8 improves; the label also becomes the checkbox's accessible name, so drop the duplicate aria-label; risk: the Delete button must stay outside the label so a missed Delete tap never toggles the task
- Grade: C · tier foundation · refute: stands
- Verify: Click a task title on the All tab: the checkbox toggles, the PATCH fires, and clicking Delete or the hours never toggles it; a screen reader reads 'Draft the Q3 plan, checkbox'.

### 2. Group by space · adapt
- What: `type.proximity-grouping`, form `ratio-spacing` [none], adapted: Apply on tally's settings page as a whole: give every .field the same reserved error line (or reserve none and let the error push), so the label-to-field pairs sit at one even gap, and keep the larger 2.5rem gap before 'Your data'.
- Where: u2 section > p
- Because: On tally's settings screenshot the gap after Full name and Email is about twice the gap after Phone, because only required fields carry a min-height .err line; the four fields read as two groups that do not exist.
- Evidence: s40.count_in_container, p.purpose
- Cost: effort S; a11y: none; the grouping already exists in markup via fieldset and section; risk: an error message appearing on an optional field later must not shift the layout
- Grade: C · tier foundation · refute: stands
- Verify: Screenshot settings at 1440 and 390 px: the vertical distance from each input's bottom to the next label is equal for all four fields, and the gap before 'Your data' is visibly larger.

### 3. Balanced headings, pretty paragraphs · adopt
- What: `type.balance-pretty`, form `prose-pretty` [none]
- Where: u2 section > p
- Because: The 'Your data' description on tally's settings page wraps to three lines ending on a short 'JSON file.' line in the desktop screenshot, and the same happens to the keyboard hint and the empty-state paragraphs; pretty fixes the rag with no script.
- Evidence: s40.balanced, p.purpose
- Cost: effort S; a11y: none (static layout); risk: no Firefox support; falls back to normal wrapping
- Grade: V · tier foundation · support: text-wrap: pretty limited (Chrome 117, Safari 26, no Firefox); balance widely available; checked 2026-12-20 on webstatus.dev; fallback: norm · refute: stands
- Verify: In Chrome or Safari the 'Your data' paragraph's last line holds more than two words at 1440 px; Firefox renders as before.

### 4. Skeletons that match the content, handed off in place · adapt
- What: `load.skeleton-layout-true`, form `static-matched` [none], adapted: On tally's settings form, mark the form aria-busy and keep Save changes disabled until /api/settings returns, rather than drawing skeleton bars inside inputs.
- Where: [public/settings.js:23](public/settings.js#L23) (u2 body), [public/projects.html:41](public/projects.html#L41) (u3 body)
- Because: tally's settings fields sit empty for the 1.5 s load and then fill in; if someone presses Save changes in that window the PUT sends an empty phone and overwrites the stored one, and the load error is swallowed by catch(() => {}).
- Evidence: s42.skeleton, s42.load_ms
- Cost: effort S; a11y: 4.1.3: announce once when the form is ready; a disabled Save needs the reason nearby; risk: if /api/settings fails the form must unlock with a message, or settings becomes unusable
- Grade: V · tier feel · refute: stands
- Verify: Throttle /api/settings to 3 s and press Save immediately: nothing is sent; after the load the fields fill and Save works; with /api/settings failing, an inline message appears and Save unlocks.

### 5. Selection indicator glides · adapt
- What: `feedback.selection-glide`, form `glide` [micro], adapted: Keep the existing pill glide for pointer clicks and add the jump form for keyboard: in placePill, set the pill's transition to none when tasks.js's still() is true (last input was a key, or reduced motion), then restore it next frame.
- Where: [public/index.html:34](public/index.html#L34) (u1 main > div:nth-of-type(1))
- Because: tally's All/Open/Done pill already glides with --dur-2, but placePill ignores the still() check the rest of tasks.js uses, so a keyboard user pressing Enter on a tab still waits on a 200 ms slide.
- Evidence: s9.selection_indicator, s9.count_in_container, p.frequency
- Cost: effort S; a11y: 2.3.3 already met by the global reduced-motion rule; this aligns keyboard with research/02 11.4; risk: none beyond one style toggle
- Grade: S · tier feel · refute: stands
- Verify: Tab to Open and press Enter: the pill is under Open in the next frame with no slide; click Done with the mouse: it still glides.

### 6. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: u2 body
- Because: When /api/settings fails, tally's settings page shows nothing (settings.js ends in catch(() => {})), so the person sees empty fields and may think their profile is gone; the task and projects pages already say what failed, that nothing was lost, and offer Try again.
- Evidence: s43.error_generic, s43.error_retry, p.purpose
- Cost: effort S; a11y: 4.1.3: role=alert region as on the task page; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Make /api/settings return 500: a message 'Couldn't load your settings. Nothing was changed.' with Try again appears above the form, and Try again refills the fields once the API recovers.

### 7. Degrade by region, not by page · adapt
- What: `load.degraded-partial`, form `region-error` [none], adapted: tally's task page already does this; extend it to the two pages that do not: settings shows 'Couldn't load your settings' with Try again above the form instead of swallowing the error, and the projects page blanks its Totals line when the table fails rather than leaving 'Hours: 0 · Cost: 0'.
- Where: product
- Because: When /api/projects fails, tally replaces the table with an error but the Totals line below still reads 0 hours and 0 cost, a total that silently omits everything; and settings swallows a failed /api/settings with catch(() => {}), leaving empty fields that look like no saved profile.
- Evidence: p.purpose, s56.error_retry, s43.error_generic
- Cost: effort S; a11y: 4.1.3: region errors use role=alert as the task page does; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Make /api/projects return 500: the table region shows the error with Try again and Totals shows a dash, not 0. Make /api/settings return 500: an inline error with Try again appears above the form.

### 8. Zero-result recovery · adapt
- What: `search.zero-results`, form `create-it` [none], adapted: tally's no-match state already offers Clear search and Search all tasks; add a third action, 'Add “<query>” as a task', that runs the existing add() with the query as the title and clears the search.
- Where: [public/app.js:12](public/app.js#L12) (u1 #search)
- Because: In tally a search for a task that is not there usually means it still needs adding, and adding a task is one of tally's two core verbs; today the person has to clear the search, press N and retype the title.
- Evidence: s17.empty_state, p.core_verbs, p.purpose
- Cost: effort S; a11y: 4.1.3: the existing 'Task added.' status covers the result; the button names the title; risk: a long or accidental query becomes a task title; the row's Delete and Undo cover it
- Grade: R · tier flow · refute: stands
- Verify: Type 'Book the venue' in search with no match: the empty state shows 'Add “Book the venue” as a task'; pressing it adds the row, clears search, shows the full list and announces 'Task added.'

### 9. Arrow-key cursor through lists · adopt
- What: `list.keyboard-navigation`, form `letter-keys` [none]
- Where: [public/index.html:47](public/index.html#L47) (u1 #tasks)
- Because: tally already serves keyboard users with N, / and ? shortcuts, a help dialog and a setting to turn single keys off, but its main list has none: reaching the fourth task means tabbing through every checkbox and Delete button above it. j/k to move between rows and x to tick the focused task extend the same scheme to tally's core verb.
- Evidence: s0.shortcuts, s0.shortcut_help, s17.count_in_container, p.input, p.frequency
- Cost: effort M; a11y: 2.1.4: the new keys go through charKeysOn() so the existing Settings switch turns them off; 2.4.7 the focused row needs a visible focus style; risk: x on a focused checkbox must not also fire the browser's space toggle; keys must be ignored while typing in search or the new-task field, as SHORTCUTS already does
- Grade: V · tier flow · refute: unsure
- Verify: With shortcuts on, press j three times from the page: focus lands on the third task's checkbox with a visible ring; x ticks it and the PATCH fires; turn single-key shortcuts off in Settings and j, k, x do nothing; the ? dialog lists j/k/x.

### 10. Prompt suggestions and follow-ups · adapt
- What: `ai.prompt-suggestions`, form `follow-ups` [none], adapted: Keep tally's three starters, but after an answer completes show the two not yet asked as follow-ups under the answer instead of hiding the list for good; and leave the question field empty with 'Where did my hours go?' as a fourth starter rather than a prefilled value.
- Where: [public/assistant.html:25](public/assistant.html#L25) (u4 #ask)
- Because: tally's assistant hides its starter questions after the first ask and never brings them back, and the question field opens prefilled with 'Where did my hours go?' as its value, so typing your own question means deleting that text first.
- Evidence: p.audience, p.frequency, s68.stream_stop
- Cost: effort S; a11y: 4.1.3: the follow-ups appear after 'Answer complete.' is announced, not during the stream; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Open the assistant: the field is empty with four starters; ask one, and when 'Answer complete.' is announced the other starters show under the answer; Stop mid-answer also shows them.

## Off catalogue

### 1. Each task row's hours value is a button that turns into a small number input in  · adopt
- What: Each task row's hours value is a button that turns into a small number input in place; Enter or blur saves through the existing PATCH, Escape cancels., adapted: table.inline-edit's cell-edit form applied to tally's task rows rather than the projects table.
- Where: u1 li:nth-of-type(1) > span:nth-of-type(2)
- Because: tally exists to total hours per task and per project, yet its UI has no way to enter them: new tasks are created with 0 hours and the row shows hours as plain text, so the open-hours total and the projects table can only change through the API.
- Evidence: s14.tabular, p.purpose, p.core_verbs
- Cost: effort M; a11y: 4.1.2: the button reads 'Hours for Draft the Q3 plan, 3.50'; the input keeps that label; 4.1.3 announce the new open-hours total once; risk: PATCH /api/tasks/:id assigns any body field, so the client must send only a parsed, non-negative number
- Grade: J · tier flow · refute: stands
- Verify: Click '3.50 h' on 'Draft the Q3 plan', type 4, press Enter: the row shows 4.00 h, Open hours rises by 0.50 with the digit roll, and a reload keeps 4.00; Escape restores 3.50 with no request.

- Avoid when: Rows being deleted or pending; a stepper that changes the value on every click and fires a PATCH each time; making hours a required field on add.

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
- `type.line-height-by-size` on s12 (p.platforms, s12.balanced)
- `type.three-text-levels` on s40 (s0.dark_theme, p.register)
- `type.balance-pretty` on s12 (s12.balanced, s38.balanced)
- `type.stable-weight` on s9 (s9.selection_indicator, s9.count_in_container)
- `surface.alpha-borders` on s16 (s0.dark_theme, p.register)
- `surface.hue-consistent-neutrals` on s0 (s0.dark_theme, p.register)
- `surface.banding-avoidance` on s52 (s0.dark_theme, p.register)
- `overlay.anchor-positioning` on s21 (s21.origin, p.platforms)
- `overlay.invoker-commands` on s22 (p.platforms, p.purpose)
- `overlay.find-in-page-collapsed` on s20 (s20.height_animated, p.purpose)
- `i18n.locale-format` on s13 (s13.tabular, s13.live, p.traits)
- `load.interaction-budget` on s0 (p.frequency, p.audience)
- `nav.prerender-on-intent` on s0 (p.platforms, p.purpose)
- `feedback.press-scale` on s1, s2, s3, s4, s28, s57, s58, s59, s60, s69, s70, s71, s72, s96, s97, s98, s99, s123, s124, s125, s126 (s1.press_feedback, s2.press_feedback, s3.press_feedback, s4.press_feedback, s28.press_feedback, s57.press_feedback, s58.press_feedback, s59.press_feedback, s60.press_feedback, s69.press_feedback, s70.press_feedback, s71.press_feedback, s72.press_feedback, s96.press_feedback, s97.press_feedback, s98.press_feedback, s99.press_feedback, s123.press_feedback, s124.press_feedback, s125.press_feedback, s126.press_feedback)
- `feedback.instant-pending` on s26, s27, s44, s94, s95, s121, s122, s148, s149 (s26.pending_state, s26.optimistic, s27.pending_state, s27.optimistic, s44.pending_state, s44.optimistic, s94.pending_state, s94.optimistic, s95.pending_state, s95.optimistic, s121.pending_state, s121.optimistic, s122.pending_state, s122.optimistic, s148.pending_state, s148.optimistic, s149.pending_state, s149.optimistic)
- `feedback.copied-in-place` on s4, s72, s99, s126 (s4.copied_feedback, s72.copied_feedback, s99.copied_feedback, s126.copied_feedback)
- `list.remove-collapse-undo` on s17, s85, s112, s139 (s17.row_removal, s85.row_removal, s112.row_removal, s139.row_removal)
- `motion.height-auto` on s20, s88, s115, s142 (s20.height_animated, s88.height_animated, s115.height_animated, s142.height_animated)
- `overlay.origin-aware` on s21, s89, s116, s143 (s21.origin, s89.origin, s116.origin, s143.origin)
- `surface.scroll-edge-shade` on s11, s37, s47, s64, s79, s106, s133 (s11.edge_shade, s37.edge_shade, s47.edge_shade, s64.edge_shade, s79.edge_shade, s106.edge_shade, s133.edge_shade)
- `feedback.confirm-on-control` on s28 (s28.transition, p.frequency)
- `feedback.number-roll` on s13 (s13.live, s13.tabular)
- `motion.interruptible` on s20 (s20.height_animated, p.frequency)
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
- `start.contextual-tips` on s0 (s17.empty_state, p.frequency)
- `search.scope` on s5 (s17.state_in_url, p.audience)
- `table.mobile-labels` on s53 (s53.frozen_header, p.platforms)
- `load.wait-ladder` on s25 (s25.load_ms, s25.skeleton)
- `load.optimistic` on s26 (s26.optimistic, s27.optimistic)
- `load.stale-while-revalidate` on s25 (s25.skeleton, s25.load_ms)
- `form.validation-timing` on s35 (s35.validates_on, p.input)
- `form.focus-first-error` on s35 (s35.validates_on, p.input)
- `form.autosave-vs-explicit` on s35 (p.platforms, s44.pending_state)
- `form.paste-friendly` on s6 (s6.autocomplete_missing, p.audience)
- `undo.tiered-guard` on s3 (s3.confirm, s3.restore_path)
- `undo.soft-delete` on s3 (s3.restore_path, p.traits)
- `kbd.single-key-off-switch` on s0 (s0.shortcuts, p.input)
- `kbd.layout-aware` on s0 (s0.shortcuts, p.platforms)
- `nav.back-restores` on s0 (s9.state_in_url, p.traits)
- `nav.remember-last-choice` on s0 (s9.state_in_url, p.frequency)
- `overlay.back-closes` on s22 (p.platforms, p.input)

## Considered and rejected

**register**
- `type.hierarchy-roles` on s12: tally is a dense utilitarian task tool and its roles already separate: a bold h1, 1.1rem section h2s, 15px body and muted helper text in the screenshots. A bigger display scale would cost list rows; the long three-line mobile h1 is a copy length problem, not a scale one.
- `nav.large-title-collapse` on s11: tally is a dense utilitarian tool whose mobile header already holds search and Account; its h1s run to 50 characters and wrap to three lines at 390 px, the long-title case the HIG rules out.

**native-does-it**
- `type.tracking-by-size` on s12: tally sets every heading in system-ui, which on Apple devices is SF with its own optical sizes and tracking table; a blanket negative tracking on the h1 would double-count.
- `layout.safe-areas` on s0: tally's pages do not set viewport-fit=cover and have no fixed bottom bar, so the browser already keeps its sticky top header clear of the notch; env() insets would be 0.
- `gesture.keyboard-avoidance` on s6: tally has no bottom-anchored bar: on the 390px screenshot the new-task field and Add task button sit in the top half of the page and the settings and assistant fields higher still, so the browser's own scroll-into-view keeps them above the keyboard.

**evidence-thin**
- `type.text-box-trim` on s2: tally's buttons use system-ui, whose labels sit optically centred in every screenshot (Add task, Delete, Save changes); there is no low-sitting label to correct.
- `feedback.number-roll` on s14: A task row's hours in tally never change in the UI; there is no edit for them, so nothing would roll.
- `ai.smooth-stream` on s68: tally's /api/ask stream already sends one word per event and answers are a sentence or two about the week's hours; re-chunking would change nothing a reader sees.
- `table.inline-edit` on s53: tally's projects rows are rollups of hours and cost from tasks, not values anyone types; editing them in place would fight the task data they come from.

**cost-exceeds-gain**
- `type.stable-weight` on s10: tally's side nav bolds the current page, but it is a multi-page app: the weight changes only across a page load, so on the horizontal mobile nav siblings never move under the pointer.
- `layout.container-queries` on s0: tally's components (task rows, trash rows, the projects table) each live in one region of one page and never move into a narrower column; the 640px viewport query already covers them.
- `layout.logical-properties` on s0: tally's copy is hard-coded English with lang=en and only number and date formatting is localised; no right-to-left locale is planned, so converting app.css's physical left/right rules is work for no current reader.
- `feedback.anti-flicker-guard` on s25: tally's task list paints the cached list from localStorage at once and only shows its matched skeleton on a first visit, and the measured load is 1.5 s, past the band where a show-delay helps; a delay would only add dead time.
- `motion.softer-exits` on s20: tally's Activity panel is opened and closed in place and recalled often; its 200 ms close is already short, and a separate exit curve would make the return trip feel different for no gain.
- `overlay.search-expand` on s5: tally's header has room for the full search field at 390 px (screenshot) and it is reached with /; collapsing it into a button adds a step to finding a task.
- `start.sample-data` on s0: tally is a shared team workspace whose task list feeds the open-hours total and the projects cost table; sample tasks would show up in teammates' lists and in hours that read as real, and the teaching empty state already says what to do.
- `search.autocomplete` on s5: tally's search filters a week's task list of a few dozen rows in place as you type; suggestions would sit on top of results that are already showing.
- `search.recents` on s5: tally's search is a filter over the visible task list and the query already lives in the URL (?q=), so the list and the address are the memory.
- `search.typo-tolerance` on s5: tally searches a few dozen short task titles that are on screen while typing; fuzzy matching would add near-miss rows to a list people read by eye.
- `search.settings` on s0: tally's settings are five fields and a download link on one screen, short enough to scan; the one setting linked from elsewhere already has an anchor (#keys-pref).
- `table.columns-persisted` on s53: tally's projects table has four columns that fit at 390 px in the screenshot; a columns menu would hide nothing worth hiding.
- `table.density-toggle` on s53: tally has one table of 30 rows; a density switch is a setting for a problem its users do not have.
- `table.virtualise-findable` on s53: tally's projects table holds 30 rows, under the 50-row floor where skipping render work pays.
- `table.paging-model` on s53: tally shows all 30 projects in one 420 px scroller with a sticky header; paging would split a list people compare at a glance.
- `load.stale-while-revalidate` on s55: tally's projects page is opened occasionally and shows cost figures, where a stale total without a timestamp could mislead; the matched skeleton already covers the wait.
- `ai.regenerate-branch` on s68: tally's assistant answers factual questions about the week's hours, a convergent task with one right answer, where regenerating is a blunt tool.
- `ai.disclosure` on s68: Everything on tally's assistant page is the assistant's output, under an 'Assistant' nav item and 'Ask about your week' heading, and answers are not saved or exported anywhere they could be mistaken for a person's.
- `kbd.command-palette` on s0: tally has four pages and a handful of actions (add, tick, delete, search, filter), well under the 15 where a palette pays; N and / already reach the two that matter.
- `nav.recents-pins` on s0: tally has four destinations, all in the side nav, and one week's task list; there is nothing to pin.

**better-removed**
- `surface.image-edge-outline` on s15: The 'team at the spring offsite' image sits at the bottom of tally's task list, below Activity, and carries nothing a person ticking off tasks needs; remove it from the tasks page rather than outline it.
- `load.blur-up` on s15: The only image in tally is the team illustration at the foot of the task list, an SVG of three circles that does not belong on the task page at all.
- `form.paste-friendly` on s33: tally's 'Code from your authenticator app' field is dropped before the PUT (settings.js destructures code out of the form data), so it does nothing on a profile form; remove the field rather than clean up what is pasted into it.
- `form.forgiving-formats` on s33: The authenticator code field on tally's settings page is never sent to the server; its maxlength=6 cutting a pasted '123 456' is moot once the field is removed. The phone field is already free text.

**no-surface**
- `overlay.find-in-page-collapsed` on s9: tally's All/Open/Done tabs are filter links over one list, not panels holding hidden text.
- `feedback.confirm-on-control` on s57: On tally's assistant the streamed answer is the result of Ask, and the button is swapped for Stop while it runs.
- `ai.stick-to-bottom` on s68: tally's assistant shows one short answer in a box under the question, not a scrolling conversation, so there is no bottom to follow.
- `ai.reasoning-disclosure` on s68: tally's assistant streams only answer text; it receives no reasoning to disclose.
- `overlay.speed-dial` on s2: tally creates one kind of thing, a task, from an inline field with an N shortcut; there are no kinds to fan out.
- `table.saved-views` on s53: tally's projects table has no filters, sort or column choices to save.
- `form.validation-timing` on s8: tally's new-task form is one open-ended title field; there is no wrong answer to check beyond empty, which the browser's required check covers.
- `form.smart-defaults` on s8: tally's new-task form has only a title; project and hours have no picker to default.

**conflict**
- `list.no-dead-zones` on s66: tally's assistant starters are deliberately separate pill buttons; the gap between them is what marks three distinct questions.
- `gesture.hold-to-confirm` on s3: Deleting a task in tally is reversible: it shows Undo in place and keeps the task in Recently deleted for 30 days, so a hold would add friction to a routine, restorable action.
- `gesture.slide-to-confirm` on s3: tally's task Delete is undoable and restorable from Recently deleted, and tally is used with pointer and keyboard, where a drag-only confirm fails 2.5.7.
- `surface.press-elevation` on s2: tally's buttons are flat and already scale to 0.97 on press (feedback.press-scale); a sink on top would double the press feedback on a frequent control.
- `load.optimistic` on s44: tally's settings save is a validated account form (name and email rules); showing it saved before the server agrees would be a false 'done', and the button already shows Saving… then Saved.

**frequency**
- `feedback.confirm-on-control` on s2: Add task is pressed many times a session in tally, and the new row appearing in the list (dimmed while pending) is already the confirmation next to the field.
- `feedback.selection-glide` on s10: tally's side nav is constant and each item is a full page load, so there is no shared indicator to slide.
- `motion.top-layer-enter-exit` on s22: tally's keyboard-shortcuts dialog is opened with the ? key, a keyboard-reached surface, so the gate wants it instant, which it is.
- `nav.cross-document-transitions` on s0: tally's four pages are switched many times a day from the side nav, and the pages are already prefetched; a crossfade on every hop is motion on a frequent path, and pointer input is blocked while it runs.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.dark-rim-light`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `ai.tool-call-card`, `ai.plan-approve`, `ai.progress-trace`, `ai.edit-resend`, `ai.memory-controls`, `start.permission-priming`, `form.save-status`, `table.differences-only`, `load.long-job-survives`, `nav.peek-split-view`, `overlay.side-panel-over-modal`, `overlay.selection-toolbar`, `status.conflict`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

**deferred**
- `i18n.locale-format` after a workspace currency code in /api/projects: tally's projects Cost column and total show bare numbers like 169,315.95 with no currency; Intl currency style would fix it, but the API sends no currency to format with.
- `status.offline-queue` after status.conflict, a service worker for the installed PWA: tally is installable and its task list is shared by the team, so queued ticks and deletes would collide with teammates' edits; it already shows the cached list with 'Couldn't refresh' when offline, and a write queue should wait until conflicts can be detected.

## Ruled out by profile

- `fl.magnetic-button`: needs register!=utilitarian
- `fl.particle-burst`: needs register!=utilitarian
- `fl.avatar-fan`: needs register!=utilitarian

## Scouted this run

Skipped: --offline.

## Fix first

- u2: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.

## Worth checking

- `type.text-box-trim`: tally's buttons use system-ui, whose labels sit optically centred in every screenshot (Add task, Delete, Save changes); there is no low-sitting label to correct.
- `feedback.number-roll`: A task row's hours in tally never change in the UI; there is no edit for them, so nothing would roll.
- `ai.smooth-stream`: tally's /api/ask stream already sends one word per event and answers are a sentence or two about the week's hours; re-chunking would change nothing a reader sees.
- `table.inline-edit`: tally's projects rows are rollups of hours and cost from tasks, not values anyone types; editing them in place would fight the task data they come from.

## Coverage

- Screens: u1 http://127.0.0.1:5031/index.html (driven), u2 http://127.0.0.1:5031/settings.html (driven), u3 http://127.0.0.1:5031/projects.html (driven), u4 http://127.0.0.1:5031/assistant.html (driven), u5 http://127.0.0.1:5031/index.html?filter=all (driven), u6 http://127.0.0.1:5031/index.html?filter=open (driven), u7 http://127.0.0.1:5031/index.html?filter=done (driven)
- Packets answered: 9; skipped: signature: no candidates
- Changed by the reviewer: s7 frequency occasional → frequent (Ticking a task's checkbox is the main thing people do in tally, many times a day.); s17 frequency occasional → frequent (The task list is the home view and is seen and changed on every visit.); s8 frequency occasional → frequent (Adding tasks is the second core action, done several times a day.); s6 frequency occasional → frequent (The new-task title field is used on every add.); s6 trigger pointer → both (The N shortcut (aria-keyshortcuts, app.js SHORTCUTS) focuses it from the keyboard.); s2 frequency occasional → frequent (Add task button is pressed on every add.); s3 frequency occasional → frequent (Row Delete is on every task row and used routinely to clear tasks.); s5 trigger pointer → both (The / shortcut focuses search.); s9 frequency occasional → frequent (Filter tabs All/Open/Done switch the list view on most visits.); s11 frequency occasional → constant (The sticky header is on screen on every page at all times.); s10 frequency occasional → constant (Side nav is visible on every page.); s13 frequency occasional → frequent (Open hours total changes on every tick and add.); s22 trigger pointer → keyboard (The shortcuts dialog opens with ? and is meant for keyboard users.)
- Assumptions: No .burnish.md and nobody to ask; purpose and audience inferred from page titles, the activity feed and the API routes. Dropped the 'subscription' trait: index.html:60 is the activity feed, and nothing in the source mentions plans or billing. Register stays utilitarian: dense list and table, no marketing surfaces. Surfaces on u5-u7 are the same task page with a filter query; corrections made on the u1 ids apply to them in judgement.
- Scouting: skipped (--offline). Refute pass: {"stands":11,"falls":0,"unsure":1}.
- Requests held and aborted while probing: 13

## Offer

- Build first: list.no-dead-zones (s17). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
