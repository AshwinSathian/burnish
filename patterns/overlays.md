# Overlays

Contents: overlay.origin-aware, overlay.anchor-positioning, overlay.invoker-commands, overlay.dialog-light-dismiss, overlay.interest-hovercard, overlay.toast-stack, overlay.message-routing, overlay.sheet-detents, overlay.submenu-safe-triangle, overlay.side-panel-over-modal, overlay.speed-dial, overlay.selection-toolbar, overlay.search-expand, overlay.back-closes, overlay.find-in-page-collapsed

### overlay.origin-aware · Origin-aware menus and popovers
Tier: feel · Grade: C · P1
Surfaces: menu, popover, tooltip
Platforms: web, desktop
Is: A menu, popover or tooltip that animates open scales and fades from the edge or corner touching its trigger, not from its own centre.
Fit: Pointer-opened menus and popovers that already animate and open a few times a session (row action menus, account menus, share popovers): growth from the trigger ties the surface to the control that made it. Emil Kowalski: popovers "should scale in from the trigger" and the default `transform-origin: center` is "wrong in most cases"; Radix computes `--radix-popover-content-transform-origin` from side, alignment and collisions for this reason. The owner list (O3) and two practitioner reels make the same call.
Avoid: Command palettes and context menus opened many times a day or from a shortcut: Rauno notes macOS context menus appear with no motion because they are used "thousands of times a day", and the frequency gate allows only the instant form there. Centred modal dialogs, which have no trigger edge. Native iOS and Android menus, which already grow from their source. A hard-coded origin such as `top left` on a popover that flips at the viewport edge: after the flip it grows from the far corner, which reads worse than centre.
Fit-facts: origin, transition, shortcut, p.frequency, p.input
Forms:
- instant [none]: no open animation. The default for keyboard-opened menus and anything on the constant-use path.
- scale-from-trigger [micro]: opacity 0 to 1 with scale from 0.9 to 0.97 up to 1, origin set from the side and alignment the positioner actually resolved.
- fade-only [micro]: opacity only. Used under prefers-reduced-motion and for every tooltip after the first in a group.
Costs: a11y 2.3.3 (reduced-motion form keeps feedback without scale), focus must move into the menu at open, not after the animation · effort S · the origin has to be recomputed after every collision flip
Conflicts: overlay.anchor-positioning
Present-when: origin=aware
Absent-when: origin=center or origin=none
Support: popover is Baseline newly available (2025-01-27) and @starting-style newly available (2024-08-06), checked 2026-12-20 on webstatus.dev; fallback: without @starting-style the popover opens instantly, which is an acceptable resting state.
Build: Read the resolved placement from the positioner (Radix `--radix-popover-content-transform-origin`, Radix `data-side`, Floating UI `placement`) and map it to `transform-origin` on the edge facing the trigger. Enter with opacity and `scale()` starting at 0.9 (Emil's floor) to 0.97 (Emil's tooltip value), never 0. Duration 100 ms (NN/g simple feedback, research/02) to 180 ms (Emil: a 180 ms select "feels more responsive" than 400 ms), ease-out; exit shorter or fade-only. Use the app's own duration and easing tokens where they exist. Use CSS transitions with `@starting-style` so a fast close retargets mid-open.
Verify: Open the menu from a trigger at the bottom-right edge so it flips upward: it grows from the corner touching the trigger, and with reduced motion on it only fades.
Sources: https://emilkowal.ski/ui/7-practical-animation-tips · https://www.radix-ui.com/primitives/docs/components/popover · https://rauno.me/craft/interaction-design · research/01 O3 · loupe 24 r1#7, r3#7
Verified: 2026-12-20

