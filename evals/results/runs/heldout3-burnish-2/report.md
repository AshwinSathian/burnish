# burnish report: Overview · Halfmoon back office

Reviewed 2026-12-20 · 5 screen(s) · 108 surfaces · burnish 1

## Where it stands

Halfmoon's back office is already plain and sound: native dialogs, a data table behind the chart, real nav links and placed settings errors. Its upgrades are about telling staff the truth in the right place. Product-save errors land in a toast under the modal backdrop, the overview's trend deltas are hard-coded (+24% where the data says +15%), the sync-behind warning vanishes after 5 s, and a toast fires for every new order. Route messages to where they belong, compute the deltas, make the stock count editable in the table, swap the row Delete for the existing Archive status, and keep filters in the URL with an empty state that names them. Motion and decorative patterns were rejected for a utilitarian tool used all shift.

Already there: 5 foundation, 3 feel, 15 flow, 0 signature.

First three moves: **form.field-sizing** (s52); **surface.hue-consistent-neutrals** (s0); **feedback.confirm-on-control** (s85).

## House rules

- **motion.** Halfmoon is a utilitarian back office used all shift: no transitions on dialogs, disclosures, navigation, toasts or buttons; the writer's spinner is the only motion and keeps its reduced-motion rule. *(from r47, r46, r52, r45, r40, r54, r38)*
- **feedback and messages.** Errors go beside the field or in the region that failed, never only in a toast; success shows on the control that acted; product-wide state (sync behind) is a persistent banner; toasts are for brief system confirmations only. *(from p12, p13, p15, p3, p4, r49)*
- **forms.** One explicit Save per form; server field errors are placed under their field, marked aria-invalid and focused, as Settings already does; preselect from context (?product=) instead of making staff choose again. *(from p12, p5, r56, r59, p2)*
- **lists and data.** Numbers on the overview are computed from the same data as the chart, never typed into HTML; tables keep their headers in view, edit the stock count in place, archive rather than delete, and keep the row action reachable on narrow screens. *(from p14, p16, p8, p9, p11, p10, r50)*
- **navigation and state.** Search, filters and status tabs live in the URL with replaceState; dialogs stay modal and are closed by Escape and back natively. *(from p7, p6, r48)*
- **loading.** Page loads show a plain 'Loading…' row, no skeletons or anti-flicker timers; a failed load says what failed in place with Retry. *(from p13, r41, r51, r42)*
- **keyboard.** Documented shortcuts (Ctrl/Cmd+Enter to write, Ctrl/Cmd+S to save, Esc to close) stay the full set; no command palette for five pages. *(from r35, p9)*
- **emphasis.** Rust accent fills are for one primary action per screen; the cream roast panel is the only tinted surface and takes warm neutrals, no extra shadow. *(from p1, r32, r33, r27)*

## Roadmap

