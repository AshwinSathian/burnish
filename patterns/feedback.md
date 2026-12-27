# Feedback
Contents: feedback.press-scale, feedback.instant-pending, feedback.anti-flicker-guard, feedback.confirm-on-control, feedback.copied-in-place, feedback.button-to-progress, feedback.shake-on-error, feedback.disabled-says-why, feedback.selection-glide, feedback.icon-swap-crossfade, feedback.icon-morph, feedback.number-roll, feedback.expanding-label, feedback.stepper-connector, feedback.live-requirements, feedback.tooltip-warm-up, feedback.haptics-semantic, feedback.sound-restraint, feedback.rare-delight

### feedback.press-scale · Press scale
Tier: feel · Grade: C · P1
Surfaces: button
Platforms: web, desktop
Is: A custom button shrinks slightly on pointer down and returns on release, so the press is acknowledged before any result arrives.
Fit: Custom web buttons whose only pressed state is a colour change, on surfaces pressed occasionally or frequently by pointer or touch. Three authors converge on a small scale-down for an immediate tactile acknowledgement: Emil Kowalski 0.97 on `:active`, Rauno Freiberg "~0.96", the owner's list about 0.98.
Avoid: Applied to every button in the product (loupe's slop catalog flags the uniform squish kit). Constant surfaces: rows of 10+ identical controls, keyboard-triggered buttons (Emil: never animate keyboard-initiated actions; remove interactions seen "tens, maybe even hundreds of times a day"). Text links and inline buttons in prose, where a scaled glyph run reads as a glitch. Large pressables such as cards: 0.97 of a 400 px card moves each edge 6 px and reads as layout shift. Native iOS and Android controls, which already have a system pressed state. A product that already sinks buttons in elevation on press (surface.press-elevation): pick one press language.
Fit-facts: press_feedback, count_in_container, shortcut, transition, p.frequency, p.input
Forms:
- scale-active [micro]: `:active` sets `transform: scale(var(--press-scale))`; the press lands within a frame and the release eases back.
- scale-touch [micro]: the same with the press bound to `pointerdown` (or a passive document `touchstart` listener so WebKit applies `:active` on touch), for touch-first web apps where hover feedback does not exist.
- tint-only [none]: a darker fill or inset shade on `:active`, no transform. The fallback for reduced motion, keyboard activation and constant surfaces.
Costs: a11y 2.3.3 (scale is motion from interaction; serve tint-only under `prefers-reduced-motion`) · effort S · scaled text renders slightly soft while held; one shared token keeps every button consistent
Conflicts: surface.press-elevation
Present-when: press_feedback=true
Absent-when: press_feedback=false
Build: Scale 0.96 (Rauno) to 0.98 (owner list), Emil's 0.97 between; never below 0.9 (Rauno: "Don't scale buttons on press from 1 → 0.8"). Press-in with no transition, so the acknowledgement lands on the pointer-down frame (owner: keep it fast); release 100 ms (NN/g: simple feedback about 100 ms) to 200 ms (Rauno: interactions no more than 200 ms). Animate `transform` only, so the hit area and layout never move. Use the app's own duration and easing tokens where they exist; put the scale in one custom property.
Verify: Hold a primary button with a mouse and then on a phone: it shrinks within one frame of pointer down and returns on release; with reduced motion on, only its colour changes; a keyboard Enter shows no scale.
Sources: https://emilkowal.ski/ui/7-practical-animation-tips · https://interfaces.rauno.me/ · https://www.nngroup.com/articles/animation-duration/ · https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html · research/01 O23 · research/01 C2#1 · loupe reel r1#10 · research/02 counter-evidence (conflicting numeric advice)
Verified: 2026-12-20

### feedback.instant-pending · Pending state on click
Tier: feel · Grade: C · P1
Surfaces: async.mutation
Platforms: web, ios, android, desktop
Is: A control that starts a server write switches to a pending state in the click handler itself, not when the reply arrives.
Fit: Any write whose round trip can exceed 100 ms. NN/g: 0.1 s is the limit for a system to feel like it reacts instantly, and past 1 s people need a sign it is working. Vercel: keep submit enabled until submission starts, then disable it during the in-flight request, which also stops double submits.
Avoid: Writes handled optimistically (load.optimistic), where a pending state would contradict the result already shown. Pre-disabling before the click (form.submit-stays-enabled). Showing a spinner the instant the state flips: the state change is instant, the spinner graphic waits (feedback.anti-flicker-guard), or sub-150 ms replies flash. Pending that blocks the whole page when only one row is affected.
Fit-facts: pending_state, optimistic, p.frequency
Forms:
- busy-in-place [none]: on click the control gets `aria-disabled="true"` and `aria-busy="true"`, keeps its label and width, ignores further activation; a spinner appears inside it only after the show-delay.
- label-swap [none]: the label becomes the progressive verb ("Saving…") with the button's inline size locked to the wider string; the outcome is announced once.
- region-dim [micro]: the row or list region being changed dims (opacity, the app's disabled token) while the rest of the page stays live (recording C4#6, partial update).
Costs: a11y 4.1.3 (announce the outcome, not each state), 2.2.2 (a spinner that runs past 5 s beside other content needs to stop), 2.3.3 for region-dim if it moves anything · effort S · the server should accept an idempotency key so a retried write is not applied twice (Vercel)
Conflicts: load.optimistic
Present-when: pending_state=on-click or optimistic=true
Absent-when: pending_state=none and optimistic=false or pending_state=on-response and optimistic=false
Build: Set the pending flag synchronously before awaiting the request. Lock width with a `min-inline-size` measured at rest. Spinner show-delay 150 to 300 ms and minimum visible 300 to 500 ms (Vercel, both ranges). Re-enable on settle; on failure restore the control and show the error by its cause (status.recoverable-error). Use the app's own disabled and busy tokens.
Verify: Throttle the network to 3 s and click: the control changes in the same frame, a second click sends no second request (check the network panel), and the result is announced once.
Sources: https://vercel.com/design/guidelines · https://www.nngroup.com/articles/response-times-3-important-limits/ · https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html · research/01 C4#4 · research/02 8.5
Verified: 2026-12-20

### feedback.anti-flicker-guard · Anti-flicker loading guard
Tier: feel · Grade: C · P2
Surfaces: async.load
Platforms: web, ios, android, desktop
Is: A loading indicator waits a short delay before appearing and, once shown, stays for a minimum time, so fast loads show nothing and slow ones do not blink.
Fit: Loads whose latency straddles roughly 150 ms to 1 s: search-as-you-type results, tab panels fetched on switch, dashboard cards refreshing. Vercel: show-delay about 150 to 300 ms and minimum visible about 300 to 500 ms. NN/g: under 1 s no indicator is needed, and a quick flashing page "can cause users to feel like they can't keep up."
Avoid: Loads that are always over about 1 s: show the skeleton or progress at once, because the delay only adds dead time. Process tasks with measurable progress (use a progress bar). Regions that keep the previous content visible and usable while refreshing, where no indicator is needed at all. Interaction-budget paths (load.interaction-budget): the minimum hold can delay content that arrived at 310 ms until 800 ms, so measure before adding it.
Fit-facts: skeleton, load_ms, transition
Forms:
- delay-and-hold [none]: the indicator mounts only after the show-delay and unmounts no earlier than the minimum-visible time.
- keep-and-dim [micro]: the previous content stays on screen and dims (opacity) after the show-delay until new content replaces it; no spinner at all.
Costs: a11y 4.1.3 (set `aria-busy` on the region and announce completion once) · effort S · one timer pair per region, best kept in one shared hook so every region uses the same values
Build: Show-delay 150 ms (Vercel, low end) to 300 ms (Vercel, high end); minimum visible 300 to 500 ms (Vercel); NN/g's 1 s is the point beyond which an indicator must show. Take the values from the app's motion or timing tokens where they exist. Start both timers from the request, not from the render.
Verify: With latency forced to 100 ms no indicator appears; at 400 ms it appears once and stays at least the minimum time; at 2 s it appears after the delay and never flickers.
Sources: https://vercel.com/design/guidelines · https://www.nngroup.com/articles/skeleton-screens/ · research/02 1.4
Verified: 2026-12-20

### feedback.confirm-on-control · Confirm success on the control
Tier: feel · Grade: S · P2
Surfaces: button.submit
Platforms: web, ios, android, desktop
Is: After a submit succeeds, the button that sent it briefly shows the result (a check and a past-tense label) and then returns to rest.
Fit: Forms that stay on screen after saving, such as settings panels, inline editors and profile forms, where nothing else visibly changes and a toast far from the click goes unseen (owner O13; loupe craft line "confirm success on the control"). Primer: toasts are not recommended, and for a simple success a toast "may ironically lessen a sense of trust."
Avoid: Submits that navigate away or close a dialog: the next screen is the confirmation. Autosaving forms (form.save-status carries it). Actions repeated many times a session: a quiet label change only, no draw or pulse. Failures: an error belongs beside its cause (status.recoverable-error), never only on the button. A check icon with no words for screen readers.
Fit-facts: pending_state, transition, p.frequency
Forms:
- check-label [none]: the label becomes "Saved" with a check for about 2 s, inline size locked, then reverts; a status region says "Saved".
- check-draw [micro]: the ring closes, then the tick draws itself (stroke), then holds; the same status text.
- spinner-then-check [micro]: the pending spinner (feedback.instant-pending) crossfades into the check on success (owner O13).
Costs: a11y 4.1.3 (a `role="status"` region announces the outcome; the icon swap alone is silent), 2.3.3 (the draw is motion; reduced motion gets check-label) · effort S
Conflicts: overlay.message-routing
Build: For the draw, set `pathLength="1"` on the ring and the tick so `stroke-dasharray: 1` and a `stroke-dashoffset` from 1 to 0 draw each whatever its real length (MDN: `stroke-dasharray` "will assume the start of the path being 0 and the end point the value defined in the pathLength attribute"); delay the tick by the ring's duration. The whole draw takes 100 ms (NN/g simple feedback) to 300 ms (Emil: UI animation under 300 ms); hold about 2 s (owner's copied-in-place value). The status region must exist in the DOM before its text changes. Keep the button focusable throughout and keep focus on it.
Verify: Save a settings form: within a frame of the 2xx reply the button shows Saved with a check, a screen reader announces "Saved" once, and after about 2 s the button returns to its label with no width change.
Sources: https://primer.style/accessibility/toasts/ · https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html · https://www.nngroup.com/articles/animation-duration/ · https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/pathLength · research/01 O13 · research/01 F#8 · loupe reel r2#8 · loupe reel r4#11
Verified: 2026-12-27

### feedback.copied-in-place · Copied in place
Tier: feel · Grade: S · P1
Surfaces: button.copy
Platforms: web, desktop
Is: After a copy, the copy button's icon becomes a check for about 2 s while its label and width hold and a status region says "Copied".
Fit: Copy buttons for codes, links, API keys and commands. The clipboard is invisible, so without feedback people copy twice or paste somewhere to check (owner O14).
Avoid: Reporting success before the write resolves: `navigator.clipboard.writeText` returns a Promise that rejects with `NotAllowedError`, so a check shown on click can lie. A "Copied" toast in a corner, away from the button (Primer). Copying on focus or selection, which surprises. Native share sheets and OS copy menus that already confirm.
Fit-facts: copied_feedback, p.frequency
Forms:
- icon-check [none]: the icon swaps to a check, a polite status region says "Copied", and the icon reverts after about 2 s.
- icon-check-crossfade [micro]: the same swap run as feedback.icon-swap-crossfade (opacity, small scale, about 2 px blur).
- label-text [none]: for text buttons, "Copy" becomes "Copied" with the inline size locked to the wider word.
Costs: a11y 4.1.3 (announce through the status region; keep the accessible name stable, such as "Copy link"), 2.3.3 for the crossfade form · effort S
Present-when: copied_feedback=true
Absent-when: copied_feedback=false
Build: `await navigator.clipboard.writeText(text)` (Baseline widely available, secure contexts only), then set the copied state; on rejection show "Couldn't copy" and, for keys, select the text so the person can copy by hand. Revert after about 2 s (owner list) and restart the timer on a repeat click. Use the app's icon set for the check.
Verify: Click Copy: the icon becomes a check within a frame, the clipboard holds the text, a screen reader says "Copied", the button keeps its width and reverts after about 2 s; with clipboard permission blocked the button reports the failure instead.
Sources: https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText · https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html · https://primer.style/accessibility/toasts/ · research/01 O14
Verified: 2026-12-20

### feedback.button-to-progress · Button becomes its own progress bar
Tier: feel · Grade: S · P2
Surfaces: button.long-task
Platforms: web, desktop
Is: A button that starts a long task turns into a determinate progress bar of its own size, then back into a button carrying the result.
Fit: One task with real, measurable progress (bytes uploaded, files processed, pages exported) started from that button while the person stays and watches (owner O5; loupe craft). NN/g: waits past 10 s need a percent-done indicator and a clear way to interrupt, and this keeps both where the person acted.
Avoid: No real progress: a fake fill is dishonest, use a spinner. Tasks under about 1 s. Several concurrent tasks from one button, or tasks the person leaves the page during (a jobs list survives navigation: load.long-job-survives). A form whose other fields must stay editable while the bar replaces the submit. Uploads sent with `fetch`, which gives no upload progress in most browsers: use `XMLHttpRequest.upload.onprogress` or chunked uploads.
Fit-facts: pending_state, load_ms, p.core_verbs
Forms:
- bar-in-button [large]: the button's fill becomes the bar (an inner element scaled on the inline axis), the label reads "Uploading 40%", and the button ends as "Uploaded" or "Retry".
- progress-beside [none]: the button stays a button reading "Cancel upload" and a native `<progress>` with a text percentage sits under it.
Costs: a11y 4.1.2 (a progressbar needs an accessible name and `aria-valuenow`, MDN), 4.1.3 (announce at intervals, not every tick), 2.2.2 (a bar moving beside other content for over 5 s is informative, keep it determinate and stoppable via Cancel), 2.3.3 · effort M · needs real progress events from the transport
Build: Keep the same element and its inline size. Inner bar `transform: scaleX(p)` with `transform-origin` at inline-start. MDN recommends a native `<progress>` over the ARIA role. Offer Cancel for anything that can pass 10 s (NN/g). Announce at 25 % steps through one status region.
Verify: Upload a 20 MB file on a throttled connection: the button's width never changes, the bar tracks real bytes, a screen reader can read the percentage, Cancel stops the upload, and the button ends on the result.
Sources: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/progressbar_role · https://www.nngroup.com/articles/response-times-3-important-limits/ · https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html · research/01 O5 · loupe reel r3#6
Verified: 2026-12-20

### feedback.shake-on-error · Shake on refused input
Tier: feel · Grade: S · P2
Surfaces: input.password, input.code
Platforms: web, ios, android, desktop
Is: When a value is refused, such as a wrong code or password, the field shakes horizontally once while a text error appears.
Fit: Refused secret entries where the value is not echoed and nothing else visibly changes: PIN, one-time code, unlock password (owner O15). The shake says "no" before the eye reaches the message; the text says what.
Avoid: As the only error: WCAG 3.3.1 requires the error described in text. Judging a choice, such as a wrong quiz answer (owner). Validation while typing, which would shake per keystroke. Forms where several fields fail together. A field scrolled out of view: move focus to it first. Reduced motion.
Fit-facts: validates_on, p.input
Forms:
- shake [micro]: one decaying horizontal shake of the field, then rest, with the text error below.
- border-and-text [none]: error border, icon and text, no movement; the reduced-motion form.
- shake-with-haptic [micro]: on native iOS the shake pairs with the notification error haptic (feedback.haptics-semantic).
Costs: a11y 3.3.1 (text error), 1.4.1 (not colour alone), 2.3.3 (reduced motion gets border-and-text) · effort S
Build: About 6 px amplitude over about 300 ms (owner list; no second source, treat as a starting point), decaying keyframes on `transform: translateX`. Keep focus in the field and select the refused value so retyping replaces it. Use the app's error colour token.
Verify: Enter a wrong code: the field shakes once, a text error says what was wrong, focus stays in the field with the value selected, and with reduced motion on the same text appears with no shake.
Sources: https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html · https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/playing-haptics.json · research/01 O15
Verified: 2026-12-20

### feedback.disabled-says-why · Disabled control says why
Tier: feel · Grade: C · P2
Surfaces: button.disabled
Platforms: web, ios, android, desktop
Is: A control that cannot act right now stays focusable through `aria-disabled` and states what blocks it, on hover, focus and tap.
Fit: Unavailability for reasons the person cannot see: a missing permission, a plan limit, an object state ("Merge" blocked by failing checks), a quota (owner O16). Smashing: "Disabled buttons don't explain what's wrong." MDN: `aria-disabled` keeps the control in the focus order, where native `disabled` removes it.
Avoid: Form submits blocked by validation: keep submit enabled and let the click surface errors (Vercel; form.submit-stays-enabled). A tooltip on a native `disabled` button (Rauno: it "will never be announced for keyboard users"). An action this role will never have: hide it (better-removed) rather than show a dead control forever. A hover-only reason on touch products: use inline text.
Fit-facts: disabled_until_valid, hover_gated, p.input, p.traits
Forms:
- inline-reason [none]: the reason as visible text beside or under the control ("Needs admin access"), linked by `aria-describedby`. The default on touch.
- tooltip-reason [none]: the reason in a tooltip that opens on hover and focus, stays while hovered, and closes on Escape; tap opens it on touch.
- explain-on-press [none]: pressing the blocked control opens a small popover with the reason and the fix ("Request access", "Upgrade").
Costs: a11y 1.4.13 (tooltip dismissible, hoverable, persistent), 4.1.2 (expose the disabled state), 2.1.1 · effort S · `aria-disabled` blocks nothing by itself: a click and Enter handler must cancel the action (MDN: `pointer-events: none` does not stop the keyboard)
Conflicts: form.submit-stays-enabled
Build: Replace `disabled` with `aria-disabled="true"`, cancel activation in the handler, style `[aria-disabled="true"]` with the app's disabled token at contrast that still reads. Point `aria-describedby` at the reason. Write the reason as what unblocks it, not as a refusal.
Verify: Tab to the blocked control: it takes focus, a screen reader reads its name, its unavailable state and the reason; Enter does not run the action; hovering shows the reason and Escape closes it.
Sources: https://www.smashingmagazine.com/2021/08/frustrating-design-patterns-disabled-buttons/ · https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-disabled · https://interfaces.rauno.me/ · https://vercel.com/design/guidelines · https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html · research/01 O16 · research/03 X47 · research/02 counter-evidence (disabled-says-why)
Verified: 2026-12-20

### feedback.selection-glide · Selection indicator glides
Tier: feel · Grade: S · P1
Surfaces: nav.list, tabs, tabs.segmented
Platforms: web, desktop
Is: One shared selection indicator slides from the old item to the new one instead of jumping.
Fit: Segmented controls, tab bars and short sidebars of 2 to 6 items switched by pointer now and then, where the slide shows which way the view changed (owner O2; recording C2#2, "position + width animate together"; loupe craft line on selection indicators).
Avoid: Arrow-key selection: the keyboard path stays instant (research/02 11.4). Content that waits for the slide to finish before switching. Long sidebars where the pill would travel hundreds of pixels on every click. Native iOS segmented controls and system tab bars: keep the system control. A selection carried only by the pill: `aria-selected` or `aria-current` must say it.
Fit-facts: selection_indicator, shortcut, count_in_container, p.frequency
Forms:
- glide [micro]: one positioned highlight animates its inset or transform and width between items.
- stretch-glide [micro]: the leading edge arrives at half the duration and the trailing edge catches up, done with `clip-path: inset()` so rounded ends never squash (owner O2).
- jump [none]: the indicator moves at once; used for keyboard input, reduced motion and constant surfaces.
Costs: a11y 2.3.3 (reduced motion gets jump), 4.1.2 (selection exposed by `aria-selected` on tabs, `aria-current` on navigation) · effort S
Present-when: selection_indicator=glide
Absent-when: selection_indicator=jump or selection_indicator=none
Build: Duration 100 ms (NN/g simple feedback) to 200 ms (Rauno, interaction ceiling); use the app's motion tokens. Animate `clip-path` or `transform`, not `left`/`width`, to stay off layout. Swap the panel on the same frame as the click. Skip the transition when the change came from a key event. Tabs follow the APG model: arrows move focus and, where panels show without latency, activate.
Verify: Click from the first segment to the last: one indicator travels and the panel swaps immediately; arrow keys move it with no animation; with reduced motion it jumps.
Sources: https://interfaces.rauno.me/ · https://www.nngroup.com/articles/animation-duration/ · https://www.w3.org/WAI/ARIA/apg/patterns/tabs/ · research/01 O2 · research/01 C2#2 · loupe reel r3#4
Verified: 2026-12-20

### feedback.icon-swap-crossfade · Icon swap crossfade
Tier: feel · Grade: C · P2
Surfaces: icon.swap
Platforms: web, ios, android, desktop
Is: When an icon changes in place (copy to check, play to pause), the outgoing glyph fades and shrinks while the incoming one fades and grows, with a little blur bridging them.
Fit: Icon buttons with two states in one slot (play/pause, mute, bookmark, copy) where an instant swap of two glyphs reads as a glitch. Emil Kowalski: a bit of `filter: blur()` (2 px) masks crossfade imperfections; Jakub Krehel: animate opacity, scale and blur on contextually shown icons.
Avoid: Icons toggled by keyboard shortcut or many times a minute (media keys, list toggles): swap instantly. Large areas: blur is expensive (Rauno). A glyph that is the only carrier of state: `aria-pressed` or the label must change too.
Fit-facts: transition, shortcut, p.frequency
Forms:
- crossfade-blur [micro]: both glyphs stacked in one cell; opacity, a small scale step and about 2 px blur cross between them.
- crossfade [micro]: opacity only; the reduced-motion variant, since WCAG counts blur and scale as motion but not opacity.
- instant [none]: the glyph swaps on the same frame; keyboard and constant surfaces.
Costs: a11y 2.3.3 (the WCAG erratum means blur is no longer excluded from motion), 4.1.2 (state through `aria-pressed` or the name) · effort S
Build: Stack glyphs with `grid-area: 1 / 1`, icons `aria-hidden`. Blur about 2 px (Emil). Scale from about 0.9 (Emil's floor for entering elements) to 1. Duration 100 ms (NN/g simple feedback) to 200 ms (Rauno). Use the app's easing token.
Verify: Toggle play/pause: the two glyphs never sit at full opacity together, the swap ends within 200 ms, the button's pressed state or name changes, and reduced motion leaves only an opacity fade.
Sources: https://emilkowal.ski/ui/7-practical-animation-tips · https://jakub.kr/writing/details-that-make-interfaces-feel-better · https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html · research/02 1.2 · loupe reel r4#13
Verified: 2026-12-20

### feedback.icon-morph · Menu icon morphs to close
Tier: feel · Grade: S · P2
Surfaces: button.menu
Platforms: web
Is: A menu button's three bars rotate into an X while its panel opens, and back when it closes.
Fit: A menu button that toggles a navigation panel and stays visible on top of it, so the morph tells the person the same button closes it (recording C2#7: bars rotate ±45° over 300 ms).
Avoid: A panel that covers the button: the X is never seen, so put a close control inside the panel. Desktop layouts with room for visible navigation, where the hamburger itself is the wrong choice. Native apps with system navigation. Renaming the button "Close" mid-morph, which double-announces.
Fit-facts: transition, p.platforms, p.input
Forms:
- bars-rotate [micro]: top and bottom bars move to the centre and rotate ±45°, the middle bar fades.
- swap [none]: the glyph changes on the same frame; the state lives in `aria-expanded`.
Costs: a11y 2.3.3 (reduced motion gets swap), 4.1.2 (`aria-expanded` true/false on a stable "Menu" name) · effort S
Build: Three lines in one SVG or three spans with `transform-origin: center`. Duration 200 ms (Rauno) to 300 ms (recording C2#7). Escape closes the panel and returns focus to the button.
Verify: Open the menu: the X sits in the hamburger's box, `aria-expanded` is true, Escape closes the panel and the icon returns; with reduced motion it swaps instantly.
Sources: https://interfaces.rauno.me/ · https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html · research/01 C2#7
Verified: 2026-12-20

### feedback.number-roll · Changed digits roll
Tier: feel · Grade: S · P2
Surfaces: number.live
Platforms: web, ios, android, desktop
Is: A number that changes while the person watches rolls only the digits that changed, in the direction of the change.
Fit: Small glanceable values that change because of the person's own action: a cart total after a quantity change, a vote count, a balance after a transfer. A jump cut hides what moved (loupe craft; owner O21; recording C2#3, which also shows a delta badge).
Avoid: Values updating more than about once a second (loupe craft). Dense tables where many cells change together. A field being typed into. Counting up through intermediate values on money: every frame shows a number that was never true (owner: a whole-value tween carries the meaning with less code, so prefer it only for small counts). Screen readers hearing each frame.
Fit-facts: live, tabular, p.frequency
Forms:
- digit-roll [micro]: each changed digit column translates vertically through its strip; unchanged digits and separators stay put.
- delta-badge [none]: the number swaps at once and a "+3" badge appears beside it for a few seconds (recording C2#3).
- value-tween [micro]: the whole value tweens for small integer counts (owner O21).
Costs: a11y 2.3.3 (reduced motion gets delta-badge), 4.1.3 (one announcement of the final value; animated strips `aria-hidden`) · effort M · needs `tabular-nums` (type.tabular-nums) or widths jitter
Build: Split the formatted string with `Intl.NumberFormat().formatToParts()` so locale separators stay fixed. `font-variant-numeric: tabular-nums` (MDN: equal-width figures). Duration 200 ms (Rauno) to 300 ms (Emil's ceiling). The real value lives in visually hidden text.
Verify: Change a quantity from 9 to 10: only the changed digits move, the total's width does not jitter, a screen reader reads the final total once, and reduced motion swaps it with the delta badge.
Sources: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-numeric · https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html · https://emilkowal.ski/ui/7-practical-animation-tips · research/01 O21 · research/01 C2#3 · loupe reel r2#2
Verified: 2026-12-20

### feedback.expanding-label · Icon button expands to show its label
Tier: feel · Grade: S · P2
Surfaces: button.icon-only
Platforms: web, desktop
Is: An icon-only action widens into a labelled pill on hover and keyboard focus, showing its name beside the icon.
Fit: A few important icon-only actions on pointer devices, such as a floating create button or a toolbar's primary action, where the name would otherwise wait behind a tooltip delay (recording C2#8: hover plus `:focus-visible`).
Avoid: Touch-first products: there is no hover, so the label never shows; show it permanently. Rows of icon buttons where the widening pushes neighbours. Toolbars used all day: after the first week the expansion is noise, and grouped tooltips do the job (feedback.tooltip-warm-up). An icon nobody understands without its name: then the label should always be visible.
Fit-facts: hover_gated, count_in_container, p.input
Forms:
- width-expand [micro]: the label is revealed by a clip or width transition on hover and `:focus-visible`, growing away from neighbours into reserved space.
- label-always [none]: icon plus visible label at rest; the honest fix on touch and for first-use screens.
- tooltip [none]: a plain tooltip with the name.
Costs: a11y 2.3.3, 2.5.3 (the accessible name contains the revealed label), 1.4.10 (expansion must not cause overflow at 320 px) · effort S
Build: Gate hover inside `@media (hover: hover)`; trigger on `:focus-visible` too. Reveal with `clip-path: inset()` (Baseline widely available) over reserved space, or position the label absolutely so siblings never move. Duration 100 ms (NN/g) to 200 ms (Rauno).
Verify: Hover the button and Tab to it: the label appears both times, no neighbouring control moves, and its accessible name equals the label; on a phone the label is visible with no hover.
Sources: https://base-ui.com/react/components/tooltip · https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html · https://www.nngroup.com/articles/animation-duration/ · research/01 C2#8
Verified: 2026-12-20

### feedback.stepper-connector · Stepper connector fills
Tier: feel · Grade: S · P2
Surfaces: stepper
Platforms: web, ios, android, desktop
Is: When a step completes, its node becomes a check and the connector line fills toward the next node.
Fit: Linear multi-step flows with a visible stepper (checkout, setup, onboarding), where the fill marks forward progress at the moment it happens (recording C3#2: "fill → next node · 220 ms").
Avoid: Non-linear steppers the person jumps around, where a fill implies an order that does not exist. Steps that can become incomplete again. Flows repeated daily. Narrow mobile layouts where the stepper itself is cut down to "Step 2 of 4" text.
Fit-facts: transition, p.frequency
Forms:
- connector-fill [micro]: the connector's inner bar scales from 0 to 1 along the line, then the next node becomes current.
- state-swap [none]: the node gets its check and the connector turns solid on the same frame.
Costs: a11y 2.3.3, 1.4.1 (completed state in text, such as visually hidden "completed", not colour alone), 4.1.2 (`aria-current="step"` on the current step) · effort S
Build: About 220 ms (recording C3#2) within NN/g's 100 to 500 ms band; transform on an inner element with `transform-origin` at the line's start. Move `aria-current="step"` when the fill ends.
Verify: Finish step 2: it shows a check with hidden "completed" text, the connector fills to step 3, `aria-current="step"` moves to step 3, and with reduced motion the change is instant.
Sources: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current · https://www.nngroup.com/articles/animation-duration/ · research/01 C3#2
Verified: 2026-12-20

### feedback.live-requirements · Password rules shown and ticked live
Tier: feel · Grade: C · P2
Surfaces: input.password
Platforms: web, ios, android, desktop
Is: The password rules sit under the new-password field before typing, and each one is marked as met while the person types.
Fit: Sign-up and password-change fields that have rules. Showing them before typing prevents the submit, reject, retype loop (loupe reel r6#14; recording C3#4 with a live checklist).
Avoid: Composition rules: NIST SP 800-63B says verifiers "SHALL NOT impose other composition rules" (mixtures of character types), so a checklist of digit, symbol and case rules builds the wrong policy; loupe already flags the recording's demo for this. Sign-in fields, where rules leak policy and slow people down. Announcing each tick to screen readers. GOV.UK notes "more research is needed" on inline validation for passwords, so keep the live part small.
Fit-facts: validates_on, autocomplete_missing, p.traits
Forms:
- length-and-list [none]: the rules (length, not a known breached password) listed under the field and linked by `aria-describedby`; length shows "12 of 15 characters" and ticks when met.
- blocklist-on-blur [none]: on blur, the value is checked against a breached-password list and the reason is given if refused (NIST: "SHALL provide the reason for rejection").
- show-password [none]: a show/hide toggle beside the field (NIST: offer an option to display the password).
Costs: a11y 3.3.2 (instructions before input), 1.4.1 (met state as icon plus text), 4.1.3 (announce on blur or submit, not per keystroke) · effort S (list) to M (blocklist service) · allow paste and password managers (NIST, GOV.UK)
Build: Length floor 8 (NIST, password used with a second factor; GOV.UK minimum) to 15 (NIST, single-factor); no low maximum (GOV.UK: no maximum length). `autocomplete="new-password"` so managers generate one. Rule state from the same function the server uses.
Verify: Focus the new-password field: the rules show before typing, each turns to met with an icon and text, a screen reader is not interrupted per keystroke, and pasting a password works.
Sources: https://pages.nist.gov/800-63-4/sp800-63b.html · https://design-system.service.gov.uk/patterns/passwords/ · research/01 C3#4 · loupe reel r6#14
Verified: 2026-12-20

### feedback.tooltip-warm-up · Tooltip warm-up
Tier: feel · Grade: C · P2
Surfaces: tooltip.group
Platforms: web, desktop
Is: The first tooltip in a group opens after a delay; while one is open or just closed, a neighbour's tooltip opens at once with no animation.
Fit: Dense icon toolbars on pointer devices (editors, design tools, dashboards) where people scan several icons in a row. Emil Kowalski and Vercel both: delay the first tooltip, then no delay for peers. Base UI ships it: 600 ms open delay, 400 ms group window, `data-instant` to skip the animation.
Avoid: Touch: Base UI disables tooltips on touch devices. Tooltips that hold essential information (Base UI: "not accessible to touch or screen reader users"): use a visible label. A lone tooltip with no neighbours. Tooltips on native disabled buttons (Rauno).
Fit-facts: hover_gated, count_in_container, p.input
Forms:
- grouped-instant [none]: one provider per toolbar; the first opens after the delay, neighbours open at once.
- grouped-fade [micro]: the first open fades and scales in from 0.97 over 125 ms (Emil's example); instant opens skip it.
Costs: a11y 1.4.13 (dismissible with Escape, hoverable, persistent), 2.3.3 for grouped-fade · effort S with a library, M custom
Build: Open delay 600 ms and group window 400 ms are Base UI's defaults; Emil and Vercel give no number, so keep the app's existing delay where one exists. Focus opens the tooltip too. Trigger's `aria-label` matches the tooltip text (Base UI). Use a primitive's provider where the app already has one.
Verify: Hover a toolbar icon: its tooltip appears after the delay; slide to the next icon: that tooltip appears at once without animating; Escape closes it; on a phone no tooltip blocks a tap.
Sources: https://emilkowal.ski/ui/7-practical-animation-tips · https://vercel.com/design/guidelines · https://base-ui.com/react/components/tooltip · https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html · research/02 1.1
Verified: 2026-12-20

### feedback.haptics-semantic · Haptics that mean something
Tier: feel · Grade: V · P2
Surfaces: product.mobile, product.native
Platforms: ios, android
Requires: input:touch
Is: System haptic types fire for their documented meanings (success, warning, error, selection ticks, an impact on snap), paired with the visible change, and can be turned off.
Fit: Native apps where a discrete outcome or a snap happens under the finger. Apple: "Use system haptics according to their documented meanings" and prefer haptics that complement other feedback. Android: use `HapticFeedbackConstants` and make important events stronger than frequent ones.
Avoid: The web as a channel: the Vibration API is not in Safari, and the iOS switch-input trick is unsupported and reportedly patched (research/02 12.1). Every tap (Android: too much vibration "can be annoying and even numbing"). Haptics as the only signal. One pattern for opposite outcomes (Apple). Android one-shot `vibrate()` buzz, which Android says to avoid. Moments using the camera or microphone (Apple).
Fit-facts: p.platforms, p.input, p.frequency
Forms:
- outcome-notification [none]: success, warning or error on the outcome of a task the person started (iOS `UINotificationFeedbackGenerator`; Android `CONFIRM`/`REJECT` constants).
- selection-tick [none]: a selection haptic per detent while scrubbing a picker or snapping slider.
- snap-impact [none]: a light impact when a dragged item lands in place.
- web-vibrate [none]: Android web only, a 10 to 20 ms pulse on a deliberate action, feature-detected, never relied on.
Costs: a11y no WCAG criterion governs haptics; every haptic pairs with a visible or text change and an off switch exists (Apple: "Make haptics optional") · effort S · rich Android haptics need a fallback on weaker actuators
Support: vibration limited (Chromium only, no Safari), checked 2026-12-20 on webstatus.dev; fallback: visual feedback only
Build: Use the platform constants, not custom waveforms, so the system can fall back. Keyclick-length feedback 10 to 20 ms (Android). Call `prepare()` before an expected haptic on iOS to cut latency. One settings toggle gates every call.
Verify: On a device, finish a task, fail one and scrub a picker: each plays its own documented type in time with the visible change, and one setting turns all of them off.
Sources: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/playing-haptics.json · https://developer.android.com/develop/ui/views/haptics/haptics-principles · https://developer.mozilla.org/en-US/docs/Web/API/Vibration_API · research/03 X81 · research/02 12.1 · research/02 12.2 · research/01 O12
Verified: 2026-12-20

### feedback.sound-restraint · Sound restraint
Tier: feel · Grade: V · P2
Surfaces: product.sound
Platforms: web, ios, android, desktop
Is: The product is silent by default; any UI sound is short, one of a few distinct earcons tied to one meaning, and never the only signal.
Fit: Products that play or are adding UI sounds (messaging, timers, games, kiosks, voice) where an earcon marks an event the eye may miss. Google: "Limit use to just a few sounds that are easily distinguishable" and "If you feel like you have to teach users what an earcon means, don't use an earcon." Apple: respect silent mode and system volume.
Avoid: Sounds on frequent actions (typing, navigation, every click). A sound that needs explaining (Google). Ignoring the silent switch or setting system volume (Apple). Sound as the only carrier of information (Apple: "avoid communicating important information using only sound"). Sound on page load on the web.
Fit-facts: p.purpose, p.frequency, p.platforms, p.register
Forms:
- earcon-set [none]: two to four short, distinct sounds for completion, error and incoming message, each with a visible twin, and one mute setting.
- hero-sound [none]: one longer sound reserved for a rare completion (feedback.rare-delight).
- remove [none]: strip sounds from frequent actions; the subtractive answer for products that over-sound.
Costs: a11y 1.4.2 (audio that plays over 3 s needs a pause or volume control) · effort S · audio assets; iOS audio session category; web audio needs a user gesture before it plays
Build: iOS: the Ambient category responds to the silent switch (Apple). Web: create the `AudioContext` on the first user gesture and preload decoded buffers so earcons play without lag. Keep earcons "as brief as possible" (Google).
Verify: With the device on silent no UI sound plays; each earcon maps to exactly one event; the mute setting silences all of them; every sound event also changes something on screen.
Sources: https://developers.google.com/assistant/conversation-design/earcons · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/playing-audio.json · research/02 12.3
Verified: 2026-12-20

### feedback.rare-delight · Rare-moment delight
Tier: signature · Grade: C · P2
Surfaces: product.milestone
Platforms: web, ios, android, desktop
Requires: register!=utilitarian
Is: A brief celebration (confetti, a sound, an easter egg) plays only at a rare milestone the person reached, never on a repeated action.
Fit: Milestones met once or a few times in the product's life that reward an important, dull task: backing up a wallet, a first deploy, finishing setup. Benji Taylor: "Delight tends to increase as the frequency of feature usage decreases." Emil Kowalski: it "works as long as the user will rarely interact with it."
Avoid: Repeated actions such as each checked task (fl.particle-burst). Utilitarian products (emphasis budget 0). Serious or bad-news contexts: losses, health, account closure. Celebrations covering the next step's button. Anything that blocks input while it plays. Flashing.
Fit-facts: p.register, p.core_verbs, p.frequency, brand_asset
Forms:
- confetti-burst [large]: a short particle burst from the completed control, `pointer-events: none`, finished well under 5 s.
- milestone-sound [none]: one short sound with a visible check, in products that already have sound (feedback.sound-restraint).
- still-celebration [none]: an illustration and a line of copy with no motion; the reduced-motion form.
Costs: a11y 2.3.3 (reduced motion gets still-celebration), 2.3.1 (no flashing over three times a second), 2.2.2 (stops by itself within 5 s) · effort S · store a per-account flag so it plays once
Build: Fire once per milestone per account. Under 5 s (WCAG 2.2.2) and short enough not to delay the next action. Draw on a canvas over the page with `pointer-events: none`. Colours from the brand palette.
Verify: Reach the milestone twice: it plays only the first time, the next button stays clickable while it plays, it ends within 5 s, and with reduced motion the still form appears instead.
Conflicts: fl.particle-burst
Sources: https://benji.org/family-values · https://emilkowal.ski/ui/you-dont-need-animations · https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html · research/02 1.12 · research/01 C3#9
Verified: 2026-12-20

### feedback.states-complete · Every state of a button drawn
Tier: feel · Grade: V · P2
Surfaces: button.filled
Platforms: web, ios, android, desktop
Is: Each button style has a distinct look for rest, hover, pressed, keyboard focus, disabled and loading, defined once on the component.
Fit: Products whose buttons have a rest and a hover look and little else, so a press gives no response, keyboard focus is the browser default or nothing, and a slow action looks like a dead click (research/01 D8#4). Material lists enabled, disabled, hover, focused and pressed for every button and says "apply states consistently across components". Carbon adds loading: "Buttons can have inline loading that provides visual feedback that the action is in process." Vercel: "Show a loading indicator & keep the original label."
Avoid: Hover styles on touch-only products, where they stick after a tap (layout.input-capability-queries). A disabled look with no way to learn why (feedback.disabled-says-why). A loading state that changes the button's width or drops its label, moving what is beside it. Six states that differ only by a shade nobody can tell apart: fewer, clearer states serve better. Focus styling is also an accessibility requirement (2.4.7, 2.4.13), which loupe measures.
Fit-facts: press_feedback, transition, pending_state, hover_gated
Forms:
- state-set [none]: rest, hover, pressed, focus-visible, disabled and loading defined as tokens per button style, each a step in fill or outline.
- pressed-motion [micro]: the pressed state adds a small scale (feedback.press-scale) on occasional controls.
- loading [none]: the pending state of feedback.instant-pending, drawn as one of the set: label and width kept, a spinner added, further presses ignored.
Costs: a11y 2.4.7, 2.4.13, 1.4.11 (each enabled state's boundary keeps 3:1), 2.3.3, 4.1.2 · effort M
Build: Derive hover and pressed from the fill with `color-mix(in oklab, …)` so every button style gets them from one rule. `:focus-visible` gets an outline offset from the edge, never `outline: none` alone. Loading: `aria-disabled="true"` and `aria-busy="true"`, the label kept, the control not removed from the tab order; delay the spinner about 150 to 300 ms so fast actions do not flash (Vercel). Use the app's own tokens for each step.
Verify: On one primary and one secondary button: hover, press, Tab to it, disable it and run a slow action. Each state looks different from rest, and the button's width does not change in any of them.
Sources: https://m3.material.io/foundations/interaction/states/overview · https://carbondesignsystem.com/components/button/usage/ · https://vercel.com/design/guidelines · research/01 D8#4
Verified: 2026-12-25
