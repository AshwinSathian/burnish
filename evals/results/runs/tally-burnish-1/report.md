# burnish report: Tasks · tally

Reviewed 2026-12-20 · 7 screen(s) · 130 surfaces · burnish 1

## Where it stands

tally is a small team's weekly task and hours tool; this review kept 24 upgrades and withdrew 4 (two duplicates, an anti-flicker guard with no measured flash, and a scroll hint that a subtraction beats). The first moves serve the core verbs: stop duplicate tasks on Add task (p8), make the whole task title tick the checkbox (p6), replace the delete confirm with Undo (p24), and give the Tasks list the same specific, retryable error Projects already has (p25). Then the filter goes into the URL so Copy link to this view keeps it (p27), and the hours and cost numbers get tabular figures, fixed decimals and Intl formatting (p1, p2, p5). Two subtractions are proposed: remove the spring-offsite photo from the Tasks screen (it is taller than the task list on desktop), and let the Projects table flow in the page instead of a 10-row scroll box, with a sticky header. Not reviewed here: the sidebar keeps its full width on a 375 px phone (u1-mobile, u2-mobile), squeezing the content; that layout issue and the ? shortcut firing while typing are for loupe. The cream background with sage accent matches the trend list's 'tasteful default'; that is a visual-direction question outside this review.

Already there: 7 foundation, 8 feel, 7 flow, 0 signature.

First three moves: **list.no-dead-zones** (s16); **type.tabular-nums** (s33); **i18n.locale-format** (s32).

## House rules

- **motion.** tally keeps its three existing animations and adds none: every change on the Tasks list (tick, filter, delete) is instant or uses the existing --dur-1 token, and each animation has an instant reduced-motion form. *(from p4, r11, r17, r18, r15, r22)*
- **feedback and messages.** Errors sit where the failure happened and say what failed, whether it was saved, and offer Try again, matching the wording Projects already uses; success on the frequent Tasks actions is the changed row itself, with no extra label. *(from p25, p10, r10, a8)*
- **forms.** Every field carries its autocomplete token and input type; fields validate on leave (fixed-length codes on length) and the first invalid field takes focus on submit; submit buttons stay enabled until the request starts. *(from p18, p19, p20, p21, p22, r37)*
- **lists and data.** Hours and cost use tabular figures, a fixed number of decimals per column and Intl formatting; deleting a task runs at once with Undo in its slot, never a confirm dialog. *(from p1, p2, p5, p24, p6, r40, r41, r21)*
- **navigation and state.** Any view state the Copy link button promises (filter, search) lives in the URL; navigation stays real anchors. *(from p27, a7, r31)*
- **loading.** Lists show static, layout-matched placeholders on first load and cached data on return; no shimmer, no spinner over a whole screen. *(from p13, p14, p26, r47, p9)*
- **keyboard.** tally has one shortcut (?) and keeps it that way until there is a repeated action worth a key; no command palette or roving cursor for a short weekly list. *(from r43, r44, r45, r30)*
- **emphasis.** Utilitarian register: no signature flourishes (budget 0); decorative content such as the offsite photo does not sit on a working screen. *(from r8, r9, r20, r11)*

## Roadmap