### overlay.anchor-positioning · CSS anchor positioning with flip fallbacks
Tier: foundation · Grade: V · P2
Surfaces: menu, popover, tooltip
Platforms: web
Is: Tooltips, menus and popovers are tethered to their trigger in CSS (`anchor-name`, `position-anchor`, `position-area`) and flip at viewport edges through `position-try-fallbacks`, with no JS measuring loop.
Fit: Web apps that place floating UI with hand-written JS (getBoundingClientRect on scroll and resize) or ship a positioning library only for tooltips. Chrome: anchoring can tether top-layer popovers and dialogs to in-flow triggers so they scroll together, and the `flip-block` and `flip-inline` keywords cover the common edge cases.
Avoid: Apps whose Floating UI, Radix or React Aria positioning already works: the swap saves bytes, not behaviour, and loses the resolved side that arrows and origin-aware animation read. A CSS flip does not move `transform-origin`, because `@position-try` rules accept only position, inset, margin and size properties. Audiences on pinned older Safari or Firefox (managed enterprise fleets) unless the fallback is acceptable. Virtualised lists where the trigger unmounts while the popover is open. Anchoring creates no semantic relationship, so it never replaces aria wiring.
Fit-facts: origin, p.platforms, p.audience
Forms:
- css-anchor [none]: `position-area` plus `position-try-fallbacks: flip-block, flip-inline` inside `@supports (anchor-name: --a)`, with a static below-the-trigger placement outside it.
- library-kept [none]: keep the JS positioner and adopt only the `popover` attribute for top layer and light dismiss.
Costs: a11y 1.4.10 (a flipped popover stays inside a 320 px viewport), 1.3.1 (relationships still need aria-describedby, aria-controls or aria-details) · effort M · first-ship versions differ from the Baseline group, so older engines support part of the syntax
Conflicts: overlay.origin-aware
Support: anchor-positioning Baseline newly available since 2026-12-08 (Safari 2026-09-14, Chrome 2026-11-03, Firefox 2026-12-08 for the full feature group; Chrome's blog badges an earlier partial ship), checked 2026-12-20 on webstatus.dev; fallback: `@supports (anchor-name: --x)` gate with a static placement, or the OddBird polyfill, which Chrome calls incomplete and on older syntax.
Build: `anchor-name: --t-<id>` on each trigger (inline style when triggers are generated, since every anchor needs a unique name), `position-anchor` on the popover with `inset: auto` to undo the popover's default centring, `position-area: block-end span-inline-end`, `position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline`, `position-visibility: anchors-visible` so it hides when the trigger scrolls out of a sub-scroller, `max-height` from `anchor-size()` or the viewport. Gaps from the app's spacing tokens.
Verify: Open each popover with its trigger against the bottom and right viewport edges at 320 px wide: it flips to stay inside, and it hides when the trigger scrolls out of its scroller.
Sources: https://developer.chrome.com/blog/anchor-positioning-api · https://api.webstatus.dev/v1/features?q=anchor-positioning · research/02 M5.4
Verified: 2026-12-20

### overlay.invoker-commands · Declarative open and close with commandfor
Tier: foundation · Grade: V · P2
Surfaces: dialog, popover
Platforms: web
Is: Buttons open, close and toggle dialogs and popovers through the `commandfor` and `command` attributes instead of click handlers.
Fit: Server-rendered and low-JS pages (docs, marketing, HTMX, Rails or Django apps) where a dialog needs script only to open, and any popover trigger missing its expanded state: Chrome says the built-in commands supply the `aria-expanded` and `aria-details` equivalents. The button works before hydration, so a dialog clicked during load still opens.
Avoid: SPA components whose open state lives in a framework store (React state bound to `open`): the declarative close and the store disagree and the next render reopens it. Dialogs that must fetch data before they can open. Custom `--commands` used as a general event bus: they carry no built-in behaviour or semantics.
Fit-facts: p.platforms, p.purpose
Forms:
- declarative [none]: `<button commandfor="d" command="show-modal">`, `command="close"` inside the dialog, `toggle-popover` for popovers.
- custom-command [none]: `command="--refresh"` with one `command` event listener on the target, for actions other than open and close.
Costs: a11y 4.1.2 (built-ins expose state; custom commands expose none) · effort S
Support: invoker-commands Baseline newly available 2025-12-12 (Chrome 2025-04-01, Firefox 2025-10-14, Safari 2025-12-12), checked 2026-12-20 on webstatus.dev; fallback: when `'commandForElement' in HTMLButtonElement.prototype` is false, a click listener that calls `showModal()`, `close()` or `togglePopover()`; `popovertarget` covers popovers on older engines.
Build: Give each dialog an id and a label (`aria-labelledby`), set `commandfor` and `command` on the triggers, and delete the open and close click handlers. Keep state that the rest of the page needs in sync from the dialog's `close` and `toggle` events rather than from the button.
Verify: With JavaScript disabled, the trigger opens the dialog and its close button closes it; a screen reader announces the popover trigger as expanded while the popover is open.
Sources: https://developer.chrome.com/blog/command-and-commandfor · https://api.webstatus.dev/v1/features?q=invoker-commands · research/02 M5.2
Verified: 2026-12-20

### overlay.dialog-light-dismiss · Backdrop click closes read-only modals
Tier: feel · Grade: V · P2
Surfaces: dialog
Platforms: web
Is: A modal `<dialog>` closes when the backdrop is clicked as well as on Escape, through `closedby="any"`.
Fit: Read-only and single-choice modals (previews, lightboxes, pickers, information) where a click outside means "done", matching how popovers already behave. Chrome's guide gives the values (`any`, `closerequest` as the modal default, `none`) and keeps a visible close button as the alternative.
Avoid: Dialogs holding typed input or a multi-step form: one missed click on the backdrop discards work, so keep the `closerequest` default there or confirm discard in `cancel`. Destructive confirmations, where leaving must be an explicit choice. Phone layouts where the dialog fills almost the whole screen and the strip of backdrop is where a thumb rests. Dialogs whose inner menus or comboboxes use Escape without capturing it.
Fit-facts: confirm, p.input, p.traits
Forms:
- closedby-any [none]: `<dialog closedby="any">` on read-only and single-choice modals.
- guarded [none]: `closedby="closerequest"` plus a `cancel` handler that asks before discarding unsaved input.
Costs: a11y 2.1.1 (Escape and the visible close button stay), 2.4.3 (focus returns to the trigger) · effort S · a fallback listener for engines without closedby
Support: dialog-closedby Baseline newly available 2026-12-14 (Chrome 2025-03-04, Firefox 2025-07-22, Safari 2026-12-14), checked 2026-12-20 on webstatus.dev; fallback: when `'closedBy' in HTMLDialogElement.prototype` is false, a click listener on the dialog that ignores clicks whose target is inside the content and closes when the coordinates fall outside the dialog's rect.
Build: Open with `showModal()`. Keep padding on an inner wrapper so the dialog's own rect is the content edge the fallback tests against. Put close-time logic in `close` and `cancel` listeners, not in click handlers (Chrome's guide). Inner menus and comboboxes that use Escape handle it themselves and call `preventDefault()` on that keydown so it does not become the dialog's close request.
Verify: Click the backdrop of a read-only dialog: it closes and focus returns to the trigger; type into a form dialog and click the backdrop: nothing is lost.
Sources: https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/light-dismiss-a-dialog · https://api.webstatus.dev/v1/features?q=dialog-closedby · research/02 M5.3
Verified: 2026-12-20

