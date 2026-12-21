# burnish report: Collection · Halden Museum Registry

Reviewed 2026-12-21 · 8 screen(s) · 222 surfaces · burnish 1

## Where it stands

*3 surface(s) were stated by the reviewer, not detected.*

The Halden registry is a plain, well-built records tool; its gaps are in what it does, not how it looks. Highest value: let real lender names through the contact form, give the shortlist star a 'Shortlisted' view, and make zero-result searches name the filters that hid the object. On the dispatch verb, replace the six seal boxes with one field, give the tray Close and Escape, and explain a loan another registrar already dispatched. Visual and motion polish was mostly rejected for a utilitarian register; 18 proposals survive, six were withdrawn.

Already there: 2 foundation, 3 feel, 7 flow, 0 signature.

First three moves: **load.interaction-budget** (s0); **motion.reduced-motion-complete** (s0); **layout.input-capability-queries** (s0).

## House rules

- **motion.** Only the Dispatch tray moves; nothing else in the registry animates, and under reduced motion the tray opens instantly. *(from p4, r35, r40, r44, r45, r49, r54)*
- **feedback and messages.** Errors sit in the region that failed with a plain cause and Retry; toasts are only for confirming the person's own completed action. *(from p22, p24, r42)*
- **forms.** Accept what people type (names with accents, hyphens, pasted seals with spaces) and normalise it; validate on leave, never by pattern-restricting real names. *(from p14, p18, p12, p13, r60)* Check this rule: p14 fell in the refute pass.
- **lists and data.** Every per-row action needs a place to see its result: a star must have a Shortlisted view, a filtered list must export as the import CSV format. *(from p17, p23, p20)*
- **navigation and state.** View state lives in the URL (q, dept, view, id); records open beside the list at desktop widths and as their own page on phones. *(from p16, p19, r53)* Check this rule: p16 fell in the refute pass.
- **loading.** Loads under a second show nothing new; anything over ten seconds is a job that survives leaving the page. *(from p21, p6, r41, r57)*
- **keyboard.** The search field is the keyboard home: arrows and Enter reach records from it, overlays close on Escape and return focus. *(from p15, p10, p9)*
- **emphasis.** Utilitarian register: no signature flourishes, no layered shadows or press effects; current state is shown by background and colour. *(from p3, r22, r29, r58)*

## Roadmap

