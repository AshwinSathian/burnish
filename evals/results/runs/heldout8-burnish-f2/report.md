# burnish report: Set up your workshop · Freewheel Cycle Works

Reviewed 2026-12-21 · 7 screen(s) · 190 surfaces · burnish 1

## Where it stands

*12 surface(s) were stated by the reviewer, not detected.*

Freewheel Cycle Works is a counter and workshop tool that works, but three things get in the way of its two core jobs. A failed supplier stock call blanks the whole job page (every third job in this build), a sixteen-field setup form gates the first booking, and every status change rebuilds the page behind a 1.6 s stock wait. Fix those first (render the job without stock, default and defer setup, update status in place), then add the missing Add part row and the smaller counter fixes: Shift+Enter in customer texts, the new job number after booking, filters kept in the URL, approval before the assistant writes notes. No motion or flourishes are proposed; the screens were read from source because the crawler was redirected to setup on every page.

Already there: 1 foundation, 2 feel, 6 flow, 0 signature.

First three moves: **i18n.locale-format** (s187); **layout.anchor-offset** (s24); **layout.input-capability-queries** (s0).

## House rules

- **motion.** Freewheel adds no motion: status, parts and bookings are repeated all day, so results appear in the next frame without transitions, and the assistant shows its answer as soon as it arrives rather than replaying it *(from p9, r42, r51, r53)*
- **feedback and messages.** Say the result where the action happened: the new job number beside Book in, errors beside the control that failed with a Retry, never alert(), and Undo that waits for the mechanic instead of timing out *(from p8, p16, p15, r44)*
- **forms.** Ask only what the next booking needs: detect or default shop settings, keep the customer's details free of the staff member's autofill, and let a customer text hold more than one line *(from p17, p12, p14, r55)*
- **lists and data.** The parts table is where a job's price is built: it must add as well as remove, keep labels on a phone, and show supplier stock as a column that can fail on its own *(from p30, p21, p26, r46)*
- **navigation and state.** The board's search and status filter live in the URL, and search can reach collected jobs, so returning from a job or handling a comeback never means re-picking filters *(from p27, p19, p20, r40)*
- **loading.** No page waits on the supplier: the job renders from its own data and stock fills in or fails in its column; status changes show at once and roll back visibly *(from p26, p25, r43)*
- **keyboard.** Enter sends a customer text, Shift+Enter adds a line, and board rows stay plain links reached by Tab; no palette or single-key shortcuts for a sub-fifteen-action tool *(from p14, r56)*
- **emphasis.** Utilitarian register, signature budget 0: the assistant's answer comes first, its reasoning folds away, and its writes to customer-visible notes wait for approval *(from p10, p23, p22)*

## Roadmap

