# burnish report: Fleet · Fleetbook

Reviewed 2026-12-21 · 8 screen(s) · 285 surfaces · burnish 1

## Where it stands

Fleetbook is a utilitarian maintenance log for a 26-vehicle, three-depot fleet; its core verbs are logging a service and the daily walkaround check. The upgrades that fit are mostly in its forms and data handling, not its look: the Garage phone and Cost fields reject the formats people paste, the service form makes you pick today's date and the workspace currency by hand, Settings' EUR and Kilometres are ignored by the lists, and vehicle record edits overwrite each other silently. Write failures vanish with the toast, one load failure leaves a panel on 'Loading…' forever, and the fleet view forgets its filters on Back. All motion and decorative patterns were rejected for the register; 26 proposals survive, 5 were withdrawn on red-team (stable nav weight, anchor positioning, field sizing, prerender, skeleton). The offline queue for walkaround checks rests on an assumption about yard signal that nothing in the repo confirms.

Already there: 3 foundation, 1 feel, 6 flow, 0 signature.

First three moves: **i18n.locale-format** (s135); **layout.input-capability-queries** (s0); **surface.theme-color-chrome** (s0).

## House rules

- **motion.** Fleetbook stays still: no press, menu, dialog, toast or page motion; feedback is a state or label change, not movement. *(from r49, r53, p10, r44, r45)*
- **feedback and messages.** Every write changes the control that sent it in the click handler (pending label or disabled), and failures stay beside what failed with Retry; toasts are for successes only. *(from p7, p9, p10, p27)* Check this rule: p7 fell in the refute pass.
- **forms.** Accept what people paste from invoices and garage records (spaces, £, commas, a leading +) and normalise it; prefill what the workspace already knows (today, workspace currency, last driver on this device). *(from p15, p16, p18, p19, p17, p13)* Check this rule: p19 fell in the refute pass.
- **lists and data.** Numbers, money and distances come from one formatter fed by the workspace settings; registrations match with spaces and case ignored, never fuzzily. *(from p6, p24, p23, p25)*
- **navigation and state.** The fleet view's filters and sort live in the URL; shared vehicle writes carry the version they started from; overlays on phones have a visible Close. *(from p26, p29, p11, p14)*
- **loading.** Show the last known data at once and refresh quietly; each panel fails on its own with Retry; a control waiting on data says so in itself. *(from p21, p22, p20, r50)*
- **keyboard.** Dialogs keep native Escape and focus return; nothing opens on a timer or hover alone. *(from r54, p11, p2)*
- **emphasis.** Utilitarian register, budget 0: no signature flourish, no elevation or glow; status badges and the green primary button are the only emphasis. *(from r49, r53, p1)*

## Roadmap

### 1. Dates, numbers and money formatted for the reader's locale · adapt
- What: `i18n.locale-format`, form `intl-formatters` [none], adapted: Build the formatters from the workspace settings (country, currency, distance in /api/workspace), not the browser: Fleetbook already uses Intl with en-GB, but vehicle.js appends a literal ' mi' to odometers even when Settings says Kilometres, and the Ask spend answer hard-codes '£' even for an EUR workspace in Ireland.
- Where: u4 button:nth-of-type(1) > span:nth-of-type(2)
- Because: Fleetbook's Settings offers Ireland, EUR and Kilometres, yet service records, odometers and the Ask helper's spend total ignore them; one shared formatter module in app.js fed by the workspace record makes every list match the choice.
- Evidence: p.audience, p.traits
- Cost: effort S; a11y: 3.1.1: lang stays en-GB, values read correctly; risk: server-side Ask text needs the same currency, so /api/ask must read workspace.currency
- Grade: V · tier foundation · refute: stands
- Verify: Set Settings to Ireland, EUR, Kilometres; open vehicle.html?id=15: odometers show km, and Ask 'what did we spend' answers in euro format.

### 2. Hover styles keyed to input, not width · adopt
- What: `layout.input-capability-queries`, form `gated-hover` [none]
- Where: product
- Because: Fleetbook's drivers and depot leads use it on phones, where tapping a fleet row opens the quick sheet; the ungated tbody tr:hover tint (and button/link hovers, 7 rules) sticks on the tapped row after the sheet closes.
- Evidence: s0.hover_gated, s0.hover_rules, p.input
- Cost: effort S; a11y: none; focus-visible styles stay outside the query; risk: touch laptops lose hover tint when used by touch, which is the intent
- Grade: V · tier foundation · refute: stands
- Verify: In devtools with touch emulation at 390 px, tap a fleet row, close the sheet: the row has no accent-soft tint; with a mouse at 1440 px the row still tints on hover.

### 3. Browser chrome matches the page · adopt
- What: `surface.theme-color-chrome`, form `toggle-sync` [none]
- Where: product
- Because: Fleetbook's header is dark green (--header #1f4d3a, #173b2d in dark) and drivers open the walkaround check on phones, where the browser bar stays white above it; Settings has a manual Light/Dark/Match device switch, so applyTheme in app.js should rewrite the tag too.
- Evidence: s0.theme_color, s0.dark_theme, p.platforms
- Cost: effort S; a11y: none; risk: ignored by Firefox and possibly iOS 26 Safari
- Grade: C · tier foundation · support: meta theme-color limited (Chrome Android 92, Safari 15; no Firefox), checked 2026-12-20 on webstatus.dev; fallback: the browser's default ch · refute: stands
- Verify: On Android Chrome open checks.html: the address bar is #1f4d3a; switch Settings to Dark: it becomes #173b2d.

