# Scroll and gesture
Contents: scroll.contain-inner, scroll.rubber-band-custom, scroll.snapped-state, scroll.css-carousel, scroll.pull-to-reveal, scroll.pull-to-refresh, gesture.tracking-1to1, gesture.drag-hygiene, gesture.hold-to-confirm, gesture.slide-to-confirm, gesture.keyboard-avoidance

### scroll.contain-inner · Contained inner scroll
Tier: foundation · Grade: V · P1
Surfaces: scroller.inner
Platforms: web
Is: Scroll containers inside the page (chat logs, dialogs, drawers, side panels, dropdown lists) stop scroll from chaining to the page when they hit their end, with `overscroll-behavior: contain`.
Fit: Any inner scroller that sits over or beside page content: reaching the end of a modal's list otherwise scrolls the page behind it, and a sideways overscroll in a horizontal list can fire the browser's back gesture (owner O26). Chrome's write-up: with `contain` on a chat box, "scrolls that start in the chatbox do not propagate out". Vercel: "Set overscroll-behavior: contain intentionally e.g., in modals/drawers."
Avoid: The page's root scroller: `contain` or `none` on `html` removes pull-to-refresh and, with `none`, the bounce and native swipe navigation people rely on (Vercel scopes root `none` to `(pointer: fine)`). Short inner regions in a long reading page (a code block, a table) where people expect the wheel to carry on to the page once the block ends: chaining is the right behavior there. Use `contain`, not `none`, on touch: `none` also kills the element's own bounce, which is the "frozen" feel the rubber-band pattern removes.
Fit-facts: contained, p.input, p.platforms
Forms:
- contain [none]: `overscroll-behavior: contain` on the inner scroller; chaining stops, the element keeps its own bounce.
- contain-inline [none]: `overscroll-behavior-x: contain` only, for horizontal rows inside a vertically scrolling page, so swipe-back stays off without blocking vertical page scroll.
Costs: a11y 2.1.1 (keyboard scrolling of the region still needs a focusable scroller, `tabindex="0"` where it has no focusable child) · effort S · applies only to scroll containers; on an `<iframe>` it must be set on the framed document's `html` and `body` (MDN)
Support: limited per webstatus (Chrome 144, Firefox 150, no Safari entry) and MDN, checked 2026-12-20 on webstatus.dev; the basic `contain` value has shipped far longer and the limited status likely reflects a newer sub-feature in the group (research/02 marks this unresolved); fallback: none needed, browsers without it simply chain.
Present-when: contained=true
Absent-when: contained=false
Build: `.dialog-body, .drawer-content, .chat-log, [role=listbox] { overscroll-behavior: contain }`. For a modal whose body should not scroll at all, an element with `overflow: hidden` counts as always at its boundary, so `contain` there blocks chaining (MDN). Do not reach for `body { overflow: hidden }` scroll locks where `contain` on the dialog suffices; those shift the layout when the scrollbar disappears.
Verify: Scroll a modal or drawer list to its end and keep scrolling with wheel and touch: the page behind does not move, and the list still bounces on iOS.
Sources: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overscroll-behavior · https://developer.chrome.com/blog/overscroll-behavior · https://vercel.com/design/guidelines · https://api.webstatus.dev/v1/features?q=overscroll-behavior · research/01 O26 · research/02 "Rubber-band and overscroll"
Verified: 2026-12-20

