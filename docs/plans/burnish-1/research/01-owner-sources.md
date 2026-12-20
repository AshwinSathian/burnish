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

Files: `~/Downloads/ScreenRecording_12-20-2026 15-50-58_1.MP4`, `…15-55-55_1.MP4`, `…15-57-01_1.MP4`. Creator: @shiv.remastered (handle read from the watermark). Every demo is a side-by-side of the same component without and with the pattern.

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
