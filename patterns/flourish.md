# Flourish

Contents: fl.toggle-squash, fl.bouncy-switch, fl.magnetic-button, fl.velocity-tilt, fl.liquid-fill, fl.like-pop, fl.particle-burst, fl.mouse-spotlight, fl.border-glow, fl.card-tilt, fl.card-parallax, fl.card-flip, fl.card-swipe-stack, fl.accordion-strips, fl.avatar-fan, fl.carousel-depth, fl.text-decode

### fl.toggle-squash · Toggle squash
Tier: signature · Grade: S · P2
Surfaces: input.switch
Platforms: web, desktop
Requires: register!=utilitarian
Is: While a custom switch's thumb travels, its leading edge moves first and its trailing edge follows, so the thumb stretches along the track and lands round.
Fit: A hand-built web switch on a settings surface people visit occasionally, in a product whose motion character is physical or playful. The owner's note asks for each edge animated separately; loupe keeps it pleasure-tier and counts it against the emphasis budget. NN/g puts simple toggle feedback at about 100 ms, so the stretch has to read inside a very short move.
Avoid: Any native switch (UISwitch, SwiftUI Toggle, Android Switch, Safari's `<input type=checkbox switch>`): the platform already stretches the thumb, so rebuilding one to get the effect loses the platform's accessibility and haptics (loupe). Screens with many switches in a list (notification matrices, permission grids): count_in_container of 5 or more makes it constant-frequency and the gate allows no motion. Switches whose effect is slow or remote (a toggle that waits on the server): the stretch says "done" before the state is true. Apple: a switch belongs in a list row, so a switch used as a page-level toggle button is the wrong control to polish.
Fit-facts: transition, count_in_container, reduced_motion, p.register, p.motion_character, p.frequency
Forms:
- native-switch [none]: replace the custom switch with the platform control (`<input type=checkbox switch>` where supported, a checkbox elsewhere); it gets role switch and the system's own thumb motion for free.
- edge-lag [micro]: the thumb's two edges move on separate timings, leading edge first, trailing edge a beat later; total travel inside the toggle duration.
- press-stretch [micro]: the thumb widens on pointer down and slides on release, the way native switches signal the press before the change.
- instant [none]: thumb position and track colour change in one frame; the state is still clear from position and a 3:1 track contrast. Reduced motion and frequent lists use this.
Costs: a11y 2.3.3, 1.4.11 (thumb and track contrast in both states), 4.1.2 (role switch and aria-checked on a custom control) · effort S · custom-control maintenance that a native switch avoids
Conflicts: fl.bouncy-switch
Build: Draw the thumb as a track-wide layer clipped with `clip-path: inset(0 <right> 0 <left> round 999px)` and transition the two inset values with different delays, so the round ends never scale (owner: clip, not `scaleX`). Duration about 100 ms (NN/g, toggles) up to the app's short motion token; the trailing-edge delay has no sourced number, tune it by eye inside that total. Gate under `@media (prefers-reduced-motion: no-preference)`. Use the app's own easing token where it exists.
Verify: Toggle the switch with a mouse and with Space: the thumb stretches and lands round in under the short motion token, Space changes state with role switch announced, and with reduced motion on the thumb jumps.
Sources: research/01 O1 · research/01 O33 · loupe references/augment/craft.md "Interface details" · loupe research/digests/24-practitioner-reels.md r3#1 · research/02 COUNTER-EVIDENCE "Conflicting numeric advice" · https://www.nngroup.com/articles/animation-duration/ · https://webkit.org/blog/15054/an-html-switch-control/ · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/toggles.json
Verified: 2026-12-20

### fl.bouncy-switch · Bouncy switch
Tier: signature · Grade: S · P2
Surfaces: input.switch
Platforms: web, ios, android
Requires: register=expressive
Is: A switch thumb overshoots past its end stop and springs back into place.
Fit: Rarely: a single switch that is itself a core verb of an expressive product (a game's sound on/off, a kids' app setting) where the product already uses spatial springs. Josh Comeau shows `linear()` makes the overshoot cheap in CSS. The owner's own note prefers squash: it keeps the physical feel without the overshoot.
Avoid: Anywhere squash would do (owner). Frequent or listed switches: overshoot lengthens the settle past NN/g's ~100 ms for toggles, and Material keeps overshoot to spatial springs, never to state changes. Toggles that take effect slowly or fail: a bounce implies a firm landing. Utilitarian and balanced registers. A switch someone flips with the keyboard repeatedly (Emil: never animate keyboard-initiated actions).
Fit-facts: transition, count_in_container, motion_tokens, reduced_motion, p.register, p.motion_character
Forms:
- spring-overshoot [micro]: thumb travels with a `linear()` spring that passes the end by a few pixels and settles.
- critically-damped [micro]: same spring with bounce 0, so it decelerates into place with no overshoot; use when the product has springs but this control should be calm.
- instant [none]: position and colour change in one frame.
Costs: a11y 2.3.3, 1.4.11 · effort S · an interrupted CSS transition does not carry momentum the way a JS spring does (Comeau), so rapid re-toggles look stiff
Conflicts: fl.toggle-squash
Build: Store the spring as a custom property holding a `linear()` curve of about 50 points (Comeau), with a cubic-bezier fallback set first and the spring overriding it inside `@supports (transition-timing-function: linear(0, 1))`. Overshoot limited to the track padding so the thumb never leaves the track. Settle time from the app's spring or medium token; with none, 300 ms (Emil's ceiling) is the upper end and NN/g's 100 ms for toggles the lower. Reduced motion: drop to the instant form.
Verify: Flip the switch: the thumb passes its end, returns and settles inside the track within the medium token, and a rapid second flip reverses without a visible jump.
Sources: research/01 O19 · research/01 O33 · research/02 M1.14 · research/02 COUNTER-EVIDENCE "Conflicting numeric advice" · https://www.joshwcomeau.com/animation/linear-timing-function/ · https://www.nngroup.com/articles/animation-duration/ · https://emilkowal.ski/ui/you-dont-need-animations
Verified: 2026-12-20

