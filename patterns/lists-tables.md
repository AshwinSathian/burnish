# Lists and tables
Contents: list.remove-collapse-undo, list.reorder-live-slot, list.sort-rows-travel, list.no-dead-zones, list.swipe-actions, list.multi-select-bulk, list.keyboard-navigation, list.empty-transition, list.partial-update, list.drag-selection-stack, table.saved-views, table.frozen-header-id, table.columns-persisted, table.inline-edit, table.density-toggle, table.virtualise-findable, table.sticky-group-headers, table.paging-model, table.differences-only, table.mobile-labels, list.row-actions-visible

### list.remove-collapse-undo · Removed rows collapse, Undo restores in place
Tier: feel · Grade: S · P1
Surfaces: list.removable
Platforms: web, desktop
Is: When a row is removed it collapses so its neighbours close the gap visibly, and Undo puts it back at the same index with the reverse motion.
Fit: Custom web lists where people remove rows one after another (triage, to-dos, carts, file lists). The collapse shows which row left; an instant removal slides the next row under the pointer, so a second tap on the same spot hits the wrong row's control (loupe craft, from the reel). The owner's recording pairs it with an Undo that returns the row to its original index, which NN/g backs on the undo half: routine confirmations become automatic clicks that give "no protection at all".
Avoid: Native iOS and Android lists, which animate removal already (re-implementing fights the platform). Removals triggered by a keyboard shortcut in a triage flow, where the next row must take focus at once with no wait (the frequency gate's keyboard column). Bulk removal of many rows at once: animate the count change, not N collapses. Lists under virtualisation, where a collapsing row shifts the window's offsets mid-animation. Deletes the server cannot restore: the collapse is fine but Undo would lie.
Fit-facts: row_removal, count_in_container, transition, reduced_motion, p.frequency
Forms:
- collapse-undo [micro]: the row fades and its height closes in 150 to 300 ms; Undo re-inserts at the same index and expands it back. Pointer-initiated removal on lists people work through.
- instant-undo [none]: the row leaves at once, focus moves to the next row, and an Undo control stays until dismissed. Keyboard triage, reduced motion, constant-frequency lists.
- undo-in-slot [none]: the row is replaced by a one-line "Removed. Undo" placeholder of the same height, which disappears on the next removal or after the person moves on. Removes the pointer-shift problem with no motion at all.
Costs: a11y 2.3.3 (honour reduced motion), 4.1.3 (announce "<item> removed" in a pre-existing status region), 2.2.1 (an Undo that carries an action does not time out), focus moves to the next row then the previous then the list heading · effort M · needs a restorable delete or a held request
Conflicts: list.swipe-actions
Present-when: row_removal=animated
Absent-when: row_removal=instant
Build: Animate the leaving row with `grid-template-rows: 1fr → 0fr` on a wrapper (grid animation, Baseline widely available) or the Web Animations API on measured height; duration 150 ms (MWG swipe-to-remove under reduced motion) to 300 ms (MWG swipe-to-remove default; the owner's recording shows 200 ms for the last-row collapse). Remove from the DOM on `finish`, not on a timer. Keep the removed item and its index; Undo re-inserts at that index and plays the same animation reversed. Under `prefers-reduced-motion: reduce` drop the height animation and keep the Undo. Use the app's own duration and easing tokens where they exist.
Verify: Remove the third of five rows by pointer, then press Undo: the gap closes visibly, a status message announces the removal, and the row returns as the third row with focus on it.
Sources: https://www.nngroup.com/articles/confirmation-dialog/ · https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/swipe-to-remove · https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html · research/01 C2#13 · research/01 C3#11 · loupe craft (list removals) · loupe reel r2#10
Verified: 2026-12-20

### list.reorder-live-slot · Reorder opens the drop slot live, with a non-drag path
Tier: feel · Grade: V · P2
Surfaces: list.reorderable
Platforms: web, ios, android, desktop
Is: While a row is dragged it lifts and its siblings slide apart to show the slot it will land in, and the same move is available by buttons and keys.
Fit: Lists whose order is the user's data: priorities, playlists, steps, kanban columns. Apple: "display a placeholder at the drop location so people know where to find the content", and offer "alternative ways to accomplish drag-and-drop actions". WCAG 2.5.7 names "adjacent controls for moving the element up or down" as the single-pointer route. The owner's recordings show the live gap in both a list and a card grid.
Avoid: Order the app imposes (sorted by date, by score): a drag handle there promises control that does not exist; offer sort instead. Lists longer than a screen or two, where dragging across auto-scroll is slower than a "Move to position" command. Touch lists where the row also scrolls the page and has swipe actions, unless the drag starts from a dedicated handle or a long press. Lists that sync live between users, where a sibling moving under the drag breaks the slot.
Fit-facts: count_in_container, shortcut, transition, reduced_motion, p.input
Forms:
- live-slot [large]: the lifted item gains elevation (its shadow grows with the lift) and follows the pointer 1:1; siblings translate to open the gap while dragging; on drop the item settles into the slot. Pointer and touch.
- move-buttons [none]: Move up and Move down (or a "Move to…" menu) on the focused row, named after the item. Required alongside every drag form (WCAG 2.5.7).
- keyboard-grab [none]: Space or Enter picks up the focused row, arrow keys move it, Space drops, Escape cancels, each step announced ("Moved Groceries to position 3 of 8").
Costs: a11y 2.5.7 (single-pointer alternative, AA), 2.1.1, 4.1.3 (announce position), 2.3.3 (sibling slide honours reduced motion), 2.5.8 (handle at least 24×24) · effort M to L · drag libraries add JS; pointer capture and text-selection suppression during drag
Conflicts: list.swipe-actions, list.sort-rows-travel
Build: Animate siblings with `transform: translateY()` only, never layout properties; settle on drop in 150 to 250 ms (the app's own tokens first). Drag image appears after about 3 points of movement (Apple HIG). During drag set `setPointerCapture`, `user-select: none`, and make the source row `inert` so a second touch cannot start another drag. Show a translucent drag image so destinations stay visible (Apple HIG). Commit the new order to the server optimistically and offer Undo for the move (Apple: "Prefer letting people undo a drag-and-drop operation"). Under reduced motion siblings jump to their new positions.
Verify: Reorder a row with only the keyboard and with only taps on Move buttons; then drag one by pointer and confirm the gap opens before release and the screen reader hears the final position.
Sources: https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/drag-and-drop.json · research/03 X19 · research/01 C2#11 · research/01 C5#7 · research/01 F#4 · loupe reel r2#4 · loupe craft (drag to reorder)
Verified: 2026-12-20

### list.sort-rows-travel · Rows travel to their new place on sort and keep state
Tier: feel · Grade: V · P2
Surfaces: table.sortable
Platforms: web
Is: When a table or list is re-sorted or filtered, the existing row nodes move to their new positions (animated where cheap) so focus, scroll, selection and media state survive and the eye can follow a row.
Fit: Sortable tables of tens to a few hundred rows where people track one record across sorts (a price list, a leaderboard, a queue). Chrome's guidance: move existing nodes, never rebuild with `innerHTML`, because a rebuild "loses focus, scroll position, image state, and view-transition identity"; announce the result once. The motion is the optional half; node reuse is the part that matters to everyone.
Avoid: Lists over a few hundred rows, where Chrome says to skip the transition because every named element is captured as an image, and virtualised lists (skip it entirely). Sort controls reached by keyboard shortcut in dense tools: move rows instantly. Tables that re-sort themselves on live data (prices ticking): rows travelling every second is motion the person did not ask for (WCAG 2.3.3 territory) and makes rows impossible to click.
Fit-facts: rows, count_in_container, transition, reduced_motion, state_in_url
Forms:
- travel [large]: element-scoped view transition with `view-transition-name: match-element` on rows; the DOM is reordered inside the update callback. Pointer-driven sort on up to a few hundred rows.
- keep-nodes [none]: reorder existing nodes with `moveBefore()` (fallback `append()`), no animation, one status announcement. Large lists, reduced motion, keyboard sorts.
- apply-to-sort [none]: for multi-key sorts or very large sets, stage the choices and apply on an Apply button (Chrome guidance).
Costs: a11y 2.3.3, 4.1.3 (one `role="status"` message such as "Sorted by price, low to high, 24 items", never `aria-live` on the list), 1.3.2 (DOM order equals visual order; no CSS `order`) · effort S to M · document-level transitions block pointer events page-wide for their duration
Conflicts: list.reorder-live-slot
Support: View transitions newly available (Chrome 111, Firefox 144, Safari 18); element-scoped view transitions and `moveBefore()` limited (Chromium 147 / Chromium 133 and Firefox 144), checked 2026-12-20 on webstatus.dev; fallback: element-scoped → `document.startViewTransition` → no animation, and `append()` for `moveBefore()` (feature-detect `Object.hasOwn(Element.prototype, 'moveBefore')`).
Build: For tables move `<tr>` inside the existing `<tbody>`; leave `<thead>` alone. Wrap the move in `tbody.startViewTransition?.(update) ?? document.startViewTransition?.(update) ?? update()`; put the final order in the callback so an interrupted transition still ends correct. Keep focus on the sort control and expose its state (`aria-sort` on the header, `aria-pressed` on toggles). Reduced motion: `animation: none` on `::view-transition-group(*)`, `::view-transition-old(*)`, `::view-transition-new(*)`. Keep durations short and from the app's tokens; the source gives none.
Verify: Focus a button inside a row, sort by another column, and confirm the button keeps focus, the row is visibly in its new place, and a screen reader hears one sort announcement.
Sources: https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/dynamic-sort · https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html · research/02 3.1 · research/01 C2#10
Verified: 2026-12-20

### list.no-dead-zones · No dead zones between rows and menu items
Tier: foundation · Grade: C · P2
Surfaces: list, menu
Platforms: web, desktop
Is: Adjacent rows and menu items share their boundaries so there is no unclickable gap between them and hover does not flicker off while crossing spacing.
Fit: Any pointer-driven list or menu with spacing between items, most of all menus opened and scanned at speed. Rauno: list items "should have no dead areas between each element" and should "increase their padding" instead. Vercel: "If part of a control looks interactive, it should be interactive", and label and checkbox share one hit target. Emil fills the gaps between stacked toasts with a pseudo-element so hover is not lost.
Avoid: Rows that are deliberately separate cards with their own shadows and drag handles, where the gap is the affordance that separates two drop targets. Touch-first lists already at 44 px rows with no gap, where the fix changes nothing. Do not grow the hit area of one row into its neighbour's visual area: overlapping targets fail WCAG 2.5.8's spacing test.
Fit-facts: count_in_container, hover_rules, p.input
Forms:
- padding-not-gap [none]: move the vertical spacing from `margin`/`gap` into each row's padding so hit areas touch.
- gap-bridge [none]: where the gap must stay visual (floating stacked items), an `::after` pseudo-element covers it so hover stays continuous.
- label-hit [none]: the whole row is the `<label>` for its checkbox or radio, so a click anywhere on the row toggles it.
Costs: a11y 2.5.8 (targets at least 24×24 CSS px and not overlapping) · effort S
Build: Measure: hover from the middle of one item to the next and watch for a frame with no hover; `document.elementFromPoint` on the gap should return an item, not the container. Convert `gap: 4px` on the list to `padding-block: 2px` on each item, or keep the gap and add `.item::after { content: ""; position: absolute; inset: 100% 0 auto; height: <gap>; }`. Keep the visual inset with an inner element or background-clip. Use the app's spacing tokens.
Verify: Move the pointer slowly down a menu: the highlight passes from item to item with no frame where none is highlighted, and clicking the space between two items activates one of them.
Sources: https://interfaces.rauno.me/ · https://vercel.com/design/guidelines · https://emilkowal.ski/ui/building-a-toast-component · https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html · research/02 3.2
Verified: 2026-12-20

### list.swipe-actions · Swipe actions as a shortcut, never the only route
Tier: feel · Grade: V · P2
Surfaces: list
Platforms: ios, android, web
Requires: input:touch
Is: Swiping a row reveals an action sized by the swipe distance and commits it past a threshold, while the same action stays reachable by a visible control.
Fit: Touch lists where people repeat one dominant action per row (archive in mail, remove in a queue). NN/g: "Limit contextual swipe to destructive actions" and make "the undo option highly salient". Chrome's guidance builds it on native scroll snap so momentum and keyboard scrolling stay native, with a commit threshold around 20% remaining.
Avoid: Desktop and pointer-only products (no one discovers a mouse swipe). Lists inside a horizontally paged view or carousel, and the left edge on iOS and Android where back gestures live: NN/g warns of conflicts with system swipes. Actions other than remove or archive ("save" confused NN/g's users). Destructive swipes with no undo. The only route to the action: WCAG 2.5.1 fails at Level A.
Fit-facts: count_in_container, contained, reduced_motion, p.input, p.platforms
Forms:
- native [none]: on iOS and Android use the platform list's swipe actions (UIKit/SwiftUI `swipeActions`, Compose `SwipeToDismissBox`), which carry the platform's thresholds.
- scroll-snap-swipe [micro]: web: a three-column track with `scroll-snap-type: x mandatory`; the icon pops at about 80% visible and the row commits at about 20%, then collapses.
- visible-button [none]: a per-row button or overflow menu named after the item, always present; the fallback for reduced motion and the WCAG 2.5.1 path.
Costs: a11y 2.5.1 (Level A), 2.5.8 (buttons at least 24×24), 4.1.3 (announce "<item> removed"), 2.3.3 (collapse 300 ms, 150 ms under reduced motion), focus moves to the next row · effort M · Safari needs the row made inert and DOM removal deferred about 5 s (MWG)
Conflicts: list.remove-collapse-undo, list.reorder-live-slot
Support: scroll snap is Baseline widely available; `scroll-initial-target` limited (Chromium 133 only) and `overscroll-behavior` reported limited, checked 2026-12-20 on webstatus.dev; fallback: set `scrollLeft` to the track's `clientWidth` after init, guarded by `CSS.supports`.
Build: Follow Chrome's swipe-to-remove recipe: track `overflow: scroll clip`, `overscroll-behavior-x: none`, `scroll-snap-type: x mandatory`, spacers as snap targets; an IntersectionObserver rooted at the track with thresholds 0.8 (activate) and 0.2 (commit). Buttons and swipes call one commit function with a single-commit guard. Do not put `tabindex` on the track: arrow keys would commit without confirmation. Pair destructive commits with an Undo that stays until dismissed.
Verify: On a phone viewport, swipe a row to remove it and press Undo; then remove another row with no swiping at all, using only its visible button and the keyboard.
Sources: https://www.nngroup.com/articles/contextual-swipe/ · https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/swipe-to-remove · https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html · research/03 X77 · research/02 6.5 · research/01 C3#6 · loupe reel r2#7
Verified: 2026-12-20

### list.multi-select-bulk · Multi-select with range, count and bulk bar
Tier: flow · Grade: V · P2
Surfaces: list.selectable
Platforms: web, desktop, ios, android
Requires: trait:records
Is: Each row has a checkbox, Shift-click or Shift+Space selects a range, and a bar shows the selected count with the actions that apply to all of them, including "select all N matching" across pages.
Fit: Lists where the same action applies to many records (archive, assign, tag, export) and people do it weekly or more. NN/g: batch actions rely on "a mechanism for selecting records", and a single-click Select All is "a convenient shortcut" when the action often applies to the whole set. APG's listbox defines Shift+Space for contiguous selection and Ctrl+A for all.
Avoid: Lists under about 10 items or with no batchable action (X18). Consumer feeds where selection mode would be a surprise. Destructive bulk actions without the count stated in the button ("Delete 214 items") and without undo. "Select all" that silently means only the visible page while the action reads as everything.
Fit-facts: count_in_container, shortcut, state_in_url, p.frequency, p.core_verbs
Forms:
- checkbox-bar [none]: row checkboxes, a header checkbox with indeterminate state, and a sticky bar with "N selected", the actions, and Clear.
- select-across [none]: after selecting the page, the bar offers "Select all 1,240 matching"; the bulk request carries the query, not an id list.
- keyboard-select [none]: Space toggles the focused row, Shift+Space selects the range from the last selected row, Ctrl/Cmd+A selects all (APG listbox).
Costs: a11y 4.1.3 (announce the selected count), 1.3.1 (checkbox labelled by the row's name), 2.1.1 · effort M · server needs bulk endpoints that accept a filter for select-across
Build: Keep selection as a set of ids plus an optional `{allMatching: query}` flag; store the anchor row for range selection. Header checkbox uses `indeterminate` when some are selected. The bar sits where it does not cover the last row (sticky inside the list region, not fixed over content) and its buttons state the count. Bulk actions go through the app's undo path.
Verify: On a paged list, select page one, choose "Select all N matching", run an action, and confirm every matching record changed and the count was shown before it ran.
Sources: https://www.nngroup.com/articles/data-tables/ · https://www.w3.org/WAI/ARIA/apg/patterns/listbox/ · research/03 X18 · research/03 X52
Verified: 2026-12-20

### list.keyboard-navigation · Arrow-key cursor through lists
Tier: flow · Grade: V · P2
Surfaces: list
Platforms: web, desktop
Requires: input:keyboard
Is: Arrow keys (and j/k where letter shortcuts exist) move a visible cursor row by row, Enter opens, Escape backs out, and one tab stop enters the list.
Fit: Triage and queue products used daily (mail, issues, review queues, file managers), where moving with Tab through every control in every row is the slow path. APG listbox and grid define the model: arrows move, Home/End jump, type-ahead finds; "Only one of the focusable elements contained by the grid is included in the page tab sequence". Rauno: items in a sequential list "should be navigable with ↑ ↓" and "deletable with ⌘ Backspace".
Avoid: Short static lists and marketing pages, where a composite widget adds a mode people do not expect. Lists of plain links (navigation): links already work with Tab and screen-reader link lists; making them a listbox removes that. Single-letter shortcuts with no way to turn them off (WCAG 2.1.4). Animating the cursor: keyboard movement is instant.
Fit-facts: shortcut, shortcuts, shortcut_help, count_in_container, p.input, p.frequency
Forms:
- roving-cursor [none]: one row has `tabindex="0"`, the rest `-1`; arrows move focus and the visible cursor together.
- active-descendant [none]: focus stays on the list or a search input and `aria-activedescendant` points at the current row; use when typing must keep working (filter-as-you-type lists).
- letter-keys [none]: j/k, x to select, Cmd/Ctrl+Backspace to delete, listed in the shortcut help and switchable off.
Costs: a11y 2.1.1, 2.1.4 (single-key shortcuts need an off switch or remap), 2.4.7 and 2.4.11 (the cursor stays visible and not hidden under sticky headers) · effort M
Build: Choose `role="listbox"` for selectable options, `role="grid"` for rows with cells and inner controls; plain `<ul>` with roving tabindex for actionable rows. Scroll the cursor row into view with `scrollIntoView({block: "nearest"})` and `scroll-padding-top` equal to the sticky header height. Keep the cursor position when the list updates (track by id, not index). No transition on the cursor highlight.
Verify: Tab once into the list, move five rows with the arrow key, press Enter to open and Escape to return, and confirm the cursor is back on the same row and was visible at each step.
Sources: https://www.w3.org/WAI/ARIA/apg/patterns/listbox/ · https://www.w3.org/WAI/ARIA/apg/patterns/grid/ · https://interfaces.rauno.me/ · research/03 X17 · research/02 11.2
Verified: 2026-12-20

### list.empty-transition · Last row out, empty state in
Tier: feel · Grade: S · P2
Surfaces: list.emptyable
Platforms: web, ios, android
Is: When the last row is completed or removed it collapses first and the empty state then rises in, so emptying the list reads as a result, not a blank.
Fit: Lists people empty on purpose (inbox to zero, tasks done, cart cleared), where reaching empty is the goal of the session. The owner's recording shows collapse 200 ms then rise 220 ms. NN/g: empty views must say what happened, since "Totally empty states cause confusion about how and whether the system is working".
Avoid: Lists that empty because a filter matched nothing (that is a zero-results state, with "clear filters", not a celebration). Lists that empty and refill within seconds (live queues), where the empty state would flash. Dense tools with a utilitarian register: keep the empty message, drop the entrance. Empty states whose content is an illustration with no status or next action.
Fit-facts: empty_state, row_removal, reduced_motion, p.register
Forms:
- sequenced [micro]: collapse the last row (150 to 200 ms), then fade and lift the empty state 4 to 8 px (200 to 220 ms).
- swap [none]: the empty state replaces the last row at once with focus moved to its heading or action.
Costs: a11y 2.3.3, 4.1.3 (announce the empty state's status line), focus moves to the empty state's heading or action rather than the document body · effort S
Build: Start the empty-state entrance on the collapse animation's `finished` promise, not a fixed delay. Translate 4 to 8 px (ours) and fade; durations from the owner's recording (200 ms and 220 ms) as the upper end, the app's motion tokens first. The empty state must carry status text and one action (see start.teaching-empty). Reduced motion: swap.
Verify: Complete the last item in a list: the row closes, then the empty state appears with its message announced and keyboard focus on it, not lost to the page body.
Sources: https://www.nngroup.com/articles/empty-state-interface-design/ · research/01 C3#11
Verified: 2026-12-20

### list.partial-update · Only the list region updates on filter
Tier: feel · Grade: S · P2
Surfaces: list.filtered, table.filtered
Platforms: web
Is: When a filter, sort or page changes, only the results region shows a pending state (dimmed, `aria-busy`) and swaps in place, while the page, filter controls and scroll position stay put.
Fit: Filtered lists and search results on the web where today the whole page blanks or a full-screen spinner replaces everything. The owner's recording shows the list region dimming and updating while the page holds. Keeping the old results visible while pending tells people the filter registered and keeps their place. MDN: `aria-busy="true"` tells assistive technology to wait until the update completes.
Avoid: Results that return in under about 100 ms (any pending style only flickers; just swap). Changes the person did not ask for (polling), which should not dim the list at all. Dimming as the only signal for over a second: add a progress indicator in the region. Keeping stale results clickable while pending, when a click would act on a record no longer in the result.
Fit-facts: state_in_url, skeleton, load_ms, transition
Forms:
- dim-in-place [micro]: results drop to about 50 to 60% opacity with `pointer-events: none` after a short delay, then swap; the filter control shows its own pending state.
- swap [none]: no pending style under 100 ms; announce the new count only.
Costs: a11y 4.1.3 (one status message with the new count), 2.3.3 (opacity change is minor but respect reduced motion for any slide), 1.4.3 (dimmed text is not meant to be read; do not rely on it) · effort S to M · needs a client-side fetch path that does not reload the document
Conflicts: load.skeleton-layout-true
Build: Wrap the results in a region with `aria-busy="true"` during the request and `false` after; start the dim only after 100 to 300 ms (ours, to avoid flicker on fast responses) and drop requests superseded by a newer filter (AbortController). Keep the filter state in the URL so Back restores it (nav.url-as-state). Announce "24 results" once in a status region outside the list.
Verify: Throttle the network, change a filter, and confirm the filter bar and scroll position stay, only the results dim, and the new count is announced once when they arrive.
Sources: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-busy · https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html · research/01 C4#6
Verified: 2026-12-20

### list.drag-selection-stack · Dragged selection gathers into a counted stack
Tier: signature · Grade: V · P2
Surfaces: list.selectable
Platforms: web, desktop, ios
Requires: input:pointer
Is: When several selected items are dragged together they gather under the pointer into one fanned stack with a count badge, and drop targets outline as the stack passes over them.
Fit: File managers, photo libraries and boards where moving a multi-selection by drag is a core verb. Apple's HIG: "Consider displaying a badge during multi-item drag operations" and use flocking "letting people confirm that they haven't missed an item they want to drag"; highlight a destination "only while the content is positioned above" it. The owner's recording shows the stack and badge.
Avoid: Products with no multi-select drag (this decorates a capability that does not exist). Utilitarian tools under an emphasis budget of zero: a plain count badge on the drag image covers the need with no flourish. Touch-only lists, where multi-item drag is rare and awkward. Any product without a menu or keyboard "Move to…" for the same action (WCAG 2.5.7).
Fit-facts: count_in_container, reduced_motion, p.core_verbs, p.register, p.input
Forms:
- flock-stack [large]: selected items animate from their positions to the pointer and fan into a stack of 2 to 3 visible cards with a count badge; on an invalid drop they fly back.
- badge-only [none]: the drag image shows the first item plus a count badge; destinations highlight on hover. The reduced-motion and utilitarian form.
- move-to-menu [none]: "Move N items to…" from the selection bar, required alongside either drag form.
Costs: a11y 2.5.7 (single-pointer alternative), 2.3.3 (flocking honours reduced motion), 4.1.3 (announce "Moved 5 items to Archive") · effort L · custom drag images, per-item animation
Conflicts: list.reorder-live-slot
Build: On `dragstart` (or pointer drag past 3 points, Apple HIG) build a stack element in the top layer, animate each selected item's snapshot from its rect to the pointer with transforms, and set it as the drag image or follow the pointer with `transform`. Badge shows the count and updates when a destination accepts only some items (Apple HIG). Offer Undo after the drop. Spend this only on a `core_verbs` surface within the emphasis budget.
Verify: Select five items and drag them: one stack with "5" follows the pointer, a valid target highlights only while hovered, and the same move works from the selection bar with no drag.
Sources: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/drag-and-drop.json · https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html · research/01 C3#10
Verified: 2026-12-20

### table.saved-views · Saved, named views of a table
Tier: flow · Grade: C · P2
Surfaces: table
Platforms: web, desktop
Requires: frequency>=weekly
Is: A combination of filters, sort, grouping and visible columns can be saved under a name, reopened from a list, and shared, with unsaved changes to a view shown as such.
Fit: Tables people query the same way repeatedly ("my open bugs", "overdue invoices this quarter"), especially in teams that share the query. Linear saves "any filtered board or list as a custom view" at workspace or team scope, with temporary filters carried in the URL; GitHub Projects saves "sorting, reordering, filtering, or grouping" and shows "a dot … next to the view name" for unsaved changes. Two independent products converged on the same model.
Avoid: Tables with one or two filters, where a URL with the filter state (nav.url-as-state) already is the saved view. Products used monthly or less. Single-user tools where browser bookmarks of the URL do the job. Shared views that anyone can silently overwrite: changes must be per-user until saved.
Fit-facts: state_in_url, rows, p.frequency, p.traits, p.audience
Forms:
- view-tabs [none]: saved views as tabs or a sidebar list above the table; editing marks the view dirty with Save and Save as new.
- url-only [none]: the cheaper step: all view state in the URL, so a bookmark or shared link is the view. Ship this first.
- shared-scope [none]: personal, team and workspace views with an owner; others see changes only after Save.
Costs: a11y 1.3.1 (the dirty marker has a text equivalent, not a dot alone), 4.1.3 (announce "View saved") · effort M to L · a views model on the server; migrations when columns are renamed
Conflicts: table.columns-persisted
Build: Serialise view state (filters, sort, grouping, column set and order, density) to one object; the same object round-trips to the URL query. Saving writes it to a `views` record with scope and owner. Compare the live state to the saved object to show the unsaved marker. Opening a link with temporary filters applies them without saving (Linear's behaviour).
Verify: Set three filters and a sort, save as a named view, reload and open it from the list, then change a filter and confirm the view shows unsaved changes that another user does not see.
Sources: https://linear.app/docs/custom-views · https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/managing-your-views · research/03 X49
Verified: 2026-12-20

### table.frozen-header-id · Frozen header row and identifier column
Tier: flow · Grade: V · P1
Surfaces: table
Platforms: web, desktop
Is: The header row stays pinned while the table scrolls vertically, and the identifying first column stays pinned while it scrolls horizontally.
Fit: Tables taller or wider than the viewport, where reading a cell means knowing its column and row. NN/g: "Freeze header rows and header columns (if the table is larger than the screen)", and on mobile "lock headers on any table longer than one screen" and lock the row-header column under horizontal scroll so the "necessary labels" stay visible.
Avoid: Tables that fit on one screen (the sticky layer costs space for nothing). Short landscape viewports where a tall multi-line header plus a sticky page header eat over about 40% of the height (loupe craft): pin one slim header line or stop sticking under a height query. Narrow phones where the frozen ID column takes most of the width: switch to table.mobile-labels.
Fit-facts: frozen_header, rows, p.platforms
Forms:
- sticky-header [none]: `thead th { position: sticky; top: 0 }` inside the table's own scroll container.
- sticky-header-and-id [none]: plus `position: sticky; inset-inline-start: 0` on the first column's cells, with an edge shade once scrolled.
- height-gated [none]: the header sticks only under `@media (min-height: 600px)` (or a container query) so short viewports keep their reading space.
Costs: a11y 2.4.11 (focused cells must not be fully hidden under the frozen header or column: set `scroll-padding`), 1.4.10 (reflow at 320 px), 1.3.1 (real `<th>` with `scope`) · effort S
Conflicts: table.mobile-labels
Present-when: frozen_header=true
Absent-when: frozen_header=false
Build: Give the table a scroll container (`overflow: auto` with a max height) so sticky resolves against it, not the page; sticky resolves against the nearest ancestor with a scrolling mechanism, so a stray `overflow: hidden` on a wrapper silently breaks it (MDN). Opaque background on sticky cells, `z-index` above body cells, the corner cell above both. Set `scroll-padding-top` to the header height and `scroll-padding-inline-start` to the frozen column width (WCAG technique C43). Logical properties so the ID column pins to the right in RTL.
Verify: Scroll a 200-row, 15-column table down and right, then Tab through cells: the header and ID column stay visible and no focused cell is fully hidden under them.
Sources: https://www.nngroup.com/articles/data-tables/ · https://www.nngroup.com/articles/mobile-tables/ · https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html · https://developer.mozilla.org/en-US/docs/Web/CSS/position · research/03 X50
Verified: 2026-12-20

### table.columns-persisted · Show, hide and reorder columns, remembered
Tier: flow · Grade: V · P2
Surfaces: table
Platforms: web, desktop
Requires: frequency>=weekly
Is: People choose which columns show and in what order through a columns control, the table marks that some are hidden, and the choice survives reload.
Fit: Tables with more than about 8 columns used by people with different roles, where each needs a different subset (X51). NN/g: "Hiding and reordering columns must be easy to accomplish", "clear visual state indicators should signal to users that some columns are hidden", and reordering should also work without drag because drag is hard to discover.
Avoid: Fixed-purpose tables with a handful of columns. Tables whose columns are legally required to show together (a statement, an invoice). Products where the columns control would be the only way to reach a key field: fix the default set first. Persisting per device only when people switch devices daily: store per user.
Fit-facts: state_in_url, rows, p.frequency, p.audience
Forms:
- columns-menu [none]: a "Columns" menu of checkboxes with Move up and Move down per column, plus Reset to default; a count such as "3 hidden" on the button.
- header-drag [micro]: drag a header to reorder, always alongside the menu (WCAG 2.5.7); the column slides into place.
Costs: a11y 2.5.7 (menu route for reorder), 2.3.3 (header slide honours reduced motion), 4.1.3 (announce "Column hidden") · effort M · storage per user; renamed or removed columns must not break saved preferences
Conflicts: table.saved-views
Build: Keep a column state array `{id, visible, order, width}`; persist to the user's settings (server) with localStorage as a cache; ignore unknown ids and append new columns at their default position. Never allow hiding the identifier column. If saved views exist, the column state belongs to the view.
Verify: Hide two columns and move a third to the front, reload on another browser signed in as the same user, and see the same layout with a visible indication that two columns are hidden.
Sources: https://www.nngroup.com/articles/data-tables/ · https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html · research/03 X51
Verified: 2026-12-20

### table.inline-edit · Edit a cell in place
Tier: flow · Grade: V · P2
Surfaces: table
Platforms: web, desktop
Requires: trait:mutations
Is: A displayed value becomes an input on click, Enter or F2; Enter saves, Escape cancels, and the row shows clearly that it is in edit mode.
Fit: Tables and detail pages whose values change often, one field at a time (status, owner, quantity, price). Atlassian: inline edit is for screens "where information changes often", "use return to save and esc to cancel", and keep read and edit views styled the same. APG grid: Enter or F2 moves into the cell's input, Escape restores grid navigation and may undo the edit.
Avoid: Values that validate against other fields (a date range, an address), which need a form. Rarely edited data, where an edit affordance on every cell is noise. Wide tables: NN/g says inline editing "works only if the table is narrow"; use a side panel for a whole-record edit. Inside a form (Atlassian: "Don't use inline edit inside of a form"). Long text that loses work on blur.
Fit-facts: shortcut, count_in_container, p.frequency, p.core_verbs
Forms:
- cell-edit [none]: click or Enter/F2 turns the cell into an input of the same size and type; Enter saves, Escape cancels, Tab saves and moves to the next editable cell.
- row-edit [none]: an Edit control switches the whole row into inputs with Save and Cancel; use where a row's fields change together.
- keep-open-on-blur [none]: for long text, blur does not save or discard (Atlassian `keepEditViewOpenOnBlur`); explicit buttons do.
Costs: a11y 2.1.1, 3.3.1 (errors shown at the cell and announced), 1.3.1 (the editable cell has an accessible name: column plus row), 2.4.7 · effort M · optimistic save with rollback on failure
Conflicts: overlay.side-panel-over-modal
Build: Use the grid pattern for keyboard movement when many cells are editable; a button inside each editable cell otherwise. Same font size and weight in read and edit views (Atlassian). Show a pencil or a hover background as the affordance, with the hover rule inside `@media (hover: hover)` and an always-visible affordance on touch. Save optimistically (load.optimistic) and restore the old value with an inline error if the server rejects.
Verify: With the keyboard only, move to a cell, press Enter, change the value, press Enter to save and Escape on another cell to cancel, and confirm the first value persisted after reload and the second did not change.
Sources: https://atlassian.design/components/inline-edit/usage · https://www.w3.org/WAI/ARIA/apg/patterns/grid/ · https://www.nngroup.com/articles/data-tables/ · research/03 X53
Verified: 2026-12-20

### table.density-toggle · Comfortable and compact density, chosen by the user
Tier: flow · Grade: V · P2
Surfaces: table
Platforms: web, desktop
Requires: frequency>=daily
Is: A view setting switches row spacing between comfortable (the default) and compact, applied across the product and remembered.
Fit: Data-heavy tools used for hours by experts who scan many rows (ops consoles, finance, support queues). Cloudscape: comfortable is "active by default", compact is "for data intensive views", and "Users are in control of choosing their preferred level of density". Cloudscape also keeps compact off help panels, alerts, form validation messages and pickers to protect readability and target size.
Avoid: Consumer and content products, where density is the designer's decision. Products with no spacing tokens: hard-coded paddings make a toggle a rewrite (fix the tokens first). Compact rows below 24 px pointer targets (WCAG 2.5.8) or used on touch. A third or fourth density level: two cover the need.
Fit-facts: rows, motion_tokens, p.frequency, p.audience, p.register, p.input
Forms:
- two-level [none]: comfortable default, compact option in the view or settings menu; spacing tokens swap under `[data-density="compact"]`.
- per-table [none]: the toggle sits in the table toolbar and applies to that table type only, where one table is far denser than the rest of the product.
Costs: a11y 2.5.8 (compact targets stay at least 24×24 CSS px), 1.4.12 (text spacing still fits), 1.4.4 · effort M · every component must read spacing from tokens
Build: Define row height and cell padding as custom properties; compact overrides only those, never font size below the app's body size. Persist the choice per user. Keep alerts, validation messages and help text at comfortable spacing in both modes (Cloudscape). Check row height in compact against a 24 px target floor.
Verify: Switch to compact, reload, and confirm the table shows more rows, every row control still measures at least 24×24 CSS px, and form errors keep their normal spacing.
Sources: https://cloudscape.design/foundation/visual-foundation/content-density/ · https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html · research/03 X55
Verified: 2026-12-20

### table.virtualise-findable · Fast long tables that find-in-page can still search
Tier: flow · Grade: V · P2
Surfaces: table.long
Platforms: web
Is: Long lists and tables skip rendering work for off-screen rows while keeping their text findable by the browser's find, screen readers and anchor links, or provide an in-app find where JS windowing removes rows from the DOM.
Fit: Tables and logs of hundreds to thousands of rows where scrolling or first render is slow. Vercel: "Virtualize large lists e.g., virtua or content-visibility: auto". web.dev: `content-visibility: auto` cut one page's rendering from 232 ms to 30 ms, and off-screen content "stays in the DOM and the accessibility tree", so find-in-page still works. JS windowing removes rows from the DOM, which breaks Ctrl+F, screen-reader row counts and anchor links.
Avoid: Lists under about 50 items (Vercel's threshold for virtualising). JS windowing on content people search by eye (docs, logs, transcripts) with no in-app find. Rows of wildly varying height without `contain-intrinsic-size: auto`, where the scrollbar jumps. Using `content-visibility` on rows that hold focusable state you then measure with layout APIs.
Fit-facts: rows, count_in_container, p.frequency
Forms:
- content-visibility [none]: `content-visibility: auto; contain-intrinsic-size: auto <estimated row height>` on rows or row groups; DOM stays complete.
- windowed-plus-find [none]: JS windowing for tens of thousands of rows, with an in-app find (Ctrl/Cmd+F intercepted only inside the table, with a visible search box) and `aria-rowcount`/`aria-rowindex` on rows.
- collapsed-findable [none]: collapsed groups use `hidden="until-found"` so find expands them, with `beforematch` syncing the group's open state.
Costs: a11y 1.3.1 (`aria-rowcount` and `aria-rowindex` when rows are windowed), 2.4.3 · effort M · windowing breaks anchor links and printing; intercepting Ctrl+F must leave browser find reachable
Conflicts: list.sort-rows-travel, table.sticky-group-headers
Support: `content-visibility` newly available (Chrome 108, Firefox 130, Safari 26) and `contain-intrinsic-size` widely available; `hidden="until-found"` limited (Chromium 102, Firefox 148), checked 2026-12-20 on webstatus.dev; fallback: content renders normally (slower, still correct); `hidden="until-found"` falls back to hidden content that find cannot reach, so feature-detect `onbeforematch` and expand groups when missing.
Build: Try `content-visibility: auto` on row groups of 20 to 50 rows first and measure rendering time before and after in DevTools Performance. Move to a windowing library only above the point where DOM size itself is the cost (thousands of complex rows), and then add in-app find. Skip sort animations when windowed.
Verify: In a 2,000-row table, press Ctrl/Cmd+F for a value in row 1,900: the browser (or the in-app find) jumps to it, and the page scrolls smoothly at 60 fps in a DevTools performance recording.
Sources: https://web.dev/articles/content-visibility · https://vercel.com/design/guidelines · https://developer.chrome.com/docs/css-ui/hidden-until-found · research/03 X56 · research/02 3.4
Verified: 2026-12-20

### table.sticky-group-headers · Group headers pin while their rows scroll
Tier: flow · Grade: C · P2
Surfaces: table.grouped
Platforms: web, ios, android, desktop
Is: In a grouped list or table, the current group's header stays pinned at the top while its rows scroll and is pushed off by the next group's header.
Fit: Long grouped lists where rows do not name their group (contacts by letter, issues by status, transactions by day). MDN calls headings in an alphabetised list "a common use for sticky positioning": each heading stays "until all the 'B' items have scrolled offscreen". NN/g's mobile tables guidance makes the same point for column headers: lock them on anything longer than a screen so people keep track of what they are reading.
Avoid: Many tiny groups (one or two rows each), where headers churn faster than they can be read. Lists that already have a sticky table header plus a sticky page header: three stacked sticky layers crowd short viewports (stop sticking under a height query). Groups whose rows already carry the group value as a visible column.
Fit-facts: sticky, rows, count_in_container
Forms:
- push-off [none]: each group is a container and its header is `position: sticky; top: <offset>`, so the next header pushes it out.
- with-count [none]: the pinned header shows the group's row count and a collapse control, and stays a real heading.
Costs: a11y 2.4.11 (pinned headers must not fully hide the focused row: `scroll-padding-top` = sum of sticky heights), 1.3.1 (headers are headings or `<th scope="rowgroup">`), 1.4.10 · effort S
Conflicts: table.virtualise-findable
Build: Wrap each group in its own element so the sticky header's containing block ends with the group (MDN's alphabetised-list example). `top` equals the height of any sticky element above it (page header, table header), ideally from a shared custom property. Opaque background. With JS windowing, the library must render the current group's header outside the window or the pin disappears.
Verify: Scroll through a grouped list and Tab through its rows: the current group's header stays visible, the next one replaces it at the boundary, and no focused row is fully hidden behind the pinned headers.
Sources: https://developer.mozilla.org/en-US/docs/Web/CSS/position · https://www.nngroup.com/articles/mobile-tables/ · https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html · research/03 X57
Verified: 2026-12-20

### table.paging-model · Paging model matched to the task
Tier: flow · Grade: V · P2
Surfaces: list.feed, table
Platforms: web, ios, android
Is: Results load by pagination or a Load more button when people search, compare or come back to an item, and by infinite scroll only for homogeneous browsing with no goal, with position restored on Back either way.
Fit: Every long result set. NN/g: infinite scroll "works best for situations where users will want to scroll through homogeneous items with no particular task or goal in mind"; avoid it when people need to find something specific or compare items far apart. Load more "enables users to access the footer". Without saved position, Back leaves people "at the top of the list".
Avoid: Infinite scroll on catalogues, search results, admin tables and anything with a footer people need. Numbered pagination on a social or media feed read for its own sake. Load more that does not move focus to the first new item (keyboard users must find their place).
Fit-facts: rows, state_in_url, count_in_container, p.purpose
Forms:
- numbered-pages [none]: page links with the page in the URL, total count, and page size control; for tables people compare and return to.
- load-more [none]: a button appends the next batch, shows "Showing 48 of 1,200", moves focus to the first new item, and keeps the footer reachable.
- feed [none]: infinite scroll with `role="feed"`, `aria-busy` while loading, scroll position and loaded count restored on Back.
Costs: a11y 2.1.1 (keyboard users can reach the end and the footer), 2.4.3 (focus to first new item after Load more), 4.1.3 (announce loaded count) · effort S to M · Back restoration needs the loaded range in the URL or history state
Build: Put the page or cursor in the URL (`?page=3` or `?after=<cursor>`); for Load more and feeds store the loaded count in `history.state` and restore it plus scroll position on Back. Use cursor paging on the server for feeds that change while read. For feeds, `IntersectionObserver` on a sentinel a screen or two ahead, and a manual "Load more" fallback after a few batches so the footer becomes reachable.
Verify: Load the third batch or page, open an item, press Back, and land on the same item with the same results loaded; then reach the footer with the keyboard alone.
Sources: https://www.nngroup.com/articles/infinite-scrolling-tips/ · https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-busy · research/03 X58 · research/02 (counter-evidence, Infinite scroll)
Verified: 2026-12-20

### table.differences-only · Comparison tables show what differs
Tier: flow · Grade: C · P2
Surfaces: table.comparison
Platforms: web, ios, android
Is: A comparison of two to five items offers a "Differences only" switch that hides attributes every item shares, or at least highlights rows whose values differ.
Fit: Spec-heavy comparisons (plans, products, versions, configurations) where most attributes match. Baymard's testing: benefits are "significantly reduced when many or most of the individual product attributes are exactly the same", "it's important to allow users to hide attributes when they're the same", and highlighting is "an acceptable alternative" that "still requires effort to work out which specs differ". The reel gives the filter: rows where the set of values has more than one member.
Avoid: Comparisons of two or three attributes, where filtering hides almost nothing. Pricing pages where the shared rows are the reassurance ("all plans include SSO"): keep them visible and collapse them under a heading instead. Defaulting the switch on with no visible indication that rows are hidden: some people compare to confirm sameness.
Fit-facts: rows, count_in_container, p.purpose
Forms:
- differences-switch [none]: a labelled switch "Show only differences" above the table, with a count of hidden rows ("12 identical rows hidden").
- highlight-differing [none]: rows whose values differ get a background tint plus a non-colour marker; all rows stay.
- shared-collapsed [none]: identical rows move under a collapsed "Same for all" group at the end.
Costs: a11y 1.4.1 (highlighting is not colour alone), 4.1.3 (announce the hidden-row count when toggled), 1.3.1 · effort S
Build: `rows.filter(r => new Set(r.values.map(normalise)).size > 1)` where `normalise` treats equivalent formats as equal ("1 TB" and "1000 GB"); otherwise near-identical values show as differences. Recompute when items are added or removed from the comparison. The switch state can live in the URL.
Verify: Compare three items that share most attributes, turn on "Show only differences", and confirm only rows with differing values remain and the page says how many were hidden.
Sources: https://baymard.com/blog/user-friendly-comparison-tools · loupe reel r6#13 · loupe craft (comparison tables)
Verified: 2026-12-20

### table.mobile-labels · Tables keep their labels on narrow screens
Tier: flow · Grade: C · P2
Surfaces: table
Platforms: web
Is: On narrow containers a table either becomes stacked rows where every value shows its column label, or keeps its grid with a frozen identifier column and a visible cue that it scrolls sideways.
Fit: Data tables reached on phones (orders, bookings, account activity). NN/g's mobile tables guidance: lock the row-header column so the "necessary labels" stay visible, and make sideways scrolling obvious with a cut-off column. The reel's fix: each value carries its label (`td::before { content: attr(data-label) }`), "Every value keeps its label".
Avoid: Comparison tables where people read across rows: stacking breaks the comparison, keep the grid and freeze the first column. Tables already readable at 320 px. Tables with more than about six columns, where a stacked row becomes a screen-long card per record: show fewer columns and link to the record instead.
Fit-facts: frozen_header, rows, p.platforms
Forms:
- stacked-labelled [none]: under a container query, rows become blocks and each cell shows its column label before its value.
- frozen-scroll [none]: the table keeps its grid in a horizontally scrolling container with the first column frozen and the next column visibly cut off.
- choose-columns [none]: on narrow screens, show the 2 or 3 most important columns and a row link to the full record.
Costs: a11y 1.3.1 (table semantics survive the restyle), 1.4.10 (reflow at 320 px), 2.1.1 (the scroll container is keyboard-scrollable: `tabindex="0"` with a name) · effort S to M
Conflicts: table.frozen-header-id
Build: Use `@container` on the table wrapper rather than a viewport `@media`, so the table adapts inside sidebars too (loupe modern-web-components). Adrian Roselli's tests: since October 2023 Chromium, Gecko and WebKit keep table semantics when `display` changes, except `display: contents`; on older targets add `role="table"`, `row`, `cell`, `columnheader` explicitly. Keep the `data-label` values in the same translation source as the `<th>` text so the two cannot drift.
Verify: At a 320 px container width, read any value and see its column label next to it (or the frozen ID column with the next column cut off), and confirm a screen reader still announces row and column headers.
Sources: https://www.nngroup.com/articles/mobile-tables/ · https://adrianroselli.com/2018/02/tables-css-display-properties-and-aria.html · loupe reel r6#20
Verified: 2026-12-20

### list.new-items-pill · New items wait behind a pill
Tier: flow · Grade: V · P2
Surfaces: list.feed
Platforms: web, ios, android, desktop
Is: Items that arrive while someone is reading a list are held off screen behind a small "3 new" control, and are inserted only when the person presses it or returns to the top.
Fit: Feeds, inboxes, activity logs and live tables that prepend rows as they arrive, moving the row under the pointer or thumb (research/01 D3#5). web.dev lists the fix under avoiding new content without a user interaction: "Seamlessly load the content offscreen and overlay a notice to the user that it's available", or "have the user initiate the load of new content, so they are not surprised by the shift". A shift within 500 ms of a tap or click is expected and not counted; one from a background arrival is.
Avoid: Lists read at the newest end with nothing to lose (a chat scrolled to the bottom, a log being tailed): follow the stream there and hold only when the person has scrolled away (ai.stick-to-bottom). Monitoring screens where a new row must be seen at once: insert it and keep the scroll position anchored instead. Lists that update rarely, where a pill is ceremony. A pill that covers the first row or the sticky header's controls.
Fit-facts: count_in_container, p.frequency, p.traits
Forms:
- count-pill [micro]: a pill under the list header, "3 new posts"; pressing it inserts the items and scrolls to them.
- top-only-insert [none]: new items are inserted only while the list is at the top, and held with a static notice otherwise; also the reduced-motion form.
- anchored-insert [none]: items are inserted above at once while the browser's scroll anchoring holds the reading position; for monitoring views. Browsers do not anchor at scroll offset 0, so a reader at the very top still sees the insert.
Costs: a11y 4.1.3 (the count is a polite status, announced once per change), 2.1.1 (the pill is a button in the tab order), 2.3.3 · effort M
Support: `overflow-anchor` is Baseline newly available (Safari 27, 2026-09-14), checked 2026-12-25 on webstatus.dev; fallback: `top-only-insert`, or restore `scrollTop` by the inserted height in script
Build: Buffer arrivals in state; render the pill from the buffer's length. On press, insert, move focus to the first new item and clear the buffer. Keep `overflow-anchor` at its default on the list. The pill is `position: sticky` under the header, entering with opacity and a few pixels of travel from the app's own motion tokens, with no motion under `prefers-reduced-motion`.
Verify: Scroll into the list and trigger new items: nothing on screen moves and a count appears; press it and the new items are shown with focus on the first.
Sources: https://web.dev/articles/optimize-cls · https://web.dev/articles/cls · https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll_anchoring · research/01 D3#5
Verified: 2026-12-25

### list.row-actions-visible · Row actions that do not hide behind hover
Tier: foundation · Grade: V · P2
Surfaces: list, table
Platforms: web, desktop
Is: A row's main action is on screen at rest, the others sit behind a visible overflow button, and whatever hover reveals also shows on keyboard focus and on devices that cannot hover.
Fit: Lists and tables whose Edit, Open or Delete appear only under the pointer, so a new user sees rows with nothing to do and a touch or keyboard user never sees them (research/01 E11). Carbon: "By default, the overflow menu icons are persistent on each row", because that "signals to the user actions can be taken on the table rows", and on touch devices the table persists them. Fluent: secondary actions "need to be in the DOM at all times, not only on hover or focus". NN/g: "Icon labels should be visible at all times, without any interaction from the user".
Avoid: Dense tables worked all day with a pointer, where every row's buttons at full strength bury the data: there the systems allow reveal on hover and focus (Carbon's `overflowMenuOnHover`; Primer trailing actions that "may appear when an item is hovered, and can be keyboard focused individually"), as long as touch still shows them. Rows that are themselves the action (the whole row opens the item). Rows in bulk-selection mode, where Carbon disables per-row actions.
Fit-facts: hover_gated, hover_rules, p.input, count_in_container
Forms:
- main-plus-overflow [none]: one labelled main action per row and a "more" button for the rest; with fewer than three extra actions, show them inline (Carbon).
- quiet-until-near [none]: actions always present at reduced contrast that still passes 3:1, at full strength on row hover and focus-within.
- reveal-with-fallback [none]: reveal on hover and `:focus-within`, and always shown under `@media (hover: none)`; for expert pointer tables only.
Costs: a11y 2.1.1, 1.4.11, 2.5.8, 4.1.2 (a name on every icon button) · effort S · rows carry more ink
Build: Never remove the controls from the DOM or the tab order to hide them; use opacity, and pair every `:hover` rule with `:focus-within`. Gate any hiding in `@media (hover: hover)` so the default, with no hover, shows the controls. Give an icon-only button a text label or, where the row is too tight, an accessible name and a tooltip.
Verify: With the pointer away from the list, each row shows its main action; Tab reaches every row action in order; in a touch emulation every action is visible without a press.
Sources: https://carbondesignsystem.com/components/data-table/usage/ · https://fluent2.microsoft.design/components/web/react/core/nav/usage · https://primer.style/product/components/action-list/guidelines/ · https://www.nngroup.com/articles/icon-usability/ · https://developer.mozilla.org/en-US/docs/Web/CSS/@media/hover · research/01 E11
Verified: 2026-12-27