### overlay.interest-hovercard · Interest-triggered preview cards
Tier: feel · Grade: V · P2
Surfaces: link.preview
Platforms: web, desktop
Is: A link or button opens a preview popover after a short hover or keyboard focus ("interest"), declared with `interestfor` and delayed with `interest-delay-start` and `interest-delay-end`.
Fit: Dense pointer-and-keyboard tools full of references where leaving the page is costly: user mentions, issue keys, linked records in tables, citations in docs. A preview answers "which one is this?" without a navigation. Chrome's guide notes interest also fires on focus, so keyboard users get the same preview.
Avoid: Touch-first products: there is no hover, and long-press belongs to the OS link menu. Anything the person must act on or read in full: Chrome's guide says previews "must not be the single way to access information". Lists where a pointer sweep crosses many triggers and cards flash. Rows already carrying tooltips on the same targets.
Fit-facts: hover_gated, count_in_container, p.input, p.platforms
Forms:
- hovercard [micro]: card opens after the start delay with a short fade, closes after the end delay.
- instant-card [none]: same timing, no fade. Used under reduced motion and once a card in the group is already open.
- link-only [none]: no preview; the destination carries the detail. The touch path and the fallback where no polyfill loads.
Costs: a11y 1.4.13 (dismissible with Escape, hoverable, persistent), 2.1.1 (focus opens it), no live-region announcement (Chrome guide) · effort M · polyfill on non-Chromium engines
Support: interest-invokers limited availability (Chrome and Edge 2026-06 only; no Firefox or Safari), checked 2026-12-20 on webstatus.dev; fallback: the `interestfor` npm polyfill loaded when `interestForElement` is missing on `HTMLButtonElement.prototype`, or the link-only form.
Build: `<a interestfor="card-id">` with the card as a `popover`, `interest-delay-start: 0.2s` and `interest-delay-end: 0.1s` (the values in Chrome's guide examples; tune to the app), positioned with the app's popover placement. Fetch preview data on interest, cache it, and show a fixed-size skeleton so the card does not resize. Keep focusable content inside the card reachable without closing it.
Verify: Tab to a mention: the card opens after the delay, Escape closes it without moving focus, the pointer can travel into the card without it closing, and on a phone the link simply navigates.
Sources: https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/interest-triggered-action-previews · https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html · https://api.webstatus.dev/v1/features?q=interestfor · research/02 M5.5
Verified: 2026-12-20

### overlay.toast-stack · Stacked toasts that expand on hover and focus
Tier: feel · Grade: S · P2
Surfaces: message.toast
Platforms: web
Is: Several toasts compress into a pile behind the newest and expand into a list on hover or keyboard focus, with their timers paused while expanded.
Fit: Products that legitimately emit bursts of low-stakes, self-evident confirmations (uploads finishing, background syncs, copied links) where separate toasts would cover content. Emil Kowalski's Sonner offsets each toast behind by 14 px and scales it down by 0.05 per index, and pauses timers on hover and when the tab is hidden.
Avoid: Errors, anything carrying an action, and the only record of an event: Primer says toasts "pose significant accessibility concerns and are not recommended", and Adrian Roselli advises to "accept toasts will be missed". Apps that only ever show one toast at a time, where a stack solves nothing. Dense tools where the answer is fewer toasts rather than a prettier pile (reject as better-removed and route through overlay.message-routing). Touch-only products, where hover expansion has no trigger.
Fit-facts: toast_count, toast_errors, p.register, p.input
Forms:
- stacked [micro]: pile with per-index offset and scale, expanding to a list on hover and focus.
- list [none]: newest on top, others listed in full with no scale and no motion. Used under reduced motion.
- status-region [none]: one persistent, dismissible message area instead of toasts (Roselli's "messages holder"). Used when toasts carry errors or actions.
Costs: a11y 2.2.1 (timers pause on hover and focus; toasts with actions never auto-dismiss), 4.1.3 (one always-mounted polite region), 2.1.1 (expand on focus), 2.5.7 (swipe-to-dismiss needs a close button), 2.3.3 · effort M
Build: Offset 14 px and scale `1 - 0.05 * index` (Emil); enter from `translateY(100%)` with `transform 400ms ease` (Emil, a deliberately soft value) or the app's own large-surface token; CSS transitions, not keyframes, so rapid toasts retarget (Emil); default life 4 s (Emil) for toasts without actions only (Carbon: toasts with actions persist until dismissed); pause on hover, focus-within and `document.hidden`; swipe dismiss on distance or velocity above 0.11 (Emil, found by trial and error); an `:after` bridge fills gaps so hover holds while expanded.
Verify: Fire five toasts in a second and Tab into the region: the stack expands, timers stop while focus is inside, each toast has a close button, and a screen reader hears each message once.
Sources: https://emilkowal.ski/ui/building-a-toast-component · https://primer.style/accessibility/toasts/ · https://adrianroselli.com/2020/01/defining-toast-messages.html · research/02 M5.6 · loupe 24 r2#6
Verified: 2026-12-20

### overlay.message-routing · A routing rule for feedback channels
Tier: flow · Grade: V · P1
Surfaces: message.banner, message.inline, message.toast
Platforms: web, ios, android, desktop
Is: A written rule sends each kind of feedback to one channel: field and section errors inline, product-wide state in a banner, blocking decisions in a modal, brief system confirmations in a toast, and nothing for self-evident success.
Fit: Any app with more than a handful of toast calls, or one that shows errors in toasts. Carbon defines the channels (inline messages persist until resolved, toasts with actions "persist until dismissed by user", "Don't use notifications that dismiss on a timer for critical or emergency messages"); NN/g: a toast "would be a bad way to implement an error message"; Primer recommends banners, dialogs, inline validation or no feedback in place of toasts.
Avoid: Tiny apps with a single kind of message, where a written rule is overhead and fixing the one bad message is enough. Moving every success into a banner: the rule's subtractive branch (no message when the result is visible) matters as much as the others. On Apple platforms there is no system toast, so the rule maps to inline state and alerts rather than importing a web toast.
Fit-facts: toast_count, toast_errors, error_retry, error_generic, p.traits
Forms:
- routed [none]: one notify API with kinds (field, section, page, system, critical) mapped to the app's inline, banner, toast and dialog components.
- inline-errors-only [none]: the minimum change: move errors out of toasts to the thing that failed, with a retry, and leave success toasts alone.
Costs: a11y 3.3.1 (errors identified in text where they happened), 4.1.3 (status and alert roles on always-mounted regions), 2.2.1 (no timed dismissal for errors or actions), 2.4.3 (focus to the first error on submit) · effort M · touches every call site; a lint rule keeps it from regressing
Present-when: toast_errors=0
Absent-when: toast_errors!=0
Build: One `notify(kind, message, options)` module; a lint rule against `toast.error(` and against toasts with actions plus a duration; inline errors with `aria-describedby` on the field and `role="alert"` on submit failure; a page-top banner that scrolls with content (Carbon) for product-wide state; a modal only for a decision that blocks work. Reuse the app's existing components.
Verify: Force a validation error and a server error on save: both appear next to what failed and stay until fixed, and no error exists only in a toast.
Sources: https://carbondesignsystem.com/patterns/notification-pattern/ · https://www.nngroup.com/articles/indicators-validations-notifications/ · https://primer.style/accessibility/toasts/ · research/03 X5 · research/02 Toasts
Verified: 2026-12-20

### overlay.sheet-detents · Bottom sheet with detents, grabber and real exits
Tier: feel · Grade: V · P2
Surfaces: sheet, sheet.drawer
Platforms: ios, android, web
Is: A bottom sheet rests at set heights (medium about half, large full), shows a grabber, tracks the finger and snaps or flicks between heights, and closes with a visible Close button and with Back.
Fit: Short contextual tasks on phones beside content that should stay in view: place details over a map, filters, share targets, pickers. HIG: medium is "about half of the fully expanded height", "consider supporting the medium detent to allow progressive disclosure", and a grabber "works with VoiceOver". Owner O27: close past about a third of the height or on a flick.
Avoid: Long forms, multi-step flows and content people navigate (HIG: "consider alternatives to sheets"; NN/g: not "for displaying lengthy content" or as page replacements). A sheet opened from a sheet (HIG: "Display only one sheet at a time"). Compose screens that need full height (HIG cites Mail and Messages). Desktop pointer layouts, where a dialog or side panel fits. Justifying it by thumb reach: NN/g calls that claim "largely incorrect".
Fit-facts: contained, p.platforms, p.input, p.core_verbs
Forms:
- native-detents [none]: iOS `UISheetPresentationController.detents` with medium and large and `prefersGrabberVisible`; the platform sheet on Android.
- web-drag-sheet [large]: finger-tracked sheet with snap points, damped past the top, a flick skips points or closes.
- fixed-sheet [none]: one height, Close button, Back dismisses. Used under reduced motion and when drag cannot be built well.
Costs: a11y 2.5.7 (a non-drag path: grabber tap cycles detents, Close button), 2.1.1, 2.4.3 (focus contained in a modal sheet and returned on close), 2.3.3 · effort L for the web drag form, S native · visualViewport handling for the on-screen keyboard and a history entry for Back
Conflicts: overlay.side-panel-over-modal
Build: Native sheet first. On the web: set `translateY` directly on the element during drag, not through a CSS variable (Emil); on release `transform 0.5s cubic-bezier(0.32, 0.72, 0, 1)` (Vaul, taken from Ionic) or the app's large-surface token; snap points in px where inputs must stay visible (Emil); close past about one third of the height (owner O27) or on velocity above about 0.5 px/ms (owner O27); start a drag only when the inner content's `scrollTop` is 0, with a 100 ms lock after reaching the top (Emil); ignore extra touches; handle touch and pen only (owner); `overscroll-behavior: contain` on the content (Vercel); keep the sheet above the keyboard from `visualViewport` resize.
Verify: On a phone, a grabber tap cycles medium and large, the Close button and the Back gesture both dismiss, a fast flick down closes, and scrolling the content back to the top does not close the sheet.
Sources: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/sheets.json · https://www.nngroup.com/articles/bottom-sheet/ · https://emilkowal.ski/ui/building-a-drawer-component · research/03 X76 · research/02 M5.7 · research/01 O27
Verified: 2026-12-20

### overlay.submenu-safe-triangle · Safe triangle for nested menus
Tier: feel · Grade: C · P2
Surfaces: menu.nested
Platforms: web, desktop
Is: While a submenu is open, pointer movement toward it, inside the triangle from the cursor to the submenu's near corners, keeps it open so a diagonal path to a submenu item works.
Fit: Pointer-driven nested menus and mega-menus on desktop. Linear: without it the path was an "upside down L" costing "a fraction to 1–2 seconds" per action; React Aria tests whether the pointer heads toward the submenu by angle with 15 degrees of tolerance; Floating UI ships the same idea as `safePolygon`.
Avoid: Touch and pen, where submenus open on tap (React Aria ignores those pointer types). Keyboard paths, where arrow keys open submenus and nothing needs predicting. Menus nested more than one level: HIG says "keep them to one level", so remove the depth before tuning the triangle. Hover-opened top navigation that would be simpler as click-to-open.
Fit-facts: count_in_container, p.input, p.platforms
Forms:
- intent-triangle [none]: the submenu stays open while the pointer moves toward it and closes on the second movement away.
- click-to-open [none]: submenus open on click and close on Escape or outside click; the fallback when the menu has one or two submenus and hover adds nothing.
Costs: a11y 1.4.13 (hover-opened submenu content stays while the pointer is over it and closes on Escape), 2.1.1 (arrow-key path) · effort S with a library, M by hand · pointer type must be checked so touch is exempt
Build: Prefer the library's version (Floating UI `safePolygon` with `buffer` 0.5 px default and `requireIntent: true`; React Aria and Radix menus include one). By hand: sample `pointermove` about every 16 ms (React Aria), take `atan2` of the movement delta, keep the submenu open while the angle lies between the angles to its top and bottom inside corners widened by 15 degrees (React Aria), require two consecutive misses before closing to tolerate tremor (React Aria), and skip touch and pen.
Verify: Open a submenu from the first item and move diagonally to its last item across the sibling items: it stays open; move straight down the parent menu instead: the submenu switches with the hovered item.
Sources: https://linear.app/now/invisible-details · https://react-aria.adobe.com/blog/creating-a-pointer-friendly-submenu-experience · https://floating-ui.com/docs/useHover · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/context-menus.json · research/02 M5.9
Verified: 2026-12-20

### overlay.side-panel-over-modal · Side panel for row detail
Tier: flow · Grade: V · P2
Surfaces: table.row-detail
Platforms: web, desktop
Requires: trait:records
Is: Opening a table row shows its detail in a non-modal panel beside the table instead of a modal, so neighbouring rows stay visible and can be stepped through.
Fit: Records people compare or work through in sequence: CRM, admin, issue triage, transaction review. NN/g: a modal "will cover adjacent records in the table and the user won't be able to reference or copy data from a similar record", while a non-modal panel still allows "access to the table data". HIG (macOS): "Use a panel instead of a sheet if people need to repeatedly provide input and observe results."
Avoid: Viewports narrower than table plus panel (open the record as its own page instead). Edits that are a focused task needing the full width, such as a long form or a document. Tables where rows are opened rarely, so the second layout mode costs more than it returns. Inline expanding rows as the alternative: NN/g notes people "don't tend to clean up after themselves" and lose sight of distant records.
Fit-facts: rows, state_in_url, p.frequency, p.traits
Forms:
- side-panel [none]: panel at the inline end, selected row highlighted, panel state in the URL.
- panel-slide [micro]: the panel slides in from its edge on first open only; switching rows swaps content without motion.
- full-route [none]: below the panel breakpoint the row opens as its own page.
Costs: a11y 2.4.3 (focus moves into the panel and Escape returns it to the row), 1.4.10 (reflow at 320 px uses the full-route form), 2.3.3 · effort M · two layout modes to maintain
Conflicts: nav.peek-split-view
Build: `<aside aria-label="…">` with no focus trap and no `inert` on the table; next and previous row keys (arrows or J and K where the app already uses them) update the panel without closing it; `?selected=<id>` in the URL so reload and links reopen it; slide duration 200 to 300 ms (NN/g's modal range, research/02) or the app's token; widths from the layout tokens.
Verify: Open a row and press the next-row key: the panel shows the next record, the table still scrolls, the URL changes, and a reload reopens the same record.
Sources: https://www.nngroup.com/articles/data-tables/ · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/sheets.json · research/03 X54
Verified: 2026-12-20

### overlay.speed-dial · Plus button that fans out into create actions
Tier: feel · Grade: S · P2
Surfaces: button.add
Platforms: android, web
Is: One floating + button opens a short list of labelled, related create actions, each arriving a stagger step after the previous, built as a real menu.
Fit: Phone apps with one create verb that has two to five kinds (note, checklist, photo note; expense, income, transfer) and a floating create button already in place. Owner O17. Android describes the FAB as promoting "a single, focused action", and a speed dial keeps that single entry point while naming the kinds.
Avoid: When one kind dominates: make the button do that and put the rest elsewhere. Desktop pointer layouts, where a split button or plain menu is closer and needs no reveal. More than about six actions. iOS, where a floating create button is not platform idiom. Keyboard-heavy tools, where a shortcut per kind beats a reveal. research/02 carries the discoverability caveat: actions behind a secondary reveal are hard to find (an inference from NN/g's swipe findings, not tested on speed dials).
Fit-facts: count_in_container, p.platforms, p.input, p.core_verbs
Forms:
- fan-out [micro]: labelled items fade and rise from the button one stagger step apart, the + turns to a close icon, a scrim dims the page.
- menu-instant [none]: the same menu appears at once. Used under reduced motion.
- extended-fab [none]: a labelled button for the dominant kind, with the other kinds in an overflow menu.
Costs: a11y 4.1.2 (button with `aria-haspopup="menu"` and `aria-expanded`), 2.1.1 (arrow keys and Escape), 2.5.8 (each item a full target), 2.3.3, visible text labels rather than icons alone · effort M
Build: Follow the APG menu-button pattern: Enter, Space or Down opens and focuses the first item, `role="menu"` and `menuitem` on the items, Escape closes and returns focus. Whole sequence within 300 ms (Emil's ceiling for UI motion), stagger step from the app's motion tokens. Items stack toward the content, never under the system gesture area.
Verify: Tab to the + button and press Enter: focus lands on the first labelled action, arrows move between actions, Escape closes and returns focus, and with reduced motion the items appear at once.
Sources: https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/ · https://developer.android.com/develop/ui/compose/components/fab · https://emilkowal.ski/ui/7-practical-animation-tips · research/01 O17 · research/02 Speed-dial
Verified: 2026-12-20

### overlay.selection-toolbar · Formatting toolbar anchored to the text selection
Tier: flow · Grade: S · P2
Surfaces: text.editable
Platforms: web, desktop
Is: Selecting text in an editor shows a small toolbar (format, link, comment) anchored to the selection's bounds, which follows the selection and hides when it collapses.
Fit: Rich-text and annotation products (documents, CMS, review tools that comment on text) where formatting or commenting on a selection is frequent and a fixed toolbar is far from the text or absent. Recording C3#8: "anchor = selection bounds".
Avoid: Touch devices: the OS edit menu appears above the selection and the two collide; HIG: "Prefer the system-provided edit menu" and avoid controls that duplicate it. Plain inputs and form fields. Editors that already show a fixed toolbar with the same commands. Keyboard-first writing tools where Markdown input and Cmd or Ctrl+B do the job; there the toolbar must never take focus while someone types.
Fit-facts: shortcut, p.input, p.platforms, p.core_verbs
Forms:
- floating-toolbar [micro]: appears above the selection with a short fade once the selection settles.
- instant [none]: appears with no fade. Used under reduced motion and for keyboard selections.
- below-selection [none]: on touch web, placed under the selection so the OS menu above it stays clear.
Costs: a11y 2.1.1 (a shortcut moves focus into the toolbar), 2.4.3 (Escape returns focus to the selection), 4.1.2 (`role="toolbar"` with arrow-key movement), 1.4.13 (stays while the selection exists, dismissible), 2.3.3 · effort M
Build: Listen to `selectionchange`, debounce, and show only after `pointerup` so it does not chase a drag; anchor to the first rect of `range.getClientRects()` (the bounding rect of a multi-line selection is too wide); position with the app's popover positioner using a virtual reference and flip below near the top edge; fade within the app's short duration token, under 300 ms (Emil); roving tabindex inside; do not move focus on show.
Verify: Select a word with the mouse and with Shift and the arrow keys: the toolbar appears over the selection without taking focus, the shortcut moves focus into it, Escape returns to the text, and on a phone it does not cover the system edit menu.
Sources: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/edit-menus.json · research/01 C3#8
Verified: 2026-12-20

### overlay.search-expand · Search button that unrolls into a field
Tier: feel · Grade: V · P2
Surfaces: search
Platforms: web, ios, android
Is: A compact search button unrolls in place into a full search field (or opens the command palette), with a clip and a move so the text never stretches, and focus lands in the field.
Fit: Toolbars where width is short and search is secondary. HIG: in a top toolbar search "appears as a toolbar button. When someone taps it, it animates into a search field". Owner O4; loupe adds that focus moves in, Escape collapses it and a clear button appears with text.
Avoid: Products where search is a main task (commerce, docs, mail): NN/g, "On homepages, search should be a type-in field and not a link", and replacing a link with a box raised search use by 91% on useit.com. Rows where widening would wrap or push neighbouring controls (owner). Command palettes opened by shortcut, which open instantly (frequency gate).
Fit-facts: shortcut, p.core_verbs, p.input, p.frequency
Forms:
- unroll [micro]: clip-path reveal from the icon side plus a small move of the icon, then the placeholder fades in.
- instant-field [none]: the field replaces the button at once. Used under reduced motion and when opened by shortcut.
- always-visible [none]: a full field in the layout. Used when search is a core verb.
Costs: a11y 2.4.3 (focus into the field; Escape returns it to the button), 4.1.2 (button `aria-expanded`, labelled field), 1.4.10 (no wrap at 320 px), 2.3.3 · effort S
Build: Animate a wrapper's `clip-path: inset(0 0 0 calc(100% - <button width>) round <radius>)` to `inset(0 round <radius>)` and the icon's `translateX`, never `width` or `scaleX`, which stretch text; under 300 ms (Emil), using the app's tokens; focus the input in the same frame it opens; show a clear button when the value is not empty; Escape clears first, then collapses.
Verify: Click the search button: the field opens with focus and accepts typing at once, Escape on an empty field collapses it and returns focus to the button, and at 320 px nothing beside it wraps.
Sources: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/search-fields.json · https://www.nngroup.com/articles/search-visible-and-simple/ · research/01 O4 · loupe 24 r3#8
Verified: 2026-12-20

### overlay.back-closes · Back closes the overlay
Tier: flow · Grade: R · P2
Surfaces: dialog, sheet
Platforms: web, android
Is: The browser Back button and the Android back gesture close an open full-screen overlay (sheet, lightbox, quick view, mobile filter panel) instead of leaving the page under it.
Fit: Overlays people perceive as a new view, mostly on phones. Baymard: 59% of e-commerce sites get at least one of four core Back expectations wrong, "37% of sites fail" the overlay expectation, and "users should always be exited from an overlay when clicking 'Back'", even when a close button exists. NN/g: support the phone's Back for bottom sheets.
Avoid: Small popovers, menus and tooltips: a history entry each spams the back stack. Multi-step flows inside a sheet, where Back means the previous step (HIG: the Back button "isn't intended to dismiss a sheet"). Implementations that push an entry on open but do not pop it when the overlay closes by its own button, leaving a dead Back press.
Fit-facts: state_in_url, p.platforms, p.input
Forms:
- history-entry [none]: push a history entry on open, close on `popstate`, and call `history.back()` when the overlay closes by its own control.
- close-watcher [none]: a modal `<dialog>` or a CloseWatcher, which Android's back closes in Chromium with no history entry; for overlays nobody needs to deep-link.
Costs: a11y 2.4.3 (focus returns to the trigger after Back) · effort S · router integration; a deep link that lands with the overlay open needs a sensible page beneath it
Support: closewatcher Baseline newly available 2026-12-14 (Chrome 2024-06-11, Firefox 2026-03-24, Safari 2026-12-14), checked 2026-12-20 on webstatus.dev; fallback: the history-entry form.
Build: On open, `history.pushState({overlay: id}, "")` (Baymard's method) or a router query param; on `popstate` without that state, close; on close by button, call `history.back()` only if this overlay pushed the entry; keep the page's scroll position untouched beneath.
Verify: Open the overlay on Android Chrome and iOS Safari and press or swipe Back: the overlay closes and the page keeps its scroll; open it again, close with its button, and press Back: the browser leaves the page in one step.
Sources: https://baymard.com/blog/back-button-expectations · https://www.nngroup.com/articles/bottom-sheet/ · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/sheets.json · https://api.webstatus.dev/v1/features?q=closewatcher · research/03 X61
Verified: 2026-12-20

### overlay.find-in-page-collapsed · Collapsed content stays findable
Tier: foundation · Grade: V · P2
Surfaces: disclosure, tabs
Platforms: web
Is: Text inside closed accordions and inactive tab panels is still matched by the browser's find in page, and the panel opens itself on a match.
Fit: Docs, FAQs, settings, policy and reference pages where people press Ctrl or Cmd+F. Chrome's guide: `hidden="until-found"` with a `beforematch` listener that "MUST" sync `aria-expanded`, and `<details>` text is searchable by default.
Avoid: Sensitive content (Chrome's guide). Panels rendered only when opened, which find cannot see: render them first. Containers hidden with `display: none` or `visibility: hidden`, which Chrome says breaks it permanently. Tab panels holding controls or data views rather than text, where opening a tab during find would change the page under the person.
Fit-facts: height_animated, p.traits, p.purpose
Forms:
- details [none]: native `<details>` and `<summary>`, with a shared `name` for exclusive accordions.
- until-found [none]: custom disclosures and tab panels with `hidden="until-found"` and a `beforematch` handler.
Costs: a11y 4.1.2 (`aria-expanded` synced on `beforematch`) · effort S
Support: hidden-until-found limited availability (Chrome 2022-05-24, Firefox 2026-02-24, no Safari) and details-name Baseline newly available 2024-09-03, checked 2026-12-20 on webstatus.dev; fallback: when `'onbeforematch' in HTMLElement.prototype` is false, remove the `hidden` attribute so the content shows (Chrome's guide).
Build: Put `hidden="until-found"` on the panel element itself and borders or padding on a child; in `beforematch`, set the trigger's `aria-expanded="true"` and the component's open state; for tabs, select the matching tab. Keep any height animation off the find-triggered open.
Verify: Press Ctrl or Cmd+F and search a phrase inside a closed panel: the browser finds it, the panel opens, and its trigger reports expanded.
Sources: https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/search-hidden-content · https://api.webstatus.dev/v1/features?q=hidden-until-found · research/02 M2.7
Verified: 2026-12-20

### overlay.toast-lifetime · Toast life set by its text, repeats counted
Tier: feel · Grade: V · P2
Surfaces: message.toast
Platforms: web, android, desktop
Is: A toast stays for a time that grows with the length of its text, stops its timer while hovered or focused, and when the same message fires again it updates the one on screen with a count instead of adding another.
Fit: Products with timed toasts of very different lengths under one fixed duration, or that fire the same toast repeatedly in a burst (research/01 D2#2, #4). Material: snackbars without actions "can auto-dismiss after 4–10 seconds", those with actions "should remain on the screen until the user takes an action", and an updated one "can immediately replace an outdated snackbar". Wix's library sets the default duration from the text, half a second per word with a 5 s floor; Canva defaults to 5 s with a 10 s maximum. Carbon: actionable notifications persist until dismissed.
Avoid: Errors and anything with an action on a timer at all (Atlassian: "Never use auto dismiss flags for any critical warning or error messages"): route them through overlay.message-routing. A toast as the only place the information lives: WCAG 2.2.1 treats a disappearing message as acceptable only when the information is available elsewhere. On the web, Material warns auto-dismissing snackbars are "inaccessible for people with low vision or who require additional time" unless there is inline feedback too. Counting repeats of messages that differ in what they refer to ("Saved A", "Saved B").
Fit-facts: toast_count, toast_errors, p.frequency
Forms:
- length-scaled [none]: half a second per word, never under 5 s (Wix) nor over 10 s (Canva, Material); actions and errors have no timer.
- counted-repeat [none]: a toast with the same key updates in place and shows a count ("Saved ×3"), restarting its timer. No design system we opened documents this form; it rests on the recording.
- replace [none]: a new toast replaces the old one (Material, Canva); for products that show one at a time.
Costs: a11y 2.2.1, 4.1.3 (a status role; a burst of repeats is announced once, not per increment), 2.2.3 · effort S
Build: Compute the duration from the rendered string, so translations get their own time. Pause on hover, on focus within and while the tab is hidden; resume with the remaining time, not a fresh timer. Key toasts by message and subject, and on a repeat update the count instead of mounting a new node; render the visible count outside the live region and re-announce the message once per burst, debounced. Keep a close control on every toast. Pair with notif.panel where missed toasts matter.
Verify: A 3-word toast leaves visibly sooner than a 16-word one; hovering either stops it leaving; triggering the same action three times shows one toast with a count of 3.
Sources: https://m3.material.io/components/snackbar/guidelines · https://wix.github.io/react-native-ui-lib/docs/components/incubator/Toast · https://www.canva.dev/docs/apps/design-guidelines/toasts/ · https://carbondesignsystem.com/components/notification/usage/ · https://atlassian.design/components/flag/usage · https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html · research/01 D2
Verified: 2026-12-25
