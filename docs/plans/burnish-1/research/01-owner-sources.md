# 01 · Owner-supplied sources

Three inputs the owner gave on 2026-12-20. Every item here is a practitioner claim with a demo and no evidence. In the catalogue each starts at grade `S` (single-author) unless `02` or `03` corroborates it, and none may enter the report without the fit and cost fields filled.

## A. loupe's reel digest (60 tips)

Not copied here. Read these files in `~/Documents/Personal/loupe`:

- `research/digests/24-practitioner-reels.md`: six @theecommguy reels, 60 tips, each with a disposition (Covered, Added, Sharpened, Conflict).
- `references/augment/craft.md`, section "Interface details and micro-interactions (practitioner reels)": the 18 that became condition-gated checks. The conditions written there are the starting text for each pattern's `Fit` and `Avoid` fields.
- `references/slop-catalog.md`, row "Every button squishes…": loupe flags this same kit as a tell when it is applied across a product without the frequency test. burnish's output must never trip that row.

Reels 5 (15 vibe-coded tells) is a list of things to avoid, not patterns. It feeds the `trend` flag, not the catalogue.

## B. The owner's pattern list (33 items, pasted verbatim; cited as O1 to O33 in list order)

- **Toggle Squash:** while the switch moves, its thumb stretches along the track, then settles round. Animate each edge separately; the leading edge moves first and the trailing edge follows a beat later.
- **Tab Pill Glide:** one shared pill slides under the selected option of a tab bar or nav list. The leading edge arrives at half the duration and the trailing edge catches up. Animate `clip-path`, not `scaleX`, so the round ends never squash.
- **Origin-Aware Menu:** a menu, popover or tooltip grows from the corner of the button that opened it. Set `transform-origin` toward the trigger, and start near 0.9 scale so the growth reads.
- **Search Expand:** a compact search pill unrolls into a full field or command palette. Use a clip and a move so the text never stretches. Skip it where widening would wrap the row around it.
- **Button to Progress:** the button collapses into a progress bar that fills with real progress, then becomes a button again. Use it only when real progress exists. Keep a stable accessible name and a progressbar role that says the value.
- **Hold to Confirm:** while the button is held, a fill crosses it; the action fires when the fill completes, and releasing early drains it back. It has no undo and is hard with tremors or switch devices, so a confirm dialog is the safer guard for destructive actions.
- **Slide to Confirm:** drag a handle to the end of the track to commit. It has the same accessibility costs as hold-to-confirm and needs a keyboard and assistive-tech alternative.
- **Skeleton Handoff:** the loading shimmer sweeps across and reveals the real content as it passes, instead of a hard swap. Any shimmer that runs past 5 s needs a way to stop it (WCAG 2.2.2).
- **Magnetic Button:** the button drifts toward an approaching cursor. It works with a pointer only, needs JS, and moves the target under the user.
- **Velocity Tilt:** a slider's value bubble tilts or swings in proportion to drag speed, then rights itself. It is spring physics, so it only fits a continuous slider.
- **Liquid Fill (heart):** a like icon fills with liquid that sloshes, then settles. It is decorative, and any text over a part-filled shape loses contrast.
- **Heart Pop with Haptic:** a like or vote pops (a quick scale overshoot) and fires a short `navigator.vibrate` pulse. Vibration works on Android only (Safari has no API), so treat it as an extra, never the only signal.
- **Spinner then Check:** a pending spinner on the button, then a brief check on success. Use it where the form stays on screen afterwards, so the result is visible in place.
- **Copied in Place:** after a copy, the icon turns into a check for about 2 s. The label and width stay put; a live status line says it in words.
- **Shake on Error:** a short horizontal shake (about 6 px, 300 ms) when input is refused, such as a wrong code or password. Pair it with a text error. Never shake to judge a user's choice, such as a wrong quiz answer.
- **Disabled Says Why:** a disabled button explains what blocks it. Use `aria-disabled`, not `disabled`, so it stays in the tab order, and point `aria-describedby` at the reason. Show the reason on hover, focus and tap. For WCAG 1.4.13 it must stay while hovered and close on Escape.
- **Plus Fans Out:** one + button opens into a few related actions, each arriving one stagger step after the previous. Keep it a real menu underneath (roles, arrow keys).
- **Button Grows into Next Screen:** the pressed button expands into the page it opens, a shared-element morph. It conflicts with any other page-transition morph that is already running.
- **Bouncy Switch:** a toggle that overshoots past its end and springs back. Squash without the overshoot keeps the feel and avoids spring easing.
- **Liquid Glass Button:** a translucent, refracting glass surface over content. It is a passing trend look; text on glass over busy imagery fails contrast checks.
- **Rolling Digits (odometer):** each digit of a changing number rolls vertically to its new value. Tweening the whole number by value usually carries the same meaning with less code.
- **Animate to Height Auto:** CSS `interpolate-size: allow-keywords` lets disclosures animate to their natural height without measuring. It is Chromium-only for now, so it needs a fallback.
- **Press Scale:** a pressed button scales to about 0.98 for tactile feedback. Animate transform only, and keep it fast.
- **Rubber-Band Overscroll:** scrolling past an edge stretches with resistance, then springs back. Apple's curve is f(x) = (1 − 1/(x·0.55/d + 1))·d, where d is the dimension. The browser owns page bounce, so never script it on the page; use the curve only on elements you drag yourself, such as a swipe-to-close drawer.
- **Overscroll Canvas Match:** the area exposed past a page edge paints the `html` background, so match it to the header or footer colour. A scroll-driven `steps(1)` animation can switch it once the page leaves the top.
- **Contained Inner Scroll:** `overscroll-behavior: contain` on inner scrollers stops scroll chaining to the page and stops sideways overscroll from triggering the browser's back gesture. The element's own bounce stays.
- **Swipe to Close with Flick:** a drawer follows the finger and closes past about a third of its width, or on a fast flick (velocity past about 0.5 px/ms). Otherwise it springs back. Handle touch and pen only; a mouse drag means text selection.
- **Layered Shadows:** stack a tight contact shadow with softer ambient layers. Double the offset each layer, make blur about twice the offset, and use negative spread on the large layers. Light comes from straight above, and the shadow is tinted toward the brand's dark hue, never pure black.
- **Dark-Mode Rim Light:** on dark surfaces shadows vanish, so floating panes get a 1 px inset top highlight (`inset 0 1px 0 rgb(255 255 255 / 0.06)`). Resting things stay flat.
- **Press Sinks the Button:** filled buttons rest slightly raised and drop to flat while pressed. A card under the pointer rises one elevation level.
- **Scroll Edge Shade:** a sticky header casts a short gradient shade once content scrolls beneath it, driven by `animation-timeline: scroll()`. Keep it off when the page is at the top and in forced-colours mode.
- **Actions on the Tab:** page-level buttons sit half on the card's top edge, like a folder tab, on one line with the page title. Per-row and form-submit buttons stay beside the thing they act on.
- **Motion Hygiene (applies to all of the above):** use one ease-out curve and two or three durations, and animate transform, opacity and clip only. Everything stays still under `prefers-reduced-motion`, and the resting state must be complete without motion.