### 4. Pending state on click · adopt
- What: `feedback.instant-pending`, form `busy-in-place` [none]
- Where: [public/settings.html:40](public/settings.html#L40) (u5 #invite-form)
- Because: Fleetbook's Send invite button on Settings has no pending state while POST /api/members takes 0.5-0.9 s, so a fleet manager who taps twice gets 'That person is already in this workspace' for their own invite; Save workspace on the same page already disables in the handler.
- Evidence: s191.pending_state, p.frequency
- Cost: effort S; a11y: 4.1.3: the existing toast announces 'Invite sent to …' once; risk: none
- Grade: C · tier feel · refute: stands
- Verify: Throttle to Slow 3G, double-click Send invite: one POST /api/members in the network panel, the button is aria-disabled while it runs, and no inline 409 error appears.

### 5. Bottom sheet with detents, grabber and real exits · adapt
- What: `overlay.sheet-detents`, form `fixed-sheet` [none], adapted: Keep Fleetbook's single 62vh height (the quick sheet shows five facts and two links, no need for detents); add a visible Close button in the sheet header and let Back close it.
- Where: [public/index.html:60](public/index.html#L60) (u1 #quick-sheet)
- Because: On phones a Fleetbook fleet row opens the #quick-sheet dialog, which closes only by tapping the backdrop strip or Escape; drivers and depot leads on phones have no Escape key and no visible way out, and Back leaves the fleet page entirely.
- Evidence: p.platforms, p.input
- Cost: effort S; a11y: 2.4.3 focus returns to the row's registration link on close; Close button 44 px target; risk: the history entry must be popped when the sheet closes by other means
- Grade: V · tier feel · refute: stands
- Verify: At 390 px tap a fleet row: the sheet shows a Close button; tapping it or pressing the phone's Back closes the sheet and leaves you on the fleet list at the same scroll position.

### 6. Confirm success on the control · adopt
- What: `feedback.confirm-on-control`, form `check-label` [none]
- Where: [public/checks.html:21](public/checks.html#L21) (u3 div:nth-of-type(3) > button)
- Because: A Fleetbook driver submitting the walkaround check on a phone stays on the same form (only the plate field clears) and Recent checks sits below the fold, so the 3.2 s toast is the only sign it went in; Submit check reading 'Check saved' for 2 s puts the result where the thumb is. The toast keeps the defect count message.
- Evidence: s78.transition, p.frequency
- Cost: effort S; a11y: 4.1.3: the existing role=status toast still announces; the label change is visual; risk: a second submit within 2 s must still work, so the button stays enabled after the label reverts
- Grade: S · tier feel · depends on load.interaction-budget · refute: stands
- Verify: At 390 px submit a check: the button reads 'Check saved' with a check for about 2 s at the same width, then 'Submit check'.

### 7. Paste always works and is cleaned up · adopt
- What: `form.paste-friendly`, form `normalise-on-paste` [none]
- Where: [public/log.html:26](public/log.html#L26) (u2 #svc-phone)
- Because: Fleetbook's Garage phone field has maxlength=11 and strips non-digits on input, so pasting a garage number as written in Fleetbook's own records ('0117 496 0381', 13 characters) is cut to 11 before the strip and saves a broken number; strip spaces and dashes first, then check length.
- Evidence: s56.autocomplete_missing, p.audience
- Cost: effort S; a11y: none; risk: a leading + for an Irish or international number must be kept, given the GB/IE workspace
- Grade: V · tier flow · refute: stands
- Verify: Paste '0117 496 0381' into Garage phone on log.html: the field shows 01174960381 and the form saves; paste '+353 1 234 5678': it is accepted.

### 8. Accept any reasonable format · adopt
- What: `form.forgiving-formats`, form `normalise-on-blur` [none]
- Where: [public/log.html:29](public/log.html#L29) (u2 #svc-cost)
- Because: Fleetbook's Cost field blocks every keystroke that is not digits and one dot, so a mechanic typing or pasting '£1,245.50' from a garage invoice gets nothing; accept the currency symbol, commas and spaces, normalise to 1245.50 on blur and show it.
- Evidence: s57.autocomplete_missing, p.audience, p.input
- Cost: effort S; a11y: 3.3.1: the hint 'Numbers only, e.g. 245.50' becomes 'e.g. 245.50'; risk: EUR invoices may write 1.245,50; parse with the workspace currency's separators
- Grade: V · tier flow · refute: stands
- Verify: Type '£1,245.50' into Cost and tab out: the field shows 1245.50 and Save service succeeds.

### 9. Defaults chosen for the user · adopt
- What: `form.smart-defaults`, form `context-default` [none]
- Where: [public/log.html:13](public/log.html#L13) (u2 #service-form)
- Because: Every Fleetbook service log starts with Date of service blank and Currency on 'Choose…' although the workspace currency is GBP and most services are logged the day they happen; default the date to today and currency to the workspace currency, both editable.
- Evidence: p.frequency, p.purpose
- Cost: effort S; a11y: none; risk: a back-dated service keeps today's date if the mechanic does not look; the date stays visible at the top of the form
- Grade: V · tier flow · refute: stands
- Verify: Open log.html: Date of service shows today and Currency shows GBP; switch Settings to EUR and reload: Currency shows EUR.

### 10. Conflicting edits are caught and shown · adopt
- What: `status.conflict`, form `stale-write-notice` [none]
- Where: [public/log.html:13](public/log.html#L13) (u2 #service-form)
- Because: The record that needs this is Fleetbook's vehicle record (vehicle.html), which the fleet manager and depot leads both edit and which already shows 'Last saved … by Dan Okafor'; PATCH /api/vehicles/:id overwrites every field with no version, so a depot lead saving an old page silently reverts the manager's new MOT date. Send updatedAt as If-Match, answer 412 on mismatch, keep the person's edits and say who changed what. Service logs (s60) are append-only creates and need nothing.
- Evidence: p.traits, p.audience
- Cost: effort M; a11y: 4.1.3: the notice is announced; each conflicting field labelled; risk: the server change is required; the row menu's status PATCH should stay last-write-wins per the Avoid
- Grade: C · tier flow · refute: stands
- Verify: Open vehicle.html?id=15 in two tabs, change Next MOT and save in one, then change Notes and save in the other: the second save is refused with 'Priya Shah changed Next MOT at …', Notes edit kept.

### 11. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: u6 body
- Because: Several Fleetbook write failures appear only in the 3.2 s toast and then vanish: a failed Mark off road (the dialog has already closed and the row keeps its old badge), a failed vehicle record save, a failed workspace save. Put each in the region that failed (the row, under the form's Save button) saying what was not saved, with Retry, and keep the toast for successes. The engine measured toast_errors=0, but fleet.js, vehicle.js and settings.js all call toast(err.message).
- Evidence: s0.toast_errors, p.purpose
- Cost: effort S; a11y: 4.1.3: inline error with role=alert; focus stays on the form; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Block PATCH /api/vehicles in devtools, Save changes on vehicle.html?id=15: an error under the Save button says the record was not saved, with Retry, and stays until fixed; edits are kept.

### 12. Degrade by region, not by page · adopt
- What: `load.degraded-partial`, form `region-error` [none]
- Where: product
- Because: Fleetbook's vehicle page has a record panel and a Service records panel; if the services fetch fails the panel stays on 'Loading…' forever (no catch), and if /api/depots fails the whole page says 'Vehicle not found'. Each panel should show its own cause and Retry, the way the fleet table already does with 'Try again'.
- Evidence: p.purpose
- Cost: effort S; a11y: 4.1.3: the panel error is announced via role=alert; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Block /api/services in devtools and open vehicle.html?id=15: the record fills, Service records says it could not load with a Retry that works once unblocked.

### 13. The URL holds the view state · adopt
- What: `nav.url-as-state`, form `replace-debounced` [none]
- Where: [public/index.html:29](public/index.html#L29) (u1 #fleet-table)
- Because: Fleetbook's fleet filters and sort live only in module variables, so a depot lead who filters to 'Cardiff Docks, Service due' and opens a vehicle comes Back (or via '← Fleet') to the full unsorted list, and cannot send that view to a colleague; the depots page already keeps ?id= in the URL.
- Evidence: s35.state_in_url, p.frequency
- Cost: effort S; a11y: none; risk: search text may hold a driver's name in history; acceptable inside a workspace tool
- Grade: V · tier flow · refute: stands
- Verify: Filter to Cardiff Docks + Service due, sort by Next MOT, open a vehicle, click '← Fleet': the same filters, sort and rows are back; copy the URL into a new tab: same view.

### 14. Typo tolerance and aliases · adapt
- What: `search.typo-tolerance`, form `aliases` [none], adapted: No fuzzy matching on registrations (exact identifiers, per the Avoid); instead match with spaces and case removed on both sides, the same normalisation server.mjs already applies when checking the walkaround plate.
- Where: [public/fleet.js:27](public/fleet.js#L27) (u1 #f-q)
- Because: Fleetbook's fleet search is a plain substring match on 'reg model driver', so typing a plate the way it is often written without the space, 'AV18HTM', finds nothing although the walkaround check accepts it.
- Evidence: p.purpose, p.audience
- Cost: effort S; a11y: none; risk: none; exact identifiers stay exact
- Grade: R · tier flow · refute: stands
- Verify: Type 'av18htm' in the fleet search: AV18 HTM is the one row shown.

### 15. Zero-result recovery · adopt
- What: `search.zero-results`, form `relax-filters` [none]
- Where: [public/fleet.js:27](public/fleet.js#L27) (u1 #f-q)
- Because: When Fleetbook's fleet search and three filters exclude everything the table says only 'No vehicles match these filters.', and the Clear button sits back up in the toolbar; naming each active filter (e.g. Depot: Cardiff Docks, Status: Off road) with a one-click remove and Clear all puts the way out where the eye is.
- Evidence: p.purpose
- Cost: effort S; a11y: 4.1.3: the existing count line '0 of 26 vehicles' is the status; buttons named 'Remove Depot filter'; risk: none
- Grade: R · tier flow · refute: stands
- Verify: Set Depot to Swindon North and type 'Cardiff': the empty row lists 'Depot: Swindon North' and 'Search: Cardiff' each with a remove button; removing one restores rows.

### 16. Validate on leave, clear on fix · adopt
- What: `form.validation-timing`, form `blur-then-live` [none]
- Where: [public/log.html:13](public/log.html#L13) (u2 #service-form)
- Because: Fleetbook's Log a service form validates only on submit and puts a single message ('Cost: check the format.') in one paragraph under Notes, far from the field; validating Cost and Garage phone on blur, beside each field, and clearing as soon as they are fixed suits a mechanic entering several services in a row.
- Evidence: s60.validates_on, p.frequency
- Cost: effort S; a11y: 3.3.1: each message tied by aria-describedby, which the hints already use; risk: required-empty stays a submit-time message, per the Avoid
- Grade: R · tier flow · refute: stands
- Verify: On log.html type '12.345' into Cost and tab out: 'Cost: up to two decimal places' appears under Cost; fix it and the message disappears on the next keystroke.

### 17. Keep drafts, warn before losing them · adopt
- What: `form.draft-recovery-guard`, form `leave-guard` [none]
- Where: [public/vehicle.html:17](public/vehicle.html#L17) (u6 #vehicle-form)
- Because: Fleetbook's vehicle record and Log a service forms sit under a header nav and a '← Fleet' link; a depot lead who changes mileage and notes, or a mechanic halfway through a service with notes, loses it all silently on one stray click, and both forms are multi-field writes to a shared record.
- Evidence: p.input, p.frequency
- Cost: effort S; a11y: none; browser prompt is native; risk: guard must clear after a successful save and stay off for untouched forms
- Grade: V · tier flow · refute: stands
- Verify: Edit Notes on vehicle.html?id=15 and click Depots in the header: the browser asks before leaving; save first and the same click navigates with no prompt.

### 18. Show cached data, refresh in the background, say so · adopt
- What: `load.stale-while-revalidate`, form `quiet-refresh` [none]
- Where: [public/depots.js:40](public/depots.js#L40) (u1 body)
- Because: A Fleetbook fleet manager returns to the fleet table many times a session (after each vehicle record or service log) and waits 1-1.8 s on /api/vehicles every time; render the last list from sessionStorage at once and replace it when the fetch returns, with the existing count line saying 'Updating…'.
- Evidence: s43.load_ms, s43.skeleton, p.frequency
- Cost: effort S; a11y: 4.1.3: announce nothing on quiet refresh; the count line updates; risk: a status changed by another user shows its old badge for up to 1.8 s; rows are not actionable until fresh data lands for the row menu
- Grade: V · tier flow · depends on load.skeleton-layout-true · refute: stands
- Verify: Open the fleet page, go to a vehicle, press Back or click Fleet: the 26 rows show immediately and 'Updating…' appears beside the count until the fetch ends.

### 19. Indicator chosen by the length of the wait · adapt
- What: `load.wait-ladder`, form `looped-module` [micro], adapted: No spinner: the Vehicle select itself is disabled with a single 'Loading vehicles…' option until /api/vehicles returns, then enabled; that is the module-level indicator for a 1-2 s wait.
- Where: [public/checks.js:21](public/checks.js#L21) (u2 body)
- Because: On Fleetbook's walkaround and Log a service pages the Vehicle select shows only 'Choose a vehicle' for the 1-1.8 s /api/vehicles takes, so a driver who taps it early sees an empty list with no sign it is loading.
- Evidence: s75.load_ms, s75.skeleton, p.frequency
- Cost: effort S; a11y: 4.1.3: aria-busy on the select while loading; risk: a failed load must re-enable with an error option and Retry
- Grade: R · tier flow · refute: stands
- Verify: Open checks.html with throttling: the Vehicle select reads 'Loading vehicles…' and is disabled, then lists 26 vehicles.

### 20. Frozen header row and identifier column · adopt
- What: `table.frozen-header-id`, form `sticky-header` [none]
- Where: [public/index.html:29](public/index.html#L29) (u1 #fleet-table)
- Because: Fleetbook's fleet table is 26 rows, about 1,450 px tall on desktop, so by the Cardiff Docks rows the header is gone and Next MOT and Next service, two similar date columns side by side, are hard to tell apart; the registration is already the first column, so only the header needs to stick.
- Evidence: s35.frozen_header, s35.rows, p.platforms
- Cost: effort S; a11y: 1.4.10: one slim header row only; 2.4.11 focus not hidden under it; risk: .table-wrap has overflow-x:auto, which traps sticky; the wrap needs overflow: clip on the block axis or a max-height scroll container
- Grade: V · tier flow · refute: stands
- Verify: Scroll the fleet page at 1440x900 to the last row: the Registration … Next service header stays at the top of the viewport.

### 21. Prompt suggestions and follow-ups · adopt
- What: `ai.prompt-suggestions`, form `starters` [none]
- Where: [public/app.js:59](public/app.js#L59) (u1 #helper-form)
- Because: Fleetbook's Ask panel can answer exactly six kinds of question (MOTs due, off road, services due, spend, vehicle counts, walkaround defects) and replies with a generic fallback to anything else; showing those six as starter buttons at the empty prompt tells a depot lead what to ask instead of making them guess the keywords.
- Evidence: p.audience, p.frequency
- Cost: effort S; a11y: real buttons with text labels; 2.5.8 targets; risk: starters must change with the matcher in server.mjs
- Grade: V · tier flow · refute: stands
- Verify: Open Ask: six labelled buttons such as 'Which MOTs are due soon?' and 'What is off road?'; pressing one sends it and returns a non-fallback answer.

### 22. Export your data · adopt
- What: `trust.export`, form `self-serve-file` [none]
- Where: product
- Because: Fleetbook's 'Your data' section tells account owners to email support and wait two working days for a copy of their vehicle, service and walkaround records; a Settings action that downloads them as CSV (vehicles, services, checks) lets a fleet manager hand records to an insurer or DVSA inspector the same day.
- Evidence: p.traits, p.purpose
- Cost: effort M; a11y: a real link or button with the format named; risk: members' emails are other people's data; include names only where they are part of a record
- Grade: LAW · tier flow · refute: stands
- Verify: Settings > Your data > Download records: a zip or three CSVs open in a spreadsheet with all 26 vehicles, 40+ services and every check.

### 23. Correct autocomplete, type and inputmode · adapt
- What: `form.autocomplete-tokens`, form `tokens` [none], adapted: Remove autocomplete=organization from Garage: the field is about a third party (the garage), so per the Avoid it should carry no personal token; keep type=tel on Garage phone and autocomplete=name on the walkaround Driver field.
- Where: [public/log.html:25](public/log.html#L25) (u2 #svc-garage)
- Because: Fleetbook's Garage field asks the browser for the user's own organization, so autofill offers 'Harbour Logistics' as the garage that serviced the van; the garage is someone else.
- Evidence: s56.autocomplete_missing, p.platforms
- Cost: effort S; a11y: 1.3.5 unaffected: the field is not about the user; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Focus Garage on log.html in Chrome with an autofill profile: no organisation suggestion appears.

### 24. Offline state with queued writes · adapt
- What: `status.offline-queue`, form `banner-and-queue` [none], adapted: Queue only walkaround checks, which are append-only and never collide: check the plate against the cached vehicle list on the phone before queueing (the server rejects a mismatch), mark queued checks 'Waiting to send' in Recent checks, and flush on reconnect. Service logs and record edits stay online-only and say so when offline.
- Where: product
- Because: Fleetbook's walkaround check is filled by drivers in depot yards before the first journey; if the POST fails on a weak signal today the driver sees a raw error and has to redo it later or not at all.
- Evidence: p.platforms, p.input, p.frequency
- Cost: effort M; a11y: 4.1.3: the banner and 'Waiting to send' state announced once; risk: assumes poor yard signal, which nothing in the repo confirms; the check's date must be the time it was done, not sent
- Grade: V · tier flow · support: background-sync limited (Chromium only), checked 2026-12-20 on webstatus.dev; fallback: flush the outbox on the `online` event and on next a · refute: stands
- Verify: With devtools offline, submit a check: a banner says it will send when back online and the check shows 'Waiting to send'; go online: it posts once and the marker clears.

## Off catalogue

None.

## Already there

- `surface.color-scheme` on s0 (s0.color_scheme)
- `type.hierarchy-roles` on s31 (p.register)
- `type.tabular-nums` on s35 (s35.tabular, s35.rows)
- `feedback.instant-pending` on s190 (s190.pending_state, s222.pending_state)
- `form.submit-stays-enabled` on s60, s97, s169, s170, s206, s238, s269 (s60.disabled_until_valid, s97.disabled_until_valid, s169.disabled_until_valid, s170.disabled_until_valid, s206.disabled_until_valid, s238.disabled_until_valid, s269.disabled_until_valid)
- `overlay.message-routing` on s40, s41, s44, s71, s72, s73, s76, s109, s110, s111, s114, s144, s145, s146, s147, s150, s184, s185, s186, s189, s217, s218, s221, s249, s250, s251, s254, s280, s281, s284 (s40.toast_errors, s41.toast_errors, s44.toast_errors, s71.toast_errors, s72.toast_errors, s73.toast_errors, s76.toast_errors, s109.toast_errors, s110.toast_errors, s111.toast_errors, s114.toast_errors, s144.toast_errors, s145.toast_errors, s146.toast_errors, s147.toast_errors, s150.toast_errors, s184.toast_errors, s185.toast_errors, s186.toast_errors, s189.toast_errors, s217.toast_errors, s218.toast_errors, s221.toast_errors, s249.toast_errors, s250.toast_errors, s251.toast_errors, s254.toast_errors, s280.toast_errors, s281.toast_errors, s284.toast_errors)
- `form.focus-first-error` on s60 (s60.validates_on)
- `form.autosave-vs-explicit` on s169 (s190.pending_state)
- `nav.real-links` on s29 (s29.is_anchor)
- `status.recoverable-error` on s44 (s44.error_retry, s44.error_generic)

## Considered and rejected

**cost-exceeds-gain**
- `type.line-height-by-size` on s31: Fleetbook's headings are one-line labels (Fleet, Depots, a registration) at 22 px or less on 1.45 root leading; there is no wrapped display heading for tighter leading to fix.
- `type.three-text-levels` on s65: Fleetbook's Recently logged and Recent checks lists already set garage, cost and person in --muted under a --text title; a third level would have nothing to carry on these two-line rows.
- `type.text-box-trim` on s1: Fleetbook uses the system UI font, whose metrics sit centred in its buttons and status badges in the screenshots; no label sits visibly low.
- `overlay.invoker-commands` on s38: Each Fleetbook dialog needs script before it opens: the status dialog writes the registration into its title, New depot resets the form and clears its error, so commandfor would not remove the handlers.
- `motion.tokens` on s0: Fleetbook's five transitions are two hover colour fades plus sheet, helper and toast transitions that never run because those elements switch display with [hidden]; a token file for two colour fades is ceremony in a utilitarian tool.
- `surface.alpha-borders` on s34: Fleetbook sits on one tinted page colour with white cards and its borders are already a green-grey (--line #d9ddd7) that matches; most bordered surfaces are inputs, which need a measured 3:1 boundary rather than 6% alpha.
- `feedback.anti-flicker-guard` on s43: Fleetbook's slow load is /api/vehicles at 1-1.8 s every time; the pattern's Avoid says loads always over 1 s should show their indicator at once, which the fleet table's 'Loading vehicles…' row already does.
- `feedback.expanding-label` on s3: Fleetbook's refresh and print icons sit at the end of the fleet filter toolbar with title tooltips and aria-labels; on the phones drivers use there is no hover to expand them, and widening would push the Clear button.
- `list.sort-rows-travel` on s35: Fleetbook's fleet table holds 26 rows with no row selection, focus or media state; sort buttons live in the thead, which render() does not rebuild, so header focus already survives, and travelling rows would be motion in a utilitarian list.
- `overlay.side-panel-over-modal` on s35: Fleetbook's vehicle record is a seven-field edit form plus service history, a focused task that suits its own page on desktop, and on phones the existing quick sheet already gives a summary without leaving the list; a second layout mode costs more than it returns for 26 vehicles.
- `start.contextual-tips` on s0: Fleetbook has five screens of labelled forms and tables; the walkaround form already carries its one needed hint under the plate field, and tips on screens a fleet manager uses all day would interrupt.
- `search.autocomplete` on s25: Fleetbook's fleet search filters 26 vehicles in place as you type, which the pattern's Avoid says is faster than a suggestion list for a set this small.
- `search.recents` on s25: Fleetbook searches are a few characters of a registration or a driver's name against 26 vehicles; retyping costs less than a recents list, and depot tablets may be shared.
- `table.saved-views` on s35: Fleetbook's fleet table has three filters and a search; once they live in the URL (nav.url-as-state) a bookmark is the saved view, which the pattern's Avoid names.
- `table.density-toggle` on s35: Fleetbook's fleet table is 26 rows used on desktop and phones; a density control for one table of this size is a setting nobody would miss.
- `table.paging-model` on s35: Fleetbook shows all 26 vehicles on one page, which is the right model for a fleet this size; paging would hide vehicles from Ctrl+F.
- `table.mobile-labels` on s35: On phones Fleetbook's fleet table already drops to three labelled columns (Registration, Status, Next MOT) that fit 390 px in the mobile screenshot, with the rest in the quick sheet.
- `status.presence` on s0: Fleetbook is used by a handful of people across three depots on short form edits; live presence infrastructure for that is out of proportion, and catching the rare overlap is status.conflict's job.
- `notif.granular` on s0: Fleetbook sends two kinds of email (MOT reminders and a weekly digest) over one channel, and Settings already has a switch for each; a per-event matrix would be the chore the Avoid describes.

**no-surface**
- `type.tracking-by-size` on s31: Fleetbook has no heading near 32 px and no text-transform uppercase labels; registrations are mono with their own 0.03em tracking, which reads as a plate.
- `overlay.find-in-page-collapsed` on s36: Fleetbook's only disclosure is the Ask panel, which holds a chat log, not collapsed reference text people would search with Ctrl+F.
- `list.no-dead-zones` on s69: Fleetbook's Recently logged, Recent checks, People and Service records lists are static text rows with no click or hover target, so there is no gap to bridge.
- `feedback.selection-glide` on s29: Fleetbook's header nav is a set of page links in a multi-page app; the selection changes by loading a new document, so there is no in-page move for a pill to glide across.
- `overlay.toast-stack` on s41: Fleetbook shows one toast at a time (toast() replaces the text and restarts a single timer), and saves happen one at a time, so there is never a pile to stack.
- `overlay.speed-dial` on s116: Fleetbook has no floating create button; New depot is a single page-header button for one kind of thing.
- `list.swipe-actions` on s69: Fleetbook's Recently logged and Recent checks lists are read-only history; there is no per-row remove or archive action to swipe.
- `list.empty-transition` on s69: Nobody empties Fleetbook's service or check history on purpose; the lists only grow.
- `gesture.hold-to-confirm` on s2: s2 is the fleet filter Clear button, which only resets four filters; Fleetbook's one consequential action, Mark off road, is reversible with Mark active and already confirms in a dialog.
- `gesture.slide-to-confirm` on s2: Clear resets fleet filters and is not destructive; Fleetbook has no irreversible touch action to guard.
- `motion.height-auto` on s36: The Ask button opens a fixed full-height side panel, not an inline disclosure; Fleetbook has no accordion or details whose height could animate.
- `search.scope` on s25: Fleetbook's fleet search covers one kind of record, and its placeholder already names the scope: 'Registration, model or driver'.
- `search.settings` on s0: Fleetbook's Settings page has about ten controls in four cards on one screen, under the pattern's 15-item threshold.
- `table.columns-persisted` on s35: Fleetbook's fleet table has eight fixed data columns, all relevant to the one fleet manager role that uses it on desktop.
- `table.virtualise-findable` on s35: Fleetbook's fleet table has 26 rows, under the pattern's 50-row threshold.
- `nav.recents-pins` on s0: Fleetbook has 26 vehicles and 3 depots, all visible on one list, so recents would duplicate what the fleet table shows.
- `undo.tiered-guard` on s2: Fleetbook has no delete or irreversible action anywhere: vehicles, services, checks and depots can only be created or edited, and status changes reverse with Mark active.
- `undo.soft-delete` on s2: Fleetbook offers no delete for vehicles, services, checks or depots, so there is nothing to put in a trash.

**evidence-thin**
- `type.balance-pretty` on s31: No Fleetbook heading or dialog title wraps at desktop or mobile widths in the screenshots; paragraphs are one or two lines of helper copy.
- `layout.optical-alignment` on s1: Fleetbook's Ask button, refresh and print icons look centred in the desktop and mobile screenshots; there is no play or arrow glyph to nudge.
- `motion.reduced-motion-complete` on s0: Nothing in Fleetbook travels or scales today: the transform transitions on .sheet and .helper never fire because the elements appear by display toggling, leaving only 120-150 ms colour fades.
- `list.partial-update` on s35: Fleetbook filters and sorts the 26 loaded vehicles on the client, so the table swaps in the same frame; there is no pending period to dim.
- `start.teaching-empty` on s107: Fleetbook's Recently logged and Recent checks are workspace-wide histories that fill in the first days of use and never empty again; the one per-vehicle list that can be empty (Service records) already says 'No services logged for this vehicle yet'.
- `ai.citations` on s42: Fleetbook's Ask answers are fixed queries over the workspace records (server.mjs matches keywords), not generated text, and each answer already lists the vehicles it counted as links to their records.
- `ai.uncertainty` on s42: Fleetbook's Ask answers are deterministic counts over its own records, not model guesses, so there is no uncertain claim to hedge; the fallback already says what it can answer.

**native-does-it**
- `layout.safe-areas` on s0: Fleetbook's pages do not set viewport-fit=cover, so the browser letterboxes and the insets are 0; the bottom sheet and toast sit inside the safe area already.
- `gesture.keyboard-avoidance` on s96: Fleetbook's walkaround and service forms are in normal page flow with no fixed bottom bar; the browser's scroll-into-view keeps the focused plate field visible, and Submit check sits just below it in the scroll.
- `motion.stage-focus-dim` on s38: Fleetbook's dialogs already use showModal with a dialog::backdrop at rgba(10,16,13,0.45), so the fleet page visibly reads as suspended.
- `form.typeable-dates` on s53: Fleetbook's service date, Next MOT and Next service fields are native type=date inputs, which already accept typed day, month and year segments in en-GB order, as the vehicle record screenshot shows.
- `overlay.back-closes` on s39: Fleetbook's quick sheet is a showModal dialog, which Android Chrome's Back already closes through CloseWatcher; the Back and Close work for the sheet is carried by the sheet-detents row.
- `table.inline-edit` on s35: The one field Fleetbook changes often from the list, status, already has a row menu (Mark off road, Mark active) with a confirmation; other fields belong to the vehicle record form.

**register**
- `feedback.press-scale` on s1: Fleetbook is a utilitarian maintenance log; its buttons already answer hover and disabled states, and a scale on every Save, Submit check and table header button would be the uniform squish kit the pattern warns about.
- `overlay.origin-aware` on s37: Fleetbook's row menu opens instantly, which suits a utilitarian fleet list; adding a scale-in is motion with no information, and it conflicts with the anchor-positioning change adopted for the same menu.
- `layout.actions-on-tab` on s0: Fleetbook's vehicle page has two cards and a plain header row with Log a service; the folder-tab overlap is a look for a utilitarian tool where the flat header row already works.
- `motion.softer-exits` on s41: Fleetbook's toast appears and disappears by toggling [hidden] with no animation at all; giving a utilitarian maintenance log's save confirmations an exit choreography adds motion where none is missed.
- `motion.top-layer-enter-exit` on s38: Fleetbook's status dialog, New depot dialog and row menu open and close instantly, which fits a utilitarian fleet log used at a desk; a fade would only delay the Confirm button a fleet manager is about to press.
- `surface.press-elevation` on s46: Fleetbook is flat: buttons are bordered or filled green with no shadow, so one raised, sinking Save service button would break its system in a utilitarian tool.

**conflict**
- `overlay.dialog-light-dismiss` on s38: Both Fleetbook dialogs are in the pattern's Avoid list: the status dialog confirms taking a vehicle off road, and New depot holds a typed name and address that one backdrop click would discard.
- `overlay.search-expand` on s25: Finding a vehicle by registration is a main task on Fleetbook's fleet page, so the search stays the always-visible field it already is.
- `form.textarea-submit` on s59: Fleetbook's Notes fields sit at the end of multi-field forms (Log a service, vehicle record) used on phones too, where return must stay a newline and the Save button is the submit.
- `load.optimistic` on s190: Fleetbook's main status mutation, Mark off road, changes what drivers at the depot can book, which the pattern's Avoid lists as visible to other people; a false 'off road' is worse than a short pending state.
- `start.sample-data` on s0: Fleetbook holds MOT dates, service costs and defect reports that feed reminders and the Ask helper's spend totals; a sample vehicle could be mistaken for a real one, which the pattern's Avoid rules out.
- `undo.instead-of-confirm` on s2: s2 is the fleet filter Clear button, not a delete; Fleetbook's one guarded action, Mark off road, stops drivers at the depot booking the vehicle the moment it saves, which the pattern's Avoid keeps as a confirm in a multi-user product.

**frequency**
- `nav.cross-document-transitions` on s0: A Fleetbook fleet manager moves between Fleet, vehicle records and Log service many times a session, and the header is injected by app.js after load, so a crossfade would add delay without holding the chrome still.
- `form.one-thing-per-page` on s60: Logging a service is Fleetbook's daily expert entry: a mechanic enters vehicle, work, date, cost and garage in one pass, which the pattern's Avoid says a dense single page does faster.

**withdrawn**
- `type.stable-weight` on s29: Names Fleetbook's five-link header, but the shift only shows between page loads in a multi-page app.
- `overlay.anchor-positioning` on s37: Names Fleetbook's row menu, but it opens a few times a session.
- `form.field-sizing` on s59: Names Fleetbook's notes fields, but they are optional and short in the seed data.
- `nav.prerender-on-intent` on s0: Names Fleetbook's fleet-to-vehicle path, but the vehicle fetch is 250-500 ms.
- `load.skeleton-layout-true` on s43: Names Fleetbook's fleet table load, but p21 already renders cached rows on every return visit.

**refuted**
- `load.interaction-budget` on s0: Nothing heavy runs on the input path (fleet filtering re-renders 26 rows, everything else is a dialog or a fetch); the slow parts are network round trips, and the Verify steps are pending-state checks that p9 and the existing instant-pending pattern already cover.
- `form.smart-defaults` on s97: The Driver field already has autocomplete=name, so a driver's own phone offers their name, and on a shared depot device a last-used default would put the previous driver's name on a walkaround check record, the costly unexamined default the Avoid warns against.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `surface.dark-rim-light`, `surface.hue-consistent-neutrals`, `surface.banding-avoidance`, `type.proximity-grouping`, `layout.container-queries`, `layout.logical-properties`, `feedback.button-to-progress`, `feedback.icon-swap-crossfade`, `feedback.sound-restraint`, `motion.interruptible`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `ai.tool-call-card`, `ai.plan-approve`, `ai.progress-trace`, `ai.regenerate-branch`, `ai.edit-resend`, `ai.memory-controls`, `ai.disclosure`, `start.permission-priming`, `form.save-status`, `table.differences-only`, `load.long-job-survives`, `nav.back-restores`, `nav.peek-split-view`, `overlay.selection-toolbar`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

**deferred**
- `nav.remember-last-choice` after nav.url-as-state: Once Fleetbook's fleet sort is in the URL, see whether fleet managers keep re-sorting by Next MOT on each visit; only then make the last sort the default.
- `status.activity-history` after status.conflict: Fleetbook's natural question is 'who marked this van off road, and when'; once vehicle writes carry versions for conflict checks, a per-vehicle record-timeline is cheap, so build it after that.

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
- `type.balance-pretty`: No Fleetbook heading or dialog title wraps at desktop or mobile widths in the screenshots; paragraphs are one or two lines of helper copy.
- `layout.optical-alignment`: Fleetbook's Ask button, refresh and print icons look centred in the desktop and mobile screenshots; there is no play or arrow glyph to nudge.
- `motion.reduced-motion-complete`: Nothing in Fleetbook travels or scales today: the transform transitions on .sheet and .helper never fire because the elements appear by display toggling, leaving only 120-150 ms colour fades.
- `list.partial-update`: Fleetbook filters and sorts the 26 loaded vehicles on the client, so the table swaps in the same frame; there is no pending period to dim.
- `start.teaching-empty`: Fleetbook's Recently logged and Recent checks are workspace-wide histories that fill in the first days of use and never empty again; the one per-vehicle list that can be empty (Service records) already says 'No services logged for this vehicle yet'.
- `ai.citations`: Fleetbook's Ask answers are fixed queries over the workspace records (server.mjs matches keywords), not generated text, and each answer already lists the vehicles it counted as links to their records.
- `ai.uncertainty`: Fleetbook's Ask answers are deterministic counts over its own records, not model guesses, so there is no uncertain claim to hedge; the fallback already says what it can answer.

## Coverage

- Screens: u1 http://127.0.0.1:5701/index.html (driven), u2 http://127.0.0.1:5701/log.html (driven), u3 http://127.0.0.1:5701/checks.html (driven), u4 http://127.0.0.1:5701/depots.html (driven), u5 http://127.0.0.1:5701/settings.html (driven), u6 http://127.0.0.1:5701/vehicle.html?id=15 (driven), u7 http://127.0.0.1:5701/log.html?vehicle=15 (driven), u8 http://127.0.0.1:5701/vehicle.html?id=9 (driven)
- Packets answered: 10; skipped: signature: no candidates
- Changed by the reviewer: s35 frequency occasional → frequent (The fleet table is the landing page (index.html) a fleet manager scans for MOT and service dates several times a day); s97 frequency occasional → frequent (checks.html says the walkaround check is done by every driver before the first journey of each day); s60 frequency occasional → frequent (Log a service is the primary CTA on the fleet page and every row has a Log service action; it is the main write path)
- Assumptions: No .burnish.md and nobody to ask: audience and core verbs inferred from page copy (checks.html subtitle, the Log a service CTA) and server.mjs seed data. Dropped multi-locale: the UI is English (en-GB) only; GBP/EUR/USD currency choice and GB/IE country do not make it a multi-locale UI. Register kept utilitarian: dense record tables, forms, no marketing surface. Drivers use the walkaround form on phones in the yard (touch); managers use the fleet table on desktop.
- Scouting: skipped (--offline). Refute pass: {"stands":24,"falls":2,"unsure":0}.
- Requests held and aborted while probing: 4

## Offer

- Build first: i18n.locale-format (s135). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
