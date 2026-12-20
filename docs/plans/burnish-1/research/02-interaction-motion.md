UI/UX PATTERN CORPUS EXPANSION (researched 2026-12-20)

How to read this
- Entry format: Name: definition. BUILD / FITS / AVOID / COSTS / GRADE / SRC.
- Grades: R = research-backed, V = platform-vendor guidance, C = practitioner craft consensus (2+ independent authors), S = single-author opinion, T = trend.
- "Baseline" values come from the webstatus.dev API, queried today. Its browser versions mark when the whole feature group completed, so they can be later than the first-ship versions in Chrome blog posts. Where the two disagree I give both.
- Every numeric value was read in the cited source. "Secondary" means I only saw it in a search summary or a third-party page.
- MWG = Chrome "Modern Web Guidance" guides, base URL https://developer.chrome.com/docs/modern-web-guidance/guides/ . The catalog (200+ guides, with fallbacks and a11y notes per guide) is at https://developer.chrome.com/docs/modern-web-guidance/guides.md.txt and is the best single machine-readable source for the skill to mine further. I opened 12 of its guides.

Sources I could not open (do not treat as verified)
- viget.com skeleton study (HTTP 429)
- m3.material.io motion blog and Apple HIG "Playing haptics" (JS-rendered, body empty)
- WWDC session pages (search snippets only)
- Harrison progress-bar papers (search summaries only)
- Rauno's "Devouring Details" (not attempted, paid)
- Baymard's full research article (blog version opened instead)

====================================================================
1. FEEDBACK AND STATE CHANGE
====================================================================

1.1 Tooltip warm-up: the first tooltip in a group waits; once one is open, neighbours open instantly with no animation.
BUILD: transition transform/opacity 0.125s ease-out from scale(0.97); a `data-instant` state sets transition-duration 0ms (Base UI/Radix expose this).
FITS: toolbars, icon rows, dense desktop apps. AVOID: touch-only UI.
COSTS: none beyond the tooltip's own (WCAG 1.4.13 hover content).
GRADE: C (Emil Kowalski, Vercel).
SRC: https://emilkowal.ski/ui/7-practical-animation-tips ; https://vercel.com/design/guidelines

1.2 Blur-masked crossfade: when two states swap in place (icon, label) and a plain crossfade looks wrong, add a small blur during the swap.
BUILD: `filter: blur(2px)` during the crossfade (Emil); icon swaps animate opacity + scale + blur (Jakub).
FITS: icon-swap buttons, label swaps. AVOID: large areas.
COSTS: Rauno warns large blur values are slow. A WCAG erratum means blur is no longer excluded from "motion animation" (2.3.3, AAA), so gate it under reduced motion.
GRADE: C.
SRC: emilkowal.ski (above); https://jakub.kr/writing/details-that-make-interfaces-feel-better ; https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html

1.3 Text morph / partial-sentence update: when a label changes between related strings ("Continue" to "Confirm"), shared letters stay and only the differing part animates. In sentences, only the changing fragment updates.
BUILD: no values given in the source.
FITS: multi-step flows, step buttons, counters inside buttons. AVOID: unrelated strings, high-frequency changes.
COSTS: keep one stable accessible name per state; per-letter spans must be aria-hidden with a real text alternative (my inference, not in source).
GRADE: S (Benji Taylor, Family).
SRC: https://benji.org/family-values

1.4 Anti-flicker loading guard: delay showing a spinner or skeleton, then keep it up for a minimum time once shown.
BUILD: show-delay about 150–300 ms; minimum visible about 300–500 ms; the button keeps its original label while loading. React Suspense does this already.
FITS: any async action with variable latency. AVOID: none.
COSTS: none. NN/g agrees: under 1 s no indicator is needed, and flashing placeholders make users feel they can't keep up.
GRADE: C + R-adjacent (Vercel, NN/g).
SRC: https://vercel.com/design/guidelines ; https://www.nngroup.com/articles/skeleton-screens/

1.5 Optimistic update with rollback: the UI applies the change immediately, reconciles with the server, and on failure shows an error and rolls back or offers Undo.
BUILD: Vercel's mutation budget is POST/PATCH/DELETE under 500 ms.
FITS: likes, toggles, reorder, edits where failure is rare and reversible. AVOID: payments, irreversible or externally visible actions.
COSTS: a false success if rollback feedback is missed; announce failures with polite aria-live.
GRADE: C (Vercel, Rauno). I found no empirical study.
SRC: vercel.com/design/guidelines ; https://interfaces.rauno.me/

1.6 Undo instead of confirm: routine destructive actions run at once with a prominent Undo; dialogs are kept for severe, irreversible ones.
BUILD: dialog buttons name outcomes ("Delete file" / "Keep file"); no default Yes; typed confirmation only for the most dangerous cases.
FITS: lists, mail, repetitive deletes. AVOID: money and truly irreversible actions.
COSTS: an Undo toast must meet timing and status rules (see Counter-evidence, toasts).
GRADE: R-adjacent (NN/g guidance from usability testing).
SRC: https://www.nngroup.com/articles/confirmation-dialog/ ; https://www.nngroup.com/articles/contextual-swipe/

1.7 Frequency gate: the more often an action occurs, the less it animates. Keyboard-initiated and many-times-a-day actions get none.
BUILD: Emil says never animate keyboard actions and gives 180 ms vs 400 ms as responsive vs slow. Rauno says no animation on context menus, list add/delete, or trivial hovers. NN/g says frequent means "more subtle and shorter".
FITS: every product. The audit should classify each animation by its trigger frequency.
COSTS: none.
GRADE: C + V (three independent sources plus NN/g).
SRC: https://emilkowal.ski/ui/you-dont-need-animations ; https://rauno.me/craft/interaction-design ; https://www.nngroup.com/articles/animation-duration/

1.8 Softer exits: exits move less and run shorter than entrances.
BUILD: Jakub: instead of a full slide-out, x to -70% plus opacity 0 plus blur(4px), spring duration 0.45, bounce 0 (Motion). NN/g: a popup takes 300 ms in and 200–250 ms out.
FITS: toasts, panels, list items.
COSTS: reduced-motion variant.
GRADE: C.
SRC: jakub.kr ; nngroup.com/articles/animation-duration/

1.9 Chunked stagger entrance: a block enters as 2–4 semantic chunks (title, description, actions), not as one slab.
BUILD: Jakub: from translateY(8px) blur(8px) opacity 0, 900 ms cubic-bezier(0.25,0.1,0.25,1), about 200 ms apart. MWG: `animation-delay: calc(sibling-index() * 0.1s)`, 0.4 s, `animation: none` under reduced motion, `@supports` with a literal value.
FITS: first load of a hero or empty state, run once. AVOID: repeated views, data tables, anything seen daily (1.7).
COSTS: sibling-index() is Baseline newly available 2026-08-18. 900 ms breaks every "under 300 ms" rule, so it is marketing-only.
GRADE: S for values; V for technique.
SRC: jakub.kr ; MWG ui-behaviors/dynamic-sibling-animations