### 1. No dead zones between rows and menu items · adopt
- What: `list.no-dead-zones`, form `label-hit` [none]
- Where: [public/index.html:43](public/index.html#L43) (u1 #tasks)
- Because: ticking a task done is tally's core verb, and on the Tasks list only the small checkbox looks hittable; making the task title the checkbox's label gives the whole row text as the target
- Evidence: s16.count_in_container, p.input, p.core_verbs
- Cost: effort S; a11y: 2.5.8 targets 24px and not overlapping the Delete button; risk: clicks on the title must not also trigger delete
- Grade: C · tier foundation · refute: stands
- Verify: clicking the text 'Draft the Q3 plan' toggles its checkbox and strikes it through

### 2. Tabular figures where numbers change or align · adopt
- What: `type.tabular-nums`, form `table-figures` [none]
- Where: u2 table
- Because: the tally Projects table stacks 30 rows of hours and cost; with proportional figures and mixed decimals (0.0 against 7.3, 0.00 against 1826.74) the columns do not line up for comparison
- Evidence: s33.tabular, s33.rows, p.purpose
- Cost: effort S; a11y: none; risk: check the 1 and 7 in the system face under tnum
- Grade: C · tier foundation · refute: stands
- Verify: on projects.html the decimal points in Hours and Cost align vertically across all 30 rows

### 3. Dates, numbers and money formatted for the reader's locale · adopt
- What: `i18n.locale-format`, form `intl-formatters` [none]
- Where: [public/projects.html:28](public/projects.html#L28) (u2 #sum-cost)
- Because: tally prints cost as 169315.95 and hours as 592.5 with no grouping or currency, and the project table mixes one and two decimals; one shared Intl.NumberFormat for hours and one for currency makes the Projects totals readable
- Evidence: s32.tabular, p.traits, p.audience
- Cost: effort S; a11y: 3.1.1 page lang set; risk: currency unit is unknown from the app; owner must name it
- Grade: V · tier foundation · refute: stands
- Verify: projects.html shows the cost total with grouping separators and a currency, and every hours cell has the same number of decimals

### 4. Reduced motion that keeps the feedback · adopt
- What: `motion.reduced-motion-complete`, form `instant` [none]
- Where: product
- Because: tally animates the filter-tab glide, the Activity height and button presses but has no reduced-motion rule; on a daily task tool the reduced form should be an instant change that still shows the selected tab and pressed state
- Evidence: s0.reduced_motion, s0.motion_count
- Cost: effort S; a11y: 2.3.3; risk: keep the selected-tab indicator visible, only drop its travel
- Grade: V · tier foundation · refute: stands
- Verify: with prefers-reduced-motion: reduce emulated, switching All/Open/Done and opening Activity change state instantly with no travel

### 5. Declarative open and close with commandfor · adopt
- What: `overlay.invoker-commands`, form `declarative` [none]
- Where: [public/index.html:56](public/index.html#L56) (u1 #keys)
- Because: tally is plain HTML with small scripts; the Keyboard shortcuts dialog needs script only to open and close, so commandfor buttons make it work before app.js runs and expose expanded state for free
- Evidence: p.platforms, p.purpose
- Cost: effort S; a11y: 4.1.2 built-in state exposed; risk: keep the ? shortcut handler calling showModal()
- Grade: V · tier foundation · support: invoker-commands Baseline newly available 2025-12-12 (Chrome 2025-04-01, Firefox 2025-10-14, Safari 2025-12-12), checked 2026-12-20 on webst · refute: unsure
- Verify: with JS slowed, choosing Keyboard shortcuts in the Account menu opens #keys and the close button closes it

### 6. Contained inner scroll · adopt
- What: `scroll.contain-inner`, form `contain` [none]
- Where: u1 details > div
- Because: tally's Activity feed scrolls inside the Tasks page; without containment reaching its end scrolls the task list away
- Evidence: s17.contained, p.input
- Cost: effort S; a11y: 2.1.1 scroller focusable; risk: none
- Grade: V · tier foundation · support: limited per webstatus (Chrome 144, Firefox 150, no Safari entry) and MDN, checked 2026-12-20 on webstatus.dev; the basic `contain` value has · refute: stands
- Verify: open Activity, scroll to its end with the wheel; the page behind does not move

### 7. Pending state on click · adopt
- What: `feedback.instant-pending`, form `busy-in-place` [none]
- Where: [public/index.html:37](public/index.html#L37) (u1 #new-task)
- Because: adding a task is a tally core verb, yet POST /api/tasks shows no pending state and is not optimistic, so a second press of Add task during the request can create a duplicate task
- Evidence: s25.pending_state, s25.optimistic, p.frequency
- Cost: effort S; a11y: 4.1.3 announce the added task once; risk: button must re-enable on error so the title can be resent
- Grade: C · tier feel · refute: stands
- Verify: throttle the network, press Add task twice quickly: one POST is sent and the button reads busy until the row appears

### 8. Skeletons that match the content, handed off in place · adopt
- What: `load.skeleton-layout-true`, form `static-matched` [none]
- Where: [public/tasks.js:46](public/tasks.js#L46) (u1 body), [public/projects.html:35](public/projects.html#L35) (u2 body)
- Because: tally's Tasks list waits about 1.5 s on /api/tasks with nothing in place; four static rows shaped like task rows (checkbox, title, hours, Delete) hold the layout so the list does not pop in
- Evidence: s23.skeleton, s23.load_ms, p.frequency
- Cost: effort S; a11y: 4.1.3 aria-busy on the list while loading; risk: row count must not imply real tasks; keep it static
- Grade: V · tier feel · refute: stands
- Verify: throttle /api/tasks to 1.5 s: placeholder rows show at the list's position and real rows replace them without the Copy link button moving

### 9. Confirm success on the control · adopt
- What: `feedback.confirm-on-control`, form `check-label` [none]
- Where: [public/settings.html:26](public/settings.html#L26) (u3 #save)
- Because: tally's Save changes on Settings ends with no visible result on the form beyond a status line; showing Saved on the button where the eye already is confirms the account change
- Evidence: s37.transition, s47.pending_state, p.frequency
- Cost: effort S; a11y: 4.1.3 status region says Saved; risk: lock the button's inline size so the label swap does not shift layout
- Grade: S · tier feel · refute: stands
- Verify: submit valid settings; the button reads Saved for about 2 s then reverts, and a screen reader hears Saved once

### 10. Backdrop click closes read-only modals · adopt
- What: `overlay.dialog-light-dismiss`, form `closedby-any` [none]
- Where: [public/index.html:56](public/index.html#L56) (u1 #keys)
- Because: tally's Keyboard shortcuts dialog holds no input, so a click on the backdrop should close it the way Esc does
- Evidence: p.input, p.traits
- Cost: effort S; a11y: 2.1.2 Esc and the close button still work; risk: older engines ignore closedby; keep the close button
- Grade: V · tier feel · support: dialog-closedby Baseline newly available 2026-12-14 (Chrome 2025-03-04, Firefox 2025-07-22, Safari 2026-12-14), checked 2026-12-20 on websta · refute: stands
- Verify: open Keyboard shortcuts from the Account menu, click outside the dialog: it closes and focus returns to the menu button

### 11. Undo instead of confirm · adopt
- What: `undo.instead-of-confirm`, form `undo-inline` [none]
- Where: u1 li:nth-of-type(1) > button
- Because: deleting a task in tally is routine weekly cleanup yet it stops on a window.confirm and has no restore; run it at once and leave 'Deleted "Call the venue" · Undo' in the row's slot (the same build as list.remove-collapse-undo on s16)
- Evidence: s3.confirm, s3.restore_path, p.frequency, p.traits
- Cost: effort M; a11y: 4.1.3 role=status announcement; Undo keyboard-reachable; risk: server delete must be deferred or reversible
- Grade: V · tier flow · refute: stands
- Verify: Delete on a task removes it with no dialog and shows Undo naming the task; Undo restores it with its hours

### 12. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: [public/index.html:42](public/index.html#L42) (u1 #error)
- Because: the Tasks error in tally is generic with no Retry, while the Projects page already says what failed, that nothing changed, and offers Try again; the Tasks list should say the same (one build with the overlay.message-routing row)
- Evidence: s21.error_generic, s21.error_retry, s36.error_retry
- Cost: effort S; a11y: 4.1.3 live region; risk: the ticked checkbox must revert if the PATCH failed
- Grade: V · tier flow · refute: stands
- Verify: make PATCH /api/tasks/1 fail: the error names the task, says it was not saved, the checkbox reverts, Try again resends

### 13. The URL holds the view state · adopt
- What: `nav.url-as-state`, form `push-per-change` [none]
- Where: [public/index.html:30](public/index.html#L30) (u1 main > div:nth-of-type(1))
- Because: tally already understands ?filter=open and has a 'Copy link to this view' button, but switching All/Open/Done does not write the URL, so the copied link and Back lose the filter
- Evidence: s9.state_in_url, s4.copied_feedback, p.frequency
- Cost: effort S; a11y: none; risk: search query should use replace, not push
- Grade: V · tier flow · refute: stands
- Verify: click Done: the URL reads ?filter=done; Copy link and open it in a new tab: Done is selected; Back returns to All

### 14. Frozen header row and identifier column · adopt
- What: `table.frozen-header-id`, form `sticky-header` [none]
- Where: u2 table
- Because: tally's Projects table scrolls 30 rows inside its own box and the Hours and Cost headers scroll away, leaving two bare numeric columns that are easy to swap
- Evidence: s33.frozen_header, s33.rows, p.platforms
- Cost: effort S; a11y: none; risk: header background must be opaque over rows
- Grade: V · tier flow · refute: stands
- Verify: scroll the Projects table to Project 25: the Project/Owner/Hours/Cost header stays at the top of the box

### 15. One-field one-time code · adopt
- What: `form.otp`, form `single-field` [none]
- Where: [public/settings.html:25](public/settings.html#L25) (u3 #code)
- Because: tally's 'Code from your authenticator app' is a plain text input without one-time-code autocomplete or a numeric keyboard, so phones show letters and password managers cannot fill it
- Evidence: s41.otp_ready, s41.autocomplete_missing, p.platforms
- Cost: effort S; a11y: 1.3.5 input purpose; risk: do not auto-submit: saving settings changes the account
- Grade: V · tier flow · support: WebOTP limited (Chrome 93, Chrome Android 84, Edge 93, Safari 27 listed), checked 2026-12-20 on webstatus.dev; fallback: `autocomplete="one- · refute: stands
- Verify: on a phone the code field shows a numeric keypad and offers a code from the authenticator or mail

### 16. Correct autocomplete, type and inputmode · adopt
- What: `form.autocomplete-tokens`, form `tokens` [none]
- Where: [public/settings.html:23](public/settings.html#L23) (u3 #email)
- Because: tally's Settings Email field lacks autocomplete=email and type=email, while Name and Phone already have their tokens
- Evidence: s39.autocomplete_missing, p.platforms
- Cost: effort S; a11y: 1.3.5 input purpose; risk: none
- Grade: V · tier flow · refute: stands
- Verify: the Email input has type=email autocomplete=email spellcheck=false and the browser offers the saved address

### 17. Validate on leave, clear on fix · adopt
- What: `form.validation-timing`, form `blur-then-live` [none]
- Where: [public/settings.html:21](public/settings.html#L21) (u3 #account)
- Because: tally's account form checks email and the authenticator code only on submit; checking on leave and clearing on fix saves a round trip on the one form where a typo locks a person out of saving
- Evidence: s42.validates_on, p.input
- Cost: effort S; a11y: 3.3.1 errors in text tied by aria-describedby; risk: do not flag empty fields on first focus
- Grade: R · tier flow · refute: stands
- Verify: type 'ana@' in Email and Tab out: an error shows; finish the address and it clears on that keystroke

### 18. Validate on leave, clear on fix · adopt
- What: `form.validation-timing`, form `length-complete` [none]
- Where: [public/settings.html:21](public/settings.html#L21) (u3 #account)
- Because: tally's account form includes the fixed-length authenticator code, which should validate when the sixth digit lands rather than on blur or submit
- Evidence: s42.validates_on, s41.otp_ready, p.input
- Cost: effort S; a11y: 3.3.1; risk: none
- Grade: R · tier flow · depends on form.otp · refute: stands
- Verify: type five digits: no error; type a sixth non-matching length or letter: error shows at once

### 19. Focus the first error on submit · adopt
- What: `form.focus-first-error`, form `focus-field` [none]
- Where: [public/settings.html:21](public/settings.html#L21) (u3 #account)
- Because: tally's account form has two required fields and validates on submit; moving focus to the first invalid one keeps keyboard users from hunting for what failed
- Evidence: s42.validates_on, p.input
- Cost: effort S; a11y: 3.3.1, 2.4.3; risk: none
- Grade: V · tier flow · refute: unsure
- Verify: submit Settings with an empty Full name: focus lands in Full name and its message is read

### 20. Zero-result recovery · adopt
- What: `search.zero-results`, form `relax-filters` [none]
- Where: [public/app.js:5](public/app.js#L5) (u1 #search)
- Because: in tally a search can combine with the Open or Done filter and exclude every task; the empty list should name the active filter and offer to show All without clearing the query
- Evidence: s16.empty_state, s9.state_in_url, p.purpose
- Cost: effort S; a11y: 4.1.3 announce the zero-result line; risk: none
- Grade: R · tier flow · refute: stands
- Verify: with Done selected, search 'venue': the list says no done tasks match and a 'Show all' control reveals 'Call the venue' with the query kept

### 21. Stream with a Stop that keeps the partial answer · adopt
- What: `ai.streaming-stop`, form `send-becomes-stop` [none]
- Where: [public/assistant.html:21](public/assistant.html#L21) (u4 #ask)
- Because: tally's Ask about your week streams an answer with no Stop; a vague question like 'Where did my hours go?' can run long, and the Ask button should become Stop in place and keep the partial answer
- Evidence: s55.stream_stop, p.traits
- Cost: effort S; a11y: 4.1.2 button name changes to Stop; Escape also stops; risk: abort the fetch, not just the rendering
- Grade: V · tier flow · refute: stands
- Verify: ask a question, press Stop mid-answer: streaming halts, the partial text stays marked Stopped, Ask returns

## Off catalogue

None.

## Already there

- `type.balance-pretty` on s12 (s12.balanced, s29.balanced)
- `layout.anchor-offset` on s0 (s0.anchor_offset, s11.sticky)
- `layout.input-capability-queries` on s0 (s0.hover_gated, s0.hover_rules)
- `surface.color-scheme` on s0 (s0.color_scheme, s0.dark_theme)
- `surface.theme-color-chrome` on s0 (s0.theme_color)
- `motion.tokens` on s0 (s0.motion_tokens, s0.motion_count)
- `scroll.contain-inner` on s34 (s34.contained)
- `feedback.press-scale` on s2 (s2.press_feedback, s2.transition)
- `feedback.instant-pending` on s24 (s24.optimistic)
- `feedback.instant-pending` on s47 (s47.pending_state)
- `feedback.copied-in-place` on s4 (s4.copied_feedback)
- `feedback.selection-glide` on s9 (s9.selection_indicator)
- `motion.height-auto` on s18 (s18.height_animated)
- `overlay.origin-aware` on s19 (s19.origin)
- `surface.scroll-edge-shade` on s11 (s11.edge_shade, s11.sticky)
- `start.teaching-empty` on s16 (s16.empty_state)
- `form.submit-stays-enabled` on s8 (s8.disabled_until_valid)
- `form.submit-stays-enabled` on s42 (s42.disabled_until_valid)
- `form.autocomplete-tokens` on s38 (s38.autocomplete_missing, s40.autocomplete_missing)
- `status.recoverable-error` on s36 (s36.error_generic, s36.error_retry)
- `load.optimistic` on s24 (s24.optimistic)
- `nav.real-links` on s10 (s10.is_anchor)

## Considered and rejected

**evidence-thin**
- `type.hierarchy-roles` on s12: every tally screen shows one bold h1 over plainly smaller body text and only Projects adds a second level (Totals); the screenshots show no stack of competing roles to fix
- `type.line-height-by-size` on s12: the three-line tally Tasks headline on mobile (u1-mobile) already sets tight and reads as one block; no crowded paragraphs exist in this list-and-table app
- `type.text-box-trim` on s2: tally's buttons (Add task, Delete, Save changes) look optically centred in the screenshots in the system face; there is no misaligned label to correct
- `ai.smooth-stream` on s55: the run did not capture how tally's assistant answer arrives (u4 shows an empty answer box), so there is no measured cadence problem to fix
- `list.partial-update` on s16: tally's All/Open/Done filter was not measured loading anything; the four-row list swaps locally with nothing to dim
- `surface.scrollability-hints` on s17: tally's Activity feed holds two short lines in the capture, so there is nothing hidden to hint at
- `start.sample-data` on s0: the run saw no new-workspace path in tally; the week list arrives already filled from projects the person follows
- `search.scope` on s5: tally's field already says Search tasks and there is only one thing to search
- `table.mobile-labels` on s33: u2-mobile shows tally's four columns keep their header and fit without sideways scroll
- `form.paste-friendly` on s41: the run found no paste blocking on tally's fields; the code field's paste is covered by the form.otp adopt
- `kbd.shortcut-hints` on s0: tally's only shortcut is ?, and the Account menu already shows it next to 'Keyboard shortcuts' with a #keys dialog; the measured shortcut_help=false looks like a miss of that dialog
- `kbd.layout-aware` on s0: tally's one shortcut is ?, a character the run did not see bound by key code; nothing shows it fails on other layouts

**cost-exceeds-gain**
- `type.tracking-by-size` on s12: tally has no uppercase labels and its headings are short; per-face tracking tuning buys little on a utilitarian task tool
- `type.stable-weight` on s10: tally's sidebar nav bolds the current page but is a vertical list with one item per line, so the weight change pushes nothing; the filter tabs s9 already use a sliding indicator
- `list.empty-transition` on s16: tally's week list holds a handful of tasks and empties rarely; a sequenced empty-state entrance would be motion for a moment almost nobody sees
- `motion.stage-focus-dim` on s20: the shortcuts list is a read-only reference in tally; a fading scrim adds motion to a dialog opened and closed in seconds
- `overlay.search-expand` on s5: tally already shows Search tasks as a full field in the header on desktop and mobile; collapsing it to a button would hide a field that fits
- `start.contextual-tips` on s0: tally has four screens with one obvious action each (add, tick, read totals, ask); tips would explain what the labels already say to daily users
- `search.autocomplete` on s5: Search tasks in tally filters a week's list of a handful of tasks; suggestions would cover rows already visible
- `search.recents` on s5: searches in tally's short weekly task list are one-off and cheap to retype
- `search.typo-tolerance` on s5: a fuzzy ranker is heavy for tally's list of a few task titles a person wrote themselves this week
- `list.keyboard-navigation` on s16: tally's week list is short and pointer-first; Tab already reaches each checkbox and Delete, and a roving cursor adds a model to learn for a few rows
- `table.columns-persisted` on s33: tally's table has four columns that all fit at 375 px (u2-mobile); nothing needs hiding
- `table.density-toggle` on s33: tally has one 30-row table; a product-wide density setting is ceremony for it
- `table.paging-model` on s33: 30 projects load in one request in tally; paging would split a list people scan whole
- `undo.tiered-guard` on s3: tally has one destructive action, deleting a task, which Undo covers; there is no serious or catastrophic tier to class
- `undo.soft-delete` on s3: a Trash view is a second screen for tally's short-lived weekly tasks; immediate Undo covers the mistakes that happen
- `status.offline-queue` on s0: tally is a desk tool for a small team's week; an outbox and sync layer is a large build for the rare offline tick
- `kbd.command-palette` on s0: tally has four destinations in an always-visible sidebar and one shortcut; a palette would list less than the sidebar already shows
- `kbd.single-key-off-switch` on s0: with one single-key shortcut in tally a settings toggle is ceremony; the needed part, that ? never fires while typing in New task or Search, is a WCAG 2.1.4 check for loupe
- `load.wait-ladder` on s23: tally's 1.5 s whole-list loads are already answered by the skeleton adopt on s23 and s35; a written ladder adds nothing for two loaders
- `nav.recents-pins` on s0: tally has four screens, all in the sidebar; recents would repeat them

**conflict**
- `overlay.anchor-positioning` on s19: tally's Account menu already opens origin-aware from its trigger; CSS flip would not move transform-origin and the menu sits in the top-right with no edge cases to solve
- `gesture.hold-to-confirm` on s3: deleting a tally task becomes undoable under list.remove-collapse-undo, so it is not irreversible and needs no hold
- `load.optimistic` on s25: for tally's Add task the busy-in-place pending state was adopted; an optimistic row with a server-assigned id would need rollback for little gain at this list size

**native-does-it**
- `overlay.find-in-page-collapsed` on s18: tally's Activity disclosure is a native details element, whose text find-in-page already matches; the filter tabs s9 filter one list and have no hidden panels
- `overlay.back-closes` on s20: tally's shortcuts panel is a modal dialog element, which Android back already closes through the close watcher, and it is not a full-screen overlay anyone deep-links

**better-removed**
- `surface.image-edge-outline` on s15: the spring-offsite photo on tally's Tasks screen is taller than the whole task list on desktop and does nothing for ticking off this week's tasks; it should leave the screen rather than get a hairline
- `load.reserve-space` on s15: the only image in tally is the offsite photo on the Tasks screen, which this review proposes removing; sizing it is moot unless the owner keeps it
- `load.blur-up` on s15: the offsite photo is the only image in tally and this review proposes removing it from the Tasks screen

**frequency**
- `feedback.confirm-on-control` on s2: on tally's frequent Add task button the new row appearing in the list is the confirmation; a Saved label on top would be repeated noise
- `motion.top-layer-enter-exit` on s20: tally's Keyboard shortcuts dialog is reached by the ? key; keyboard-opened surfaces take no motion under the gate

**register**
- `feedback.number-roll` on s13: tally is a utilitarian hours tool and Open hours changes every time a task is ticked; rolling digits would decorate a value people read, not celebrate
- `gesture.slide-to-confirm` on s3: a slide track on each row of tally's pointer-first task list is a touch-wallet gesture out of place in a utilitarian tool

**no-surface**
- `ai.stick-to-bottom` on s55: tally's assistant is one question and one answer box, not a growing chat log, so there is no scroll position to follow
- `ai.reasoning-disclosure` on s55: tally's Ask about your week returns a plain answer with no reasoning trace to disclose
- `table.saved-views` on s33: tally's Projects table has no filters, sort or column choices to save
- `table.inline-edit` on s33: hours and cost in tally's Projects table are rolled up from logged tasks; editing a total in place would contradict its source
- `form.smart-defaults` on s8: tally's new-task form has one field, the title, with no project, hours or assignee to default
- `load.optimistic` on s47: saving tally's account settings (email, authenticator code) is not a likely-to-succeed toggle; it should wait for the server

**withdrawn**
- `feedback.anti-flicker-guard` on s23: tied to tally's task list load
- `list.remove-collapse-undo` on s16: tally task delete
- `surface.scrollability-hints` on s34: tally's 10-row table box
- `overlay.message-routing` on s21: tally's Tasks error

**refuted**
- `type.tabular-nums` on s13: 'Open hours: 5.25' is the last thing on its line with nothing to its right, so a width change moves nothing visible, and if p1's tabular-nums goes in as an app-wide rule this value is covered anyway.
- `load.stale-while-revalidate` on s23: It duplicates p13 on the same load, and caching and reconciling stale rows for a list that is mostly toggled and deleted costs more and risks showing wrong done states for little gain over a matched skeleton.

## Ruled out by profile

- `fl.magnetic-button`: needs register!=utilitarian
- `fl.particle-burst`: needs register!=utilitarian

## Scouted this run

Skipped: --offline.

## Fix first

- u3 #email · public/settings.html:23: personal-data field with no autocomplete token (WCAG 1.3.5). A defect, not an upgrade: run loupe for the full defect review.
- u3 #code · public/settings.html:25: personal-data field with no autocomplete token (WCAG 1.3.5). A defect, not an upgrade: run loupe for the full defect review.
- Motion with no prefers-reduced-motion handling (WCAG 2.3.3). A defect, not an upgrade: run loupe for the full defect review.

## Worth checking

- `type.hierarchy-roles`: every tally screen shows one bold h1 over plainly smaller body text and only Projects adds a second level (Totals); the screenshots show no stack of competing roles to fix
- `type.line-height-by-size`: the three-line tally Tasks headline on mobile (u1-mobile) already sets tight and reads as one block; no crowded paragraphs exist in this list-and-table app
- `type.text-box-trim`: tally's buttons (Add task, Delete, Save changes) look optically centred in the screenshots in the system face; there is no misaligned label to correct
- `ai.smooth-stream`: the run did not capture how tally's assistant answer arrives (u4 shows an empty answer box), so there is no measured cadence problem to fix
- `list.partial-update`: tally's All/Open/Done filter was not measured loading anything; the four-row list swaps locally with nothing to dim
- `surface.scrollability-hints`: tally's Activity feed holds two short lines in the capture, so there is nothing hidden to hint at
- `start.sample-data`: the run saw no new-workspace path in tally; the week list arrives already filled from projects the person follows
- `search.scope`: tally's field already says Search tasks and there is only one thing to search
- `table.mobile-labels`: u2-mobile shows tally's four columns keep their header and fit without sideways scroll
- `form.paste-friendly`: the run found no paste blocking on tally's fields; the code field's paste is covered by the form.otp adopt
- `kbd.shortcut-hints`: tally's only shortcut is ?, and the Account menu already shows it next to 'Keyboard shortcuts' with a #keys dialog; the measured shortcut_help=false looks like a miss of that dialog
- `kbd.layout-aware`: tally's one shortcut is ?, a character the run did not see bound by key code; nothing shows it fails on other layouts

## Coverage

- Screens: u1 http://127.0.0.1:4901/index.html (driven), u2 http://127.0.0.1:4901/projects.html (driven), u3 http://127.0.0.1:4901/settings.html (driven), u4 http://127.0.0.1:4901/assistant.html (driven), u5 http://127.0.0.1:4901/index.html?filter=all (driven), u6 http://127.0.0.1:4901/index.html?filter=open (driven), u7 http://127.0.0.1:4901/index.html?filter=done (driven)
- Packets answered: 6; skipped: signature: no candidates
- Changed by the reviewer: s7 frequency occasional → frequent (ticking a task done on the tally Tasks list is the action a daily user repeats many times a week); s8 frequency occasional → frequent (adding tasks to the tally week list happens several times a day for the people who use it); s2 frequency occasional → frequent (the Add task button in tally is the submit of the frequent new-task form s8); profile register balanced → utilitarian (set in the profile step)
- Assumptions: No README or .burnish.md: purpose and audience are inferred from page titles (Tasks, Projects and the hours logged against them, Ask about your week) and table owners. Register set to utilitarian rather than balanced: tally is a dense hours-and-tasks tool with plain styling and one accent green; nothing on screen asks for expressive flourishes. u5, u6 and u7 are the same Tasks screen under ?filter=all/open/done; their surfaces mirror u1 and are not re-judged separately. Nobody was available to answer profile questions; the review proceeds on these assumptions.
- Scouting: skipped (--offline). Refute pass: {"stands":20,"falls":2,"unsure":2}.
- Requests held and aborted while probing: 9

## Offer

- Build first: list.no-dead-zones (s16). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
