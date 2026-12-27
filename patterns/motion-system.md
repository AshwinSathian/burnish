# Motion system
Contents: motion.tokens, motion.reduced-motion-complete, motion.interruptible, motion.softer-exits, motion.css-springs, motion.spring-families, motion.height-auto, motion.top-layer-enter-exit, motion.theme-switch, motion.stage-focus-dim, motion.masked-reveal, motion.stagger-entrance

### motion.tokens · Few named motion tokens
Tier: foundation · Grade: V · P1
Surfaces: product.motion-census
Platforms: web, ios, android, desktop
Is: Every duration and easing in the product comes from a short set of named tokens (custom properties or theme constants) chosen by role, instead of numbers typed per component.
Fit: Products whose census shows several distinct durations and curves with no shared names. Carbon publishes six duration tokens and splits easing into productive and expressive sets, so a system names motion by role rather than by component. Tokens are also what every other motion proposal takes its values from (RESEARCH §4.7), so this lands first.
Avoid: Products with one or two transitions in total, where a token file is ceremony. Native Apple targets, where the system springs are the tokens and importing Material or Carbon curves fights the platform (loupe craft, Motion canon). Do not read the owner's "one ease-out curve" as the rule: NN/g uses ease-in for exits, Carbon has a separate exit curve, and Material uses springs, so one curve is a simplification.
Fit-facts: motion_tokens, motion_count, transition, p.register, p.motion_character
Forms:
- role-tokens [none]: three to five durations named by role (micro, small-spatial, panel, full-screen) plus an enter curve, an exit curve and a standard curve for things that stay on screen.
- productive-expressive [none]: two easing families like Carbon's: productive for task UI (dropdowns, tables, toggles), expressive for the rare significant moment. Fits a balanced or expressive register that still has dense task screens.
- platform-native [none]: on iOS and Android, name the platform's own springs (SwiftUI `.snappy`/`.smooth`, Compose `MotionScheme`) instead of minting web-style curves.
Costs: a11y 2.3.3 (tokens give the reduced-motion rule one place to act) · effort M · every existing transition must be migrated or the census still reads as scattered; a lint or grep check keeps raw ms values out afterwards
Present-when: motion_tokens=true
Absent-when: motion_tokens=false
Build: Define tokens as custom properties on `:root` (or the app's existing theme object). Durations as ranges with their sources: micro 70 ms (Carbon fast-01) to 100 ms (NN/g toggles); small spatial 150 ms (Carbon moderate-01) to 200 ms (Rauno's ceiling for interactions); panels and modals 200 to 300 ms (NN/g) with 240 ms as Carbon's moderate-02; large moves 400 ms (Carbon slow-01, NN/g "very slow"). Nothing interactive above 500 ms (NN/g: "animations start to feel like a real drag"). Easing: custom curves, not the CSS keywords (Emil: built-ins "usually not strong enough"); Carbon's productive set is standard `cubic-bezier(0.2, 0, 0.38, 0.9)`, entrance `(0, 0, 0.38, 0.9)`, exit `(0.2, 0, 1, 0.9)`, quoted as evidence of how a system names curves, not as values to copy. When the app already has tokens, use the app's own tokens and only fill gaps.
Verify: grep the stylesheets and components for raw `ms`/`s` durations and `cubic-bezier(` outside the token file: none remain, and the census reports no more distinct durations than tokens.
Sources: https://carbondesignsystem.com/elements/motion/overview/ · https://www.nngroup.com/articles/animation-duration/ · https://emilkowal.ski/ui/7-practical-animation-tips · https://interfaces.rauno.me/ · research/01 O33 · research/02 "Conflicting numeric advice" · loupe craft.md Motion canon
Verified: 2026-12-20