1.10 Travelling status: after an action is confirmed, its pending indicator moves to where the status will live (Family's spinner flies into the Activity tab).
BUILD: no values in source.
FITS: async jobs with a persistent status location (uploads, deploys, transactions). AVOID: where there is no such destination.
GRADE: S.
SRC: benji.org/family-values

1.11 Theme switch without transitions: switching light/dark changes instantly instead of cross-fading every element at once.
BUILD: disable transitions and animations for the duration of the theme change.
GRADE: S (Rauno).
SRC: interfaces.rauno.me

1.12 Rare-moment delight: confetti, sound and easter eggs only at rare milestones (Family: confetti on wallet backup; trash sound).
BUILD: none. Rule from Emil: delight alone justifies an animation only if users rarely see it.
AVOID: any repeated action.
COSTS: WCAG 2.3.3; M3 research found a strong minority prefers calmer designs.
GRADE: C.
SRC: benji.org/family-values ; emilkowal.ski/ui/you-dont-need-animations

1.13 Two-family spring scheme: "spatial" springs (position, size, shape; may overshoot) are separate from "effects" springs (colour, opacity; never overshoot), each in fast/default/slow.
BUILD (secondary sources; the official page did not render):
- Expressive spatial, damping/stiffness: 0.6/800 fast, 0.8/380 default, 0.8/200 slow.
- Standard spatial: 0.9 with 1400/700/300.
- Effects: damping 1.0 with 3800/1600/800.
- One Flutter package lists 0.73/380 for the default, a conflict.
FITS: Android/Compose; consumer apps. AVOID: banking and established-pattern UIs (Google's own caution).
COSTS: expressive settle is longer (420 ms vs 229 ms for fast-spatial, secondary).
GRADE: V, but values unconfirmed against the primary.
SRC: https://m3.material.io/blog/m3-expressive-motion-theming (not readable); https://m3e.kyralabs.dev/foundations/motion/ and https://www.materialpalette.com/motion (search-level)

1.14 CSS springs via linear(): spring and bounce easing in plain CSS transitions.
BUILD: about 50 points give a convincing spring. Store it in a custom property with a cubic-bezier fallback, overridden inside `@supports (animation-timing-function: linear(0, 1))`. Wrap it in `prefers-reduced-motion: no-preference`. Three 75-point springs cost about 1.3 kB gzipped.
FITS: toggles, sheets, drag releases. AVOID: where interruption matters; an interrupted CSS transition shortens and feels tighter than a real JS spring.
COSTS: Baseline widely available (since 2023-12).
GRADE: C + V. MWG has a "physics-based-easing" guide I did not open.
SRC: https://www.joshwcomeau.com/animation/linear-timing-function/

====================================================================
2. NAVIGATION AND TRANSITIONS
====================================================================

2.1 Cross-document view transitions: multi-page navigations animate without a SPA router.
BUILD: `@view-transition { navigation: auto; }` on both pages; same-origin only.
FITS: MPAs, content sites, server-rendered apps. AVOID: slow pages, where the transition waits on the new page.
COSTS: Baseline newly available 2026-12-08 (Chrome 126, Safari 18.2, Firefox 162), so this is very recent in Firefox. Needs a reduced-motion rule.
GRADE: V.
SRC: https://developer.chrome.com/blog/view-transitions-in-2025 ; MWG ui-behaviors/cross-document-transitions (not opened)

2.2 Directional transitions by type: forward slides one way, back the other; tab content slides toward the tapped tab.
BUILD:
- `document.startViewTransition({update, types:['forward']})`
- `html:active-view-transition-type(forward)::view-transition-old(root)` to choose keyframes
- group animation `0.4s ease-in-out both`
- `animation: none !important` under reduced motion
- feature-detect `document.startViewTransition`
FITS: drill-down navigation, wizards, tabs. AVOID: non-hierarchical jumps.
COSTS: view transitions are Baseline newly 2025-10-14; `:active-view-transition` is newly 2026-01-13.
GRADE: V. Family uses the same idea for tabs (S).
SRC: MWG ui-behaviors/directional-navigation-transitions ; benji.org/family-values

2.3 Element-scoped view transitions: a transition runs on one subtree while the rest of the page stays interactive.
BUILD: `element.startViewTransition(cb)`, falling back to `document.startViewTransition`, then to a plain update.
FITS: list reorder, card expand, anything local.
COSTS: the Chrome blog lists Chrome 147; no Firefox or Safari; I found no webstatus entry. Document-level transitions block pointer events page-wide for their duration.
GRADE: V, progressive enhancement only.
SRC: developer.chrome.com/blog/view-transitions-in-2025 ; MWG ui-behaviors/dynamic-sort

2.4 Predictive back preview (Android): during the back swipe the current surface shrinks to preview the destination; release commits or cancels.
BUILD:
- exit scale 100% to 90%; enter scale 110% to 100%
- fade-through at the 35% progress threshold
- interpolator (.1,.1,0,1)
- shared-element variant: 8 dp edge margin, x-shift ((screen width/20) − 8) dp
- feed progress through STANDARD_DECELERATE / PathInterpolator(0,0,0,1)
- on cancel, undo state changes
FITS: any Android app with custom transitions. AVOID: implying that back dismisses in the swipe direction.
COSTS: needs edge-to-edge; the shared-element version does not work with Navigation Compose or FragmentManager, per the page.
GRADE: V.
SRC: https://developer.android.com/design/ui/mobile/guides/patterns/predictive-back

2.5 Intent prerender: the next page is prerendered when the user shows intent, so navigation is instant.
BUILD: Speculation Rules `eagerness: moderate` fires after a 200 ms hover or on pointerdown (desktop), or 500 ms after scroll stops (mobile viewport heuristics). `conservative` fires on pointer/touch down. Limits are 2 prerenders FIFO for moderate and conservative. Exclude state-changing URLs such as /logout.
FITS: content and commerce MPAs with predictable next clicks. AVOID: pages with side effects on GET, heavy pages, analytics that count prerenders.
COSTS: Chrome skips it under Save-Data, energy saver with low battery, or low memory. webstatus: limited availability (Chrome 109, Safari 27.3 just shipped 2026-12-14, no Firefox).
GRADE: V.
SRC: https://developer.chrome.com/docs/web-platform/prerender-pages ; https://developer.chrome.com/docs/web-platform/implementing-speculation-rules

2.6 URL is the state: filters, tabs, pagination, expanded panels and scroll position survive share, refresh and Back/Forward.
BUILD: persist state in the URL (Vercel names nuqs); restore scroll on Back/Forward; use real `<a>` so Cmd/middle-click works.
FITS: every web app. Commonly missing in SPA dashboards.
COSTS: none. NN/g lists position loss on Back as a core infinite-scroll failure.
GRADE: C + R-adjacent.
SRC: vercel.com/design/guidelines ; https://www.nngroup.com/articles/infinite-scrolling-tips/

2.7 Find-in-page-friendly collapsed content: text inside closed accordions or tabs is still found by browser find and opens itself.
BUILD: `hidden="until-found"` plus a `beforematch` listener to sync aria-expanded; never combine with display:none. Prefer `<details>`, and use a shared `name` for exclusive accordions.
FITS: docs, FAQs, settings. AVOID: sensitive data.
COSTS: hidden-until-found is limited (Chrome 102, Firefox 148, no Safari). `<details name>` is Baseline newly 2024-09-03.
GRADE: V.
SRC: MWG ui-behaviors/search-hidden-content

2.8 iOS zoom navigation transition: a tapped cell zooms into its detail view and can be interactively dragged back (iOS 18+).
BUILD: SwiftUI `matchedTransitionSource` on the source and `navigationTransition(.zoom)` on the destination, with matching id and namespace (third-party guide).
COSTS: several Apple developer-forum threads report the source view disappearing or glitching when the transition is interrupted by swipe-back, including on iOS 26.
GRADE: V, with known defects. I did not open Apple's own docs.
SRC: https://developer.apple.com/forums/thread/796805 ; https://developer.apple.com/forums/thread/810944 ; https://developer.apple.com/documentation/swiftui/view/navigationtransition(_:)

2.9 Shared elements in React Native: Reanimated 4.8+ enables shared element transitions by default (Fabric only), but the docs still call the feature experimental and not recommended for production.
GRADE: V, conflicting status, search-level.
SRC: https://docs.swmansion.com/react-native-reanimated/docs/shared-element-transitions/overview/

====================================================================
3. LISTS, TABLES, DATA DENSITY
====================================================================

3.1 Stateful reorder on sort or filter: rows glide to their new positions and keep focus, scroll and media state.
BUILD:
- Move existing nodes with `container.moveBefore(node, null)` (fallback `append`); never rebuild with innerHTML.
- `view-transition-name: match-element` on items.
- Announce once through a pre-existing visually hidden `role="status"` ("Sorted by price, low to high, 24 items").
- Keep focus on the trigger; DOM order equals visual order.
- Skip the animation above a few hundred items; virtualize above about a thousand.
COSTS: match-element is in Chrome 137, Safari 18.4, Firefox 144 (blog). I found no webstatus entry for moveBefore.
GRADE: V.
SRC: MWG ui-behaviors/dynamic-sort ; MWG ui-behaviors/move-dom-element-without-losing-state

3.2 No dead zones in lists: adjacent rows or menu items have no unclickable gap, and hover does not drop when crossing spacing.
BUILD: enlarge padding instead of using margins or gaps (Rauno). For stacked floating items, fill gaps with an `::after` pseudo-element (Sonner). Label and checkbox share one hit target (Vercel).
GRADE: C.
SRC: interfaces.rauno.me ; https://emilkowal.ski/ui/building-a-toast-component ; vercel.com/design/guidelines

3.3 Tabular figures for changing numbers: digits keep equal width in tables, timers and counters so values don't jitter.
BUILD: `font-variant-numeric: tabular-nums`. In some fonts (Inter) this changes the numeral design.
GRADE: C (Vercel, Rauno, Jakub).

3.4 Off-screen rendering skip: long lists skip layout and paint for off-screen rows.
BUILD: virtualize (Vercel names virtua) or `content-visibility: auto`.
COSTS: virtualization breaks find-in-page and can break screen-reader list semantics (my note, not sourced).
GRADE: V/C.
SRC: vercel.com/design/guidelines

3.5 Scrubbing value feedback: when scrubbing a chart or stepping a value, a small indicator flips direction with the value (Family's price arrow).
GRADE: S.
SRC: benji.org/family-values

====================================================================
4. FORMS AND INPUT
====================================================================

4.1 Validation timing triad: validate on blur, clear the error on the keystroke that fixes it, and confirm valid fields.
BUILD: validate on blur; fixed-length fields (ZIP, card, CVC) can validate at full length; errors live-update per keystroke; show positive checkmarks.
FITS: checkout, signup. AVOID: flagging while the user is still typing ("premature validation" frustrated test participants).
COSTS: errors need polite aria-live. 31% of benchmarked sites have no inline validation (the same article also says 32%).
GRADE: R (Baymard usability testing and benchmark).
SRC: https://baymard.com/blog/inline-form-validation

4.2 Submit stays enabled: the button is never pre-disabled; pressing it surfaces validation and focuses the first error; it disables only once the request starts.
BUILD: on submit, disable, show a spinner and send an idempotency key.
NOTE: this is in tension with the "disabled-says-why" pattern you already have. See Counter-evidence.
GRADE: C (Vercel; Rauno has only the disable-after-submit part).
SRC: vercel.com/design/guidelines

4.3 Auto-growing fields: textareas and inputs size to their content with no JS.
BUILD: `field-sizing: content` (with min/max sizes).
COSTS: Baseline newly available 2026-06-16 (Chrome 123, Safari 26.2, Firefox 152).
GRADE: V.

4.4 One-field OTP: a single input that the OS can fill from SMS.
BUILD: `<input type="text" inputmode="numeric" autocomplete="one-time-code">`, never type=number. SMS last line `@domain #code`. WebOTP via `navigator.credentials.get({otp:{transport:['sms']}})` behind `'OTPCredential' in window`.
AVOID: blocking paste (Vercel).
GRADE: V.
SRC: https://web.dev/articles/sms-otp-form

4.5 Styleable native select: full custom styling and rich option content on a real `<select>`.
BUILD: `appearance: base-select` on both the select and `::picker(select)`; unsupported browsers drop the rich content and show a normal select.
AVOID: mobile-first forms that want the OS picker; base-select no longer triggers built-in mobile OS components and no longer sizes to the longest option.
COSTS: limited availability (Chrome 135, Safari 27; no Firefox).
GRADE: V.
SRC: https://developer.chrome.com/blog/a-customizable-select

4.6 Mobile input hygiene: inputs don't zoom, don't steal focus and bring up the right keyboard.
BUILD:
- font-size at least 16px (stops iOS zoom)
- correct `type`/`inputmode`/`autocomplete`
- no autofocus on touch; autofocus on desktop only when there is one primary input
- spellcheck off for emails and codes
- `touch-action: manipulation` on controls
GRADE: C (Vercel, Rauno).

4.7 Live-formatted numeric entry: thousands separators appear and shift as digits are typed (Family's amount input).
COSTS: the caret position and the screen-reader value must stay correct (my note). Vercel's rule is to accept any input, never block typing.
GRADE: S.
SRC: benji.org/family-values

4.8 Textarea submit convention: Enter submits single-input forms; in textareas Cmd/Ctrl+Enter submits and Enter adds a newline; warn before losing unsaved changes.
GRADE: C (Vercel).

====================================================================
5. OVERLAYS (SHEETS, MENUS, TOASTS, DIALOGS)
====================================================================

5.1 Top-layer enter and exit in CSS: dialogs and popovers animate in and out with no JS and no unmount delay.
BUILD: `@starting-style { opacity: 0 }` for entry; `transition-property: opacity, display, overlay` with `transition-behavior: allow-discrete` declared outside the shorthand; 0.3 s in the guide; 0.1 s fade under reduced motion; do the same for `::backdrop`.
COSTS: @starting-style and transition-behavior are Baseline newly 2024-08-06. The MWG guide says Firefox parses allow-discrete but does not transition `display`, so exits are instant there (bug 1882408) and `CSS.supports` cannot detect it.
GRADE: V.
SRC: MWG ui-behaviors/animate-to-from-top-layer

5.2 Declarative invokers: buttons open and close dialogs and popovers without click handlers.
BUILD: `commandfor="id" command="show-modal|close|show-popover|hide-popover|toggle-popover"`; custom `--name` commands fire a `command` event.
COSTS: Baseline newly available 2025-12-12 (Chrome 135, Firefox 144, Safari 26.2).
GRADE: V.
SRC: https://developer.chrome.com/blog/command-and-commandfor

5.3 Native light dismiss for modals: clicking the backdrop closes a modal dialog.
BUILD: `<dialog closedby="any">` (`closerequest` is the modal default; `none` also exists). Fallback when `'closedBy' in HTMLDialogElement.prototype` is false: a click listener comparing coordinates to the dialog rect. Always keep a visible close button; inner components using Esc must capture it.
COSTS: Baseline newly available 2026-12-14, six days ago (Safari 27.3).
GRADE: V.
SRC: MWG ui-behaviors/light-dismiss-a-dialog

5.4 Anchor-positioned floating UI with auto-flip: tooltips and menus tether to their trigger and flip at viewport edges in CSS.
BUILD: `anchor-name`, `position-anchor`, `position-area` (renamed from inset-area in Chrome 129), `position-try-fallbacks: flip-block, flip-inline`, `position-visibility: anchors-visible`, `anchor-size()`; gate with `@supports (anchor-name: --x)`.
COSTS: sources conflict. The Chrome blog badges say Chrome 125 / Firefox 147 / Safari 26. webstatus says Baseline newly available 2026-12-08 with 157/162/27 (the full feature group). Safari 18.2–18.3 lacked @position-try (secondary). Keep a static fallback.
GRADE: V.
SRC: https://developer.chrome.com/blog/anchor-positioning-api

5.5 Interest-triggered hovercards: hover or focus "interest" opens a preview popover declaratively.
BUILD: `interestfor="id"` on a button or link; `interest-delay-start` / `interest-delay-end`; npm polyfill `interestfor`.
COSTS: limited availability. Chrome 142 per release notes, 149 per webstatus; no Firefox; WebKit opposed (secondary). No touch hover, so it needs another path. WCAG 1.4.13.
GRADE: V, Chromium-only.
SRC: https://developer.chrome.com/blog/new-in-chrome-142 ; MWG ui-behaviors/interest-triggered-action-previews

5.6 Stacked toasts (Sonner model): new toasts stack behind the front one and expand on hover.
BUILD:
- each toast behind scales down 0.05 and offsets 14px (0.95 at −14px, 0.9 at −28px)
- enter from translateY(100%) with `transform 400ms ease`
- CSS transitions, not keyframes, so they retarget
- default life 4 s; timer pauses on hover and when `document.hidden`
- swipe dismiss on distance or velocity above 0.11; pointer capture during drag
FITS: low-stakes confirmations. AVOID: errors, anything requiring action, the only record of an event.
COSTS: see Counter-evidence (toasts); WCAG 2.2.1, 4.1.3.
GRADE: S for values; the pattern is widely copied.
SRC: https://emilkowal.ski/ui/building-a-toast-component

5.7 iOS-feel web sheet (Vaul model): a bottom sheet that tracks the finger, snaps and scales the page behind.
BUILD:
- `transform 0.5s cubic-bezier(0.32, 0.72, 0, 1)` (curve taken from Ionic)
- set translateY directly on the element during drag (no CSS variable, no re-render)
- snap to the nearest point; a flick can skip points
- damped drag past the top
- drag only when content scrollTop is 0, with a 100 ms lock after reaching the top
- ignore extra touches
- keyboard: use `visualViewport` resize, bottom = `max(innerHeight − visualViewportHeight, 0)`
FITS: mobile web, short tasks. AVOID: long forms, stacked sheets, page-level flows.
COSTS: NN/g requires a visible Close button, Back support and no stacking. WCAG 2.5.1 and 2.5.7 need a non-drag way to close.
GRADE: S for values; NN/g (R-adjacent) for the rules.
SRC: https://emilkowal.ski/ui/building-a-drawer-component ; https://www.nngroup.com/articles/bottom-sheet/

5.8 Dynamic tray: one overlay container whose height changes between steps instead of stacking modals.
BUILD (rules only): one piece of content or one action per tray; each successive tray differs in height; it unfolds from the element that opened it; it may expand to full screen for multi-step flows.
FITS: confirmations, warnings, transient actions. AVOID: persistent screens.
GRADE: S.
SRC: benji.org/family-values

5.9 Submenu prediction cone ("safe triangle"): moving the pointer diagonally toward an open submenu does not close it.
BUILD: no values in sources.
FITS: nested desktop menus.
GRADE: C (Vercel, Rauno).

5.10 Menus open on mousedown: dropdowns open on press, not release, so press-drag-release selection works.
COSTS: conflicts with touch scroll intent; gate by pointer type (my note).
GRADE: S (Rauno).

5.11 Overlay-synced browser chrome: the `theme-color` meta follows the overlay scrim so the Safari chrome doesn't stay bright above a dimmed page.
BUILD: blend per channel as a·overlay + (1−a)·background; 50 steps, updated every 10 ms over the 500 ms transition. Emil notes this is not yet in Vaul.
GRADE: S.
SRC: emilkowal.ski/ui/building-a-drawer-component

====================================================================
6. GESTURE AND TOUCH
====================================================================

6.1 Commit timing by stakes: lightweight actions trigger during the gesture once past a distance; destructive ones commit only on release.
BUILD: no numbers. The example is the App Switcher, which dismisses only on lift.
GRADE: S (Rauno, analysing Apple).
SRC: https://rauno.me/craft/interaction-design

6.2 1:1 tracking and interruptibility: content follows the finger delta at once; animation is used only after release or threshold; a reverse swipe interrupts a running transition.
BUILD: CSS transitions retarget and keyframes don't (Emil, Jakub). For gestures, a naive "animate after threshold" feels unresponsive (Rauno).
GRADE: C + V. Apple's WWDC18 session 803 frames fluid interfaces as "responsive, interruptible, and redirectable" (search-level).
SRC: rauno.me ; https://developer.apple.com/videos/play/wwdc2018/803/

6.3 Momentum-true release: a thrown element keeps its speed and angle, and bounce scales with conceptual weight.
GRADE: S/V (Rauno; Android predictive back absorbs fling velocity before commit).

6.4 Drag hygiene: during drag, capture the pointer, disable text selection, make the dragged element `inert`, and ignore second touches.
GRADE: C (Vercel, Emil).

6.5 Swipe-to-remove via scroll snap: a row swipes away using native scrolling physics.
BUILD:
- three-column grid track with `scroll-snap-type: x mandatory`, `overscroll-behavior-x: none`, `scroll-initial-target: nearest`
- IntersectionObserver thresholds: 0.8 for the "activating" icon (scale 1.333), 0.2 to commit
- collapse height in 300 ms (150 ms under reduced motion)
REQUIRED: a visible per-row button of at least 24×24 px (WCAG 2.5.1, 2.5.8) named after its item; announce removal in a pre-existing role=status; move focus to the next row.
COSTS: NN/g says to limit swipe to delete/remove, keep the content visible, and confirm or offer undo.
GRADE: V + R-adjacent.
SRC: MWG ui-behaviors/swipe-to-remove ; https://www.nngroup.com/articles/contextual-swipe/

6.6 Pull-to-reveal: a secondary control (search) sits just above the initial scroll position.
BUILD: `scroll-initial-target: nearest` on the main content plus y scroll-snap; JS fallback `scrollIntoView({behavior:'instant'})`.
COSTS: limited availability (Chrome 133 only). Needs a visible button equivalent (WCAG 2.5.1). NN/g criticised iOS for the opposite reason: search hidden until pull-down is a learned habit, so discoverability is weak either way.
GRADE: V.
SRC: MWG ui-atoms/pull-to-reveal

6.7 Reveal what the finger hides: a loupe or enlarged key shows content under the touch point; slider values show above the thumb.
GRADE: S (Rauno).

6.8 Hover styles only where hover exists: hover effects sit inside `@media (hover: hover)`; replace the tap highlight (`-webkit-tap-highlight-color`) with a designed pressed state.
GRADE: C (Rauno, Vercel).

6.9 Scrubbing landmarks: double-tap the scrollbar to drop a marker, long-press to drag-scroll; a minimap for long documents.
GRADE: S (Rauno), speculative.

====================================================================
7. SCROLL
====================================================================

7.1 Stuck-state styling without JS: a sticky header changes (shadow, background) only while actually stuck.
BUILD: parent `container-type: scroll-state`; child rule inside `@container scroll-state(stuck: top)`; gate with `@supports (container-type: scroll-state)`.
COSTS: limited availability (Chromium only; Chrome 133 per blog, 144 per webstatus). Your scroll-driven header shade is now the more portable route, since scroll-driven animations became Baseline newly available 2026-10-27 (Firefox 159, Safari 26).
GRADE: V.
SRC: https://developer.chrome.com/blog/css-scroll-state-queries

7.2 Scrollability shadows: edge shadows show only on sides that have more content.
BUILD: sticky pseudo-elements 0.75rem tall, radial-gradient rgb(0 0 0 / .15), opacity transition .2s, toggled by `scroll-state(scrollable: block-start|block-end)`. Fallback: `animation-timeline: scroll()` with ranges `0 2rem` and `calc(100% - 2rem) 100%`. Last resort: background-attachment local/scroll.
COSTS: if scrollbars are hidden, the hint needs 3:1 contrast (WCAG 1.4.11).
GRADE: V.
SRC: MWG ui-atoms/scrollability-affordance-hints

7.3 Snapped-item state: the snapped carousel item is styled (others dimmed, caption shown) from CSS.
BUILD: `scroll-state(snapped: x)`.
COSTS: Chromium only.
SRC: css-scroll-state-queries (above)

7.4 Native CSS carousel: the browser generates prev/next buttons and dot markers for a scroller.
BUILD: `::scroll-button(right)` (each press scrolls 85% of the area), `li::scroll-marker`, `scroll-marker-group: after`, `:target-current`.
COSTS: limited availability (Chrome/Edge 135; no Firefox or Safari). Chrome claims roles, tab order and tablist-like marker announcement are handled.
AVOID: auto-rotation (NN/g).
GRADE: V.
SRC: https://developer.chrome.com/blog/carousels-with-css

7.5 Desktop page bounce off, touch bounce kept: `overscroll-behavior: none` on html only under `@media (pointer: fine)`, so app-like desktop UIs don't rubber-band while touch keeps pull-to-refresh.
COSTS: `none` also disables scroll chaining and native swipe navigation.
GRADE: S (Vercel).

7.6 Anchor offset: in-page anchors land below sticky headers.
BUILD: `scroll-margin-top` on headings.
GRADE: C (Vercel, Rauno).

MWG guides that exist but I did not open: ui-atoms/shrinking-header-on-scroll, ui-atoms/scroll-progress-indicator, ui-components/scrollspy, ui-behaviors/scroll-snap-realtime-feedback, ui-behaviors/scroll-completion-effects, ui-behaviors/parallax-scroll-effects, ui-behaviors/scrollytelling.

====================================================================
8. LOADING AND PERCEIVED PERFORMANCE
====================================================================

8.1 Indicator by wait length:
- under 1 s: nothing
- 2–10 s: spinner for a single module, skeleton for full-page loads only
- over 10 s: progress bar with a duration estimate
- process tasks (upload, convert): progress bar, never a skeleton
GRADE: R-adjacent (NN/g; cites Mejtoft et al. 2018 without reporting data).
SRC: https://www.nngroup.com/articles/skeleton-screens/

8.2 Perception-tuned progress bar: backwards-moving, decelerating ribbing makes a bar feel faster; bars that accelerate toward the end beat ones that stall at the end.
BUILD: Harrison et al., CHI 2010; the roughly 11% shorter perceived duration is from secondary citations.
FITS: real long waits.
COSTS: constant motion (WCAG 2.2.2 if over 5 s).
GRADE: R, primary not opened.
SRC: https://www.figlab.com/research/2010/faster-progress-bars ; https://chrisharrison.net/index.php/Research/ProgressBars2

8.3 The 100 ms budget: every interaction responds within 100 ms; Superhuman targets under 50 ms.
BUILD: local data store, cache, and preload/prerender of likely-next items; minimal animation.
FITS: productivity tools used for hours.
GRADE: S (vendor blog). NN/g also treats 100 ms as feeling "immediate".
SRC: https://blog.superhuman.com/superhuman-is-built-for-speed/

8.4 Layout-true skeleton: the skeleton mirrors final content so nothing shifts.
AVOID: frame-only skeletons (header and footer only), which NN/g says behave like a spinner and read as stalled.
GRADE: C + NN/g.

8.5 Acknowledge first: for slow operations (AI especially), split the response into an immediate acknowledgment and a later answer; the response threshold applies to the acknowledgment.
GRADE: S (uxdesign.cc commentary).
SRC: https://uxdesign.cc/stop-blaming-the-model-for-slow-ai-heres-how-to-design-for-it-doherty-s-threshold-as-a-guideline-5fa6d52e23fc (search-level)

====================================================================
9. TYPOGRAPHY AND LAYOUT POLISH
====================================================================

9.1 Balanced headings, no orphans: `text-wrap: balance` on titles, `text-wrap: pretty` on body text.
COSTS: balance is Baseline widely available. pretty is limited (Chrome 117, Safari 26; no Firefox), which is fine as progressive enhancement.
GRADE: V + C.

9.2 Text-box trim: remove the font's built-in leading above cap height and below baseline so padding and icon alignment are optically true.
BUILD: `text-box: trim-both cap alphabetic` on the text element (it does not inherit).
FITS: badges, buttons, icon+label, hero headings. AVOID: body copy.
COSTS: Baseline newly available 2026-08-18 (Firefox 154); ignored safely elsewhere.
GRADE: V.
SRC: MWG visual-design/precise-text-alignment

9.3 Concentric radii: outer radius = inner radius + padding.
GRADE: C (Jakub, Vercel). Apple's concentricity guidance was not verified.

9.4 Optical alignment: nudge ±1px where geometry looks wrong; less padding on the icon side of a button; fix the offset inside the SVG, not with margins.
GRADE: C (Vercel, Jakub).

9.5 Shadow-as-border: a 1px ring shadow plus two soft layers replaces a solid border so edges adapt to any background.
BUILD: `0 0 0 1px rgba(0,0,0,.06), 0 1px 2px -1px rgba(0,0,0,.06), 0 2px 4px 0 rgba(0,0,0,.04)`; dark: `0 0 0 1px rgba(255,255,255,.08)`; hover raises the alphas to about .08/.08/.06.
COSTS: box-shadow disappears in forced-colors mode (my note), so keep a transparent border.
GRADE: S (Jakub). Vercel has the related "semi-transparent borders".

9.6 Image edge outline: images get a hairline inner outline so light images don't bleed into the page.
BUILD: `outline: 1px solid rgba(0,0,0,.1); outline-offset: -1px` (dark: white at .1).
GRADE: S (Jakub).

9.7 Typographic glue: non-breaking space between number and unit and inside shortcuts; the real ellipsis character; curly quotes; `translate="no"` on brand and code tokens.
GRADE: S (Vercel).

9.8 Stable weight, crisp motion: never change font-weight on hover or selected (layout shift); animate a wrapper, not the text node.
GRADE: C (Rauno, Vercel).

====================================================================
10. SURFACE, DEPTH, COLOUR, THEMING
====================================================================

10.1 Squircle corners: continuous-curvature corners.
BUILD: `corner-shape: squircle` on top of `border-radius`; `@supports (corner-shape: bevel)` upgrade.
COSTS: limited availability (Chrome 139; Safari 27.3 shipped 2026-12-14; no Firefox).
GRADE: V/T.
SRC: https://www.smashingmagazine.com/2026/03/beyond-border-radius-css-corner-shape-property-ui/ (search-level)

10.2 Auto-contrast text: text colour is computed from a dynamic background.
BUILD: `color: contrast-color(var(--bg))` with a static colour outside `@supports (color: contrast-color(red))`.
LIMIT: returns only black or white, aiming at 4.5:1.
COSTS: Baseline newly available 2026-04-10.
GRADE: V.
SRC: MWG visual-design/contrast-color

10.3 Scheme-aware tokens: `light-dark()` plus `color-scheme` so native controls, scrollbars and form fields follow the theme.
BUILD: `color-scheme: dark` on html in dark themes; set explicit background and color on `<select>` for Windows dark mode.
COSTS: light-dark() is Baseline widely available.
GRADE: V + Vercel.

10.4 Browser chrome matches the page: `<meta name="theme-color">` equals the page background.
GRADE: S (Vercel).

10.5 Hue-consistent neutrals: on a tinted background, borders, shadows and text shift toward the same hue.
GRADE: S (Vercel). Consistent with your layered-shadow tint rule.

10.6 Banding avoidance: do not scale or blur filled rectangles for glows; use radial gradients. Use background images, not CSS masks, when fading to dark.
GRADE: C (Rauno, Vercel).

10.7 Glass only on the navigation layer (Apple platforms): Liquid Glass is for floating controls and navigation, never content; no glass on glass; fewer custom backgrounds behind system bars.
GRADE: V, search-level. The WWDC25 219 wording came from a third-party write-up, and the no-stacking rule from an Apple forum summary of a Group Lab.
SRC: https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass ; https://developer.apple.com/forums/thread/791070

====================================================================
11. KEYBOARD AND POWER USER
====================================================================

11.1 Shortcut hints at the point of use: tooltips and menu items show the key for that action, and `?` opens the full list.
BUILD: none. Linear's tooltips highlight modifier keys already held (secondary).
FITS: productivity apps.
COSTS: single-letter shortcuts need an off switch or remap (WCAG 2.1.4).
GRADE: C (Superhuman, Linear changelog, Knock).
SRC: https://linear.app/changelog/2021-03-25-keyboard-shortcuts-help ; https://unsung.aresluna.org/linears-visual-key-feedback ; https://knock.app/blog/how-to-design-great-keyboard-shortcuts ; blog.superhuman.com

11.2 List keyboard model: arrow keys move through sequential lists; Cmd+Backspace deletes the focused item.
GRADE: S (Rauno).

11.3 Layout-aware shortcuts: bindings work on non-QWERTY layouts and display platform symbols.
GRADE: C (Vercel; Linear changelog 2019).
SRC: https://linear.app/changelog/2019-06-20-international-keyboard-shortcut-improvements

11.4 Zero animation on the keyboard path: the selection highlight under arrow keys and command-palette open are instant (links to 1.7).
GRADE: C (Emil, Rauno).

11.5 Go-to chords: "G then X" navigation sequences (Linear, Superhuman).
GRADE: T/C, secondary sources only.

====================================================================
12. SOUND AND HAPTICS
====================================================================

12.1 Web haptics on iOS via the switch trick: Safari has no Vibration API, so libraries toggle a hidden `<input type="checkbox" switch>` through its `<label>` to fire the Taptic Engine.
BUILD: the click must go through the label, not the input. Android falls back to `navigator.vibrate()`. Only one pulse type exists, so light and heavy feel the same.
COSTS: an unsupported hack. Sources disagree on the start version (Safari 17.4 or iOS 18.0). The ios-haptics README says Apple patched it in iOS 26.5; I could not confirm this.
GRADE: T, fragile.
SRC: https://npmjs.com/package/ios-haptics ; https://azukiazusa.dev/blog/ios-safari-web-haptics.md ; https://lists.webkit.org/pipermail/webkit-changes/2023-December/294748.html

12.2 Semantic haptic vocabulary (native): notification (success/warning/error), impact (light/medium/heavy/soft/rigid) and selection, each matched to meaning.
GRADE: V, but the HIG page did not render. The type list is UIKit general knowledge, not page-verified.
SRC: https://developer.apple.com/design/human-interface-guidelines/playing-haptics (not readable)

12.3 Sound restraint: silence is the default; frequent sounds are short; "hero" sounds only for rare completions (inbox zero); few, distinguishable earcons; if a sound needs explaining, don't use it.
GRADE: V (Material M2 sound guidance, Google Assistant earcon guidance), search-level.
SRC: https://m2.material.io/design/sound/applying-sound-to-ui.html ; https://developers.google.com/assistant/conversation-design/earcons

====================================================================
13. AI-PRODUCT PATTERNS
====================================================================

13.1 Smoothed streaming: token bursts are re-chunked into an even word cadence.
BUILD: AI SDK `smoothStream`: `delayInMs` default 10, chunking default "word"; `Intl.Segmenter` for CJK/Thai/Vietnamese, where word chunking fails; delay skipped when the tab is hidden; tool calls pass through undelayed.
GRADE: V (library docs).
SRC: https://ai-sdk.dev/docs/reference/ai-sdk-core/smooth-stream

13.2 Stick-to-bottom with escape: the view follows the stream only while the user is at the bottom; scrolling up releases it; a "jump to latest" control brings it back.
BUILD: use-stick-to-bottom uses a velocity-based spring (not duration easing, which fails for variable-size content), ResizeObserver, no debounce, and handles shrinking content and Safari's missing `overflow-anchor`. A "within 100px of bottom" threshold appears in one practitioner blog only.
GRADE: C.
SRC: https://github.com/stackblitz-labs/use-stick-to-bottom

13.3 Reasoning disclosure: the reasoning block opens while streaming, collapses when done, and shows its duration.
BUILD: AI Elements Reasoning auto-opens and auto-closes with a `duration` prop; Nuxt UI's ChatReasoning `autoCloseDelay` defaults to 500 ms.
GRADE: V (two component libraries), search-level.
SRC: https://elements.ai-sdk.dev/components/reasoning ; https://ui.nuxt.com/docs/components/chat-reasoning

13.4 Tool-call state card: each tool call is an inline card with explicit states and collapsible parameters and result.
BUILD: AI Elements maps input-streaming to "Pending" and input-available to "Running", plus completed and error.
GRADE: V, search-level.
SRC: https://elements.ai-sdk.dev/components/tool

13.5 Plan, then verify: show the steps before executing, and ask for approval before consequential actions (shapeof.ai "Action plan" and "Verification"; AI Elements Plan and Confirmation).
GRADE: C.
SRC: https://www.shapeof.ai/ ; https://elements.ai-sdk.dev/overview

13.6 Stop keeps partial output: a visible Stop during generation; stopping preserves the text so far (shapeof.ai "Controls").
GRADE: C, practitioner blogs.

13.7 Announce once: do not put aria-live on the streaming text. Set aria-busy while streaming and announce completion through a separate, always-mounted role=status.
GRADE: S (practitioner blogs, search-level). I found no vendor or WCAG technique for this.
SRC: https://ai-tldr.dev/learn/building-ai-apps/ai-ux-patterns/chatbot-ux-patterns/ ; https://www.setproduct.com/blog/ai-chat-interface-ui-design

13.8 Inline citations and source footprints: claims carry inline source markers; a sources list and step trail are inspectable (shapeof.ai Citations, References, Footprints; AI Elements Inline Citation, Sources).
GRADE: C.

13.9 Blank-canvas wayfinders: suggestions, templates and an example gallery at the empty prompt (shapeof.ai; AI Elements Suggestion).
GRADE: C.

13.10 Branch, regenerate, variations: iterating keeps a visible path back to the original (shapeof.ai Branches, Variations, Regenerate).
GRADE: C.

13.11 Markdown-safe streaming: buffer and re-render the whole string per chunk so half-arrived markdown (tables, code fences) doesn't flash raw.
GRADE: S, search-level.

13.12 Queue while busy and shimmer status label: AI Elements ships Queue and Shimmer components. The page gave no descriptions, so their purposes are inferred from the names. The same page says AI Elements moves into shadcn/ui and is deprecated at the end of November 2026, so the component URLs may move.
GRADE: unverified.

====================================================================
COUNTER-EVIDENCE (for your existing patterns and the ones above)
====================================================================

Skeleton shimmer
- Viget's test (identical waits) found skeletons worst: longest perceived wait, 59% agreed it loaded quickly vs 74% for the spinner. Secondary figures give perceived waits of 2.29 s blank, 2.41 s spinner, 2.82 s skeleton (n = 39/39/58). The primary page returned 429; these numbers come via search. Mejtoft et al. 2018 reportedly found the opposite. The evidence is small and split.
- NN/g: skeletons only for full-page loads of 2–10 s, never for sub-1 s or process tasks; animated glare can distract.
- So "Skeleton Handoff" should be gated on load type and duration, not applied by default.
- SRC: https://viget.com/articles/a-bone-to-pick-with-skeleton-screens ; nngroup.com/articles/skeleton-screens/

Toasts (affects Undo, copied confirmations and 5.6)
- GitHub Primer: toasts "pose significant accessibility concerns and are not recommended".
- Adrian Roselli lists failures against WCAG 2.2.1, 2.1.1, 2.4.3, 1.3.2, 1.4.4, 1.4.10, 1.4.13, 4.1.2 and 4.1.3, and advises to "accept toasts will be missed". His alternatives: a persistent message region, a dialog for anything interactive, or no message.
- Whether auto-dismiss itself violates 2.2.1 is disputed on the W3C WAI-IG list.
- SRC: https://primer.style/accessibility/toasts/ ; https://adrianroselli.com/2020/01/defining-toast-messages.html

Liquid Glass and glassmorphism (your "liquid glass button")
- NN/g on iOS 26: text over images is "camouflaged"; text over text is "an illegible mess"; controls animate and resize unpredictably; tap targets are smaller and more crowded; toolbars change size and location.
- Apple's own guidance (search-level) limits glass to the navigation layer and forbids glass on glass.
- Rauno: large blur() and backdrop-filter values may be slow.
- A reduced-transparency fallback is recommended in practitioner sources only.
- SRC: https://www.nngroup.com/articles/liquid-glass/

Hold/slide to confirm, swipe gestures
- WCAG 2.5.1 (path gestures) and 2.5.7 (dragging) require single-pointer alternatives. MWG requires visible buttons of at least 24×24.
- NN/g on swipe: undiscoverable, accident-prone, conflicts with system back; limit it to delete and add undo.
- NN/g also undercuts the fallback you named: routine confirmation dialogs habituate users into auto-clicking, so the alternative to hold-to-confirm is usually Undo, with a dialog only when the action is truly irreversible.

Disabled-says-why
- Rauno: "Don't show tooltips on disabled buttons."
- Vercel: do not pre-disable submit at all; let the click surface validation.
- MWG prefers aria-disabled over disabled to avoid focus loss, which supports your implementation where disabling is unavoidable.
- Net: use the pattern only where an action is unavailable for non-form reasons (permissions, state); for forms keep the button enabled.

Conflicting numeric advice (the skill should carry ranges, not single values)
- Press scale: yours 0.98; Emil 0.97; Rauno 0.96–0.9.
- Enter scale: Emil never below about 0.9 (demo 0.93); Rauno says dialogs from about 0.8; tooltips 0.97.
- Durations:
  - Rauno: 200 ms or less for interactions
  - Emil: under 300 ms
  - NN/g: 100–500 ms, about 100 ms for toggles and checkboxes, 200–300 ms for modals, 400 ms "very slow"
  - Stripe: under 500 ms
  - Vaul sheet 500 ms and Sonner 400 ms are deliberate exceptions for large surfaces
- Easing: "one ease-out curve" is a simplification.
  - NN/g: ease-out for entering, sometimes ease-in for exiting
  - Stripe: avoid built-in keywords, use custom cubic-bezier
  - MWG: ease-in-out for page slides
  - Android: (.1,.1,0,1)
  - M3: springs instead of curves
- Toggle squash and bouncy switch run against NN/g's ~100 ms for simple feedback and the frequency gate (1.7) when the toggle is used often.

Expressive motion, bounce and shape (Google's own research)
- 46 studies, 18,000+ participants: key elements were spotted up to 4x faster, and expressive design was preferred by up to 87% of 18–24s.
- The same article reports that a scattered playlist layout lowered usability scores, removing text labels lowered usability, banking UIs should keep established patterns, and "a strong minority" preferred calmer designs.
- The gains came from size, colour and containment of key actions. Motion was not isolated.
- SRC: https://design.google/library/expressive-material-design-google-research

Animation in general
- NN/g: motion is processed preattentively and "it's hard to stop attending to it"; decorative animation "adds no benefit"; several simultaneous animations overwhelm (cites Pratt et al. 2010, Psychological Science). SRC: https://www.nngroup.com/articles/animation-purpose-ux/
- WCAG 2.3.3 (AAA): motion triggered by interaction must be disableable; parallax and scroll-triggered movement are the named examples; reactions include dizziness, nausea and migraine.
- NN/g scrolljacking study: threats to control, discoverability, efficiency and task success; some participants thought their mouse was broken. SRC: https://www.nngroup.com/articles/scrolljacking-101/
- This applies to any scroll-driven effect beyond a header shade.

Rubber-band and overscroll
- Vercel: `overscroll-behavior: none` kills native swipe-back and pull-to-refresh, so scope it to `(pointer: fine)`.
- webstatus currently reports overscroll-behavior as limited availability (Chrome 144, Firefox 150, no Safari entry). That contradicts common knowledge of long-standing support and probably reflects a new sub-feature in the group. Unresolved; check before stating Baseline in the skill.

interpolate-size (your height-auto pattern)
- webstatus: limited availability, Chrome 129 only, no Firefox or Safari. Same for calc-size(). It must be progressive enhancement.

Shared element morph, view transitions
- Document-level transitions block pointer events page-wide for their duration (MWG).
- iOS zoom transition has open bug reports when interrupted.
- Reanimated shared elements are documented as experimental.

Exit animations
- MWG: Firefox does not transition `display`, so CSS-only exits are instant there even though the features are Baseline.

Customizable select
- Loses the native mobile picker and auto-sizing.

Carousels
- NN/g: auto-forwarding carousels are ignored as ads and change before they are read; cap at 5 frames.
- WCAG 2.2.2 applies to auto-advance.
- SRC: https://www.nngroup.com/articles/auto-forwarding/ (search-level)

Infinite scroll
- NN/g: unreachable footer, lost position on Back, keyboard and screen-reader users can't reach the end; use it only for homogeneous browse content.

Bottom sheets
- NN/g calls the thumb-reachability justification "largely incorrect".
- Failures seen: no clear dismiss, stacking, covering needed content.

Speed-dial / hidden actions
- NN/g's contextual-swipe findings generalise: actions hidden behind a gesture or secondary reveal are hard to discover (my inference; not tested on speed dials).

Web haptics ("heart pop + vibrate")
- No Vibration API in iOS Safari; the switch hack is unsupported and reportedly patched.
- Haptics must be optional, so never make them the only feedback.

Doherty threshold
- The 400 ms figure traces to a 1982 IBM productivity paper. Kent Beck's essay argues no research shows attention slipping at exactly 400 ms. Treat it as a heuristic.
- SRC: https://tidyfirst.substack.com/p/the-precious-eyeblink (search-level)

Trend and "AI slop" signals
- A Reddit-derived weighting in the unslop-ui skill ranks bento grids (0.1%) and glassmorphism (0.2%) as the weakest tells and rejects aurora/mesh backgrounds as a keyword artifact (single author, unverified).
- Other 2026 commentary says the problem is using these without thought, and that swapping in the new "tasteful default" (cream background, serif, sage accent) is the same failure.
- Implication for the skill: flag unmotivated use, not the effect itself.
- SRC: https://github.com/iamneilroberts/claude-skills/blob/main/skills/unslop-ui/SKILL.md ; https://solodesign.cc/blog/ai-design-slop-the-tells/ ; https://www.creativeboom.com/insight/10-trends-creatives-are-so-over-in-2026/ (all search-level)

Magnetic button, velocity tilt, liquid fill
- I found no usability or HCI evidence for or against these. They rest on craft opinion only.

====================================================================
UNVERIFIED (seen but not confirmed)
====================================================================
- Harrison 2010 "11% shorter perceived wait" and the 2007 accelerating-bar result: secondary only.
- Viget numeric results: secondary only.
- M3 Expressive spring values: third-party token tables; one conflicting value (0.73 vs 0.8).
- iOS switch-haptic start version (17.4 vs 18.0) and the "patched in iOS 26.5" claim.
- Apple quotes "Liquid Glass is best reserved for the navigation layer" and "glass cannot sample other glass" (DEV Community post attributing WWDC25 sessions 219 and 323).
- WWDC18 803 details beyond "responsive, interruptible, redirectable" (velocity hand-off, projected end position, rubber-band specifics).
- Apple HIG haptics best-practice rules (page unreadable).
- Interest invokers version (Chrome 142 per release notes vs 149 per webstatus); WebKit opposition.
- Anchor positioning first-ship versions (125/147/26 vs webstatus 157/162/27).
- "Auto-scroll only within 100px of bottom" for chat (one blog).
- Linear "G then I" chords and modifier-highlight tooltips; Raycast "launches in under 50 ms" and "no open animation" (Emil asserts the latter; no Raycast source).
- Third-party stats attributed to Baymard ("22% higher success", "42% faster completion") do not appear in Baymard's text; do not use.
- Vercel's "prefer APCA over WCAG 2" is one vendor's opinion; I did not verify APCA's standards status.
- `request-close` command, `::checkmark`, `::picker-icon`, `selectedcontent`, `::column`, `sibling-count()` usage: named in my queries but absent from the pages read.
- moveBefore() and element-scoped view transitions: no webstatus entry under the ids I tried.
- AI Elements Queue and Shimmer purposes: inferred from names.
- React Native items beyond Reanimated (keyboard-controller interactive dismiss, iOS 26 native tabs minimize-on-scroll): not researched.
- Not reached: Things 3, Airbnb, Notion, Figma, Arc craft write-ups; Jhey Tompkins, Adam Argyle, Una Kravets individual posts; WebKit blog; CSS if(); scrollbar-gutter guidance; Navigation API patterns (webstatus says Baseline newly 2026-01-13, but I read no guidance for it).