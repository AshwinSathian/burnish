# burnish report: Set up your workshop · Freewheel Cycle Works

Reviewed 2026-12-21 · 7 screen(s) · 194 surfaces · burnish 1

## Where it stands

*16 surface(s) were stated by the reviewer, not detected.*

Freewheel Cycle Works is a utilitarian counter-and-workshop tool, and its biggest problems are flow, not finish. The job page fails whole whenever the supplier stock check fails (every third job), and every status change reloads through that 1.6 s call; splitting stock into its own region and updating status in place come first. The assistant files notes on jobs without asking, and its drafts and notes are unlabelled; gate file_note behind approval and label assistant text. The job page cannot add a part at all, Collected has no Undo, dates are hand-built (the board says 'Dec' every month), and setup demands 17 fields before the first bike can be booked. Motion and signature flourishes were rejected throughout; the crawler only saw setup.html, so all non-setup surfaces were asserted from source and none was measured in a browser.

Already there: 2 foundation, 1 feel, 6 flow, 0 signature.

First three moves: **load.interaction-budget** (s0); **i18n.locale-format** (s188); **layout.anchor-offset** (s0).

## House rules

- **motion.** Freewheel stays still: no entrance, press or list motion on the board, job page or assistant; remove artificial pacing where it exists (the assistant's typing replay). *(from p7, r44, r48, r49, r51, r56)*
- **feedback and messages.** Errors appear inline beside the thing that failed with a Retry, never as alert(); Undo stays until the next action, never on a timer. *(from p26, p19, r46)*
- **forms.** Ask only what the next task needs, prefill what the browser or the handbook already knows, keep typed text when anything else writes into a field, and never autofill a customer's fields with the staff member's own details. *(from p17, p12, p10, p11, p9, p13)*
- **lists and data.** Dates go through one Intl formatter in the shop's time zone; a number or date that is a commitment (promised date, turnaround) shows what it is measured against. *(from p5, p24, p23, p14)*
- **navigation and state.** The board's filters live in the URL; job numbers anywhere in the app are links to the job. *(from p25, p16, r43)*
- **loading.** A slow or failing secondary source (supplier stock) never blocks the job page; actions update their own region instead of reloading the page. *(from p26, p6, r59)*
- **keyboard.** Enter sends a customer text, Shift+Enter adds a line, and nothing sends while an IME is composing. *(from p13)*
- **emphasis.** The answer or the job comes first; supporting detail (assistant reasoning, tool output) sits collapsed below it, and anything the assistant wrote is labelled as such. *(from p8, p20, p22, p21)*

## Roadmap

### 1. Every interaction paints feedback within the budget · adapt
- What: `load.interaction-budget`, form `next-frame-ack` [none], adapted: On the job page, Update changes the status pill and the select in place as soon as the POST returns (it has no artificial delay) instead of calling load(), which re-fetches the job, messages and the 1.6 s supplier stock call before anything repaints
- Where: [public/job.html:141](public/job.html#L141) (product)
- Because: Freewheel's mechanics move jobs from Booked in to In the stand to Ready to collect many times a day, and each Update today blanks to the full reload and waits on the slow /api/stock call
- Evidence: p.frequency, p.audience
- Cost: effort S; a11y: 4.1.3: announce the new status in a status region; risk: the pill and the feed must still agree with the server; keep the server's returned status
- Grade: V · tier foundation · refute: stands
- Verify: Change status on job 1046; the pill shows the new status within 200 ms of the response and no request to /api/stock is made

### 2. Dates, numbers and money formatted for the reader's locale · adopt
- What: `i18n.locale-format`, form `intl-formatters` [none]
- Where: [public/index.html:30](public/index.html#L30)
- Because: Freewheel's setup asks for a time zone and currency (Europe/London to Pacific/Auckland), and money() already uses Intl, but dates are hand-built: the board prints 'due ' + promised.slice(8) + ' Dec' (wrong every month but December), the job lede shows raw ISO 'booked in 2026-12-08', message bubbles show '2026-12-21 08:40', and the tag shows 'In 2026-12-08 · Due 2026-12-14'
- Evidence: p.traits, p.audience
- Cost: effort S; a11y: 3.1.1 already met (lang=en); risk: promised dates are date-only strings; parse as local dates, not UTC, or they shift a day west of Greenwich
- Grade: V · tier foundation · refute: stands
- Verify: With settings.timeZone set, jobs.html, job.html and tag.html show '14 Dec' style dates from one shared Intl.DateTimeFormat; a job promised 2027-01-03 shows Jan, not Dec

### 3. Anchors and focus clear the sticky header · adopt
- What: `layout.anchor-offset`, form `scroll-padding` [none]
- Where: [public/app.css:63](public/app.css#L63) (product)
- Because: Freewheel's handbook contents list links to #torque, #brakes and the rest while the .top header is sticky, so a mechanic who taps 'Torque settings' lands with the heading under the header; the skip link to #main has the same problem
- Evidence: s0.anchor_offset, s24.sticky
- Cost: effort S; a11y: 2.4.11 improves; risk: header wraps to two rows under 720px, so the offset must cover the taller header
- Grade: V · tier foundation · refute: stands
- Verify: Open handbook.html#torque at 1440 and 390 wide; the Torque settings h2 sits fully below the sticky header

### 4. Browser chrome matches the page · adapt
- What: `surface.theme-color-chrome`, form `toggle-sync` [none], adapted: Freewheel's meta theme-color is the orange accent #b4461b on every page, while the header is --surface (white, or #202326 in dark); set theme-color to the header surface per theme and have applyTheme() rewrite it when the Dark theme button flips
- Where: [public/app.js:7](public/app.js#L7) (product)
- Because: Freewheel is installed as a standalone PWA (manifest display standalone, theme_color #b4461b), so the title bar is a bright orange strip above a white or near-black header, and it does not follow the shop's own Dark theme toggle
- Evidence: s0.theme_color, s0.dark_theme
- Cost: effort S; a11y: none; risk: iOS 26 Safari reportedly ignores theme-color
- Grade: C · tier foundation · support: meta theme-color limited (Chrome Android 92, Safari 15; no Firefox), checked 2026-12-20 on webstatus.dev; fallback: the browser's default ch · refute: stands
- Verify: Toggle Dark theme on index.html; document.querySelector('meta[name=theme-color]').content equals the computed .top background in both themes

### 5. Contained inner scroll · adopt
- What: `scroll.contain-inner`, form `contain` [none]
- Where: [public/index.html:48](public/index.html#L48)
- Because: Freewheel's Workshop activity feed scrolls inside a 22rem box on the Today page; scrolling to the end of the feed carries on into the page, so the stats and Recently opened jump away
- Evidence: p.input, p.platforms
- Cost: effort S; a11y: 2.1.1: feed needs tabindex=0 to be keyboard-scrollable; risk: none
- Grade: V · tier foundation · support: limited per webstatus (Chrome 144, Firefox 150, no Safari entry) and MDN, checked 2026-12-20 on webstatus.dev; the basic `contain` value has · refute: stands
- Verify: Computed overscroll-behavior on #feed is contain; wheel past the feed's end does not scroll the page

### 6. Even word cadence for streamed text · adapt
- What: `ai.smooth-stream`, form `as-arrives` [none], adapted: Freewheel's assistant receives the whole reasoning, steps and answer in one JSON response, then replays the reasoning three words every 40 ms and each tool line 250 ms apart before showing the answer; render the response at once
- Where: [public/assistant.html:40](public/assistant.html#L40)
- Because: Freewheel's assistant already waits 1.4 to 2.6 s on the server, then adds several more seconds of artificial typing before the answer to 'Which jobs are ready to collect?' appears, at a counter where the customer is waiting
- Evidence: p.audience
- Cost: effort S; a11y: 2.3.3 improves: removes text movement; risk: none
- Grade: V · tier feel · refute: stands
- Verify: Ask 'Which jobs are ready to collect?'; the answer is in the DOM in the same frame as the response arrives, no setTimeout loop in ask()

### 7. Reasoning open while thinking, collapsed after · adopt
- What: `ai.reasoning-disclosure`, form `label-only` [none]
- Where: [public/assistant.html:40](public/assistant.html#L40)
- Because: Freewheel's assistant puts a grey Reasoning block above every answer ('The person asked about job 1046. I should look it up…'), so the answer a mechanic came for sits below a paragraph they did not ask for
- Evidence: p.audience, p.frequency
- Cost: effort S; a11y: 4.1.2 aria-expanded via native details/summary; risk: none
- Grade: V · tier feel · depends on ai.smooth-stream · refute: stands
- Verify: Each answer box shows the answer first and a closed <details> 'Reasoning' that opens on click

### 8. Degrade by region, not by page · adopt
- What: `load.degraded-partial`, form `region-error` [none]
- Where: [public/job.html:38](public/job.html#L38) (product)
- Because: Freewheel's job page loads the job, its messages and the supplier stock check in one Promise.all, so whenever the supplier service fails (it returns 503 for every job id divisible by 3, such as 1041 and 1044) the whole page becomes 'Couldn't open this job' and the mechanic cannot change status, read notes or text the customer; status failures also surface as a browser alert()
- Evidence: p.purpose, p.audience
- Cost: effort S; a11y: 4.1.3 one polite status for the stock region; replaces alert() with inline text; risk: the total must say when supplier data is missing rather than hide it
- Grade: V · tier flow · refute: stands
- Verify: Open job.html?id=1041: the job, notes, parts and messages render, the Supplier column reads 'Stock check unavailable · Retry', and Retry refetches only /api/stock

### 9. Plan first, approve consequential actions · adopt
- What: `ai.plan-approve`, form `approve-per-action` [none]
- Where: [public/assistant.html:40](public/assistant.html#L40)
- Because: Freewheel's assistant writes to the job record as soon as a question contains 'note', 'log', 'record' or 'file' (file_note appends to the job notes in the same request), and customers see those notes when they collect; a phrase like 'record what the customer said about job 1052' gets filed with no chance to check it
- Evidence: p.traits, p.audience
- Cost: effort M; a11y: 2.2.1 no timeout, 2.4.3 focus to the approval card; risk: server must split file_note into propose and confirm
- Grade: C · tier flow · refute: stands
- Verify: Ask 'note on 1052: rear hub has play'; the answer shows the note and job with Add note / Don't add, and GET /api/jobs/1052 has no new note until Add note is pressed

### 10. Undo instead of confirm · adapt
- What: `undo.instead-of-confirm`, form `undo-message` [none], adapted: Freewheel's job page already offers Undo after removing a part, but the toast hides after 6 s; keep it until the next action or dismiss, and give the same Undo to a status change, especially 'Collected', which drops the job off the board with no route back from the UI
- Where: [public/job.html:73](public/job.html#L73)
- Because: On Freewheel's job page a mechanic who picks Collected instead of Ready to collect loses the job from the board, and the part Undo vanishes on a timer while they are still at the stand
- Evidence: p.traits, p.frequency
- Cost: effort S; a11y: 2.2.1 fixed (no timeout), 4.1.3 role=status already on #toast; risk: status Undo posts the previous status back; the activity feed logs both
- Grade: V · tier flow · refute: stands
- Verify: Remove a part, wait 10 s: Undo still shows. Move job 1046 to Collected: an Undo appears and restores 'In the stand'

### 11. Enter submits, multi-line uses Cmd/Ctrl+Enter · adapt
- What: `form.textarea-submit`, form `enter-sends` [none], adapted: Freewheel's message box sends on every Enter with no way to add a line; keep Enter to send but let Shift+Enter insert a newline, skip sending while e.isComposing, and show 'Enter to send, Shift+Enter for a new line' under the box
- Where: [public/job.html:128](public/job.html#L128)
- Because: Freewheel's customer texts are chat-like, so Enter-sends fits, but a mechanic writing a two-line quote today sends half of it by accident
- Evidence: p.input, p.core_verbs
- Cost: effort S; a11y: 3.2.2 hint makes the submit predictable; risk: none
- Grade: C · tier flow · refute: stands
- Verify: On job 1046 type a line, press Shift+Enter, type another, press Enter; one two-line message is sent

### 12. The URL holds the view state · adopt
- What: `nav.url-as-state`, form `replace-debounced` [none]
- Where: [public/jobs.html:66](public/jobs.html#L66)
- Because: Freewheel's Jobs board keeps its search box and status filter only in the page, so a mechanic who filters to 'Waiting on parts', opens a job and comes back (or reloads after booking one in) lands on the unfiltered board and filters again
- Evidence: p.frequency, p.traits
- Cost: effort S; a11y: 2.4.2 title can name the filter; risk: customer names in the query string stay in the counter browser's history; acceptable on a shop machine, and nothing leaves the origin
- Grade: V · tier flow · refute: stands
- Verify: Filter to 'Waiting on parts', search 'trek', open a job, press Back: jobs.html?status=Waiting+on+parts&q=trek shows the same filtered list

### 13. Zero-result recovery · adopt
- What: `search.zero-results`, form `relax-filters` [none]
- Where: [public/jobs.html:57](public/jobs.html#L57)
- Because: Freewheel's board says only 'No jobs match.' when, say, the status filter is 'Ready to collect' and the customer's bike is still In the stand; staff at the counter need the one click that clears the status filter, or a Book in prefilled with the typed name when the bike is not on the board
- Evidence: p.purpose, p.audience
- Cost: effort S; a11y: 4.1.3 announce '0 jobs' as status; risk: none
- Grade: R · tier flow · refute: stands
- Verify: Pick 'Ready to collect' and search 'Nadia'; the empty row names both filters with Clear status and Clear search, and 'Book in Nadia' prefills the Customer field

### 14. Defaults so setup can wait · adopt
- What: `start.defaults-postpone`, form `default-and-skip` [none]
- Where: [public/setup.html:25](public/setup.html#L25) (product)
- Because: Freewheel's app.js redirects every page to setup.html until all 17 required fields are filled (SMS sender name, invoice prefix, tax rate, tyre pressure units…), though the job board, booking and messages work with none of them and money() already falls back to GBP; a shop owner cannot book in the first bike until they finish
- Evidence: p.audience, p.purpose
- Cost: effort S; a11y: none; risk: a settings screen must exist for the postponed fields; until then they stay on setup as optional
- Grade: R · tier flow · depends on form.smart-defaults · refute: stands
- Verify: Clear localStorage, open index.html: setup asks only Shop name (others optional and prefilled); after saving, Today loads and a bike can be booked in

### 15. Defaults chosen for the user · adopt
- What: `form.smart-defaults`, form `context-default` [none]
- Where: [public/setup.html:25](public/setup.html#L25) (u1 #setup-form)
- Because: Freewheel's setup makes a shop owner pick a time zone and currency from lists although the browser knows both, and asks for standard turnaround and free storage although the shop's own handbook states three working days and seven days
- Evidence: p.purpose, p.frequency
- Cost: effort S; a11y: 3.3.2 labels stay visible; risk: a browser locale outside the listed options must leave the select on 'Choose'
- Grade: V · tier flow · refute: stands
- Verify: Open setup.html in a browser set to Europe/London; Time zone shows Europe/London, Currency GBP, turnaround 3, free storage 7

### 16. Focus the first error on submit · adapt
- What: `form.focus-first-error`, form `focus-field` [none], adapted: Freewheel's Book in form is novalidate and on a missing field only writes 'Customer, bike and work are required.' under the row; focus the first empty one of customer, bike, work and point aria-describedby at the message
- Where: [public/jobs.html:32](public/jobs.html#L32)
- Because: At Freewheel's counter the Book in form is filled while the customer waits; when the bike field is left empty the generic line appears but focus stays on the button, so staff have to find the gap themselves
- Evidence: p.input, p.audience
- Cost: effort S; a11y: 3.3.1, 2.4.3 improve; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Submit Book in with only Customer filled; focus lands in Bike and a screen reader reads the message

### 17. Tool calls as stateful inline cards · adapt
- What: `ai.tool-call-card`, form `one-line` [none], adapted: Freewheel's assistant prints 'Called lookup_job', 'Called check_stock', 'Called file_note'; say the act and result in shop words instead ('Looked up job 1046 · Trek FX 3, In the stand', 'Checked stock · Cassette 11-32 out, 5 working days', 'Filed a note on job 1052'), each expandable to the raw result
- Where: [public/assistant.html:40](public/assistant.html#L40)
- Because: Freewheel's assistant answers rest on a stock check or a note it filed, and staff relay those to customers; tool names in code font say nothing about what was looked up or written
- Evidence: p.audience, p.purpose
- Cost: effort S; a11y: 4.1.2 details/summary for expand; state in words; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Ask 'Check stock for job 1046'; the step line names the part and its stock state, and expands to the result

### 18. Disclose AI output and keep a footprint · adopt
- What: `ai.disclosure`, form `action-badge` [none]
- Where: [public/job.html:183](public/job.html#L183)
- Because: Freewheel's 'Draft an update' puts assistant text straight into the box that texts the customer, and the assistant's file_note appends to job notes customers see at collection, with nothing marking either as machine-written
- Evidence: p.audience, p.traits
- Cost: effort S; a11y: 1.1.1 label in text; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Press Draft an update on job 1050: a 'Drafted by the assistant, check before sending' line shows under the box until the text is edited; a note filed by the assistant shows '(assistant)' in Notes

### 19. Numbers shown with what they compare to · adapt
- What: `viz.comparison-context`, form `vs-target` [none], adapted: Freewheel's Today tiles: rename 'Takings' to 'Takings this week' (the server field is takingsWeek), and show turnaround against the handbook's three-working-day standard ('3.4 days · standard 3'); leave Bikes in and Ready to collect as plain counts, which are inventories
- Where: [public/index.html:30](public/index.html#L30)
- Because: Freewheel's Today page shows 'Takings £1,864' with no period and 'Turnaround 3.4 days' with no target, so the owner cannot tell whether either is good
- Evidence: p.purpose, p.audience
- Cost: effort S; a11y: 1.4.1 over-target in words, not colour; risk: standard should come from settings.turnaround once set
- Grade: V · tier flow · refute: stands
- Verify: Today shows 'Takings this week' and turnaround with 'standard 3 days'

### 20. Tables keep their labels on narrow screens · adopt
- What: `table.mobile-labels`, form `stacked-labelled` [none]
- Where: [public/job.html:114](public/job.html#L114)
- Because: Freewheel's parts table has a 540px min-width, so on a mechanic's phone at the stand SKU, part, supplier, price and Remove scroll sideways and the Remove button sits off screen
- Evidence: p.platforms, p.input
- Cost: effort S; a11y: 1.3.1 keep table semantics, 1.4.10 improves; risk: tfoot labour and total rows must stack too
- Grade: C · tier flow · refute: stands
- Verify: At 390px wide on job 1046 every part shows its labels and Remove without horizontal scroll

### 21. Count on the app icon · adopt
- What: `pwa.badging`, form `count` [none]
- Where: [public/app.js:58](public/app.js#L58) (product)
- Because: Freewheel already polls /api/inbox every 30 s for unread customer replies and shows the count on the Jobs tab; when the installed app sits behind other windows at the counter, the same count on its icon tells staff a customer has replied
- Evidence: p.traits, p.frequency
- Cost: effort S; a11y: 1.4.1 in-app count already in text; risk: not on Android; count must clear when it hits 0
- Grade: V · tier flow · support: limited (Chrome 81 and Edge 81 on desktop, Safari 17, Safari iOS 16.4 for Home Screen web apps; not Firefox, not Android), checked 2026-12-2 · refute: stands
- Verify: In the installed app with job 1041 unread, the icon shows 5; open job 1041 and after the next poll the icon shows 4

## Off catalogue

### 1. Text typed in a job's customer message box is kept per job (localStorage keyed b · adopt
- What: Text typed in a job's customer message box is kept per job (localStorage keyed by job id) and restored with a 'Restored your draft · Discard' line, and 'Draft an update' inserts its draft below typed text instead of replacing it
- Where: [public/job.html:128](public/job.html#L128)
- Because: Freewheel's mechanics write quotes to customers ('extra work over £20, text and wait for a yes' per the handbook) and press Draft an update to get the status line, which silently wipes the quote they already typed
- Evidence: p.frequency, p.audience
- Cost: effort S; a11y: 4.1.3 announce the restore line; risk: stale drafts; clear on send
- Grade: J · tier flow · refute: stands
- Verify: Type 'Pads are worn, £14 extra?' on job 1046, press Draft an update: both texts are in the box. Reload: the draft comes back with a Discard link. Send clears it

- Avoid when: A beforeunload prompt on every exit; drafts that outlive the send (clear on send)

### 2. The Book in form's Customer and Phone fields carry autocomplete='off' because th · adopt
- What: The Book in form's Customer and Phone fields carry autocomplete='off' because they hold a third party's details, keeping type='tel'
- Where: [public/jobs.html:32](public/jobs.html#L32)
- Because: Freewheel's Book in form records the customer's details, not the staff member's; the block's own Avoid says fields about someone other than the user must not use personal tokens
- Evidence: p.platforms, p.audience
- Cost: effort S; a11y: 1.3.5 not applicable to third-party fields; risk: none
- Grade: J · tier flow · refute: stands
- Verify: Focus Customer on jobs.html in Chrome with autofill data saved; no personal autofill suggestion appears

- Avoid when: Removing type='tel' or the phone keyboard; changing the setup form, whose name and phone are the user's own

### 3. An inline 'Add part' row under the parts table with SKU, name, price and quantit · adopt
- What: An inline 'Add part' row under the parts table with SKU, name, price and quantity, posting to the existing POST /api/jobs/:id/parts and updating the total in place
- Where: [public/job.html:114](public/job.html#L114)
- Because: Freewheel's job page can remove a part (and undo) but has no way to add one, though the server already accepts POST /parts and the handbook tells mechanics to add new pads to the job after a bleed
- Evidence: p.purpose, p.audience
- Cost: effort M; a11y: labelled inputs, 3.3.1 errors inline; risk: new parts need a stock check; show 'not checked' until reload
- Grade: J · tier flow · refute: stands
- Verify: On job 1046 add 'BP-RES Brake pads, resin £14'; the row appears, the total rises by £14, and a reload keeps it

- Avoid when: Turning it into a full parts catalogue or stock manager; the supplier check stays a read-only column

### 4. Every job number the assistant names in an answer or a tool result is a link to  · adopt
- What: Every job number the assistant names in an answer or a tool result is a link to job.html?id=N
- Where: [public/assistant.html:40](public/assistant.html#L40)
- Because: Freewheel's assistant answers say 'Open job 1050 to send it or change it first' and list jobs by number as plain text, so staff retype the number into the board search
- Evidence: p.audience, p.core_verbs
- Cost: effort S; a11y: 2.4.4 link text is the job number plus customer; risk: answers are rendered as textContent today; build links from tool results, not by injecting HTML
- Grade: J · tier flow · refute: stands
- Verify: Ask 'Which jobs are ready to collect?'; each listed job number is a link that opens that job

- Avoid when: Linking numbers that are not job ids (prices, SKUs, dates); match only the 10xx job range the server uses

### 5. Jobs whose promised date has passed and are not Ready to collect show 'overdue'  · adopt
- What: Jobs whose promised date has passed and are not Ready to collect show 'overdue' in words beside the due date, and the status filter gains 'Overdue'
- Where: [public/jobs.html:66](public/jobs.html#L66)
- Because: Freewheel's board prints only 'due 14 Dec' on each row while the assistant already computes which jobs are past their promised date; the handbook makes the promised date a commitment to the customer
- Evidence: p.purpose, p.audience
- Cost: effort S; a11y: 1.4.1 text label; risk: compare dates in the shop's time zone
- Grade: J · tier flow · depends on i18n.locale-format · refute: stands
- Verify: On 21 Dec, a job promised 18 Dec and In the stand shows 'overdue' on the board

- Avoid when: Colour alone; flagging Ready to collect jobs, which are waiting on the customer, not the shop

## Already there

- `surface.color-scheme` on s0 (s0.color_scheme)
- `type.tabular-nums` on s185 (s185.tabular)
- `motion.theme-switch` on s1 (s1.transition)
- `form.focus-first-error` on s23 (s23.validates_on)
- `form.submit-stays-enabled` on s23 (s23.disabled_until_valid)
- `form.autocomplete-tokens` on s4 (s4.autocomplete_missing)
- `ai.prompt-suggestions` on s193 (p.audience)
- `nav.real-links` on s192 (p.platforms)
- `nav.recents-pins` on s0 (p.frequency)

## Considered and rejected

**evidence-thin**
- `type.hierarchy-roles` on s25: Freewheel's screens already run h1 2rem, h2 1.375rem, body 1rem and an uppercase .label; the setup and job screens read in order, nothing competes
- `type.line-height-by-size` on s25: Freewheel's app.css already sets h1 1.2, h2 1.3 and body 1.5, which is the stepped form
- `type.three-text-levels` on s26: Freewheel already has --text and --muted, used for job sub-lines, feed times and ledes; a third level has no metadata that needs it
- `type.text-box-trim` on s2: Freewheel's buttons and pills use the system face and sit centred in the screenshots; nothing reads low or high
- `surface.alpha-borders` on s28: Freewheel draws panels on one surface colour per theme with --line tuned for each; there are no tinted sections where an opaque border looks pasted on
- `form.field-sizing` on s8: Freewheel's address box is filled once at setup and the customer text box already has three rows for SMS-length texts; growth would push Send down on the job page for little gain
- `list.no-dead-zones` on s180: Freewheel's job rows are full-width links with 0.75rem padding separated only by a border, so hit areas already touch
- `feedback.anti-flicker-guard` on s177: Freewheel's bike tag page fetches one job and shows an ellipsis in the number slot; the load is under half a second and nothing blinks
- `feedback.confirm-on-control` on s2: Freewheel's Finish setup navigates to Today on success, so the next screen is the confirmation
- `list.swipe-actions` on s180: Freewheel's job rows have no dominant per-row action; a job is opened, not archived from the board
- `ai.stick-to-bottom` on s193: Freewheel's assistant answers are a few lines and arrive in one piece; the scrollIntoView runs once per answer, not on a live stream
- `surface.scroll-edge-shade` on s24: Freewheel's sticky header already has a permanent 1px --line border, which separates it from content beneath
- `surface.scrollability-hints` on s190: Freewheel's activity feed uses the visible system scrollbar on desktop and rows cut off at the box edge already show there is more
- `load.skeleton-layout-true` on s177: Freewheel's job page waits 1.6 s only because it blocks on the supplier stock call; once that loads on its own (load.degraded-partial) the job and messages arrive in about 400 ms, under the 1 s skeleton floor
- `form.paste-friendly` on s4: Freewheel's fields block no paste and take free text; nothing to clean up
- `form.name-fields` on s5: Freewheel already uses one free-text name field for the staff name and for customers
- `form.textarea-submit` on s8: Freewheel's setup address textarea does not submit on Enter; nothing to change
- `table.frozen-header-id` on s185: Freewheel's parts table has a handful of rows and never scrolls vertically
- `table.inline-edit` on s185: Freewheel's parts rows are fixed-price items with quantity 1 from the seed; the gap is adding a part at all, not editing one
- `table.paging-model` on s189: Freewheel's activity feed already returns the last 30 events and polls for new ones; nobody pages back through it
- `start.teaching-empty` on s191: Freewheel's Recently opened panel already says 'Jobs you open will show up here.', which is the pull-tip form
- `start.sample-data` on s0: Freewheel is a shop's live job board; sample jobs would mix with real customers' bikes
- `start.contextual-tips` on s0: Freewheel has no tour to replace and its few screens are labelled in the shop's own words
- `search.recents` on s181: Freewheel's searches are a different customer each time; Recently opened jobs on Today already cover going back
- `search.scope` on s181: Freewheel's board search has one scope (open jobs) and the placeholder says what it matches
- `undo.tiered-guard` on s183: Freewheel has no catastrophic deletes; parts and statuses are reversible
- `status.recoverable-error` on s29: Freewheel's setup error sits by the button, keeps every field, and says to fill in every field; the real gaps (job page failing whole on a stock error, alert() on status) are carried by load.degraded-partial and load.interaction-budget
- `status.activity-history` on s0: Freewheel has no user accounts, so a per-job timeline could not say who changed what; the Today activity feed already logs status moves by job
- `ai.progress-trace` on s193: Freewheel's assistant runs take 1.4 to 2.6 s with one to three tool calls, well under the 10 s the block needs
- `i18n.language-switch` on s0: Freewheel is one English-speaking shop's tool; the locale work it needs is dates and currency, not language
- `nav.back-restores` on s0: Freewheel's pages are plain multi-page documents with no unload listener or no-store header, so bfcache can already restore the board; once nav.url-as-state holds the filter, a reload restores it too
- `load.wait-ladder` on s177: Freewheel's bike tag page waits well under a second for one job; its ellipsis placeholder is enough
- `load.stale-while-revalidate` on s177: Freewheel's tag page is opened once per booking to print; a cached copy would not save a visible wait
- `pwa.install` on s0: Freewheel is set up once per shop on a counter machine; the browser's own install control is enough for that one install
- `pwa.share-target` on s0: Freewheel has nothing people share into it from other apps
- `scroll.pull-to-refresh` on s189: Freewheel's activity feed polls every 15 s and already has a Refresh button

**cost-exceeds-gain**
- `type.tracking-by-size` on s25: Freewheel uses the system UI stack, whose display cuts already tighten at 2rem; tuning tracking adds nothing a mechanic at the counter would notice
- `type.balance-pretty` on s25: Freewheel's headings are one line ('Jobs on the board', 'Job 1046: Trek FX 3'); the handbook prose already caps at 68ch, so a lone last word is the only gain
- `type.stable-weight` on s192: Freewheel's nav bolds the current page only on page load (aria-current, one multi-page document per screen), so no sibling shifts while anyone is looking
- `layout.input-capability-queries` on s0: Freewheel's four hover rules only tint nav links, buttons and job rows with --sunk; on a workshop tablet a sticky tint after a tap is cosmetic and nothing is revealed on hover
- `surface.overscroll-canvas-match` on s0: Freewheel's header is --surface on a --bg page; the two are near-identical off-whites (or greys in dark), so the bounce band barely differs
- `form.customizable-select` on s9: Freewheel's selects (work type, status, time zone) are plain text options used on workshop phones too, where base-select loses the OS picker
- `feedback.press-scale` on s2: Freewheel's buttons already tint to --sunk on hover and disable while their request runs; a scale on Book in or Update adds motion to a counter tool without telling the mechanic anything new
- `feedback.number-roll` on s188: Freewheel's Today stats are counts a mechanic glances at; rolling digits is decoration in a utilitarian counter tool
- `list.remove-collapse-undo` on s184: Freewheel's parts table holds one to three rows per job and already shows an Undo toast after Remove; a collapse animation on a three-row table adds motion with no row-shift problem to solve
- `list.empty-transition` on s180: Freewheel's board empties only when a filter matches nothing, which is a zero-results state, not an achievement
- `surface.press-elevation` on s2: Freewheel's buttons are flat with a border and no shadow; adding elevation to sink would be a new visual language for no information
- `nav.cross-document-transitions` on s0: Freewheel is a multi-page counter tool whose pages wait on API calls after load; a crossfade between Jobs and Job would animate a near-empty page and add motion to the most frequent navigation
- `form.validation-timing` on s23: Freewheel's setup form is filled once, almost every field is an empty required field on first pass (which the block leaves to submit), and start.defaults-postpone would cut it to a few fields
- `form.draft-recovery-guard` on s23: Freewheel's setup is a one-off form; a leave guard there protects little
- `form.address-lookup` on s8: Freewheel's shop address is typed once at setup; a lookup service adds a dependency for one field
- `search.autocomplete` on s181: Freewheel's board search already filters the list as you type over a few dozen jobs; the list is the suggestion
- `undo.soft-delete` on s183: Freewheel's removed parts are a line on one job and come back with Undo; a trash view for parts is out of scale
- `status.offline-queue` on s0: Freewheel's writes are status changes and messages on jobs that several staff share in real time; a queued 'Ready to collect' replayed later could contradict the counter, and the shop has a wired counter machine
- `nav.peek-split-view` on s180: Freewheel's job page is a full workspace (status, notes, parts, messages, tag) used on phones at the stand as well as the counter; squeezing it beside the board would cramp both
- `kbd.command-palette` on s0: Freewheel has four pages and the board search already finds a job by number or name
- `overlay.message-routing` on s29: Freewheel has one toast (Undo) and one alert(); fixing the alert inside load.degraded-partial is enough, a routing rule is overhead

**no-surface**
- `layout.optical-alignment` on s27: Freewheel's only icon is the brand mark beside the shop name; there are no icon buttons to align
- `layout.safe-areas` on s0: Freewheel's viewport meta has no viewport-fit=cover and no fixed bottom bar except the job toast, so the insets are 0
- `feedback.selection-glide` on s194: Freewheel's handbook contents list has no selection indicator at all; it is a plain list of anchor links
- `table.saved-views` on s185: Freewheel's parts table is a per-job list of one to three parts, not a browsable table
- `table.columns-persisted` on s185: Freewheel's parts table has five fixed columns nobody needs to rearrange
- `table.density-toggle` on s185: Freewheel's parts table is a few rows; density makes no difference

**native-does-it**
- `gesture.keyboard-avoidance` on s186: Freewheel's message box is in normal flow with Send directly beneath and no fixed bar; the browser scrolls the focused textarea into view on phones
- `form.typeable-dates` on s15: Freewheel's only date-like inputs are opening and closing times, native type=time fields that accept typing

**conflict**
- `nav.prerender-on-intent` on s0: Freewheel's job page calls GET /api/jobs/:id on load, which clears the job's unread flag server-side, so a speculative prerender on hover would mark customer replies read without anyone seeing them
- `scroll.pull-to-reveal` on s181: Freewheel's board search is how staff find a customer's bike at the counter; hiding it adds a step to a core task
- `gesture.hold-to-confirm` on s183: Freewheel's part Remove is reversible and already has an Undo toast; a hold would add friction to a routine edit
- `gesture.slide-to-confirm` on s183: Freewheel's part Remove is reversible with Undo; a slide guard is for the irreversible
- `overlay.search-expand` on s181: Freewheel's board search is a main task at the counter and should stay a visible field
- `form.one-thing-per-page` on s23: Freewheel's setup should shrink (start.defaults-postpone), not be split across 17 pages
- `start.teaching-empty` on s180: Freewheel's board is only empty when a search or status filter excludes everything, which is search.zero-results' case
- `search.typo-tolerance` on s181: Freewheel's search matches customer names and job numbers, where silent correction would pick a different customer's bike

**withdrawn**
- `type.tabular-nums` on s188: Names Freewheel's Today tiles, but the claim that they refresh in place is wrong: index.html fetches /api/summary once on load and never again

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.hue-consistent-neutrals`, `surface.banding-avoidance`, `type.proximity-grouping`, `layout.container-queries`, `layout.logical-properties`, `feedback.button-to-progress`, `feedback.icon-swap-crossfade`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `start.permission-priming`, `form.save-status`, `form.forgiving-formats`, `table.differences-only`, `load.long-job-survives`, `nav.remember-last-choice`, `overlay.side-panel-over-modal`, `overlay.selection-toolbar`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

**deferred**
- `list.partial-update` after a measured filter latency on the Jobs board (the crawl stopped at setup.html, so the engine has no load_ms for it): From source, Freewheel's board keeps old rows clickable for about 750 ms (250 ms debounce plus a 500 ms server wait) after a search or status change with no pending cue; dim-in-place with no transition and a count announcement would fit, but the pattern rests on a load time nobody has measured on this board yet
- `trust.export` after a persistent job store (the server keeps jobs in memory and loses them on restart): Freewheel holds customers' names, phones and messages, so an export of jobs is worth having, but today there is nothing durable to export

## Ruled out by profile

- `ai.streaming-stop`: needs trait:ai
- `ai.regenerate-branch`: needs trait:ai
- `ai.citations`: needs trait:ai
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
- `type.hierarchy-roles`: Freewheel's screens already run h1 2rem, h2 1.375rem, body 1rem and an uppercase .label; the setup and job screens read in order, nothing competes
- `type.line-height-by-size`: Freewheel's app.css already sets h1 1.2, h2 1.3 and body 1.5, which is the stepped form
- `type.three-text-levels`: Freewheel already has --text and --muted, used for job sub-lines, feed times and ledes; a third level has no metadata that needs it
- `type.text-box-trim`: Freewheel's buttons and pills use the system face and sit centred in the screenshots; nothing reads low or high
- `surface.alpha-borders`: Freewheel draws panels on one surface colour per theme with --line tuned for each; there are no tinted sections where an opaque border looks pasted on
- `form.field-sizing`: Freewheel's address box is filled once at setup and the customer text box already has three rows for SMS-length texts; growth would push Send down on the job page for little gain
- `list.no-dead-zones`: Freewheel's job rows are full-width links with 0.75rem padding separated only by a border, so hit areas already touch
- `feedback.anti-flicker-guard`: Freewheel's bike tag page fetches one job and shows an ellipsis in the number slot; the load is under half a second and nothing blinks
- `feedback.confirm-on-control`: Freewheel's Finish setup navigates to Today on success, so the next screen is the confirmation
- `list.swipe-actions`: Freewheel's job rows have no dominant per-row action; a job is opened, not archived from the board
- `ai.stick-to-bottom`: Freewheel's assistant answers are a few lines and arrive in one piece; the scrollIntoView runs once per answer, not on a live stream
- `surface.scroll-edge-shade`: Freewheel's sticky header already has a permanent 1px --line border, which separates it from content beneath
- `surface.scrollability-hints`: Freewheel's activity feed uses the visible system scrollbar on desktop and rows cut off at the box edge already show there is more
- `load.skeleton-layout-true`: Freewheel's job page waits 1.6 s only because it blocks on the supplier stock call; once that loads on its own (load.degraded-partial) the job and messages arrive in about 400 ms, under the 1 s skeleton floor
- `form.paste-friendly`: Freewheel's fields block no paste and take free text; nothing to clean up
- `form.name-fields`: Freewheel already uses one free-text name field for the staff name and for customers
- `form.textarea-submit`: Freewheel's setup address textarea does not submit on Enter; nothing to change
- `table.frozen-header-id`: Freewheel's parts table has a handful of rows and never scrolls vertically
- `table.inline-edit`: Freewheel's parts rows are fixed-price items with quantity 1 from the seed; the gap is adding a part at all, not editing one
- `table.paging-model`: Freewheel's activity feed already returns the last 30 events and polls for new ones; nobody pages back through it
- `start.teaching-empty`: Freewheel's Recently opened panel already says 'Jobs you open will show up here.', which is the pull-tip form
- `start.sample-data`: Freewheel is a shop's live job board; sample jobs would mix with real customers' bikes
- `start.contextual-tips`: Freewheel has no tour to replace and its few screens are labelled in the shop's own words
- `search.recents`: Freewheel's searches are a different customer each time; Recently opened jobs on Today already cover going back
- `search.scope`: Freewheel's board search has one scope (open jobs) and the placeholder says what it matches
- `undo.tiered-guard`: Freewheel has no catastrophic deletes; parts and statuses are reversible
- `status.recoverable-error`: Freewheel's setup error sits by the button, keeps every field, and says to fill in every field; the real gaps (job page failing whole on a stock error, alert() on status) are carried by load.degraded-partial and load.interaction-budget

## Coverage

- Screens: u1 http://127.0.0.1:6103/index.html (driven), u2 http://127.0.0.1:6103/setup.html (driven), u3 http://127.0.0.1:6103/job.html (driven), u4 http://127.0.0.1:6103/jobs.html (driven), u5 http://127.0.0.1:6103/assistant.html (driven), u6 http://127.0.0.1:6103/handbook.html (driven), u7 http://127.0.0.1:6103/tag.html (driven)
- Packets answered: 11; skipped: signature: no candidates
- Changed by the reviewer: nothing
- Assumptions: Nobody to ask: audience and frequency inferred from the handbook ('book it in on the Jobs screen while the customer is still with you') and the seeded board of 24 open jobs Register utilitarian: a work tool used under time pressure at a counter; no expressive flourishes wanted The crawler was redirected to setup.html on every screen because localStorage had no settings; surfaces for Today, Jobs, Job, Assistant and Handbook are added from source pwa and records traits hold: manifest + sw.js, and jobs are long-lived records with notes and messages
- Scouting: skipped (--offline). Refute pass: {"stands":26,"falls":0,"unsure":0}.
- Requests held and aborted while probing: 0

## Offer

- Build first: load.interaction-budget (s0). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