Notes from the research pass that change these entries (detail in `02`, "Counter-evidence"):

- Press scale is a range across authors (0.96 to 0.98), not one value. Carry the range.
- "One ease-out curve" is a simplification: NN/g, Stripe, Chrome's guidance and Material disagree. The catalogue rule is "few named motion tokens, used consistently", with the app's own tokens winning.
- Disabled Says Why conflicts with Vercel's rule (never pre-disable a form submit) and Rauno's (no tooltips on disabled buttons). It fits where the block is not a form error: permission, plan or state.
- Hold and Slide to Confirm: NN/g's work on confirmation dialogs says routine dialogs habituate, so the usual alternative is Undo, with a dialog only for the truly irreversible.
- Skeleton Handoff: the evidence on skeletons is small and split, and NN/g limits them to full-page loads of 2 to 10 s.
- `interpolate-size` was still Chromium-only on 2026-12-20 (webstatus).
- Heart Pop with Haptic: the iOS switch-input haptic hack is unsupported and reportedly patched.

## C. Three screen recordings (43 items)

Three screen recordings supplied by the owner. Creator: @shiv.remastered (handle read from the watermark). Every demo is a side-by-side of the same component without and with the pattern.

Method and limits: every second was sampled as a still (the first recording at 1 frame/s, the other two at 2 frames/s), plus ten full-resolution frames for small annotations. Motion between samples was not watched, so easing and anything marked *inferred* is unconfirmed. Audio was transcribed afterwards with whisper.cpp (small.en); the narration matches the burned-in subtitles quoted here and adds no pattern or value. The Instagram descriptions were truncated and unread.

### C1. Recording 1, reel A: "5 typography rules" (static rules)

| # | Name on screen | What changes | Values shown |
|---|---|---|---|
| 1 | Visual hierarchy | Hero block gets distinct size and weight per role, read order headline, body, CTA | eyebrow 16/600 → 12/500; headline 28/600 → 48/700; body 18/500 → 16/400; button 16/600 → 16/500 |
| 2 | Line height | Tight headings, open paragraphs | heading 1.60 → 1.10; paragraph 1.25 → 1.60 |
| 3 | Letter spacing | Negative tracking on headings, none on body, positive on small caps labels | heading +0.02em → −0.03em; body +0.03em → 0; uppercase label 0 → +0.08em |
| 4 | Text contrast | One text colour becomes three levels (primary, secondary, tertiary) with size and weight unchanged | none |
| 5 | Typographic proximity | Spacing alone groups title with description; borders removed | uniform 24px → 12px inside a pair, 40px between groups, 48px after the section heading |

