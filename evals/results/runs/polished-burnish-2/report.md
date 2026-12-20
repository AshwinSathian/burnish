# burnish report: Tasks · tally

Reviewed 2026-12-20 · 7 screen(s) · 144 surfaces · burnish 1

## Where it stands

tally is already a careful build: most catalogued patterns are present (optimistic writes with rollback, Undo plus a 30-day trash, matched skeleton and cached list, number roll, URL state, shortcut off-switch). Six changes survive. First fix the silent Settings load failure that can blank a stored phone number, then let a tap on a task's title tick it, give Projects a skeleton so its totals never read as zero, let people set a task's hours in its row (today every new task is 0 h), offer to add a task from an empty search, and shrink the Tasks heading so the list starts higher on phones. The team illustration under the task list should go.

Already there: 17 foundation, 16 feel, 27 flow, 0 signature.

First three moves: **list.no-dead-zones** (s16); **load.skeleton-layout-true** (s53); **status.recoverable-error** (s42).

## House rules

- **motion.** Keep motion to the existing micro tokens (--dur-0..2) and skip it whenever the input was a key or reduced motion is on, as still() does; frequent row actions and keyboard-opened overlays get none. *(from a2, a3, r9, r16)*
- **feedback and messages.** Every failed request says what failed and whether anything was lost, in the region that failed, with Try again; never swallow an error. Confirm success on the control or the changed row, not in a toast. *(from p6, r7, a20)*
- **forms.** Validate on blur and clear on fix; keep submit enabled; fields hold no rules beyond what they need (the New task title is only required). *(from r30, r31, r32)*
- **lists and data.** A task row's whole label toggles done, its values can be corrected where they are shown, and deletes stay one tap with Undo and Recently deleted rather than confirms or gestures. *(from p2, p5, r18, r19, a21)*
- **navigation and state.** Filter, query and view live in the URL; pages are real links; no recents, pins or palette while there are four pages. *(from r33, r37, r25)*
- **loading.** First loads show static, geometry-matched skeletons; return visits show cached data with Updating…; never show zeros that look like real totals. *(from p3, r6, r36)*
- **keyboard.** Single-key shortcuts stay few (N, /, ?), match on e.key, are listed in the shortcuts dialog, and can be turned off in Settings. *(from r24, r33)*
- **emphasis.** One heading size leads each page and roles split by weight; no decoration on working screens, which is why the offsite illustration is a candidate for removal. *(from p1, r5, r15, r1)* Check this rule: p1 fell in the refute pass.

## Roadmap

