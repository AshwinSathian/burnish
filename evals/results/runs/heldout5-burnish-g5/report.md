# burnish report: Fleet · Fleetbook

Reviewed 2026-12-21 · 8 screen(s) · 286 surfaces · burnish 1

## Where it stands

*1 surface(s) were stated by the reviewer, not detected.*

Fleetbook (Harbour Logistics' fleet maintenance log) is a sound utilitarian tool; the upgrades worth making are in its two core tasks and its failure paths, not its look. First, the daily walkaround check: stop pre-ticking all six items OK, remember the driver's name, and catch a wrong registration before submit. Second, Log a service: default date and currency, accept invoice-style amounts, and guard a half-typed form. Third, failures: errors now vanish in a 3.2 s toast or never show (empty vehicle selects, 'Vehicle not found' when only depots failed); move them in place with retry, and stop vehicle saves overwriting other people's fields. Then fleet-table state in the URL, a sticky header, and no blank reload on return. Motion, type and surface patterns were rejected for this register.

Already there: 2 foundation, 3 feel, 6 flow, 0 signature.

First three moves: **i18n.locale-format** (s135); **load.skeleton-layout-true** (s113); **feedback.instant-pending** (s191).

## House rules

- **motion.** Fleetbook moves nothing: colour and opacity changes only, under 150 ms, and no open, close or travel animation on menus, dialogs, sheets or page changes. The one allowed micro form is dimming a list region while it reloads. *(from p9, r56, r60, r49, r50)*
- **feedback and messages.** Errors stay where the failure happened (the row, the field, the form footer, the region) until resolved; the toast only confirms successes the person cannot already see. Every write button shows its pending label from the click. *(from p24, p19, p22, p6, r57)*
- **forms.** Defaults come from the workspace and the person's own last entry, never from a guess about the answer: safety checks start unanswered. Accept what people copy from invoices and normalise it on blur; check what can be checked locally before submit, and keep what was typed when leaving or failing. *(from p15, p14, p13, p11, p12, r55)*
- **lists and data.** The fleet table stays a single, fully loaded, sortable table of every vehicle: no paging, virtualising, density or column options at this size. Keep its header in view, keep rows on screen while refreshing, and show numbers and units in the workspace's own locale. *(from p18, p9, p21, p5, r42)*
- **navigation and state.** Anything that changes which vehicles are shown lives in the URL; links back to the fleet return to that URL. Saves send only the fields the person changed, so two people on one vehicle do not overwrite each other. *(from p16, p20, r54)*
- **loading.** Every load names itself in its region ('Loading vehicles…') and ends in content or an in-place error with Try again; a returning page shows its last data while it refreshes. *(from p10, p19, p21, r57)*
- **keyboard.** Every overlay has a visible Close and closes on Escape and Back; keyboard and pointer paths stay instant, with no shortcut layer added for a five-page tool. *(from p8, r55)*
- **emphasis.** Fleetbook spends no emphasis budget: status badges carry the only colour on the table, one primary button per page, and no signature flourish anywhere. *(from r40, r37, r51)*

## Roadmap

### 1. Dates, numbers and money formatted for the reader's locale · adapt
- What: `i18n.locale-format`, form `intl-formatters` [none], adapted: Take the locale, currency and distance unit from Fleetbook's own workspace settings (country GB/IE, currency GBP/EUR, distance mi/km) instead of the browser, and route every figure through one set of formatters built from them.
- Where: u4 button:nth-of-type(1) > span:nth-of-type(2)
- Because: Fleetbook's Settings let a workspace choose Ireland, EUR and kilometres, but app.js hard-codes en-GB, vehicle.js appends ' mi' to every odometer reading, the fleet mileage column has no unit, and the Ask answer for spend hard-codes '£'; an Irish depot sees miles and pounds whatever it picked.
- Evidence: p.traits, p.audience, s135.tabular
- Cost: effort M; a11y: 3.1.1: html lang follows the workspace locale (en-GB or en-IE); risk: stored mileage is in one unit; converting for display needs the unit recorded with each reading
- Grade: V · tier foundation · refute: stands
- Verify: Set Settings to Ireland, EUR, Kilometres; the vehicle page service list, fleet mileage column and an Ask spend answer show km and EUR.

### 2. Skeletons that match the content, handed off in place · adapt
- What: `load.skeleton-layout-true`, form `static-matched` [none], adapted: No skeleton blocks: the vehicle select itself is disabled with a 'Loading vehicles…' option until /api/vehicles returns, then enabled with the list in place; on failure the option says the list could not load with a retry.
- Where: [public/checks.js:21](public/checks.js#L21) (u3 body)
- Because: On Fleetbook's walkaround check page (and Log a service) the Vehicle select sits enabled but empty for about 1.5 s, so a driver who taps it in the yard sees only 'Choose a vehicle' and nothing to pick, and if the call fails nothing ever says why.
- Evidence: s113.load_ms, s113.skeleton, p.core_verbs
- Cost: effort S; a11y: 4.1.2: disabled state and option text are announced; no motion; risk: none
- Grade: V · tier feel · refute: stands
- Verify: Throttle to slow 3G and open checks.html on a phone: the Vehicle select reads 'Loading vehicles…' and is disabled until the list arrives; block /api/vehicles and an error with retry appears.

### 3. Pending state on click · adopt
- What: `feedback.instant-pending`, form `label-swap` [none]
- Where: [public/settings.html:40](public/settings.html#L40) (u5 #invite-form)
- Because: Fleetbook's Send invite button has no pending state at all during its 0.5-0.9 s POST; a second click sends the same email again and comes back as 'That person is already in this workspace', which reads as a failure of the first invite.
- Evidence: s191.pending_state, p.frequency
- Cost: effort S; a11y: 4.1.2: aria-busy on the button while sending; status text announced through the existing toast region; risk: none
- Grade: C · tier feel · refute: stands
- Verify: Throttle the network, click Send invite twice quickly: one POST is sent and the button reads 'Sending…' until it returns.

### 4. Bottom sheet with detents, grabber and real exits · adopt
- What: `overlay.sheet-detents`, form `fixed-sheet` [none]
- Where: [public/index.html:60](public/index.html#L60) (u1 #quick-sheet)
- Because: On a phone, tapping a Fleetbook fleet row opens the vehicle quick-look sheet at 62vh with no visible Close button; it closes only by tapping the backdrop strip or Escape, and Android Back leaves the page. A Close button and Back closing the sheet give the depot lead an obvious way out.
- Evidence: p.platforms, p.input
- Cost: effort S; a11y: 2.1.1 and 4.1.2: a labelled Close button as first focusable element; focus returns to the row; risk: Back handling through history state must not double-navigate
- Grade: V · tier feel · refute: stands
- Verify: At 390 px width tap a fleet row: the sheet shows a Close button that closes it, and the device Back closes the sheet instead of leaving the fleet page.

### 5. Only the list region updates on filter · adopt
- What: `list.partial-update`, form `dim-in-place` [micro]
- Where: [public/index.html:29](public/index.html#L29) (u1 #fleet-table)
- Because: Pressing Refresh on Fleetbook's fleet table replaces all 26 rows with 'Loading vehicles…' for 1-1.8 s, so the depot lead loses their place and the filtered view; keeping the rows dimmed with aria-busy until the new list arrives keeps them visible.
- Evidence: s35.state_in_url, s35.rows
- Cost: effort S; a11y: 4.1.3: aria-busy on the table region and the existing count line updated once on arrival; risk: stale rows must not be clickable while pending (pointer-events: none)
- Grade: S · tier feel · refute: stands
- Verify: Filter to Cardiff Docks, press Refresh: the filtered rows stay visible at reduced opacity until the reload completes, then update in place.

### 6. Defaults chosen for the user · adapt
- What: `form.smart-defaults`, form `last-used` [none], adapted: Two changes to the walkaround form's defaults: the Driver field remembers the last name used on this device; and the six check items lose their pre-ticked OK so each must be answered before submit.
- Where: [public/checks.html:13](public/checks.html#L13) (u3 #check-form)
- Because: A Fleetbook driver retypes their own name into the walkaround check every morning, while all six checks (tyres, lights, mirrors, fluids, brakes, load security) arrive already ticked OK, so a check can be submitted without one item being looked at. The roadworthiness record should hold the driver's answer, and the name is the value worth carrying over.
- Evidence: p.frequency, p.purpose
- Cost: effort S; a11y: 3.3.2: each radiogroup marked required; the first unanswered item is focused on submit; risk: one extra tap per item for drivers; shared yard phones would carry the last driver's name, which stays editable
- Grade: V · tier flow · refute: stands
- Verify: Submit a check as 'Sam Patel', reload: Driver shows Sam Patel; no check item is pre-selected, and submitting with one unanswered focuses that item.

### 7. Defaults chosen for the user · adopt
- What: `form.smart-defaults`, form `context-default` [none]
- Where: [public/log.html:13](public/log.html#L13) (u2 #service-form)
- Because: Fleetbook's Log a service starts with an empty Date of service and a required Currency set to 'Choose…' with EUR first, though the Harbour Logistics workspace is set to GBP and most services are logged the day they happen; defaulting the date to today and the currency to the workspace currency removes two required choices from every entry.
- Evidence: p.frequency, p.purpose
- Cost: effort S; a11y: none; risk: a back-dated service needs the date changed; the default is visible so that is noticed
- Grade: V · tier flow · refute: stands
- Verify: Open log.html: Date of service shows today and Currency shows the workspace currency (GBP); change Settings to EUR and reload: Currency shows EUR.

### 8. Validate on leave, clear on fix · adopt
- What: `form.validation-timing`, form `blur-then-live` [none]
- Where: [public/checks.html:13](public/checks.html#L13) (u3 #check-form)
- Because: On Fleetbook's walkaround check the driver learns the typed registration does not match the chosen vehicle only after Submit, from a server error at the bottom of the form; checks.js already has every vehicle's registration from /api/vehicles, so the plate field can be compared on leaving it (ignoring case and spaces, as the server does) and the mismatch shown beside the field.
- Evidence: p.frequency, p.input, p.core_verbs
- Cost: effort S; a11y: 3.3.1: message tied with aria-describedby and aria-invalid; not announced while typing; risk: server check stays the authority
- Grade: R · tier flow · refute: stands
- Verify: Choose WU18 ACE, type 'wu18ace', tab away: no error. Type 'WU18 ACF', tab away: an inline mismatch message appears under the field and clears on the keystroke that fixes it.

### 9. Accept any reasonable format · adopt
- What: `form.forgiving-formats`, form `normalise-on-blur` [none]
- Where: [public/log.html:29](public/log.html#L29) (u2 #svc-cost)
- Because: Fleetbook's Cost field drops any keystroke that is not a digit or dot, so typing '£1,240.00' from a garage invoice silently becomes '1240.00' only if typed carefully, while a pasted '£1,240.00' passes the keystroke filter and then fails the pattern with 'Cost: check the format.'; the phone field likewise strips the spaces of '0117 496 0381'. Accepting the text and normalising currency symbols, commas and spaces on blur fits how invoices are copied in.
- Evidence: s57.autocomplete_missing, p.audience, p.input
- Cost: effort S; a11y: 3.3.1: the normalised value is shown back in the field, not changed silently on submit; risk: a comma used as a decimal separator in EUR invoices must be handled for an Irish workspace
- Grade: V · tier flow · refute: stands
- Verify: Type '£1,240.00' into Cost and tab away: the field shows 1240.00 and the form saves. Paste '0117 496 0381' into Garage phone: it is kept and saved.

### 10. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: u2 body
- Because: On Fleetbook's Log a service and Walkaround check pages a failed /api/vehicles leaves the Vehicle select empty and the recent list on 'Loading…' forever with no message, so a driver in the yard cannot tell whether to wait or retry; the fleet page already shows the cause and Try again in place, and these pages should do the same in the select's region.
- Evidence: s76.error_generic, s76.error_retry, p.core_verbs
- Cost: effort S; a11y: 3.3.1 and 4.1.3: the message is text in the region, announced through role=alert; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Block /api/vehicles and open checks.html and log.html: each shows 'Couldn't load vehicles' with Try again beside the Vehicle field; unblock and press it: the list fills.

### 11. A routing rule for feedback channels · adopt
- What: `overlay.message-routing`, form `inline-errors-only` [none]
- Where: [public/app.js:61](public/app.js#L61) (u1 #toast)
- Because: Fleetbook sends four failures to its 3.2 s toast: a failed status change from the fleet row menu, a failed vehicle save, 'Vehicle not found', and a failed workspace save. A depot lead who looks away misses that the van was not marked off road. Moving each to the place that failed (the row, the form's footer beside 'Last saved', the page heading, the Settings form) and keeping the toast for confirmations fixes it without a notification system.
- Evidence: s41.toast_errors, p.traits
- Cost: effort S; a11y: 3.3.1 and 4.1.3: errors stay until resolved, in text, in role=alert regions; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Make PATCH /api/vehicles/:id fail: from the row menu the row shows the error with Retry and the status is unchanged; on the vehicle page the error sits beside Save changes and stays until the next save.

### 12. Conflicting edits are caught and shown · adopt
- What: `status.conflict`, form `field-merge` [none]
- Where: [public/vehicle.html:17](public/vehicle.html#L17) (u6 #vehicle-form)
- Because: Fleetbook's vehicle record is edited by the fleet manager, depot leads and mechanics, but vehicle.js sends every field from the form on save, so a mechanic correcting mileage silently restores the old status or notes a depot lead changed minutes earlier. Sending only the fields this person changed, and checking updatedAt so a clash on the same field is shown with who saved it, stops the silent overwrite.
- Evidence: p.traits, p.audience
- Cost: effort M; a11y: 3.3.1: a clash names the field and the other person's value in text; risk: server must accept partial PATCH bodies (it already only writes keys present) and compare updatedAt
- Grade: C · tier flow · refute: stands
- Verify: Open AV18 HTM in two tabs; change Status to Off road in tab 1 and save; change Mileage in tab 2 and save: Status stays Off road. Change Status in both tabs: the second save shows the clash with 'Last saved by' the first person.

### 13. The URL holds the view state · adopt
- What: `nav.url-as-state`, form `replace-debounced` [none]
- Where: [public/index.html:29](public/index.html#L29) (u1 #fleet-table)
- Because: Fleetbook's fleet filters (search, depot, status, type) and sort live only in page state, so a depot lead who filters to 'Cardiff Docks, Service due' loses it on reload or when returning through the '← Fleet' link, and cannot bookmark or send that view; writing them to the query with replaceState keeps the view and leaves Back usable.
- Evidence: s35.state_in_url, p.frequency, p.traits
- Cost: effort S; a11y: none; risk: registration searches go into history; they are fleet identifiers, not personal data
- Grade: V · tier flow · refute: stands
- Verify: Filter to Cardiff Docks and Off road, sort by Next MOT, reload: the same view returns; copy the URL into a new tab: same view.

### 14. Frozen header row and identifier column · adopt
- What: `table.frozen-header-id`, form `sticky-header` [none]
- Where: [public/index.html:29](public/index.html#L29) (u1 #fleet-table)
- Because: Fleetbook's fleet table runs 26 rows past the first screen on a laptop (u1 is about 1700 px tall), and below the fold the Mileage, Next MOT and Next service columns hold bare dates and numbers with no header in view; pinning the header row keeps each date tied to its column.
- Evidence: s35.frozen_header, s35.rows, p.platforms
- Cost: effort S; a11y: 1.4.10: header stays one slim line; nothing sticks on short landscape screens; risk: .table-wrap's overflow-x creates the scroll container, so sticky needs the wrap to scroll vertically too (max-height) or the overflow moved to small screens only
- Grade: V · tier flow · refute: stands
- Verify: On a 1440x900 window scroll the fleet table to WU23 WCL: the header row with Next MOT and Next service is still visible above it.

### 15. Keep drafts, warn before losing them · adopt
- What: `form.draft-recovery-guard`, form `leave-guard` [none]
- Where: [public/log.html:13](public/log.html#L13) (u2 #service-form)
- Because: Logging a service on Fleetbook means copying a garage invoice into nine fields; the Cancel link, the header nav and the Ask panel's vehicle links all leave the page and drop what was typed without a word. A beforeunload guard only while the form is dirty keeps the fleet manager from losing a half-entered invoice.
- Evidence: p.frequency, p.core_verbs
- Cost: effort S; a11y: none beyond the browser's own dialog; risk: must clear after a successful save and on an untouched form, or it becomes a false alarm
- Grade: V · tier flow · refute: stands
- Verify: Type a garage and cost into Log a service, click Fleet in the nav: the browser asks before leaving. Save the service, then navigate: no prompt.

### 16. Show cached data, refresh in the background, say so · adopt
- What: `load.stale-while-revalidate`, form `quiet-refresh` [none]
- Where: [public/depots.js:40](public/depots.js#L40) (u1 body)
- Because: Every return to Fleetbook's fleet page (after each vehicle record, after each logged service) blanks the table to 'Loading vehicles…' for 1-1.8 s; rendering the last list kept for this tab at once and refreshing it in place, with the count line reading 'Updating…' until the fresh list lands, keeps the 26 rows in view.
- Evidence: s43.load_ms, p.frequency
- Cost: effort S; a11y: 4.1.3: 'Updating…' in the existing count line; aria-busy on the table while refreshing; risk: a status changed by someone else shows old for about 1.5 s; the Updating label marks it
- Grade: V · tier flow · depends on list.partial-update · refute: stands
- Verify: Open a vehicle, go back to Fleet: the rows show immediately with 'Updating…' in the count line, then the count reads '26 vehicles' with any changed status updated.

### 17. Degrade by region, not by page · adopt
- What: `load.degraded-partial`, form `region-error` [none]
- Where: product
- Because: Fleetbook's vehicle page loads the depot list and the vehicle in one Promise.all, so if only /api/depots fails the heading reads 'Vehicle not found' and the record never fills, which tells a depot lead the van is gone; loading them separately lets the record and service history render with only the Depot select showing a retry.
- Evidence: p.purpose, p.traits
- Cost: effort S; a11y: 3.3.1: the region's message is text beside the Depot field; risk: saving must be blocked while depotId is unknown so it is not cleared
- Grade: V · tier flow · refute: stands
- Verify: Block /api/depots and open vehicle.html?id=15: the registration, fields and service records show, the Depot field says the depots could not load with Retry, and Save is disabled until it loads.

### 18. Prompt suggestions and follow-ups · adopt
- What: `ai.prompt-suggestions`, form `starters` [none]
- Where: [public/app.js:59](public/app.js#L59) (u1 #helper-form)
- Because: Fleetbook's Ask panel only answers six kinds of question (MOTs due, off road, services due, spend, vehicle counts, walkaround defects) and falls back to a help line for anything else; four chips written as those questions ('Which MOTs are due soon?', 'Which vehicles are off road?', 'What have we spent this year?', 'Any defects on recent checks?') show a depot lead what works instead of the prose list.
- Evidence: p.audience, p.frequency
- Cost: effort S; a11y: 2.1.1: chips are buttons that fill and submit the question; the log's aria-live already announces the answer; risk: chips must be updated when the server learns new questions
- Grade: V · tier flow · refute: stands
- Verify: Open Ask: four question chips show; clicking 'Which vehicles are off road?' asks it and the answer lists the off-road vehicles.

### 19. Export your data · adopt
- What: `trust.export`, form `self-serve-file` [none]
- Where: product
- Because: Fleetbook's 'Your data' section tells Harbour Logistics to email support and wait two working days for a copy of its own vehicle, service and walkaround records, which include drivers' names; a Settings action that downloads them as CSV lets the account owner take the records without asking.
- Evidence: p.traits, p.purpose
- Cost: effort M; a11y: 2.4.4: a labelled download link with the file format named; risk: limit to account owners; the export carries drivers' personal data
- Grade: LAW · tier flow · refute: stands
- Verify: As the fleet manager, Settings > Your data > Download records gives vehicles.csv, services.csv and checks.csv matching what the pages show.

## Off catalogue

None.

## Already there

- `surface.color-scheme` on s0 (s0.color_scheme)
- `type.tabular-nums` on s35 (s35.tabular)
- `feedback.instant-pending` on s46 (s46.pending_state)
- `overlay.dialog-light-dismiss` on s39 (s39.confirm)
- `motion.stage-focus-dim` on s38 (s38.transition)
- `form.submit-stays-enabled` on s60, s97, s169, s170, s206, s238, s269 (s60.disabled_until_valid, s97.disabled_until_valid, s169.disabled_until_valid, s170.disabled_until_valid, s206.disabled_until_valid, s238.disabled_until_valid, s269.disabled_until_valid)
- `form.focus-first-error` on s60 (s60.validates_on)
- `form.autocomplete-tokens` on s51 (s51.autocomplete_missing)
- `nav.real-links` on s29 (s29.is_anchor)
- `table.mobile-labels` on s35 (s35.rows)
- `status.recoverable-error` on s44 (s44.error_retry, s44.error_generic)

## Considered and rejected

**evidence-thin**
- `type.hierarchy-roles` on s31: Fleetbook already runs the weight-led form: h1 1.5rem, h2 1.1rem, labels and table heads 0.85-0.9rem at 600, body 15px at 400; the fleet table and forms show one clear first stop per screen (u1, u3).
- `type.line-height-by-size` on s31: Fleetbook headings are one short line (Fleet, Log a service, a registration) at 1.45 leading, so no multi-line heading splits apart; the dense table rows read fine at that leading in u1.
- `type.tracking-by-size` on s65: Fleetbook has no large display headings and no uppercase eyebrows; the only caps text is the registration plate, already set in mono with +0.03em.
- `type.balance-pretty` on s31: Every Fleetbook heading is one or two words on one line and the only paragraph copy is short hints, so there is no ragged last line to balance.
- `type.text-box-trim` on s1: Fleetbook uses system-ui, whose metrics centre labels; the status badges and Ask button look centred in u1 at desktop and mobile.
- `layout.optical-alignment` on s1: The Fleetbook icons (truck, chat, wrench, pencil) sit centred in u1; no asymmetric play or arrow glyph needs nudging.
- `motion.reduced-motion-complete` on s0: Fleetbook's motion is background-colour and opacity fades; the sheet and Ask panel declare transform transitions but have no start state, so nothing travels to reduce.
- `form.field-sizing` on s59: Fleetbook's service and vehicle notes hold one-line advisories (seed: 'Nearside sliding door sticks in cold weather.'); the fixed 3-4 row textarea with vertical resize already fits them.
- `feedback.anti-flicker-guard` on s43: Fleetbook's vehicle list call always takes over a second (1-1.8 s), which is the Avoid case: the 'Loading vehicles…' row should show at once, as it does.
- `load.skeleton-layout-true` on s43: Fleetbook's fleet table already shows a 'Loading vehicles…' row inside the table for its 1-1.8 s load, and the evidence that skeletons beat a well-placed loading line is split.
- `form.autosave-vs-explicit` on s169: Fleetbook's Settings already keeps the models apart: the theme radios apply at once in their own Appearance card, and the Workspace form saves only on Save workspace; no form mixes the two.
- `form.paste-friendly` on s57: No Fleetbook field blocks paste; the cost field's cleanup problem is covered under form.forgiving-formats.
- `nav.recents-pins` on s0: Fleetbook holds 26 vehicles and 3 depots, which a search box and one sorted table already cover.
- `ai.uncertainty` on s42: Fleetbook's Ask answers are deterministic filters over the workspace records, and unrecognised questions get the help line instead of a guess, so there is no model uncertainty to express.
- `start.teaching-empty` on s107: Fleetbook's recent-checks and recently-logged lists are side panels beside the form that fills them, and the Harbour Logistics workspace already has months of records; the form itself is the first-use action.
- `start.contextual-tips` on s0: Fleetbook is five plain pages with labelled controls; the walkaround page already carries its one needed hint under the registration field.
- `search.autocomplete` on s25: Fleetbook's search filters 26 vehicles in place as you type, which the block's Avoid names as faster than suggestions.
- `search.recents` on s25: Fleetbook's search is a live filter over the visible fleet table, so the table is already the memory.
- `search.scope` on s25: Fleetbook's search covers one entity, and its placeholder already names the scope: 'Registration, model or driver'.
- `search.settings` on s0: Fleetbook's Settings has about ten controls on one page.
- `table.density-toggle` on s35: Fleetbook's 26-row table is scanned, not worked in for hours, and is used on touch too, where compact rows would shrink targets.
- `table.virtualise-findable` on s35: 26 rows in Fleetbook's fleet table is far under any virtualising threshold.
- `table.paging-model` on s35: Fleetbook loads all 26 vehicles at once with no paging, which is right for a list this size.
- `status.presence` on s0: Fleetbook's workspace has four people across three depots; two of them on one vehicle record at once is rare, and the lost-update risk is handled under status.conflict.
- `status.activity-history` on s0: Fleetbook already keeps the per-vehicle history people ask about, service records and walkaround checks, and each record names who last saved it.
- `load.wait-ladder` on s43: Fleetbook's waits are 1-2 s module loads that already show a 'Loading…' line in the region; the gaps are failures and re-fetching, covered by other rows.

**cost-exceeds-gain**
- `type.three-text-levels` on s134: Fleetbook's --text and --muted already split labels from metadata in the recent-checks and service lists (driver, date, garage in muted); a third grey would only add another contrast level to keep above 4.5:1 in both themes.
- `motion.tokens` on s0: Fleetbook has five short colour and opacity transitions (120-220 ms) in a utilitarian records tool; a token file for that is ceremony.
- `surface.alpha-borders` on s34: Fleetbook draws every card and table on one --surface colour over --bg, so an opaque --line border never sits over colour; most bordered surfaces are inputs, which must keep a measured border.
- `nav.prerender-on-intent` on s0: Fleetbook's pages are small static shells; the wait people see is the client-side /api/vehicles call (1-1.8 s on the fleet, log and checks pages), which a document prefetch does not cover and a prerender only starts a hover earlier.
- `overlay.toast-stack` on s41: Fleetbook shows one toast at a time from a single #toast element and never emits bursts, so a stack solves nothing.
- `list.sort-rows-travel` on s35: Fleetbook's fleet table has 26 rows and the sort buttons sit in the header, which is not rebuilt, so focus survives a sort; tracking rows through travel adds motion to a utilitarian table for little gain.
- `search.zero-results` on s25: Fleetbook's 'No vehicles match these filters.' row sits directly under the filters and the Clear button, one click from recovery on a 26-vehicle list.
- `table.columns-persisted` on s35: Fleetbook's fleet table has 8 data columns that fit a laptop width, and the narrow-screen subset is already chosen for phones.
- `overlay.side-panel-over-modal` on s35: Opening a Fleetbook vehicle means editing its record form and reading its service history, a focused task that uses the full page; on phones the quick-look sheet already gives the peek.

**no-surface**
- `type.tabular-nums` on s141: The depot vehicle table on Fleetbook's depots page has no numeric column, only registration, model, status and MOT date.
- `overlay.find-in-page-collapsed` on s36: The only Fleetbook disclosure is the Ask panel, which holds a chat log and a form, not reference text people search with Ctrl+F.
- `list.no-dead-zones` on s107: Fleetbook's recent-checks, recently-logged, members and service-record lists are read-only rows with no hover or click target, so there is no gap to bridge.
- `feedback.selection-glide` on s29: Fleetbook's main nav is links across separate HTML pages, so there is no in-page selection change for a pill to glide between.
- `overlay.speed-dial` on s0: Fleetbook has no floating create button; Log a service is a labelled page-header button and the nav links each create flow.
- `motion.height-auto` on s36: Fleetbook's only disclosure is the Ask side panel, fixed to the right edge at full height; nothing opens in flow and pushes content down.
- `i18n.language-switch` on s0: Fleetbook ships in English only for UK and Irish workspaces.
- `undo.instead-of-confirm` on s2: Fleetbook's Clear button only resets the fleet filters, and its one consequential change, marking a vehicle off road, is seen by drivers booking it at once, which the block's Avoid keeps behind a dialog.
- `undo.tiered-guard` on s2: Fleetbook has no delete anywhere and no catastrophic action; its only guarded change already uses a dialog naming the vehicle and the outcome for drivers.
- `undo.soft-delete` on s2: Nothing in Fleetbook can be deleted: vehicles, services, checks and depots are only added or edited.

**native-does-it**
- `layout.safe-areas` on s0: Fleetbook's viewport meta has no viewport-fit=cover, so the browser letterboxes and the insets are 0; the fixed toast and bottom sheet are already clear of the notch.
- `overlay.anchor-positioning` on s286: The Fleetbook row icon names come from native title attributes, which the browser positions itself.
- `gesture.keyboard-avoidance` on s96: On a phone the Fleetbook walkaround form flows in normal layout with no fixed bottom bar, so the browser scrolls the registration field into view above the keyboard and the keyboard's Go key submits the check.
- `form.typeable-dates` on s53: Fleetbook uses native date inputs, which accept typed day, month and year on desktop and offer the system picker on phones; service dates are recent, where a picker is fine.
- `ai.citations` on s42: Fleetbook's Ask answers are queries over its own records and already list each vehicle as a link to its record, which is the sources-list form.

**conflict**
- `overlay.invoker-commands` on s38: Fleetbook's status dialog must be filled with the vehicle's registration and consequence text before it opens, and the depot dialog resets its form and error first; the Avoid case of dialogs that must prepare data before opening holds.
- `feedback.expanding-label` on s3: Fleetbook's Refresh and Print icons are used from phones too, where hover never fires; they already have names through title and aria-label.
- `overlay.dialog-light-dismiss` on s38: Fleetbook's status dialog confirms taking a vehicle off road, which stops drivers booking it; leaving it must be an explicit Cancel, and the New depot dialog holds typed input.
- `overlay.search-expand` on s25: Searching by registration is a main task on Fleetbook's fleet page, and the field is already always visible, which is this block's own form for that case.
- `list.swipe-actions` on s35: Fleetbook's row actions are status changes and starting a check, not removal, and they are confirmed by dialog; swiping a fleet row to mark it off road would be the wrong kind of shortcut.
- `gesture.hold-to-confirm` on s2: Fleetbook has no irreversible action: marking off road is undone by Mark active, and Clear only resets filters.
- `gesture.slide-to-confirm` on s2: Fleetbook is used with pointer and touch on reversible actions; a path gesture would fail 2.5.7 and guard nothing that needs it.
- `form.textarea-submit` on s59: Fleetbook's notes textareas sit inside forms of six to nine fields, where a keyboard submit from the notes would send a half-checked form.
- `start.sample-data` on s0: Fleetbook holds MOT, service and roadworthiness records for a real fleet; sample vehicles could be mistaken for real ones in the Ask answers and counts.
- `search.typo-tolerance` on s25: Fleetbook searches registrations, which are exact identifiers; a one-edit match would be a different vehicle.
- `table.saved-views` on s35: With four filters and one sort, a Fleetbook fleet URL holding the view (proposed under nav.url-as-state) is the saved view; named views would be ceremony.
- `table.inline-edit` on s35: The value Fleetbook users change from the table, status, already has a confirmed path through the row menu, because taking a vehicle off road affects bookings; other fields are edited on the vehicle record.
- `overlay.back-closes` on s39: Back closing Fleetbook's quick-look sheet is already part of the overlay.sheet-detents proposal for the same sheet; the status and depot dialogs are modal <dialog>s, which Android Back already closes.
- `load.optimistic` on s222: Fleetbook's writes are seen by other people at once (a vehicle's status decides whether drivers can book it) or are invites and records, the Avoid cases for showing success before the server confirms.

**register**
- `feedback.press-scale` on s46: Fleetbook is a utilitarian records tool; its submit buttons already acknowledge the press at once by disabling and changing label (Save service becomes Saving…), so a squish adds motion without new information.
- `overlay.origin-aware` on s37: Fleetbook's row menu opens instantly, which suits a utilitarian fleet table used daily; an open animation adds motion with no information.
- `list.empty-transition` on s69: Nobody empties Fleetbook's lists on purpose; recent services and checks only grow, and the fleet table empties only through filters (a zero-results state).
- `layout.actions-on-tab` on s31: Fleetbook is a utilitarian tool whose page-head row already holds the title and the Log a service button together; overlapping the card edge is decoration.
- `motion.softer-exits` on s41: Fleetbook's toast appears and disappears without travel (hidden after 3.2 s); in a utilitarian fleet log there is no entrance motion to soften.
- `motion.top-layer-enter-exit` on s38: Fleetbook's status dialog, depot dialog and row menu open instantly, which suits a utilitarian maintenance tool; a fade adds motion without telling a depot lead anything new.
- `surface.press-elevation` on s46: Fleetbook's flat, utilitarian buttons have no raised layer; one tactile button would break that system.

**frequency**
- `nav.cross-document-transitions` on s0: Fleetbook is a multi-page tool navigated many times a session (fleet to vehicle and back), and each new page then waits 1-1.8 s on its data, so a crossfade would only delay the switch.
- `form.one-thing-per-page` on s60: Logging a service is daily expert entry for Fleetbook's fleet manager; one dense page is faster than question pages.

**withdrawn**
- `type.stable-weight` on s29: Names Fleetbook's five-link header nav and its bold current page.
- `layout.input-capability-queries` on s0: Names Fleetbook's 7 ungated hover rules and row taps on phones.
- `overlay.anchor-positioning` on s37: Names Fleetbook's row menu and its one-off JS placement.
- `surface.theme-color-chrome` on s0: Names Fleetbook's dark green header and drivers on Android.
- `feedback.confirm-on-control` on s152: Names Settings' Save workspace and the bottom toast.

**screened out** (the surface qualifier each needs holds nowhere here): `load.interaction-budget`, `adaptive.foldables`, `surface.dark-rim-light`, `surface.hue-consistent-neutrals`, `surface.banding-avoidance`, `type.proximity-grouping`, `layout.container-queries`, `layout.logical-properties`, `feedback.button-to-progress`, `feedback.icon-swap-crossfade`, `feedback.tooltip-warm-up`, `feedback.sound-restraint`, `motion.interruptible`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `ai.tool-call-card`, `ai.plan-approve`, `ai.progress-trace`, `ai.regenerate-branch`, `ai.edit-resend`, `ai.memory-controls`, `ai.disclosure`, `start.permission-priming`, `form.save-status`, `table.differences-only`, `load.long-job-survives`, `nav.peek-split-view`, `overlay.selection-toolbar`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

**deferred**
- `nav.back-restores` after nav.url-as-state: Fleetbook's '← Fleet' link on vehicle pages is a fresh navigation, not history Back; once the fleet view is in the URL, that link can return to the stored fleet URL, and only then is scroll restoration worth checking.
- `nav.remember-last-choice` after nav.url-as-state: A depot lead who always filters Fleetbook to their own depot would gain from a remembered default, but it must never override a fleet URL that carries filters, so the URL state lands first.
- `status.offline-queue` after status.recoverable-error: Drivers submit Fleetbook walkaround checks from depot yards where signal may be poor, and checks are append-only so a queue would not collide; but nothing yet shows that connectivity fails there, and the first step is a failed submit that says the connection was the cause and keeps the answers.

## Ruled out by profile

- `start.checklist`: needs trait:setup
- `start.defaults-postpone`: needs trait:setup
- `kbd.command-palette`: needs input:keyboard
- `list.keyboard-navigation`: needs input:keyboard
- `fl.magnetic-button`: needs register!=utilitarian
- `fl.particle-burst`: needs register!=utilitarian
- `fl.mouse-spotlight`: needs register!=utilitarian
- `fl.border-glow`: needs register!=utilitarian
- `fl.card-tilt`: needs register=expressive
- `fl.card-parallax`: needs register=expressive
- `fl.card-flip`: needs register!=utilitarian
- `fl.card-swipe-stack`: needs register!=utilitarian
- `fl.accordion-strips`: needs register!=utilitarian

## Scouted this run

Skipped: --offline.

## Fix first

- u2 #svc-phone · public/log.html:26: personal-data field with no autocomplete token (WCAG 1.3.5). A defect, not an upgrade: run loupe for the full defect review.
- u2: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u3: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u4: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u5 #ws-name · public/settings.html:25: personal-data field with no autocomplete token (WCAG 1.3.5). A defect, not an upgrade: run loupe for the full defect review.
- u5: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u6: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u7 #svc-phone · public/log.html:26: personal-data field with no autocomplete token (WCAG 1.3.5). A defect, not an upgrade: run loupe for the full defect review.
- u7: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u8: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- Motion with no prefers-reduced-motion handling (WCAG 2.3.3). A defect, not an upgrade: run loupe for the full defect review.

## Worth checking

- `feedback.selection-glide` on s29: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s61: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s98: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s129: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s130: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s171: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s207: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s239: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s270: presence unknown (selection_indicator not measured)
- `overlay.origin-aware` on s37: presence unknown (origin not measured)
- `type.balance-pretty` on s65: presence unknown (balanced not measured)
- `type.balance-pretty` on s102: presence unknown (balanced not measured)
- `type.balance-pretty` on s103: presence unknown (balanced not measured)
- `type.balance-pretty` on s243: presence unknown (balanced not measured)
- `type.hierarchy-roles`: Fleetbook already runs the weight-led form: h1 1.5rem, h2 1.1rem, labels and table heads 0.85-0.9rem at 600, body 15px at 400; the fleet table and forms show one clear first stop per screen (u1, u3).
- `type.line-height-by-size`: Fleetbook headings are one short line (Fleet, Log a service, a registration) at 1.45 leading, so no multi-line heading splits apart; the dense table rows read fine at that leading in u1.
- `type.tracking-by-size`: Fleetbook has no large display headings and no uppercase eyebrows; the only caps text is the registration plate, already set in mono with +0.03em.
- `type.balance-pretty`: Every Fleetbook heading is one or two words on one line and the only paragraph copy is short hints, so there is no ragged last line to balance.
- `type.text-box-trim`: Fleetbook uses system-ui, whose metrics centre labels; the status badges and Ask button look centred in u1 at desktop and mobile.
- `layout.optical-alignment`: The Fleetbook icons (truck, chat, wrench, pencil) sit centred in u1; no asymmetric play or arrow glyph needs nudging.
- `motion.reduced-motion-complete`: Fleetbook's motion is background-colour and opacity fades; the sheet and Ask panel declare transform transitions but have no start state, so nothing travels to reduce.
- `form.field-sizing`: Fleetbook's service and vehicle notes hold one-line advisories (seed: 'Nearside sliding door sticks in cold weather.'); the fixed 3-4 row textarea with vertical resize already fits them.
- `feedback.anti-flicker-guard`: Fleetbook's vehicle list call always takes over a second (1-1.8 s), which is the Avoid case: the 'Loading vehicles…' row should show at once, as it does.
- `load.skeleton-layout-true`: Fleetbook's fleet table already shows a 'Loading vehicles…' row inside the table for its 1-1.8 s load, and the evidence that skeletons beat a well-placed loading line is split.
- `form.autosave-vs-explicit`: Fleetbook's Settings already keeps the models apart: the theme radios apply at once in their own Appearance card, and the Workspace form saves only on Save workspace; no form mixes the two.
- `form.paste-friendly`: No Fleetbook field blocks paste; the cost field's cleanup problem is covered under form.forgiving-formats.
- `nav.recents-pins`: Fleetbook holds 26 vehicles and 3 depots, which a search box and one sorted table already cover.
- `ai.uncertainty`: Fleetbook's Ask answers are deterministic filters over the workspace records, and unrecognised questions get the help line instead of a guess, so there is no model uncertainty to express.
- `start.teaching-empty`: Fleetbook's recent-checks and recently-logged lists are side panels beside the form that fills them, and the Harbour Logistics workspace already has months of records; the form itself is the first-use action.
- `start.contextual-tips`: Fleetbook is five plain pages with labelled controls; the walkaround page already carries its one needed hint under the registration field.
- `search.autocomplete`: Fleetbook's search filters 26 vehicles in place as you type, which the block's Avoid names as faster than suggestions.
- `search.recents`: Fleetbook's search is a live filter over the visible fleet table, so the table is already the memory.
- `search.scope`: Fleetbook's search covers one entity, and its placeholder already names the scope: 'Registration, model or driver'.
- `search.settings`: Fleetbook's Settings has about ten controls on one page.
- `table.density-toggle`: Fleetbook's 26-row table is scanned, not worked in for hours, and is used on touch too, where compact rows would shrink targets.
- `table.virtualise-findable`: 26 rows in Fleetbook's fleet table is far under any virtualising threshold.
- `table.paging-model`: Fleetbook loads all 26 vehicles at once with no paging, which is right for a list this size.
- `status.presence`: Fleetbook's workspace has four people across three depots; two of them on one vehicle record at once is rare, and the lost-update risk is handled under status.conflict.
- `status.activity-history`: Fleetbook already keeps the per-vehicle history people ask about, service records and walkaround checks, and each record names who last saved it.
- `load.wait-ladder`: Fleetbook's waits are 1-2 s module loads that already show a 'Loading…' line in the region; the gaps are failures and re-fetching, covered by other rows.

## Coverage

- Screens: u1 http://127.0.0.1:5701/index.html (driven), u2 http://127.0.0.1:5701/log.html (driven), u3 http://127.0.0.1:5701/checks.html (driven), u4 http://127.0.0.1:5701/depots.html (driven), u5 http://127.0.0.1:5701/settings.html (driven), u6 http://127.0.0.1:5701/vehicle.html?id=15 (driven), u7 http://127.0.0.1:5701/log.html?vehicle=15 (driven), u8 http://127.0.0.1:5701/vehicle.html?id=9 (driven)
- Packets answered: 11; skipped: signature: no candidates
- Changed by the reviewer: s35 frequency occasional → frequent (The fleet table is the Fleetbook home page; the fleet manager and depot leads scan it for Service due and Off road vehicles every working day.); s97 frequency occasional → frequent (checks.html says the walkaround check is done by the driver before the first journey of every day, so each driver submits this form daily.); s60 frequency occasional → frequent (Logging services is the main write task for the Harbour Logistics fleet manager; the header nav and the fleet page both link straight to it.); s25 frequency occasional → frequent (Search by registration, model or driver is how a manager finds one of the 26 vehicles in the Fleetbook table each day.)
- Assumptions: Nobody to ask: purpose and audience are inferred from the page copy, seed data and server.mjs (Harbour Logistics, 3 depots, 26 vehicles, roles Fleet manager / Depot lead / Mechanic / Driver). Drivers use the walkaround check on a phone in the depot yard; managers use the fleet table on a desktop. Register stays utilitarian: a dense records tool used daily, no marketing surfaces. Multi-locale trait is limited to GB/IE and GBP/EUR/miles/km settings; copy is English only. Nothing is ruled out by the owner.
- Scouting: skipped (--offline). Refute pass: {"stands":19,"falls":0,"unsure":0}.
- Requests held and aborted while probing: 4

## Offer

- Build first: i18n.locale-format (s135). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