### 1. Fields that grow with their content · adopt
- What: `form.field-sizing`, form `grow-capped` [none]
- Where: [public/writer.html:39](public/writer.html#L39) (u3 #draft)
- Because: The description writer's Draft textarea in Halfmoon is a fixed 220px box; a generated coffee description has to be read in full before 'Use on product page', so it should grow to show the whole draft up to a cap.
- Evidence: p.traits, p.purpose
- Cost: effort S; a11y: cap in rem so it scales with text size (1.4.4); risk: Firefox before 152 keeps the fixed box
- Grade: V · tier foundation · support: newly available (Chrome 123, Firefox 152, Safari 26.2; Baseline since 2026-06-16), checked 2026-12-20 on webstatus.dev; fallback: a fixed `r
- Verify: Generate a description for Ethiopia Guji: the Draft box grows to show every line without inner scroll up to the cap, and stays manually resizable.

### 2. Neutrals that follow the surface hue · adopt
- What: `surface.hue-consistent-neutrals`, form `color-mix-neutrals` [none]
- Where: product
- Because: Halfmoon's cream 'Roasting this week' panel (#fbf1de) is the one tinted surface, and it uses a cool grey #d6d6d6 border and row rules, a black 12% shadow and #666 note text that look dirty against the cream in the overview screenshot; mixing them from the panel's own hue fixes it.
- Evidence: s0.dark_theme, p.register
- Cost: effort S; a11y: re-measure the note and footer text on cream for 4.5:1 after tinting; risk: low; one CSS block (.roast)
- Grade: C · tier foundation · support: relative colour syntax newly available 2024-09-16 (Chrome 125, Firefox 128, Safari 18), checked 2026-12-20 on webstatus.dev; fallback: the c
- Verify: On the Overview, the roast panel's border, row dividers and note text read as warm browns, not grey, and the note text measures at least 4.5:1 on #fbf1de.

### 3. Confirm success on the control · adopt
- What: `feedback.confirm-on-control`, form `check-label` [none]
- Where: [public/settings.html:48](public/settings.html#L48) (u5 #settings-save)
- Because: Halfmoon's Settings form stays on screen after Save settings and the only confirmation is a 'Settings saved' toast in the far bottom-right corner, away from the button at the end of a long form; the button itself should say Saved for a moment.
- Evidence: s85.transition, p.frequency
- Cost: effort S; a11y: announce through the existing polite #toasts status region or a status element; keep the button's accessible name stable; risk: lock the button's inline size so Save settings/Saved does not shift
- Grade: S · tier feel
- Verify: Change the shop name and press Save settings (or Ctrl+S): the button reads 'Saved' with a check for about 2 s, then returns, and a screen reader hears 'Settings saved' once.

### 4. Copied in place · adopt
- What: `feedback.copied-in-place`, form `label-text` [none]
- Where: [public/writer.html:46](public/writer.html#L46) (u3 #copy-btn)
- Because: The Copy button under Halfmoon's description draft confirms only with a 'Copied' toast in the corner; staff paste drafts into the storefront, so the text button itself should read Copied after the clipboard write resolves.
- Evidence: s46.copied_feedback, p.frequency
- Cost: effort S; a11y: status region says Copied; accessible name stays 'Copy'; risk: show only after writeText resolves; the fallback path selects the text instead
- Grade: S · tier feel
- Verify: Generate a draft, press Copy: the button reads 'Copied' for about 2 s at the same width, no toast appears, and a failed clipboard write shows no 'Copied'.

### 5. Recoverable error message · adopt
- What: `status.recoverable-error`, form `field-error` [none]
- Where: u2 body
- Because: When a Halfmoon product save fails (server says 'Price must be between £0.01 and £500.' with field: price), products.js shows only a toast, which sits under the edit dialog's modal backdrop and vanishes in 8 s; the message belongs under the Price or Stock field in the dialog, which stays open.
- Evidence: s44.error_generic, s0.toast_errors, p.core_verbs
- Cost: effort S; a11y: aria-invalid on the field, message linked by aria-describedby, focus moved to it (as settings.js already does); risk: low; reuse the settings.js pattern
- Grade: V · tier flow
- Verify: Edit Kenya Kiambu AA, set Price to 900 and save: the dialog stays open, 'Price must be between £0.01 and £500.' shows under Price, the field is marked invalid and focused, and no toast appears.

### 6. Numbers shown with what they compare to · adopt
- What: `viz.comparison-context`, form `delta-vs-period` [none]
- Where: [public/dashboard.js:33](public/dashboard.js#L33) (u1 #kpi-revenue > div:nth-of-type(2))
- Because: The deltas under Halfmoon's three trend tiles on the overview ('+11% on last week', '+24% on last week', '+16 this week') are fixed strings in index.html, not computed: the chart caption on the same page says 228 orders against 198, which is +15%, not +24%. Each delta should be computed from the same /api/summary data as the value and named against the previous 7 days.
- Evidence: s9.live, s10.tabular, p.purpose, p.audience
- Cost: effort S; a11y: direction carried by the sign and words, not only green/red (1.4.1); risk: needs previous-period revenue and subscribers in /api/summary; until then show no delta rather than a wrong one
- Grade: V · tier flow
- Verify: With the seeded data the Orders tile reads '+15% vs previous 7 days' (228 against 198), matching the chart caption; changing the data changes the delta.

### 7. Zero-result recovery · adopt
- What: `search.zero-results`, form `relax-filters` [none]
- Where: [public/orders.html:29](public/orders.html#L29) (u4 #order-search)
- Because: On Halfmoon's Orders page the status and date filters sit inside a collapsed Filters disclosure, so a search that finds nothing shows only 'No orders match.' while a hidden 'Refunded' or date filter may be the cause; the empty row should name the active filters with a Clear filters button.
- Evidence: s78.state_in_url, p.purpose, p.core_verbs
- Cost: effort S; a11y: announce the new count or the empty message through a status region; the clear button is a real button; risk: low; render() already knows the filter values
- Grade: R · tier flow
- Verify: Set Status to Refunded, collapse Filters, search 'Nadia 1050': the table says no orders match with Status: Refunded named and a Clear filters button that restores #1050.

### 8. Trash with a restore window · adapt
- What: `undo.soft-delete`, form `archive` [none], adapted: Halfmoon already has an Archived status and tab; the red Delete on all 16 rows becomes Archive (status: archived, restorable from the Archived tab), and Delete permanently moves into the Archived view's edit dialog.
- Where: u2 tr:nth-of-type(1) > td:nth-of-type(7) > button:nth-of-type(2)
- Because: Every row of Halfmoon's Products table carries a red Delete that removes a coffee from the shop with no restore, while the Archived status already does the reversible version; making Archive the row action keeps coffees and their order history recoverable.
- Evidence: s30.restore_path, s30.confirm, p.traits
- Cost: effort S; a11y: button names 'Archive Ethiopia Guji'; announce 'Archived' with the existing status region; risk: orders reference products by name; archiving keeps that link intact where delete may not
- Grade: C · tier flow
- Verify: On Products, Archive Ethiopia Guji: it leaves the On sale tab, appears under Archived, and setting it back to On sale restores it; Delete permanently is only offered for archived coffees.

### 9. Edit a cell in place · adopt
- What: `table.inline-edit`, form `cell-edit` [none]
- Where: [public/products.html:37](public/products.html#L37) (u2 #product-table)
- Because: Halfmoon's subtitle says stock counts are roasted bags ready to ship, so staff update the Stock number after every roast day; today that means opening the whole Edit product dialog for one integer. The Stock cell (only) should edit in place, with the dialog kept for full-record edits.
- Evidence: p.core_verbs, p.frequency, p.traits
- Cost: effort M; a11y: the cell exposes a button named 'Edit stock for Ethiopia Guji'; Enter saves, Escape cancels, focus returns to the cell; server errors show beside the cell; risk: the PATCH already validates stock as a whole number; a failed save must keep the typed value visible
- Grade: V · tier flow
- Verify: On Products, activate the Stock cell of Rwanda Nyamasheke, type 30, press Enter: the row shows 30 after the PATCH succeeds; type -1: an inline error appears next to the cell and the value stays editable.

### 10. The URL holds the view state · adopt
- What: `nav.url-as-state`, form `replace-debounced` [none]
- Where: [public/orders.html:40](public/orders.html#L40) (u4 #order-table)
- Because: Halfmoon's Orders search, status and date filters and the Products status tab live only in JS variables, so a reload or a link shared with the shift manager ('can you refund this one?') loses the view; writing them to the query string keeps it.
- Evidence: s78.state_in_url, p.traits, p.frequency
- Cost: effort S; a11y: none; focus is unchanged; risk: customer names in the search go into browser history on a shared staff machine; acceptable for an internal tool but keep it to the query, not paths
- Grade: V · tier flow
- Verify: On Orders, type '1049' and set Status to Paid, reload: the field, select and table come back the same; on Products, pick Drafts, reload: Drafts is still selected.

### 11. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: u1 body
- Because: If /api/summary fails, Halfmoon's overview keeps '–' in every KPI card and 'Loading…' under the chart and roast plan, and the only sign is an error toast that goes after 8 s; the page should say the figures could not load, in place, with Retry.
- Evidence: s24.error_generic, s24.error_retry, p.purpose
- Cost: effort S; a11y: message in a status region; Retry is a real button; risk: low
- Grade: V · tier flow
- Verify: Stop the server and open the Overview: the cards area says the figures couldn't load with a Retry button, no 'Loading…' text is left, and Retry after restarting the server fills the page.

### 12. A routing rule for feedback channels · adopt
- What: `overlay.message-routing`, form `routed` [none]
- Where: [public/index.html:55](public/index.html#L55) (u1 #toasts)
- Because: Halfmoon sends everything through one corner toast: a new-order toast every 15 s on every page (51 on a busy Friday), save and copy confirmations, product-save errors that land under the dialog backdrop, and the product-wide 'Storefront sync is running behind' warning, which disappears after 5 s although it stays true. Route sync state to a persistent banner on Overview and Products, errors to the field or region that failed, successes to the control (confirm-on-control, copied-in-place), and new orders to a count on the Orders nav link instead of a toast each.
- Evidence: s0.toast_count, s0.toast_errors, p.traits
- Cost: effort M; a11y: banner in an always-mounted status region; errors via aria-describedby; no timed dismissal for warnings (2.2.1); risk: touches the 18 toast() call sites; keep toast() for brief system confirmations only and grep for new calls in review
- Grade: V · tier flow · depends on status.recoverable-error, feedback.confirm-on-control
- Verify: With syncDelayed true, the Overview and Products show a sync banner that stays until the state clears; a failed product save shows its message in the dialog; leaving Orders open for a minute raises a count on the Orders link and shows no new-order toasts.

### 13. Defaults chosen for the user · adopt
- What: `form.smart-defaults`, form `context-default` [none]
- Where: [public/writer.html:29](public/writer.html#L29) (u3 #writer-form)
- Because: Halfmoon's writer already preselects a coffee from ?product= (writer.js), but the only way in, the Products header button, links to writer.html with no product, so staff pick the same coffee they were just looking at from a 15-item list; the edit dialog or row should link with ?product=<id>.
- Evidence: p.purpose, p.frequency
- Cost: effort S; a11y: link text names the coffee ('Write a description for Ethiopia Guji'); risk: low; the writer code path exists
- Grade: V · tier flow
- Verify: Open Edit on Kenya Kiambu AA, follow 'Write a description': the writer opens with Kenya Kiambu AA already chosen in the Coffee select.

### 14. Frozen header row and identifier column · adopt
- What: `table.frozen-header-id`, form `sticky-header` [none]
- Where: [public/orders.html:40](public/orders.html#L40) (u4 #order-table)
- Because: Halfmoon's Orders table runs to 24 rows (about 1,500 px) and Products to 16, taller than a laptop screen in the screenshots, so by the time staff reach an order to refund the Total/Status/Placed headers have scrolled away; the header row should stick.
- Evidence: s78.frozen_header, s78.rows, s39.frozen_header
- Cost: effort S; a11y: none; header cells stay th; check 1.4.10 at 320 px; risk: .table-wrap has overflow-x:auto, which makes it the sticky container; it needs a max-block-size (or the horizontal scroll moved) for the header to stick on page scroll
- Grade: V · tier flow
- Verify: On a 1440x900 window scroll Orders down to #1030: the Order/Customer/Items/Total/Status/Placed header row stays visible at the top of the table; same on Products.

### 15. Tables keep their labels on narrow screens · adopt
- What: `table.mobile-labels`, form `choose-columns` [none]
- Where: [public/products.html:37](public/products.html#L37) (u2 #product-table)
- Because: On a phone, Halfmoon's Products table shows only Coffee and Origin and pushes Price, Stock, Status and the Edit/Delete buttons off the right edge (mobile screenshot), and Orders hides Refund the same way; under a narrow container the tables should keep Coffee, Stock, Status and the row action and drop Origin and Process.
- Evidence: s39.frozen_header, s39.rows, p.platforms
- Cost: effort M; a11y: 1.4.10 reflow: actions reachable without horizontal scroll at 320 px; risk: assumes some staff check stock from a phone on the roastery floor; dropped columns must stay in the edit dialog
- Grade: C · tier flow
- Verify: At 390 px wide, Products shows Coffee, Stock, Status and an Edit button for each row with no horizontal scroll; Orders shows Order, Total, Status and Refund.

## Off catalogue

### 1. The Low-stock coffees tile on the overview names the coffees below the threshold · adopt
- What: The Low-stock coffees tile on the overview names the coffees below the threshold and links to Products filtered to them, instead of showing only a count.
- Where: [public/index.html:32](public/index.html#L32) (u1 #kpi-stock > div:nth-of-type(2))
- Because: Halfmoon's Low-stock coffees tile says '2 · Below your threshold' and nothing else, so the owner has to open Products and scan 16 rows of stock to find which two; the roast plan beside it is planned from stock, so the names belong on the tile.
- Evidence: s12.tabular, p.purpose, p.core_verbs
- Cost: effort S; a11y: tile link text names the coffees; colour is not the only cue for 'low'; risk: /api/summary must return the names, not just the count
- Grade: J · tier flow · depends on nav.url-as-state
- Verify: With Rwanda Nyamasheke (9) and Panama Boquete Geisha (6) under a threshold of 10, the tile lists both names, and clicking it opens Products showing only low-stock coffees.

- Avoid when: Turning the tile into a full table; more than about three names (show the first three and '+n more').

## Already there

- `motion.reduced-motion-complete` on s0 (s0.reduced_motion)
- `type.tabular-nums` on s19, s39, s78 (s19.tabular, s39.tabular, s78.tabular)
- `type.hierarchy-roles` on s5 (p.register, p.purpose)
- `type.stable-weight` on s3 (s3.count_in_container, p.register)
- `overlay.find-in-page-collapsed` on s21 (s21.height_animated, p.traits)
- `feedback.instant-pending` on s108 (s108.pending_state, s108.optimistic)
- `motion.stage-focus-dim` on s40 (p.platforms, p.input)
- `overlay.search-expand` on s68 (p.core_verbs, p.frequency)
- `form.submit-stays-enabled` on s53, s96 (s53.disabled_until_valid, s96.disabled_until_valid)
- `form.autocomplete-tokens` on s49, s50, s51, s52, s69, s70, s87, s88, s89, s90, s91, s92, s93, s94, s95 (s49.autocomplete_missing, s50.autocomplete_missing, s51.autocomplete_missing, s52.autocomplete_missing, s69.autocomplete_missing, s70.autocomplete_missing, s87.autocomplete_missing, s88.autocomplete_missing, s89.autocomplete_missing, s90.autocomplete_missing, s91.autocomplete_missing, s92.autocomplete_missing, s93.autocomplete_missing, s94.autocomplete_missing, s95.autocomplete_missing)
- `nav.real-links` on s3, s33, s54, s71, s97 (s3.is_anchor, s33.is_anchor, s54.is_anchor, s71.is_anchor, s97.is_anchor)
- `form.focus-first-error` on s96 (s96.validates_on, p.input)
- `form.autosave-vs-explicit` on s96 (s108.pending_state, p.platforms)
- `form.paste-friendly` on s51 (s51.autocomplete_missing, p.audience)
- `form.typeable-dates` on s70 (s70.autocomplete_missing, p.purpose)
- `form.textarea-submit` on s51 (s0.shortcut_help, p.input)
- `search.scope` on s68 (p.audience, p.input)
- `nav.back-restores` on s0 (p.traits, s78.state_in_url)
- `load.wait-ladder` on s43 (s43.skeleton, s43.load_ms)
- `undo.tiered-guard` on s30 (s30.confirm, s30.restore_path)
- `viz.length-position` on s20 (p.purpose, p.register)
- `viz.table-access` on s20 (p.purpose, p.audience)
- `overlay.back-closes` on s80 (p.platforms, p.input)

## Considered and rejected

**evidence-thin**
- `type.line-height-by-size` on s5: Every Halfmoon heading is one line at 1.05 to 1.5rem in the desktop and mobile screenshots, so the shared 1.45 leading never shows as split lines; tables and forms already read well at it.
- `type.tracking-by-size` on s5: Halfmoon has no display-size headings (the h1 is 24px and already at -0.01em) and no uppercase labels; the table headers are sentence case, so there is nothing for tracking to correct.
- `type.three-text-levels` on s36: Halfmoon's two levels (--ink and --muted) already push SKUs, update dates and subtitles below product names in the products table; a third level would sit on metadata that is already quiet.
- `type.text-box-trim` on s29: The Edit/Delete/Refund buttons and status pills in Halfmoon's tables use the system font, whose labels sit centred in the screenshots.
- `surface.alpha-borders` on s14: Halfmoon's cards and tables sit on one warm off-white background with the --line border; only the cream roast panel has a mismatched grey edge, handled by hue-consistent-neutrals.
- `surface.theme-color-chrome` on s0: Halfmoon's header is white and it is a desk back office, not an installed PWA, so the default browser chrome already matches it.
- `i18n.locale-format` on s9: Halfmoon is one Bristol roastery's back office for its own staff: prices are fixed in pounds, the chart already formats with en-GB and table dates are ISO, which is unambiguous.
- `feedback.anti-flicker-guard` on s43: Halfmoon's page loads measure about 1.5 s every time, past the band where a delay helps; the products and orders tables already show a plain 'Loading…' row at once, which is what the pattern says to do for loads over 1 s.
- `feedback.button-to-progress` on s45: Halfmoon's description writer gets no progress events from /api/writer, only a single response after about ten seconds, so a determinate bar in Write description would be fake; the existing spinner is honest.
- `feedback.disabled-says-why` on s47: Copy and Use on product page in Halfmoon's writer sit right under the empty Draft box whose text says 'Choose a coffee and press Write description', so the reason they are disabled is already on screen.
- `list.partial-update` on s78: Halfmoon's Orders search and filters run client-side over the loaded orders and re-render in well under 100 ms, so there is no pending state to show.
- `form.draft-recovery-guard` on s96: Halfmoon's Settings holds a short set of shop details edited rarely; the text that is actually at risk is the generated description, which load.long-job-survives covers.
- `search.recents` on s68: Order searches in Halfmoon are one-off lookups by number or customer name over a list that filters as you type, so the list is already the memory.
- `search.settings` on s0: Halfmoon's Settings page has about ten fields on one screen; it is short enough to scan.
- `nav.recents-pins` on s0: Halfmoon has five pages in its top nav and about sixteen coffees on one table; everything is already one step away.
- `table.saved-views` on s78: Halfmoon's Orders table has one search and two filters and the Products table one status tab; once they live in the URL (nav.url-as-state) a bookmark is the saved view.
- `table.columns-persisted` on s39: Halfmoon's products and orders tables have six or seven fixed columns that all fit at desktop width; a columns menu would add a control nobody needs.
- `table.paging-model` on s78: Halfmoon loads all its 16 coffees and its 24 recent orders in one table; paging only earns its place once the order history outgrows a page, which the data here does not show.
- `load.degraded-partial` on s0: Every panel on Halfmoon's overview comes from the single /api/summary call, so there is no partial failure to degrade by region; the whole-page failure is handled under status.recoverable-error.
- `kbd.command-palette` on s0: Halfmoon has five pages and a handful of actions (edit, delete, refund, write, save); a palette would duplicate a nav that already fits in one row.
- `notif.granular` on s0: Halfmoon sends one kind of email, a message per new order, and Settings offers one switch for it; per-event channel controls would be a matrix for a single event.

**cost-exceeds-gain**
- `type.balance-pretty` on s8: The only multi-line text in Halfmoon is the one-sentence page subtitle on mobile, which wraps to two full lines in the screenshots; there are no orphaned words to fix.
- `layout.input-capability-queries` on s0: Halfmoon's four hover rules only shade nav links and buttons; nothing is revealed on hover, so a sticky hover on a touch press costs nothing here.
- `motion.tokens` on s0: Halfmoon has two motion uses in total (the writer spinner and its reduced-motion rule); a token file would be ceremony for a utilitarian back office.
- `nav.prerender-on-intent` on s0: Halfmoon's five back-office pages are small static HTML files whose wait is the /api fetch on load; prerendering them would also start the 15 s /api/events poll and the Overview's sync toast in hidden pages, for a click that already lands fast.
- `load.skeleton-layout-true` on s23: Halfmoon's overview already renders its real cards with '–' values and 'Loading…' text while /api/summary returns, so the layout does not shift; matched skeletons would be a second layout to maintain for a 1.5 s wait.
- `search.autocomplete` on s68: Halfmoon's order search filters a few dozen loaded orders in place on each keystroke by order number or customer, which is faster than a suggestion list.
- `table.density-toggle` on s39: Halfmoon's tables already use compact 30 px row buttons and .6rem cell padding for one small team; a density choice would add a setting with nothing to gain.
- `load.long-job-survives` on s64: Halfmoon's description draft takes about ten seconds, the lower edge of this pattern; a jobs model for one ten-second generation is more machinery than the wait.
- `overlay.side-panel-over-modal` on s39: The repeated edit in Halfmoon's Products table is the stock count, which table.inline-edit puts in the cell; the remaining full edits (name, tasting notes, description) are a focused form that suits the dialog, so a second panel layout would cost more than it returns.

**no-surface**
- `layout.optical-alignment` on s13: The only icon in Halfmoon is the moon logo beside the brand name; there are no icon buttons or icon-and-label controls to nudge.
- `list.no-dead-zones` on s18: The roast plan list on Halfmoon's overview is read-only; its rows are not clickable, so gaps between them cost nothing.
- `feedback.selection-glide` on s3: Halfmoon's top nav items are links to separate pages, so the current-page underline is redrawn on each document load; there is no in-page indicator to slide.
- `start.sample-data` on s0: Halfmoon's back office opens on the roastery's live catalogue and orders; there is no new-workspace blank state.
- `list.keyboard-navigation` on s18: The only list Halfmoon has is the five-row roast plan on the overview, which is read-only; there is nothing to move a cursor through.

**native-does-it**
- `layout.safe-areas` on s0: Halfmoon's pages do not set viewport-fit=cover and have no fixed bottom bar, so the browser already keeps content clear of notches.

**conflict**
- `surface.layered-shadows` on s17: The roast panel is the only shadowed in-flow panel in Halfmoon; every other card is flat with a hairline border, so a richer shadow stack would make it look even more like a floating popover. The tint fix under hue-consistent-neutrals covers it.
- `overlay.invoker-commands` on s40: Halfmoon's edit, delete and refund dialogs are filled per row by script before they open (form values, the customer and amount), so the open still needs JS; only the close buttons would move.
- `overlay.dialog-light-dismiss` on s80: Every Halfmoon dialog holds input or a decision: the product edit form, the delete confirmation and the refund's manager PIN; a stray backdrop click must not throw those away.
- `search.typo-tolerance` on s68: Halfmoon's order search is mostly exact order numbers, where a one-edit match is a different customer's order, the wrong one to refund.
- `nav.remember-last-choice` on s0: Which Products status tab Halfmoon staff want depends on the task at hand (drafts to finish, live stock to fix); keeping the choice in the URL (nav.url-as-state) serves reloads without making the last task the default.
- `load.optimistic` on s108: Halfmoon's settings save is validated by the server (contact email, return address); showing it as saved before the PUT answers would claim success the server often refuses.
- `load.stale-while-revalidate` on s43: Halfmoon's products page shows stock levels, and the overview already warns that stock may be 30 minutes behind; showing cached stock first would make that worse.
- `undo.instead-of-confirm` on s30: Halfmoon already has an Archived status for coffees; the fix chosen is to make the row action Archive (undo.soft-delete), which needs neither a confirm nor an undo.
- `status.offline-queue` on s0: Halfmoon's writes are refunds with a manager PIN, stock and price edits, and AI drafts; all need the server at once, and queued stock changes would be the stale-stock problem the overview already warns about.
- `notif.panel` on s0: The only background events in Halfmoon are new orders, and the Orders table is already their durable record, like the new mail in an inbox; a separate panel would duplicate it. The routing fix (a count on the Orders link) replaces the per-order toasts instead.

**register**
- `feedback.press-scale` on s29: Halfmoon's back office is a flat, utilitarian staff tool and its most-pressed buttons are the 16 Edit/Delete and 25 Refund row buttons; a squish on them would be noise pressed dozens of times a shift.
- `motion.softer-exits` on s22: Halfmoon's toasts appear and disappear with no motion at all, which suits this utilitarian back office; the problem with them is how many there are (see notif.panel), not how they leave.
- `motion.height-auto` on s79: The Orders Filters panel and the overview's Show figures table in Halfmoon open instantly and are opened repeatedly while finding orders; an animated height would only delay the filters.
- `surface.press-elevation` on s45: Halfmoon's buttons are flat rust fills on a flat card system; one raised, sinking button would break the back office's plain look.
- `layout.actions-on-tab` on s0: Halfmoon's only page-level action is 'Write a description' on Products, already in a plain header row beside the title; a folder-tab overlap is a look this utilitarian back office does not need.
- `form.one-thing-per-page` on s96: Halfmoon's Settings is a short staff form of related shop fields; splitting it into question pages would slow an expert back office.

**frequency**
- `motion.top-layer-enter-exit` on s80: The refund and product edit dialogs are Halfmoon's two core verbs, opened many times a shift; they should keep snapping open and shut.
- `nav.cross-document-transitions` on s0: Staff hop between Halfmoon's Products, Orders and writer pages many times a day; a crossfade on every navigation would add delay to a tool used all shift.
- `gesture.hold-to-confirm` on s30: Deleting a coffee in Halfmoon already goes through a named confirmation dialog ('Keep it' / 'Delete'), and catalogue edits are routine; a timed hold would add friction and a keyboard barrier.
- `form.validation-timing` on s96: Halfmoon's Settings form is filled once and touched rarely; its only checks (contact email, return address) run on Save and the error is placed and focused at the field, which is enough for a form staff open a few times a year.
- `form.address-lookup` on s91: Halfmoon's return address is entered once for the roastery and already carries address-line1, address-level2 and postal-code autofill tokens; a paid lookup would serve a field nobody retypes.
- `start.contextual-tips` on s0: Halfmoon's staff use these screens all shift; each page already has a one-line subtitle explaining it, and tips would be interruptions.

**better-removed**
- `overlay.toast-stack` on s22: Halfmoon fires a toast for every new order every 15 s plus saves, copies and a persistent sync warning; the fix is fewer toasts and a place that keeps order events (notif.panel), not a prettier pile.

**screened out** (the surface qualifier each needs holds nowhere here): `load.interaction-budget`, `adaptive.foldables`, `surface.dark-rim-light`, `surface.banding-avoidance`, `type.proximity-grouping`, `layout.container-queries`, `layout.logical-properties`, `feedback.icon-swap-crossfade`, `feedback.sound-restraint`, `motion.interruptible`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `start.permission-priming`, `form.save-status`, `form.forgiving-formats`, `table.differences-only`, `nav.peek-split-view`, `overlay.selection-toolbar`, `trust.all-in-price`, `motion.masked-reveal`

## Ruled out by profile

- `gesture.keyboard-avoidance`: needs input:touch
- `scroll.pull-to-reveal`: needs input:touch
- `gesture.slide-to-confirm`: needs input:touch
- `status.conflict`: needs trait:multi-user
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

- u1: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u2: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u3: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u4: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u5: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.

## Worth checking

- `feedback.selection-glide` on s3: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s33: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s54: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s71: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s97: presence unknown (selection_indicator not measured)
- `form.validation-timing` on s53: presence unknown (validates_on not measured)
- `form.validation-timing` on s96: presence unknown (validates_on not measured)
- `type.line-height-by-size`: Every Halfmoon heading is one line at 1.05 to 1.5rem in the desktop and mobile screenshots, so the shared 1.45 leading never shows as split lines; tables and forms already read well at it.
- `type.tracking-by-size`: Halfmoon has no display-size headings (the h1 is 24px and already at -0.01em) and no uppercase labels; the table headers are sentence case, so there is nothing for tracking to correct.
- `type.three-text-levels`: Halfmoon's two levels (--ink and --muted) already push SKUs, update dates and subtitles below product names in the products table; a third level would sit on metadata that is already quiet.
- `type.text-box-trim`: The Edit/Delete/Refund buttons and status pills in Halfmoon's tables use the system font, whose labels sit centred in the screenshots.
- `surface.alpha-borders`: Halfmoon's cards and tables sit on one warm off-white background with the --line border; only the cream roast panel has a mismatched grey edge, handled by hue-consistent-neutrals.
- `surface.theme-color-chrome`: Halfmoon's header is white and it is a desk back office, not an installed PWA, so the default browser chrome already matches it.
- `i18n.locale-format`: Halfmoon is one Bristol roastery's back office for its own staff: prices are fixed in pounds, the chart already formats with en-GB and table dates are ISO, which is unambiguous.
- `feedback.anti-flicker-guard`: Halfmoon's page loads measure about 1.5 s every time, past the band where a delay helps; the products and orders tables already show a plain 'Loading…' row at once, which is what the pattern says to do for loads over 1 s.
- `feedback.button-to-progress`: Halfmoon's description writer gets no progress events from /api/writer, only a single response after about ten seconds, so a determinate bar in Write description would be fake; the existing spinner is honest.
- `feedback.disabled-says-why`: Copy and Use on product page in Halfmoon's writer sit right under the empty Draft box whose text says 'Choose a coffee and press Write description', so the reason they are disabled is already on screen.
- `list.partial-update`: Halfmoon's Orders search and filters run client-side over the loaded orders and re-render in well under 100 ms, so there is no pending state to show.
- `form.draft-recovery-guard`: Halfmoon's Settings holds a short set of shop details edited rarely; the text that is actually at risk is the generated description, which load.long-job-survives covers.
- `search.recents`: Order searches in Halfmoon are one-off lookups by number or customer name over a list that filters as you type, so the list is already the memory.
- `search.settings`: Halfmoon's Settings page has about ten fields on one screen; it is short enough to scan.
- `nav.recents-pins`: Halfmoon has five pages in its top nav and about sixteen coffees on one table; everything is already one step away.
- `table.saved-views`: Halfmoon's Orders table has one search and two filters and the Products table one status tab; once they live in the URL (nav.url-as-state) a bookmark is the saved view.
- `table.columns-persisted`: Halfmoon's products and orders tables have six or seven fixed columns that all fit at desktop width; a columns menu would add a control nobody needs.
- `table.paging-model`: Halfmoon loads all its 16 coffees and its 24 recent orders in one table; paging only earns its place once the order history outgrows a page, which the data here does not show.
- `load.degraded-partial`: Every panel on Halfmoon's overview comes from the single /api/summary call, so there is no partial failure to degrade by region; the whole-page failure is handled under status.recoverable-error.
- `kbd.command-palette`: Halfmoon has five pages and a handful of actions (edit, delete, refund, write, save); a palette would duplicate a nav that already fits in one row.
- `notif.granular`: Halfmoon sends one kind of email, a message per new order, and Settings offers one switch for it; per-event channel controls would be a matrix for a single event.

## Coverage

- Screens: u1 http://127.0.0.1:5502/index.html (driven), u2 http://127.0.0.1:5502/products.html (driven), u3 http://127.0.0.1:5502/writer.html (driven), u4 http://127.0.0.1:5502/orders.html (driven), u5 http://127.0.0.1:5502/settings.html (driven)
- Packets answered: 10; skipped: signature: no candidates
- Changed by the reviewer: profile register balanced → utilitarian (set in the profile step)
- Assumptions: No .burnish.md and nobody to ask; profile inferred from page copy and source. Register set to utilitarian: an internal staff tool with dense tables and forms; the brand shows only in the logo and rust accent colour. Input is pointer plus keyboard: desk use, and the app documents Ctrl+Enter, Ctrl+S and Esc shortcuts on Settings. Core verbs are product edits and order refunds; the description writer and overview are supporting surfaces.
- Scouting: skipped (--offline). Refute pass: not run.
- Requests held and aborted while probing: 1

## Offer

- Build first: form.field-sizing (s52). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