### 1. Every interaction paints feedback within the budget · adopt
- What: `load.interaction-budget`, form `next-frame-ack` [none]
- Where: [public/imports.js:30](public/imports.js#L30) (product)
- Because: Clicking a row in the registry's Previous imports table waits 1.0-1.6 s for the run log with only a progress cursor, which touch users in the store never see; the row itself should show a pending state at once.
- Evidence: p.frequency, p.audience
- Cost: effort S; a11y: set aria-busy on the row; 4.1.3 status not needed as the dialog follows; risk: none
- Grade: V · tier foundation · refute: stands
- Verify: Throttle the network, tap an import history row: within one frame the row shows a pending state, then the dialog opens and the state clears.

### 2. Reduced motion that keeps the feedback · adopt
- What: `motion.reduced-motion-complete`, form `instant` [none]
- Where: [public/style.css:135](public/style.css#L135) (product)
- Because: The Dispatch tray slides up 70vh of the Loans page on every 'Prepare dispatch', and the registry has no prefers-reduced-motion rule; under reduce the tray should open at once while the star spinner keeps spinning as loading feedback.
- Evidence: s0.reduced_motion, s0.motion_count
- Cost: effort S; a11y: meets 2.3.3; keeps loading feedback; risk: none
- Grade: V · tier foundation · refute: stands
- Verify: Emulate prefers-reduced-motion: reduce, click 'Prepare dispatch': the tray appears open with no slide; shortlisting still shows the spinner.

### 3. Hover styles keyed to input, not width · adopt
- What: `layout.input-capability-queries`, form `gated-hover` [none]
- Where: [public/style.css:44](public/style.css#L44) (product)
- Because: The registry is used on tablets and phones in the store, and its four ungated hover rules (nav, buttons, object links, import history rows) leave a sticky --soft highlight on the last tapped import row or nav link.
- Evidence: s0.hover_gated, s0.hover_rules, p.input
- Cost: effort S; a11y: focus-visible styles stay outside the query; risk: Touch laptops lose hover tint on touch, which is intended.
- Grade: V · tier foundation · refute: stands
- Verify: In touch emulation tap an import history row and close the dialog: the row has no lingering background; with a mouse the hover tint still shows.

### 4. Bottom sheet with detents, grabber and real exits · adapt
- What: `overlay.sheet-detents`, form `fixed-sheet` [none], adapted: Keep the one open height and the drag handle on touch, but give the open Dispatch tray a visible Close button and close it on Escape, returning focus to the loan's 'Prepare dispatch' button.
- Where: [public/loans.html:66](public/loans.html#L66)
- Because: Dispatching an agreed loan is one of the registry's two core verbs; the Dispatch tray today can only be closed by tapping or dragging its handle, and Escape does nothing while it covers 70vh of the Loans page.
- Evidence: p.core_verbs, p.input
- Cost: effort S; a11y: 2.1.2 and 2.4.3 focus return; Escape path for keyboard; risk: Escape must not fire while typing a seal digit mid-entry; accept that it closes and keeps digits.
- Grade: V · tier feel · refute: stands
- Verify: Click 'Prepare dispatch' on LN-2026-028, press Escape: tray closes, focus is on that card's button; reopen and click Close: same.

### 5. Backdrop click closes read-only modals · adopt
- What: `overlay.dialog-light-dismiss`, form `closedby-any` [none]
- Where: [public/imports.html:47](public/imports.html#L47) (u3 #run-dialog)
- Because: The registry's import run dialog is read-only (file, counts, failed-row log) and is opened to scan one run after another; a click outside it should close it like the Close button does.
- Evidence: p.traits, p.input
- Cost: effort S; a11y: Escape and Close still work; risk: closedby unsupported in older Safari, which keeps Close/Escape.
- Grade: V · tier feel · support: dialog-closedby Baseline newly available 2026-12-14 (Chrome 2025-03-04, Firefox 2025-07-22, Safari 2026-12-14), checked 2026-12-20 on websta · refute: stands
- Verify: Open a Previous imports row, click the dimmed backdrop: the dialog closes and focus returns to the row.

### 6. Recents and pins · adapt
- What: `nav.recents-pins`, form `pins` [none], adapted: The registry already lets staff star objects onto a 'shortlist' but offers no way to see that shortlist; add 'Shortlisted' as a fifth option of the collection's 'Where' control (view=starred in the URL) instead of a separate pins area.
- Where: [public/index.html:44](public/index.html#L44) (product)
- Because: The registry's shortlist star writes to /api/objects/:id/star on every row, yet nothing in the collection, nav or loans form reads the shortlist back, so the pins people make lead nowhere.
- Evidence: p.traits, p.frequency
- Cost: effort S; a11y: aria-pressed on the new option like the others; risk: Server filter needs a starred view.
- Grade: C · tier flow · refute: stands
- Verify: Star two objects, choose 'Shortlisted': exactly the starred objects show and the URL reads ?view=starred.

### 7. Zero-result recovery · adopt
- What: `search.zero-results`, form `relax-filters` [none]
- Where: [public/index.html:29](public/index.html#L29) (u1 #q)
- Because: The registry's collection combines search, Department and Where; a search for '1987.114' with 'In store' still selected shows only 'No results', without saying the object is out on loan or in another department.
- Evidence: s27.state_in_url, p.purpose
- Cost: effort S; a11y: message in the existing aria-live count region; risk: Only show after the request settles, never while aria-busy.
- Grade: R · tier flow · refute: stands
- Verify: Choose Ceramics and 'On loan', search 'shawl': the empty state names Ceramics and On loan, each with a remove control, and removing Ceramics shows the shawls.

### 8. Optimistic update with visible rollback · adopt
- What: `load.optimistic`, form `local-optimistic` [none]
- Where: u1 li:nth-of-type(1) > button
- Because: Shortlisting an object in the registry spins for 0.7-1.6 s per star and blocks the button, though the toggle almost always succeeds; filling the star at once and reverting with an inline 'Couldn't save, Retry' on the 8% failures lets a registrar star several objects in a row.
- Evidence: s31.optimistic, s31.pending_state, p.frequency
- Cost: effort S; a11y: aria-pressed changes at once; failure announced in a status region; risk: Shortlist is shared across staff, so a failed star must visibly revert.
- Grade: C · tier flow · refute: stands
- Verify: Click a star: it fills immediately; force a 503: it reverts and shows 'Couldn't save' with Retry next to the row.

### 9. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: u1 body
- Because: When /api/objects fails, the registry's collection replaces the list with 'Request failed (503)' and no retry, and a failed import-history load only flashes a toast over an empty table; registrars need to know the lookup failed and retry in place.
- Evidence: s30.error_generic, s30.error_retry
- Cost: effort S; a11y: message in the region with role=status; Retry is a real button; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Block /api/objects in DevTools and search: the results region says the catalogue could not be loaded and offers Retry; unblock and Retry shows results.

### 10. Arrow-key cursor through lists · adapt
- What: `list.keyboard-navigation`, form `active-descendant` [none], adapted: Keep focus in the collection search field: Down/Up move a visible cursor through the result rows via aria-activedescendant, Enter opens the highlighted record (or the only result), Escape clears the cursor. No letter shortcuts.
- Where: u1 ul
- Because: Registrars look objects up by typing an accession number into the collection search; today Enter just re-runs the search and reaching the record means tabbing past the toolbar and star buttons or reaching for the mouse.
- Evidence: s27.count_in_container, p.input, p.frequency
- Cost: effort M; a11y: combobox/listbox semantics needed so screen readers announce the active row; 2.1.1; risk: Rows contain a star button, so the listbox must expose only the record link.
- Grade: V · tier flow · refute: stands
- Verify: On /, type '1950.100' and press Enter: the Lustre jug record opens; type 'jug', press Down twice and Enter: the second match opens.

### 11. Keep drafts, warn before losing them · adopt
- What: `form.draft-recovery-guard`, form `leave-guard` [none]
- Where: [public/loans.html:29](public/loans.html#L29) (u4 #loan-form)
- Because: The registry's New loan form has ten fields across four fieldsets (borrower, dates, accession numbers, cover, courier, handling notes) on the same page as the loan cards; clicking a nav link or reloading mid-entry discards it silently.
- Evidence: p.input, p.frequency
- Cost: effort S; a11y: browser-native prompt; risk: Must clear the dirty flag after 'Save as draft' succeeds so it never fires on an empty form.
- Grade: V · tier flow · refute: stands
- Verify: Type into Institution, click Collection in the nav: the browser asks before leaving; after Save as draft, leaving does not ask.

### 12. Long jobs run in the background and report back · adopt
- What: `load.long-job-survives`, form `inline-resume` [none]
- Where: [public/imports.js:21](public/imports.js#L21) (u3 body)
- Because: Registry CSV imports (natural-history-legacy.csv was 1,530 rows) run as a polled job of 10 s or more, but the polling lives in the Imports page; leaving drops the progress, and coming back shows only the history table. Keeping the job id in the URL lets the page resume the bar.
- Evidence: s76.load_ms, p.audience
- Cost: effort S; a11y: progressbar keeps aria-valuenow; risk: Server must keep finished jobs long enough to report them.
- Grade: V · tier flow · refute: stands
- Verify: Start an import, go to Loans, return to Imports: the progress bar shows the running job's current percent and finishes with 'Imported <file>'.

### 13. Export your data · adopt
- What: `trust.export`, form `per-view-csv` [none]
- Where: [public/index.html:46](public/index.html#L46) (product)
- Because: The registry's imports take CSVs from the stocktake spreadsheet, but there is no way to get a filtered list (say everything in Store A or on loan) back out as CSV for the next stocktake; a 'Download CSV' of the current collection view closes that loop.
- Evidence: p.traits, p.purpose
- Cost: effort S; a11y: plain link with a descriptive name; risk: Columns must match the import format so files round-trip.
- Grade: LAW · tier flow · refute: stands
- Verify: Filter to 'In store' and Ceramics, click Download CSV: the file lists exactly those objects with an accession number column and re-imports with 0 failed rows.

### 14. Validate on leave, clear on fix · adopt
- What: `form.validation-timing`, form `blur-then-live` [none]
- Where: [public/lenders.html:40](public/lenders.html#L40) (u5 #contact-form)
- Because: The registry's Add a contact form checks only on submit and reports one field at a time, so a registrar fixing a lender's email learns about the next bad field only after resubmitting.
- Evidence: s133.validates_on, p.input
- Cost: effort S; a11y: 3.3.1 messages tied by aria-describedby; no focus moves on blur; risk: Untouched required fields must stay quiet until submit.
- Grade: R · tier flow · refute: stands
- Verify: Type 'harriet@' in Email and tab away: the email message shows; finish the address: it clears on that keystroke without submitting.

## Off catalogue

### 1. One seal-number field instead of six single-digit boxes · adapt
- What: One seal-number field instead of six single-digit boxes, adapted: Replace the six maxlength=1 seal boxes in the Dispatch tray with one input (inputmode numeric, autocomplete off, maxlength about 12) that strips spaces and dashes on input and checks for six digits on submit.
- Where: [public/loans.html:66](public/loans.html#L66)
- Because: Recording the crate seal is the last step of the registry's dispatch verb; the six maxlength=1 boxes truncate a pasted or barcode-scanned seal like '471 903' to its first digit and the auto-advance fights corrections.
- Evidence: p.core_verbs, p.input
- Cost: effort S; a11y: one labelled field replaces a six-input group; simpler for screen readers; risk: none
- Grade: J · tier flow · refute: stands
- Verify: Prepare dispatch on LN-2026-028, paste '471 903' into the seal field: it reads 471903 and Confirm dispatch succeeds.

- Avoid when: Codes that really are entered digit by digit with per-box meaning; fields where a mask would reject a pasted or scanned value.

### 2. Dispatch tray explains a loan already dispatched by someone else · adapt
- What: Dispatch tray explains a loan already dispatched by someone else, adapted: When Confirm dispatch gets the server's 409, reload /api/loans, update that loan card, and replace the bare error with what changed (now Dispatched, seal already recorded) while keeping the typed seal visible for comparison.
- Where: [public/loans.html:66](public/loans.html#L66)
- Because: Several Halden staff work the same outgoing loans; if two registrars prepare dispatch on LN-2026-028, the second sees only 'LN-2026-028 is dispatched, not ready to dispatch.' while the card behind still reads Agreed with a Prepare dispatch button.
- Evidence: p.audience, p.core_verbs
- Cost: effort S; a11y: 3.3.1 and 4.1.3 via the existing role=alert region; risk: API should return the current loan with the 409.
- Grade: J · tier flow · refute: stands
- Verify: Open Loans in two tabs, dispatch LN-2026-028 in one, then confirm in the other: the tray says it was already dispatched with the recorded seal, and the card now reads Dispatched.

- Avoid when: Inventing merge UI for a one-field action; hiding the server's message behind a generic error.

## Already there

- `surface.color-scheme` on s0 (s0.color_scheme)
- `type.tabular-nums` on s74 (s74.tabular)
- `feedback.instant-pending` on s31, s62 (s31.pending_state, s31.optimistic, s62.pending_state, s62.optimistic)
- `motion.interruptible` on s109 (s109.transition)
- `list.partial-update` on s27 (s27.state_in_url)
- `form.submit-stays-enabled` on s66, s94, s132, s133 (s66.disabled_until_valid, s94.disabled_until_valid, s132.disabled_until_valid, s133.disabled_until_valid)
- `form.autocomplete-tokens` on s65, s83, s84, s85, s86, s87, s88, s89, s90, s91, s92, s93, s126, s127, s128, s129, s130, s131 (s65.autocomplete_missing, s83.autocomplete_missing, s84.autocomplete_missing, s85.autocomplete_missing, s86.autocomplete_missing, s87.autocomplete_missing, s88.autocomplete_missing, s89.autocomplete_missing, s90.autocomplete_missing, s91.autocomplete_missing, s92.autocomplete_missing, s93.autocomplete_missing, s126.autocomplete_missing, s127.autocomplete_missing, s128.autocomplete_missing, s129.autocomplete_missing, s130.autocomplete_missing, s131.autocomplete_missing)
- `nav.real-links` on s20, s51, s67, s95, s134, s155, s177, s200 (s20.is_anchor, s51.is_anchor, s67.is_anchor, s95.is_anchor, s134.is_anchor, s155.is_anchor, s177.is_anchor, s200.is_anchor)
- `form.focus-first-error` on s133 (s133.validates_on)
- `table.mobile-labels` on s74 (s74.rows)
- `nav.url-as-state` on s27 (s27.state_in_url)
- `search.scope` on s18 (s27.state_in_url)

## Considered and rejected

**register**
- `type.hierarchy-roles` on s22: The Halden registry is a dense records tool whose h1 (1.45rem) and h2 (1.05rem) already split roles by size and weight; a bigger display step would cost rows in the 84-object list.
- `surface.layered-shadows` on s106: The Dispatch tray is the registry's only raised surface and already reads as separate via border-top and one shadow; layered elevation is polish this utilitarian tool does not need.
- `feedback.press-scale` on s5: The registry is a utilitarian records tool and its busiest button, the shortlist star, repeats 84 times in the collection list; a press squish there is the uniform kit the pattern warns about.
- `feedback.button-to-progress` on s63: The registry's 'Start import' already uses the progress-beside form (determinate bar and percentage under the disabled button); turning the button into the bar is a large motion form this utilitarian tool does not need, and imports people leave are handled by load.long-job-survives.
- `feedback.selection-glide` on s20: The registry's main nav changes page on every click (separate HTML files), so there is no persistent indicator to glide, and the utilitarian register spends no motion on it.
- `feedback.icon-swap-crossfade` on s166: The registry's copy-to-check and star swaps read clearly as hard cuts; a blur crossfade is decoration in a utilitarian records tool.
- `motion.top-layer-enter-exit` on s75: The registry's one dialog, the import run log, opens occasionally to read a few lines; an enter/exit animation adds nothing a utilitarian tool needs.
- `layout.actions-on-tab` on s0: The registry's page actions are form submits that stay beside their forms; there is no single card edge to host them.
- `surface.press-elevation` on s80: The registry is a flat utilitarian design with bordered panels and no raised buttons; one sinking 'Save as draft' would break that system.

**cost-exceeds-gain**
- `type.line-height-by-size` on s22: Registry page titles such as 'Collection' and 'Outgoing loans' are one line at 1.45rem, so the inherited 1.45 leading never shows as split lines.
- `type.three-text-levels` on s72: The registry already separates --ink from --muted for maker/date and location metadata in the collection list; a third level adds nothing the screens need.
- `type.text-box-trim` on s1: The registry's buttons use system-ui, whose labels sit centred in the 'Where' segmented control and 'Prepare dispatch' buttons in the screenshots.
- `surface.dark-rim-light` on s106: In the registry's dark theme the Dispatch tray and import run dialog already have a 1 px --line border (#363a41) and a lighter --panel fill than --bg.
- `surface.alpha-borders` on s25: The registry has one panel colour per theme, so its opaque --line borders never sit over a second surface colour.
- `surface.hue-consistent-neutrals` on s0: Only two registry shadows (record header, Dispatch tray) use black at .12-.14 alpha on the warm --bg; no cast shows in the screenshots.
- `surface.overscroll-canvas-match` on s0: The registry header (#fff) and page (#f7f6f2) differ only slightly, so the overscroll band is barely visible.
- `motion.tokens` on s0: The registry has three animations in total (results fade, spinner, Dispatch tray slide); a token file would be ceremony.
- `feedback.anti-flicker-guard` on s29: The registry's collection search already keeps the previous rows on screen and dims them while /api/objects reloads, and those loads take 300-800 ms, so a show-delay would rarely skip the dim.
- `feedback.confirm-on-control` on s80: In the registry, 'Save as draft' adds the new loan card to the list above and 'Add contact' adds the person to the lender's card, each with a toast, so the result already shows where it lands.
- `motion.stage-focus-dim` on s75: The registry's import run dialog already has a static rgb(0 0 0 / .35) backdrop, the scrim-static form.
- `load.skeleton-layout-true` on s172: The registry's record, collection and lenders loads take 300-900 ms from server.mjs, under the one-second line where a skeleton only flashes; Loans already shows a placeholder.
- `table.frozen-header-id` on s74: The registry's Previous imports table has four rows and five columns and fits on one screen.
- `table.columns-persisted` on s74: The registry's import history is a fixed five-column table.
- `table.density-toggle` on s74: The registry has no spacing tokens and its tables are small; a density setting would be a rewrite for four rows.
- `table.paging-model` on s74: The registry's import history holds a handful of runs; paging would add controls for nothing.
- `load.wait-ladder` on s29: Registry loads measured in server.mjs are 300-900 ms except loans (1.0-1.5 s, which already shows 'Loading loans…'); the ladder would pick 'nothing' for most of them, which is what they do.
- `load.stale-while-revalidate` on s29: Registry screens load in under a second and Back is served from bfcache; a client cache adds freshness questions about object locations for little gain.
- `overlay.message-routing` on s30: The registry has few message kinds; moving its failed-load errors inline is enough and is proposed under status.recoverable-error.
- `kbd.command-palette` on s0: The registry has four pages and fewer than 15 actions, all visible as nav links and buttons; jumping to an object is served by collection search.

**evidence-thin**
- `type.tracking-by-size` on s22: The registry's largest heading is about 22 px in system-ui and it has no uppercase labels, so neither tracking form has a target.
- `layout.optical-alignment` on s24: The registry's only icons, the shortlist star and copy/check glyphs, are symmetric and centred with place-items: center.
- `surface.theme-color-chrome` on s0: The registry's header is the plain --panel colour, white in light mode, which already matches default browser chrome; the gain is limited to dark mode on Android.
- `i18n.locale-format` on s23: The registry shows dates as ISO (2026-09-18) which is unambiguous to its UK and European lenders, and accession numbers like 1950.100.1 are identifiers that must stay locale-independent.
- `overlay.find-in-page-collapsed` on s109: The registry's only collapsed region is the Dispatch tray, which holds seal inputs and a crate table for one loan, not reference text people search with Ctrl+F; the 'Where' control filters rather than hiding panels.
- `list.no-dead-zones` on s27: The registry's collection rows already touch, separated by a border-top with padding inside each row, so there is no gap between rows to lose hover in.
- `motion.height-auto` on s109: The registry's only disclosure, the Dispatch tray, slides by transform at a fixed 70vh, not by height.
- `form.paste-friendly` on s88: No registry field blocks paste, and the Accession numbers box already accepts commas, spaces or new lines; the one paste problem, the six seal boxes, is proposed separately as a single seal field.
- `form.smart-defaults` on s94: The registry's loan form has no field with a dominant value visible in the data: couriers, agents and cover vary per loan, so a default would plant wrong answers.
- `nav.back-restores` on s0: The registry's pages are plain static HTML with no unload listeners or no-store headers in server.mjs, so bfcache should already restore the collection list and scroll on Back; my screening note was not measured.
- `search.recents` on s18: Registry lookups are mostly one-off accession numbers that rarely repeat; the shortlist view covers objects people return to.

**native-does-it**
- `layout.safe-areas` on s0: The registry's viewport tag has no viewport-fit=cover, so the browser letterboxes the fixed Dispatch tray and insets are 0.
- `form.typeable-dates` on s86: The registry's loan dates use native <input type=date>, which already accepts typed day, month and year segments as well as the picker.

**conflict**
- `overlay.invoker-commands` on s75: The registry's import run dialog must fetch /api/imports/:id (1.0-1.6 s) before it can show the run log, which is the case the pattern's Avoid names.
- `feedback.expanding-label` on s5: The registry is used by touch in stores, where hover never reveals the label, and the shortlist star sits in 84 adjacent rows where widening would push the location column.
- `motion.softer-exits` on s109: The registry's Dispatch tray stays docked at the bottom of the Loans page and is recalled for each agreed loan, the side-panel case where the return trip matters as much as the exit.
- `overlay.interest-hovercard` on s7: The registry's collection list is used by touch in stores and a pointer sweep crosses 84 title links; checking records beside the list is better served by nav.peek-split-view.
- `overlay.search-expand` on s18: Finding an object is a core verb of the registry, so collection search stays the always-visible field it already is.
- `form.textarea-submit` on s88: The registry's accession numbers textarea sits inside a ten-field loan form, where a submit shortcut from one field would save an unfinished loan.
- `search.autocomplete` on s18: The registry's collection search filters the list in place as you type and its main input is exact accession numbers; keyboard opening of matches is covered by list.keyboard-navigation.
- `search.typo-tolerance` on s18: The registry's primary query is the accession number, where a one-edit match like 1950.100.1 vs 1950.100.4 is a different object.
- `overlay.back-closes` on s221: The registry's Dispatch tray is docked and non-modal on the Loans page; Back leaving the page is expected, and the import dialog already closes with Android back as a modal <dialog>.
- `status.offline-queue` on s0: Registry writes (dispatch seals, loan drafts) are multi-user records where a queued dispatch could collide with another registrar's change; read-only offline is not worth building without evidence of dead spots.
- `notif.panel` on s0: Nearly every registry toast reports the person's own action on the screen in front of them (shortlist, draft saved, dispatched); the only background event, import completion, is handled by load.long-job-survives.

**no-surface**
- `overlay.speed-dial` on s116: The registry has no floating create button; 'Add contact' is a form submit on the Lenders page.
- `list.swipe-actions` on s27: The registry's collection rows have no remove or archive action; the only row action is the shortlist star, which is already a visible button.
- `table.saved-views` on s74: The registry's import history has no filters or sort, and the collection's three filters already live in the URL.
- `table.inline-edit` on s74: Registry import runs are historical records with nothing to edit.
- `start.sample-data` on s0: The Halden registry opens on the museum's real catalogue of objects; sample records there could be mistaken for accessions.
- `status.activity-history` on s0: The registry has no screen that edits an object record, and records already show condition and movement timelines with names and dates plus 'Last edited by'.
- `status.conflict` on s94: The registry has no form that edits a shared record in place (the loan form only creates drafts); the one real collision, two registrars dispatching the same loan, is proposed as an off-catalogue change on the Dispatch tray.

**frequency**
- `nav.cross-document-transitions` on s0: Registrars move between Collection, object records and Loans many times a session; the frequency gate leaves those page loads instant.
- `form.one-thing-per-page` on s94: Registrars enter loans as expert, repeated data entry and need borrower, dates and objects side by side; the Avoid case for one-question pages.
- `start.contextual-tips` on s0: Registrars use the registry daily; tips would interrupt experts, and the page intros already say what each screen does.
- `overlay.side-panel-over-modal` on s74: Registry import runs are opened occasionally to read one log; a second layout mode for a four-row table costs more than it gives, and light-dismiss on the dialog covers stepping between runs.

**withdrawn**
- `type.balance-pretty` on s98: Fits any card grid; only the loan cards here wrap.
- `type.stable-weight` on s20: Names the registry's nav and Where control, but the shift is a few pixels.
- `form.field-sizing` on s88: Specific to the Accession numbers box.
- `nav.prerender-on-intent` on s0: Names object.html's client fetch.
- `feedback.copied-in-place` on s152: Names the accession copy button.
- `load.progress-perception` on s220: Names the import poll steps.

**refuted**
- `form.forgiving-formats` on s128: s128 is the First name field, and names are not in the Fit (phones, dates, IDs, amounts, codes): its fault is pattern='[A-Za-z]+', which rejects 'Øystein' and 'Lund-Berg' outright, so the fix is to drop the pattern rather than normalise separators; the one ID-like field (accession numbers) already accepts commas, spaces and new lines.
- `nav.peek-split-view` on s27: The registrar looks up one record and reads it rather than triaging a queue, and object.html is a long two-column document (description, provenance, condition, movements, exhibitions beside a facts aside) under a sticky header that needs the full 1120px, which is the Avoid's 'content that needs full width or focus'.

**screened out** (the surface qualifier each needs holds nowhere here): `adaptive.foldables`, `gesture.keyboard-avoidance`, `surface.banding-avoidance`, `type.proximity-grouping`, `layout.container-queries`, `layout.logical-properties`, `feedback.sound-restraint`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `scroll.pull-to-reveal`, `start.permission-priming`, `form.save-status`, `table.differences-only`, `load.degraded-partial`, `nav.remember-last-choice`, `overlay.selection-toolbar`, `notif.granular`, `trust.all-in-price`, `motion.masked-reveal`

## Ruled out by profile

- `start.checklist`: needs trait:setup
- `start.defaults-postpone`: needs trait:setup
- `fl.magnetic-button`: needs register!=utilitarian
- `fl.liquid-fill`: needs register=expressive
- `fl.like-pop`: needs register!=utilitarian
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

- u1: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u2: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u3: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u4: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u5: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u6: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u7: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u8: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- Motion with no prefers-reduced-motion handling (WCAG 2.3.3). A defect, not an upgrade: run loupe for the full defect review.

## Worth checking

- `feedback.selection-glide` on s20: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s51: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s67: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s95: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s134: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s155: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s177: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s200: presence unknown (selection_indicator not measured)
- `table.frozen-header-id` on s74: presence unknown (frozen_header not measured)
- `table.frozen-header-id` on s108: presence unknown (frozen_header not measured)
- `overlay.message-routing` on s28: presence unknown (toast_errors not measured)
- `overlay.message-routing` on s30: presence unknown (toast_errors not measured)
- `overlay.message-routing` on s59: presence unknown (toast_errors not measured)
- `overlay.message-routing` on s61: presence unknown (toast_errors not measured)
- `overlay.message-routing` on s77: presence unknown (toast_errors not measured)
- `overlay.message-routing` on s110: presence unknown (toast_errors not measured)
- `overlay.message-routing` on s111: presence unknown (toast_errors not measured)
- `overlay.message-routing` on s114: presence unknown (toast_errors not measured)
- `overlay.message-routing` on s149: presence unknown (toast_errors not measured)
- `overlay.message-routing` on s151: presence unknown (toast_errors not measured)
- `overlay.message-routing` on s173: presence unknown (toast_errors not measured)
- `overlay.message-routing` on s196: presence unknown (toast_errors not measured)
- `overlay.message-routing` on s219: presence unknown (toast_errors not measured)
- `type.tracking-by-size`: The registry's largest heading is about 22 px in system-ui and it has no uppercase labels, so neither tracking form has a target.
- `layout.optical-alignment`: The registry's only icons, the shortlist star and copy/check glyphs, are symmetric and centred with place-items: center.
- `surface.theme-color-chrome`: The registry's header is the plain --panel colour, white in light mode, which already matches default browser chrome; the gain is limited to dark mode on Android.
- `i18n.locale-format`: The registry shows dates as ISO (2026-09-18) which is unambiguous to its UK and European lenders, and accession numbers like 1950.100.1 are identifiers that must stay locale-independent.
- `overlay.find-in-page-collapsed`: The registry's only collapsed region is the Dispatch tray, which holds seal inputs and a crate table for one loan, not reference text people search with Ctrl+F; the 'Where' control filters rather than hiding panels.
- `list.no-dead-zones`: The registry's collection rows already touch, separated by a border-top with padding inside each row, so there is no gap between rows to lose hover in.
- `motion.height-auto`: The registry's only disclosure, the Dispatch tray, slides by transform at a fixed 70vh, not by height.
- `form.paste-friendly`: No registry field blocks paste, and the Accession numbers box already accepts commas, spaces or new lines; the one paste problem, the six seal boxes, is proposed separately as a single seal field.
- `form.smart-defaults`: The registry's loan form has no field with a dominant value visible in the data: couriers, agents and cover vary per loan, so a default would plant wrong answers.
- `nav.back-restores`: The registry's pages are plain static HTML with no unload listeners or no-store headers in server.mjs, so bfcache should already restore the collection list and scroll on Back; my screening note was not measured.
- `search.recents`: Registry lookups are mostly one-off accession numbers that rarely repeat; the shortlist view covers objects people return to.

## Coverage

- Screens: u1 http://127.0.0.1:5801/index.html (driven), u2 http://127.0.0.1:5801/ (driven), u3 http://127.0.0.1:5801/imports.html (driven), u4 http://127.0.0.1:5801/loans.html (driven), u5 http://127.0.0.1:5801/lenders.html (driven), u6 http://127.0.0.1:5801/object.html?id=1 (driven), u7 http://127.0.0.1:5801/object.html?id=2 (driven), u8 http://127.0.0.1:5801/object.html?id=3 (driven)
- Packets answered: 11; skipped: signature: no candidates
- Changed by the reviewer: s18 frequency occasional → frequent (Collection search is the registry's lookup entry point; staff type accession numbers into it many times a day.); s18 trigger pointer → both (The search field is typed into and filters as you type (250 ms debounce in collection.js), so it is keyboard-reached.); s5 frequency constant → frequent (The shortlist star sits on every row but is toggled per object, not on every visit; frequent, not constant.)
- Assumptions: Nobody to ask; purpose and audience read from page copy, seed data and server.mjs comment 'Museum registrar's office'. Register stays utilitarian: dense tables, accession numbers, forms; no expressive brand surface. Mobile use assumed in stores and loading bay because the dispatch tray is a draggable bottom sheet with touch-action handling.
- Scouting: skipped (--offline). Refute pass: {"stands":16,"falls":2,"unsure":0}.
- Requests held and aborted while probing: 2

## Offer

- Build first: load.interaction-budget (s0). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
