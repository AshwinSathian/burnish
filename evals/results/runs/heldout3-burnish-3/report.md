# burnish report: Overview · Halfmoon back office

Reviewed 2026-12-20 · 5 screen(s) · 108 surfaces · burnish 1

## Where it stands

Halfmoon's back office is a clean, restrained tool that already has the hard parts right (native dialogs and details, a chart with caption and data table, server-led validation that focuses the failing field). The upgrades that fit are about trust in its numbers and safety of its edits, not looks: compute the Overview deltas that are currently hard-coded, make Archive the row action instead of a permanent Delete, edit Stock in place, and move errors out of vanishing toasts to where they happened. Filters go in the URL, new orders announce themselves inside the Orders table, and the phone layout keeps Total, Status and Refund on screen. No motion or flourish is proposed; three early ideas (text-wrap, auto-growing draft box, client-side settings validation) were withdrawn as not earning their place.

Already there: 5 foundation, 3 feel, 11 flow, 0 signature.

First three moves: **layout.input-capability-queries** (s0); **surface.hue-consistent-neutrals** (s0); **feedback.copied-in-place** (s46).

## House rules

- **motion.** Halfmoon is a utilitarian staff tool: no motion on controls, dialogs, disclosures, toasts or page changes. The writer spinner is the only animation and stays. *(from r42, r49, r50, r51, r58, r59)*
- **feedback and messages.** Errors sit beside what failed with a Retry where the cause is transient; product-wide state (storefront sync delay) is a banner; success is confirmed on the control or by the visible result; toasts are only for brief confirmations and new-order events. *(from p20, p16, p17, p5, p6, r53)*
- **forms.** Accept what staff type (£ signs, lowercase postcodes) and normalise on blur; a dialog holding typed edits asks before Escape discards them; the server stays the validator for rare forms like Settings. *(from p9, p7, p8)*
- **lists and data.** Frequent single-value edits (Stock) happen in the cell; reversible Archive is the row action and permanent Delete is a confirmed step on archived coffees only; every figure and delta on Overview is computed from data, never typed into HTML; narrow screens keep the columns needed to act. *(from p13, p15, p19, p14, r34)*
- **navigation and state.** Filter and tab choices live in the URL (never customer search text); nothing is remembered per device because the back office may be a shared shop computer; links carry context such as ?product=. *(from p18, p10, p11, r41)*
- **loading.** Keep the current quiet in-place 'Loading…' rows and placeholders; no skeletons, no stale-first stock data, no optimistic writes for stock, prices or refunds. *(from r44, r57, p17)*
- **keyboard.** Shortcuts stay few and listed on Settings (Ctrl/Cmd+Enter, Ctrl/Cmd+S, Esc); new in-place edits follow Enter saves, Escape cancels; no command palette for five pages. *(from p13, p7)*
- **emphasis.** Zero flourish budget: flat bordered cards on --line, one accent (--accent) for primary actions and the current tab; the cream roast panel is the only tinted surface and its neutrals follow its hue. *(from p3, r27, r60)*

## Roadmap

### 1. Hover styles keyed to input, not width · adopt
- What: `layout.input-capability-queries`, form `gated-hover` [none]
- Where: product
- Because: Halfmoon is used on touch as well as pointer, and its four hover rules (.btn, .nav a, .seg button, .btn.primary) are ungated, so on a tablet in the roastery a tapped Edit or status tab keeps its hover fill after the tap.
- Evidence: s0.hover_rules, s0.hover_gated, p.input
- Cost: effort S; a11y: none; :focus-visible stays outside the query; risk: touch laptops that report hover keep hover styling, as today
- Grade: V · tier foundation
- Verify: In Chrome devtools touch emulation, tap a Products row's Edit and the Drafts tab; no hover background remains after the tap. With a mouse, hover still shows.