### scroll.rubber-band-custom · Rubber-band past bounds on custom drag surfaces
Tier: feel · Grade: V · P2
Surfaces: gesture.surface
Platforms: web
Is: An element the app drags itself (a drawer, a swipeable card, a pannable canvas, a bounded slider) keeps moving with growing resistance past its limit and springs back on release, instead of stopping dead.
Fit: Custom gesture surfaces on touch, where a hard stop at the limit reads as a frozen app. Apple's fluid-interfaces talk: rubber-banding is "softly indicating boundaries", and without it "you actually wouldn't know the difference between a frozen phone, and phone that's just at the top". Emil's drawer damps the drag past its top for the same reason. The owner gives Apple's curve (O24).
Avoid: Page and native scroll views: the browser and OS already bounce them, so never script page bounce (owner O24; loupe craft). Mouse-driven desktop panels, where a drag past the edge is usually a text selection, not a gesture. Precision controls where the value must stop exactly at the bound (a volume slider): show the bound, do not stretch past it.
Fit-facts: p.input, p.platforms, contained
Requires: input:touch
Forms:
- resistance [micro]: displacement past the bound follows the owner's curve and returns with a critically damped spring (no overshoot) on release.
- hard-stop [none]: the element clamps at its bound; for reduced motion and pointer-only products.
Costs: a11y 2.5.7 (the surface still needs a non-drag control), 2.3.3 (the spring back is motion) · effort S once a drag handler exists · tune `d` per surface; one constant for all surfaces feels wrong on some
Build: While dragging past the bound by `x` pixels, render offset `f(x) = (1 − 1 / (x × 0.55 / d + 1)) × d`, where `d` is the surface's dimension in the drag axis (owner O24, Apple's curve; it approaches `d` and never exceeds it). Write `transform` directly on the element each `pointermove` (Emil: a per-frame CSS variable lagged past about 20 children). On release, animate back with 100% damping, which Apple recommends as the starting point for elastic behaviours, over the app's own small-spatial token. Under reduced motion clamp instead.
Verify: Drag the surface past its limit: it keeps following the finger at a decreasing rate, never passes `d`, and returns without overshoot when released.
Sources: https://developer.apple.com/videos/play/wwdc2018/803/ · https://emilkowal.ski/ui/building-a-drawer-component · research/01 O24 · research/01 C3#5 · loupe reel 4#14
Verified: 2026-12-20