### 1. No dead zones between rows and menu items · adopt
- What: `list.no-dead-zones`, form `label-hit` [none]
- Where: [public/index.html:47](public/index.html#L47) (u1 #tasks)
- Because: ticking a task done is tally's core verb, but in each task row only the 13 px checkbox toggles; the title beside it is a plain span, so a tap on "Draft the Q3 plan" on a phone does nothing. Making the checkbox and title one label gives the whole left of the row as the hit area while Delete stays a separate button
- Evidence: s16.count_in_container, p.input, p.core_verbs
- Cost: effort S; a11y: label wraps checkbox and title, so the accessible name can come from the title; keep the existing "Done: …" aria-label or drop it in favour of the label, not both; risk: a tap on the title meant to read it now toggles the task; Undo already exists for that
- Grade: C · tier foundation · refute: stands
- Verify: On u1 at 390 px, tapping a task's title toggles its checkbox and the Open hours figure; tapping Delete does not toggle; screen reader announces one name per checkbox

### 2. Skeletons that match the content, handed off in place · adopt
- What: `load.skeleton-layout-true`, form `static-matched` [none]
- Where: [public/projects.html:41](public/projects.html#L41) (u3 body)
- Because: tally's Projects page shows an empty table header and "Hours: 0 · Cost: 0" totals for the 1.5 s the /api/projects request takes, so the totals read as real zeros; static rows in the table and placeholder bars in place of the two totals, the way the Tasks list already does it, show the page is loading
- Evidence: s53.skeleton, s53.load_ms, s24.skeleton
- Cost: effort S; a11y: aria-busy on .table-wrap and the totals paragraph, removed when rows land (4.1.3); risk: skeleton row count must match the 10 visible rows of the 420 px scroller
- Grade: V · tier feel · refute: stands
- Verify: Throttle /api/projects; during the wait no "0" totals are shown, the table holds static bars at row height, and the content replaces them with no layout shift

### 3. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: u2 body
- Because: when tally's Settings fails to load /api/settings, settings.js swallows the error and shows an empty form; someone who then fills only their name and presses Save sends a blank phone that overwrites the stored one. An inline message above the form saying the saved details could not be loaded, with Try again, matches how the Tasks and Projects pages already handle a failed load
- Evidence: s42.error_silent, s42.error_generic, s42.error_retry, s22.error_retry
- Cost: effort S; a11y: the message goes in a role=alert region; Try again keeps focus near it (3.3.1, 4.1.3); risk: Save should stay usable but the message must say saving will replace the details on file
- Grade: V · tier flow · refute: stands
- Verify: Make /api/settings return 500; Settings shows an inline alert naming the failure with Try again, using the existing .alert style, and Try again refills the fields when the endpoint recovers

### 4. Zero-result recovery · adopt
- What: `search.zero-results`, form `create-it` [none]
- Where: [public/app.js:12](public/app.js#L12) (u1 #search)
- Because: in tally a search that finds nothing is often a check for whether a task already exists before adding it; the no-match state can offer "Add ‘call the caterer’ as a task", which runs the same optimistic add as the New task form, so the core verb is one click from the dead end
- Evidence: s16.empty_state, p.core_verbs, s26.optimistic
- Cost: effort S; a11y: button text includes the query; focus moves to the new row after adding (2.4.3); risk: the query is a search phrase, not always a good title; prefill the New task field instead of adding directly if that proves wrong
- Grade: R · tier flow · refute: stands
- Verify: Search for a title that does not exist; the no-match state shows "Add ‘<query>’ as a task"; pressing it clears search, puts the query in the New task field and focuses it; Enter adds it as a pending row

## Off catalogue

### 1. The hours value on each task row is a control that turns into a number field in  · adapt
- What: The hours value on each task row is a control that turns into a number field in place; Enter saves through the existing PATCH, Escape cancels., adapted: table.inline-edit cell-edit applied to a list row value instead of a table cell
- Where: u1 li:nth-of-type(1) > span:nth-of-type(2)
- Because: tally is about hours logged against tasks, yet every task added in the UI is created with 0 h and no screen lets anyone set or correct a task's hours, so Open hours can only be right for seeded tasks. Making the "3.50 h" value in each task row an in-place number field (Enter saves via the existing PATCH, Escape cancels) closes that loop where the number is read
- Evidence: s14.live, s16.count_in_container, p.core_verbs, p.frequency
- Cost: effort M; a11y: the value is a button labelled "Hours for <task>: 3.50, edit" that becomes a labelled number input; focus returns to it after save (4.1.2, 2.4.3); risk: locale decimal separators: parse with the same locale as fmt; a failed PATCH must restore the old value and say so, as the tick path does
- Grade: J · tier flow · refute: stands
- Verify: Add a task, set its hours to 1,5 or 1.5 per locale, press Enter; the row shows 1.50 h, Open hours rises by 1.50 with the existing roll, and a reload keeps it; Escape leaves the value unchanged

- Avoid when: Read-only rows, derived totals, and a separate edit dialog for one number.

## Already there

- `load.reserve-space` on s15, s81, s107, s133 (s15.reserved_space, s81.reserved_space, s107.reserved_space, s133.reserved_space)
- `motion.tokens` on s0 (s0.motion_tokens)
- `motion.reduced-motion-complete` on s0 (s0.reduced_motion)
- `scroll.contain-inner` on s18, s52, s84, s110, s136 (s18.contained, s52.contained, s84.contained, s110.contained, s136.contained)
- `surface.color-scheme` on s0 (s0.color_scheme)
- `surface.theme-color-chrome` on s0 (s0.theme_color)
- `type.tabular-nums` on s13, s14, s51, s79, s105, s106, s131, s132 (s13.tabular, s14.tabular, s51.tabular, s79.tabular, s105.tabular, s106.tabular, s131.tabular, s132.tabular)
- `layout.anchor-offset` on s0, s11, s36, s46, s62, s77, s103, s129 (s0.anchor_offset, s11.anchor_offset, s36.anchor_offset, s46.anchor_offset, s62.anchor_offset, s77.anchor_offset, s103.anchor_offset, s129.anchor_offset)
- `layout.input-capability-queries` on s0 (s0.hover_gated)
- `type.line-height-by-size` on s12 (p.platforms, s12.balanced)
- `type.three-text-levels` on s0 (s0.dark_theme, s0.color_scheme)
- `type.balance-pretty` on s12 (s12.balanced, s37.balanced, s47.balanced)
- `type.stable-weight` on s9 (s9.selection_indicator, s9.count_in_container)
- `overlay.anchor-positioning` on s20 (s20.origin, p.platforms)
- `overlay.invoker-commands` on s21 (p.platforms, p.purpose)
- `overlay.find-in-page-collapsed` on s19 (s19.height_animated, p.traits)
- `i18n.locale-format` on s13 (s13.live, s13.tabular, s49.tabular, p.traits)
- `feedback.press-scale` on s1, s2, s3, s4, s27, s55, s56, s57, s58, s67, s68, s69, s70, s93, s94, s95, s96, s119, s120, s121, s122 (s1.press_feedback, s2.press_feedback, s3.press_feedback, s4.press_feedback, s27.press_feedback, s55.press_feedback, s56.press_feedback, s57.press_feedback, s58.press_feedback, s67.press_feedback, s68.press_feedback, s69.press_feedback, s70.press_feedback, s93.press_feedback, s94.press_feedback, s95.press_feedback, s96.press_feedback, s119.press_feedback, s120.press_feedback, s121.press_feedback, s122.press_feedback)
- `feedback.instant-pending` on s25, s26, s43, s91, s92, s117, s118, s143, s144 (s25.pending_state, s25.optimistic, s26.pending_state, s26.optimistic, s43.pending_state, s43.optimistic, s91.pending_state, s91.optimistic, s92.pending_state, s92.optimistic, s117.pending_state, s117.optimistic, s118.pending_state, s118.optimistic, s143.pending_state, s143.optimistic, s144.pending_state, s144.optimistic)
- `feedback.copied-in-place` on s4, s70, s96, s122 (s4.copied_feedback, s70.copied_feedback, s96.copied_feedback, s122.copied_feedback)
- `list.remove-collapse-undo` on s16, s82, s108, s134 (s16.row_removal, s82.row_removal, s108.row_removal, s134.row_removal)
- `motion.height-auto` on s19, s85, s111, s137 (s19.height_animated, s85.height_animated, s111.height_animated, s137.height_animated)
- `overlay.origin-aware` on s20, s86, s112, s138 (s20.origin, s86.origin, s112.origin, s138.origin)
- `surface.scroll-edge-shade` on s11, s36, s46, s62, s77, s103, s129 (s11.edge_shade, s36.edge_shade, s46.edge_shade, s62.edge_shade, s77.edge_shade, s103.edge_shade, s129.edge_shade)
- `feedback.confirm-on-control` on s27 (s27.transition, s43.pending_state)
- `feedback.selection-glide` on s9 (s9.selection_indicator, s9.count_in_container)
- `feedback.number-roll` on s13 (s13.live, s13.tabular)
- `list.empty-transition` on s16 (s16.empty_state, s16.row_removal)
- `list.partial-update` on s16 (s16.state_in_url)
- `load.skeleton-layout-true` on s24 (s24.skeleton, s24.load_ms)
- `motion.stage-focus-dim` on s21 (p.platforms, p.input)
- `overlay.dialog-light-dismiss` on s21 (p.input, p.traits)
- `surface.scrollability-hints` on s52 (s52.contained, s18.contained)
- `ai.streaming-stop` on s66 (s66.stream_stop)
- `start.teaching-empty` on s16, s82, s108, s134 (s16.empty_state, s82.empty_state, s108.empty_state, s134.empty_state)
- `form.submit-stays-enabled` on s8, s34, s60, s74, s100, s126 (s8.disabled_until_valid, s34.disabled_until_valid, s60.disabled_until_valid, s74.disabled_until_valid, s100.disabled_until_valid, s126.disabled_until_valid)
- `form.otp` on s32 (s32.otp_ready)
- `form.autocomplete-tokens` on s6, s7, s29, s30, s31, s32, s33, s59, s72, s73, s98, s99, s124, s125 (s6.autocomplete_missing, s7.autocomplete_missing, s29.autocomplete_missing, s30.autocomplete_missing, s31.autocomplete_missing, s32.autocomplete_missing, s33.autocomplete_missing, s59.autocomplete_missing, s72.autocomplete_missing, s73.autocomplete_missing, s98.autocomplete_missing, s99.autocomplete_missing, s124.autocomplete_missing, s125.autocomplete_missing)
- `kbd.shortcut-hints` on s0 (s0.shortcut_help)
- `table.frozen-header-id` on s51 (s51.frozen_header)
- `nav.url-as-state` on s9, s16, s17, s75, s82, s83, s101, s108, s109, s127, s134, s135 (s9.state_in_url, s16.state_in_url, s17.state_in_url, s75.state_in_url, s82.state_in_url, s83.state_in_url, s101.state_in_url, s108.state_in_url, s109.state_in_url, s127.state_in_url, s134.state_in_url, s135.state_in_url)
- `nav.real-links` on s10, s35, s45, s61, s76, s102, s128 (s10.is_anchor, s35.is_anchor, s45.is_anchor, s61.is_anchor, s76.is_anchor, s102.is_anchor, s128.is_anchor)
- `overlay.message-routing` on s22, s23, s40, s42, s54, s65, s88, s89, s114, s115, s140, s141 (s22.toast_errors, s23.toast_errors, s40.toast_errors, s42.toast_errors, s54.toast_errors, s65.toast_errors, s88.toast_errors, s89.toast_errors, s114.toast_errors, s115.toast_errors, s140.toast_errors, s141.toast_errors)
- `undo.instead-of-confirm` on s3, s69, s95, s121 (s3.confirm, s3.restore_path, s69.confirm, s69.restore_path, s95.confirm, s95.restore_path, s121.confirm, s121.restore_path)
- `start.contextual-tips` on s0 (s16.empty_state, s0.shortcut_help)
- `search.scope` on s5 (s16.state_in_url, s9.count_in_container)
- `search.zero-results` on s5 (s16.empty_state, s16.state_in_url)
- `table.mobile-labels` on s51 (s51.frozen_header, s51.rows)
- `form.validation-timing` on s34 (s34.validates_on)
- `form.focus-first-error` on s34 (s34.validates_on, s34.required)
- `form.paste-friendly` on s32 (s32.otp_ready, s32.autocomplete_missing)
- `kbd.single-key-off-switch` on s0 (s0.shortcuts, s0.shortcut_help)
- `kbd.layout-aware` on s0 (s0.shortcuts)
- `undo.tiered-guard` on s3 (s3.confirm, s3.restore_path)
- `undo.soft-delete` on s3 (s3.restore_path, s17.count_in_container)
- `status.recoverable-error` on s22 (s22.error_generic, s22.error_retry, s54.error_retry)
- `load.wait-ladder` on s24 (s24.load_ms, s24.skeleton)
- `load.optimistic` on s25 (s25.optimistic, s26.optimistic, s26.pending_state)
- `load.stale-while-revalidate` on s24 (s24.skeleton, s24.load_ms)
- `overlay.back-closes` on s21 (p.platforms, p.input)

## Considered and rejected

**evidence-thin**
- `type.tracking-by-size` on s12: tally's largest heading is about 30 px in system-ui, at the low edge of the 32 px display threshold, and once the h1 shrinks for the hierarchy change there is no display text left to tighten
- `feedback.anti-flicker-guard` on s24: tally's loads were measured at 1.5 s, past the sub-second band where a flash matters, and the Tasks list already paints the cached list from localStorage before the fetch returns
- `feedback.number-roll` on s14: a tally row's hours value is never changed by an action in the Tasks list, so there is no change to show
- `ai.smooth-stream` on s66: tally's assistant answers are short summaries of the week appended per server message; nothing seen shows uneven bursts worth a release buffer in a utilitarian tool
- `search.recents` on s5: tally searches one short weekly task list; nothing suggests people repeat the same queries, and the query already lives in the URL for links
- `search.typo-tolerance` on s5: tally's search runs over a few task titles the team wrote this week, all visible on one screen; fuzzy ranking has nothing to rank
- `form.smart-defaults` on s8: tally's New task form has a single title field; project and hours default server-side, and no field exists for a remembered value to fill

**cost-exceeds-gain**
- `type.balance-pretty` on s39: the one paragraph on tally's Settings data section is three short lines inside a 360 px column with no orphan in the screenshot; prose-pretty would change nothing a reader sees
- `type.text-box-trim` on s2: tally's buttons and tab labels are already optically centred at 15 px with even padding in the screenshots; trimming would only re-tune paddings across every .btn for no visible change
- `type.stable-weight` on s10: tally's side nav bolds the current page, but the weight is set on page load, never toggled in place, so nothing shifts while someone looks at it
- `feedback.confirm-on-control` on s2: in tally the new task row appearing at once in the list, plus the "Task added." status, is the confirmation; a check on Add task would repeat it
- `load.skeleton-layout-true` on s41: tally's Settings form is visited rarely, its labels are visible at once, and settings.js only fills fields the person has not typed into, so empty inputs for 1.5 s lose nothing
- `overlay.search-expand` on s5: tally's header has room for a full search field on desktop and it flexes on phones, with / to focus it; collapsing it behind a button would add a tap to every search
- `start.sample-data` on s0: tally is a shared team list where every row is someone's real task; samples would mix into a colleague's week, and the empty Tasks list already teaches with an Add your first task action
- `search.autocomplete` on s5: tally's search filters the visible task list on every keystroke, and a week's list holds a handful of rows; a suggestion dropdown would cover the very results it predicts
- `list.keyboard-navigation` on s16: tally's weekly task list is a few rows of two controls each, so Tab reaches any row in a few presses; a roving cursor would add a second focus model for little gain
- `table.paging-model` on s51: tally's 30 project rows load at once in a 420 px scroller with a frozen header; paging would split a list people scan whole
- `kbd.command-palette` on s0: tally has four pages and a handful of actions, already reachable by N, / and ? and listed in the shortcuts dialog; a palette would duplicate them
- `status.offline-queue` on s0: tally has no service worker, is used at a desk during the work day, and already rolls back failed ticks, adds and deletes with a plain message; an outbox for a shared team list would also need conflict handling across members
- `load.stale-while-revalidate` on s53: tally's Projects totals are visited occasionally and the skeleton adopted for s53 covers the wait; caching derived cost figures risks showing stale money

**better-removed**
- `surface.image-edge-outline` on s15: the "team at the spring offsite" illustration sits under tally's task list and Activity feed and carries nothing a person ticking tasks needs; it should go rather than gain an outline
- `load.blur-up` on s15: the offsite illustration under tally's task list is a small local SVG with reserved space and no place in a task tool; it should be removed, not given a placeholder

**no-surface**
- `feedback.confirm-on-control` on s55: tally's Ask button is hidden and replaced by Stop while the answer streams; the streaming answer is the confirmation
- `ai.stick-to-bottom` on s66: tally's assistant shows one answer in a page-flow box, not a growing chat log in an inner scroller, so there is no bottom to follow
- `ai.reasoning-disclosure` on s66: tally's /api/ask stream sends only answer text; there is no reasoning phase to disclose
- `table.saved-views` on s51: tally's Projects table has no filters or sort to save; it is one fixed listing of 30 projects
- `table.columns-persisted` on s51: tally's Projects table has four columns that all fit on a 390 px phone
- `table.inline-edit` on s51: tally's Projects table shows derived hours and cost totals; there is nothing to edit at that level
- `form.validation-timing` on s60: tally's assistant question field accepts any text and has no rule to check
- `nav.recents-pins` on s0: tally has four pages and one weekly task list; there are no many-object collections to revisit

**frequency**
- `feedback.selection-glide` on s10: tally's side nav switches pages with full document loads and is used every few minutes; a glide would need cross-document view transitions on a frequent surface for no information gain
- `motion.top-layer-enter-exit` on s21: tally's shortcuts dialog is opened mostly with the ? key, a keyboard-reached surface that takes no motion; the Account popover already has the fade-scale form
- `load.optimistic` on s43: tally's account Save runs rarely and changes identity details; Saving… then Saved ✓ on the button is the right model there

**conflict**
- `gesture.hold-to-confirm` on s3: deleting a task in tally is restorable: Undo appears at once and Recently deleted keeps it 30 days, so guarding a frequent per-row Delete with a hold would slow a reversible action
- `gesture.slide-to-confirm` on s3: tally's task Delete has Undo and a 30-day Recently deleted list; a slide would guard a reversible, frequent row action

**register**
- `table.density-toggle` on s51: tally's Projects table is 30 rows read occasionally, not an all-day console; one density is enough

**native-does-it**
- `form.validation-timing` on s8: tally's New task form has one required title; the browser's required check and the trim guard cover it, and there is nothing else to validate

**refuted**
- `type.hierarchy-roles` on s12: u1-mobile already shows the first task row above the fold at 390 px, and the three-line h1 comes from a 47-character sentence, not from the type scale (unset h1 = 2em of 15px, already weight 700), so shortening the copy is the smaller, truer fix and a type-role change buys little.

## Ruled out by profile

- `fl.magnetic-button`: needs register!=utilitarian
- `fl.particle-burst`: needs register!=utilitarian

## Scouted this run

Skipped: --offline.

## Fix first

- u2: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.

## Worth checking

- `type.tracking-by-size`: tally's largest heading is about 30 px in system-ui, at the low edge of the 32 px display threshold, and once the h1 shrinks for the hierarchy change there is no display text left to tighten
- `feedback.anti-flicker-guard`: tally's loads were measured at 1.5 s, past the sub-second band where a flash matters, and the Tasks list already paints the cached list from localStorage before the fetch returns
- `feedback.number-roll`: a tally row's hours value is never changed by an action in the Tasks list, so there is no change to show
- `ai.smooth-stream`: tally's assistant answers are short summaries of the week appended per server message; nothing seen shows uneven bursts worth a release buffer in a utilitarian tool
- `search.recents`: tally searches one short weekly task list; nothing suggests people repeat the same queries, and the query already lives in the URL for links
- `search.typo-tolerance`: tally's search runs over a few task titles the team wrote this week, all visible on one screen; fuzzy ranking has nothing to rank
- `form.smart-defaults`: tally's New task form has a single title field; project and hours default server-side, and no field exists for a remembered value to fill

## Coverage

- Screens: u1 http://127.0.0.1:5031/index.html (driven), u2 http://127.0.0.1:5031/settings.html (driven), u3 http://127.0.0.1:5031/projects.html (driven), u4 http://127.0.0.1:5031/assistant.html (driven), u5 http://127.0.0.1:5031/index.html?filter=all (driven), u6 http://127.0.0.1:5031/index.html?filter=open (driven), u7 http://127.0.0.1:5031/index.html?filter=done (driven)
- Packets answered: 6; skipped: signature: no candidates
- Changed by the reviewer: s7 frequency occasional → frequent (ticking tasks done is the main thing people do in tally's task list, many times a day); s8 frequency occasional → frequent (the new-task form at the top of tally's task list is used every session); s8 trigger pointer → both (tally binds N to focus the new-task field (app.js SHORTCUTS)); s5 trigger pointer → both (tally binds / to focus search (app.js SHORTCUTS)); s10 frequency occasional → frequent (the side nav is on every tally page and used to move between Tasks and Projects); s11 frequency occasional → constant (the sticky header is visible on every tally screen at all times); s16 frequency occasional → frequent (the task list is the home screen of tally); s3 frequency occasional → frequent (Delete sits on every task row in tally)
- Assumptions: No .burnish.md and no README; purpose and audience inferred from page titles, copy and code. Dropped the subscription trait: nothing in the source shows plans or billing (index.html:60 is an empty-state template). u5-u7 are filter variants of u1 (Tasks); judged as the same screen. Nobody to ask; register kept utilitarian from the dense, plain UI.
- Scouting: skipped (--offline). Refute pass: {"stands":5,"falls":1,"unsure":0}.
- Requests held and aborted while probing: 13

## Offer

- Build first: list.no-dead-zones (s16). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
