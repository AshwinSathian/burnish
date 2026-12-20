# burnish report: Overview · Halfmoon back office

Reviewed 2026-12-20 · 5 screen(s) · 108 surfaces · burnish 1

## Where it stands

Halfmoon's back office is a tidy, utilitarian tool for a small roaster, and most catalogue patterns either already hold (native dialogs, details, chart with data table, real nav links, explicit saves) or would add motion and chrome it does not need. The upgrades that fit are about the two core jobs: replace the row-level Delete with the Archived status the product already has, let staff correct stock in the table itself, and put errors where they happen (edit dialog fields, overview panels, the writer's status line) instead of in toasts that vanish or sit behind the modal backdrop. Order lookups gain URL-held filters, an empty state that names the hidden filter, and new orders that reach the open list. Fix first (loupe's territory, seen in passing): product-save error toasts render beneath the modal dialog's backdrop while the dialog is open, so the error is dimmed and cannot be dismissed.

Already there: 3 foundation, 3 feel, 14 flow, 0 signature.

First three moves: **i18n.locale-format** (s9); **form.field-sizing** (s52); **layout.input-capability-queries** (s0).

## House rules

- **motion.** Halfmoon spends no motion: dialogs, disclosures, toasts and page changes stay instant; the writer spinner is the only animation and keeps its reduced-motion slowdown. *(from r43, r49, r50, r51, r57, r42)*
- **feedback and messages.** Errors go beside what failed (field, panel or status line) with Retry where the cause is transient; toasts are only for brief success and background events, never the sole record of an error. *(from p16, p17, p19, p7, r53)*
- **forms.** Keep one explicit Save per form and show server field errors under the named field with focus moved there, as settings.js does; prefill the writer from the product the person came from. *(from p16, p9, r60)*
- **lists and data.** Archive, don't delete: row actions are Edit and Archive, and permanent delete lives in the edit dialog of archived products; the stock cell is edited in place; no columns menu, density toggle or paging at today's 16 coffees and few dozen orders. *(from p15, p13, p14, r54)*
- **navigation and state.** Filter and tab choices that define a view (order status, placed-after date, product status tab) live in the URL; free-text searches that hold customer names never do. *(from p11, p10, r56)*
- **loading.** Stock and order data are never shown from cache as current; slow loads keep the table's shape with static rows, and figures carry their as-of time. *(from p8, p18, r44)*
- **keyboard.** Shortcuts stay few and listed on Settings (Ctrl/Cmd+Enter to write, Ctrl/Cmd+S to save, Esc to close); new in-place edits take Enter to save and Escape to cancel. *(from p13, r40)*
- **emphasis.** Flat bordered cards on --line, one accent (--accent) for the primary action and current page; no raised buttons, layered shadows or extra flourishes. *(from r38, r58, r29, p1)*

## Roadmap

### 1. Dates, numbers and money formatted for the reader's locale · adapt
- What: `i18n.locale-format`, form `intl-formatters` [none], adapted: One en-GB GBP Intl.NumberFormat replacing the hand-built money() in app.js; dates stay ISO because staff copy order dates into the storefront admin.
- Where: [public/dashboard.js:33](public/dashboard.js#L33) (u1 #kpi-revenue > div:nth-of-type(2))
- Because: Halfmoon's money() in app.js builds '£' + toFixed(2), so the overview KPI and any order total of £1,000 or more prints without a thousands separator (£1234.50); one shared en-GB currency formatter formats every KPI, price and total the same way.
- Evidence: s9.tabular, p.audience
- Cost: effort S; a11y: none; risk: low; output matches today's below £1,000
- Grade: V · tier foundation
- Verify: money(1234.5) returns '£1,234.50' and money(13.5) returns '£13.50'; overview, products and orders show identical figures for current data.

### 2. Fields that grow with their content · adopt
- What: `form.field-sizing`, form `grow-capped` [none]
- Where: [public/writer.html:39](public/writer.html#L39) (u3 #draft)
- Because: Halfmoon's description writer asks staff to review every draft before it goes live, but the Draft textarea is fixed at 220 px, so a long description scrolls inside the box; growing to its content up to a cap shows the whole draft at once.
- Evidence: p.traits, p.platforms
- Cost: effort S; a11y: cap in rem so it scales with text size (1.4.4); risk: low; unsupported browsers keep the fixed height
- Grade: V · tier foundation · support: newly available (Chrome 123, Firefox 152, Safari 26.2; Baseline since 2026-06-16), checked 2026-12-20 on webstatus.dev; fallback: a fixed `r
- Verify: textarea.draft has field-sizing: content, min-block-size 220px equivalent in rem and a max-block-size; a 250-word draft shows without an inner scrollbar on desktop.

### 3. Hover styles keyed to input, not width · adopt
- What: `layout.input-capability-queries`, form `gated-hover` [none]
- Where: product
- Because: Halfmoon's four :hover rules (.nav a, .btn, .btn.primary, .seg button) are ungated, so on a roastery tablet a tapped Edit or Refund button keeps its hover background after the dialog closes; wrapping them in a hover query removes that sticky state.
- Evidence: s0.hover_rules, s0.hover_gated, p.input
- Cost: effort S; a11y: focus-visible stays outside the query, unchanged; risk: none; desktop pointer users see the same hovers
- Grade: V · tier foundation
- Verify: Grep app.css: every :hover rule sits inside @media (hover: hover) and (pointer: fine); in devtools touch emulation, tap Edit then close the dialog and the button shows no hover fill.

### 4. Skeletons that match the content, handed off in place · adopt
- What: `load.skeleton-layout-true`, form `static-matched` [none]
- Where: [public/orders.js:55](public/orders.js#L55) (u4 body)
- Because: Halfmoon's orders page waits about 1.2 s on /api/orders showing one 'Loading orders…' row, then a 24-row table pushes the page down; static placeholder rows at the real row height keep the table's shape while staff wait to look up an order.
- Evidence: s83.skeleton, s83.load_ms, p.frequency
- Cost: effort S; a11y: placeholder rows aria-hidden, table aria-busy=true until rows arrive; risk: none
- Grade: V · tier feel
- Verify: Throttle and reload orders.html: about 10 muted rows at the final row height show, then real rows replace them with no layout shift (CLS 0 in devtools).

### 5. Copied in place · adopt
- What: `feedback.copied-in-place`, form `label-text` [none]
- Where: [public/writer.html:46](public/writer.html#L46) (u3 #copy-btn)
- Because: Halfmoon's writer reports a successful copy with a 'Copied' toast in the corner, and when the clipboard write fails it silently selects the text instead; the Copy button itself should read 'Copied' only after writeText resolves.
- Evidence: s46.copied_feedback, p.frequency
- Cost: effort S; a11y: polite status announcement; inline size locked to 'Copied'; risk: none
- Grade: S · tier feel
- Verify: After a draft, press Copy: the button reads 'Copied' for about 2 s at unchanged width and no toast appears; with clipboard permission denied the label stays 'Copy' and the draft is selected.

### 6. Trash with a restore window · adopt
- What: `undo.soft-delete`, form `archive` [none]
- Where: u2 tr:nth-of-type(1) > td:nth-of-type(7) > button:nth-of-type(2)
- Because: Halfmoon already has an Archived status that hides a coffee from the shop, yet every products row has a red Delete beside Edit that destroys the record its past orders name; archive becomes the row action and permanent Delete moves into the edit dialog for archived drafts only.
- Evidence: s30.restore_path, s30.confirm, p.traits
- Cost: effort S; a11y: Archive labelled with the coffee name; archived rows reachable from the Archived tab; risk: low; PATCH status=archived already exists
- Grade: C · tier flow
- Verify: Rows show Edit and Archive, no Delete; Archive moves the coffee to the Archived tab with a status toast; Delete appears only inside the edit dialog of an archived product.

### 7. Edit a cell in place · adopt
- What: `table.inline-edit`, form `cell-edit` [none]
- Where: [public/products.html:37](public/products.html#L37) (u2 #product-table)
- Because: Correcting stock after a roast is Halfmoon's most frequent edit, yet it takes Edit, a six-field modal and Save per coffee; the Stock cell edited in place (Enter saves, Escape cancels) uses the PATCH that already accepts stock alone.
- Evidence: p.core_verbs, p.frequency, s39.rows
- Cost: effort M; a11y: cell is a button labelled 'Stock for Kenya Kiambu AA: 18, edit'; input gets that label; errors announced beside the cell; risk: low; server already validates stock alone and returns field: stock
- Grade: V · tier flow
- Verify: Click or Enter on a Stock cell: it becomes a numeric input; Enter PATCHes {stock} and shows the new value and updated date; '-1' shows 'Stock must be a whole number, 0 or more.' beside the cell; Escape restores the old value.

### 8. Recoverable error message · adopt
- What: `status.recoverable-error`, form `field-error` [none]
- Where: u2 body
- Because: When a Halfmoon product save fails (price over £500, stock not whole), the server returns which field, but products.js shows it as a toast behind the modal backdrop and leaves the field unmarked; the message belongs under Price or Stock in the edit dialog, as settings.js already does.
- Evidence: s44.error_generic, s0.toast_errors, p.traits
- Cost: effort S; a11y: aria-invalid plus aria-describedby on the field, focus moves to it; risk: none
- Grade: V · tier flow
- Verify: In the edit dialog enter stock 2.5 and Save: 'Stock must be a whole number, 0 or more.' appears under Stock, the field is aria-invalid and focused, the dialog stays open, no toast.

### 9. Zero-result recovery · adopt
- What: `search.zero-results`, form `relax-filters` [none]
- Where: [public/orders.html:29](public/orders.html#L29) (u4 #order-search)
- Because: Halfmoon's order status and date filters sit inside a collapsed Filters disclosure, so a search that finds nothing shows only 'No orders match.' while the filter hiding the order is out of sight; the empty row should name the active status and date filters, each removable, plus Clear filters.
- Evidence: p.purpose, s78.state_in_url
- Cost: effort S; a11y: the empty message sits in the table's polite status; buttons named 'Remove status filter: Shipped'; risk: none
- Grade: R · tier flow
- Verify: Set Status to Refunded with Filters collapsed and search 'Nadia': the empty row reads 'No orders match "Nadia" with Status: Refunded' and a Remove button restores the matching rows.

### 10. Degrade by region, not by page · adopt
- What: `load.degraded-partial`, form `region-error` [none]
- Where: product
- Because: If /api/summary fails, Halfmoon's overview only toasts the error for 8 s and leaves the chart caption and roasting list reading 'Loading…' forever; each panel should say it couldn't load and offer Retry.
- Evidence: s24.error_generic, s24.error_retry, p.purpose
- Cost: effort S; a11y: panel message in role=status; Retry is a real button; risk: none
- Grade: V · tier flow
- Verify: Block /api/summary in devtools and load the overview: KPIs, chart and roasting panels each say 'Couldn't load' with Retry; unblock and Retry fills them without a reload.

### 11. A routing rule for feedback channels · adopt
- What: `overlay.message-routing`, form `inline-errors-only` [none]
- Where: u3 body
- Because: On Halfmoon's description writer a failed draft clears the status line and shows the error only in an 8 s toast, so after a ten-second wait staff can miss why nothing appeared; the failure belongs in the Draft status line with a Retry, as the edit-dialog and overview fixes above do for theirs.
- Evidence: s65.error_generic, s65.error_retry, s0.toast_errors
- Cost: effort S; a11y: status line is already role=status; Retry is a button; risk: none
- Grade: V · tier flow
- Verify: Make /api/writer fail: the Draft status line reads the server message with a Retry button and no toast appears; success toasts ('Description saved to …') are unchanged.

### 12. The URL holds the view state · adapt
- What: `nav.url-as-state`, form `push-per-change` [none], adapted: Only the orders Status and 'Placed on or after' filters and the products status tab go in the URL; the free-text order search stays out because it holds customer names.
- Where: [public/orders.html:40](public/orders.html#L40) (u4 #order-table)
- Because: Halfmoon's order filters and product status tab live only in JS variables, so a shift manager cannot send a colleague 'refunded orders since the 10th' or reload without losing the view; status and date are safe to put in the query string.
- Evidence: s78.state_in_url, p.traits, p.frequency
- Cost: effort S; a11y: none; risk: low; unknown values fall back to Any/All
- Grade: V · tier flow
- Verify: Choose Status Shipped and a date on orders.html: the URL gains ?status=Shipped&from=2026-12-10, reload keeps both, and the search box text never appears in the URL.

### 13. Defaults chosen for the user · adopt
- What: `form.smart-defaults`, form `context-default` [none]
- Where: [public/writer.html:29](public/writer.html#L29) (u3 #writer-form)
- Because: Halfmoon's writer already preselects a coffee from ?product= (writer.js), but nothing links with it: the Products page's Write a description button opens writer.html blank, so staff choose the coffee again; a per-product link from the edit dialog (and from the page button when a status tab narrows to one) carries the coffee in.
- Evidence: p.purpose, p.frequency
- Cost: effort S; a11y: link text names the coffee ('Write a description for Kenya Kiambu AA'); risk: none; the query parameter is already handled
- Grade: V · tier flow
- Verify: From the products edit dialog, the writer link opens writer.html?product=<id> with that coffee selected in the Coffee select.

### 14. Numbers shown with what they compare to · adapt
- What: `viz.comparison-context`, form `as-of` [none], adapted: Deltas and sparklines already exist; add only an 'Updated hh:mm' line under the page subtitle, and when the summary says sync is delayed, show it there in --warn instead of a 5 s toast.
- Where: [public/dashboard.js:33](public/dashboard.js#L33) (u1 #kpi-revenue > div:nth-of-type(2))
- Because: Halfmoon's overview says figures update when orders sync and warns once in a toast that stock may be 30 minutes old; the toast leaves in 5 s while the stale KPIs stay, so the age should sit with the numbers.
- Evidence: s9.live, s9.tabular, p.purpose
- Cost: effort S; a11y: text, not colour alone; risk: none
- Grade: V · tier flow
- Verify: With syncDelayed true the overview shows 'Updated 10:42 · storefront sync running behind' under the subtitle for as long as the page is open, and no toast.

### 15. Tables keep their labels on narrow screens · adopt
- What: `table.mobile-labels`, form `choose-columns` [none]
- Where: [public/products.html:37](public/products.html#L37) (u2 #product-table)
- Because: On a phone the Halfmoon products table shows only Coffee and Origin; Stock, Status and Edit are cut off past the right edge (u2 mobile screenshot), which are the columns staff check from the roastery floor.
- Evidence: s39.frozen_header, s39.rows, p.platforms
- Cost: effort S; a11y: 1.4.10 reflow; hidden columns stay in the edit dialog; risk: none
- Grade: C · tier flow
- Verify: At 390 px width the products table shows Coffee, Stock, Status and Edit without horizontal scroll; Origin, Process and Price return above 700 px.

## Off catalogue

### 1. When app.js's event poll reports a new order while the Orders page is open, the  · adapt
- What: When app.js's event poll reports a new order while the Orders page is open, the order is added to the top of the table (or a '1 new order · Show' row appears above it when a search or filter is active) instead of only a corner toast while the table stays stale., adapted: Uses the existing /api/events poll and orders.js render(); no new endpoint.
- Where: [public/orders.html:40](public/orders.html#L40) (u4 #order-table)
- Because: Halfmoon's server adds a paid order every ~40 s and announces it as 'New order #1051' in a 5 s toast, but orders.js never refetches, so a shift manager on the Orders page answering a customer cannot find the order the toast just named without reloading.
- Evidence: s78.state_in_url, s0.toast_count, p.core_verbs
- Cost: effort S; a11y: the 'n new orders · Show' row is a button announced politely; focus never moves; risk: low
- Grade: J · tier flow
- Verify: Keep orders.html open past one event: a 'New order #1051' event adds a row at the top (or the Show row when filtered), and searching 1051 finds it without reload.

- Avoid when: Inserting rows while someone is typing a PIN in the refund dialog or has the table scrolled mid-way; hold new rows behind the 'Show' row then. Do not move rows under the pointer.

## Already there

- `motion.reduced-motion-complete` on s0 (s0.reduced_motion)
- `type.tabular-nums` on s19, s39, s78 (s19.tabular, s39.tabular, s78.tabular)
- `overlay.find-in-page-collapsed` on s21 (s21.height_animated, s79.height_animated)
- `feedback.instant-pending` on s108 (s108.pending_state, s108.optimistic)
- `motion.stage-focus-dim` on s40 (s40.transition)
- `overlay.search-expand` on s68 (s68.shortcut)
- `form.submit-stays-enabled` on s53, s96 (s53.disabled_until_valid, s96.disabled_until_valid)
- `form.autocomplete-tokens` on s49, s50, s51, s52, s69, s70, s87, s88, s89, s90, s91, s92, s93, s94, s95 (s49.autocomplete_missing, s50.autocomplete_missing, s51.autocomplete_missing, s52.autocomplete_missing, s69.autocomplete_missing, s70.autocomplete_missing, s87.autocomplete_missing, s88.autocomplete_missing, s89.autocomplete_missing, s90.autocomplete_missing, s91.autocomplete_missing, s92.autocomplete_missing, s93.autocomplete_missing, s94.autocomplete_missing, s95.autocomplete_missing)
- `nav.real-links` on s3, s33, s54, s71, s97 (s3.is_anchor, s33.is_anchor, s54.is_anchor, s71.is_anchor, s97.is_anchor)
- `form.focus-first-error` on s96 (s96.validates_on)
- `form.autosave-vs-explicit` on s96 (s96.pending_state)
- `form.paste-friendly` on s49 (s49.autocomplete_missing)
- `form.address-lookup` on s91 (s91.autocomplete_missing, s94.autocomplete_missing)
- `form.textarea-submit` on s51 (s0.shortcut_help)
- `search.scope` on s68 (p.purpose)
- `nav.back-restores` on s0 (s78.state_in_url)
- `undo.tiered-guard` on s30 (s30.confirm)
- `viz.length-position` on s20 (p.purpose)
- `viz.table-access` on s20 (p.purpose)
- `overlay.back-closes` on s40 (p.platforms)

## Considered and rejected

**register**
- `type.hierarchy-roles` on s5: Halfmoon's back office is a dense table-and-form tool; the screenshots already show one h1 per page at 1.5rem with h2 at 1.05rem and labels at .78–.85rem, so a bigger scale would cost table rows for no clearer reading order.
- `motion.softer-exits` on s22: Halfmoon is a utilitarian back office whose only motion is the writer spinner; giving toasts an exit animation adds motion budget it does not spend elsewhere, and the toasts themselves are reconsidered under notif.panel.
- `motion.height-auto` on s79: The orders Filters and overview Show figures disclosures in Halfmoon open instantly to short content; animating them adds motion to a utilitarian tool for no orientation gain.
- `motion.top-layer-enter-exit` on s40: Halfmoon's edit, delete and refund dialogs open from row buttons many times a shift; a utilitarian register keeps them instant.
- `surface.press-elevation` on s45: Halfmoon's buttons and cards are flat with 1 px borders throughout; one raised Write description or Save settings button would break that system in a utilitarian tool.
- `form.one-thing-per-page` on s96: Halfmoon's settings are a short page for staff who know the shop; splitting ten fields into question pages is the admin-tool avoid case.
- `table.density-toggle` on s39: Halfmoon's tables have 16 to 24 rows at one comfortable density that fits a laptop; a density setting is a choice nobody at a small roastery needs to make.

**evidence-thin**
- `type.line-height-by-size` on s5: Every Halfmoon page heading (Overview, Products, Orders) is a single line at 24 px, so the inherited 1.45 leading never shows between lines; nothing to tighten.
- `type.tracking-by-size` on s5: app.css already sets h1 to -0.01em at 1.5rem and Halfmoon has no uppercase labels (table headers are sentence case), so both forms are already met or have no target.
- `type.three-text-levels` on s8: Halfmoon already separates primary text (--ink) from SKUs, page subtitles and help text (--muted); the tables and cards in the screenshots do not need a third level.
- `type.balance-pretty` on s5: Halfmoon's headings are one- or two-word titles that never wrap, and the subtitles are one line on desktop where staff work; there is no orphan to fix.
- `type.text-box-trim` on s29: The Edit/Delete/Refund buttons and status pills in the Halfmoon products and orders screenshots sit optically centred in the system font; no label rides high or low.
- `type.stable-weight` on s3: Halfmoon's top nav marks the current page with a background and an accent underline at constant weight, so it already meets the indicator form; the products status tabs that do bold on selection (.seg button[aria-pressed=true] at 650) are not in this candidate's surfaces and are noted under house rules.
- `surface.theme-color-chrome` on s0: Halfmoon's top bar is white (--card), which is what mobile browsers already draw, and there is no dark theme to match.
- `feedback.confirm-on-control` on s45: On Halfmoon's description writer the result of Write description is the draft itself filling the textarea, plus a word count in the status line; a check on the button repeats it.
- `feedback.button-to-progress` on s45: Halfmoon's /api/writer is one request that takes about 8.5 s and reports no progress, so a determinate bar inside Write description would be a fake fill; the existing spinner and 'Writing…' status is the honest form.
- `feedback.disabled-says-why` on s47: On Halfmoon's writer the status line directly above the disabled Copy and Use on product page buttons already says 'Choose a coffee and press Write description', which is the reason they are blocked.
- `list.partial-update` on s78: Halfmoon's orders search and filters run client-side in orders.js over the already-loaded list, so results swap in well under 100 ms and a pending style would only flicker.
- `layout.actions-on-tab` on s0: Halfmoon's only page-level action, Write a description on Products, already sits on one line with the page title above the table; overlapping it onto the table's edge is a look change with no task gain.
- `start.contextual-tips` on s0: Every Halfmoon page already opens with a one-line subtitle explaining it (VAT-inclusive prices, manager PIN for refunds, ten-second drafts); staff use it daily, where tips become interruptions.
- `search.recents` on s68: A Halfmoon order is looked up for one customer query and rarely again, and the roastery machine is shared by staff, so recent customer names in a dropdown would be noise and a privacy leak.
- `nav.recents-pins` on s0: Halfmoon sells 16 coffees across five pages that all fit in the top nav; recents or pins add a layer over a list already one click away.
- `nav.remember-last-choice` on s0: On Halfmoon's products page 'All' is the right default for the daily stock check, and the shared roastery machine would carry one person's tab to the next; the URL state above covers deliberate views.
- `table.paging-model` on s78: Halfmoon shows 24 orders and 16 coffees, which fit one page; paging is worth revisiting only when the order list grows past a few hundred.
- `notif.panel` on s0: Halfmoon's only background events are new orders, and the Orders page is already their record in time order; a bell panel would duplicate it. What is missing is the new order reaching the open orders list, proposed below.

**no-surface**
- `layout.optical-alignment` on s13: The only icon in Halfmoon is the crescent brand mark beside the wordmark; there are no icon buttons or icon-and-label controls to nudge.
- `layout.safe-areas` on s0: Halfmoon's pages use the default viewport (no viewport-fit=cover) and have no fixed bottom bar, so the browser already keeps content clear of notches.
- `list.no-dead-zones` on s18: The roasting list on Halfmoon's overview is read-only; its rows are not clickable, so gaps between them have no hit area to lose.
- `feedback.selection-glide` on s3: Halfmoon's top nav items are links to separate HTML pages, so the current-page indicator is redrawn on each load and there is no live element to glide.
- `start.sample-data` on s0: Halfmoon's back office runs on the roaster's real catalogue and orders; there is no new-workspace start where samples would help, and a sample order next to real refunds would mislead.
- `search.settings` on s0: Halfmoon's settings page has ten fields in two groups on one screen; there is nothing to search.

**conflict**
- `surface.layered-shadows` on s17: The Roasting this week panel is the only Halfmoon card with a shadow and it does not float over anything; the fix is to drop that one grey shadow so it matches the flat bordered cards beside it, not to add more layers.
- `overlay.dialog-light-dismiss` on s40: Halfmoon's edit dialog holds typed price, stock and description, and the delete and refund dialogs are destructive confirmations; a stray backdrop click must not discard edits or count as a choice.
- `overlay.toast-stack` on s22: Halfmoon's toasts carry errors (8 toast(…, 'error') calls) and are the only record of new orders from the event poll, the pattern's avoid case; the fix is inline errors and a kept list (notif.panel), not a prettier pile.
- `gesture.slide-to-confirm` on s30: Halfmoon is used with a mouse and keyboard at the roastery; a drag-only confirm fails WCAG 2.5.7, and the delete dialog already confirms by name.
- `undo.instead-of-confirm` on s30: Deleting a Halfmoon coffee removes it from the live storefront at once; the fix is archive in place of delete (undo.soft-delete), not a timed undo on a public change.
- `status.offline-queue` on s0: Halfmoon's writes are stock counts and refunds, where queued stale changes are the pattern's dangerous case; failing loudly online is right.
- `load.optimistic` on s108: Halfmoon's settings save is validated server-side (contact email, address line 1) and often the reason for an error; showing it saved before the server agrees would be a false 'done'.
- `load.stale-while-revalidate` on s43: Halfmoon's products page shows stock levels, the pattern's avoid case: a cached count shown as current could sell bags that are gone.

**cost-exceeds-gain**
- `overlay.invoker-commands` on s40: Halfmoon's edit, delete and refund dialogs must be filled from the clicked row before they open (products.js copies the product into the form, orders.js writes the refund amount), which is this pattern's avoid case; only the close buttons would move, for no visible change.
- `motion.tokens` on s0: Halfmoon has two motions in total (the writer spinner and its reduced-motion slowdown); a token file for them is ceremony.
- `feedback.anti-flicker-guard` on s43: Halfmoon's loading states are a single muted 'Loading products…' or 'Loading orders…' table row, not a spinner, so there is nothing that blinks; a delay-and-hold timer adds code for no visible gain.
- `search.autocomplete` on s68: Halfmoon's order search filters a few dozen orders in place as you type, by order number or customer; suggestions add nothing over the live-filtered table.
- `search.typo-tolerance` on s68: Halfmoon's order search is mostly exact order numbers, where a one-edit match is a different order, over a list short enough to scan; fuzzy matching risks refunding the wrong order.
- `table.saved-views` on s78: Halfmoon's orders table has two filters and a search; with status and date in the URL (nav.url-as-state) a bookmark is the saved view, the pattern's own cheaper step.
- `table.columns-persisted` on s39: Halfmoon's products and orders tables have six or seven fixed columns that all matter to the task; a columns menu is ceremony.
- `load.wait-ladder` on s23: Halfmoon's waits are already matched: products in 400 ms with a quiet text row, orders 1.2 s (skeleton rows adopted above), the 8.5 s writer with a spinner and a stated ten-second estimate.
- `overlay.side-panel-over-modal` on s39: With stock edited in the Halfmoon products table itself (table.inline-edit), the edit dialog is left for occasional name, notes and description changes, a focused task where a modal is fine and a second layout mode is not worth it.

**frequency**
- `feedback.press-scale` on s29: The Edit, Delete and Refund buttons repeat 16 to 24 times per Halfmoon table and are pressed all day; a squish on each is motion on a constant surface in a utilitarian tool, and the existing hover fill already acknowledges the press.
- `nav.cross-document-transitions` on s0: Staff move between Halfmoon's five pages many times a shift; a crossfade on every navigation is motion on a constant path.
- `form.validation-timing` on s96: Halfmoon's settings form is filled once and touched rarely; its two server checks (contact email, address line 1) already show beside the field on Save, which is enough for a form edited a few times a year.
- `form.draft-recovery-guard` on s96: Halfmoon's settings are ten short fields edited rarely and refilled from /api/settings on load; a leave guard there would mostly fire as a false alarm.

**better-removed**
- `gesture.hold-to-confirm` on s30: Halfmoon products already have an Archived status that takes a coffee off the shop while keeping its record, yet every row carries a red Delete beside Edit; the row-level Delete should go (archive from the edit dialog's status, delete only from there for archived drafts), not gain a hold gesture.

**native-does-it**
- `form.typeable-dates` on s70: The orders 'Placed on or after' filter is a native date input bounded to December 2026, which already accepts typed dates beside its picker.

**withdrawn**
- `surface.alpha-borders` on s17: Names the cream roasting panel, but the change is a colour tweak to one card.
- `nav.prerender-on-intent` on s0: Names five HTML pages, but their documents are tiny static files whose wait is the API call, which prefetch does not cover.
- `feedback.confirm-on-control` on s85: Names the settings toast, but settings are saved a few times a year.
- `table.frozen-header-id` on s78: Names the 24-row orders table, but its columns (order number, name, items, £ total, status pill, ISO date) are self-describing.

**screened out** (the surface qualifier each needs holds nowhere here): `load.interaction-budget`, `adaptive.foldables`, `gesture.keyboard-avoidance`, `surface.dark-rim-light`, `surface.hue-consistent-neutrals`, `surface.banding-avoidance`, `type.proximity-grouping`, `layout.container-queries`, `layout.logical-properties`, `feedback.icon-swap-crossfade`, `feedback.sound-restraint`, `motion.interruptible`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `start.permission-priming`, `form.save-status`, `form.forgiving-formats`, `table.differences-only`, `load.long-job-survives`, `nav.peek-split-view`, `overlay.selection-toolbar`, `notif.granular`, `trust.all-in-price`, `motion.masked-reveal`

## Ruled out by profile

- `kbd.command-palette`: needs input:keyboard
- `list.keyboard-navigation`: needs input:keyboard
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
- `type.line-height-by-size`: Every Halfmoon page heading (Overview, Products, Orders) is a single line at 24 px, so the inherited 1.45 leading never shows between lines; nothing to tighten.
- `type.tracking-by-size`: app.css already sets h1 to -0.01em at 1.5rem and Halfmoon has no uppercase labels (table headers are sentence case), so both forms are already met or have no target.
- `type.three-text-levels`: Halfmoon already separates primary text (--ink) from SKUs, page subtitles and help text (--muted); the tables and cards in the screenshots do not need a third level.
- `type.balance-pretty`: Halfmoon's headings are one- or two-word titles that never wrap, and the subtitles are one line on desktop where staff work; there is no orphan to fix.
- `type.text-box-trim`: The Edit/Delete/Refund buttons and status pills in the Halfmoon products and orders screenshots sit optically centred in the system font; no label rides high or low.
- `type.stable-weight`: Halfmoon's top nav marks the current page with a background and an accent underline at constant weight, so it already meets the indicator form; the products status tabs that do bold on selection (.seg button[aria-pressed=true] at 650) are not in this candidate's surfaces and are noted under house rules.
- `surface.theme-color-chrome`: Halfmoon's top bar is white (--card), which is what mobile browsers already draw, and there is no dark theme to match.
- `feedback.confirm-on-control`: On Halfmoon's description writer the result of Write description is the draft itself filling the textarea, plus a word count in the status line; a check on the button repeats it.
- `feedback.button-to-progress`: Halfmoon's /api/writer is one request that takes about 8.5 s and reports no progress, so a determinate bar inside Write description would be a fake fill; the existing spinner and 'Writing…' status is the honest form.
- `feedback.disabled-says-why`: On Halfmoon's writer the status line directly above the disabled Copy and Use on product page buttons already says 'Choose a coffee and press Write description', which is the reason they are blocked.
- `list.partial-update`: Halfmoon's orders search and filters run client-side in orders.js over the already-loaded list, so results swap in well under 100 ms and a pending style would only flicker.
- `layout.actions-on-tab`: Halfmoon's only page-level action, Write a description on Products, already sits on one line with the page title above the table; overlapping it onto the table's edge is a look change with no task gain.
- `start.contextual-tips`: Every Halfmoon page already opens with a one-line subtitle explaining it (VAT-inclusive prices, manager PIN for refunds, ten-second drafts); staff use it daily, where tips become interruptions.
- `search.recents`: A Halfmoon order is looked up for one customer query and rarely again, and the roastery machine is shared by staff, so recent customer names in a dropdown would be noise and a privacy leak.
- `nav.recents-pins`: Halfmoon sells 16 coffees across five pages that all fit in the top nav; recents or pins add a layer over a list already one click away.
- `nav.remember-last-choice`: On Halfmoon's products page 'All' is the right default for the daily stock check, and the shared roastery machine would carry one person's tab to the next; the URL state above covers deliberate views.
- `table.paging-model`: Halfmoon shows 24 orders and 16 coffees, which fit one page; paging is worth revisiting only when the order list grows past a few hundred.
- `notif.panel`: Halfmoon's only background events are new orders, and the Orders page is already their record in time order; a bell panel would duplicate it. What is missing is the new order reaching the open orders list, proposed below.

## Coverage

- Screens: u1 http://127.0.0.1:5504/index.html (driven), u2 http://127.0.0.1:5504/products.html (driven), u3 http://127.0.0.1:5504/writer.html (driven), u4 http://127.0.0.1:5504/orders.html (driven), u5 http://127.0.0.1:5504/settings.html (driven)
- Packets answered: 9; skipped: signature: no candidates
- Changed by the reviewer: s39 frequency occasional → frequent (The products table is where Halfmoon staff check and correct stock several times a day.); s78 frequency occasional → frequent (The orders table is the lookup surface for every customer query about a web or subscription order.); s68 frequency occasional → frequent (Order search by number or customer is the first step of every order query.); s45 trigger pointer → both (writer.js binds Ctrl/Cmd+Enter on the writer form and the page advertises it.); s85 trigger pointer → both (settings.js binds Ctrl/Cmd+S to save.); profile register balanced → utilitarian (set in the profile step)
- Assumptions: No README or .burnish.md; purpose and audience inferred from page copy (packing slips, manager PIN, roasting plan). Register set to utilitarian: an internal tool with dense tables, no marketing surface. Staff work on desktops; mobile is a secondary check-in.
- Scouting: skipped (--offline). Refute pass: not run.
- Requests held and aborted while probing: 1

## Offer

- Build first: i18n.locale-format (s9). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
