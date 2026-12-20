# burnish report: Overview · Halfmoon back office

Reviewed 2026-12-20 · 5 screen(s) · 108 surfaces · burnish 1

## Where it stands

Halfmoon's back office is a tidy, utilitarian staff tool, so the upgrades are about the two daily jobs and about telling staff the truth where they look, not about motion (none proposed). First: the Overview's week-on-week deltas are typed into the HTML and disagree with the chart, so compute them; then let stock be edited in the Products row instead of a seven-field modal; then make an empty order search say which hidden filter is excluding the order and accept '#1050' as printed. Errors move out of corner toasts to the field or region that failed, with Retry for failed loads, and successes show on the button. The red Delete on every product row gives way to Archive, with permanent delete behind the Archived tab. New storefront orders, now a 5-second toast, appear as a count on the Orders link and as rows in the table. Smaller items: link each coffee to the description writer, which already reads ?product=; put order filters in the URL; stack orders on phones (assumes floor use, owner to confirm); keep the cream roast panel but give it warm neutrals and no shadow; stop the status tabs shifting on selection. Two proposals were withdrawn in red team (hover gating, an orders skeleton).

Already there: 5 foundation, 3 feel, 12 flow, 0 signature.

First three moves: **surface.hue-consistent-neutrals** (s0); **feedback.confirm-on-control** (s85); **feedback.copied-in-place** (s46).

## House rules

- **motion.** Halfmoon's back office takes no motion beyond the writer's spinner: dialogs, disclosures, toasts, tabs and page changes stay instant, since it is a utilitarian staff tool used many times a day. *(from r44, r48, r49, r50, r51, r58, r59, r42)*
- **feedback and messages.** Say it where it happened: success on the control that did it, errors beside the field or in the region that failed, with Retry for failed loads; toasts only for storefront events and the sync warning, and never as the only record. *(from p4, p5, p14, p15, p18, r53)*
- **forms.** Server validation stays the source of truth; when it names a field, the message goes under that field with aria-invalid and focus, as Settings already does. Default the writer's coffee from where the person came from. *(from p15, p7, r28, r46)*
- **lists and data.** Numbers on the Overview are computed from the data, name their comparison period or threshold, and link to the records behind them; stock is edited where it is read, and irreversible deletes live only behind Archived. *(from p16, p17, p11, p13, r39)*
- **navigation and state.** Order filters that someone might hand to a colleague go in the URL; free-text searches holding customer names never do. Nothing is prerendered, since pages poll the shared event cursor. *(from p10, r43, r57)*
- **loading.** Keep the layout and say what is loading in words; no skeletons or flicker guards for Halfmoon's sub-1.5 s loads, and never serve cached stock first. *(from r45, r57, p6)*
- **keyboard.** Shortcuts stay few and listed on Settings (Ctrl/Cmd+Enter to write, Ctrl/Cmd+S to save, Esc to close); new inline edits use Enter to save, Escape to cancel, Tab to move on. *(from p11, r38)*
- **emphasis.** The roast panel is the one warm, branded surface and stays flat with neutrals mixed toward its cream; selected states change colour and underline, never weight; the red danger colour is kept for actions that cannot be undone. *(from p3, p1, p13, r35, r36)*

## Roadmap

### 1. Neutrals that follow the surface hue · adopt
- What: `surface.hue-consistent-neutrals`, form `color-mix-neutrals` [none]
- Where: product
- Because: On Halfmoon's Overview the cream Roasting this week panel (#fbf1de) is drawn with cool grey #d6d6d6 borders and row rules, #666 notes and a black rgba(0,0,0,.12) shadow, the only off-palette greys in a palette that is otherwise warm (--line #e3dfda, --muted #5f5a55). Mix the border, rules and note text toward the panel's hue and drop the shadow so it sits flat like the other cards.
- Evidence: s0.dark_theme, p.register
- Cost: effort S; a11y: 1.4.3: re-measure note and foot text on #fbf1de (target 4.5:1); risk: Panel loses its lifted look; it stays distinct by its fill
- Grade: C · tier foundation · support: relative colour syntax newly available 2024-09-16 (Chrome 125, Firefox 128, Safari 18), checked 2026-12-20 on webstatus.dev; fallback: the c
- Verify: On index.html, computed border-color of #roast-panel and its li rules is a warm mix (no #d6d6d6), box-shadow is none, and .roast .note measures at least 4.5:1 on #fbf1de.

