# burnish report: Set up your workshop · Freewheel Cycle Works

Reviewed 2026-12-21 · 7 screen(s) · 190 surfaces · burnish 1

## Where it stands

*12 surface(s) were stated by the reviewer, not detected.*

Freewheel Cycle Works is a plain, sound counter tool; the upgrades worth building are about the two core verbs and the parts around them, not polish. First, the job page fails outright for every job whose supplier stock lookup errors (a third of jobs), and every new device is walled behind a 20-field setup; fix both. Then make the customer text safe (Enter adds a line, not sends), make status moves instant with an inline rollback, and gate the assistant's note-filing behind an approval. After that: find collected jobs for comebacks, flag late bikes, keep the board's filter on Back, format dates from the shop's locale, and tidy the assistant's output. Motion and signature flourishes were all rejected for this utilitarian register.

Already there: 4 foundation, 1 feel, 6 flow, 0 signature.

First three moves: **i18n.locale-format** (s185); **layout.anchor-offset** (s0); **surface.theme-color-chrome** (s0).

## House rules

- **motion.** Freewheel is a utilitarian counter tool: no motion on controls or page changes; state changes are instant swaps, and the assistant renders its reply at once. *(from p5, r44, r55, r52)*
- **feedback and messages.** Errors sit beside the control that failed with a Retry, never in alert(); a failed region does not take down the page. *(from p11, p12, r47)*
- **forms.** Ask only what the next task needs; default what the browser or the handbook already knows, and focus the first missing field on submit. *(from p14, p9, p8, p7)*
- **lists and data.** Rows say what needs action (late, unread) in words; removal is undone in place, and searches can reach collected jobs. *(from p13, p4, p15, r50)*
- **navigation and state.** The board's status filter lives in the URL; customer names never do. *(from p21, r42)*
- **loading.** Changes the server always accepts (job status) show at once; slow side services (supplier stock) load in their own region. *(from p11, p12, r54)*
- **keyboard.** Enter in a message box adds a line; sending a customer text takes Cmd/Ctrl+Enter or the Send button. *(from p10, r43)*
- **emphasis.** The assistant's answer comes first; reasoning and tool results are one click away, and anything it writes is approved first and labelled after. *(from p6, p17, p18, p20)*

## Roadmap

