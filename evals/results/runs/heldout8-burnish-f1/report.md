# burnish report: Set up your workshop · Freewheel Cycle Works

Reviewed 2026-12-21 · 7 screen(s) · 193 surfaces · burnish 1

## Where it stands

*15 surface(s) were stated by the reviewer, not detected.*

Freewheel Cycle Works is a utilitarian counter tool whose core verbs are booking in a bike and moving a job's status. The biggest gaps are flow, not polish: every third job fails to open because the supplier stock call takes the whole page down, a status change waits on a full reload, a 16-field setup blocks the first booking, and the assistant writes notes onto job records without asking. Smaller fixes cover the Enter-sends customer SMS box, losing board filters on Back, the booking form not showing the new job number, and dates printed as raw ISO. No motion or signature work is proposed.

Already there: 1 foundation, 1 feel, 6 flow, 0 signature.

First three moves: **i18n.locale-format** (s188); **layout.anchor-offset** (s0); **layout.input-capability-queries** (s0).

## House rules

- **motion.** Freewheel is a utilitarian counter tool: no motion on status, board or job controls; remove replayed animation (the assistant's word replay) rather than tune it. *(from p8, r58, r44, r55)*
- **feedback and messages.** Errors and confirmations sit next to the control that caused them and name the job number; no alert(), and a success the counter must copy (a new job number) stays on screen until the next action. *(from p6, p21, p5, r47)* Check this rule: p5 fell in the refute pass.
- **forms.** Ask only what the next task needs, preset what the browser knows, and never let Enter send anything to a customer. *(from p14, p11, p12, r60, r40)*
- **lists and data.** Job and parts lists keep their order and their labels: Undo restores in place, narrow screens stack with labels, an empty search names the filter that emptied it. *(from p7, p13, p15, r49, r52)*
- **navigation and state.** Board filters live in the URL and job numbers anywhere in the app are links to the job. *(from p23, p18, r43)*
- **loading.** A slow or failing secondary call (supplier stock) never blanks the job; it fails in its own column with Retry, and status changes paint from the choice, not the reload. *(from p22, p21, r57, r45)*
- **keyboard.** No shortcuts beyond Cmd/Ctrl+Enter to send a customer message; the counter is mouse and touch. *(from p12)*
- **emphasis.** The assistant leads with the answer; reasoning and tool results are one click away, and anything it writes to a job or a customer is marked and approved first. *(from p10, p16, p17, p19)* Check this rule: p19 fell in the refute pass.

## Roadmap

### 1. Dates, numbers and money formatted for the reader's locale · adopt
- What: `i18n.locale-format`, form `intl-formatters` [none]
- Where: [public/index.html:30](public/index.html#L30)
- Because: Freewheel lets the shop pick a time zone and currency (Europe to Auckland) yet the job page prints raw ISO '2026-12-17', the board hard-codes ' Dec' after the day, message times are ISO with a T stripped, and money() pins en-GB; one formatter from the shop's settings fixes all four.
- Evidence: p.traits, p.audience
- Cost: effort S; a11y: 3.1.1 lang stays en; risk: promised dates are date-only strings; format them without a time-zone shift
- Grade: V · tier foundation · refute: stands
- Verify: With settings currency USD and time zone America/New_York, job.html shows 'Wed 17 Dec' style dates and $ prices; jobs.html due dates no longer contain a hard-coded 'Dec'.

### 2. Anchors and focus clear the sticky header · adopt
- What: `layout.anchor-offset`, form `scroll-padding` [none]
- Where: [public/app.css:1](public/app.css#L1) (product)
- Because: Freewheel's handbook TOC links (#booking-in, #torque, #brakes) and Tab focus scroll targets to the top edge, under the sticky .top header, so a mechanic jumping to Torque settings lands with the heading hidden.
- Evidence: s0.anchor_offset, s24.sticky, p.purpose
- Cost: effort S; a11y: 2.4.11 improved; risk: header height changes at 720px when the nav wraps; measure or use the larger value
- Grade: V · tier foundation · refute: stands
- Verify: Open handbook.html#torque on desktop and at 375px: the Torque settings h2 sits fully below the header.

### 3. Hover styles keyed to input, not width · adopt
- What: `layout.input-capability-queries`, form `gated-hover` [none]
- Where: [public/app.css:59](public/app.css#L59) (product)
- Because: Freewheel is used on workshop phones as an installed PWA; its four ungated :hover rules (nav links, buttons, job rows) leave the tapped job row and nav item shaded after Back.
- Evidence: s0.hover_rules, s0.hover_gated, p.input
- Cost: effort S; a11y: none; focus styles stay outside the query; risk: low
- Grade: V · tier foundation · refute: stands
- Verify: Emulate a touch phone, tap a job row then go Back: the row has no grey hover fill.

### 4. Even word cadence for streamed text · adopt
- What: `ai.smooth-stream`, form `as-arrives` [none]
- Where: [public/assistant.html:51](public/assistant.html#L51)
- Because: Freewheel's assistant receives the whole reply at once, then replays the reasoning three words per 40 ms and the tool lines 250 ms apart before showing the answer, so a mechanic waits seconds longer for 'job 1050 is in the stand'. Render it as it arrives.
- Evidence: p.audience
- Cost: effort S; a11y: aria-live region gets one write instead of dozens; risk: none
- Grade: V · tier feel · refute: stands
- Verify: Ask 'Which jobs are ready to collect?': the answer appears in the same frame the response lands.

### 5. Reasoning open while thinking, collapsed after · adopt
- What: `ai.reasoning-disclosure`, form `label-only` [none]
- Where: [public/assistant.html:51](public/assistant.html#L51)
- Because: Freewheel's assistant prints its reasoning in full above every answer, so a mechanic asking which bikes are ready reads three sentences of 'I should look it up' first; a collapsed 'Reasoning' line keeps it one click away.
- Evidence: p.audience, p.frequency
- Cost: effort S; a11y: native details/summary; risk: none
- Grade: V · tier feel · depends on ai.smooth-stream · refute: stands
- Verify: Ask any question: the answer is the first expanded text in the reply; Reasoning opens on click.

### 6. Removed rows collapse, Undo restores in place · adapt
- What: `list.remove-collapse-undo`, form `instant-undo` [none], adapted: Removing a part from Freewheel's parts table drops the row at once and keeps the existing 6 s Undo toast; Undo re-inserts the part at its old index instead of appending it, and a failed DELETE puts the row back with an inline error.
- Where: [public/job.html:138](public/job.html#L138)
- Because: Freewheel's parts table already has the Undo toast, but Undo appends the part at the bottom and a failed DELETE throws silently, so the mechanic's parts list reorders or lies about what is on the job.
- Evidence: p.frequency
- Cost: effort S; a11y: focus moves to the next Remove or the Undo button; risk: server assigns a new part id on re-add
- Grade: S · tier feel · refute: stands
- Verify: Remove the first of two parts on job 1041, press Undo: it returns as the first row. Block DELETE in devtools: the row stays and an error shows.

### 7. Follow the stream only while at the bottom · adopt
- What: `ai.stick-to-bottom`, form `anchor-question` [none]
- Where: [public/assistant.html:51](public/assistant.html#L51)
- Because: Freewheel's assistant calls scrollIntoView on the answer box twice per reply, pulling the page down even when the mechanic has scrolled up to reread an earlier stock check; anchoring the new question at the top and letting the answer grow below keeps the reader where they are.
- Evidence: p.purpose
- Cost: effort S; a11y: none; risk: sticky ask bar must not cover the question
- Grade: C · tier feel · support: `overflow-anchor` is Baseline newly available (Safari since 2026-09-14), checked 2026-12-20 on webstatus.dev; fallback: script-driven pinnin · refute: stands
- Verify: Ask two questions, scroll up to the first answer, ask a third: the page does not jump until the third question is sent, then shows it at the top.

### 8. Degrade by region, not by page · adopt
- What: `load.degraded-partial`, form `region-error` [none]
- Where: [public/job.html:40](public/job.html#L40) (product)
- Because: Freewheel's job page loads job, messages and supplier stock in one Promise.all, and the stock service returns 503 for every third job (1041, 1044, …), so those jobs open as 'Couldn't open this job' though the job and its messages loaded fine. Render the job and messages, and show the Supplier column as 'Stock check failed · Retry'.
- Evidence: p.purpose
- Cost: effort S; a11y: retry button named 'Retry stock check'; risk: partsRows must handle stock undefined
- Grade: V · tier flow · refute: stands
- Verify: Open job.html?id=1041 (stock 503): job, parts, notes and messages show; the Supplier cells say the check failed with Retry.

### 9. Optimistic update with visible rollback · adopt
- What: `load.optimistic`, form `local-optimistic` [none]
- Where: [public/job.html:131](public/job.html#L131)
- Because: Moving a job between Booked in, In the stand, Waiting on parts and Ready to collect is what Freewheel's mechanics do most on the job page, and today Update reloads the whole job including the 1.6 s stock call before the pill changes; the server returns the new status at once, so set the pill from the choice and roll back with an inline error and Retry if the POST fails (replacing alert()).
- Evidence: p.core_verbs, p.frequency
- Cost: effort S; a11y: 4.1.3 status change announced; error role=alert by the select; risk: Collected leaves the board; keep the job page open with the new pill
- Grade: C · tier flow · refute: stands
- Verify: On job.html?id=1050 choose Ready to collect and Update: the pill changes in the same frame with no 'Loading job…'. Block the POST: the pill returns to the old status with an inline error and Retry.

### 10. Defaults so setup can wait · adopt
- What: `start.defaults-postpone`, form `ask-at-first-need` [none]
- Where: [public/app.js:15](public/app.js#L15) (product)
- Because: Freewheel redirects every page to a 16-field all-required setup (SMS sender, invoice prefix, tax rate, free storage days, tyre pressure units) before the counter can book in one bike, yet nothing in the app reads most of those fields today; ask shop name up front, detect time zone and currency, and ask the rest when the feature that uses it is first opened.
- Evidence: p.audience, p.purpose, p.frequency
- Cost: effort M; a11y: none; risk: settings consumers must handle missing values with defaults
- Grade: R · tier flow · depends on form.smart-defaults · refute: stands
- Verify: Clear localStorage and open index.html: setup asks for shop name only (time zone and currency preset), and Book in works right after.

### 11. Plan first, approve consequential actions · adopt
- What: `ai.plan-approve`, form `approve-per-action` [none]
- Where: [public/assistant.html:51](public/assistant.html#L51)
- Because: Freewheel's assistant files notes straight onto job records from a free-text guess at what the note should be (file_note), with no preview; a note on the wrong job, or one parsed from the wrong half of the sentence, lands on a customer's record unseen. Pause at file_note with the job number and note text and Approve or Edit.
- Evidence: p.traits, p.audience
- Cost: effort M; a11y: focus moves to the approval card; buttons named with the job; risk: server must split file_note into propose and commit
- Grade: C · tier flow · refute: stands
- Verify: Ask 'note on 1052: rear hub has play': a card shows job 1052 and the note; job 1052's notes change only after Approve.

### 12. Enter submits, multi-line uses Cmd/Ctrl+Enter · adopt
- What: `form.textarea-submit`, form `cmd-enter` [none]
- Where: [public/job.html:123](public/job.html#L123)
- Because: Freewheel's message box on the job page sends a text to the customer on every Enter and cannot hold a newline, so a mechanic who presses Enter to start a second line sends half a message to a paying customer. SMS to customers is not chat; Cmd/Ctrl+Enter to send with a hint beside Send.
- Evidence: p.input, p.purpose
- Cost: effort S; a11y: hint text next to Send; button remains the main path; risk: staff used to Enter-sends need the hint
- Grade: C · tier flow · refute: stands
- Verify: On job.html type a line, press Enter: a newline appears and nothing is sent. Cmd/Ctrl+Enter sends.

### 13. The URL holds the view state · adopt
- What: `nav.url-as-state`, form `replace-debounced` [none]
- Where: [public/jobs.html:66](public/jobs.html#L66)
- Because: Freewheel's board search and status filter live only in the inputs, so opening a job from 'Waiting on parts' and pressing Back shows all open jobs again; the counter repeats this lookup all day.
- Evidence: p.frequency, p.traits
- Cost: effort S; a11y: none; risk: low
- Grade: V · tier flow · refute: stands
- Verify: Filter to Waiting on parts, search 'Trek', open a job, press Back: the filter and query are still applied and the URL holds ?status=&q=.

### 14. Zero-result recovery · adopt
- What: `search.zero-results`, form `relax-filters` [none]
- Where: [public/jobs.html:57](public/jobs.html#L57)
- Because: Freewheel's board says only 'No jobs match.' when a search combines with a status filter, and the API silently excludes Collected jobs, so a customer asking about a bike they picked up last week gets nothing; name the active status filter with a Clear, and say collected jobs are not shown.
- Evidence: p.purpose, p.audience
- Cost: effort S; a11y: 4.1.3 result count in a status region; risk: low
- Grade: R · tier flow · refute: stands
- Verify: Search 'Nadia' with status Ready to collect: the empty state names the filter and clearing it shows her jobs.

### 15. Defaults chosen for the user · adopt
- What: `form.smart-defaults`, form `context-default` [none]
- Where: [public/setup.html:25](public/setup.html#L25) (u1 #setup-form)
- Because: Freewheel's setup makes a UK bike shop pick Europe/London and Pound sterling from blank 'Choose…' selects, plus km and psi radios with nothing checked; the browser already knows the time zone and locale.
- Evidence: p.purpose, p.frequency
- Cost: effort S; a11y: none; risk: a time zone not in the list falls back to the blank option
- Grade: V · tier flow · refute: stands
- Verify: Open setup.html with a UK browser locale: time zone Europe/London, currency GBP, Kilometres and psi are preselected and editable.

### 16. Tool calls as stateful inline cards · adopt
- What: `ai.tool-call-card`, form `one-line` [none]
- Where: [public/assistant.html:51](public/assistant.html#L51)
- Because: Freewheel's assistant prints 'Called check_stock' with no outcome, though the reply already carries each step's result; one line per step with what it found ('Checked stock for 1046 · chain out, 5 working days') lets the mechanic see what was looked up and what was written.
- Evidence: p.audience, p.purpose
- Cost: effort S; a11y: details/summary per step; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Ask 'Check stock for job 1046': the step line names the job and the out-of-stock part.

### 17. Inline citations to the source passage · adapt
- What: `ai.citations`, form `sources-list` [none], adapted: Every job number in a Freewheel assistant answer becomes a link to job.html?id=, the record the answer was read from.
- Where: [public/assistant.html:51](public/assistant.html#L51)
- Because: Freewheel's assistant answers list job numbers ('1043 Ben Aldridge, Trek FX 3') as plain text, so checking or acting on one means retyping it into the board search.
- Evidence: p.purpose, p.traits
- Cost: effort S; a11y: link text includes the job number and customer; risk: none
- Grade: C · tier flow · support: Scroll to Text Fragment (`#:~:text=`) is Baseline newly available (2024-10-01), checked 2026-12-20 on webstatus.dev; fallback: open the page · refute: stands
- Verify: Ask 'Which jobs are ready to collect?': each listed job number opens its job page.

### 18. Tables keep their labels on narrow screens · adopt
- What: `table.mobile-labels`, form `stacked-labelled` [none]
- Where: [public/job.html:110](public/job.html#L110)
- Because: Freewheel's parts table keeps a 540 px min-width, so on a workshop phone the Supplier, Price and Remove columns scroll off to the right; stacking each part with its labels keeps stock and price in view.
- Evidence: p.platforms, p.input
- Cost: effort S; a11y: 1.3.1 keep table semantics; labels via data-label pseudo content hidden from AT duplication; risk: tfoot totals need the same treatment
- Grade: C · tier flow · refute: stands
- Verify: At 375 px on job.html?id=1041 every part shows SKU, Part, Supplier, Price and Remove without horizontal scroll.

### 19. Activity and version history · adopt
- What: `status.activity-history`, form `record-timeline` [none]
- Where: [public/job.html:95](public/job.html#L95) (product)
- Because: Freewheel's server already logs every booking and status change to the activity list, but only Today shows it, mixed across all jobs; a mechanic asked 'when did my bike go to waiting on parts?' has no per-job answer.
- Evidence: p.traits, p.audience
- Cost: effort M; a11y: ordered list with time elements; risk: activity entries need a job id field
- Grade: C · tier flow · refute: stands
- Verify: Move job 1050 to Waiting on parts then Ready: its job page lists both changes with times.

### 20. Numbers shown with what they compare to · adapt
- What: `viz.comparison-context`, form `vs-target` [none], adapted: Freewheel's Takings tile names its period ('this week'), and Turnaround shows the shop's standard turnaround beside it ('3.4 days · standard 3').
- Where: [public/index.html:30](public/index.html#L30)
- Because: Freewheel's Takings tile shows the week's total under the bare label 'Takings' on a screen titled Today, and Turnaround 3.4 days has nothing to compare to though setup asks for the standard turnaround.
- Evidence: p.purpose, p.audience
- Cost: effort S; a11y: comparison in text, not colour alone; risk: standard turnaround may be unset if setup is postponed
- Grade: V · tier flow · refute: stands
- Verify: index.html Takings reads 'this week'; Turnaround shows the standard value from settings.

### 21. Count on the app icon · adopt
- What: `pwa.badging`, form `count` [none]
- Where: [public/app.js:62](public/app.js#L62) (product)
- Because: Freewheel already polls unread customer replies every 30 s for the Jobs nav count; on the installed workshop app the same number on the icon tells staff a customer has replied while the app is in the background.
- Evidence: p.traits, p.frequency
- Cost: effort S; a11y: badge duplicates the in-app count, never the only signal; risk: only while a page is open; no push
- Grade: V · tier flow · support: limited (Chrome 81 and Edge 81 on desktop, Safari 17, Safari iOS 16.4 for Home Screen web apps; not Firefox, not Android), checked 2026-12-2 · refute: stands
- Verify: Install the app, with 5 unread replies the icon shows 5; open job 1041 and it drops to 4 on the next poll.

## Off catalogue

### 1. After a successful Book in, a status line under the booking form names the new j · adapt
- What: After a successful Book in, a status line under the booking form names the new job number with links to open the job and print its tag., adapted: Freewheel's booking form keeps the reset but adds 'Job 1064 booked in · Open · Print tag' in a role=status line until the next booking.
- Where: [public/jobs.html:31](public/jobs.html#L31)
- Because: After Book in, Freewheel's booking form simply resets and the new job appears somewhere in the board; the counter person needs the new job number to write on the tag and read back to the customer, so the confirmation should name it.
- Evidence: p.frequency, p.purpose
- Cost: effort S; a11y: 4.1.3 status region announces 'Job 1064 booked in'; risk: low
- Grade: J · tier feel · refute: stands
- Verify: Book in a bike on jobs.html: a status line by the button reads 'Job 1064 booked in' with Open job and Print tag links.

- Avoid when: Toasts that vanish before the number is copied onto the tag; confirming on forms whose result is already on screen.

## Already there

- `surface.color-scheme` on s0 (s0.color_scheme)
- `motion.theme-switch` on s1 (s1.transition)
- `form.submit-stays-enabled` on s23 (s23.disabled_until_valid)
- `form.autocomplete-tokens` on s4 (s4.autocomplete_missing)
- `form.name-fields` on s5 (s5.autocomplete_missing)
- `ai.prompt-suggestions` on s186 (v20)
- `undo.instead-of-confirm` on s184 (v11)
- `nav.recents-pins` on s0 (v31)

## Considered and rejected

**evidence-thin**
- `type.hierarchy-roles` on s25: Freewheel's screens already split roles by token: h1 2rem/700, h2 1.375rem, uppercase .label at 0.75rem and muted .lede; the setup screenshot reads headline, group legend, field label in order.
- `type.line-height-by-size` on s25: app.css already steps Freewheel's leading: h1 1.2, h2 1.3, body 1.5, stat values 1.1; nothing inherits body leading.
- `type.three-text-levels` on s26: Freewheel's job rows already split primary (customer) from metadata (bike, work, due date) with --text and --muted; no third level competes in the board or the Today panels.
- `type.balance-pretty` on s25: Freewheel's headings are one-line labels (Jobs on the board, Job 1046: bike) and handbook prose is already capped at 68ch; no orphaned last lines show in the screenshots.
- `type.text-box-trim` on s1: Freewheel's buttons use system-ui with balanced metrics and min-height 2.5rem; the screenshots show Dark theme and Finish setup labels centred.
- `layout.optical-alignment` on s27: Freewheel's only icon is the bicycle logo beside the brand name; there are no icon buttons or asymmetric glyphs to nudge.
- `surface.alpha-borders` on s28: Freewheel's panels and fieldsets sit on one flat warm --bg with an opaque --line border per theme; there are no tinted sections or images under the borders.
- `surface.theme-color-chrome` on s0: Freewheel's theme-color is its brand rust #b4461b and its light header is white, so the Fit (a non-white header the chrome should blend with) does not hold; the orange title bar in the installed app reads as the shop's brand.
- `surface.overscroll-canvas-match` on s0: Freewheel's header (--surface #fff) and page (--bg #f6f4ef) differ by a few percent lightness; an overscroll band is barely visible and the counter machine is mostly mouse-driven.
- `list.no-dead-zones` on s181: Freewheel's job rows are full-width anchors with padding and a shared border-top, no margin gap between them; the whole row is already the hit area.
- `feedback.anti-flicker-guard` on s192: Freewheel's job page shows a plain 'Loading job…' line once per open, and the board keeps its old rows while a search runs; nothing flashes. The real delay on the job page is the stock call, handled under load.degraded-partial.
- `feedback.anti-flicker-guard` on s177: Freewheel's bike tag page shows an ellipsis then the job number; it is opened once before printing and nothing flickers.
- `feedback.confirm-on-control` on s2: Freewheel's Finish setup navigates straight to Today on success, so a check on the button would never be seen.
- `feedback.number-roll` on s188: Freewheel's Today tiles load once per visit and are not refreshed in place, so there is no in-place change for digits to roll through.
- `list.swipe-actions` on s183: Freewheel's parts table is a short priced table with a visible Remove per row, used at the counter by mouse; nobody triages parts by swiping.
- `list.swipe-actions` on s181: Freewheel's board rows open a job; there is no per-row action that a swipe would shortcut.
- `list.empty-transition` on s181: Freewheel's board empties only through a search or status filter, and 'No jobs match.' already replaces the rows at once.
- `list.partial-update` on s181: Freewheel's board already updates only #job-list on search or status change, keeping the old rows on screen with aria-busy until the new ones arrive.
- `surface.press-elevation` on s2: Freewheel's buttons are flat, bordered and shadowless throughout; there is no elevation for a press to sink from.
- `surface.scroll-edge-shade` on s24: Freewheel's sticky header already carries a permanent 1 px --line border, the hairline form; a shade would add nothing on these flat pages.
- `load.skeleton-layout-true` on s177: Freewheel's bike tag is five short lines opened once before printing.
- `form.draft-recovery-guard` on s23: Freewheel's setup form is a one-time form with no navigation away from it (every page redirects back to it); there is nothing to lose by leaving.
- `form.paste-friendly` on s4: Freewheel's fields block no paste and take no codes or card numbers; shop details paste as typed.
- `table.saved-views` on s185: Freewheel's parts table holds one to three parts per job; there are no views to save.
- `table.frozen-header-id` on s185: Freewheel's parts table is a few rows long and never scrolls vertically.
- `table.columns-persisted` on s185: Freewheel's parts table has five fixed columns, all needed to price a job.
- `table.inline-edit` on s185: Freewheel's parts table has no editable fields in the app today (quantity is fixed at 1, no add-part form); there is no cell to edit in place.
- `table.density-toggle` on s185: Freewheel's parts table is short; density does not limit how much a mechanic sees.
- `table.paging-model` on s185: Freewheel's parts table never exceeds a handful of rows.
- `table.paging-model` on s189: Freewheel's activity feed is a capped 22rem panel of today's events; the server returns at most 30 per poll.
- `start.teaching-empty` on s181: Freewheel's board sits directly under the Book in a bike form, so an empty board already has its create action in view; 'No jobs match.' shows only for filtered searches, handled under search.zero-results.
- `start.sample-data` on s0: Freewheel's records are real customers' bikes; sample jobs would be mixed with real tags and texts at the counter.
- `start.contextual-tips` on s0: Freewheel's screens label their own actions (Book in, Update, Print bike tag, Draft an update) and the handbook covers process; nothing in the code suggests staff get lost.
- `search.autocomplete` on s182: Freewheel's board search already filters the job list live as you type (250 ms debounce), so the results are the suggestions.
- `search.recents` on s182: Freewheel's searches are one-off customer names or job numbers; the Today screen's Recently opened list already covers returning to a job.
- `search.scope` on s182: Freewheel's board search placeholder already names its scope ('Name, bike or job number') and the status select beside it shows the second filter.
- `search.typo-tolerance` on s182: Freewheel's board holds a few dozen open jobs; substring match on name, bike and number already finds them, and no zero-result log exists to build aliases from.
- `ai.streaming-stop` on s186: Freewheel's assistant answers in one 1.4 to 2.6 s response, not a stream; there is no partial answer to keep and a Stop would race the reply.
- `ai.disclosure` on s186: Freewheel's assistant page is titled Workshop assistant and every reply sits in its own answer box; nobody mistakes it for a person.
- `undo.tiered-guard` on s184: Freewheel's only destructive control is removing a part, which is cheap and already undoable.
- `undo.soft-delete` on s184: Freewheel's removed parts can be re-added from the Undo toast; there is no larger object deleted that needs a trash.
- `status.offline-queue` on s0: Freewheel's service worker already keeps the shell readable offline, and nothing in the product shows staff losing connection mid-job; queued writes against a shared board risk silent conflicts.
- `kbd.command-palette` on s0: Freewheel is used by counter staff with mouse and touch, the board search already finds a job by number, and the app has no shortcuts for a palette to teach.
- `load.wait-ladder` on s177: Freewheel's bike tag loads one job in about 300 ms; no indicator is needed.
- `load.optimistic` on s191: Freewheel's Draft an update produces text the app cannot know in advance; there is nothing to show optimistically.
- `load.stale-while-revalidate` on s192: Freewheel's job record is edited by several staff and the assistant; showing a cached status or parts list risks a mechanic acting on stale stock.
- `load.stale-while-revalidate` on s177: Freewheel's tag page is opened once to print and must show current details.
- `nav.back-restores` on s0: Freewheel's pages are plain static HTML with no unload listeners or no-store headers, so the browser's back cache already restores them; the state that is lost is the board filter, handled by nav.url-as-state.
- `nav.peek-split-view` on s193: Freewheel's Recently opened list holds six jobs and each job page is a full working screen (status, parts, messages); a split view would squeeze both on the counter screen.
- `pwa.install` on s0: Freewheel is installed once per shop device; the manifest and service worker already let the browser offer it, and an in-app prompt would only interrupt the counter.
- `pwa.share-target` on s0: Nothing in Freewheel's workflow starts from content shared by another app; bookings are typed at the counter.
- `i18n.language-switch` on s0: Freewheel ships in English only; there is no second language to switch to.
- `overlay.message-routing` on s29: Freewheel already routes form errors inline and uses its single toast only for Undo; the one stray alert() is replaced by the optimistic status rollback.
- `scroll.pull-to-refresh` on s189: Freewheel's activity feed already polls every 15 s and has a Refresh button, the auto-only form; a pull gesture inside a 22rem panel would fight page scroll.
- `trust.export` on s0: Freewheel runs on the shop's own server for one shop; the shop is the data holder, not a customer of a service, so there is no account to export from.

**native-does-it**
- `type.tracking-by-size` on s25: Freewheel sets headings in system-ui, whose SF Display cut already tightens at 32 px; a manual negative value on the Job and Jobs headings would double-count.
- `layout.safe-areas` on s0: Freewheel's viewport meta has no viewport-fit=cover, so the browser already letterboxes the sticky assistant ask bar; env() insets would be 0.
- `form.focus-first-error` on s23: Freewheel's setup submit already calls form.reportValidity(), which focuses the first invalid field and shows the browser's message on it.
- `form.typeable-dates` on s15: Freewheel's only date-like fields are the opening and closing times, native time inputs that accept typed hours and minutes.

**cost-exceeds-gain**
- `form.field-sizing` on s8: The only textarea on this surface is Freewheel's shop address in setup, filled once; three rows already fits a postal address.
- `feedback.press-scale` on s1: Freewheel's buttons already answer within the click: they disable, reload or open a page; a scale on Dark theme and Finish setup adds motion to a utilitarian counter tool without telling the mechanic anything new.
- `form.address-lookup` on s8: Freewheel asks for the shop's own address once at setup; a lookup service is not worth wiring for one entry, and street-address autofill is already set.

**conflict**
- `form.customizable-select` on s9: Freewheel's status, work and setup selects are used on workshop phones, where base-select would drop the OS picker; the plain selects already take the app's border and colours.
- `nav.prerender-on-intent` on s0: Freewheel's job page has a GET side effect: GET /api/jobs/:id clears the job's unread reply flag (server.mjs), so prerendering job links on hover would mark customer replies read before the mechanic opens them.
- `gesture.hold-to-confirm` on s184: Freewheel's part Remove is already reversible through the Undo toast; a hold would slow a recoverable action.
- `gesture.slide-to-confirm` on s184: Freewheel's part Remove is recoverable with Undo and is clicked at a counter with a mouse; a slide track has no place in a table cell.
- `overlay.search-expand` on s182: Freewheel's board search is how the counter finds a customer's bike by name or job number many times a day; it is already an always-visible field and collapsing it into a button would add a click to that lookup.
- `form.one-thing-per-page` on s23: Splitting Freewheel's 16-field setup into 16 pages makes the wall before the first booking longer; the fix is asking fewer questions up front (start.defaults-postpone).

**frequency**
- `nav.cross-document-transitions` on s0: Freewheel's Today, Jobs and job pages are crossed constantly through the day; a crossfade on every navigation adds motion to the most repeated path.

**refuted**
- `type.tabular-nums` on s188: The four .stat tiles are filled once on load and never tick or stack in a column, and the figures that do line up or update (job ids, feed times, price columns) already have font-variant-numeric: tabular-nums in app.css.
- `feedback.instant-pending` on s191: The Draft an update handler already disables the button (cursor: progress, opacity 0.6) the moment it is clicked and re-enables it when the reply lands, so a pending state is already set in the click handler; the proposal only swaps the label.
- `ai.disclosure` on s187: The draft appears only because the person just clicked 'Draft an update', and the proposed label clears on edit, so it never reaches the sent thread or any history; the real unattributed AI output is assistant-filed notes, which this proposal does not touch.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `gesture.keyboard-avoidance`, `surface.hue-consistent-neutrals`, `surface.banding-avoidance`, `type.proximity-grouping`, `layout.container-queries`, `layout.logical-properties`, `feedback.button-to-progress`, `feedback.icon-swap-crossfade`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `start.permission-priming`, `form.save-status`, `form.forgiving-formats`, `table.differences-only`, `load.long-job-survives`, `nav.remember-last-choice`, `overlay.side-panel-over-modal`, `overlay.selection-toolbar`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

**deferred**
- `load.interaction-budget` after load.optimistic: The slow click in Freewheel is the job status Update, which waits on a full reload including the 1.6 s stock call; the fix is the optimistic status update judged under load.optimistic, not a separate budget pass.
- `feedback.instant-pending` after load.optimistic: Freewheel's status Update should change the pill at once; a pending label is only the fallback if the optimistic update is not built.
- `load.skeleton-layout-true` after load.degraded-partial: Freewheel's job page waits on the 1.6 s stock call before showing anything; once job and messages render without it, only the Supplier column waits and a skeleton is not needed for the rest.
- `form.validation-timing` after start.defaults-postpone: Freewheel's setup form is filled once per shop; cutting it to the few fields needed before the first booking matters more than per-field timing on 16 fields that should mostly not be there.
- `status.recoverable-error` after load.optimistic: Freewheel's setup and booking errors are already inline; the gap is the job page's alert() on a failed status change, which the visible rollback of the optimistic status update replaces with an inline message and Retry.
- `load.wait-ladder` after load.degraded-partial: Freewheel's job page waits 1.6 s only because of the supplier stock call; once job and messages render without it, the wait is a per-cell 'Checking…' in the Supplier column, part of that change.

## Ruled out by profile

- `ai.progress-trace`: needs trait:ai
- `ai.regenerate-branch`: needs trait:ai
- `ai.edit-resend`: needs trait:ai
- `ai.uncertainty`: needs trait:ai
- `ai.memory-controls`: needs trait:ai
- `start.checklist`: needs trait:setup
- `list.keyboard-navigation`: needs input:keyboard
- `status.conflict`: needs trait:multi-user
- `fl.magnetic-button`: needs register!=utilitarian

## Scouted this run

Skipped: --offline.

## Fix first

- u1 div:nth-of-type(4) > label:nth-of-type(1) > input: personal-data field with no autocomplete token (WCAG 1.3.5). A defect, not an upgrade: run loupe for the full defect review.
- u2 div:nth-of-type(4) > label:nth-of-type(1) > input: personal-data field with no autocomplete token (WCAG 1.3.5). A defect, not an upgrade: run loupe for the full defect review.
- u3 div:nth-of-type(4) > label:nth-of-type(1) > input: personal-data field with no autocomplete token (WCAG 1.3.5). A defect, not an upgrade: run loupe for the full defect review.
- u4 div:nth-of-type(4) > label:nth-of-type(1) > input: personal-data field with no autocomplete token (WCAG 1.3.5). A defect, not an upgrade: run loupe for the full defect review.
- u5 div:nth-of-type(4) > label:nth-of-type(1) > input: personal-data field with no autocomplete token (WCAG 1.3.5). A defect, not an upgrade: run loupe for the full defect review.
- u6 div:nth-of-type(4) > label:nth-of-type(1) > input: personal-data field with no autocomplete token (WCAG 1.3.5). A defect, not an upgrade: run loupe for the full defect review.
- u7: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.

## Worth checking

- `overlay.message-routing` on s29: presence unknown (toast_errors not measured)
- `overlay.message-routing` on s58: presence unknown (toast_errors not measured)
- `overlay.message-routing` on s87: presence unknown (toast_errors not measured)
- `overlay.message-routing` on s116: presence unknown (toast_errors not measured)
- `overlay.message-routing` on s145: presence unknown (toast_errors not measured)
- `overlay.message-routing` on s174: presence unknown (toast_errors not measured)
- `overlay.message-routing` on s178: presence unknown (toast_errors not measured)
- `status.recoverable-error` on s29: presence unknown (error_generic, error_retry not measured)
- `status.recoverable-error` on s58: presence unknown (error_generic, error_retry not measured)
- `status.recoverable-error` on s87: presence unknown (error_generic, error_retry not measured)
- `status.recoverable-error` on s116: presence unknown (error_generic, error_retry not measured)
- `status.recoverable-error` on s145: presence unknown (error_generic, error_retry not measured)
- `status.recoverable-error` on s174: presence unknown (error_generic, error_retry not measured)
- `type.hierarchy-roles`: Freewheel's screens already split roles by token: h1 2rem/700, h2 1.375rem, uppercase .label at 0.75rem and muted .lede; the setup screenshot reads headline, group legend, field label in order.
- `type.line-height-by-size`: app.css already steps Freewheel's leading: h1 1.2, h2 1.3, body 1.5, stat values 1.1; nothing inherits body leading.
- `type.three-text-levels`: Freewheel's job rows already split primary (customer) from metadata (bike, work, due date) with --text and --muted; no third level competes in the board or the Today panels.
- `type.balance-pretty`: Freewheel's headings are one-line labels (Jobs on the board, Job 1046: bike) and handbook prose is already capped at 68ch; no orphaned last lines show in the screenshots.
- `type.text-box-trim`: Freewheel's buttons use system-ui with balanced metrics and min-height 2.5rem; the screenshots show Dark theme and Finish setup labels centred.
- `layout.optical-alignment`: Freewheel's only icon is the bicycle logo beside the brand name; there are no icon buttons or asymmetric glyphs to nudge.
- `surface.alpha-borders`: Freewheel's panels and fieldsets sit on one flat warm --bg with an opaque --line border per theme; there are no tinted sections or images under the borders.
- `surface.theme-color-chrome`: Freewheel's theme-color is its brand rust #b4461b and its light header is white, so the Fit (a non-white header the chrome should blend with) does not hold; the orange title bar in the installed app reads as the shop's brand.
- `surface.overscroll-canvas-match`: Freewheel's header (--surface #fff) and page (--bg #f6f4ef) differ by a few percent lightness; an overscroll band is barely visible and the counter machine is mostly mouse-driven.
- `list.no-dead-zones`: Freewheel's job rows are full-width anchors with padding and a shared border-top, no margin gap between them; the whole row is already the hit area.
- `feedback.anti-flicker-guard`: Freewheel's job page shows a plain 'Loading job…' line once per open, and the board keeps its old rows while a search runs; nothing flashes. The real delay on the job page is the stock call, handled under load.degraded-partial.
- `feedback.anti-flicker-guard`: Freewheel's bike tag page shows an ellipsis then the job number; it is opened once before printing and nothing flickers.
- `feedback.confirm-on-control`: Freewheel's Finish setup navigates straight to Today on success, so a check on the button would never be seen.
- `feedback.number-roll`: Freewheel's Today tiles load once per visit and are not refreshed in place, so there is no in-place change for digits to roll through.
- `list.swipe-actions`: Freewheel's parts table is a short priced table with a visible Remove per row, used at the counter by mouse; nobody triages parts by swiping.
- `list.swipe-actions`: Freewheel's board rows open a job; there is no per-row action that a swipe would shortcut.
- `list.empty-transition`: Freewheel's board empties only through a search or status filter, and 'No jobs match.' already replaces the rows at once.
- `list.partial-update`: Freewheel's board already updates only #job-list on search or status change, keeping the old rows on screen with aria-busy until the new ones arrive.
- `surface.press-elevation`: Freewheel's buttons are flat, bordered and shadowless throughout; there is no elevation for a press to sink from.
- `surface.scroll-edge-shade`: Freewheel's sticky header already carries a permanent 1 px --line border, the hairline form; a shade would add nothing on these flat pages.
- `load.skeleton-layout-true`: Freewheel's bike tag is five short lines opened once before printing.
- `form.draft-recovery-guard`: Freewheel's setup form is a one-time form with no navigation away from it (every page redirects back to it); there is nothing to lose by leaving.
- `form.paste-friendly`: Freewheel's fields block no paste and take no codes or card numbers; shop details paste as typed.
- `table.saved-views`: Freewheel's parts table holds one to three parts per job; there are no views to save.
- `table.frozen-header-id`: Freewheel's parts table is a few rows long and never scrolls vertically.
- `table.columns-persisted`: Freewheel's parts table has five fixed columns, all needed to price a job.
- `table.inline-edit`: Freewheel's parts table has no editable fields in the app today (quantity is fixed at 1, no add-part form); there is no cell to edit in place.

## Coverage

- Screens: u1 http://127.0.0.1:6101/index.html (driven), u2 http://127.0.0.1:6101/setup.html (driven), u3 http://127.0.0.1:6101/job.html (driven), u4 http://127.0.0.1:6101/jobs.html (driven), u5 http://127.0.0.1:6101/assistant.html (driven), u6 http://127.0.0.1:6101/handbook.html (driven), u7 http://127.0.0.1:6101/tag.html (driven)
- Packets answered: 11; skipped: signature: no candidates
- Changed by the reviewer: nothing
- Assumptions: The crawler had no settings in localStorage, so every screen redirected to setup.html; surfaces for Today, Jobs, Job, Assistant and Handbook were added from source. Purpose and audience come from server.mjs seed data and handbook.html; nobody was asked. Register utilitarian: a shop counter tool used under time pressure. Booking in and moving status are the core verbs: the handbook says every bike is booked in at the counter, and status drives the board and the Ready to collect count.
- Scouting: skipped (--offline). Refute pass: {"stands":22,"falls":3,"unsure":0}.
- Requests held and aborted while probing: 0

## Offer

- Build first: i18n.locale-format (s188). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