### fl.magnetic-button · Magnetic button
Tier: signature · Grade: S · P2
Surfaces: button.cta
Platforms: web, desktop
Requires: input:pointer, register!=utilitarian
Is: As the cursor enters a zone around a call-to-action, the button's visual (and its label a little further) drifts toward the cursor, then returns on leave.
Fit: One hero call-to-action on a marketing or portfolio page seen once per visit, on desktop with a mouse, in an expressive register that already spends its emphasis there. The recording caps the offset at 10 px and labels it desktop only.
Avoid: Any app surface people return to: the pull fights the user's own aim. Apple's pointer guidance calls purely decorative pointer effects ones that "distract and even irritate people", and warns that an oversized hit region makes people feel "it takes a lot of effort to pull the pointer away", which is what magnetism simulates. Moving the visual but not the hit area leaves the two out of line; moving the hit area moves the target under the user. Touch and pen (no hover; it does nothing or fires on tap). Buttons in a row or near other targets (the drift crowds neighbours). Under reduced motion. loupe lists it as a hover-theatrics tell when applied product-wide.
Fit-facts: hover_gated, reduced_motion, press_feedback, p.input, p.register, p.core_verbs
Forms:
- lean [micro]: translate the button toward the cursor up to the cap, the label a little further, eased back on leave.
- hover-lift [micro]: a plain hover scale or tint with no pursuit; Apple's recommended hover treatment for a standalone control, and what most products should pick instead.
- static [none]: no pointer response beyond the normal hover colour.
Costs: a11y 2.3.3, 2.5.8 (the drawn button must not drift off its own target area) · effort M · JS pointermove listener and rAF loop on the page
Build: Listen to `pointermove` on an activation zone around the button (recording C2#5 shows one; its size is unsourced, keep it clear of neighbouring targets), only when `matchMedia('(hover: hover) and (pointer: fine)')` matches and reduced motion is off. Translate with the individual `translate` property, clamped to 0–10 px (recording C2#5 cap); the label moves further than the button (reel r3#3); no source gives the ratio. Keep the hit area fixed. Ease back on `pointerleave` with the app's short token. Never on `:focus-visible`.
Verify: With a mouse the button drifts at most 10 px and clicks still land where the button is drawn; on a touch device and with reduced motion it does not move at all.
Sources: research/01 O9 · research/01 §C2 #5 · loupe research/digests/24-practitioner-reels.md r3#3 · loupe references/augment/craft.md "Interface details" · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/pointing-devices.json · https://developer.mozilla.org/en-US/docs/Web/CSS/@media/hover · https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
Verified: 2026-12-20

### fl.velocity-tilt · Velocity tilt
Tier: signature · Grade: S · P2
Surfaces: input.slider
Platforms: web, ios, android
Requires: register!=utilitarian
Is: While a slider is dragged, its floating value bubble tilts in proportion to drag speed and rights itself when the drag slows or ends.
Fit: A continuous slider whose exact value matters less than the feel of setting it (volume, a playful size or mood control, a creative tool's brush size) in an expressive product. WWDC18 "Designing fluid interfaces": motion should carry the gesture's velocity, not just its position, and projection works for rotation as well as position.
Avoid: Stepped or precise sliders (prices, dates, numeric inputs where the bubble is the readout): a rotating readout is harder to read while dragging (loupe). Sliders moved by arrow keys: keyboard steps have no velocity and must show the plain bubble. Dense filter panels with several range sliders (frequent use). Bubbles that carry text longer than a short number: rotated text wraps and clips.
Fit-facts: transition, reduced_motion, shortcut, p.register, p.input, p.motion_character
Forms:
- swing [micro]: the bubble rotates around its anchor point by an angle scaled to drag velocity, clamped, and springs to 0° when velocity drops.
- lag [micro]: the bubble trails the thumb by a few pixels at speed with no rotation, keeping the number upright; the safer form for anything read while dragging.
- upright [none]: the bubble tracks the thumb exactly.
Costs: a11y 2.3.3, 2.5.7 (a slider already has single-pointer click-to-set and arrow keys; keep them) · effort M · per-frame JS during drag
Build: Track velocity from successive `pointermove` events (smoothed over the last few samples), map to `rotate` clamped to a small angle, origin at the bubble's tail where it meets the thumb, and release with a spring (`linear()` curve or a JS spring so interrupted drags keep momentum, per Comeau and WWDC18). No source gives an angle; start low (single-digit degrees) and keep the number legible. Skip the tilt on keyboard input and under reduced motion.
Verify: Drag fast and slow: the bubble tilts only while moving fast and its number stays readable; press arrow keys and the bubble stays upright.
Sources: research/01 O10 · loupe research/digests/24-practitioner-reels.md r3#9 · loupe references/augment/craft.md "Interface details" · research/02 COUNTER-EVIDENCE "Magnetic button, velocity tilt, liquid fill" · https://developer.apple.com/videos/play/wwdc2018/803/ · https://www.joshwcomeau.com/animation/linear-timing-function/
Verified: 2026-12-20

### fl.liquid-fill · Liquid fill
Tier: signature · Grade: S · P2
Surfaces: button.like
Platforms: web, ios, android
Requires: register=expressive
Is: On like, the heart icon fills from the bottom with liquid whose surface sloshes and then settles flat.
Fit: A like or favourite that is the product's core verb in an expressive consumer app, used a few times a session at most, where the slosh is the brand's motion character. No usability evidence found for or against (research/02).
Avoid: Feeds where people like many items quickly: the settle outlasts the action and the gate allows micro at most. Icons with a count or label drawn over or inside the shape: a part-filled shape gives text two backgrounds, and the filled state must still differ from empty at 3:1 (WCAG 1.4.11). Small icons, where the wave is a pixel or two tall and reads as noise. Likes that can fail: the fill must not complete before the server agrees unless the app is already optimistic with rollback.
Fit-facts: optimistic, transition, count_in_container, reduced_motion, p.register, p.core_verbs, p.frequency
Forms:
- slosh [micro]: the fill rises with a wave on its surface that damps out.
- rise [micro]: the fill rises with a flat surface; keeps the "filling" metaphor at a fraction of the cost.
- swap [none]: outline icon becomes filled icon in one frame.
Costs: a11y 2.3.3, 1.4.11 (filled vs empty state at 3:1), 4.1.2 (aria-pressed on the toggle) · effort M · SVG or canvas animation per icon
Conflicts: fl.like-pop
Build: An SVG heart used as a `clipPath` over a rect whose top edge is a sine path; animate the rect's `translate` upward and the wave's amplitude down to 0. Rise in the app's medium token; the slosh may run past it but the filled state must be readable at the end of the rise. Drive state from `aria-pressed`; under reduced motion swap at once. If likes are optimistic, roll the fill back on failure.
Verify: Like an item: the heart reads as filled at the end of the rise, the count beside it stays legible throughout, and with reduced motion the icon swaps instantly.
Sources: research/01 O11 · loupe research/digests/24-practitioner-reels.md r3#10 · loupe references/augment/craft.md "Interface details" · research/02 COUNTER-EVIDENCE "Magnetic button, velocity tilt, liquid fill" · https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
Verified: 2026-12-20

### fl.like-pop · Like pop with haptic
Tier: signature · Grade: S · P2
Surfaces: button.like
Platforms: web, ios, android
Requires: register!=utilitarian
Is: On like, the icon scales up past its size and back (a quick overshoot) and, where the device supports it, fires one short vibration.
Fit: A like, vote or save that is the core verb of a consumer app, on touch devices. Apple's haptics guidance: a haptic should complement visual feedback and build a clear cause-and-effect link; a light impact is Apple's haptic for a collision between small UI objects, the closest match to a tap that pops.
Avoid: Treating the vibration as the signal: Safari has no Vibration API, so on iPhone the web form is visual only, and Apple says haptics must be optional. The iOS `<input switch>` haptic hack is unsupported and reportedly patched (research/02 M12.1). Rapid-fire liking in a feed: Apple warns a haptic that is right occasionally "become[s] tiresome when it plays frequently". Desktop pointer use, where vibrate does nothing. Unliking: no pop on the reverse action.
Fit-facts: optimistic, transition, count_in_container, reduced_motion, p.input, p.platforms, p.core_verbs
Forms:
- pop-buzz [micro]: scale overshoot plus `navigator.vibrate` of one short pulse on Android web, or the platform's light impact haptic in native apps.
- pop [micro]: the scale overshoot alone; the web form for iOS and desktop.
- swap [none]: outline to filled in one frame, haptic still allowed in native apps unless the person turned haptics off.
Costs: a11y 2.3.3, 4.1.2 (aria-pressed) · effort S · Vibration is limited availability (Chromium only) · native haptics need a user setting to mute
Support: Vibration API limited (Chrome, Edge, Chrome Android; no Safari or Firefox), checked 2026-12-20 on webstatus.dev; fallback: the pop form with no vibration
Conflicts: fl.liquid-fill
Build: Scale keyframes 1 → about 1.2 → 1 on the icon only (`scale` property), inside the app's short token; the peak value is unsourced, keep it below the point where the icon collides with its count. Call `navigator.vibrate?.(10–20)` inside the click handler (MDN: needs sticky user activation; no effect where unsupported); the pulse length is unsourced, keep it under the visual pop. Native: `UIImpactFeedbackGenerator(style: .light)` on iOS, `HapticFeedbackConstants` on Android. Pop only on like, not unlike.
Verify: Like on an Android phone: the icon pops once and the phone buzzes once; on an iPhone and on desktop the pop runs with no error; with reduced motion the icon swaps.
Sources: research/01 O12 · research/02 M12.1 · research/02 COUNTER-EVIDENCE "Web haptics" · https://developer.mozilla.org/en-US/docs/Web/API/Navigator/vibrate · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/playing-haptics.json
Verified: 2026-12-20

### fl.particle-burst · Particle burst on completion
Tier: signature · Grade: S · P2
Surfaces: input.checkbox
Platforms: web, ios, android
Requires: register!=utilitarian
Is: Checking a task fills the box and fires a small burst of dots from it that fades in about a third of a second.
Fit: The checkbox form of feedback.rare-delight. A completion that is rare and earned: the last open task in a list, a streak day, a goal reached. Benji Taylor: "Delight tends to increase as the frequency of feature usage decreases"; Emil Kowalski: delight works "as long as the user will rarely interact with it". The recording marks the burst decorative and fading in 360 ms.
Avoid: Every checkbox in a task app: checking tasks is the frequent action there, and a burst per tick is the daily annoyance Emil describes. Bulk select or "check all" (dozens of bursts). Settings and form checkboxes, which are choices, not completions. Checkboxes reached by keyboard shortcuts. Under reduced motion.
Fit-facts: count_in_container, shortcut, reduced_motion, p.frequency, p.core_verbs, p.register
Forms:
- milestone-burst [micro]: the burst fires only on the completion that clears the list or hits a goal; ordinary ticks get the plain check.
- every-tick-burst [micro]: a burst on every completion; only for a product whose completions are few per day (a habit tracker with three habits).
- check-only [none]: the box fills and the title strikes through, no particles.
Costs: a11y 2.3.3 · effort S · a canvas overlay or a small library
Build: A small burst (canvas-confetti defaults to 50 particles; for a checkbox-sized burst start well below that) anchored at the checkbox's rect, faded out by 360 ms (recording C3#9). With canvas-confetti set `disableForReducedMotion: true`; hand-built, gate on `matchMedia('(prefers-reduced-motion: no-preference)')`. Fire after the state change, never delay it. Draw on a `pointer-events: none` overlay so it never blocks the next click.
Verify: Complete an ordinary task: no burst; complete the last one: one burst that is gone within about 0.4 s; with reduced motion, none.
Sources: research/01 §C3 #9 · research/02 M1.12 · https://benji.org/family-values · https://emilkowal.ski/ui/you-dont-need-animations · https://github.com/catdad/canvas-confetti
Verified: 2026-12-20

### fl.mouse-spotlight · Mouse spotlight
Tier: signature · Grade: S · P2
Surfaces: card
Platforms: web, desktop
Requires: input:pointer, register!=utilitarian
Is: A soft radial light inside a dark card follows the cursor while it is over the card and disappears on leave.
Fit: A small set of feature cards on a dark marketing or portfolio page, desktop only, where the light is part of the brand. It signals "this card is under the pointer" without moving layout.
Avoid: Touch, where nothing hovers. Light themes (the light washes out text instead of lifting the card). Cards whose text sits where the light passes: a bright spot under text drops its contrast mid-read. Grids of dozens of cards and app surfaces (Apple: decorative pointer effects "distract and even irritate people"). Treating it as the hover signal for a clickable card: the card still needs a real hover and focus state.
Fit-facts: hover_gated, hover_rules, dark_theme, reduced_motion, p.input, p.register
Forms:
- follow [micro]: a radial gradient centred on the cursor position inside the card, fading in on enter and out on leave.
- static-glow [none]: a fixed soft highlight at the card's top edge on hover and focus; no pointer tracking.
- plain [none]: no light; normal hover and focus states only.
Costs: a11y 2.3.3, 1.4.3 (text contrast at the brightest point of the light), 2.4.7 (focus state does not rely on the light) · effort S · one pointermove listener per grid
Build: One `pointermove` listener on the grid writes `--x` and `--y` (pointer position relative to each card) as custom properties; the card's `::before` paints `radial-gradient(<size> circle at var(--x) var(--y), <light>, transparent)` with `pointer-events: none`. Wrap in `@media (hover: hover) and (pointer: fine)`. Light colour from the app's own tokens at low alpha; check text contrast with the light centred on the text.
Verify: Move the mouse across a card: the light follows; centre it on body text and measure 4.5:1; on a touch device nothing changes.
Sources: research/01 §C2 #6 · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/pointing-devices.json · https://developer.mozilla.org/en-US/docs/Web/CSS/@media/hover
Verified: 2026-12-20

### fl.border-glow · Border glow
Tier: signature · Grade: S · P2
Surfaces: card
Platforms: web, desktop
Requires: input:pointer, register!=utilitarian
Is: A glow on a card's border follows the cursor around the perimeter, brightest on the edge nearest the pointer.
Fit: A handful of cards on a dark expressive landing page, desktop, where an outline-led look is the brand. It keeps the card body quiet, so it suits cards with dense text better than an interior spotlight.
Avoid: Touch (no hover). Using the glow as the focus indicator: it follows the mouse, not focus, and a keyboard user sees nothing. App surfaces and long grids. Light themes, where a coloured border glow reads as an error or selection state. Products that already use a coloured border for selection: the two states blur.
Fit-facts: hover_gated, hover_rules, dark_theme, reduced_motion, p.input, p.register
Forms:
- tracking-rim [micro]: a gradient border whose bright arc points at the cursor.
- focus-rim [none]: a static full border highlight on hover and `:focus-visible`; doubles as a visible focus state.
- plain [none]: the card's ordinary border.
Costs: a11y 2.3.3, 2.4.7 (keep a separate focus indicator), 1.4.11 (selection borders keep 3:1) · effort S
Build: A pseudo-element the card's size with a 1–2 px padding, background `radial-gradient` (or `conic-gradient` from the angle to the cursor) positioned from `--x`/`--y` custom properties, cut to a ring with `mask` + `mask-composite: exclude` over a content-box and border-box layer (Masks are Baseline widely available). Gate on `(hover: hover) and (pointer: fine)`. Glow colour from the app's accent token at low alpha.
Verify: Hover a card with a mouse: the bright edge follows the pointer; Tab to it: a separate focus ring shows; on touch nothing changes.
Sources: research/01 §C5 #8 · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/pointing-devices.json · https://developer.mozilla.org/en-US/docs/Web/CSS/@media/hover · https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
Verified: 2026-12-20

### fl.card-tilt · Card tilt
Tier: signature · Grade: S · P2
Surfaces: card
Platforms: web, desktop
Requires: input:pointer, register=expressive
Is: A card rotates in 3D toward the pointer's position while hovered and returns flat on leave.
Fit: A single showcase object a person is meant to inspect (a product box, a trading card, a membership card) on a desktop page, where the tilt imitates turning a physical thing in hand. The recording caps rotation at 10°.
Avoid: Grids of content cards and any card with text people read: the text skews while the pointer moves. Touch (no hover; device-orientation versions need a permission prompt and move while the person is still). People with vestibular disorders: WCAG 2.3.3 covers motion triggered by interaction, and A List Apart notes the risk scales with motion relative to the screen, so large tilting cards are worse than small ones. Clickable cards: the hit area shifts in 3D under the cursor.
Fit-facts: hover_gated, reduced_motion, p.input, p.register, p.core_verbs
Forms:
- pointer-tilt [micro]: rotateX/rotateY mapped from the pointer's offset from the card centre, clamped to the cap, eased back on leave.
- lift [micro]: a small scale and shadow on hover with no rotation (Apple's hover lift for a standalone object).
- flat [none]: no transform; hover tint only.
Costs: a11y 2.3.3 · effort S · per-frame JS during hover
Conflicts: fl.card-parallax, fl.card-flip, fl.mouse-spotlight, fl.border-glow, surface.press-elevation
Build: `perspective` on the parent (or `transform: perspective()`); on `pointermove` set `rotate` via rotateX/rotateY from the pointer's normalised offset, clamped to 0–10° (recording C5#1 cap); smaller cards tolerate more angle than full-width ones. Return on `pointerleave` with the app's short token. Gate on `(hover: hover) and (pointer: fine)` and `prefers-reduced-motion: no-preference`.
Verify: Hover the card with a mouse: it tilts no more than 10° and returns flat on leave; with reduced motion or on touch it never tilts.
Sources: research/01 §C5 #1 · https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html · https://alistapart.com/article/designing-safer-web-animation-for-motion-sensitivity/ · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/pointing-devices.json
Verified: 2026-12-20

### fl.card-parallax · Card parallax
Tier: signature · Grade: S · P2
Surfaces: card
Platforms: web, desktop
Requires: input:pointer, register=expressive
Is: The layers inside a card (photo, title, price) shift by different amounts as the pointer moves, so the card reads as having depth.
Fit: A few large hero or product cards on a desktop showcase page whose content is image-led. The recording places the photo at 0 px and the title at 30 px depth.
Avoid: WCAG 2.3.3 names parallax as a typical non-essential motion, and A List Apart calls multi-speed layers a likely vestibular trigger. Any card where the moving layer is text people must read (the price shifting under the eye). Touch. Lists of many cards. Combined with tilt on the same card (two depth cues fighting).
Fit-facts: hover_gated, reduced_motion, p.input, p.register, p.core_verbs
Forms:
- layer-shift [micro]: each layer translates by its depth factor times the pointer's offset from centre; text layers move least.
- image-only [micro]: only the photo shifts, all text stays fixed; keeps depth without moving anything read.
- flat [none]: no layer movement.
Costs: a11y 2.3.3 · effort M · layered markup and a pointermove handler
Conflicts: fl.card-tilt, fl.card-flip, fl.mouse-spotlight
Build: Give each layer a `--depth` (0 for the background image up to the recording's 30 px for the frontmost); on `pointermove` set `translate` on each to `depth × normalised offset`. Clamp total travel; return on leave with the app's short token. Gate on `(hover: hover) and (pointer: fine)` and `prefers-reduced-motion: no-preference`; reduced motion is the flat form.
Verify: Move the mouse over the card: layers shift by at most their depth and text stays readable; with reduced motion nothing moves.
Sources: research/01 §C5 #3 · https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html · https://alistapart.com/article/designing-safer-web-animation-for-motion-sensitivity/
Verified: 2026-12-20

### fl.card-flip · Card flip
Tier: signature · Grade: S · P2
Surfaces: card
Platforms: web, ios, android
Requires: register!=utilitarian
Is: A card turns 180° on a click or tap to show more detail on its back.
Fit: Content that really has two sides a person flips on purpose: flashcards (prompt and answer), a quiz reveal, a membership card's front and back. The flip is the metaphor, and the control that flips it is visible.
Avoid: Hiding product details, prices or specs on the back of grid cards: NN/g notes hidden content "may be missed altogether" and each reveal adds interaction cost. Hover-triggered flips (fail on touch and keyboard, and the content vanishes when the pointer slips). Cards that also navigate on click: two actions on one surface with no signifier. Backs that can be longer than the front (the card height jumps or the text clips).
Fit-facts: hover_gated, reduced_motion, p.purpose, p.register
Forms:
- flip-button [large]: a visible "Show answer" or turn button rotates the card on Y; the hidden side is `inert` until shown.
- crossfade [micro]: the back fades in over the front in the same box; no rotation, so no vestibular cost.
- expand-inline [none]: the detail appears below the front with a disclosure button; the honest form for anything that is not a two-sided object.
Costs: a11y 2.3.3, 4.1.2 (the turn control is a button with aria-pressed or aria-expanded), 2.4.3 (focus moves to the revealed side) · effort M · equal-height faces
Conflicts: fl.card-tilt, fl.card-parallax, nav.shared-element-expand
Build: Container with `perspective`; inner wrapper `transform-style: preserve-3d` animating `rotate: y 180deg` (recording C5#4); both faces `backface-visibility: hidden` (Baseline widely available), back pre-rotated 180°. Set `inert` on the face turned away so screen readers and Tab skip it. Duration from the app's medium token. Reduced motion uses crossfade. Size the card to the taller face.
Verify: Press the turn button with the keyboard: the back shows, focus lands on it, the front is no longer in the tab order, and with reduced motion it crossfades instead of rotating.
Sources: research/01 §C5 #4 · research/01 §C "How these enter the catalogue" · https://www.nngroup.com/articles/accordions-on-desktop/ · https://developer.mozilla.org/en-US/docs/Web/CSS/backface-visibility
Verified: 2026-12-20

### fl.card-swipe-stack · Card swipe stack
Tier: signature · Grade: S · P2
Surfaces: card.stack
Platforms: web, ios, android
Requires: register!=utilitarian
Is: The top card of a stack follows the finger, rotates as it is dragged, and is thrown off on release past a distance or speed, revealing the next card already beneath.
Fit: A one-at-a-time decision queue on touch where each card gets a quick binary choice (review flashcards, triage, pick-or-pass). WWDC18: use the release velocity and project where the card would land, rather than position alone.
Avoid: Browsing content people want to compare (one card at a time hides the rest). Decisions that are costly to reverse with no undo: NN/g says swipe causes accidental actions and needs confirmation or an easy, salient undo. Desktop-first products. Any build with no buttons: WCAG 2.5.7 needs a single-pointer non-drag path and 2.5.1 rules out a flick as that path. Screens where a horizontal swipe is also the system back gesture.
Fit-facts: restore_path, reduced_motion, shortcut, p.input, p.core_verbs, p.platforms
Forms:
- throw [large]: the card tracks the finger 1:1 with rotation proportional to horizontal offset; release past a distance or with enough velocity throws it off along the projected path, else it springs back.
- buttons-first [micro]: visible Pass and Keep buttons animate the same throw; swipe is the shortcut, not the only way.
- list [none]: the same queue as a list with per-item actions; reduced motion and keyboard users get the decision without the throw.
Costs: a11y 2.5.7, 2.5.1, 2.1.1 (arrow or letter keys for both choices), 2.3.3, 4.1.3 (announce the decision) · effort L · pointer capture, velocity projection, undo
Conflicts: list.swipe-actions
Build: Pointer Events with `setPointerCapture`; translate 1:1 during drag, `rotate` proportional to x offset. On release, project the end position from velocity and a deceleration rate (WWDC18) and commit if it crosses the threshold; owner O26 gives about a third of the width or about 0.5 px/ms as the commit values for a drawer, a usable starting pair. Keep the next card rendered beneath. Visible buttons of at least 24×24 CSS px; Undo returns the last card. Reduced motion: commit with a fade, no throw.
Verify: Decide three cards with buttons only, then with the keyboard only, then undo the last one: each path works and the undone card returns to the top.
Sources: research/01 §C5 #5 · research/01 O26 · https://developer.apple.com/videos/play/wwdc2018/803/ · https://www.nngroup.com/articles/contextual-swipe/ · https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html · https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html
Verified: 2026-12-20

### fl.accordion-strips · Accordion strips
Tier: signature · Grade: S · P2
Surfaces: card.row
Platforms: web, desktop
Requires: register!=utilitarian
Is: A row of narrow image strips where the hovered or selected strip widens to show its text while the others narrow.
Fit: A small set (three to six) of visual categories or chapters on a desktop landing page where the images carry the choice and the text is a caption. It works when selection is by click or focus and hover is only a preview.
Avoid: Hover-only reveal: on touch there is no hover, and on desktop the text vanishes when the pointer leaves, which breaks WCAG 1.4.13's persistent and hoverable conditions. Content people need to compare side by side (only one strip is readable at a time; NN/g: hidden content "may be missed altogether"). Narrow viewports, where collapsed strips become slivers. More than about six strips.
Fit-facts: hover_gated, reduced_motion, count_in_container, p.input, p.register
Forms:
- select-to-widen [large]: click, tap or focus selects a strip, which widens and shows its text; hover previews only on fine pointers.
- stacked [none]: below a width breakpoint and on touch, the strips become a vertical list of full cards with their text visible.
- static-grid [none]: equal cards with captions always shown.
Costs: a11y 1.4.13, 2.1.1, 2.3.3, 4.1.2 (strips are buttons or tabs with aria-expanded or aria-selected) · effort M · flex-grow transitions move layout
Build: A flex row; each strip `flex: 1`, the active one `flex: 4–5` (no source; size so its caption fits on one or two lines). Active state set by click, Enter/Space and `:focus-within`, not only `:hover`; hover preview inside `@media (hover: hover) and (pointer: fine)`. Transition `flex-grow` with the app's medium token; reduced motion switches instantly. Collapsed strips keep an accessible name.
Verify: Tab through the strips and press Enter: each widens and its text stays until another is chosen; on a phone the strips are a list with all text visible.
Sources: research/01 §C5 #6 · https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html · https://www.nngroup.com/articles/accordions-on-desktop/ · https://developer.mozilla.org/en-US/docs/Web/CSS/@media/hover
Verified: 2026-12-20

### fl.avatar-fan · Avatar fan-out
Tier: signature · Grade: S · P2
Surfaces: image.avatar-stack
Platforms: web, desktop
Requires: register!=utilitarian
Is: An overlapping stack of avatars spreads apart on hover so each face is fully visible.
Fit: A small group (up to about five faces) on a collaboration surface where seeing who is there matters, on desktop, with names available another way. The spread reveals faces the overlap hid.
Avoid: Hover as the only way to see who is in the stack: touch and keyboard users never see it (loupe). Stacks with a "+12" overflow: the fan cannot show the hidden ones, so a list is needed anyway. Dense tables with a stack per row (constant frequency; the rows jitter as the pointer passes). Layouts with no room beside the stack: the fan overlaps neighbouring controls.
Fit-facts: hover_gated, count_in_container, reduced_motion, p.input, p.audience
Forms:
- fan [micro]: on hover or focus the avatars translate apart to a small gap; a tooltip or label gives each name.
- popover-list [none]: the stack is a button that opens a list of names and faces; works on touch, keyboard and screen readers.
- static [none]: the overlapping stack with an accessible label naming the people.
Costs: a11y 1.4.13, 2.1.1, 2.3.3, 1.1.1 (each avatar has its name as text alternative) · effort S
Build: Each avatar after the first has a negative inline margin; on `:hover` and `:focus-within` transition `translate` to remove the overlap, never the margin (no layout shift). Gate hover inside `(hover: hover)`; give the stack a button that opens the full list for everyone else. Duration from the app's short token; reduced motion keeps the stack still and relies on the list.
Verify: On a touch device and with the keyboard alone, the names of everyone in the stack can be reached; with a mouse the fan opens without shifting surrounding content.
Sources: loupe research/digests/24-practitioner-reels.md r2#5 · loupe references/augment/craft.md "Interface details" · https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html
Verified: 2026-12-20

### fl.carousel-depth · Carousel depth
Tier: signature · Grade: S · P2
Surfaces: scroller.carousel
Platforms: web, ios, android
Requires: register!=utilitarian
Is: In a snapping carousel, side items shrink and blur while the centred item stays full size and sharp, so the focus item stands forward.
Fit: A short, user-driven carousel of visual items (cover art, product shots, themes) where one item at a time is the choice and the neighbours are a hint that more exist.
Avoid: Side items whose names or prices must be read: blur lowers legibility (loupe), and a person scanning for one item has to scroll through each. Auto-advancing carousels: NN/g found people take them for ads and they move before they are read; WCAG 2.2.2 requires a pause. Long carousels. Low-end devices: `filter: blur()` on several moving items costs paint every frame.
Fit-facts: contained, reduced_motion, p.register, p.purpose
Forms:
- scroll-linked [micro]: scale and blur of each item follow its distance from the centre, driven by a view timeline as the person scrolls.
- snapped-dim [none]: the snapped item is full opacity and side items dim, set by snap state with no scroll-linked motion; names stay sharp.
- plain [none]: equal items with a visible peek of the next.
Costs: a11y 2.3.3, 2.2.2 (if it auto-advances), 1.4.3 (names on dimmed or blurred items), 2.1.1 (prev and next reachable) · effort M · paint cost of blur
Support: scroll-driven animations Baseline newly available (2026-10-27), container scroll-state queries limited (Chromium only), CSS carousel scroll buttons and markers limited (Chromium only), checked 2026-12-20 on webstatus.dev; fallback: the snapped-dim or plain form with JS prev/next buttons
Conflicts: scroll.snapped-state
Build: `scroll-snap-type: x mandatory` and `scroll-snap-align: center`. Each item gets `animation-timeline: view(inline)` with keyframes scaling from about 0.85 at the edges to 1 at centre and `filter: blur()` of a few px at the edges to 0 (no source gives values; keep side names legible or drop blur). Wrap in `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. Add prev/next buttons (`::scroll-button()` where supported, JS buttons elsewhere). Never auto-advance.
Verify: Scroll the carousel: the centred item is sharp, the names of side items can still be read, prev/next work by keyboard, and with reduced motion items do not scale.
Sources: loupe research/digests/24-practitioner-reels.md r2#9 · loupe references/augment/craft.md "Interface details" · research/02 COUNTER-EVIDENCE "Carousels" · https://www.nngroup.com/articles/auto-forwarding/ · https://developer.chrome.com/blog/carousels-with-css
Verified: 2026-12-20

### fl.text-decode · Text decode on a value just revealed
Tier: signature · Grade: S · P2
Surfaces: text.revealed
Platforms: web, desktop
Requires: register!=utilitarian
Is: A short value the person asked to see resolves out of cycling characters into its final string, once, while the final string is in the document from the first frame.
Fit: A short string that is being revealed or produced at the person's request: a generated key, a recovery code, a result just computed. Once per request. loupe's slop catalogue allows "a decode effect only when content really is being revealed (a code or a secret the person asked to see), with the final string exposed to assistive technology from the start". The owner's sixth recording shows the effect on a headline, which is the case the tells list names.
Avoid: Static copy: headlines, labels, navigation, marketing lines. That text was never hidden, the scramble delays reading on every visit, and it is the `scramble` entry on the tells list. Anything longer than a few words. Text the person must read to act: errors, prices, instructions. Replays on scroll, hover or route change. A proportional face in a box sized by its content, where every cycle changes the line's width.
Fit-facts: transition, reduced_motion, p.frequency
Forms:
- decode-once [micro]: characters cycle and lock in reading order, once, when the person triggers the reveal.
- fade-in [micro]: the final string fades in with no cycling; the calmer form for balanced registers.
- plain [none]: the value is simply there. Reduced motion, a repeat reveal, and every static string.
Costs: a11y 2.2.2 (movement that starts by itself and runs past five seconds needs a pause control, so the decode starts on the person's action and ends), 2.3.3 (reduced motion gets the plain form), 1.3.1 (the final string is the text in the document) · effort S
Build: Put the final string in the element as real text and draw the cycling characters in a sibling with `aria-hidden="true"`, which "removes that element and all of its children from the accessibility tree" (MDN); the real text is visually hidden until the cycle ends, then the sibling is removed. Size the box to the final string (a monospace face and an inline size in `ch`) so nothing around it moves; web.dev names the cost of a shift as people losing "their place while reading if the text moves suddenly". Copy and selection return the final string at every frame. Take the duration from the app's own short tokens. Run it from the reveal handler, never on mount or on intersection. Skip it under `prefers-reduced-motion: reduce`.
Verify: Trigger the reveal with a screen reader running: the value is read once, as the final string, with no stray characters. Copy during the animation and paste: the final string. With reduced motion set the value appears with no cycling. The line's width is the same before, during and after.
Sources: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html · https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-hidden · https://web.dev/articles/cls · loupe references/slop-catalog.md (Motion, scrambled or decoding text) · research/01 F#3
Verified: 2026-12-27