### scroll.snapped-state · Style the snapped item from CSS
Tier: feel · Grade: V · P2
Surfaces: scroller.carousel
Platforms: web
Is: In a scroll-snapping row, the item currently snapped is styled (full opacity, caption shown) and the others are muted, through `@container scroll-state(snapped: x)` instead of a scroll listener.
Fit: Snap carousels and pickers where people need to know which item is "current" (a plan picker, a date wheel, a testimonial row), and the app runs an IntersectionObserver or scroll handler just to set an active class. Chrome's example fades non-snapped testimonials to 25% opacity with `@container not scroll-state(snapped: x)`.
Avoid: Rows where every visible item is equally actionable (a product shelf): muting the neighbours hides choices. Muting so strong that the neighbours fail contrast: the dimmed items still hold text people read. Any product that needs the state in JS anyway (analytics, ARIA updates): use the `scrollsnapchange` event there, not two mechanisms.
Fit-facts: transition, p.input, p.register
Forms:
- dim-others [micro]: non-snapped items drop to a lower opacity with a short opacity transition.
- caption-on-snap [none]: only the snapped item shows its caption or controls; no motion.
- static [none]: no snapped styling; Firefox and Safari today, and reduced motion if the dim transition is the only change.
Costs: a11y 1.4.3 (dimmed items keep text contrast), 2.3.3 (only if the change is animated) · effort S · Chromium only, so the state must never be the only way to tell what is selected
Support: container-scroll-state-queries limited (Chrome/Edge 144 per webstatus; Chrome 133 per the Chrome blog), checked 2026-12-20 on webstatus.dev; fallback: all items full strength, or a JS `scrollsnapchange`/IntersectionObserver class.
Build: Scroller `scroll-snap-type: x mandatory`; each item `container-type: scroll-state; scroll-snap-align: center`; inside `@supports (container-type: scroll-state) { @container not scroll-state(snapped: x) { .card { opacity: .5 } } }`. Dim to 0.25 (Chrome's demo) only for decorative content; keep text-bearing items at a level that still passes 4.5:1, which usually means 0.6 or more. Transition opacity over the app's micro token.
Verify: In Chrome, scroll the row: only the centred item is full strength and nothing in the page's JS sets an active class; in Safari every item is readable.
Sources: https://developer.chrome.com/blog/css-scroll-state-queries · https://api.webstatus.dev/v1/features?q=scroll · research/02 M7.3
Verified: 2026-12-20

### scroll.css-carousel · Browser-built carousel controls
Tier: feel · Grade: V · P2
Surfaces: scroller.carousel
Platforms: web
Is: A scroll-snap row gets previous and next buttons and dot markers generated by the browser (`::scroll-button()`, `::scroll-marker`, `scroll-marker-group`), with focus and announcement handled natively, instead of a JS carousel library.
Fit: Carousels the person drives (image galleries, product media, onboarding cards) that today load a carousel script for buttons and dots. Chrome's announcement says the generated buttons are real buttons, markers announce like a tablist and keyboard navigation behaves like a focus group; each button scrolls "85% of a scroll area". Snap rows themselves are Baseline widely available, so the scroll works everywhere and only the controls are an enhancement. The buttons also satisfy WCAG 2.5.7, which names carousel forward and back buttons as the non-drag alternative.
Avoid: Auto-advancing carousels: NN/g found users "automatically assume that it might be an advertisement", and one user said "It keeps flashing too quickly"; WCAG 2.2.2 then needs a pause control. Carousels holding content most people need (hiding it behind the second frame). Products where most traffic is Safari or Firefox and the carousel's controls are essential: ship a JS fallback first.
Fit-facts: count_in_container, p.input, p.platforms
Forms:
- native-controls [none]: `::scroll-button(left|right)` and `::scroll-marker`; scrolling uses the browser's own smooth scroll.
- buttons-fallback [none]: plain `<button>`s that call `scrollBy` by 85% of `clientWidth` where the pseudo-elements are unsupported (feature-test with `CSS.supports('selector(::scroll-button(right))')`).
- swipe-only [none]: snap scrolling alone, with partly visible next item as the affordance; acceptable only with buttons or keyboard reach elsewhere (2.5.7).
Costs: a11y 2.5.7 (non-drag path), 2.2.2 (never auto-advance without pause), 2.1.1 · effort S · Chromium only for the generated controls, so the fallback is real work
Support: scroll-buttons and scroll-markers limited (Chrome/Edge 135), checked 2026-12-20 on webstatus.dev; scroll-snap widely available; fallback: buttons-fallback form.
Build: `.carousel { overflow-x: auto; scroll-snap-type: x mandatory; scroll-marker-group: after } .carousel > li { scroll-snap-align: center } .carousel::scroll-button(right) { content: "→" / "Next" } .carousel > li::scroll-marker { content: "" } .carousel > li::scroll-marker:target-current { background: var(--accent) }`. Give each button an accessible label through the `content` alt text. For one item per press add `scroll-snap-stop: always` (Chrome blog). Keep the row's own `overscroll-behavior-x: contain` (scroll.contain-inner). No timer.
Verify: In Chrome, the carousel has working Next and Previous buttons and markers reachable by keyboard with no carousel script loaded; in Safari, the fallback buttons work.
Sources: https://developer.chrome.com/blog/carousels-with-css · https://api.webstatus.dev/v1/features?q=scroll · https://www.nngroup.com/articles/auto-forwarding/ · https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html · research/02 M7.4 · research/02 "Carousels"
Verified: 2026-12-20

### scroll.pull-to-reveal · Pull to reveal a secondary control
Tier: feel · Grade: V · P2
Surfaces: search.secondary
Platforms: web, ios
Is: A secondary control (search, filters) sits just above the content's initial scroll position, revealed by pulling down a little, with a visible button that does the same.
Fit: Mobile list screens where search is secondary and the first screenful should be content (a mail list, a settings list). The MWG guide builds it in CSS: hidden element first in a snap container, `scroll-initial-target: nearest` on the content. iOS conditions people to look there for list search.
Avoid: Products where search is a main task: hide it and you add a step to the most common action (loupe craft: a collapsed search is for when "search is secondary"). Desktop and pointer users, who have no reason to pull a list. Any build without the visible button: the guide marks it mandatory to "give every pull to reveal action a visible button (or menu item) that performs the same action", and NN/g's swipe findings say hidden gestures are rarely discovered.
Fit-facts: p.input, p.platforms, p.core_verbs
Requires: input:touch
Forms:
- css-initial-target [none]: `scroll-initial-target: nearest` plus y scroll snap; the browser starts scrolled past the control.
- js-initial-scroll [none]: `scrollIntoView({ behavior: 'instant', block: 'start' })` on the content at load where the property is unsupported.
- always-visible [none]: the control is simply shown; the default for pointer layouts and when search is a core verb.
Costs: a11y 2.5.1, 2.5.8 (the visible button, 24 by 24 CSS px minimum), 2.4.3 (the property moves only the visual viewport, so focus is not moved; call `focus()` if keyboard users should start on the content) · effort S
Support: scroll-initial-target limited (Chrome/Edge 133), checked 2026-12-20 on webstatus.dev; fallback: js-initial-scroll form.
Conflicts: scroll.pull-to-refresh
Build: Container `overflow-y: auto; scroll-snap-type: y mandatory`; search block then content, both `scroll-snap-align: start`; content `scroll-initial-target: nearest`. Feature-test `CSS.supports('scroll-initial-target', 'nearest')` and run the JS fallback otherwise. Add a search icon button in the toolbar that scrolls to and focuses the field. Do not combine with a custom pull-to-refresh on the same scroller: both claim the same downward pull.
Verify: On a phone-sized viewport the list loads with the search field just out of view, a short pull reveals it, and a toolbar button reaches it without any gesture.
Sources: https://developer.chrome.com/docs/modern-web-guidance/guides/ui-atoms/pull-to-reveal · https://api.webstatus.dev/v1/features?q=scroll · https://www.nngroup.com/articles/contextual-swipe/ · research/02 M6.6
Verified: 2026-12-20

### scroll.pull-to-refresh · Pull to refresh, with refresh that does not need it
Tier: flow · Grade: V · P2
Surfaces: list.feed
Platforms: ios, android, web
Is: A feed or inbox refreshes when pulled down from the top, also refreshes itself in the background, and has a non-gesture refresh for people who cannot pull.
Fit: Feeds, inboxes and dashboards on touch devices whose content changes while the person is looking. Apple: "Don't make people responsible for initiating every update. Keep data fresh by updating it regularly." Android adds a refresh action to the overflow menu "so users who can't perform swipe gestures can trigger a manual update"; Microsoft's RefreshContainer "works only with touch, so we recommend that you also have a refresh button".
Avoid: Ordinary web pages: mobile browsers already reload the page on pull, so scripting a second one fights the browser (research/03 X78). Content that does not change in a session (docs, settings). Using pull as the only refresh path, which fails pointer, keyboard and switch users (WCAG 2.5.1 for the path gesture).
Fit-facts: contained, p.platforms, p.input, p.frequency
Requires: input:touch
Forms:
- native-control [micro]: `UIRefreshControl`/`.refreshable` on iOS, `PullToRefreshBox` or `SwipeRefreshLayout` on Android; the system indicator follows the pull.
- pwa-custom [micro]: in an installed PWA, `overscroll-behavior-y: contain` on the scroller to stop the browser reload, then a JS pull that tracks the finger 1:1 and refreshes past a threshold.
- auto-only [none]: no gesture; background revalidation plus a Refresh button or menu item. The pointer and reduced-motion form, and the right form for desktop web.
Costs: a11y 2.5.1 (a single-pointer Refresh control), 4.1.3 (announce "Updated" or new item counts in a status region), 2.3.3 · effort S native, M custom · a custom web pull must hand back to native scrolling cleanly when the list is not at the top
Conflicts: scroll.pull-to-reveal
Build: Native first. On web PWAs: disable the browser gesture with `overscroll-behavior-y: contain` (Chrome: "Turning off the pull-to-refresh action is a single line of CSS"), start the pull only when `scrollTop` is 0, track `pointermove` 1:1 with resistance (scroll.rubber-band-custom), and trigger past a threshold, then show the indicator until the request settles. Always pair with background refresh (`load.stale-while-revalidate`) and a Refresh item in a menu; Android suggests the overflow menu so it does not compete with the gesture.
Verify: Pull the list from the top on a phone: it refreshes once with a visible indicator; on desktop or with a keyboard, a Refresh control does the same; leave the screen open and new data arrives unprompted.
Sources: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/progress-indicators.json · https://developer.android.com/develop/ui/views/touch-and-input/swipe/add-swipe-interface · https://learn.microsoft.com/en-us/windows/apps/design/controls/pull-to-refresh · https://developer.chrome.com/blog/overscroll-behavior · https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html · research/03 X78
Verified: 2026-12-20

### gesture.tracking-1to1 · One-to-one tracking, animation only after release
Tier: feel · Grade: V · P2
Surfaces: gesture.surface
Platforms: web, ios, android
Is: During a drag, swipe or pinch the content follows the finger exactly from the first move, and animation runs only after release, starting from the finger's velocity.
Fit: Every custom gesture surface (sheets, swipe rows, pannable canvases, pinch-zoom images). Apple: "One-to-one tracking is extremely important. When swiping or dragging, the contents should stay attached to the gesture", keeping the grab point ("never use the center of the image as the dragging point") and handing the touch's velocity history to the release. Rauno: a card that animates only past a threshold gives "zero affordance or confidence that the card is even pinchable".
Avoid: Mouse drags in text-heavy desktop UIs where the same motion means selection. Gestures that would steal the browser's or OS's own (edge swipes for back): yield instead of tracking. Do not use it to justify a gesture with no button path.
Fit-facts: p.input, p.platforms, p.core_verbs
Requires: input:touch
Forms:
- direct-track [micro]: `transform` follows `pointermove` deltas with no easing; release animates to the projected rest point with a spring seeded by velocity.
- threshold-commit [micro]: tracking as above, but the action commits only on release past a distance or velocity threshold (destructive gestures commit on release, Rauno).
- button-path [none]: the same outcome from a button; required alongside, and the only path under reduced motion if the release animation is removed.
Costs: a11y 2.5.1, 2.5.7 (single-pointer, non-drag alternatives), 2.3.3 · effort M · a velocity tracker and projection are custom code on the web
Build: On `pointerdown` record the offset between pointer and element origin; on `pointermove` write `transform: translate3d(...)` directly (Emil: per-frame CSS variables lag past about 20 children); keep the last 50 to 100 ms of samples for velocity. On release, project the rest point from that velocity and a deceleration rate (Apple projects with `UIScrollView.DecelerationRate`) and choose the nearest snap point to the projected position, not the current one. Treat the first 10 pt of movement as hysteresis before deciding direction (Apple, "usually 10 points in iOS"). Durations of the settle from the app's own tokens.
Verify: Drag the surface slowly: it stays under the finger at the same grab point from the first pixel; flick it: it lands on the snap point in the flick's direction rather than the nearest one to where the finger lifted.
Sources: https://developer.apple.com/videos/play/wwdc2018/803/ · https://rauno.me/craft/interaction-design · https://emilkowal.ski/ui/building-a-drawer-component · research/02 M6.2
Verified: 2026-12-20

### gesture.drag-hygiene · Drag hygiene
Tier: foundation · Grade: C · P2
Surfaces: gesture.surface
Platforms: web
Is: While something is dragged, the pointer is captured, text selection is off, the dragged element is inert to clicks, and second touches are ignored until the first ends.
Fit: Any web drag interaction (reorder, slider, sheet, canvas pan): without capture the drag drops when the pointer leaves the element; without disabling selection, text highlights across the page; without ignoring extra touches, a second finger jumps the element. Vercel: "Disable text selection & apply inert (which prevents interaction) while an element is dragged". Emil's drawer ignores "additional touches until the initial touch is released". MDN: after `setPointerCapture`, events go to the element "even when your pointer moves outside of its boundaries".
Avoid: Native HTML drag and drop (`draggable`), which has its own model; mixing pointer capture into it causes double handling. Pinch gestures, which need the second touch. Do not leave `user-select: none` on permanently: people cannot copy text from the surface afterwards.
Fit-facts: p.input, p.platforms
Forms:
- pointer-capture [none]: capture on `pointerdown`, `user-select: none` and `inert` on the dragged element while dragging, all removed on `pointerup`/`pointercancel`.
Costs: a11y 2.5.7 (drag still needs a non-drag path), 2.1.1 (keyboard reorder or arrow-key nudge) · effort S
Build: `el.addEventListener('pointerdown', e => { if (active !== null) return; active = e.pointerId; el.setPointerCapture(e.pointerId); document.documentElement.style.userSelect = 'none'; el.inert = true })`; clear all three on `pointerup` and `pointercancel` for the same `pointerId`. Set `touch-action: none` (or `pan-y` for horizontal drags) on the handle so the browser does not scroll mid-drag. Click suppression after a drag: ignore the `click` that follows a drag beyond a few px.
Verify: Drag the item out past its container and back: it keeps following; no text gets selected; a second finger on touch does nothing; after release the element is clickable again.
Sources: https://vercel.com/design/guidelines · https://emilkowal.ski/ui/building-a-drawer-component · https://developer.mozilla.org/en-US/docs/Web/API/Element/setPointerCapture · research/02 M6.4
Verified: 2026-12-20

### gesture.hold-to-confirm · Hold to confirm, for the irreversible only
Tier: feel · Grade: S · P2
Surfaces: button.destructive
Platforms: web, ios, android
Is: A destructive button fires only after being held until a fill crosses it, and releasing early drains the fill back without acting.
Fit: Truly irreversible, severe actions on touch-first products (wiping a device, deleting an account's data where nothing can be restored) where a dialog would be clicked through. The owner (O6) and the reels (loupe r3#2, recording C3#7, "hold 1.2 s, early release cancels") present it as safer deletes. NN/g supports guarding these, not routine ones: "Use a confirmation dialog before committing to actions with serious consequences."
Avoid: Anything reversible: NN/g's case is undo ("go to great lengths to provide undo"), so undo beats any guard there. Routine deletes in daily tools, where the hold becomes friction every time. Keyboard and switch-device users unless there is a path with no timing: WCAG 2.1.1 forbids requiring keys held "for an extended period". People with tremors, who release early (owner O6). A click that silently does nothing teaches people the button is broken.
Fit-facts: confirm, restore_path, p.input, p.frequency
Forms:
- hold-fill [micro]: press and hold for the set time while a fill crosses the button; release drains it; completion fires the action.
- click-confirm [none]: a plain click or Enter opens a standard confirmation dialog that names the object; the required keyboard and assistive-technology path, and the reduced-motion form.
Costs: a11y 2.1.1 (no timed keypress required), 2.2.1 (the hold is a time limit set by the content), 2.5.1 not triggered (a hold is not a path gesture), 4.1.3 (announce progress and result) · effort M · no undo, so it does not replace a restorable delete
Conflicts: undo.instead-of-confirm, gesture.slide-to-confirm
Build: `pointerdown` starts a timer and a `transform: scaleX()` fill (scale, not width, to stay off layout) across the button; `pointerup`, `pointerleave` or `pointercancel` reverse it at about twice the speed. Hold 1.2 s (recording C3#7) as the upper end; shorter holds lose the guard. Keyboard `Enter`/`Space` and assistive activation (`click` without a preceding `pointerdown`) open the confirm dialog instead. Label states in text ("Hold to delete", "Deleting…", "Deleted") and announce them via a status region. Fill colour from the app's danger token.
Verify: Hold for less than the set time: nothing happens and the fill drains; press Enter on the focused button: a confirmation dialog opens; hold to completion: the action fires and "Deleted" is announced.
Sources: https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html · https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html · https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html · https://www.nngroup.com/articles/confirmation-dialog/ · research/01 O6 · research/01 C3#7 · loupe reel 3#2 · research/02 "Hold/slide to confirm"
Verified: 2026-12-20

### gesture.slide-to-confirm · Slide to confirm
Tier: feel · Grade: S · P2
Surfaces: button.destructive
Platforms: ios, android, web
Is: A handle must be dragged to the end of a track to commit an action, snapping back if released early.
Fit: Touch-only moments where an accidental tap in a pocket or a glove would be costly and the person has one hand free (confirming a payment at a kiosk, ending a live session, unlocking). The owner keeps it with hold-to-confirm's costs (O7); the drag direction makes intent hard to fake by a stray tap.
Avoid: Pointer and keyboard products: WCAG 2.5.7 requires every drag to work "by a single pointer without dragging", and the alternative "can't exclusively rely on a path-based gesture". Reversible actions, where undo wins (NN/g). Anywhere the gesture competes with a horizontal swipe for back or a swipe row (NN/g contextual swipe). Fine-motor impairments, where completing a path is the hard part.
Fit-facts: confirm, restore_path, p.input, p.platforms
Requires: input:touch
Forms:
- slide-track [micro]: the handle follows the finger 1:1 along the track, commits only on release past the end, springs back otherwise.
- tap-confirm [none]: a button that opens a confirmation (or a second tap on the handle that asks "Confirm?"); the mandatory single-pointer path, the keyboard path and the reduced-motion form.
Costs: a11y 2.5.7 and 2.5.1 (single-pointer non-drag alternative), 2.1.1 (keyboard path), 4.1.3 · effort M · two paths to keep in sync
Conflicts: undo.instead-of-confirm, gesture.hold-to-confirm
Build: Track with a native `<input type="range">` underneath for semantics and keyboard (arrow keys to the end then Enter), or a button role with the slide as decoration; pointer drag with capture (gesture.drag-hygiene), commit on release at 90% to 100% of the track, spring back over the app's small-spatial token otherwise. A plain button beside or inside the track opens a confirmation for non-touch input.
Verify: Complete the action three ways: by sliding on touch, by keyboard alone, and by a single click with no drag; release early and the handle returns with nothing committed.
Sources: https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html · https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html · https://www.nngroup.com/articles/confirmation-dialog/ · https://www.nngroup.com/articles/contextual-swipe/ · research/01 O7 · research/02 "Hold/slide to confirm"
Verified: 2026-12-20

### gesture.keyboard-avoidance · Keep the focused field and its action above the keyboard
Tier: foundation · Grade: V · P2
Surfaces: input.mobile
Platforms: web, ios, android
Is: When the on-screen keyboard opens, the focused field and its submit or primary action stay visible instead of being covered.
Fit: Chat composers, bottom-anchored forms, search sheets and login screens on phones. On the web the defaults differ: Chrome 108+ on Android and Safari on iOS resize only the visual viewport, so `position: fixed; bottom: 0` bars sit under the keyboard, while Firefox resizes both. Apple: use the keyboard layout guide "to keep important parts of your interface visible while the virtual keyboard is onscreen". Compose: `imePadding()` on the content.
Avoid: Desktop and tablet-with-hardware-keyboard layouts where there is no on-screen keyboard. Re-laying out the whole page on every keyboard frame when only one bar needs to move. Pages whose inputs sit high on the screen; the browser's own scroll-into-view already handles those.
Fit-facts: p.platforms, p.input, sticky
Requires: input:touch
Forms:
- resizes-content [none]: `<meta name="viewport" content="..., interactive-widget=resizes-content">` so the layout viewport shrinks and bottom bars lift (Chrome and Firefox on Android; not Chrome on iOS).
- visual-viewport [none]: read `visualViewport.height` and `offsetTop` on `resize`/`scroll` and offset the fixed bar by `innerHeight − visualViewport.height`; the cross-browser web form.
- native-insets [none]: iOS `UIKeyboardLayoutGuide` (SwiftUI handles safe area for the keyboard), Android Compose `imePadding()` with edge-to-edge and `imeNestedScroll()` on lists.
Costs: a11y 1.4.10 (content must not be lost at small heights), 2.4.11 (focus not obscured, AA) · effort S to M · keyboard geometry differs per browser and per keyboard (floating, split), so test on real devices
Support: interactive-widget has no webstatus.dev entry (checked 2026-12-20); Chrome supports it since 108 per developer.chrome.com, Chrome on iOS does not; VirtualKeyboard API (`env(keyboard-inset-height)`) is experimental and limited per MDN; fallback: visual-viewport form.
Build: Prefer `interactive-widget=resizes-content` and `dvh`-based layouts where the platform honours it; otherwise listen to `visualViewport` `resize` and set `bottom` or a `translateY` on the composer to `max(innerHeight − visualViewport.height − visualViewport.offsetTop, 0)` (research/02 M5.7 records the same expression from Emil's drawer). Scroll the focused input into view after the resize settles, not on focus. Where `navigator.virtualKeyboard` exists, `overlaysContent = true` and a grid row of `env(keyboard-inset-height, 0px)` is the cleanest form.
Verify: On an iPhone and an Android phone, focus the lowest field and the chat composer: the field, the caret and the send or submit button stay visible above the keyboard, and nothing jumps when the keyboard closes.
Sources: https://developer.chrome.com/blog/viewport-resize-behavior · https://developer.mozilla.org/en-US/docs/Web/API/VisualViewport · https://developer.mozilla.org/en-US/docs/Web/API/VirtualKeyboard_API · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/virtual-keyboards.json · https://developer.android.com/develop/ui/compose/system/keyboard-animations · research/03 X80 · research/02 M5.7
Verified: 2026-12-20