### 2. Confirm success on the control · adopt
- What: `feedback.confirm-on-control`, form `check-label` [none]
- Where: [public/settings.html:48](public/settings.html#L48) (u5 #settings-save)
- Because: Saving Halfmoon's shop settings leaves the long form on screen unchanged and confirms only with a 'Settings saved' toast in the bottom-right corner (settings.js:29), far from the Save settings button at the foot of the form; showing 'Saved' on the button for 2 s puts the answer where the person is looking. The toast goes.
- Evidence: s85.transition, p.frequency
- Cost: effort S; a11y: 4.1.3: keep a polite status message 'Settings saved'; lock inline size so the button does not resize; risk: Ctrl+S save also needs the same confirmation since the button may be off screen
- Grade: S · tier feel
- Verify: Press Save settings on settings.html: the button reads 'Saved' with a check for about 2 s at the same width, a screen reader hears 'Settings saved', and no toast appears.

### 3. Copied in place · adopt
- What: `feedback.copied-in-place`, form `label-text` [none]
- Where: [public/writer.html:46](public/writer.html#L46) (u3 #copy-btn)
- Because: The description writer's Copy button reports success with a 'Copied' toast in the far corner (writer.js:41); staff copying a coffee description into the storefront or a wholesale email see nothing change at the button. 'Copy' becomes 'Copied' for 2 s after writeText resolves, and the existing fallback that selects the draft stays for when it rejects.
- Evidence: s46.copied_feedback, p.frequency
- Cost: effort S; a11y: 4.1.3: polite status says 'Copied'; width locked to the longer word; risk: none beyond keeping the failure path
- Grade: S · tier feel
- Verify: Write a draft, press Copy: label reads 'Copied' for about 2 s without the button changing width, clipboard holds the draft, and no toast appears; with clipboard permission denied the draft text is selected instead.

### 4. Numbers shown with what they compare to · adapt
- What: `viz.comparison-context`, form `delta-vs-period` [none], adapted: The deltas are computed from the summary data the page already fetches (the 14-day daily series and spark arrays) instead of being typed into index.html, and each names its period ('vs 6-12 Dec').
- Where: [public/dashboard.js:33](public/dashboard.js#L33) (u1 #kpi-revenue > div:nth-of-type(2))
- Because: Halfmoon's Overview tiles show '+11% on last week', '+24% on last week' and '+16 this week', but those strings are hard-coded in index.html:29-31 and never change with the data, while the chart caption computes the real change (228 vs 198 orders, about +15%). The owner reads these tiles to decide what to roast; a delta that contradicts the chart under it is worse than none.
- Evidence: s9.tabular, p.purpose, p.audience
- Cost: effort S; a11y: 1.4.1: sign and words carry direction, not colour alone; risk: Needs the previous-week revenue and subscriber figures from /api/summary if spark arrays do not cover 14 days
- Grade: V · tier flow
- Verify: With /api/summary returning 228 orders this week and 198 the week before, the Orders tile reads '+15% vs 6-12 Dec', matching the chart caption; change the data and reload, and the tile changes.

### 5. Edit a cell in place · adopt
- What: `table.inline-edit`, form `cell-edit` [none]
- Where: [public/products.html:37](public/products.html#L37) (u2 #product-table)
- Because: Updating a coffee's stock after a roast is one of Halfmoon's two core tasks, and today it means Edit, a seven-field modal, change one number, Save, repeated per coffee (products.js:42-66). Making the Stock and Price cells editable in place (Enter saves through the existing PATCH, Escape cancels, Tab moves to the next row's Stock) fits the one-field-at-a-time change the roastery makes; name, notes and description stay in the Edit dialog.
- Evidence: p.core_verbs, p.frequency, s39.rows
- Cost: effort M; a11y: 2.1.1 and 4.1.2: each editable cell is a button labelled 'Stock for Kenya Kiambu AA, 18' that turns into a labelled input; errors (field: stock/price from server.mjs:109-110) shown beside the cell and announced; risk: Accidental edits on blur; save only on Enter/Tab, revert on Escape
- Grade: V · tier flow
- Verify: On products.html activate Kenya Kiambu AA's Stock cell, type 30 and press Tab: PATCH sends stock 30, the cell shows 30 and focus moves to Colombia Huila's Stock; type -1 and Enter: 'Stock must be a whole number, 0 or more.' shows beside the cell and 18 stays.

### 6. Zero-result recovery · adopt
- What: `search.zero-results`, form `relax-filters` [none]
- Where: [public/orders.html:29](public/orders.html#L29) (u4 #order-search)
- Because: Halfmoon's Orders page answers an empty match with a bare 'No orders match.' row (orders.js:20), and the status and date filters that may be excluding the order sit inside a collapsed Filters disclosure, so a shift manager hunting a customer's order cannot see that 'Refunded' or a date is still set. The empty row should name each active filter with a remove control and a Clear all.
- Evidence: p.core_verbs, p.purpose
- Cost: effort S; a11y: 4.1.3: announce the result count politely; remove controls named 'Remove status filter Refunded'; risk: none; filters stay client-side
- Grade: R · tier flow
- Verify: Set Status to Refunded, close Filters, search 'Nadia Kerr 1050': the empty row says no orders match with 'Status: Refunded' removable and Clear all; removing it shows #1050.

### 7. A routing rule for feedback channels · adopt
- What: `overlay.message-routing`, form `inline-errors-only` [none]
- Where: [public/index.html:55](public/index.html#L55) (u2 #toasts)
- Because: Halfmoon sends 8 error messages through auto-dismissing toasts, including product-save failures where the server names the field (server.mjs:109-111) but products.js:68 shows a corner toast while the Edit dialog stays open, delete failures behind the delete dialog, and writer failures that blank the Draft status line (writer.js:28-29). Errors move to the thing that failed: beside the field in Edit product, inside the delete dialog, and in the Draft card's status line.
- Evidence: s0.toast_errors, s0.toast_count, p.traits
- Cost: effort S; a11y: 3.3.1 and 4.1.3: inline messages tied by aria-describedby, aria-invalid on the field, role=alert on the dialog message; risk: none; the toast region stays for storefront events and the sync warning
- Grade: V · tier flow
- Verify: In Edit product enter price 'abc' and Save: 'Price must be between £0.01 and £500.' appears under Price with aria-invalid and no toast; force a writer failure: the message appears in the Draft status line and stays.

### 8. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: u1 body
- Because: When /api/summary fails, Halfmoon's Overview leaves every KPI on '–', the chart caption on 'Loading…' and the roast plan on 'Loading…', and says why only in an error toast that leaves after 8 s (dashboard.js:40-41, app.js:31); Products and Orders say 'Couldn't load' in the table but offer no Retry. Each failed region should say what failed and carry a Retry that re-runs its fetch.
- Evidence: s24.error_generic, s24.error_retry, s0.toast_errors
- Cost: effort S; a11y: 3.3.1 error in text; Retry is a real button; status announced once; risk: none
- Grade: V · tier flow
- Verify: Stop the server and load index.html, products.html and orders.html: each shows an in-page 'Couldn't load …' message with a Retry button and no '–' or 'Loading…' left behind; restart the server, press Retry, and the data appears without a reload.

### 9. Trash with a restore window · adapt
- What: `undo.soft-delete`, form `archive` [none], adapted: Halfmoon already has an Archived status and tab; the row's red Delete becomes Archive (PATCH status archived, with an Undo in the status line), and 'Delete permanently' appears only on rows in the Archived tab, behind the existing dialog.
- Where: u2 tr:nth-of-type(1) > td:nth-of-type(7) > button:nth-of-type(2)
- Because: Every row of Halfmoon's Products table carries a red Delete beside Edit (16 of them) for an action that 'can't be undone' and pulls the coffee from the shop, while retiring a lot is exactly what the existing Archived status is for. Moving permanent delete behind the Archived tab takes the irreversible button out of the daily stock-editing path.
- Evidence: s30.restore_path, s30.confirm, p.traits
- Cost: effort S; a11y: button labels keep the coffee name ('Archive Ethiopia Guji'); Undo announced via role=status; risk: Staff used to Delete must learn the Archived tab for real removal
- Grade: C · tier flow
- Verify: On products.html All tab, rows show Archive (no Delete); Archive moves Ethiopia Guji to Archived with an Undo that restores On sale; in the Archived tab the row shows 'Delete permanently' which opens the existing dialog.

### 10. A notification panel that keeps what toasts said · adapt
- What: `notif.panel`, form `activity-feed` [none], adapted: No separate panel: the events Halfmoon announces are new storefront orders, whose record is the Orders table. The Orders nav link carries a count of orders that arrived since the person last opened Orders, and on the Orders page those rows are added to the table and marked New.
- Where: product
- Because: Halfmoon polls /api/events every 15 s and shows 'New order #…' as a toast that removes itself after 5 s (app.js:31, 41-53), while the Orders table is loaded once and never gains the new row (orders.js:70), so an order announced while staff were on the Products page leaves no trace until a reload.
- Evidence: s0.toast_count, p.traits, p.frequency
- Cost: effort M; a11y: count in the link's accessible name ('Orders, 2 new'); New marked in text, not colour; risk: Must keep eventsSince per tab as today so counts are not double-counted
- Grade: V · tier flow
- Verify: With Products open, wait for a storefront order event: the Orders nav link shows '1 new'; open Orders and the new order is the top row marked New, the count clears, and no reload was needed.

### 11. Numbers shown with what they compare to · adapt
- What: `viz.comparison-context`, form `vs-target` [none], adapted: For an inventory count the context is the threshold and the items, not a delta: 'Below 10 bags' using the Settings threshold, followed by the coffee names, each linking to its row on Products.
- Where: [public/index.html:32](public/index.html#L32) (u1 #kpi-stock > div:nth-of-type(2))
- Because: Halfmoon's Low-stock coffees tile says '2' and 'Below your threshold' without saying which coffees or what the threshold is (index.html:32), so the roaster planning the week has to open Products and scan 16 stock counts to find them.
- Evidence: s12.tabular, p.purpose
- Cost: effort S; a11y: links named by coffee; risk: /api/summary must return the low-stock names; tile grows by a line or two
- Grade: V · tier flow
- Verify: With the threshold at 10, the tile reads '2 · below 10 bags' and lists the two coffees under 10 bags, each link opening products.html with that coffee visible.

### 12. Defaults chosen for the user · adapt
- What: `form.smart-defaults`, form `context-default` [none], adapted: The coffee is defaulted from where the person came from: a per-row 'Write description' link on Products opens writer.html?product=<id>, which writer.js:58 already reads to preselect the coffee; the generic page-head button stays for picking any coffee.
- Where: [public/writer.html:29](public/writer.html#L29) (u3 #writer-form)
- Because: Halfmoon's description writer already preselects a coffee from ?product= (writer.js:58-60), but nothing links to it: the Products page's only entry is a generic 'Write a description' button (products.html:26), so staff who spot a coffee with a thin description must remember it and find it again in the Coffee select.
- Evidence: p.purpose, p.frequency
- Cost: effort S; a11y: link text names the coffee ('Write description for Kenya Kiambu AA') via aria-label, like the row's Edit button; risk: One more control per row; keep it a link styled small, not a third button competing with Delete
- Grade: V · tier flow
- Verify: On products.html, the row link for Kenya Kiambu AA goes to writer.html?product=<its id> and the Coffee select opens with Kenya Kiambu AA chosen; archived coffees get no link, matching writer.js's filter.

### 13. The URL holds the view state · adapt
- What: `nav.url-as-state`, form `push-per-change` [none], adapted: Only the Status and 'Placed on or after' filters go into the URL (?status=Refunded&from=2026-12-10); the free-text query stays out because it holds customer names.
- Where: [public/orders.html:40](public/orders.html#L40) (u4 #order-table)
- Because: Halfmoon's order filters live only in the controls (orders.js:14-19) and are hidden once the Filters disclosure closes, so a refresh drops them and a shift manager cannot send a colleague 'the refunded orders this week'. Putting status and date in the URL also lets the Filters disclosure open itself when a filter is active.
- Evidence: s78.state_in_url, p.traits, p.frequency
- Cost: effort S; a11y: none; risk: Customer names must not be written to the URL
- Grade: V · tier flow
- Verify: Choose Status Refunded on orders.html: the URL gains ?status=Refunded, reload keeps the filter with Filters open, Back clears it, and typing in Search orders never changes the URL.

### 14. Tables keep their labels on narrow screens · adapt
- What: `table.mobile-labels`, form `stacked-labelled` [none], adapted: Under a narrow container query each order becomes a compact block of three lines (#id and customer; items; total, status pill and date) with the Refund button on the block, rather than one labelled line per cell, since seven columns would otherwise make each order a screen-long card.
- Where: [public/orders.html:40](public/orders.html#L40) (u4 #order-table)
- Because: In the mobile Orders screenshot Halfmoon's table cuts off after Items: Total, Status, Placed and the Refund button sit off screen with no cue to scroll, so a manager on the roastery floor checking a customer's order cannot see whether it was paid or refunded.
- Evidence: p.platforms, s78.rows
- Cost: effort M; a11y: 1.3.1: keep the table semantics or give each block a heading with the order number; 1.4.10 reflow satisfied at 320 px; risk: Assumes phone use on the floor, which the owner should confirm
- Grade: C · tier flow
- Verify: At 390 px wide, orders.html shows each order's number, customer, items, total, status and Refund button without horizontal scrolling; at 1440 px the table is unchanged.

## Off catalogue

### 1. Status filter tabs keep one font weight in every state; the pressed tab is shown · adapt
- What: Status filter tabs keep one font weight in every state; the pressed tab is shown by the accent underline and ink colour only., adapted: type.stable-weight's indicator form, applied to Halfmoon's segmented status buttons, which the catalogue pattern does not cover because they are buttons with aria-pressed rather than tabs.
- Where: [public/products.html:29](public/products.html#L29) (u2 #status-tabs > button:nth-of-type(1))
- Because: The Products status tabs (All, On sale, Drafts, Archived) switch from weight 400 to 650 when pressed (app.css .seg button[aria-pressed]), so the row of tabs shifts sideways each time staff filter the catalogue; the accent underline already carries the state, matching the nav.
- Evidence: s25.count_in_container, p.register
- Cost: effort S; a11y: 1.4.1 kept: underline plus colour, aria-pressed unchanged; risk: Selected tab reads slightly lighter; underline must stay 2 px
- Grade: J · tier foundation
- Verify: Click each status tab on products.html and confirm the other tab labels do not move horizontally (compare getBoundingClientRect().x before and after).

- Avoid when: Removing the underline at the same time, which would leave colour alone as the selected cue.

### 2. Order search matches an order number typed the way the table prints it, with or  · adapt
- What: Order search matches an order number typed the way the table prints it, with or without the leading '#', and ignores surrounding spaces., adapted: form.forgiving-formats applied to the one formatted identifier in Halfmoon's back office: strip a leading '#' before matching the id.
- Where: [public/orders.html:29](public/orders.html#L29) (u4 #order-search)
- Because: Halfmoon's Orders table shows ids as '#1050' and customers quote them that way, but search compares the raw query to String(o.id) (orders.js:17), so typing '#1050' as printed returns 'No orders match'.
- Evidence: p.core_verbs, p.purpose
- Cost: effort S; a11y: none; risk: none
- Grade: J · tier flow
- Verify: Type '#1050' and ' 1050 ' into Search orders: both show order #1050 only.

- Avoid when: Fuzzy-matching order numbers, which would surface a different order.

## Already there

- `motion.reduced-motion-complete` on s0 (s0.reduced_motion)
- `type.tabular-nums` on s19, s39, s78 (s19.tabular, s39.tabular, s78.tabular)
- `type.hierarchy-roles` on s5 (p.register, p.purpose)
- `type.stable-weight` on s3 (s3.count_in_container, p.register)
- `overlay.find-in-page-collapsed` on s21 (s21.height_animated, p.purpose)
- `feedback.instant-pending` on s108 (s108.pending_state, s108.optimistic)
- `motion.stage-focus-dim` on s40 (s40.transition)
- `overlay.search-expand` on s68 (p.core_verbs)
- `form.submit-stays-enabled` on s53, s96 (s53.disabled_until_valid, s96.disabled_until_valid)
- `form.autocomplete-tokens` on s49, s50, s51, s52, s69, s70, s87, s88, s89, s90, s91, s92, s93, s94, s95 (s49.autocomplete_missing, s50.autocomplete_missing, s51.autocomplete_missing, s52.autocomplete_missing, s69.autocomplete_missing, s70.autocomplete_missing, s87.autocomplete_missing, s88.autocomplete_missing, s89.autocomplete_missing, s90.autocomplete_missing, s91.autocomplete_missing, s92.autocomplete_missing, s93.autocomplete_missing, s94.autocomplete_missing, s95.autocomplete_missing)
- `nav.real-links` on s3, s33, s54, s71, s97 (s3.is_anchor, s33.is_anchor, s54.is_anchor, s71.is_anchor, s97.is_anchor)
- `form.focus-first-error` on s96 (s96.disabled_until_valid, p.input)
- `form.autosave-vs-explicit` on s96 (s96.disabled_until_valid, p.platforms)
- `form.paste-friendly` on s49 (s49.autocomplete_missing, s70.autocomplete_missing)
- `form.textarea-submit` on s51 (s0.shortcut_help, p.input)
- `nav.back-restores` on s0 (p.traits)
- `undo.tiered-guard` on s30 (s30.confirm, p.traits)
- `overlay.back-closes` on s80 (p.platforms, p.input)
- `viz.length-position` on s20 (p.purpose, p.audience)
- `viz.table-access` on s20 (p.purpose, p.audience)

## Considered and rejected

**evidence-thin**
- `type.line-height-by-size` on s5: Halfmoon's headings are 24 px and under and sit on one line in every desktop and mobile screenshot, so inheriting 1.45 leading never shows as a split heading.
- `type.tracking-by-size` on s5: The largest Halfmoon heading is 24 px with -0.01em already set (app.css h1), and the product has no uppercase labels to open up.
- `type.three-text-levels` on s8: Halfmoon uses two named levels (--ink, --muted) and the SKU/updated metadata under each coffee already recedes in the Products screenshot; a third level would add a token without a competing label to fix. The one stray grey (#666 on the roast panel) is handled under surface.hue-consistent-neutrals.
- `type.balance-pretty` on s5: Every Halfmoon heading fits on one line in the screenshots and the page subtitles end without a lone word at both widths, so there is no ragged wrap to even out.
- `type.text-box-trim` on s29: The Edit/Delete/Refund buttons and status pills in Halfmoon's tables are system-ui labels that sit centred in the screenshots; there is no brand face with uneven metrics to correct.
- `surface.alpha-borders` on s14: Halfmoon's cards all sit on one warm --bg with the warm --line border, so an opaque border matches everything except the cream roast panel, which the hue-tinted neutrals fix covers.
- `surface.theme-color-chrome` on s0: Halfmoon's top bar is white (--card #fff), which is what browser chrome already shows, and the back office has no dark theme or installed PWA.
- `i18n.locale-format` on s9: Halfmoon is one UK roaster whose staff read GBP figures; dashboard dates already use en-GB and the tables use ISO dates, which are unambiguous, so there is no second locale to serve.
- `form.field-sizing` on s52: The Halfmoon draft box is already 9 rows / 220 px with vertical resize and the writer returns one product description; no screenshot or source shows drafts overflowing it.
- `feedback.anti-flicker-guard` on s43: Halfmoon's products load in about 400 ms (server.mjs:102) behind a single muted 'Loading products…' row that does not blink in practice; there is no repeated refresh or search-as-you-type fetch where a flash would recur.
- `feedback.confirm-on-control` on s45: On Halfmoon's description writer the draft text appearing in the Draft card with '<n> words for <coffee>' (writer.js:24) is already the confirmation; a check on Write description would repeat it.
- `feedback.disabled-says-why` on s47: On Halfmoon's description writer the disabled Copy and Use on product page buttons sit under a visible status line that says 'Choose a coffee and press Write description' (writer.html:40), so the reason is already on screen; they unlock as soon as a draft exists.
- `list.partial-update` on s78: Halfmoon's order search and filters run client-side over the loaded orders (orders.js:14-19) and swap the rows in the same frame, so there is no pending state to show.
- `load.skeleton-layout-true` on s23: Halfmoon's Overview loads in about 600 ms (server.mjs:92) and already holds its layout with '–' values in fixed KPI cards; under 1 s a skeleton would only flash.
- `form.draft-recovery-guard` on s96: Halfmoon's settings form holds a shop name, email, threshold and address that are re-filled from the server on load; there are no minutes of typing to lose there.
- `start.contextual-tips` on s0: Halfmoon's few staff use five plainly labelled pages daily, and the one non-obvious behaviour (Ctrl+Enter in the writer) is already printed beside its button.
- `search.recents` on s68: Halfmoon's order search filters the visible table live, so the list is its own memory, and customer queries rarely repeat an order number.
- `nav.recents-pins` on s0: Halfmoon has five pages and sixteen coffees that fit on one screen; there is nothing to pin.
- `nav.remember-last-choice` on s0: Nothing in Halfmoon's source or screens shows staff wanting the same Products status tab every visit; All shows the sixteen coffees on one screen, and a remembered Drafts filter could hide stock that changed.
- `table.saved-views` on s78: Halfmoon's Orders table has two filters and a search; putting status and date in the URL (nav.url-as-state) already makes a bookmark the saved view for a handful of staff.
- `table.frozen-header-id` on s78: Every Halfmoon Orders and Products column is self-describing (#1050, a name, '2 × Rwanda Nyamasheke', £ totals, a status pill, an ISO date), so a scrolled-away header costs little, and the table-wrap's overflow-x would make a sticky header a layout change.
- `table.density-toggle` on s78: Halfmoon's tables are 16 and 24 rows used by a handful of staff, not hours of scanning; one density chosen by the product is enough.
- `table.paging-model` on s78: Halfmoon's Orders table holds 24 orders and Products 16 coffees today; paging adds controls before the lists are long enough to need them.
- `load.wait-ladder` on s64: Halfmoon's waits are already matched to their length: the ~8.5 s description draft shows a looped spinner with 'about ten seconds' stated, the 300-600 ms loads keep their layout, and the 1.2 s Orders wait gets its skeleton under load.skeleton-layout-true.
- `load.degraded-partial` on s0: All of Halfmoon's Overview panels come from one /api/summary response, so there is no independent region to keep when it fails; the failure message and Retry belong to status.recoverable-error.
- `notif.granular` on s0: Halfmoon sends one kind of email, a new-order notice, and its one checkbox in Settings is the honest control for it.
- `kbd.command-palette` on s0: Halfmoon's back office has five pages and well under 15 actions, all visible as buttons; a palette would duplicate the nav.

**no-surface**
- `layout.optical-alignment` on s13: Halfmoon's only icon is the crescent in the brand link; there are no icon buttons or icon-and-label controls to align.
- `list.no-dead-zones` on s18: Halfmoon's Roasting this week list is read-only; its rows have nothing to click.
- `start.sample-data` on s0: Halfmoon's back office opens on the roaster's real catalogue and orders; there is no empty first run to fill.
- `search.scope` on s68: Halfmoon's order search covers one kind of record, orders, and its label and placeholder already say so.
- `search.settings` on s0: Halfmoon has nine settings on one page, well under the point where search helps.
- `list.keyboard-navigation` on s18: Halfmoon's Roasting this week list is five read-only rows; there is nothing to move a cursor through or act on.
- `table.columns-persisted` on s39: Halfmoon's tables have six or seven fixed columns that every staff role reads the same way.

**native-does-it**
- `layout.safe-areas` on s0: Halfmoon's pages do not set viewport-fit=cover and have no fixed bottom bar, so the browser already keeps the toasts and nav clear of notches.
- `form.typeable-dates` on s70: Halfmoon's 'Placed on or after' filter is a native date input bounded to December 2026, which accepts typed digits and offers a picker for these near dates.

**conflict**
- `surface.layered-shadows` on s17: The Roasting this week panel is the only shadowed surface in Halfmoon's back office and it does not float; every sibling card is flat with a 1 px --line border. Its shadow should go (see surface.hue-consistent-neutrals) rather than gain layers.
- `nav.prerender-on-intent` on s0: Each Halfmoon page is a few KB of static HTML that paints at once; the wait is the /api fetch after load. A prerendered page would also run app.js's event poll, which advances eventsSince in sessionStorage (app.js:40-48), so a 'New order' event could be consumed by a page the person never opens and its toast never shown.
- `feedback.selection-glide` on s3: Halfmoon's top nav switches between five separate HTML pages, so the indicator cannot travel between items; it is drawn fresh on each page load, and the nav is used on every visit.
- `overlay.dialog-light-dismiss` on s40: All three Halfmoon dialogs are the cases the pattern excludes: Edit product holds typed fields, Delete product is destructive, and Refund holds a manager PIN, so a stray backdrop click must not close them.
- `gesture.slide-to-confirm` on s30: Halfmoon's back office is used by pointer and keyboard as well as touch, and a path-based drag on Delete would need a second non-drag path anyway (WCAG 2.5.7); the existing dialog is that path.
- `search.autocomplete` on s68: Halfmoon's order search is mostly an exact order-number lookup over a list that already filters in place as you type (orders.js:33), which is the case the pattern excludes.
- `search.typo-tolerance` on s68: Halfmoon's order search is an order-number lookup first, where a one-edit match is a different customer's order; customer names already match on any substring.
- `undo.instead-of-confirm` on s30: Deleting a Halfmoon coffee removes it from the live storefront at once (products.js:46 copy), so a delayed-commit undo would leave customers buying a coffee staff meant to remove; the archive route (undo.soft-delete) removes the need instead.
- `status.offline-queue` on s0: Halfmoon's writes are stock counts, prices and refunds, where a queued stale write is the dangerous case the pattern excludes; the recoverable-error retry covers a dropped connection in an office tool.
- `load.optimistic` on s108: Halfmoon's settings save is validated by the server (email, return address) and rejected in normal use, the case where optimistic success lies.
- `load.stale-while-revalidate` on s43: Halfmoon's Products and Overview show stock levels, and the Overview already warns when the storefront sync is up to 30 minutes behind; serving cached stock first would make that worse.
- `overlay.side-panel-over-modal` on s39: The repeated Halfmoon edit is one number per coffee, which table.inline-edit handles in the row; the Edit dialog is left for rarer whole-record changes (name, notes, description), where a focused modal is fine.

**cost-exceeds-gain**
- `overlay.invoker-commands` on s40: Halfmoon's Edit, Delete and Refund dialogs must be filled from the clicked row before they open (products.js:41-47, orders.js:37-42), and closing is already one shared listener, so commandfor would remove almost no script.
- `motion.tokens` on s0: Halfmoon's back office has two motion declarations in total (the writer spinner and its reduced-motion override); a token file would be ceremony for a utilitarian tool with no other transitions.
- `motion.height-auto` on s79: The order Filters disclosure opens one short row of two fields and 'Show figures' a 14-row table below the chart at the foot of the card; in Halfmoon's utilitarian back office the instant open loses no place.
- `gesture.hold-to-confirm` on s30: Deleting a Halfmoon coffee is rare and already behind a dialog that names it and says it can't be undone; the better change is an Archived path or undo (flow step), not a timed hold for pointer and keyboard staff.

**register**
- `feedback.press-scale` on s29: Halfmoon's back office is a flat, utilitarian staff tool; the Edit button repeats on 16 rows and the status tabs are pressed in runs, so a squish on every button is the uniform kit the pattern warns about.
- `motion.softer-exits` on s22: Halfmoon's toasts have no entrance motion at all, which suits a utilitarian staff tool; the problem with them is what they carry (see overlay.toast-stack), not how they leave.
- `motion.top-layer-enter-exit` on s80: Halfmoon's Edit, Delete and Refund dialogs open instantly over a backdrop, which is right for a utilitarian staff tool where the Refund dialog is opened to type a PIN and act.
- `surface.press-elevation` on s85: Halfmoon's buttons are flat with a 1 px border; one raised Save settings or Write description button would break the flat system of a utilitarian tool.
- `layout.actions-on-tab` on s0: Halfmoon's pages are lists and forms with a plain page-head row (Products puts 'Write a description' there); tucking actions over a card edge is a look a utilitarian back office does not need.

**better-removed**
- `overlay.toast-stack` on s22: Halfmoon's toasts carry 8 error messages (save failures, load failures) and the only record of storefront events such as new orders (app.js:44); stacking them prettier keeps the wrong channel. Errors belong beside their cause and events in a kept list (notif.panel), leaving few toasts to stack.

**frequency**
- `nav.cross-document-transitions` on s0: Halfmoon staff move between the five back-office pages many times a session; the frequency gate keeps navigation plain in a utilitarian tool.
- `form.validation-timing` on s96: Halfmoon's shop settings are edited a few times a year, and the two checkable failures (contact email, return address) already come back inline beside their fields with focus moved there (settings.js:31-32); blur validation would add client rules for a form nobody fills often.
- `form.address-lookup` on s91: Halfmoon's return address is set once for the roastery and the fields already carry address-* autocomplete tokens; a paid lookup for one address a year costs more than it saves.
- `form.one-thing-per-page` on s96: Halfmoon staff are experts on their own shop; nine related settings on one scannable page beats splitting them into steps.

**withdrawn**
- `layout.input-capability-queries` on s0: Names the four ungated hover rules, but the stuck-hover cost rests on my assumption that staff use phones on the floor.
- `load.skeleton-layout-true` on s83: Names the 1.2 s /api/orders wait, but the existing 'Loading orders…' row already tells staff what is happening and the search field is usable.

**screened out** (the surface qualifier each needs holds nowhere here): `load.interaction-budget`, `adaptive.foldables`, `gesture.keyboard-avoidance`, `surface.dark-rim-light`, `surface.banding-avoidance`, `type.proximity-grouping`, `layout.container-queries`, `layout.logical-properties`, `feedback.button-to-progress`, `feedback.icon-swap-crossfade`, `feedback.sound-restraint`, `motion.interruptible`, `motion.css-springs`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `start.permission-priming`, `form.save-status`, `form.forgiving-formats`, `table.differences-only`, `load.long-job-survives`, `nav.peek-split-view`, `overlay.selection-toolbar`, `trust.all-in-price`, `motion.masked-reveal`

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
- `form.validation-timing` on s53: presence unknown (validates_on not measured)
- `form.validation-timing` on s96: presence unknown (validates_on not measured)
- `table.frozen-header-id` on s19: presence unknown (frozen_header not measured)
- `type.line-height-by-size`: Halfmoon's headings are 24 px and under and sit on one line in every desktop and mobile screenshot, so inheriting 1.45 leading never shows as a split heading.
- `type.tracking-by-size`: The largest Halfmoon heading is 24 px with -0.01em already set (app.css h1), and the product has no uppercase labels to open up.
- `type.three-text-levels`: Halfmoon uses two named levels (--ink, --muted) and the SKU/updated metadata under each coffee already recedes in the Products screenshot; a third level would add a token without a competing label to fix. The one stray grey (#666 on the roast panel) is handled under surface.hue-consistent-neutrals.
- `type.balance-pretty`: Every Halfmoon heading fits on one line in the screenshots and the page subtitles end without a lone word at both widths, so there is no ragged wrap to even out.
- `type.text-box-trim`: The Edit/Delete/Refund buttons and status pills in Halfmoon's tables are system-ui labels that sit centred in the screenshots; there is no brand face with uneven metrics to correct.
- `surface.alpha-borders`: Halfmoon's cards all sit on one warm --bg with the warm --line border, so an opaque border matches everything except the cream roast panel, which the hue-tinted neutrals fix covers.
- `surface.theme-color-chrome`: Halfmoon's top bar is white (--card #fff), which is what browser chrome already shows, and the back office has no dark theme or installed PWA.
- `i18n.locale-format`: Halfmoon is one UK roaster whose staff read GBP figures; dashboard dates already use en-GB and the tables use ISO dates, which are unambiguous, so there is no second locale to serve.
- `form.field-sizing`: The Halfmoon draft box is already 9 rows / 220 px with vertical resize and the writer returns one product description; no screenshot or source shows drafts overflowing it.
- `feedback.anti-flicker-guard`: Halfmoon's products load in about 400 ms (server.mjs:102) behind a single muted 'Loading products…' row that does not blink in practice; there is no repeated refresh or search-as-you-type fetch where a flash would recur.
- `feedback.confirm-on-control`: On Halfmoon's description writer the draft text appearing in the Draft card with '<n> words for <coffee>' (writer.js:24) is already the confirmation; a check on Write description would repeat it.
- `feedback.disabled-says-why`: On Halfmoon's description writer the disabled Copy and Use on product page buttons sit under a visible status line that says 'Choose a coffee and press Write description' (writer.html:40), so the reason is already on screen; they unlock as soon as a draft exists.
- `list.partial-update`: Halfmoon's order search and filters run client-side over the loaded orders (orders.js:14-19) and swap the rows in the same frame, so there is no pending state to show.
- `load.skeleton-layout-true`: Halfmoon's Overview loads in about 600 ms (server.mjs:92) and already holds its layout with '–' values in fixed KPI cards; under 1 s a skeleton would only flash.
- `form.draft-recovery-guard`: Halfmoon's settings form holds a shop name, email, threshold and address that are re-filled from the server on load; there are no minutes of typing to lose there.
- `start.contextual-tips`: Halfmoon's few staff use five plainly labelled pages daily, and the one non-obvious behaviour (Ctrl+Enter in the writer) is already printed beside its button.
- `search.recents`: Halfmoon's order search filters the visible table live, so the list is its own memory, and customer queries rarely repeat an order number.
- `nav.recents-pins`: Halfmoon has five pages and sixteen coffees that fit on one screen; there is nothing to pin.
- `nav.remember-last-choice`: Nothing in Halfmoon's source or screens shows staff wanting the same Products status tab every visit; All shows the sixteen coffees on one screen, and a remembered Drafts filter could hide stock that changed.
- `table.saved-views`: Halfmoon's Orders table has two filters and a search; putting status and date in the URL (nav.url-as-state) already makes a bookmark the saved view for a handful of staff.
- `table.frozen-header-id`: Every Halfmoon Orders and Products column is self-describing (#1050, a name, '2 × Rwanda Nyamasheke', £ totals, a status pill, an ISO date), so a scrolled-away header costs little, and the table-wrap's overflow-x would make a sticky header a layout change.
- `table.density-toggle`: Halfmoon's tables are 16 and 24 rows used by a handful of staff, not hours of scanning; one density chosen by the product is enough.
- `table.paging-model`: Halfmoon's Orders table holds 24 orders and Products 16 coffees today; paging adds controls before the lists are long enough to need them.
- `load.wait-ladder`: Halfmoon's waits are already matched to their length: the ~8.5 s description draft shows a looped spinner with 'about ten seconds' stated, the 300-600 ms loads keep their layout, and the 1.2 s Orders wait gets its skeleton under load.skeleton-layout-true.
- `load.degraded-partial`: All of Halfmoon's Overview panels come from one /api/summary response, so there is no independent region to keep when it fails; the failure message and Retry belong to status.recoverable-error.
- `notif.granular`: Halfmoon sends one kind of email, a new-order notice, and its one checkbox in Settings is the honest control for it.
- `kbd.command-palette`: Halfmoon's back office has five pages and well under 15 actions, all visible as buttons; a palette would duplicate the nav.

## Coverage

- Screens: u1 http://127.0.0.1:5051/index.html (driven), u2 http://127.0.0.1:5051/products.html (driven), u3 http://127.0.0.1:5051/writer.html (driven), u4 http://127.0.0.1:5051/orders.html (driven), u5 http://127.0.0.1:5051/settings.html (driven)
- Packets answered: 9; skipped: signature: no candidates
- Changed by the reviewer: s29 frequency constant → frequent (Halfmoon staff edit a product's stock or price a few times a day after roasting, not continuously; the button repeats per row but each is used occasionally.); s30 frequency constant → rare (Deleting a coffee from Halfmoon's catalogue happens when a lot is retired, a few times a season; Archived status covers most retirements.); s66 frequency constant → occasional (Refunds at Halfmoon need a shift manager's PIN (orders.html:24) and are exceptions; two of 24 listed orders are refunded.); s68 frequency occasional → frequent (Order search is how Halfmoon staff answer customer queries by order number or name; it is the first control on the Orders page.); s68 trigger pointer → both (Staff type order numbers into the search field; it is reached by keyboard as much as pointer.); s3 frequency occasional → frequent (The top nav is the only way between Halfmoon's five back-office pages and is used on every visit.); s45 trigger pointer → both (writer.js:36 binds Ctrl/Cmd+Enter to Write description, and the page advertises it.); s85 trigger pointer → both (settings.js:40 binds Ctrl/Cmd+S to save settings.); profile register balanced → utilitarian (set in the profile step)
- Assumptions: No .burnish.md and nobody to ask; purpose and audience come from page copy (manager PIN, roasting plan, packing slips). Register set to utilitarian: a staff tool for a handful of people; the warm roast panel is the only branded touch and should stay that way. Core verbs are catalogue upkeep and order refunds; the description writer is a helper used when a new lot arrives. Desktop is the main device (roastery office); mobile is used on the floor for checks.
- Scouting: skipped (--offline). Refute pass: not run.
- Requests held and aborted while probing: 1

## Offer

- Build first: surface.hue-consistent-neutrals (s0). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