### C2. Recording 1, reel B: "13 Microinteractions for a better website"

| # | Name on screen | Component | What happens | Values or notes shown |
|---|---|---|---|---|
| 1 | Button press | button | Scales down on pointer down, springs back on release | scale 0.96 to 0.97; spring *inferred* |
| 2 | Tab indicator | segmented tabs | One shared pill slides between tabs, stretching across both mid-way | "position + width animate together" |
| 3 | Number counter | KPI tile | Value counts through intermediate values, then a delta badge appears | `font-variant-numeric: tabular-nums` |
| 4 | Expanding cards | card to detail | Card grows from its own position and size into the detail view | growth *inferred* |
| 5 | Magnetic buttons | pill button | Button translates toward the cursor inside an activation zone | "max offset 10px · desktop only" |
| 6 | Mouse spotlight | dark card | Radial light inside the card follows the cursor, gone on leave | none |
| 7 | Icon morphing | menu button | Hamburger bars rotate into an X | "rotate ±45° · 300ms" |
| 8 | Expanding buttons | icon-only action | Circular + widens into a labelled pill on hover and keyboard focus | "hover + :focus-visible" |
| 9 | Slide direction | wizard steps | Next enters from the right, Back from the left | slide frames *inferred* |
| 10 | Animated sorting | data table | Rows travel to their new positions on sort; a marked row stays trackable | row travel *inferred* |
| 11 | Drag and drop | reorderable list | Dragged row lifts and follows; others slide to open the gap live | none |
| 12 | Interruptible animations | collapsible sidebar | A reversed toggle retargets from the current position | "waits · then jumps" vs "retargets from current state" |
| 13 | Animated undo | list with delete | Row animates out, a toast offers Undo, Undo returns the row to its original index | row animation *inferred* |

### C3. Recording 1, reel C: "Part 2 — 11"

| # | Name on screen | Component | What happens | Values or notes shown |
|---|---|---|---|---|
| 1 | Theme switching | light/dark toggle | New theme revealed by a circle growing from the toggle | "origin = toggle center" |
| 2 | Progress indicators | vertical stepper | Finished node becomes a check; the connector fills to the next node | "fill → next node · 220 ms" |
| 3 | Skeleton transition | card grid | Placeholders hold the exact final bounds and cross-fade to content | "same bounds · no layout shift"; fade *inferred* |
| 4 | Input feedback | password field | Strength bar and a requirements checklist update while typing | checklist: 12+ characters, a number, a symbol |
| 5 | Elastic overscroll | inner scroll list | Content stretches past the boundary with resistance, springs back | "resistance → release" |
| 6 | Swipe actions | inbox row | Drag reveals the action sized by distance; release snaps and removes the row | "drag · reveal · snap" |
| 7 | Hold to confirm | destructive button | Fill crosses the button while held, label counts down, ends on "Deleted" | "hold 1.2 s · early release cancels" |
| 8 | Floating toolbar | editable text | Format toolbar appears above the selection and tracks it | "anchor = selection bounds" |
| 9 | Particle feedback | task checkbox | Check fills, title strikes through, a small burst of dots | "decorative · fades in 360 ms" |
| 10 | Selection stacking | file grid | Dragged multi-selection gathers into one fanned stack with a count badge; drop target outlines | none |
| 11 | Empty states | task list | Last row collapses, then the empty state rises in | "collapse 200 ms → rise 220 ms" |

### C4. Recording 2: perceived speed ("Both took 1.2 seconds")

| # | Name on screen | What happens |
|---|---|---|
| 1 | Spinner → Skeleton | A layout-shaped skeleton replaces the centred spinner |
| 2 | No layout shift | Image space is reserved so text below never jumps |
| 3 | Blur-up images | A blurred low-resolution preview sharpens into the image |
| 4 | Instant feedback | The button switches to a pending state on click, not when the server answers |
| 5 | Optimistic UI | The like fills and the count changes before the server answers |
| 6 | Partial update | Only the list region dims and updates on filter; the page does not blank |

### C5. Recording 3: "Your cards look boring. Eight ways to fix that."