### 1. Dates, numbers and money formatted for the reader's locale · adopt
- What: `i18n.locale-format`, form `intl-formatters` [none]
- Where: [public/index.html:31](public/index.html#L31)
- Because: Freewheel asks each shop for its time zone and currency in setup and formats money with Intl, but job dates go out as raw ISO strings (job lede, bike tag) and the jobs list hard-codes ' Dec' after the day (jobs.html:79), which breaks in January; start with one shared date formatter beside money() in app.js and use it on the Today stats and every job date.
- Evidence: p.traits, p.audience
- Cost: effort S; a11y: 3.1.1 unchanged; risk: tag.html prints dates and must use the same formatter
- Grade: V · tier foundation · refute: stands
- Verify: Set settings timeZone to America/New_York and a job promised 2027-01-04: the jobs list shows 'due 4 Jan', job.html and tag.html show the same spelled-out month.

### 2. Anchors and focus clear the sticky header · adopt
- What: `layout.anchor-offset`, form `scroll-padding` [none]
- Where: [public/app.css:40](public/app.css#L40) (product)
- Because: Freewheel's handbook contents list jumps to #torque, #brakes and other sections under a sticky .top header, so a mechanic tapping 'Torque settings' lands with the heading hidden under the bar.
- Evidence: s0.anchor_offset, s24.sticky
- Cost: effort S; a11y: 2.4.11 improved; risk: header height differs on mobile where the nav wraps; measure or use a generous value
- Grade: V · tier foundation · refute: stands
- Verify: Open handbook.html at 1440 and 390 px wide, click each contents link: the section heading is fully visible below the header; Tab through links: focus is never under the header.

### 3. Browser chrome matches the page · adopt
- What: `surface.theme-color-chrome`, form `toggle-sync` [none]
- Where: [public/app.js:7](public/app.js#L7) (product)
- Because: Freewheel is installable (manifest, service worker) and has a dark theme, yet theme-color stays the light-theme accent #b4461b; applyTheme in app.js already rewrites the color-scheme meta and can set theme-color to the header surface for each theme.
- Evidence: s0.theme_color, s0.dark_theme, p.traits
- Cost: effort S; a11y: none; risk: ignored by Firefox and some iOS Safari versions
- Grade: C · tier foundation · support: meta theme-color limited (Chrome Android 92, Safari 15; no Firefox), checked 2026-12-20 on webstatus.dev; fallback: the browser's default ch · refute: stands
- Verify: Install the PWA in Chrome, toggle Dark theme: the title bar colour follows the header in both themes.

### 4. Removed rows collapse, Undo restores in place · adapt · rests on a reviewer-stated fact
- What: `list.remove-collapse-undo`, form `undo-in-slot` [none], adapted: The removed part's row is replaced by a one-line 'Removed Chain, 11-speed. Undo' row in the same table slot, and the total updates; Undo restores the part at the same index with its original id instead of re-POSTing it to the end. The 6 s auto-hiding toast goes.
- Where: [public/job.html:139](public/job.html#L139)
- Because: Freewheel's parts table on a job usually holds one to three parts; today Remove drops the row, a toast at the bottom of the screen offers Undo for 6 s, and Undo appends the part at the end with a new id, so a mechanic who misclicks has to find the toast in time and the order changes.
- Evidence: p.frequency, s182.undo
- Cost: effort S; a11y: 2.2.1 (no 6 s time limit on Undo), focus moves to the Undo in the slot; risk: server needs to accept the original part id or index on restore
- Grade: S · tier feel · refute: stands
- Verify: On a job with two parts, remove the first: its row becomes 'Removed … Undo' in place, the total drops; press Undo after 10 s: the part returns as the first row and the total is restored.

### 5. Even word cadence for streamed text · adapt
- What: `ai.smooth-stream`, form `as-arrives` [none], adapted: The assistant's reply arrives whole from POST /api/assistant, so render the reasoning, tool steps and answer at once instead of replaying the reasoning three words per 40 ms and the tools at 250 ms each.
- Where: [public/assistant.html:47](public/assistant.html#L47)
- Because: Freewheel's assistant already waits 1.4 to 2.6 s for the server, then spends more seconds replaying finished reasoning before the answer a counter worker asked for appears.
- Evidence: p.audience, p.frequency
- Cost: effort S; a11y: 4.1.3 the live region announces once instead of on every word; risk: none
- Grade: V · tier feel · refute: stands
- Verify: Ask 'Which jobs are ready to collect?': the answer appears in the same frame the response lands (check the network timing against the paint).

### 6. Reasoning open while thinking, collapsed after · adopt
- What: `ai.reasoning-disclosure`, form `label-only` [none]
- Where: [public/assistant.html:47](public/assistant.html#L47)
- Because: Freewheel's assistant prints its full reasoning in a grey box above every answer; at the counter people want the answer and the jobs it names, so the reasoning belongs under a closed 'How I got this' details element.
- Evidence: p.audience, p.frequency
- Cost: effort S; a11y: native details/summary keyboard and screen reader support; risk: none
- Grade: V · tier feel · refute: stands
- Verify: Ask a question: the answer shows first, the reasoning is one click away in a closed disclosure, and opening it shows the full text.

### 7. Degrade by region, not by page · adopt
- What: `load.degraded-partial`, form `region-error` [none]
- Where: [public/job.html:36](public/job.html#L36) (product)
- Because: Freewheel's job page loads the job, its messages and supplier stock with one Promise.all, and the supplier stock service fails for every job number divisible by 3, so a third of jobs show only 'Couldn't open this job' though the job and messages loaded. The job should render, with 'Stock unavailable · Retry' in the parts table's Supplier column only.
- Evidence: p.purpose
- Cost: effort S; a11y: the region error is text with a real Retry button; risk: parts total must not depend on stock
- Grade: V · tier flow · refute: stands
- Verify: Open job.html?id=1044 (1044 is divisible by 3, so the stock service returns 503): the job header, status, notes, parts with prices and the message thread render, and only the Supplier column reads 'Stock unavailable' with Retry; job.html?id=1043 still shows stock.

### 8. Defaults so setup can wait · adopt
- What: `start.defaults-postpone`, form `ask-at-first-need` [none]
- Where: [public/app.js:13](public/app.js#L13) (product)
- Because: Freewheel redirects every screen, the handbook included, to a 20-field all-required setup until this browser's localStorage holds settings, so each new counter PC or mechanic's phone must re-enter the shop's address, tax rate and invoice prefix before booking a bike. Ask for the shop name only, detect time zone and currency, default turnaround and storage from the handbook, and ask for labour rate, tax rate, SMS sender and invoice prefix when pricing, texting or invoicing first needs them; load saved settings from the server on a new device.
- Evidence: p.audience, p.frequency, p.purpose
- Cost: effort M; a11y: none beyond the remaining forms; risk: the server needs a GET /api/settings so a second device does not start blank; pricing screens must handle a missing labour rate
- Grade: R · tier flow · depends on form.smart-defaults · refute: stands
- Verify: In a fresh browser profile, open handbook.html and jobs.html: both load without a redirect; booking a bike asks for nothing beyond the shop name; the first customer text asks for the sender name once.

### 9. Enter submits, multi-line uses Cmd/Ctrl+Enter · adopt
- What: `form.textarea-submit`, form `cmd-enter` [none]
- Where: [public/job.html:117](public/job.html#L117)
- Because: Freewheel's customer message box sends a text message on plain Enter, with no way to write a second line and no isComposing check, so a mechanic typing a price on two lines sends half a quote to the customer. Enter should add a line and Cmd/Ctrl+Enter send, with the hint beside Send.
- Evidence: p.core_verbs, p.input
- Cost: effort S; a11y: the hint is text beside the button, not only a tooltip; risk: people used to Enter-to-send need the hint
- Grade: C · tier flow · refute: stands
- Verify: On job.html type 'Line one', press Enter, type 'Line two': both lines stay in the box; Cmd+Enter sends one message with both lines; with a Japanese IME, Enter commits the composition without sending.

### 10. Optimistic update with visible rollback · adopt
- What: `load.optimistic`, form `local-optimistic` [none]
- Where: [public/job.html:132](public/job.html#L132)
- Because: Moving a job along (In the stand, Waiting on parts, Ready to collect) is Freewheel's second core verb; today Update disables, then reloads the whole job including the 1.6 s supplier stock call, and a failure is an alert(). The status pill should change at once, the select keep the new value, and a failure restore the old status with an inline error and Retry. The server accepts any status and does not text the customer on change.
- Evidence: p.core_verbs, p.frequency
- Cost: effort S; a11y: 4.1.3 announce 'Moved to Ready to collect' and any rollback; risk: the activity feed and board must still pick up the change on their next load
- Grade: C · tier flow · refute: stands
- Verify: On a job, choose Ready to collect and press Update: the pill changes within 100 ms with no page reload; block /api/jobs/*/status in DevTools and repeat: the pill returns to the old status with an inline error and Retry, and no alert opens.

### 11. Plan first, approve consequential actions · adopt
- What: `ai.plan-approve`, form `approve-per-action` [none]
- Where: [public/assistant.html:47](public/assistant.html#L47)
- Because: Freewheel's assistant files notes on jobs straight away (file_note writes to the job in server.mjs), and job notes are what customers see on collection per the handbook; a misread request such as 'note on 1052 …' writes to the wrong job with no undo. The note and its job should show as a card with File note or Cancel; read-only tools stay ungated.
- Evidence: p.traits, p.audience
- Cost: effort M; a11y: 2.2.1 no timeout; 2.4.3 focus to the approval card; 4.1.3 'Waiting for approval' announced; risk: the server must split propose and commit for file_note
- Grade: C · tier flow · refute: stands
- Verify: Ask 'note on 1052: rear hub has play': a card shows job 1052 and the note text with File note and Cancel; Cancel leaves the job's notes unchanged; File note adds it.

### 12. Zero-result recovery · adopt
- What: `search.zero-results`, form `widen-scope` [none]
- Where: [public/jobs.html:51](public/jobs.html#L51)
- Because: Freewheel's board search only covers open jobs (the API drops Collected) and says only 'No jobs match.' The handbook tells staff to log a comeback on the original job within the 30-day labour guarantee, but a collected job cannot be found anywhere in the app. The empty state should name the active status filter with a clear link and offer 'Search collected jobs too'.
- Evidence: p.purpose, p.audience
- Cost: effort S; a11y: 4.1.3 announce the result count, including zero; risk: the jobs API needs an option to include collected jobs
- Grade: R · tier flow · refute: stands
- Verify: Mark job 1046 Collected, search 'Croix': the board says no open jobs match, offers 'Search collected jobs too', and following it lists 1046 as Collected.

### 13. Defaults chosen for the user · adopt
- What: `form.smart-defaults`, form `context-default` [none]
- Where: [public/setup.html:25](public/setup.html#L25) (u1 #setup-form)
- Because: Freewheel's setup makes a new shop pick a time zone, currency, distance and tyre pressure units, opening hours, turnaround and free storage from blank before booking the first bike, though the browser locale gives the first four and the shop's own handbook gives three working days' turnaround and seven days' free storage. Pre-select them; leave labour rate and tax rate blank, where a wrong default costs money.
- Evidence: p.purpose, p.frequency
- Cost: effort S; a11y: none; risk: a pre-selected time zone that is wrong for a shop on a travelling laptop; it stays visible to check
- Grade: V · tier flow · refute: stands
- Verify: Open setup.html in a browser set to en-GB, Europe/London: time zone, currency GBP, miles, psi, turnaround 3 and free storage 7 are pre-filled; labour and tax are empty.

### 14. Focus the first error on submit · adopt
- What: `form.focus-first-error`, form `focus-field` [none]
- Where: [public/jobs.html:32](public/jobs.html#L32)
- Because: Freewheel's Book in form is novalidate and, when a field is missing, only writes 'Customer, bike and work are required.' under the row without moving focus, so the counter worker has to work out which of three fields is empty while the customer waits.
- Evidence: p.input, p.core_verbs
- Cost: effort S; a11y: 3.3.1 error identified on the field; aria-invalid and aria-describedby on each missing field; risk: none
- Grade: V · tier flow · refute: stands
- Verify: On jobs.html fill only Customer and press Book in: focus lands on Bike, which is marked invalid with its own message.

### 15. The URL holds the view state · adapt
- What: `nav.url-as-state`, form `push-per-change` [none], adapted: Only the status filter goes in the URL (jobs.html?status=Waiting+on+parts); the search text holds customer names and phone-adjacent data, so it is kept in sessionStorage for the tab instead of the URL and history.
- Where: [public/jobs.html:62](public/jobs.html#L62)
- Because: Freewheel's counter staff filter the board to 'Waiting on parts', open a job, press Back and land on 'All open jobs' again; the filter also cannot be bookmarked on the workshop PC as the parts list.
- Evidence: p.frequency, p.traits
- Cost: effort S; a11y: 2.4.2 the page title names the status when filtered; risk: the status param is untrusted input; accept only the four known statuses
- Grade: V · tier flow · refute: stands
- Verify: Choose 'Waiting on parts', open a job, press Back: the board shows Waiting on parts with the same search text; reload: the status survives; the URL holds no customer name.

### 16. Tool calls as stateful inline cards · adopt
- What: `ai.tool-call-card`, form `one-line` [none]
- Where: [public/assistant.html:47](public/assistant.html#L47)
- Because: Freewheel's assistant prints 'Called check_stock' and 'Called lookup_job' with no result, so a counter worker cannot see which parts were out or what the job status was without opening the job. Each call should be a row in words ('Checked stock for 2 parts · 1 out, 5 working days') that expands to the result.
- Evidence: p.audience, p.purpose
- Cost: effort S; a11y: 1.4.1 state in words; 4.1.2 expand control is a button or details; risk: the customer's phone number is in lookup results; show it only to staff, as today
- Grade: V · tier flow · refute: stands
- Verify: Ask 'Check stock for job 1046': a row reads 'Checked stock for N parts' with the out-of-stock count, and expanding it lists each SKU with stock and lead time.

### 17. Inline citations to the source passage · adapt
- What: `ai.citations`, form `sources-list` [none], adapted: Every job number in an assistant answer links to job.html?id=<n>; the answer's sources are the job records the tools looked up, not documents.
- Where: [public/assistant.html:47](public/assistant.html#L47)
- Because: Freewheel's assistant answers list job numbers ('1043 Chloe Ward, Raleigh Pioneer') as plain text, so after asking which bikes are ready the counter worker has to retype each number in the board search to open the job.
- Evidence: p.purpose, p.audience
- Cost: effort S; a11y: 2.4.4 link text is the job number and customer name; risk: link only numbers the tools returned, not any four-digit number
- Grade: C · tier flow · support: Scroll to Text Fragment (`#:~:text=`) is Baseline newly available (2024-10-01), checked 2026-12-20 on webstatus.dev; fallback: open the page · refute: stands
- Verify: Ask 'Which jobs are ready to collect?': each listed job number is a link that opens that job.

### 18. Disclose AI output and keep a footprint · adopt
- What: `ai.disclosure`, form `action-badge` [none]
- Where: [public/assistant.html:47](public/assistant.html#L47)
- Because: Notes the Freewheel assistant files appear in the job's Notes panel indistinguishable from a mechanic's, and the handbook says customers see these notes at collection; mark each as 'Added by assistant' with the time.
- Evidence: p.traits, p.audience
- Cost: effort S; a11y: 1.1.1 the badge is text; risk: notes are one string today; store an author per note
- Grade: V · tier flow · depends on ai.plan-approve · refute: stands
- Verify: File a note through the assistant, open the job: that note carries 'Added by assistant' and a time; notes typed elsewhere do not.

### 19. Tables keep their labels on narrow screens · adopt
- What: `table.mobile-labels`, form `stacked-labelled` [none]
- Where: [public/handbook.html:84](public/handbook.html#L84)
- Because: Freewheel's handbook torque table has a 540 px minimum width inside a sideways scroller, so on a mechanic's phone at the stand the Notes column ('Carbon post: 5 with paste') is off screen. Under a container query each row should stack as Part, Torque and Notes with labels.
- Evidence: p.platforms, p.input
- Cost: effort S; a11y: 1.3.1 keep table semantics (display changes only under the query); 1.4.10 reflow at 320 px; risk: the parts table on job.html uses the same .table-wrap rule; scope the change to the handbook
- Grade: C · tier flow · refute: stands
- Verify: Open handbook.html#torque at 390 px wide: every row shows Part, Torque (Nm) and Notes with labels and no sideways scroll; at 1024 px it is the normal table.

### 20. Numbers shown with what they compare to · adapt
- What: `viz.comparison-context`, form `vs-target` [none], adapted: Takings is labelled with its period ('Takings this week'); Turnaround shows the shop's own standard turnaround from setup beside it ('3.4 days · standard 3') with the difference in words; Bikes in and Ready to collect stay bare counts, which are inventories.
- Where: [public/index.html:31](public/index.html#L31)
- Because: Freewheel's Today tiles show '£1,864' and '3.4 days' with no period or yardstick, though setup already asks each shop for its standard turnaround in working days.
- Evidence: p.purpose, p.audience
- Cost: effort S; a11y: 1.4.1 over or under target in words, not colour; risk: needs the standard turnaround from settings, which may be unset after start.defaults-postpone; default 3 from the handbook
- Grade: V · tier flow · refute: stands
- Verify: On Today, Takings reads 'this week' and Turnaround reads '3.4 days' with 'standard 3 days, 0.4 over'.

### 21. Never ask for the same thing twice · adopt
- What: `form.no-redundant-entry`, form `prefill` [none]
- Where: [public/setup.html:25](public/setup.html#L25)
- Because: Freewheel's setup asks for the Shop name and then, separately, an 11-character text message sender name that is nearly always the shop name; prefill it from the first 11 characters of the shop name, editable.
- Evidence: p.purpose
- Cost: effort S; a11y: none; risk: stop prefilling once the person edits the sender field
- Grade: V · tier flow · refute: stands
- Verify: Type 'Freewheel Cycle Works' as Shop name: the sender field reads 'Freewheel C' (11 characters) and keeps a manual edit.

### 22. Count on the app icon · adopt
- What: `pwa.badging`, form `count` [none]
- Where: [public/app.js:60](public/app.js#L60) (product)
- Because: Freewheel already polls unread customer replies every 30 s for the Jobs nav count; on the installed counter app, refreshUnread can also call navigator.setAppBadge(unread), so a reply that arrives while the window is behind the till is visible on the dock icon and clears when the job is opened.
- Evidence: p.traits, p.frequency
- Cost: effort S; a11y: 1.4.1 the in-app count stays in text; risk: unsupported on Android; the badge only updates while a page is open
- Grade: V · tier flow · support: limited (Chrome 81 and Edge 81 on desktop, Safari 17, Safari iOS 16.4 for Home Screen web apps; not Firefox, not Android), checked 2026-12-2 · refute: stands
- Verify: Install the app on desktop Chrome, with job 1041 unread: the icon shows the unread count; open job 1041: within 30 s the badge drops by one.

## Off catalogue

### 1. Jobs past their promised date are marked on the board with the number of days la · adopt
- What: Jobs past their promised date are marked on the board with the number of days late, and sort or filter to the top., adapted: On jobs.html each row whose promised date is before today and whose status is not Ready to collect shows 'Overdue 2 days' in --bad text beside 'due', and a 'Late' option joins the status filter.
- Where: [public/jobs.html:62](public/jobs.html#L62)
- Because: Freewheel's board prints 'due 14 Dec' on every row but never says which bikes are late, although the handbook promises dates to customers and the assistant already computes 'past the promised date'; the counter finds late bikes only by reading every date.
- Evidence: p.purpose, p.core_verbs
- Cost: effort S; a11y: 1.4.1 text, not colour alone; risk: today must come from the shop's time zone setting
- Grade: J · tier flow · depends on i18n.locale-format · refute: stands
- Verify: With today 21 Dec, a job promised 18 Dec in the stand shows 'Overdue 3 days'; a job promised 18 Dec and Ready to collect shows no flag.

- Avoid when: Colour alone as the signal; flagging jobs already Ready to collect, which are waiting on the customer, not the shop.

## Already there

- `surface.color-scheme` on s0 (s0.color_scheme)
- `type.line-height-by-size` on s25 (p.purpose)
- `type.tabular-nums` on s183 (s183.tabular)
- `type.tabular-nums` on s189 (s189.tabular)
- `motion.theme-switch` on s1 (s1.transition)
- `form.focus-first-error` on s23 (s23.validates_on)
- `form.submit-stays-enabled` on s23 (s23.disabled_until_valid)
- `form.autocomplete-tokens` on s4 (s4.autocomplete_missing)
- `form.name-fields` on s5 (s5.autocomplete_missing)
- `ai.prompt-suggestions` on s187 (p.audience)
- `nav.recents-pins` on s0 (p.frequency)

## Considered and rejected

**cost-exceeds-gain**
- `type.hierarchy-roles` on s25: Freewheel is a dense counter tool whose app.css already maps h1 2rem, h2 1.375rem, body and uppercase .label to fixed roles; the setup screenshot shows one clear first stop.
- `type.text-box-trim` on s2: Freewheel's buttons are system-font text labels that sit centred in the screenshots; no low-sitting label was seen.
- `layout.input-capability-queries` on s0: Freewheel's four hover rules only tint backgrounds of links and buttons that navigate or act on tap; no control is revealed on hover.
- `surface.alpha-borders` on s28: Freewheel's borders sit on one surface colour per theme and mostly outline inputs and fieldsets, which need a measured opaque boundary.
- `surface.overscroll-canvas-match` on s0: Freewheel's header (--surface) and page (--bg) are close off-whites, so the bounce band is barely different.
- `form.field-sizing` on s8: Freewheel's address textarea is filled once at setup and three rows hold a postal address.
- `feedback.press-scale` on s2: Freewheel's buttons already darken on hover and the setup submit navigates away; a scale on every counter button would be the uniform squish kit on a working tool.
- `list.swipe-actions` on s182: Freewheel's parts table already has a visible Remove button per row and holds a handful of parts; swipe would add a gesture nobody needs.
- `list.empty-transition` on s180: Freewheel's board empties only when a filter matches nothing, which is a zero-results state, and this is a dense utilitarian tool.
- `list.partial-update` on s180: Freewheel's board already updates only the list region and keeps the previous rows on screen during its 500 ms search, with aria-busy set; on a board of about two dozen jobs a dim adds little.
- `form.validation-timing` on s23: Freewheel's setup form is filled once, its fields are almost all plain required values, and blur errors on untouched required fields are premature; the fix for setup is fewer and pre-filled fields (form.smart-defaults).
- `form.draft-recovery-guard` on s23: Freewheel's only long form is the one-time setup, which the defaults change shortens to a minute's work; a draft store for it is not worth building. The customer message box on job.html is a single textarea, outside this pattern's surface.
- `form.address-lookup` on s8: Freewheel asks for the shop's own address once at setup; a paid lookup for one entry per shop is not worth it, and the street-address token already lets autofill fill it.
- `kbd.command-palette` on s0: Freewheel has a handful of actions per screen and is used on touch in the workshop; jumping to a job by number is already the board's search field, which matches job numbers.
- `search.autocomplete` on s184: Freewheel's board filters as you type over about two dozen open jobs, so the results list is the suggestion list.
- `table.density-toggle` on s183: Freewheel's tables are a handful of rows; a density setting buys nothing.
- `ai.streaming-stop` on s187: Freewheel's assistant returns in 1.4 to 2.6 s with nothing streamed; a Stop for that wait saves little.
- `nav.peek-split-view` on s180: Freewheel's job page is a long record with parts, notes and a message thread, used on phones as well as the counter; squeezing it beside the board in a multi-page app is an L rebuild for a click saved.

**native-does-it**
- `type.tracking-by-size` on s25: Freewheel sets type in system-ui, which on Apple resolves to SF with optical sizes, and its largest heading is 32 px; the face already tightens.
- `layout.safe-areas` on s0: Freewheel's pages do not set viewport-fit=cover, so the browser already letterboxes the notch; the only fixed bar is the undo toast, inset 1.25rem.
- `form.customizable-select` on s9: Freewheel's selects hold plain text options (time zones, currencies, job statuses) and are used on phones in the workshop, where the OS picker is the better control.
- `gesture.keyboard-avoidance` on s188: Freewheel's customer message textarea and Send button sit in normal page flow on job.html, not in a fixed bottom bar, so the phone browser's own scroll-into-view keeps them above the keyboard.
- `surface.scroll-edge-shade` on s24: Freewheel's sticky header already has its own --surface background and a 1 px --line border.
- `form.typeable-dates` on s15: Freewheel's only date-like inputs are opening and closing times, native time inputs that accept typing.
- `pwa.install` on s0: Freewheel is a staff tool installed once per counter PC or phone; the browser's own install entry is enough and an in-app prompt would nag the same few people.
- `scroll.pull-to-refresh` on s186: Freewheel's activity feed polls every 15 s and has a Refresh button; a pull gesture adds nothing.

**evidence-thin**
- `type.three-text-levels` on s26: Freewheel's job rows and feed already split primary text from metadata with --text and --muted; nothing in the screens competes for a third level.
- `type.balance-pretty` on s25: Freewheel's headings ('Jobs on the board', 'Set up your workshop') fit on one line in both desktop and mobile screenshots; no ragged heading was seen.
- `layout.optical-alignment` on s27: Freewheel's only icon is the brand mark beside the shop name; there are no icon buttons or asymmetric glyphs.
- `list.no-dead-zones` on s0: Freewheel's job and recent lists use full-row links with padding and a top border, so hit areas already touch.
- `feedback.anti-flicker-guard` on s177: Freewheel's bike tag page loads one job in about 300 ms and shows '…' in the number slot; no spinner flashes.
- `ai.stick-to-bottom` on s187: Freewheel's assistant answers are a few lines long and the page scrolls once when the question is sent and once when the answer lands; after the as-arrives change there is no stream to follow.
- `load.skeleton-layout-true` on s177: Freewheel's bike tag loads in about 300 ms; the slow job page load is handled by load.degraded-partial in the flow step.
- `form.paste-friendly` on s4: Nothing in Freewheel blocks paste and none of its fields hold codes that need normalising.
- `load.wait-ladder` on s177: Freewheel's bike tag loads one job quickly; the long wait in Freewheel is on job.html, handled by load.degraded-partial.
- `load.stale-while-revalidate` on s177: Freewheel's bike tag is opened once to print; there is no cached view to show.
- `start.teaching-empty` on s180: Freewheel's board is empty only when a search or status filter matches nothing, which is a zero-results state; the Recently opened panel already teaches with 'Jobs you open will show up here.'
- `start.contextual-tips` on s0: Freewheel's screens are a list, a job record and a form with plain labels; the handbook already documents the workshop process and nothing in the screens needed a tip.
- `search.typo-tolerance` on s184: Freewheel's search is a substring match over job number, name and bike; nothing in the source or screens showed failed lookups from typos.
- `table.frozen-header-id` on s183: Freewheel's parts table holds a few rows and the torque table ten; neither scrolls far enough to lose its header.
- `table.inline-edit` on s183: Freewheel's parts table has no editable fields beyond Remove, and nothing in the job flow shows staff editing prices or quantities.
- `table.paging-model` on s186: Freewheel's activity feed already keeps the last 30 events in a fixed-height scroller; the tables are a few rows.
- `table.mobile-labels` on s183: Freewheel's parts table is mostly used at the counter on desktop; its first columns (SKU, part, supplier) fit before the scroll on a phone.
- `pwa.share-target` on s0: Nothing in Freewheel's flows receives content from other apps; jobs start at the counter, not from a shared link or photo.
- `status.recoverable-error` on s29: Freewheel's setup error line shows the server's message and re-enables Finish setup, which is a retry; the job page's load failure already has Try again, and the status alert() is replaced through load.optimistic's rollback.
- `status.offline-queue` on s0: Freewheel's writes (status, parts, texts) go to the shop's own server and nothing in the source or screens shows staff working offline; a queued customer text sent late would also be wrong.
- `status.activity-history` on s0: Freewheel already logs bookings and status moves to the Today activity feed and keeps job notes append-only.
- `trust.export` on s0: Freewheel is one shop's own counter system running on its own server, not a service holding a customer's account; nothing in the product shows a party who needs an export from it.

**conflict**
- `load.interaction-budget` on s0: The slow acknowledgement on Freewheel's status Update button is answered by load.optimistic in the flow step; a separate budget proposal would duplicate it.
- `nav.prerender-on-intent` on s0: Freewheel's job page fetches GET /api/jobs/:id on load, and that GET clears the job's unread customer reply (server.mjs sets j.unread = 0); prerendering job links on hover would mark replies read that nobody saw.
- `feedback.instant-pending` on s181: Freewheel's status Update on job.html is better served by load.optimistic (the POST itself is instant; the wait is the full reload), and a pending state would contradict an optimistic pill.
- `feedback.confirm-on-control` on s2: Freewheel's Finish setup navigates to the Today screen, which is the confirmation.
- `surface.press-elevation` on s2: Freewheel is a flat design with no shadows; one raised button would break it.
- `overlay.search-expand` on s184: Freewheel's job search is a full always-visible field on the board, and finding a job by name or number is how staff reach it; collapsing it into a button would hide it.
- `form.one-thing-per-page` on s23: Freewheel's setup should shrink to what is needed and default the rest (start.defaults-postpone, form.smart-defaults); splitting 20 fields over pages would keep the wall and lengthen it.
- `start.sample-data` on s0: Freewheel's board holds real customers' bikes and phone numbers; sample jobs would sit among them and could be texted or tagged by mistake.
- `search.recents` on s184: Freewheel's Today screen already keeps the last six opened jobs, which is what counter staff look up again; recent query strings would duplicate it.
- `search.scope` on s184: The scope problem in Freewheel's board search (collected jobs are never searchable) is handled by search.zero-results' widen-scope form, so a separate scope bar is not needed.
- `nav.back-restores` on s0: Freewheel is a multi-page app; once the board's filter lives in the URL and the search in sessionStorage (nav.url-as-state), the browser's own back-forward cache and scroll restoration cover Back.
- `overlay.message-routing` on s29: Freewheel already routes errors inline beside their forms and uses its one toast for Undo; the single outlier, the status alert(), is handled by load.optimistic.

**frequency**
- `nav.cross-document-transitions` on s0: Freewheel's staff move between the board and job pages many times an hour; a page transition on every hop is motion on a frequent path.

**no-surface**
- `table.saved-views` on s183: Freewheel's tables are a job's parts list and the handbook's torque chart; neither is a table people filter or sort.
- `table.columns-persisted` on s183: Freewheel's parts and torque tables have four or five fixed columns that all matter.
- `i18n.language-switch` on s0: Freewheel's interface ships in English only; there is no second language to switch to.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.hue-consistent-neutrals`, `surface.banding-avoidance`, `type.proximity-grouping`, `layout.container-queries`, `layout.logical-properties`, `feedback.button-to-progress`, `feedback.icon-swap-crossfade`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `start.permission-priming`, `form.save-status`, `form.forgiving-formats`, `table.differences-only`, `load.long-job-survives`, `nav.remember-last-choice`, `overlay.side-panel-over-modal`, `overlay.selection-toolbar`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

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
- `type.three-text-levels`: Freewheel's job rows and feed already split primary text from metadata with --text and --muted; nothing in the screens competes for a third level.
- `type.balance-pretty`: Freewheel's headings ('Jobs on the board', 'Set up your workshop') fit on one line in both desktop and mobile screenshots; no ragged heading was seen.
- `layout.optical-alignment`: Freewheel's only icon is the brand mark beside the shop name; there are no icon buttons or asymmetric glyphs.
- `list.no-dead-zones`: Freewheel's job and recent lists use full-row links with padding and a top border, so hit areas already touch.
- `feedback.anti-flicker-guard`: Freewheel's bike tag page loads one job in about 300 ms and shows '…' in the number slot; no spinner flashes.
- `ai.stick-to-bottom`: Freewheel's assistant answers are a few lines long and the page scrolls once when the question is sent and once when the answer lands; after the as-arrives change there is no stream to follow.
- `load.skeleton-layout-true`: Freewheel's bike tag loads in about 300 ms; the slow job page load is handled by load.degraded-partial in the flow step.
- `form.paste-friendly`: Nothing in Freewheel blocks paste and none of its fields hold codes that need normalising.
- `load.wait-ladder`: Freewheel's bike tag loads one job quickly; the long wait in Freewheel is on job.html, handled by load.degraded-partial.
- `load.stale-while-revalidate`: Freewheel's bike tag is opened once to print; there is no cached view to show.
- `start.teaching-empty`: Freewheel's board is empty only when a search or status filter matches nothing, which is a zero-results state; the Recently opened panel already teaches with 'Jobs you open will show up here.'
- `start.contextual-tips`: Freewheel's screens are a list, a job record and a form with plain labels; the handbook already documents the workshop process and nothing in the screens needed a tip.
- `search.typo-tolerance`: Freewheel's search is a substring match over job number, name and bike; nothing in the source or screens showed failed lookups from typos.
- `table.frozen-header-id`: Freewheel's parts table holds a few rows and the torque table ten; neither scrolls far enough to lose its header.
- `table.inline-edit`: Freewheel's parts table has no editable fields beyond Remove, and nothing in the job flow shows staff editing prices or quantities.
- `table.paging-model`: Freewheel's activity feed already keeps the last 30 events in a fixed-height scroller; the tables are a few rows.
- `table.mobile-labels`: Freewheel's parts table is mostly used at the counter on desktop; its first columns (SKU, part, supplier) fit before the scroll on a phone.
- `pwa.share-target`: Nothing in Freewheel's flows receives content from other apps; jobs start at the counter, not from a shared link or photo.
- `status.recoverable-error`: Freewheel's setup error line shows the server's message and re-enables Finish setup, which is a retry; the job page's load failure already has Try again, and the status alert() is replaced through load.optimistic's rollback.
- `status.offline-queue`: Freewheel's writes (status, parts, texts) go to the shop's own server and nothing in the source or screens shows staff working offline; a queued customer text sent late would also be wrong.
- `status.activity-history`: Freewheel already logs bookings and status moves to the Today activity feed and keeps job notes append-only.
- `trust.export`: Freewheel is one shop's own counter system running on its own server, not a service holding a customer's account; nothing in the product shows a party who needs an export from it.

## Coverage

- Screens: u1 http://127.0.0.1:6101/index.html (driven), u2 http://127.0.0.1:6101/setup.html (driven), u3 http://127.0.0.1:6101/job.html (driven), u4 http://127.0.0.1:6101/jobs.html (driven), u5 http://127.0.0.1:6101/assistant.html (driven), u6 http://127.0.0.1:6101/handbook.html (driven), u7 http://127.0.0.1:6101/tag.html (driven)
- Packets answered: 10; skipped: signature: no candidates
- Changed by the reviewer: nothing
- Assumptions: Nobody to ask: audience is counter staff and mechanics of one shop using it all day, taken from server.mjs and handbook.html. Core verbs are booking in (jobs.html form) and moving a job/texting the customer (job.html), per the handbook's booking-in and collection sections. The crawl only reached setup.html because app.js redirects without settings; surfaces on other pages are added from source. Register utilitarian: a workshop tool, no expressive brand surface.
- Scouting: skipped (--offline). Refute pass: {"stands":23,"falls":0,"unsure":0}.
- Requests held and aborted while probing: 0

## Offer

- Build first: i18n.locale-format (s185). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