### motion.reduced-motion-complete · Reduced motion that keeps the feedback
Tier: foundation · Grade: V · P1
Surfaces: product.motion-any
Platforms: web, ios, android, desktop
Is: When the person has asked the OS for reduced motion, every movement, scale, parallax and scroll-linked effect is replaced by an instant change or a short opacity fade, and no state change loses its feedback.
Fit: Any product with motion. WCAG 2.3.3 asks that "motion animation triggered by interaction can be disabled" and names `prefers-reduced-motion` (technique C39); its examples are parallax and page transitions. NN/g: motion is noticed whether or not it is wanted, which is the vestibular problem. The Chrome view-transitions docs add the half people miss: reduced motion "doesn't mean the user wants no motion", so a fade that still shows what changed is the target, not a blank swap.
Avoid: Treating `* { animation: none !important }` as complete: it also kills spinners and progress that carry meaning, and it skips JS-driven motion (Motion/Framer, GSAP, canvas, Lottie) that never reads the media query. Do not remove feedback states (pressed, selected, loading) under reduced motion; remove travel. Essential motion (an animation editor's preview) is exempt by the criterion's own text.
Fit-facts: reduced_motion, motion_count, transition, p.platforms
Forms:
- fade-swap [micro]: under `reduce`, travel and scale become an opacity change of about 100 ms (the MWG top-layer guide uses 0.1 s); state still visibly changes.
- instant [none]: under `reduce`, the change is immediate; used for frequent controls and keyboard paths where even a fade is noise.
- in-app-switch [none]: an app-level "Reduce motion" setting that defaults to the OS value, for products where motion is part of the content (games, scrollytelling), matching WCAG's "global off switch" example.
Costs: a11y 2.3.3, 2.2.2 (auto-playing motion over 5 s still needs pause) · effort S to M (M when JS animation libraries each need their own check) · every new animation must be written with its reduced form, so it belongs in review checklists
Present-when: reduced_motion=true
Absent-when: reduced_motion=false
Build: Write motion inside `@media (prefers-reduced-motion: no-preference)` so the default is still (opt-in), or override inside `@media (prefers-reduced-motion: reduce)`. Point both at the same tokens (`motion.tokens`) so one rule sets durations to the reduced values. In JS read `matchMedia('(prefers-reduced-motion: reduce)')` and listen for `change`; in SwiftUI `@Environment(\.accessibilityReduceMotion)`; on Android check the animator duration scale (Settings > Accessibility > Remove animations sets it to 0). For view transitions, set `animation: none` or a fade on `::view-transition-*` under `reduce`. Keep loading indicators: WCAG 2.2.2 treats a preload animation not shown in parallel with content as essential.
Verify: With the OS setting on (or DevTools rendering emulation), exercise every animated surface: nothing translates, scales or parallaxes, and every state change is still visible.
Sources: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html · https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion · https://developer.chrome.com/docs/web-platform/view-transitions/same-document · https://www.nngroup.com/articles/animation-purpose-ux/ · https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html · research/01 O33 · research/02 "Animation in general"
Verified: 2026-12-20

### motion.interruptible · Interruptible, retargeting transitions
Tier: feel · Grade: V · P2
Surfaces: disclosure.panel
Platforms: web, ios, android, desktop
Is: A panel that is toggled again mid-animation reverses from where it is now, instead of finishing its run or jumping to the end first.
Fit: Panels, sidebars and drawers people open and close quickly, often changing their mind. Apple's fluid-interface talk makes redirection a core principle ("the thought and gesture happen in parallel"). Jakub Krehel: "Transitions interpolate toward the latest state and can be interrupted, while keyframe animations run on a fixed timeline", and non-interruptible motion makes an interface feel broken. Vercel: "Animations are cancelable by user input." The recording shows the failure directly: "waits, then jumps" against "retargets from current state".
Avoid: Staged one-off sequences (an onboarding reveal) where keyframes are the right tool. Panels toggled by a keyboard shortcut many times a session: there the frequency gate says no motion at all, which removes the problem rather than solving it.
Fit-facts: transition, shortcut, p.frequency, p.input
Forms:
- css-transition [micro]: state-driven CSS transition on `transform`/`opacity`/`grid-template-rows`; toggling mid-way retargets for free.
- spring-retarget [large]: a JS spring (Motion, React Spring, SwiftUI, Compose) that keeps the current velocity when the target changes; for gesture-driven panels.
- instant [none]: no transition; the panel snaps. For keyboard-toggled or constant-frequency panels and reduced motion.
Costs: a11y 2.3.3 · effort S (CSS) to M (moving a keyframe or timeline animation to transitions or springs) · a CSS transition reversed mid-way shortens and loses velocity (Comeau's comparison), so springs are the upgrade where it shows
Conflicts: motion.css-springs
Build: Replace `@keyframes` open/close animations and `setTimeout`-sequenced class swaps with a transition on the state attribute (`[data-state=open]`). Do not block the toggle while animating (no `isAnimating` guard that drops clicks). In the Web Animations API, call `animation.reverse()` or start the new animation from `getComputedStyle` values instead of the start keyframe. Durations from the app's own tokens; panels 200 to 300 ms (NN/g).
Verify: Click the toggle, then click again at about half the duration: the panel turns around from its current position within one frame, with no jump.
Sources: https://developer.apple.com/videos/play/wwdc2018/803/ · https://jakub.kr/writing/details-that-make-interfaces-feel-better · https://vercel.com/design/guidelines · https://www.joshwcomeau.com/animation/linear-timing-function/ · research/01 C2#12 · research/02 M6.2
Verified: 2026-12-20

### motion.softer-exits · Exits shorter and smaller than entrances
Tier: feel · Grade: C · P2
Surfaces: disclosure.panel, message.toast
Platforms: web, ios, android, desktop
Is: Elements leaving the screen move less distance and finish faster than they arrived, often with opacity doing most of the work.
Fit: Toasts, panels and list items whose entrance carries information (where it came from) but whose exit does not: the person has already moved on. NN/g: a popup "may take 300 ms to appear but only 200 or 250 ms to disappear". Jakub Krehel: "Exit animations often work better when they're more subtle than enter animations", demonstrated with a 70% offset plus `blur(4px)` and fade instead of a full slide. Carbon gives exits their own curve.
Avoid: A panel that stays nearby and will be recalled (a side panel): Carbon uses its standard curve, not the exit curve, because the return trip matters. Exits that explain where something went (an item filed into a folder, a toast collapsing into a badge): there the travel is the information and should not be cut.
Fit-facts: transition, motion_tokens, p.frequency
Forms:
- short-fade [micro]: exit at about two thirds of the entrance duration, opacity plus a partial offset in the entry direction.
- blur-fade [micro]: opacity with 2 to 4 px blur and a short partial offset, for overlapping content where a fade alone looks muddy.
- instant-exit [none]: removal without animation; for reduced motion and for exits the person triggered from the keyboard.
Costs: a11y 2.3.3 (blur now counts as motion in 2.3.3 after the erratum, so gate it) · effort S · large blur values are expensive to paint (Rauno via research/02 1.2), keep blur to small elements
Build: Entrance and exit tokens differ: exit duration 200 to 250 ms against a 300 ms entrance (NN/g), or about 0.7x the entrance. Offset 70% of the entry distance (Krehel) down to opacity only. Easing: ease-in or an accelerate curve for exits (NN/g; Carbon exit `cubic-bezier(0.2, 0, 1, 0.9)`), ease-out for entrances. Blur `2px` (Emil, crossfades) to `4px` (Krehel, exits). Use the app's own tokens where they exist.
Verify: Record a toast or panel at 0.25x speed: the exit finishes in less time and travels less distance than the entrance.
Sources: https://www.nngroup.com/articles/animation-duration/ · https://jakub.kr/writing/details-that-make-interfaces-feel-better · https://carbondesignsystem.com/elements/motion/overview/ · https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html · research/02 M1.8
Verified: 2026-12-20

### motion.css-springs · Spring easing in CSS with linear()
Tier: feel · Grade: V · P2
Surfaces: product.motion-spring
Platforms: web
Is: Spring and bounce curves are expressed in plain CSS transitions through the `linear()` easing function, stored as tokens, instead of pulling in a JS animation library for them.
Fit: Web products whose motion character calls for a settle or slight overshoot on toggles, sheets or drag releases, and that do not otherwise need a JS animation runtime. Chrome's docs: before `linear()` "creating complex curves such as bounce or spring effects is not possible in CSS". Comeau measured three very large springs at about 1.3 kB gzipped. `linear()` is Baseline widely available (webstatus, high date 2026-06-11).
Avoid: Gesture-driven motion and anything interrupted often: a `linear()` spring has a fixed duration and no velocity, and on interruption it "turns around instantly, as though it hit a wall" (Comeau). Utilitarian products where overshoot reads as play. Color and opacity, which should never overshoot (Compose separates spatial from effects specs for this reason; loupe craft citing Comeau).
Fit-facts: motion_tokens, transition, p.motion_character, p.register
Forms:
- spring-token [micro]: one or two spring tokens (`--ease-spring-snappy`, `--ease-spring-soft`) used only on transform and size changes.
- bezier-only [none]: keep a custom ease-out cubic-bezier; the [none] fallback the token resolves to, and the choice for utilitarian registers.
Costs: a11y 2.3.3 · effort S · about 50 points per spring for smooth results (Comeau found 11 robotic); the string is generated, not hand-edited
Conflicts: motion.interruptible
Build: Generate the curve with Jake Archibald and Adam Argyle's linear() generator or the DevTools `linear()` editor (Chrome 114+). Declare `--ease-spring: cubic-bezier(...)` first, override inside `@supports (transition-timing-function: linear(0, 1))`, and apply the transition inside `@media (prefers-reduced-motion: no-preference)` (Comeau). 40 to 50 points (Comeau found 11 too few); the duration is the spring's settle time, so pick it from the app's own tokens rather than the generator's default.
Verify: In DevTools the transition's timing function shows the `linear()` stops, the element settles with the intended overshoot, and under reduced motion the property changes without the spring.
Sources: https://www.joshwcomeau.com/animation/linear-timing-function/ · https://developer.chrome.com/docs/css-ui/css-linear-easing-function · https://api.webstatus.dev/v1/features?q=linear-easing · research/02 M1.14
Verified: 2026-12-20

### motion.spring-families · Spatial and effects springs (Compose MotionScheme)
Tier: feel · Grade: V · P2
Surfaces: product.native-android
Platforms: android
Is: Android motion takes its animation specs from Material's `MotionScheme`, using spatial specs (which may overshoot) for position, size and shape and effects specs (which do not) for color and alpha, each in fast, default and slow.
Fit: Compose apps with custom components that hand-roll `tween()` or `spring()` values per call site. The Compose reference says the spatial specs are "designed to be applied to animations that may change the shape or bounds", and for "color or alpha animations use the effects equivalent which ensures a non-spatial motion". Material ships `standard()` for "utilitarian UI elements and recurring interactions" and `expressive()` for "prominent UI elements and hero interactions", which maps onto burnish's register.
Avoid: Web and iOS: the split is a Material construct; port the idea (no overshoot on color) but not the scheme. Banking and other established-pattern UIs on `expressive()`: Google's own research flagged them (research/02 "Expressive motion"). Do not copy third-party damping and stiffness tables into the app: the M3 Expressive values circulating are unverified and one conflicts (0.73 against 0.8).
Fit-facts: motion_tokens, p.platforms, p.register, p.motion_character
Forms:
- scheme-standard [micro]: `MaterialTheme(motionScheme = MotionScheme.standard())` and custom components read `MaterialTheme.motionScheme.fastSpatialSpec()` and siblings.
- scheme-expressive [large]: `MotionScheme.expressive()` for consumer apps in an expressive register; the overshoot is part of the brand.
- no-motion [none]: animator duration scale 0 (Remove animations) honoured; custom specs fall back to snapping.
Costs: a11y 2.3.3 · effort S to M · requires material3 1.5.0 or later, where `MotionScheme` was added
Build: Set the scheme once on `MaterialTheme`. In custom composables use `MaterialTheme.motionScheme.defaultSpatialSpec()` for `animateDpAsState`/`animateOffsetAsState` and `defaultEffectsSpec()` for `animateColorAsState`/alpha. Small components take fast, partial-screen default, full-screen slow (loupe craft, Material tokens). Take numeric values from the `MotionScheme` in the Compose version you ship, not from token tables online. Use the app's own theme if it already wraps one.
Verify: grep the Compose code for literal `spring(`/`tween(` in UI components: each remaining one has a reason, and no color or alpha animation uses a spatial spec.
Sources: https://developer.android.com/reference/kotlin/androidx/compose/material3/MotionScheme · research/02 M1.13 · loupe craft.md Motion canon
Verified: 2026-12-20

### motion.height-auto · Disclosures that animate to their natural height
Tier: feel · Grade: V · P1
Surfaces: disclosure
Platforms: web
Is: An accordion, details element or expandable section animates between closed and its content height without JS measurement, through `interpolate-size: allow-keywords` or a grid-rows transition.
Fit: Disclosures opened occasionally by pointer, where a hard jump loses the person's place in the content below. The owner's note (O22) and Chrome's docs give the one-line route: `interpolate-size: allow-keywords` on `:root`, a progressive enhancement that falls back to no transition. Pair it with `::details-content` (Baseline newly available since 2025-09-16) so native `<details>` animates in both directions.
Avoid: FAQ pages and settings lists where people open many sections in a row: the frequency gate leaves them instant. Very tall content (hundreds of px of travel): the motion becomes a 400 ms+ slide that pushes everything below. Globally on `:root` in an old codebase: Chrome warns keyword interpolation "isn't backward compatible" for style sheets that assume `auto` never animates; scope it to `main` or the component.
Fit-facts: height_animated, transition, p.frequency
Forms:
- interpolate-size [micro]: `interpolate-size: allow-keywords` and a `height`/`block-size` transition to `auto` (plus `::details-content` with `content-visibility` and `allow-discrete` for `<details>`); other browsers open instantly.
- grid-rows [micro]: wrapper `display: grid; grid-template-rows: 0fr` to `1fr`, child `overflow: hidden`; works in all current browsers.
- instant [none]: no height animation; the frequency-gate and reduced-motion form.
Costs: a11y 2.3.3 · effort S · height transitions run layout every frame, so keep them on single disclosures, not long lists · content must stay findable (`hidden="until-found"` or `<details>`) for browser find
Support: interpolate-size limited (Chrome/Edge 129 only), checked 2026-12-20 on webstatus.dev; fallback: grid-rows form or instant open. ::details-content newly available, checked 2026-12-20 on webstatus.dev.
Present-when: height_animated=true
Absent-when: height_animated=false
Build: `:where(main) { interpolate-size: allow-keywords }` then `.panel { transition: height var(--dur-panel) var(--ease-standard), content-visibility var(--dur-panel) allow-discrete }`. For `<details>`: `details::details-content { block-size: 0; overflow: clip; transition: block-size ..., content-visibility ... allow-discrete } details[open]::details-content { block-size: auto }`. Duration 150 ms (Carbon moderate-01, "small expansions") to 240 ms (Carbon moderate-02, "expansions"), from the app's own tokens; wrap in `prefers-reduced-motion: no-preference`.
Verify: Open and close the disclosure in Chrome: height animates both ways with no measured `px` heights in inline styles; in Firefox and Safari it opens instantly with no broken layout.
Sources: https://developer.chrome.com/docs/css-ui/animate-to-height-auto · https://api.webstatus.dev/v1/features?q=interpolate-size · https://api.webstatus.dev/v1/features?q=details-content · https://carbondesignsystem.com/elements/motion/overview/ · research/01 O22 · research/02 "interpolate-size"
Verified: 2026-12-20

### motion.top-layer-enter-exit · Dialog and popover enter and exit in CSS
Tier: feel · Grade: V · P2
Surfaces: dialog, popover
Platforms: web
Is: Native `<dialog>` and `[popover]` elements fade or scale in and out with `@starting-style` and discrete transitions of `display` and `overlay`, so closing no longer needs an unmount delay in JS.
Fit: Apps that already use native dialog and popover (or are moving to them) and today either snap closed or keep a JS timer to delay removal. Chrome's guide: `@starting-style` gives the entry values, `transition-behavior: allow-discrete` keeps `display` until the exit ends, and transitioning `overlay` stops a closing element from snapping behind the top layer. The MWG guide uses 0.3 s ease-out and a 0.1 s fade under reduced motion, with `::backdrop` animated the same way.
Avoid: Apps on a component library that already animates its dialogs (Radix, Base UI, Headless UI): replacing its presence logic gains nothing. Menus opened by keyboard shortcut (command palettes): the frequency gate wants them instant. Do not trust `CSS.supports()` for the exit: Firefox parses `allow-discrete` but does not transition `display` (bug 1882408), so exits are instant there.
Fit-facts: transition, origin, shortcut, p.frequency
Forms:
- fade-scale [micro]: opacity 0 to 1 with scale from 0.95 to 0.97, origin toward the trigger for popovers; backdrop fades separately.
- fade-only [micro]: opacity only; for reduced motion (0.1 s, MWG) and frequent surfaces.
- instant [none]: no transition; keyboard-opened palettes and the reduced-motion choice where even a fade is unwanted.
Costs: a11y 2.3.3 · effort S · exits are instant in Firefox and Safari while `overlay` stays Chromium-only, so the exit is an enhancement · `@starting-style` must come after the open-state rule since Chrome 130 or it loses the cascade
Support: @starting-style newly available since 2024-08-06; overlay limited (Chromium 117 only), checked 2026-12-20 on webstatus.dev; fallback: entry animates everywhere, exit is instant outside Chromium.
Build: `dialog { opacity: 0; scale: .96; transition: opacity var(--dur) var(--ease-out), scale var(--dur) var(--ease-out), display var(--dur) allow-discrete, overlay var(--dur) allow-discrete } dialog[open] { opacity: 1; scale: 1 } @starting-style { dialog[open] { opacity: 0; scale: .96 } }`, and the same for `::backdrop` with its color. Duration 200 to 300 ms for modals (NN/g) with the MWG guide at 0.3 s; start scale 0.93 (Emil, never from 0) to 0.97 (Emil's tooltip). Use `:popover-open` for popovers. Exit shorter than entry (see motion.softer-exits). Use the app's own tokens.
Verify: In Chrome, open and close a dialog: it animates both ways and the backdrop fades with it; in Firefox it opens with the animation and closes cleanly with no stuck or invisible dialog blocking clicks.
Sources: https://developer.chrome.com/blog/entry-exit-animations · https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/animate-to-from-top-layer · https://api.webstatus.dev/v1/features?q=starting-style · https://api.webstatus.dev/v1/features?q=overlay · https://www.nngroup.com/articles/animation-duration/ · research/02 M5.1
Verified: 2026-12-20

### motion.theme-switch · Theme switch: instant, or one snapshot reveal
Tier: feel · Grade: C · P2
Surfaces: button.theme-toggle
Platforms: web
Is: Switching between light and dark changes every element at once with transitions suppressed, optionally wrapped in a single view-transition reveal from the toggle that was pressed.
Fit: Every web app with a theme toggle and global `transition` rules: without suppression, each element fades on its own clock and images and icons do not fade at all. Paco Coursey: transitioning every element slows rendering and fails for images, icons and some properties; Rauno: "Switching themes should not trigger transitions and animations on elements". The reveal is the reconciled version of the conflict (loupe craft): one snapshot, so no element-level cost, on a rare action the person chose.
Avoid: The reveal on system-driven changes (the OS switching at sunset): those stay instant. The reveal in utilitarian tools, where the toggle is a setting, not a moment. Any per-element cross-fade of colors, which is the failure this pattern exists to remove. View transitions freeze the page while the update callback is pending, so a theme that loads a stylesheet over the network must load it first.
Fit-facts: transition, dark_theme, color_scheme, p.register, p.frequency
Forms:
- instant [none]: inject `* { transition: none !important }`, toggle the theme, force a style read, remove it (Paco). The default.
- snapshot-reveal [large]: `document.startViewTransition()` around the toggle, with `::view-transition-new(root)` revealed by `clip-path: circle()` growing from the toggle's center; instant form inside it.
- crossfade [micro]: the view transition's default root crossfade; a calmer middle for balanced registers.
Costs: a11y 2.3.3 (the reveal is motion triggered by interaction) · effort S (instant) to M (reveal) · view transitions are Baseline newly available (Chrome 111, Firefox 144, Safari 18); without support the instant form runs
Support: view-transitions newly available since 2025-10-14, checked 2026-12-20 on webstatus.dev; fallback: instant switch.
Build: Instant: append a `<style>` with `*,*::before,*::after{transition:none!important}`, set the theme class or `color-scheme`, call `getComputedStyle(document.body).opacity` to flush, then remove the style; `requestAnimationFrame` instead of the read was unreliable (Paco). Reveal: compute the toggle center and the farthest-corner radius, `const t = document.startViewTransition(applyTheme)`, then on `t.ready` animate `clip-path` from `circle(0 at x y)` to `circle(r at x y)` on `::view-transition-new(root)` with `::view-transition-old(root)` held at `animation: none`. Duration from the app's full-screen token: 400 ms (NN/g's large-movement ceiling, Carbon slow-01) to 500 ms. Skip `startViewTransition` under reduced motion.
Verify: With transitions on buttons and cards, toggle the theme: no element fades on its own and icons and images switch in the same frame; with reduced motion on, the switch is instant.
Sources: https://paco.me/writing/disable-theme-transitions · https://interfaces.rauno.me/ · https://developer.chrome.com/docs/web-platform/view-transitions/same-document · https://api.webstatus.dev/v1/features?q=view-transitions · research/02 M1.11 · research/01 C3#1 · loupe reel 2#1
Verified: 2026-12-20

### motion.stage-focus-dim · Dim what the modal suspends
Tier: feel · Grade: V · P2
Surfaces: dialog
Platforms: web, ios, android, desktop
Is: When a modal surface opens, the content it blocks steps back behind a scrim, and content behind a non-modal surface stays undimmed and usable.
Fit: Modal dialogs that block the page but render with no backdrop or a backdrop so faint the page still looks live, so people click the page and nothing happens. Apple's sheet guidance: on macOS "the parent window is dimmed while the sheet is onscreen, signaling that people can't interact with it", and visionOS dims the parent the same way. On the web `::backdrop` exists only for top-layer elements (`showModal()`, popovers, fullscreen), so the dim follows modality for free when the native element is used.
Avoid: Non-modal panels, inspectors and iOS nonmodal sheets that people use alongside the page: dimming implies the page is blocked when it is not (Apple: nonmodal sheets let people "affect the parent view without dismissing the sheet"). Stacked modals each adding their own scrim until the page is black: dismiss the first before presenting the next (Apple modality). Dimming as decoration for marketing popups, which NN/g ties to annoyance and lost trust.
Fit-facts: transition, p.platforms, p.input
Forms:
- scrim-fade [micro]: backdrop fades from transparent to the scrim color with the dialog's entry, out with its exit.
- scrim-static [none]: backdrop appears at full strength with no fade; reduced motion and frequent dialogs.
- recede [large]: the page behind scales to about 0.95 to 0.97 and rounds its corners while dimmed, iOS-sheet style; only for sheets on touch platforms in balanced or expressive registers.
Costs: a11y 2.3.3 (fade and recede), 1.4.11 (the dialog edge must still be distinguishable against the scrim) · effort S · the recede form scales the whole page, which is expensive on long documents
Build: Use `<dialog>.showModal()` and style `dialog::backdrop { background: rgb(0 0 0 / .5) }` (the MWG top-layer guide uses 0.5) with a transition on `background-color`, `display` and `overlay` plus `@starting-style` transparent. In a dark theme raise the dim or add a slight blur rather than lowering the alpha, because a dark page barely darkens. On native, use the platform's modal presentation, which dims for you. Use the app's own scrim token where one exists.
Verify: Open each modal: the page behind is visibly dimmed and does not respond to clicks; open each non-modal panel: the page behind is not dimmed and stays usable.
Sources: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/sheets.json · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/modality.json · https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::backdrop · https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/animate-to-from-top-layer · https://www.nngroup.com/articles/modal-nonmodal-dialog/ · loupe reel 4#16
Verified: 2026-12-20

### motion.masked-reveal · Masked reveal for a meaningful arrival
Tier: signature · Grade: S · P2
Surfaces: product.arrival
Platforms: web, ios, android
Is: A result, a new item or a reached step is revealed by a directional wipe through `clip-path` or a mask instead of a plain fade.
Fit: One arrival per product that means something to the person (a generated result appearing, a milestone reached, the answer of a calculator) on a core-verb surface, where direction tells them where it came from. The reel's claim (loupe digest r4#15) is that a wipe "reveals with direction and reads as an arrival" while a fade reads as appearance; loupe kept it only with that condition.
Avoid: Section entrances on scroll: the same wipe on every block is the same-entrance slop tell (loupe slop catalog), and NN/g's scrolljacking findings (research/02 "Animation in general") apply to scroll-driven reveals. Utilitarian registers, where the emphasis budget is zero. Anything the person waits on repeatedly (search results, list refreshes). Text that must be read during the wipe.
Fit-facts: p.register, p.core_verbs, p.motion_character, brand_asset
Forms:
- clip-wipe [large]: `clip-path: inset(0 100% 0 0)` to `inset(0)` in the reading direction, about one panel duration.
- fade [micro]: a plain opacity fade, for reduced motion where the arrival should still be noticed.
- instant [none]: the content is simply there; utilitarian registers and repeated arrivals.
Costs: a11y 2.3.3 · effort S · counts against the emphasis budget (one per balanced product, two per expressive) · reveal direction must flip in right-to-left locales
Build: Animate `clip-path: inset()` between two `inset()` values (MDN: clip-path interpolates between basic shapes; `none` to a shape does not animate). Direction follows the logical inline direction (`inset(0 0 0 100%)` in RTL). Duration from the app's full-screen or large token, 300 ms (NN/g modal range) to 400 ms (NN/g's large-move ceiling); ease-out. Announce the arrived content with `role="status"` if it changes without navigation.
Verify: The reveal runs once on the chosen arrival only, never on scroll, and under reduced motion the content fades or appears without the wipe.
Sources: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/clip-path · https://www.nngroup.com/articles/animation-duration/ · research/01 A (loupe reel digest r4#15) · loupe craft.md Interface details
Verified: 2026-12-20

### motion.easing-by-role · Easing chosen by what the element is doing
Tier: foundation · Grade: V · P2
Surfaces: product.motion-any
Platforms: web, android, desktop
Is: Each transition is given a role (it appears, it leaves, or it moves while staying on screen) and takes that role's curve, and its duration grows with the distance or size of the change, up to a cap.
Fit: Products with one curve and one duration on everything, where menus feel late, closing feels slow and a long scroll or a large panel feels rushed (research/01 D13). Carbon: "Use `standard-easing` when an element is visible from the beginning to the end of a motion" and "`exit-easing` when removing elements from view", and "the larger the change in distance (traveled) or size (scaling) of the element, the longer the animation takes". Material: transitions that "exit, dismiss, or collapse an element use shorter durations", small areas short and large areas long. NN/g: appearing needs "a subtly longer duration" than disappearing.
Avoid: Products with one or two transitions, where three curves are ceremony. Apple platforms and Material 3 Expressive, which use springs: Material says its easing and duration set "is no longer maintained" for components; use the platform's springs (motion.spring-families). An accelerate curve on something that only hides nearby and will return, such as a drawer: Material keeps the two-way curve so it reads as retrievable. Durations scaled without a cap: NN/g, "At 500ms, animations start to feel like a real drag". Frequent and keyboard-driven surfaces, which take no motion whatever the curve. Accelerating exits are contested: Carbon, Material and NN/g use them, while Emil Kowalski uses ease-out for exits too; pick one per product and hold it.
Fit-facts: motion_tokens, motion_count, transition, p.register
Forms:
- role-map [none]: every existing transition is assigned to appears, leaves or stays, and takes the enter, exit or standard curve that motion.tokens defines; a resize or a move on screen eases both ways.
- distance-steps [none]: two or three durations by how far or how large the change is (a tooltip, a panel, a full-screen move) instead of one number.
- springs [none]: on platforms with spring tokens, one spatial and one effects spring take the place of the curves.
Costs: a11y 2.3.3 (reduced motion removes the travel whatever the curve) · effort S
Build: The curves themselves come from motion.tokens; this block is the mapping and the distance rule. Durations 100 to 500 ms (NN/g), exits about two thirds of entrances (motion.softer-exits). For scroll-to-top and similar, scale time with distance and cap it. Use the app's own tokens where they exist.
Verify: Open and close a menu, a dialog and a side panel: each arrives decelerating, leaves faster than it came, and the larger surface takes longer than the smaller one.
Sources: https://carbondesignsystem.com/elements/motion/overview/ · https://m3.material.io/styles/motion/easing-and-duration/applying-easing-duration · https://www.nngroup.com/articles/animation-duration/ · https://emilkowal.ski/ui/7-practical-animation-tips · research/01 D13
Verified: 2026-12-25

### motion.stagger-entrance · Items of a new view arrive in a short stagger
Tier: feel · Grade: V · P2
Surfaces: list, card
Platforms: web, ios, android, desktop
Is: When a view opens, its first screenful of items fades or rises in one after another a few milliseconds apart, instead of all at once.
Fit: A view reached by a deliberate step (opening a board, a results page, a sheet) whose items would otherwise pop in as one block, where the order of arrival shows the reading order (research/01 E2#3). Material's rule is the only number found: "Do not wait for each item to fully animate before introducing the next item. Begin each item's staggered entrance no more than 20ms apart".
Avoid: Lists that update, filter or are revisited many times a day: Apple, "generally avoid adding motion to UI interactions that occur frequently", and the frequency gate refuses it there. Long lists: at 20 ms an item, the twenty-fifth is still waiting when NN/g's 500 ms mark passes, where animations "start to feel like a real drag". Content the person came to read. Running it again when data refreshes or on Back. Used on every section as the page scrolls, it is the scroll-fade tell in rules/trends.json.
Fit-facts: count_in_container, transition, reduced_motion, p.frequency
Forms:
- stagger-first-screen [micro]: opacity and a few pixels of travel on the first eight to ten items, 20 ms apart, the whole sequence done inside 300 ms; later items appear with no delay.
- group-fade [none]: the container fades in once, or the items simply appear; what reduced motion and frequent surfaces get.
Costs: a11y 2.3.3, 2.2.2 (it ends by itself, well under five seconds) · effort S · delays the last item's appearance
Conflicts: load.skeleton-layout-true
Build: Animate opacity and transform only, with `animation-delay: calc(var(--i) * 20ms)` capped at the tenth item, durations from the app's motion tokens. Items are in the DOM and focusable from the first frame. Under `prefers-reduced-motion: reduce`, no delay and no travel.
Verify: Open the view: the last visible item is fully shown within 300 ms; with reduced motion on, everything shows at once; refreshing the data does not replay it.
Sources: https://m1.material.io/motion/choreography.html · https://developer.apple.com/design/human-interface-guidelines/motion · https://www.nngroup.com/articles/animation-duration/ · https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html · research/01 E2#3
Verified: 2026-12-27