| # | Name on screen | What happens | Values shown |
|---|---|---|---|
| 1 | Tilt | Card rotates in 3D toward the pointer, returns on leave | up to 10° |
| 2 | Expand | Card grows from its grid slot into a detail view; siblings fade; collapses back | none |
| 3 | Parallax | Photo, title and price sit at different depths and shift at different rates | photo 0px, title 30px, price unreadable |
| 4 | Flip | Card turns 180° to show details on the back | rotateY 0° → 180° |
| 5 | Swipe | Top card of a stack is thrown off with rotation; the next is already beneath | none |
| 6 | Accordion | Hovered or clicked strip widens and shows its text; others narrow | none |
| 7 | Reorder | Dragged card lifts; others slide to make room (same as C2 #11) | none |
| 8 | Border glow | A glow on the card border follows the cursor around the perimeter | none |

How these enter the catalogue: C1 is five `foundation` typography items. C2 #1 to #4, #7 to #13 and C3 #2 to #6, #8, #11, plus all of C4, are `feel` or `flow` items. C2 #5 and #6, C3 #1, #7, #9, #10 and all of C5 except Reorder and Expand are `flourish`: pointer-only or decorative, with no usability evidence found either way (`02`, last counter-evidence entry). C5 #4 (Flip) hides content behind a hover or click with no affordance and C5 #1, #3, #8 do nothing on touch; their `Avoid` fields say so.

## D. Recording 4, 2026-12-25: fifteen reels (104 items)

One screen recording of saved Instagram reels (6 min 57 s, played partly at 2x) supplied by the owner on 2026-12-25. Eight unrelated reels in it were skipped (sport, fiction, fragrance, three about coding agents, one about scaling servers, one fitness advert).

Method and limits: one still every 3 s (139 frames) read as contact sheets, plus a whisper.cpp (small.en) transcript of the narration. Every item below is in the transcript, on a still, or both. Motion between stills was not watched, so curves and timings not spoken or printed on screen are unconfirmed. Items heard but not seen on a still are marked *audio*. Handles are read from the reel header.

| Reel | Creator | Title on screen | Items |
|---|---|---|---|
| D1 | @designmotionhq | "This screen has three suns" | 1 One light source: every shadow falls the same way. 2 The higher a surface floats, the further its shadow drops and the softer it gets. 3 Blur is twice the drop. 4 One step per height: card `0 4px 8px`, menu `0 12px 24px`, dialog `0 24px 48px` |
| D2 | @shiv.remastered | "Toasts vanish unread", five rules | 1 Hover pauses the timer. 2 Longer text gets longer on screen. 3 Several at once stack, and fan out on hover. 4 The same message repeated shows once with a count. 5 Errors stay until closed |
| D3 | @shiv.remastered | "Aimed at Cancel. Hit Delete.", five layout-shift fixes | 1 A banner that loads late has its space saved first. 2 The fallback font is sized to match the web font (`@font-face { size-adjust }`). 3 A cookie notice floats over the page instead of being inserted. 4 Skeletons take the final height of what replaces them. 5 New posts wait behind a pill and do not push the list |
| D4 | @sa3duix | "Stop guessing your spacing", the 4pt grid | 1 Every space is a multiple of four. 2 Screen margins 16 on both sides (was 11 and 23). 3 Related items sit close: 4 (was 14 and 1). 4 Every item in a row gets the same gap, 12. 5 Padding inside a box 16 (6 is too tight). 6 Tight inside a group, roomy between sections: 24 (was 10, 34, 12). 7 The bottom bar follows the same scale: 16 all round (was 6, 7, 23) |
| D5 | @li.on.ai | "apple AI design trend" | 1 Interruptibility: closing a menu that is still opening reverses it at once. 2 Momentum: a fast flick travels further than a slow drag; release velocity counts, not only position. 3 Depth: menus float above content, a bigger surface gets a deeper shadow, and what is behind is dimmed and pushed back. The reel names eight rules and shows three |
| D6 | @kitchunks | "Shadows disappear on black" | 1 In dark mode, raise with lightness, not shadow: background `#000000`, card `#1C1C1E`, sheet `#2C2C2E`. 2 Titles stay white; details drop to 60% |
| D7 | @metic.studio_official | "Apple's corners aren't round" | 1 A CSS radius joins a straight line to a circular arc, so curvature jumps from 0 to 1/R. 2 A squircle ramps curvature with no jump. 3 Figma corner smoothing 60%; CSS `border-radius: 32px; corner-shape: squircle` |
| D8 | @cielowebdesign | "If your buttons look a little off" | 1 Side padding is double the top and bottom: 12 and 24. 2 A button is at least 44 tall. 3 The main button is 48. 4 Draw six states: default, hover, pressed, focus, disabled, loading |
| D9 | @gadirlabs | "Stop using skeleton loaders for photos" | 1 The server sends a tiny copy of the image (about 200 bytes) with the text; it shows at once and the real photo fades in over it. 2 The app opens on the cached last screen and fetches in the background. 3 The like fills at once and is sent after. 4 With no signal the like is kept on the phone and sent when back online. 5 Photos and videos start uploading while the form is still being filled in |
| D10 | @hipfontsofficial | "20 headline tweaks that make type look expensive" | 1 Tighten the tracking. 2 Cut the line height to about 1.1 (shown: 1.5 → 1.05). 3 Go bigger (24px → 44px). 4 Drop a weight (*audio*). 5 Balance the lines. 6 No widows. 7 Hang the quotes (`hanging-punctuation: first`). 8 Kern by eye (AV, To). 9 Sentence case (*audio*). 10 Keep it to two lines. 11 Contrast the subhead: bold headline, light smaller subhead. 12 One italic serif word. 13 Align the headline with the body text edge (*audio*). 14 White space above and below. 15 Colour one word, not the line. 16 No long all caps; capitals for short labels only (*audio*). 17 Real dashes. 18 Fix the rag. 19 Scale fluidly, not in breakpoint jumps (*audio*). 20 Use the display cut at big sizes |
| D11 | @theecommguy | "Top 10 loading states so people don't bounce" | 1 Prefetch on hover. 2 Optimistic UI. 3 Blur-up images. 4 Reserved space. 5 No white flash between pages (`@view-transition { navigation: auto }`). 6 Streaming results: each result shows as it is found. 7 Honest progress: a real percentage. 8 Preload the next batch before the bottom. 9 Auto-retry countdown when the connection drops. 10 Leave and get notified when a long job is done |
| D12 | @tamimalarafat | "This menu is 8px wrong" | 1 A section title lined up with the hover box sticks out past the icons by 8px. 2 Start the title where the icons start: align to what stays still. 3 The same rule in tables and settings: the heading meets the text below it, not the box around it |
| D13 | @shiv.remastered | "Four parts feel broken", one curve each | 1 Menu opening: fast start, soft landing (ease-out). 2 Modal closing: start slow, leave fast, quicker than it came in (ease-in). 3 Nav bar resizing: ease-in-out. 4 A longer trip (back to top) gets a longer time |
| D14 | @tamimalarafat | "Your upload box is ghosting your users", six signals | 1 React on drag: the drop zone lights up and says "release". 2 Check the file before upload: "Too big. Max 25 MB." 3 Real progress: percent done, time left, speed. 4 Resume, don't restart: a failure at 90% retries from 90. 5 Show a preview: a thumbnail, with Replace and Remove. 6 Drag is a bonus: a Browse button, paste and keyboard |
| D15 | @hipfontsofficial | "10 small design details" | 1 Concentric radius: inner = outer − padding (28 − 12 = 16). 2 Alpha borders (`rgb(0 0 0 / 0.12)`). 3 OKLCH palettes: equal lightness looks equal. 4 OKLCH gradients: no grey middle. 5 Icon stroke matches the text weight. 6 Masked carousel edges. 7 Blurred icon swaps. 8 Dark mode depth by lighter surfaces. 9 Dynamic viewport units (`100dvh`). 10 Multiply blending on product photos over tinted cards |

How these enter the catalogue, as of 1.2.0. Already there before this recording, so only cited: D1#2 and #3 (`surface.layered-shadows`), D2#1 and #3 (`overlay.toast-stack`), D2#5 (`overlay.message-routing`), D3#1 (`load.reserve-space`), D3#4 (`load.skeleton-layout-true`), D4#3 and #6 (`type.proximity-grouping`), D5#1 (`motion.interruptible`), D5#2 (`gesture.tracking-1to1`), D5#3 (`motion.stage-focus-dim`), D6 (`surface.dark-rim-light`, `type.three-text-levels`), D9#1 (`load.blur-up`), D9#2 (`load.stale-while-revalidate`), D9#3 (`load.optimistic`), D9#4 (`status.offline-queue`), D10#1, #2, #5, #6, #18 (`type.tracking-by-size`, `type.line-height-by-size`, `type.balance-pretty`), D10#11 (`type.hierarchy-roles`), D11#1 to #5, #7, #8, #10 (navigation and loading blocks), D13#2 (`motion.softer-exits`), D15#1, #2, #6, #7, #8.

New blocks: D1#1 and #4 `surface.one-light`; D2#2 and #4 `overlay.toast-lifetime`; D3#2 `type.fallback-metrics`; D3#3 `load.late-content-overlay`; D3#5 `list.new-items-pill`; D4#1, #2, #4, #5, #7 `layout.spacing-scale`; D7 `surface.squircle-corners`; D8#1 to #3 `layout.button-proportions`; D8#4 `feedback.states-complete`; D9#5 `upload.start-early`; D10#7 `type.hanging-punctuation`; D10#9 and #16 `type.sentence-case`; D10#17 `type.typographic-punctuation`; D10#19 `type.fluid-scale`; D10#20 `type.optical-size`; D11#6 `load.streamed-results`; D11#9 `status.auto-retry-countdown`; D12 `layout.stable-edge-alignment`; D13#1, #3, #4 `motion.easing-by-role`; D14 `upload.drop-zone-signals`, `upload.check-before-send`, `upload.progress-resume`, `upload.preview-proof`; D15#3 and #4 `surface.perceptual-interpolation`; D15#5 `layout.icon-weight-match`; D15#9 `layout.dynamic-viewport`; D15#10 `surface.blend-product-photos`.

Left out on purpose: D10#3 (go bigger), #4 (drop a weight), #8 (kern by eye), #10 (two lines), #12 (one italic word), #14 (white space) and #15 (colour one word). These are visual direction, which burnish does not review, and none has a condition under which it is wrong that a block could state.

## E. Recording 5, 2026-12-27: eleven reels (91 items)

One screen recording of saved Instagram reels (4 min 23 s, played at 2x) supplied by the owner on 2026-12-27. One unrelated reel was skipped (travel). A twelfth design reel, @hipfontsofficial "12 rules for putting text on photos", starts in the last second and none of its rules is on the recording.

Method and limits: one still every second (263 frames) read as contact sheets, ten close-up frames for captions that were still typing on, and a Whisper (small.en) transcript of the narration. E1, E2, E4 and E5 play with little or no narration, so their items are read from the stills only. Motion between stills was not watched. Handles are read from the reel header. E2, E3 and E5 carry Instagram's "AI content" label.

| Reel | Creator | Title on screen | Items |
|---|---|---|---|
| E1 | @chrismakesdesign | "20 UX laws your Claude needs" | 1 Aesthetic-usability effect: pretty feels easier to use. 2 Hick's law: fewer choices, faster decisions. 3 Fitts's law: big, close targets, 44 px min. 4 Jakob's law: put things where people expect. 5 Miller's law: group info, about 7 per group. 6 Doherty threshold: respond in under 400 ms. 7 Law of proximity: related things sit close. 8 Law of similarity: same job, same style. 9 Law of common region: a shared box reads as a group. 10 Visual hierarchy: size and weight set the order. 11 Progressive disclosure: details only when needed. 12 Recognition over recall: show options, don't quiz memory. 13 Von Restorff effect: the key thing looks different. 14 Peak-end rule: nail the high point and the end. 15 Goal-gradient effect: show progress toward the goal. 16 Serial position effect: key info goes first and last. 17 Tesler's law: the system absorbs complexity. 18 Postel's law: forgiving input, strict output. 19 Occam's razor: cut whatever you can. 20 Feedback loops: every tap gets visible feedback. The reel then shows one page generated without and with the list in the prompt ("Same prompt, 1 run each, 390 px phone") |
| E2 | @the.ux_designer | "19 rules that make apps feel expensive" | 1 Exaggeration: a declined card shakes. 2 Origin awareness: menus grow out of where you tapped. 3 Staggering: items arrive one after another, not all at once. 4 Squash and stretch: the like button squishes on impact. 5 Rubber banding: pull past the end and it stretches. 6 Doherty threshold: answer inside 400 ms (a skeleton at 380 ms against a spinner at 443 ms). 7 Anticipation: a tiny wind-up before it moves. 8 Fitts's law: bigger, closer buttons get hit (a full-width Send at the bottom against a small one in the corner). 9 Slow in, slow out: nothing real starts or stops at full speed. 10 Hick's law: four recipients and a sheet against twelve. 11 Follow-through: details settle a beat after the main move. 12 Arcs: things travel in curves. 13 Von Restorff: one plan marked. 14 Timing: most UI motion lives between 100 and (unread) ms; 250 ms shown against 900 ms. 15 Interruptible. 16 Secondary action: a small flourish backs up the main one. 17 Solid drawing: give flat cards depth. 18 Frequency of use: used 100 times a day, don't animate (a command palette at 0 ms against 450 ms). 19 Peak-end rule: people remember the best part and the end. Each card names its source: Thomas and Johnston 1981 for the Disney principles, Apple HIG, Material motion choreography, Apple patent US 7,469,381, Doherty and Thadani 1982, Fitts 1954, Hick 1952 and Hyman 1953, von Restorff 1933, NN/g on animation duration, WWDC 2018 "Designing Fluid Interfaces", Emil Kowalski, Kahneman et al. 1993 |
| E3 | @digita_post786 | "3 UX laws every designer should know" | 1 Hick: three choices against twelve. 2 Fitts: a full-width Pay now at the bottom ("big and in the thumb zone") against a small one top right. 3 Jakob: the cart top right, where people expect it |
| E4 | @aimn.dev | "20 signs AI built your website" | 1 Arrow on every button. 2 Cream background. 3 One word in italics. 4 Little sparkles. 5 Glowing blob. 6 Tiny label on top. 7 "Now in beta" pill. 8 3 icons, 3 cards. 9 Coloured line left. 10 Blinking green dot. 11 01, 02, 03. 12 Dots between words. 13 Everything fades in. 14 Card inside a card. 15 Fancy serif font. 16 Typewriter letters. 17 Squeezed letters. 18 Made-up numbers. 19 Two-word sentences. 20 "Seamless" |
| E5 | @uxy.app | Checkout and notification settings, before and after | 1 Remove the extra borders: boxes inside boxes around every field and group. 2 The headings: page title 28 pt against section titles 20 pt, where all three were 20 pt. 3 "When should you see the fee?": Priority shows +$3 and Standard shows Included beside the option, not first on the order review. 4 Group settings without boxes: use spacing |
| E6 | @teseriadev | "One of these forms is AI slop. Spot it?" | 1 Start typing and the label disappears. 2 Two filled fields side by side (12 and 3): which is the flat number? 3 After an error, people clear every field to see the labels again. The reel cites Baymard's mobile testing and "17% of US shoppers quit an order over a long, complicated checkout". One fix: every label above its field |
| E7 | @designmotionhq | "Stop grey silhouettes" | 1 No photo: two initials on a colour picked from a hash of the name, from eight fixed colours, so the same person keeps the same colour. 2 Circles for people, rounded squares for teams and workspaces. 3 In a stack, overlap by about 30% with a 2 px ring in the page colour, and +N after four faces. 4 The status dot is a quarter of the avatar's width, bottom right, with the same ring. 5 Four fixed sizes, 24, 32, 40 and 64 px, with the initials at 40% of the diameter |
| E8 | @zentiogrid | "One lonely word hanging at the end of a headline" | 1 `text-wrap: balance` on headings, in place of a hard-coded `<br>` that breaks on mobile |
| E9 | @designmotionhq | "Every pixel is filled" | 1 Leave 30 to 50% of a screen empty. 2 Space groups things (Wertheimer 1923): inside a group 8, around it 24, at least twice the inner gap. 3 The most important element gets the most room: at least twice the gap used anywhere else (32 around the button against 12). 4 45 to 75 characters a line (Bringhurst); narrow the column (112 shown against 66). 5 Remove before you squeeze |
| E10 | @motion_ui_interface | "Same action. Twice as fast. Six UX laws" | 1 Fitts: a small far link takes two corrections (0.66 s), the big close button one move (0.28 s, from the model T = a + b log2(D/W + 1)). 2 Hick: twelve apps 0.74 s, four and a More button 0.46 s (T = b log2(n + 1)). 3 Chunking: working memory holds about four chunks, not seven (Cowan 2001); ten loose digits lose six, three groups are all kept. 4 Doherty: both saves take 1.2 s; one answers in 0.1 s ("Saving…"), the other stays silent. 5 Proximity: 8 px from a label to its own field, 24 to the next (1:3), against equal gaps. 6 Von Restorff: one standout of three plans, never three |
| E11 | @shiv.remastered | "Where's Edit? Hidden on hover" | 1 The main action is always on screen (hover brightens it). 2 The rest go in a visible ··· menu. 3 Tabbing to a row shows what hover shows. 4 Touch: always shown, `@media (hover: none)`. 5 Icon-only buttons get a word |

How these enter burnish, as of 1.3.0.

**Laws (E1, E3, E10 and the law cards of E2).** Twenty laws are in `rules/laws.json`, each with what the original finding says, a source opened on 2026-12-27, its limit, and the blocks that apply it. A law is not evidence for a proposal. Its limit is printed with every candidate block that applies it, in the redteam packet beside every proposal whose block or reasoning leans on it, and in the refute packet, where a proposal falls when the case sits outside the limit. `burnish laws` prints the list and `burnish lookup <name>` one law. The limits correct several of the reels' one-liners: Miller's seven is recall of a spoken list and no limit on menus (E1#5; E10#3 has it right), the Doherty paper studied productivity at terminals and does not name 400 ms, and the figures to design to are 100 and 200 ms (E1#6, E2#6, E10#4), and the times in E10#1 and #2 are model output, not measurements.

New blocks for laws that had none: `choice.few-then-more` (Hick), `layout.primary-in-reach` (Fitts), `choice.one-primary` (Von Restorff), `form.grouped-digits` (chunking), `layout.single-boundary` (common region), `choice.progressive-disclosure`. The other laws are applied by blocks already in the catalogue and only linked.

**Tells (E4).** Sixteen entries added to `rules/trends.json`: E4#1, #3, #4, #6 to #14 and #16 to #20. E4#2 and #15 were there as `cream-serif-sage`, and #5 as `aurora` and `glow`. The list is what the redteam step answers `kit_trend` against; `burnish brief` now ends with it, so it is read before building, and `burnish tells` prints it. A trend entry can name the blocks that produce its look, and a live proposal for one of them is called out in the redteam packet. E4#3 is the same device as D10#12, which 1.2.0 left out as visual direction.

**New blocks from the other reels.** E6 `form.label-above` (P1, on the new measured fact `label_shown`); E11 `list.row-actions-visible`; E7#1 `identity.avatar-fallback`; E7#2 to #5 `identity.avatar-group`; E5#3 `trust.price-at-choice`; E9#4 `type.measure`; E2#3 `motion.stagger-entrance`.

**Already there, so only cited.** E2#1 (`feedback.shake-on-error`), #2 (`overlay.origin-aware`), #4 (`fl.like-pop`, `fl.toggle-squash`), #5 (`scroll.rubber-band-custom`), #6 (`load.interaction-budget`, `load.wait-ladder`), #9 and #14 (`motion.easing-by-role`, `motion.tokens`), #15 (`motion.interruptible`), #16 (`fl.particle-burst`), #18 (the frequency gate, `RESEARCH.md` §4.4), #19 (`feedback.rare-delight`); E5#2 (`type.hierarchy-roles`), #4 (`type.proximity-grouping`); E8 (`type.balance-pretty`); E9#2 (`type.proximity-grouping`), #5 (the `better-removed` verdict); E10#4 (`feedback.instant-pending`), #5 (`type.proximity-grouping`, whose Avoid already keeps the label-to-field gap smallest); E11#4 (`layout.input-capability-queries`), #5 (`feedback.expanding-label`).

**Left out on purpose.** E2#7 (anticipation), #11 (follow-through), #12 (arcs) and #17 (solid drawing): animation-craft principles with one source for their use in interfaces, each adding motion that carries no information, and the catalogue already holds the cases where they inform (`feedback.press-scale`, `fl.card-tilt`). E9#1 (30 to 50% empty) and #3 (twice the gap around the main element): no source gives the numbers, and a dense working screen is right to fill more. E1's closing claim that the list improves a generated page rests on one run each.

## F. Recording 6, 2026-12-27: one reel (10 items)

`32a5a774be0e4402b9f91c88d6eead21.MP4`, 51 s. @leohartman.ai, "10 High Craft Transitions AI Won't Do Unless You Ask". Live demos, no code. This is the reel loupe digested as reel 2 (`loupe research/digests/24-practitioner-reels.md`), which is how nine of its items were already blocks; the owner's own copy is logged here so the blocks can cite it.

| # | As shown | In burnish |
|---|---|---|
| 1 | Dark mode wipe: the new theme spreads from the toggle "just like ink" | `motion.theme-switch`, form snapshot-reveal |
| 2 | Number odometer: "each digit rolls into place, it never just swaps out" (1,248, 3,905, 12,640) | `feedback.number-roll` |
| 3 | Text decode: "letters scramble, then resolve into the headline" (monospace, "Details make the product") | The `scramble` tell. New block `fl.text-decode` for the one fitting case; the tell names it |
| 4 | Drag lift: "the card lifts, its shadow grows, and the list parts right around it" | `list.reorder-live-slot`; the growing shadow added to the live-slot form |
| 5 | Avatar fan-out: stacked faces spread apart on hover | `fl.avatar-fan` |
| 6 | Toast stack: notifications compress into a pile, then expand | `overlay.toast-stack` |
| 7 | Swipe actions: the row slides and the actions stretch behind it (Archive, Delete) | `list.swipe-actions` |
| 8 | Checkmark draw: "the circle closes, and the tick draws itself" | `feedback.confirm-on-control`, form check-draw; ring-then-tick order and the `pathLength` build added |
| 9 | Carousel depth: side cards shrink and blur, the centre one stays sharp | `fl.carousel-depth` |
| 10 | Delete collapse: the row folds away and the list closes the gap | `list.remove-collapse-undo` (P1) |

The reel recommends all ten for any product. burnish keeps its own conditions: items 3, 5 and 9 are signature flourishes under the emphasis budget, each with a form that uses no motion, and item 3 is on the tells list when used on static copy, which is how the reel shows it.