### 1. Dates, numbers and money formatted for the reader's locale · adopt
- What: `i18n.locale-format`, form `intl-formatters` [none]
- Where: [public/index.html:29 #stats](public/index.html:29 #stats)
- Because: Freewheel's Today tiles format takings through money(), which fixes the locale to en-GB even though setup offers US, Australian, NZ and Swedish currencies; the same app builds 'due 14 Dec' on the jobs board by slicing the ISO date and appending a hard-coded 'Dec', and prints raw '2026-12-08' on the job page
- Evidence: p.traits, p.audience
- Cost: effort S; a11y: 3.1.1: dates read as words instead of digit strings; risk: a job promised in January shows 'Dec' today; fixing changes visible strings
- Grade: V · tier foundation · refute: stands
- Verify: Set a job's promised date to 2027-01-05: the board shows 5 Jan, and job.html shows the same format

### 2. Anchors and focus clear the sticky header · adopt
- What: `layout.anchor-offset`, form `scroll-padding` [none]
- Where: u1 header
- Because: Freewheel's handbook has a nine-link contents list jumping to #booking-in, #torque and so on under a sticky header, and no scroll-padding, so each section heading lands under the header
- Evidence: s24.sticky, s0.anchor_offset
- Cost: effort S; a11y: 2.4.11 improved: focused fields also clear the header; risk: header wraps to two rows under 720px, so the offset must cover the taller header
- Grade: V · tier foundation · refute: stands
- Verify: Open handbook.html, click 'Torque settings' in Contents at 1440 and 390 wide: the h2 is fully visible below the header

### 3. Hover styles keyed to input, not width · adopt
- What: `layout.input-capability-queries`, form `gated-hover` [none]
- Where: [public/app.css:54](public/app.css#L54) (product)
- Because: Freewheel is used on phones at the counter and in the workshop, and its four hover rules (nav links, buttons, job rows) stick the --sunk highlight on whatever row was last tapped
- Evidence: s0.hover_gated, s0.hover_rules, p.input
- Cost: effort S; a11y: none; risk: none; pointer users see no change
- Grade: V · tier foundation · refute: stands
- Verify: In device emulation, tap a job row and go back: the row has no grey highlight

### 4. Browser chrome matches the page · adopt
- What: `surface.theme-color-chrome`, form `toggle-sync` [none]
- Where: [public/index.html:7](public/index.html#L7) (product)
- Because: Freewheel ships as an installable PWA with a manual dark theme, but every page sets one static theme-color #b4461b, so the installed window's title bar stays orange over both the white and the dark header; per-scheme tags plus applyTheme() rewriting the tag keep it matched to --surface
- Evidence: s0.theme_color, s0.dark_theme, p.traits
- Cost: effort S; a11y: none; risk: ignored by Firefox; iOS reads the body background instead
- Grade: C · tier foundation · support: meta theme-color limited (Chrome Android 92, Safari 15; no Firefox), checked 2026-12-20 on webstatus.dev; fallback: the browser's default ch · refute: stands
- Verify: Toggle Dark theme on index.html: document.querySelector('meta[name=theme-color]').content equals the computed header background

### 5. Balanced headings, pretty paragraphs · adopt
- What: `type.balance-pretty`, form `prose-pretty` [none]
- Where: [public/assistant.html:15](public/assistant.html#L15) (u1 #main > p)
- Because: The Freewheel setup lede wraps to leave 'required.' alone on its own line in the desktop screenshot; the same .lede class opens every screen (Jobs, Job, Handbook), so text-wrap: pretty on .lede and balance on h1 fixes it everywhere
- Evidence: s26.balanced, s25.balanced
- Cost: effort S; a11y: none; risk: browsers without text-wrap fall back to normal wrapping
- Grade: V · tier foundation · support: text-wrap: pretty limited (Chrome 117, Safari 26, no Firefox); balance widely available; checked 2026-12-20 on webstatus.dev; fallback: norm · refute: stands
- Verify: Open setup.html at 1440 wide: the lede's last line holds more than one word

### 6. Even word cadence for streamed text · adapt
- What: `ai.smooth-stream`, form `as-arrives` [none], adapted: There is no stream: /api/assistant returns the whole answer, and assistant.html then replays the reasoning three words per 40 ms and each tool line 250 ms apart. Render reasoning, tool lines and answer the moment the response lands and delete the replay loop
- Where: [public/assistant.html:52 ask() POST /api/assistant](public/assistant.html:52 ask() POST /api/assistant)
- Because: Freewheel's assistant already makes counter staff wait 1.4 to 2.6 s for the server, then adds a typewriter replay before the answer appears; the block's Avoid names exactly this typewriter-to-look-busy pattern
- Evidence: p.audience, p.frequency
- Cost: effort S; a11y: 2.3.3 improved: no replayed motion; risk: none
- Grade: V · tier feel · refute: stands
- Verify: Ask 'Which jobs are ready to collect?': the answer text is in the DOM within one frame of the /api/assistant response

### 7. Reasoning open while thinking, collapsed after · adopt
- What: `ai.reasoning-disclosure`, form `label-only` [none]
- Where: [public/assistant.html:52 ask() POST /api/assistant](public/assistant.html:52 ask() POST /api/assistant)
- Because: Every Freewheel assistant answer is preceded by an open grey reasoning paragraph ('The question mentions job 1050. I need its current status...') that staff at the counter must read past to reach the answer; collapse it into a details element labelled Reasoning
- Evidence: p.audience, p.frequency
- Cost: effort S; a11y: 4.1.2: native details/summary gives aria-expanded; risk: none
- Grade: V · tier feel · depends on ai.smooth-stream · refute: stands
- Verify: Ask a question: the answer is the first visible text in the reply box and Reasoning opens on click

### 8. Degrade by region, not by page · adopt
- What: `load.degraded-partial`, form `region-error` [none]
- Where: [public/job.html:34](public/job.html#L34) (product)
- Because: Freewheel's job page waits for /api/stock inside one Promise.all, so when the supplier's stock service fails (every third job in this build returns 503) the mechanic sees 'Couldn't open this job' and loses the customer, parts, notes and messages too; render the job and show 'Supplier stock unavailable · Retry' in the Supplier column only
- Evidence: p.purpose, p.audience
- Cost: effort S; a11y: 4.1.3: the column message is text, Retry is a button; risk: the total must not depend on stock; it does not today
- Grade: V · tier flow · refute: stands
- Verify: Open job.html?id=1041 (id divisible by 3): the job, parts and messages show, and the Supplier cells say stock is unavailable with Retry

### 9. Defaults so setup can wait · adopt
- What: `start.defaults-postpone`, form `default-and-skip` [none]
- Where: [public/app.js:13](public/app.js#L13) (product)
- Because: Freewheel redirects every page to a sixteen-field, all-required setup form before staff can book in a single bike, though only the shop name and currency are read anywhere (index.html greeting, money()); detect time zone and currency, default the rest (the handbook already states a three-day turnaround), and ask for labour rate, SMS sender and invoice prefix when the feature that uses them is first reached
- Evidence: p.audience, p.purpose, p.frequency
- Cost: effort M; a11y: none; risk: features that later read a setting must handle it unset
- Grade: R · tier flow · refute: stands
- Verify: Clear localStorage and open jobs.html: the board loads and a bike can be booked in without visiting setup.html

### 10. Optimistic update with visible rollback · adopt
- What: `load.optimistic`, form `local-optimistic` [none]
- Where: [public/job.html:126 #status-save POST /api/jobs/:id/status](public/job.html:126 #status-save POST /api/jobs/:id/status)
- Because: Moving a Freewheel job to In the stand or Ready to collect is the step mechanics repeat all day and the server never rejects it; today Update rebuilds the page and waits 1.6 s on supplier stock, so the pill and select should change at once and revert with an inline Retry if the POST fails
- Evidence: p.core_verbs, p.frequency
- Cost: effort S; a11y: 4.1.3: announce the new status once; announce a rollback; risk: a failed change must visibly revert
- Grade: C · tier flow · refute: stands
- Verify: Change a job to Ready to collect: the pill updates in the same frame; with the server stopped it reverts and shows Retry

### 11. Enter submits, multi-line uses Cmd/Ctrl+Enter · adapt
- What: `form.textarea-submit`, form `enter-sends` [none], adapted: Keep Enter to send, as customers' texts are chat-like, but let Shift+Enter insert a newline, skip sending while e.isComposing, and show 'Enter to send, Shift+Enter for a new line' under the box
- Where: [public/job.html:110 #msg-text](public/job.html:110 #msg-text)
- Because: Freewheel's customer message box on the job page sends on every Enter with preventDefault and no modifier check, so a mechanic cannot write a two-line text (a price breakdown, a list of parts) and a stray Enter sends a half-written message
- Evidence: p.core_verbs, p.input
- Cost: effort S; a11y: 3.3.2: the hint is visible text; risk: none
- Grade: C · tier flow · refute: stands
- Verify: On job.html type a line, press Shift+Enter, type another, press Enter: one message with two lines is sent

### 12. Plan first, approve consequential actions · adopt
- What: `ai.plan-approve`, form `approve-per-action` [none]
- Where: [public/assistant.html:52 ask() POST /api/assistant](public/assistant.html:52 ask() POST /api/assistant)
- Because: Freewheel's assistant appends text to a job's notes (file_note) the moment a question contains 'note', 'log' or 'file', and the handbook says customers read those notes at collection; the note should show with Save note and Discard before it is written
- Evidence: p.traits, p.audience
- Cost: effort M; a11y: focus moves to the approval card; risk: server must split proposing a note from writing it
- Grade: C · tier flow · refute: stands
- Verify: Ask 'note on 1052: rear hub has play': nothing is written to job 1052 until Save note is pressed

### 13. The URL holds the view state · adopt
- What: `nav.url-as-state`, form `replace-debounced` [none]
- Where: [public/jobs.html:53 #job-list with #job-search and #job-status](public/jobs.html:53 #job-list with #job-search and #job-status)
- Because: Freewheel's board loses the Search text and Status filter every time a mechanic opens a job and comes back, so working through 'Waiting on parts' means re-picking the filter after each job; write q and status to the query string with replaceState and read them on load
- Evidence: p.frequency, p.traits
- Cost: effort S; a11y: none; risk: customer names in the URL stay in the counter PC's history, which is the shop's own
- Grade: V · tier flow · refute: unsure
- Verify: Choose Waiting on parts, open a job, press Back: the board still shows Waiting on parts

### 14. Zero-result recovery · adopt
- What: `search.zero-results`, form `relax-filters` [none]
- Where: [public/jobs.html:57 #job-search](public/jobs.html:57 #job-search)
- Because: Freewheel's board shows a bare 'No jobs match.' even when the Status select is what excluded everything; naming the active status with a one-click 'Show all open jobs' saves staff checking two controls while the customer waits
- Evidence: p.purpose, p.audience
- Cost: effort S; a11y: 4.1.3: the message is in the busy list region; risk: none
- Grade: R · tier flow · refute: stands
- Verify: Choose Ready to collect and search a booked-in customer: the empty row names the status and its link clears it

### 15. Search scope made explicit · adopt
- What: `search.scope`, form `here-then-everywhere` [none]
- Where: [public/jobs.html:57 #job-search](public/jobs.html:57 #job-search)
- Because: Freewheel's board search silently covers open jobs only (the API drops Collected), so when a customer comes back with a comeback under the handbook's warranty rules, staff searching their name get 'No jobs match.' with no way to widen to collected jobs
- Evidence: p.audience, p.purpose
- Cost: effort M; a11y: none; risk: needs an include-collected parameter on GET /api/jobs
- Grade: V · tier flow · refute: stands
- Verify: Mark a job Collected, search its customer's name: an 'Include collected jobs' control finds it

### 16. Recoverable error message · adapt
- What: `status.recoverable-error`, form `request-failure` [none], adapted: On tag.html distinguish 'No job with that number' (404) from 'Couldn't reach the shop server' with a Try again button; on job.html replace the status-save alert() with the same inline message beside Update
- Where: u7 body
- Because: Freewheel's bike tag page shows 'No job' for any failure, so a dropped connection reads as a missing job at the moment staff are printing the tag, and the job page reports a failed status change through a blocking alert() with no retry
- Evidence: s178.error_retry, p.audience
- Cost: effort S; a11y: 4.1.3: role=alert on the message; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Stop the server, open tag.html?id=1046: the message says the server could not be reached and offers Try again

### 17. Undo instead of confirm · adapt · rests on a reviewer-stated fact
- What: `undo.instead-of-confirm`, form `undo-message` [none], adapted: Freewheel already removes a part at once with Undo; the change is to keep the Undo until the next action instead of hiding it after 6 s, and restore the part to its original row
- Where: [public/job.html:66 data-remove Remove part](public/job.html:66 data-remove Remove part)
- Because: Freewheel's Remove-part Undo lives in a toast that disappears after six seconds, the case the block's Avoid names; a mechanic answering the customer at the counter misses it
- Evidence: s185.confirm, p.frequency
- Cost: effort S; a11y: 2.2.1: no time limit on Undo; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Remove a part, wait 10 s, press Undo: the part returns in its original row

### 18. Tables keep their labels on narrow screens · adopt
- What: `table.mobile-labels`, form `stacked-labelled` [none]
- Where: [public/job.html:96 #parts-table](public/job.html:96 #parts-table)
- Because: Freewheel's parts table has min-width 540px, so on a phone in the workshop the Price and Remove columns sit off-screen behind a sideways scroll with no cue; stacking each part with its labels keeps price and Remove in view
- Evidence: p.platforms, p.input
- Cost: effort S; a11y: 1.4.10 reflow improved; risk: the tfoot total must stay aligned
- Grade: C · tier flow · refute: stands
- Verify: Open a job at 390 px wide: each part shows SKU, supplier, price and Remove without horizontal scrolling

### 19. Tool calls as stateful inline cards · adopt
- What: `ai.tool-call-card`, form `one-line` [none]
- Where: [public/assistant.html:52 ask() POST /api/assistant](public/assistant.html:52 ask() POST /api/assistant)
- Because: Freewheel's assistant prints 'Called check_stock' and 'Called file_note' with no object or result, though the response already carries them; a line such as 'Checked stock for CH-11S, CS-1132 · 1 out, 5 working days' lets staff see what was looked up and what was written
- Evidence: p.audience, p.purpose
- Cost: effort S; a11y: 4.1.2: details/summary for the expanded result; risk: none
- Grade: V · tier flow · depends on ai.smooth-stream · refute: stands
- Verify: Ask 'Check stock for job 1046': the tool line names the SKUs and stock result

### 20. Inline citations to the source passage · adapt
- What: `ai.citations`, form `inline-marker` [none], adapted: No document sources: the answer's job numbers come from lookup_job and search_jobs results, so each job number in the answer becomes a link to job.html?id=<n>
- Where: [public/assistant.html:52 ask() POST /api/assistant](public/assistant.html:52 ask() POST /api/assistant)
- Because: Freewheel's assistant lists jobs like '• 1043 Sam Okoro, Brompton M6L' as plain text, so staff must retype the number into the board to act on it
- Evidence: p.purpose, p.audience
- Cost: effort S; a11y: link text names the job; risk: only link numbers that came back in tool results
- Grade: C · tier flow · support: Scroll to Text Fragment (`#:~:text=`) is Baseline newly available (2024-10-01), checked 2026-12-20 on webstatus.dev; fallback: open the page · refute: stands
- Verify: Ask 'Which jobs are ready to collect?': each listed job number opens its job page

### 21. Numbers shown with what they compare to · adapt
- What: `viz.comparison-context`, form `vs-target` [none], adapted: Name the period on Takings ('Takings this week') and show turnaround against the shop's own standard turnaround from settings ('3.4 days · standard 3'); no deltas
- Where: [public/index.html:29 #stats](public/index.html:29 #stats)
- Because: Freewheel's Today tile says 'Takings £1,864' without saying over what period, and 'Turnaround 3.4 days' has nothing to read it against, though setup asks for a standard turnaround
- Evidence: p.purpose, p.audience
- Cost: effort S; a11y: none; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Open Today: the Takings label names the week, and turnaround shows the standard from settings beside it

### 22. Count on the app icon · adopt
- What: `pwa.badging`, form `count` [none]
- Where: [public/app.js:61](public/app.js#L61) (product)
- Because: Freewheel already polls /api/inbox every 30 s for unread customer replies and shows the count on the Jobs tab; set the installed app's icon badge to the same count so a reply waiting while the window is behind the till is visible, cleared when it reaches zero
- Evidence: p.traits, p.frequency
- Cost: effort S; a11y: the in-app count stays the accessible source; risk: unsupported on Android Chrome and Firefox; feature-detect
- Grade: V · tier flow · support: limited (Chrome 81 and Edge 81 on desktop, Safari 17, Safari iOS 16.4 for Home Screen web apps; not Firefox, not Android), checked 2026-12-2 · refute: stands
- Verify: Install the app on desktop Chrome with an unread reply: the dock or taskbar icon shows the count, and it clears after opening that job

## Off catalogue

### 1. After a booking succeeds, a status line beside the Book in button names the new  · adopt
- What: After a booking succeeds, a status line beside the Book in button names the new job number and links straight to its printable tag and its job page, adapted: role=status line 'Booked in as job 1064 · Print tag · Open job', replaced on the next booking
- Where: [public/jobs.html:31 #new-job-form](public/jobs.html:31 #new-job-form)
- Because: On Freewheel's Jobs screen the booking form resets and the board reloads, but nothing says which job number the bike got, while the handbook tells staff to hang a printed tag with the job number before the bike leaves the counter
- Evidence: p.purpose, p.core_verbs
- Cost: effort S; a11y: 4.1.3: role=status announces the job number; risk: none; POST /api/jobs already returns the new id
- Grade: J · tier feel · refute: stands
- Verify: Book in a bike on jobs.html: the line names the new job number and Print tag opens tag.html?id=<that id>

- Avoid when: Toasts that vanish before the tag is printed; animated checks on a form used many times a day

### 2. Fields that describe someone other than the person typing carry no personal auto · adopt
- What: Fields that describe someone other than the person typing carry no personal autofill tokens, so the browser does not offer the staff member's own name and number, adapted: On jobs.html set autocomplete="off" (or section-customer tokens) on Customer and Phone in Book in a bike
- Where: [public/jobs.html:31 #new-job-form](public/jobs.html:31 #new-job-form)
- Because: Freewheel's Book in form is about the customer at the counter, yet Customer has autocomplete="name" and Phone autocomplete="tel", so the counter PC offers to fill the mechanic's own name and number into every new job
- Evidence: p.audience, p.core_verbs
- Cost: effort S; a11y: 1.3.5 does not apply to third-party data; risk: none
- Grade: J · tier flow · refute: stands
- Verify: Focus Customer on jobs.html in a browser with saved autofill: no personal suggestion appears

- Avoid when: Removing tokens from fields that really are the user's own (the setup form)

### 3. A job's parts table ends with an add row (SKU or name, price, qty) so parts used · adopt
- What: A job's parts table ends with an add row (SKU or name, price, qty) so parts used on the bike are recorded where the price is built, adapted: An inline form in the table footer posting to the existing POST /api/jobs/:id/parts, then refreshParts()
- Where: [public/job.html:96 #parts-table](public/job.html:96 #parts-table)
- Because: Freewheel's parts table can only remove parts: there is no control anywhere to add one, though the server accepts POST /api/jobs/:id/parts and the total, the handbook's pricing rules and the stock check all depend on the parts list
- Evidence: p.core_verbs, p.purpose
- Cost: effort M; a11y: labelled inputs in the footer row; risk: none
- Grade: J · tier flow · refute: stands
- Verify: On job.html add 'BP-RES Brake pads 14': the row appears, the total rises by £14, and the Supplier column fills

- Avoid when: A separate parts screen or modal for what is one line on the job

## Already there

- `surface.color-scheme` on s0 (s0.color_scheme)
- `feedback.instant-pending` on s180 (p.frequency)
- `motion.theme-switch` on s1 (s1.transition)
- `form.submit-stays-enabled` on s52 (s52.disabled_until_valid)
- `form.autocomplete-tokens` on s5 (s5.autocomplete_missing)
- `form.name-fields` on s5 (s5.autocomplete_missing)
- `ai.prompt-suggestions` on s189 (p.core_verbs)
- `nav.recents-pins` on s0 (p.frequency)
- `scroll.pull-to-refresh` on s188 (p.frequency)

## Considered and rejected

**cost-exceeds-gain**
- `type.hierarchy-roles` on s25: Freewheel's screens already set one size per role (h1 2rem, h2 1.375rem, uppercase 0.75rem .label in app.css); the setup screenshot reads top to bottom without competing headings
- `type.line-height-by-size` on s25: Freewheel's app.css already steps leading by role: h1 1.2, h2 1.3, body 1.5, stat values 1.1
- `type.three-text-levels` on s26: Freewheel already has three levels per theme: --text, --muted and the uppercase .label, defined for light and dark in app.css
- `type.text-box-trim` on s1: Freewheel's buttons are plain bordered controls at min-height 2.5rem with no tight-label alignment problem visible in the screenshots
- `surface.alpha-borders` on s28: Freewheel's borders come from one --line token tuned separately for light and dark, which already holds on both backgrounds
- `surface.overscroll-canvas-match` on s0: Freewheel's header and page differ only slightly (--surface vs --bg), so the overscroll band at the top is barely visible
- `form.field-sizing` on s8: Freewheel's textareas (setup address, customer message) are resizable and hold short text; a customer text rarely outgrows three rows
- `list.no-dead-zones` on s181: Freewheel's job rows are full-width a.item grid links with padding and only a 1px border between them, so there is no gap to bridge
- `feedback.press-scale` on s2: Freewheel's buttons already show :hover and disabled states, and the actions that matter (Book in, Update, Send) disable at once on click; a scale on a utilitarian counter tool adds motion without information
- `feedback.anti-flicker-guard` on s190: Freewheel's job page load is always over a second (the stock call waits 1.6 s), the case the block's Avoid names; the fix there is not waiting on stock at all
- `feedback.confirm-on-control` on s2: The only submit button the scan saw is Freewheel's Finish setup, which navigates to Today on success, the case the block's Avoid names; the booking confirmation on jobs.html is proposed separately
- `ai.stick-to-bottom` on s189: Freewheel's assistant answers are a few lines and arrive whole, so the two scrollIntoView calls per question rarely pull anyone away from what they were reading
- `list.remove-collapse-undo` on s184: A Freewheel job carries one to three parts and already has an Undo toast after Remove; there is no run of removals where the next row slides under the pointer
- `list.swipe-actions` on s181: Freewheel's board rows have one action (open the job) and parts have a visible Remove button; a swipe shortcut duplicates a short list's controls
- `list.partial-update` on s181: Freewheel's board already swaps only the #job-list region, keeps the search and status controls and sets aria-busy; the remaining 500 ms where old rows stay clickable is a small window on a list staff read before tapping
- `surface.press-elevation` on s2: Freewheel's buttons are flat, bordered and shadowless by design; adding lift and sink to a utilitarian counter tool changes its look for no information
- `surface.scroll-edge-shade` on s24: Freewheel's sticky header already has a 1px --line border that separates it from content at every scroll position
- `nav.cross-document-transitions` on s0: Each Freewheel page renders a 'Loading…' line and fetches after navigation, so a view transition would fade into a placeholder rather than the job
- `overlay.search-expand` on s182: Freewheel's job search is already a visible field on the board, the screen it serves; collapsing it into a button adds a click to a frequent lookup
- `form.validation-timing` on s52: Freewheel's setup form is filled once per shop, and the proposal to let setup wait (start.defaults-postpone, form.smart-defaults) removes most of the fields that could fail
- `form.draft-recovery-guard` on s52: The only long form in Freewheel is the once-per-shop setup; the draft that does get lost is the customer message on job.html, proposed separately
- `form.paste-friendly` on s4: No Freewheel field blocks or reformats paste, and the only identifiers typed are short job numbers
- `form.address-lookup` on s37: Freewheel asks for its own shop address once, at setup
- `form.one-thing-per-page` on s52: Splitting Freewheel's setup into pages keeps all sixteen required fields in front of the first booking; the better change is to ask for almost none of them up front (start.defaults-postpone)
- `undo.tiered-guard` on s185: Freewheel has no catastrophic deletes: parts come back with Undo and job status can be moved back from the select
- `undo.soft-delete` on s185: A removed part in Freewheel is one SKU line that Undo restores; a Trash view for parts is out of scale
- `status.activity-history` on s0: Freewheel already logs status changes and bookings in the Workshop activity feed on Today; a per-job version history is beyond what one workshop needs
- `start.sample-data` on s0: Freewheel holds one workshop's real jobs and takings; sample jobs on the board could be mistaken for customer bikes, which the block's Avoid warns against
- `start.contextual-tips` on s0: Freewheel's users are workshop staff on it all day; every screen is labelled in plain workshop words, so tips would interrupt experts
- `search.autocomplete` on s182: Freewheel's board holds a couple of dozen open jobs and already filters in place as you type; suggestions add nothing to a job-number lookup
- `search.recents` on s182: Freewheel's job search is a filter over the visible board, and Today already lists recently opened jobs
- `search.typo-tolerance` on s182: Freewheel searches job numbers, customer names and bike models over a short board, where a near match on a job number would open the wrong bike
- `list.keyboard-navigation` on s181: Freewheel's board rows are plain links that Tab and Enter already reach; turning them into a listbox removes link behaviour, as the block's Avoid notes
- `table.saved-views` on s183: Freewheel's parts table lists the one to three parts on a single job
- `table.frozen-header-id` on s183: Freewheel's parts table fits on one screen
- `table.columns-persisted` on s183: Freewheel's parts table has five fixed columns that together make the job's price
- `table.inline-edit` on s183: Freewheel's parts rows are not edited after adding; the gap on this table is adding a part at all, proposed separately
- `table.density-toggle` on s183: Freewheel's tables are short and used on touch as well as pointer
- `table.paging-model` on s183: Freewheel's parts table and activity feed are capped short (the feed returns the last 30 events)
- `ai.progress-trace` on s189: Freewheel's assistant answers in 1.4 to 2.6 s, under the block's ten-second floor
- `load.wait-ladder` on s190: Freewheel's only long wait is the job page blocking on the 1.6 s stock call; once the job renders without it (load.degraded-partial) its loads are under a second and the plain 'Loading…' text is enough
- `nav.back-restores` on s0: Freewheel's pages are plain multi-page HTML with no unload handlers, so the browser's back cache already restores scroll; the lost filter is fixed by nav.url-as-state
- `nav.peek-split-view` on s181: Freewheel staff open one job per customer or per bike in the stand rather than triaging the board row by row, and the job page needs its full width for parts and messages
- `pwa.install` on s0: Freewheel runs on the shop's own counter PC and phones, installed once by the owner; an install offer to staff who already use it daily is a nag
- `pwa.share-target` on s0: Freewheel has nothing to do with a shared link or file; bookings start with a customer at the counter
- `i18n.language-switch` on s0: Freewheel is one English-language workshop's tool with no translations
- `kbd.command-palette` on s0: Freewheel has fewer than fifteen actions and its users are on touch as well as keyboard, both named in the block's Avoid; the board's search already finds a job by number
- `overlay.message-routing` on s29: Freewheel has one toast (Undo) and one stray alert() on status save; fixing that one message (status.recoverable-error) is enough, as the block's Avoid says for small apps
- `trust.export` on s0: Freewheel runs on the shop's own server for one workshop; the shop is the operator, not a data subject of a third-party service

**native-does-it**
- `type.tracking-by-size` on s25: Freewheel sets the system UI stack, which applies optical tracking per size; a hand-tuned scale adds nothing for a counter tool
- `layout.safe-areas` on s0: Freewheel's viewport meta has no viewport-fit=cover, so the browser and the standalone PWA keep its sticky header, toast and assistant ask bar inside the safe area already
- `form.customizable-select` on s9: Freewheel is a utilitarian counter tool; its native selects for work type, status, time zone and currency already match the plain bordered inputs
- `form.focus-first-error` on s52: Freewheel's setup submit calls form.reportValidity(), which already moves focus to the first invalid field and shows the browser's message there
- `form.typeable-dates` on s15: Freewheel's only date-like fields are the setup Opens at / Closes at time inputs, which accept typed times natively

**evidence-thin**
- `layout.optical-alignment` on s27: The only icon is the Freewheel logo beside the brand name in the header, and it sits centred in the screenshots
- `gesture.keyboard-avoidance` on s4: Freewheel's inputs are all in normal flow (the assistant ask bar is sticky, not fixed), so the browser's own scroll-into-view keeps the focused field visible; nothing on a real phone shows them covered
- `status.offline-queue` on s0: Freewheel's service worker caches the shell, but its writes (status, parts, texts to customers) are shared workshop state where a queued status could collide with another mechanic's change; nothing shows staff working offline

**conflict**
- `nav.prerender-on-intent` on s0: Freewheel's next pages fetch on load, and GET /api/jobs/:id clears the job's unread reply flag (server.mjs sets j.unread = 0), so prefetching a job row on hover would mark customer replies read before anyone opens them
- `gesture.hold-to-confirm` on s185: Removing a part in Freewheel is not irreversible: the job page already offers Undo, which the block reserves hold-to-confirm against
- `gesture.slide-to-confirm` on s185: Removing a part in Freewheel is undoable from the toast, so a slide gesture would add friction to a recoverable action
- `load.stale-while-revalidate` on s190: Freewheel's job page shows supplier stock levels, the kind of data the block's Avoid says misleads when stale

**withdrawn**
- `load.interaction-budget` on s0: Same surface and same change as p25 (optimistic status)
- `off-catalogue` on s186: p25 stops Update rebuilding the page, which removes the main cause; navigation loss is rare
- `form.smart-defaults` on s52: p17 removes these questions from the up-front form altogether and detects the same values

**refuted**
- `type.tabular-nums` on s183: The .stat values are written once from '–' to a number after one fetch and sit side by side rather than in a column, so nothing counts or jitters, and tabular-nums is already on the table, job ids and feed times where it matters.
- `start.checklist` on s0: Booking and tracking jobs work with no configuration, and almost none of the setup fields are read anywhere, so a setup checklist invents work in a one-shop product.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.hue-consistent-neutrals`, `surface.banding-avoidance`, `type.proximity-grouping`, `layout.container-queries`, `layout.logical-properties`, `feedback.button-to-progress`, `feedback.icon-swap-crossfade`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `start.permission-priming`, `form.save-status`, `form.forgiving-formats`, `table.differences-only`, `load.long-job-survives`, `nav.remember-last-choice`, `overlay.side-panel-over-modal`, `overlay.selection-toolbar`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

**deferred**
- `load.skeleton-layout-true` after load.degraded-partial: Freewheel's job page shows 'Loading job…' for 1.6 s only because it waits on supplier stock; once the job renders without stock the load drops under a second, where the block says no skeleton

## Ruled out by profile

- `ai.streaming-stop`: needs trait:ai
- `ai.regenerate-branch`: needs trait:ai
- `ai.edit-resend`: needs trait:ai
- `ai.uncertainty`: needs trait:ai
- `ai.memory-controls`: needs trait:ai
- `ai.disclosure`: needs trait:ai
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
- `layout.optical-alignment`: The only icon is the Freewheel logo beside the brand name in the header, and it sits centred in the screenshots
- `gesture.keyboard-avoidance`: Freewheel's inputs are all in normal flow (the assistant ask bar is sticky, not fixed), so the browser's own scroll-into-view keeps the focused field visible; nothing on a real phone shows them covered
- `status.offline-queue`: Freewheel's service worker caches the shell, but its writes (status, parts, texts to customers) are shared workshop state where a queued status could collide with another mechanic's change; nothing shows staff working offline

## Coverage

- Screens: u1 http://127.0.0.1:6102/index.html (driven), u2 http://127.0.0.1:6102/setup.html (driven), u3 http://127.0.0.1:6102/job.html (driven), u4 http://127.0.0.1:6102/jobs.html (driven), u5 http://127.0.0.1:6102/assistant.html (driven), u6 http://127.0.0.1:6102/handbook.html (driven), u7 http://127.0.0.1:6102/tag.html (driven)
- Packets answered: 10; skipped: signature: no candidates
- Changed by the reviewer: s52 frequency occasional → rare (setup.html is filled in once per shop; the crawler only saw it because app.js:13 redirects every page there when localStorage has no settings); s23 frequency occasional → rare (same setup form, reached from index.html by the app.js:13 redirect; once per install)
- Assumptions: Nobody to ask: users are the shop's own staff, daily, several times an hour; one or two shops, not a SaaS sign-up funnel Register utilitarian: a working counter tool, no flourishes wanted The crawler was redirected to setup.html on every screen because localStorage was empty; the other screens were read from source Core verbs: booking in (jobs.html form) and progressing a job (job.html status + messages)
- Scouting: skipped (--offline). Refute pass: {"stands":24,"falls":2,"unsure":1}.
- Requests held and aborted while probing: 0

## Offer

- Build first: i18n.locale-format (s187). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