### 2. Neutrals that follow the surface hue · adopt
- What: `surface.hue-consistent-neutrals`, form `color-mix-neutrals` [none]
- Where: product
- Because: Halfmoon's cream Roasting this week panel (#fbf1de) uses neutral #d6d6d6 border and dividers, a black rgba shadow and #666 notes outside the token set; mixing them from the cream and the --accent roast brown makes the panel read as part of the palette.
- Evidence: s0.dark_theme, p.register
- Cost: effort S; a11y: 1.4.3: re-measure the .note and .foot text against #fbf1de, keep 4.5:1; risk: a brown cast if the mix is too strong
- Grade: C · tier foundation · support: relative colour syntax newly available 2024-09-16 (Chrome 125, Firefox 128, Safari 18), checked 2026-12-20 on webstatus.dev; fallback: the c
- Verify: The .roast border, li dividers and note text use color-mix values from the tokens (no #d6d6d6, #666 or rgba(0,0,0) left in .roast rules) and the note text measures at least 4.5:1 on #fbf1de.

### 3. Copied in place · adopt
- What: `feedback.copied-in-place`, form `label-text` [none]
- Where: [public/writer.html:46](public/writer.html#L46) (u3 #copy-btn)
- Because: On Halfmoon's Description writer the Copy button confirms with a 'Copied' toast in the corner, the case the pattern names; 'Copy' becoming 'Copied' at a locked width, after the clipboard promise resolves, keeps the confirmation on the button.
- Evidence: s46.copied_feedback, p.frequency
- Cost: effort S; a11y: 4.1.3: status text 'Copied' in the existing #status region; risk: none
- Grade: S · tier feel
- Verify: After a draft, press Copy; the button reads 'Copied' for about 2 s without changing width and no toast appears; if clipboard write rejects, the label does not change and the draft text is selected as today.

### 4. Confirm success on the control · adopt
- What: `feedback.confirm-on-control`, form `check-label` [none]
- Where: [public/settings.html:48](public/settings.html#L48) (u5 #settings-save)
- Because: Saving Halfmoon's shop settings (also via Ctrl+S) is confirmed only by a 'Settings saved' toast in the far bottom-right corner; the Save settings button briefly reading 'Saved' puts the confirmation where the manager is looking.
- Evidence: p.frequency, s85.transition
- Cost: effort S; a11y: 4.1.3: keep a polite status message 'Settings saved'; lock the button's inline size; risk: none; reverts after about 2 s
- Grade: S · tier feel
- Verify: Press Save settings and Ctrl+S; the button reads 'Saved' with a check for about 2 s at the same width, then 'Save settings'; a screen reader hears 'Settings saved' once.

### 5. Backdrop click closes read-only modals · adopt
- What: `overlay.dialog-light-dismiss`, form `guarded` [none]
- Where: [public/products.html:44](public/products.html#L44) (u2 #edit-dialog)
- Because: Halfmoon's Edit product dialog holds typed price, stock, tasting notes and description, and Escape closes it silently; a cancel handler that asks before discarding changed fields protects a manager's edit.
- Evidence: p.traits, p.input
- Cost: effort S; a11y: 2.1.2: Escape still leaves; the confirm is keyboard-reachable; risk: an extra prompt if the check misreads an unchanged form; compare against the loaded values
- Grade: V · tier feel · support: dialog-closedby Baseline newly available 2026-12-14 (Chrome 2025-03-04, Firefox 2025-07-22, Safari 2026-12-14), checked 2026-12-20 on websta
- Verify: Open Edit on a coffee, change the price, press Escape: a discard prompt appears. Open Edit and press Escape without changes: it closes at once.

### 6. Numbers shown with what they compare to · adapt
- What: `viz.comparison-context`, form `delta-vs-period` [none], adapted: Compute each KPI's delta from /api/summary (this 7 days against the previous 7, which the chart already uses) instead of the fixed strings in index.html, colour it by direction with --ok/--bad plus a sign, and add one 'as of' line under the page subtitle from the last storefront sync.
- Where: [public/dashboard.js:33](public/dashboard.js#L33) (u1 #kpi-revenue > div:nth-of-type(2))
- Because: Halfmoon's overview deltas ('+11% on last week', '+24% on last week', '+16 this week') are hard-coded in index.html, so they never change while the figures above them do; the chart caption already computes 228 against 198, and the dashboard warns sync can be 30 minutes behind with no time shown.
- Evidence: s9.live, s10.live, p.purpose
- Cost: effort S; a11y: 1.4.1: direction carried by the sign and words, not colour alone; risk: the API must return the previous period's revenue and subscribers
- Grade: V · tier flow
- Verify: Change the seeded orders so revenue drops: the Revenue tile shows a negative delta in --bad with a minus sign; the Orders delta matches the chart caption's '228, up from 198' (+15%); an 'Updated HH:MM' line shows the sync time.

### 7. Trash with a restore window · adapt
- What: `undo.soft-delete`, form `archive` [none], adapted: The per-row action becomes Archive (sets status to archived through the existing PATCH, reversible from the Archived tab); permanent Delete moves into the Edit dialog, offered only for coffees already archived, behind the existing confirm dialog.
- Where: u2 tr:nth-of-type(1) > td:nth-of-type(7) > button:nth-of-type(2)
- Because: Halfmoon puts a red Delete next to Edit on all 16 product rows although the catalogue already has an Archived status; a coffee that returns next harvest should be archived, not deleted for good, and a mis-click on the busiest table should never be the path to permanent loss.
- Evidence: s30.restore_path, s30.confirm, p.traits
- Cost: effort S; a11y: none new; Archive is a named button per row; risk: staff used to Delete must learn it moved
- Grade: C · tier flow
- Verify: Products rows show Edit and Archive; Archive moves the coffee to the Archived tab with no dialog and it can be set back to On sale. Delete appears only in the Edit dialog of an archived coffee and still asks for confirmation.

### 8. Edit a cell in place · adopt
- What: `table.inline-edit`, form `cell-edit` [none]
- Where: [public/products.html:37](public/products.html#L37) (u2 #product-table)
- Because: Stock on Halfmoon's Products table is the count of roasted bags ready to ship and changes after every roast; today updating one number means opening the full Edit product dialog. Editing the Stock cell in place (Enter saves, Escape cancels) fits the daily edit core verb, while the dialog stays for name, price, notes and description.
- Evidence: p.core_verbs, p.frequency, s39.rows
- Cost: effort M; a11y: 2.1.1 and 4.1.2: the cell is a button named 'Stock for Ethiopia Guji, 42' that becomes a labelled number input; Escape returns focus to it; risk: a server 422 must show beside the cell and restore the old value
- Grade: V · tier flow
- Verify: Click or press Enter on a Stock cell, type 40, press Enter: PATCH /api/products/:id sends stock 40 and the cell shows 40 with focus back on it. Escape restores the old value; a negative number shows the server's message beside the cell.

### 9. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: u3 body, u1 body
- Because: When Halfmoon's Description writer fails, writer.js blanks the status line and shows the error only in an 8-second toast; putting the message and a Retry button in the Draft card's existing #status line, with the chosen coffee, tone and notes kept, lets a manager rerun the ~9 s generation without re-reading a vanished toast.
- Evidence: s65.error_generic, s65.error_retry, s0.toast_errors
- Cost: effort S; a11y: 4.1.3: #status is already role=status; the Retry button is focusable; risk: none
- Grade: V · tier flow
- Verify: Make POST /api/writer fail (stop the server or return 500): the Draft card's status line shows what failed and a Retry button, no toast is the only record, and the form inputs are unchanged; Retry repeats the request.
- Also on s24 (p17): If /api/summary fails, Halfmoon's overview keeps showing '–' and 'Loading…' indefinitely and the only explanation is a toast that leaves after 8 s; the KPI area should say the figures could not load and offer Retry. Verify: Block /api/summary in devtools and load Overview: the figures area shows 'Couldn't load this week's figures' with Retry instead of '–' and 'Loading…'; unblock and press Retry: figures appear.

### 10. Accept any reasonable format · adopt
- What: `form.forgiving-formats`, form `normalise-on-blur` [none]
- Where: [public/settings.html:44](public/settings.html#L44) (u5 #a-postcode)
- Because: Halfmoon prints the return postcode on packing slips exactly as typed, and the Edit product Price field is rejected by the server when a manager types '£13.50'; normalising on blur (uppercase postcode with its space, strip '£' and spaces from price) accepts what staff naturally type.
- Evidence: s94.autocomplete_missing, p.audience
- Cost: effort S; a11y: 3.3.3: the normalised value is shown in the field, not changed silently on submit; risk: a postcode rule must stay UK-only, matching the shop's country
- Grade: V · tier flow
- Verify: Type 'bs34lt' in Postcode and tab out: it shows 'BS3 4LT'. In Edit product type '£13.50' as price and save: it saves 13.50 with no 422 error.

### 11. The URL holds the view state · adopt
- What: `nav.url-as-state`, form `push-per-change` [none]
- Where: [public/orders.html:40](public/orders.html#L40) (u4 #order-table)
- Because: Halfmoon's Orders status and date filters, and the Products status tab, live only in script variables, so a reload, a refund-and-back or a link sent to the other shift manager loses them; putting status and date (not the customer search text) in the query keeps the view.
- Evidence: s78.state_in_url, p.traits
- Cost: effort S; a11y: none; risk: customer names stay out of the URL by design
- Grade: V · tier flow
- Verify: On Orders set Status to Shipped and a date: the URL gains ?status=Shipped&from=…; reload restores both and the Filters disclosure opens. On Products pick Drafts: ?status=draft; Back returns to All.

### 12. Zero-result recovery · adopt
- What: `search.zero-results`, form `relax-filters` [none]
- Where: [public/orders.html:29](public/orders.html#L29) (u4 #order-search)
- Because: Halfmoon's Orders shows only 'No orders match.' when nothing fits, while the Status and date filters that may be excluding everything sit inside a collapsed Filters disclosure; naming each active filter with a one-click remove lets a manager find the order a customer is asking about.
- Evidence: p.purpose, s78.state_in_url
- Cost: effort S; a11y: 4.1.3: the 'No orders match' row is announced; the remove controls are buttons with names; risk: none
- Grade: R · tier flow
- Verify: Set Status to Refunded and search 'Mei': the empty row reads that no orders match with 'Status: Refunded' and a Clear filters button; clicking either restores Mei Lin's orders.

### 13. Defaults chosen for the user · adapt
- What: `form.smart-defaults`, form `context-default` [none], adapted: Use the product as context: each Products row gets a 'Write description' link to writer.html?product=<id>, which writer.js already reads to preselect the coffee; the header button keeps its plain link.
- Where: [public/writer.html:29](public/writer.html#L29) (u3 #writer-form)
- Because: Halfmoon's Description writer already preselects a coffee from ?product= (writer.js:58), but the only link to it, on the Products header, passes none, so a manager who spots a weak description must find the same coffee again in the select.
- Evidence: p.purpose, p.core_verbs
- Cost: effort S; a11y: 2.4.4: link text names the coffee, as the Edit buttons' aria-labels do; risk: one more control in each row's actions cell
- Grade: V · tier flow
- Verify: From a Products row's Write description link, the writer opens with that coffee selected; Ctrl+Enter writes a draft for it without touching the select.

### 14. Tables keep their labels on narrow screens · adapt
- What: `table.mobile-labels`, form `choose-columns` [none], adapted: Under a container query at narrow widths, Orders shows Order, Customer, Total, Status and the Refund button; Items and Placed move under the customer name as one muted line, as the SKU line already sits under each coffee name on Products.
- Where: [public/orders.html:40](public/orders.html#L40) (u4 #order-table)
- Because: On a phone, Halfmoon's Orders table cuts off after Items with no scroll cue, so Total, Status and the Refund button are off-screen; seven columns are too many to stack, so the key columns stay and the rest fold under the customer.
- Evidence: s78.frozen_header, s78.rows, p.platforms, p.input
- Cost: effort M; a11y: 1.4.10: no horizontal scroll at 320 px; 1.3.1: folded values stay in the row's cells; risk: two layouts of one table to keep in step
- Grade: C · tier flow
- Verify: At 390 px and 320 px width, each order row shows its number, customer, total, status and a Refund button without horizontal scrolling; Items and Placed read under the customer name.

### 15. A routing rule for feedback channels · adapt
- What: `overlay.message-routing`, form `inline-errors-only` [none], adapted: Move errors out of toasts to the region that failed (writer #status, overview figures, edit dialog fields via err.field, which api() already returns), show the storefront-sync delay as a persistent banner on Overview instead of a 5 s toast, and keep toasts only for brief confirmations and new-order events.
- Where: [public/index.html:55](public/index.html#L55) (u1 #toasts)
- Because: Halfmoon sends 8 kinds of error and a stock-staleness warning through toasts that vanish after 5 to 8 s in the bottom corner, while its refund dialog already shows how errors should sit beside their cause; one routing rule makes the rest match it.
- Evidence: s0.toast_errors, s0.toast_count, s24.error_retry, p.traits
- Cost: effort M; a11y: 4.1.3: inline messages in status or alert regions; banner announced once; risk: touches every page script; do it page by page
- Grade: V · tier flow
- Verify: grep for toast(…, "error") returns no calls whose failure has an on-page region; on Overview the sync warning stays visible as a banner until sync recovers; Edit product with price 0 shows the server message under the Price field.

## Off catalogue

### 1. When app.js's event poll reports a new order while the Orders page is open, the  · adapt
- What: When app.js's event poll reports a new order while the Orders page is open, the order table shows a 'N new orders · Show' row at its top instead of only a corner toast; Show reloads /api/orders and keeps the search and filters., adapted: Reuse the existing poll in app.js; Orders listens for order events and renders one bar row at the top of #order-table.
- Where: [public/orders.html:40](public/orders.html#L40) (u4 #order-table)
- Because: Halfmoon's storefront pushes a 'New order' event about every 40 s, but orders.js loads the list once, so a manager on Orders sees the toast yet cannot find the new order in the table without reloading the page and losing the search.
- Evidence: s0.toast_count, s78.state_in_url, p.traits
- Cost: effort S; a11y: 4.1.3: the bar text is in a polite live region; the Show control is a button; risk: event payload must carry kind 'order', which server.mjs already sends
- Grade: J · tier flow
- Verify: Open Orders, type a search, wait for a 'New order' event: a '1 new order · Show' row appears at the top; Show adds the order, keeps the search text, and the bar goes away.

- Avoid when: Inserting rows under the pointer while a manager is about to click Refund on a row; auto-refreshing the table without asking.

## Already there

- `motion.reduced-motion-complete` on s0 (s0.reduced_motion)
- `type.tabular-nums` on s19, s39, s78 (s19.tabular, s39.tabular, s78.tabular)
- `type.stable-weight` on s3 (s3.count_in_container, p.register)
- `overlay.find-in-page-collapsed` on s21 (s21.height_animated, p.purpose)
- `overlay.find-in-page-collapsed` on s79 (s79.height_animated, p.purpose)
- `feedback.instant-pending` on s108 (s108.pending_state, s108.optimistic)
- `motion.stage-focus-dim` on s40 (s40.transition)
- `overlay.search-expand` on s68 (p.core_verbs)
- `form.submit-stays-enabled` on s53, s96 (s53.disabled_until_valid, s96.disabled_until_valid)
- `form.autocomplete-tokens` on s49, s50, s51, s52, s69, s70, s87, s88, s89, s90, s91, s92, s93, s94, s95 (s49.autocomplete_missing, s50.autocomplete_missing, s51.autocomplete_missing, s52.autocomplete_missing, s69.autocomplete_missing, s70.autocomplete_missing, s87.autocomplete_missing, s88.autocomplete_missing, s89.autocomplete_missing, s90.autocomplete_missing, s91.autocomplete_missing, s92.autocomplete_missing, s93.autocomplete_missing, s94.autocomplete_missing, s95.autocomplete_missing)
- `nav.real-links` on s3, s33, s54, s71, s97 (s3.is_anchor, s33.is_anchor, s54.is_anchor, s71.is_anchor, s97.is_anchor)
- `form.focus-first-error` on s96 (s96.disabled_until_valid)
- `form.autosave-vs-explicit` on s96 (s96.pending_state)
- `form.address-lookup` on s91 (s91.autocomplete_missing, s94.autocomplete_missing)
- `form.textarea-submit` on s51 (s51.shortcut, s0.shortcut_help)
- `search.scope` on s68 (p.core_verbs)
- `undo.tiered-guard` on s30 (s30.confirm)
- `viz.length-position` on s20 (p.purpose)
- `viz.table-access` on s20 (p.purpose)

## Considered and rejected

**register**
- `type.hierarchy-roles` on s5: Halfmoon's back office is a dense table-and-form tool that already separates roles by weight at a few sizes (h1 1.5rem, h2 1.05rem, labels .8rem muted); the screenshots show a clear first stop on every page.
- `feedback.press-scale` on s25: Halfmoon is a utilitarian back office with a zero flourish budget; the status tabs already respond with their underline instantly.
- `motion.softer-exits` on s22: Halfmoon's toasts appear and leave instantly in a utilitarian back office with no motion budget; the fix for its toasts is fewer of them, not softer exits.
- `motion.height-auto` on s79: The Orders Filters and Show figures disclosures are native details that open instantly, which suits Halfmoon's utilitarian register.
- `motion.top-layer-enter-exit` on s40: Halfmoon's Edit, Delete and Refund dialogs open instantly; in a utilitarian staff tool a fade adds nothing to the task.
- `gesture.hold-to-confirm` on s30: Deleting a coffee already goes through a dialog that names it and says it can't be undone; a hold gesture on a constant per-row button adds a second ritual to Halfmoon's utilitarian tool.
- `gesture.slide-to-confirm` on s30: Halfmoon is used at a desk with pointer and keyboard; a slide track for Delete is a touch-sheet idiom with no place in its product table.
- `nav.cross-document-transitions` on s0: Staff move between Halfmoon's five pages constantly; a crossfade on every navigation spends motion the utilitarian register does not have.
- `surface.press-elevation` on s45: Halfmoon's buttons are flat with a fill change on hover, in a utilitarian staff tool; one raised Write description button would break that flat system.
- `layout.actions-on-tab` on s0: Halfmoon's page actions (Write a description on Products, Save settings) sit in a plain header row or beside their form; a folder-tab overlap is a look the utilitarian back office does not need.

**evidence-thin**
- `type.line-height-by-size` on s5: Every Halfmoon heading (Overview, Products, Orders, Draft) is one line at 24 px or less, so the inherited 1.45 leading never shows as split lines in any screenshot.
- `type.tracking-by-size` on s5: Halfmoon's h1 is 24 px and already set at -0.01em, and the app has no uppercase labels; nothing reaches the 32 px display size this pattern targets.
- `type.three-text-levels` on s8: Halfmoon already has --ink and --muted, and the SKU, page subtitles and help text use --muted; a third level on these small .78-.85rem texts would fall under 4.5:1 for no reading gain in the screenshots.
- `type.text-box-trim` on s29: Halfmoon uses system-ui, whose metrics sit centred; the Edit, Delete, Refund buttons and status pills in the screenshots show no low-sitting labels.
- `surface.alpha-borders` on s14: Halfmoon's cards all sit on one --bg with opaque --line borders that read cleanly; the one tinted panel is handled by tinting its neutrals, not by alpha borders everywhere.
- `surface.theme-color-chrome` on s0: Halfmoon's top bar is white (--card), which is what browser chrome shows by default, and there is no dark theme.
- `i18n.locale-format` on s9: Halfmoon is used by its own Bristol staff in one locale and one currency; money() already gives a fixed two-decimal £ amount and the ISO dates in Orders are unambiguous.
- `feedback.anti-flicker-guard` on s43: Halfmoon's page loads measured at about 1.5 s on every page, so the fast-load blink this guard prevents does not occur; the 'Loading products…' row shows once and is replaced.
- `feedback.confirm-on-control` on s45: The result of Write description is the draft text itself appearing in the Draft box with a word count; a 'Done' label on the button would repeat it.
- `feedback.button-to-progress` on s45: Halfmoon's /api/writer returns once with no progress, so a determinate bar would be invented; the Draft card already shows a spinner and 'Writing…'.
- `feedback.disabled-says-why` on s47: Copy and Use on product page are disabled only until a draft exists, and the status line directly above them says 'Choose a coffee and press Write description'.
- `list.partial-update` on s78: Halfmoon's order search and filters run in memory on each keystroke and redraw instantly; there is no pending state to show.
- `load.skeleton-layout-true` on s23: Halfmoon's overview already holds its geometry while loading (KPI cards with '–', fixed-viewBox chart, roast panel), and the pattern's own evidence says a skeleton is not a default upgrade over that.
- `form.draft-recovery-guard` on s96: Halfmoon's settings form is nine short prefilled fields edited a few times a year; losing a change costs seconds.
- `form.paste-friendly` on s49: No Halfmoon field blocks paste, and there are no card, phone or split-code fields to normalise.
- `form.one-thing-per-page` on s96: Halfmoon's settings form is short, prefilled and edited by staff who know it; splitting it into question pages would make a two-field change take several screens.
- `start.contextual-tips` on s0: Halfmoon already explains each page in a subtitle and each tricky field in help text (tasting notes, low-stock threshold, refund PIN); staff use it daily.
- `search.recents` on s68: Order searches are one-off order numbers or customer names from a query in hand; repeats are rare.
- `search.typo-tolerance` on s68: Halfmoon's searches are order numbers and customer names typed from an email in hand, over a few dozen orders; substring matching already finds them.
- `notif.panel` on s0: Every polled event in Halfmoon is a 'New order #… ' toast, and the order itself is the record on the Orders page; a separate panel would duplicate it. The gap is that an open Orders table never shows the new order (see the off-catalogue proposal).
- `table.frozen-header-id` on s78: Halfmoon's order rows identify themselves (#1050, a name, a £ total, a status pill, an ISO date), so the header scrolling off after 24 rows costs little; the table-wrap's overflow-x would also have to change for sticky to work.
- `table.columns-persisted` on s39: Halfmoon's product and order tables have six fixed-purpose columns, all needed together.
- `table.density-toggle` on s78: Halfmoon's rows are already compact (about 50 px, 30 px buttons) for a small staff; a density setting has no one asking for it.
- `table.paging-model` on s78: Halfmoon's Orders table holds a few dozen orders for December and filters in memory; paging would hide rows search already reaches.
- `load.wait-ladder` on s43: Halfmoon's loads run 0.3 to 1.2 s server-side and already show a quiet 'Loading products…'/'Loading orders…' row in place; the one long wait, the writer, already has a spinner and an expected time.
- `nav.recents-pins` on s0: Halfmoon has five pages in a top nav and 16 coffees on one table; everything is already one step away.

**no-surface**
- `layout.optical-alignment` on s13: Halfmoon's only icon is the moon in the brand link; there are no icon buttons or icon-and-label controls to align.
- `layout.safe-areas` on s0: Halfmoon's pages do not set viewport-fit=cover and have no fixed bottom bar, so insets are 0 and env() would change nothing.
- `list.no-dead-zones` on s18: The roast list on Halfmoon's overview is read-only; no row is clickable, so there is no hit gap to close.
- `feedback.selection-glide` on s3: Halfmoon's nav links are full page navigations between five HTML files; there is no in-page indicator to slide.
- `start.sample-data` on s0: Halfmoon's back office opens on the roaster's real catalogue and orders; there is no blank workspace to seed.
- `search.settings` on s0: Halfmoon has one short settings page with nine fields; there is nothing to search.
- `list.keyboard-navigation` on s18: Halfmoon's roast list is a static five-day schedule with nothing to open; a composite keyboard widget would add a mode to read-only text.

**conflict**
- `surface.layered-shadows` on s17: The Roasting this week panel is the only shadowed surface in Halfmoon's flat bordered-card system; stacking more shadow layers deepens the mismatch. The tint fix under surface.hue-consistent-neutrals covers what looks off.
- `overlay.dialog-light-dismiss` on s41: The Delete product dialog is a destructive confirmation, where the pattern says leaving must be an explicit choice.
- `undo.instead-of-confirm` on s30: Halfmoon already has an Archived status that takes a coffee off sale reversibly; routing the row action there (undo.soft-delete, archive form) removes the need for a timed Undo on a delete the server makes permanent.
- `status.offline-queue` on s0: Halfmoon's writes are stock counts, prices and card refunds, the stale-data cases the pattern rules out; queued refunds or stock edits replayed later could do harm.
- `load.optimistic` on s108: Halfmoon's settings save is validated by the server (email, return address) and often the place errors appear; showing it done before the PUT resolves would be the false 'done' the pattern warns about.
- `load.stale-while-revalidate` on s43: Halfmoon's Products and Overview show stock levels, and the overview already warns the storefront sync may be 30 minutes behind; showing older cached stock first would mislead.
- `nav.remember-last-choice` on s0: Halfmoon's back office is likely used on a shared shop computer by several staff, where one person's remembered tab leaks to the next; URL state covers the need.

**cost-exceeds-gain**
- `overlay.invoker-commands` on s40: Halfmoon's Edit product, Delete and Refund dialogs must be filled from the clicked row before they open, which the pattern's Avoid names; only the close buttons would go declarative, saving one line in each script.
- `motion.tokens` on s0: Halfmoon has two animations in total (the writer spinner and its reduced-motion variant); a token file for them is ceremony.
- `nav.prerender-on-intent` on s0: Halfmoon's five pages are small static HTML on one origin; the wait is each page's /api fetch. A prerendered page would also run app.js's /api/events poll and advance the stored 'since' cursor, so storefront events could be toasted into a page nobody sees.
- `search.autocomplete` on s68: Halfmoon's order search already filters the table live on each keystroke over a few dozen orders; the table is the suggestion list.
- `kbd.command-palette` on s0: Halfmoon has five pages, all in the top nav, and a handful of actions that each live on one page; a palette would index almost nothing.
- `table.saved-views` on s78: Halfmoon's Orders table has one search and two filters; once the filters are in the URL (nav.url-as-state), a bookmark is the saved view.
- `load.long-job-survives` on s64: Halfmoon's description draft takes about 9 s, under the pattern's 10 s floor, and the page says so up front; a job model would be more machinery than the wait.
- `overlay.side-panel-over-modal` on s39: With Stock editable in place on Halfmoon's Products table, the Edit dialog is left for occasional full-record edits (name, notes, description), where a focused modal is fine and a second layout mode costs more than it returns.

**frequency**
- `feedback.press-scale` on s29: The Edit and Delete buttons repeat on every one of Halfmoon's 16 product rows and are pressed all day; the constant-surface gate allows no motion, and the existing hover fill already acknowledges the press.

**better-removed**
- `overlay.toast-stack` on s22: Halfmoon pushes 18 toast calls, 8 of them errors, plus a storefront event every 15 s; in a dense staff tool the answer is fewer toasts, with errors beside their cause, not a prettier pile.

**native-does-it**
- `form.typeable-dates` on s70: The Orders 'Placed on or after' filter is a native date input, which accepts typed day, month and year in every current browser.
- `overlay.back-closes` on s40: Halfmoon's Edit, Delete and Refund overlays are modal <dialog>s opened with showModal, which Android back already closes in Chromium through the close watcher, with no history entry needed.

**withdrawn**
- `type.balance-pretty` on s8: Yes: 'subtitles wrap on mobile' fits nearly any site; nothing in Halfmoon's screenshots shows a lone-word last line that hurts reading.
- `form.field-sizing` on s52: Partly specific, but the seeded drafts are a few sentences and fit the 9-row box; no draft in evidence overflows.
- `form.validation-timing` on s96: Specific, but the Settings form is rare (a few edits a year) and the server already returns the field and focuses it.

**screened out** (the surface qualifier each needs holds nowhere here): `load.interaction-budget`, `adaptive.foldables`, `gesture.keyboard-avoidance`, `surface.dark-rim-light`, `surface.banding-avoidance`, `type.proximity-grouping`, `layout.container-queries`, `layout.logical-properties`, `feedback.icon-swap-crossfade`, `feedback.sound-restraint`, `motion.interruptible`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `start.permission-priming`, `form.save-status`, `table.differences-only`, `load.degraded-partial`, `nav.peek-split-view`, `overlay.selection-toolbar`, `notif.granular`, `trust.all-in-price`, `motion.masked-reveal`

**deferred**
- `nav.back-restores` after nav.url-as-state: Halfmoon's pages have no unload listeners, so bfcache may already restore them; once filters live in the URL, Back restores the Orders and Products view even when bfcache does not, so check after that row lands.

## Ruled out by profile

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
- `table.frozen-header-id` on s19: presence unknown (frozen_header not measured)
- `type.line-height-by-size`: Every Halfmoon heading (Overview, Products, Orders, Draft) is one line at 24 px or less, so the inherited 1.45 leading never shows as split lines in any screenshot.
- `type.tracking-by-size`: Halfmoon's h1 is 24 px and already set at -0.01em, and the app has no uppercase labels; nothing reaches the 32 px display size this pattern targets.
- `type.three-text-levels`: Halfmoon already has --ink and --muted, and the SKU, page subtitles and help text use --muted; a third level on these small .78-.85rem texts would fall under 4.5:1 for no reading gain in the screenshots.
- `type.text-box-trim`: Halfmoon uses system-ui, whose metrics sit centred; the Edit, Delete, Refund buttons and status pills in the screenshots show no low-sitting labels.
- `surface.alpha-borders`: Halfmoon's cards all sit on one --bg with opaque --line borders that read cleanly; the one tinted panel is handled by tinting its neutrals, not by alpha borders everywhere.
- `surface.theme-color-chrome`: Halfmoon's top bar is white (--card), which is what browser chrome shows by default, and there is no dark theme.
- `i18n.locale-format`: Halfmoon is used by its own Bristol staff in one locale and one currency; money() already gives a fixed two-decimal £ amount and the ISO dates in Orders are unambiguous.
- `feedback.anti-flicker-guard`: Halfmoon's page loads measured at about 1.5 s on every page, so the fast-load blink this guard prevents does not occur; the 'Loading products…' row shows once and is replaced.
- `feedback.confirm-on-control`: The result of Write description is the draft text itself appearing in the Draft box with a word count; a 'Done' label on the button would repeat it.
- `feedback.button-to-progress`: Halfmoon's /api/writer returns once with no progress, so a determinate bar would be invented; the Draft card already shows a spinner and 'Writing…'.
- `feedback.disabled-says-why`: Copy and Use on product page are disabled only until a draft exists, and the status line directly above them says 'Choose a coffee and press Write description'.
- `list.partial-update`: Halfmoon's order search and filters run in memory on each keystroke and redraw instantly; there is no pending state to show.
- `load.skeleton-layout-true`: Halfmoon's overview already holds its geometry while loading (KPI cards with '–', fixed-viewBox chart, roast panel), and the pattern's own evidence says a skeleton is not a default upgrade over that.
- `form.draft-recovery-guard`: Halfmoon's settings form is nine short prefilled fields edited a few times a year; losing a change costs seconds.
- `form.paste-friendly`: No Halfmoon field blocks paste, and there are no card, phone or split-code fields to normalise.
- `form.one-thing-per-page`: Halfmoon's settings form is short, prefilled and edited by staff who know it; splitting it into question pages would make a two-field change take several screens.
- `start.contextual-tips`: Halfmoon already explains each page in a subtitle and each tricky field in help text (tasting notes, low-stock threshold, refund PIN); staff use it daily.
- `search.recents`: Order searches are one-off order numbers or customer names from a query in hand; repeats are rare.
- `search.typo-tolerance`: Halfmoon's searches are order numbers and customer names typed from an email in hand, over a few dozen orders; substring matching already finds them.
- `notif.panel`: Every polled event in Halfmoon is a 'New order #… ' toast, and the order itself is the record on the Orders page; a separate panel would duplicate it. The gap is that an open Orders table never shows the new order (see the off-catalogue proposal).
- `table.frozen-header-id`: Halfmoon's order rows identify themselves (#1050, a name, a £ total, a status pill, an ISO date), so the header scrolling off after 24 rows costs little; the table-wrap's overflow-x would also have to change for sticky to work.
- `table.columns-persisted`: Halfmoon's product and order tables have six fixed-purpose columns, all needed together.
- `table.density-toggle`: Halfmoon's rows are already compact (about 50 px, 30 px buttons) for a small staff; a density setting has no one asking for it.
- `table.paging-model`: Halfmoon's Orders table holds a few dozen orders for December and filters in memory; paging would hide rows search already reaches.
- `load.wait-ladder`: Halfmoon's loads run 0.3 to 1.2 s server-side and already show a quiet 'Loading products…'/'Loading orders…' row in place; the one long wait, the writer, already has a spinner and an expected time.
- `nav.recents-pins`: Halfmoon has five pages in a top nav and 16 coffees on one table; everything is already one step away.

## Coverage

- Screens: u1 http://127.0.0.1:5503/index.html (driven), u2 http://127.0.0.1:5503/products.html (driven), u3 http://127.0.0.1:5503/writer.html (driven), u4 http://127.0.0.1:5503/orders.html (driven), u5 http://127.0.0.1:5503/settings.html (driven)
- Packets answered: 10; skipped: signature: no candidates
- Changed by the reviewer: s68 frequency occasional → frequent (Order search is how staff reach any order for a customer query or refund; orders.js filters on every keystroke.); s25 frequency occasional → frequent (The status filter tabs on Products are the first thing used each visit to narrow 16 coffees to On sale or Drafts.); s22 frequency occasional → frequent (app.js polls /api/events every 15 s on every page and turns each event into a toast, so toasts arrive throughout the day.); s45 trigger pointer → both (writer.js binds Ctrl/Cmd+Enter to Write description and the page advertises it.); s85 trigger pointer → both (settings.js binds Ctrl/Cmd+S to save.); s85 frequency occasional → rare (Shop name, email and return address change a few times a year.); s96 frequency occasional → rare (Settings form is edited rarely; it feeds packing slips and the storefront footer.); profile register balanced → utilitarian (set in the profile step)
- Assumptions: Nobody to ask: audience and frequency inferred from page copy ('need a shift manager's PIN', 'Figures update when orders sync'). Register set to utilitarian rather than balanced: an internal tool with dense tables and a muted brand palette; no expressive flourish is wanted. Keyboard is a real input: the app documents Ctrl+Enter, Ctrl+S and Esc shortcuts on the Settings page.
- Scouting: skipped (--offline). Refute pass: not run.
- Requests held and aborted while probing: 1

## Offer

- Build first: layout.input-capability-queries (s0). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
