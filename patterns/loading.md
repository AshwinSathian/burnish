# Loading
Contents: load.wait-ladder, load.skeleton-layout-true, load.reserve-space, load.blur-up, load.optimistic, load.stale-while-revalidate, load.interaction-budget, load.long-job-survives, load.progress-perception, load.degraded-partial

### load.wait-ladder · Indicator chosen by the length of the wait
Tier: flow · Grade: R · P2
Surfaces: async.load
Platforms: web, ios, android, desktop
Is: Each loading state picks its indicator from the measured wait: nothing under about 1 s, a looped indicator for a module from 2 to 10 s, a skeleton for a whole screen under 10 s, and percent-done progress with an estimate past 10 s.
Fit: Apps that use one spinner for every wait, or skeletons for everything. The ladder rests on Nielsen's limits from Miller (1968) and Card et al. (1991): "0.1 second is about the limit for having the user feel that the system is reacting instantaneously", "1.0 second is about the limit for the user's flow of thought to stay uninterrupted", "10 seconds is about the limit for keeping the user's attention focused". NN/g reports a study (Nah 2004) in which people shown a looped progress bar "were willing to wait on average 3 times longer than those who did not see any progress indicators". NN/g: under 1 s, a skeleton or spinner likely won't improve the experience.
Avoid: Choosing from the developer's machine: the ladder needs the field latency at the 75th percentile, or it picks "nothing" for waits that are 3 s on real phones. Process tasks (uploads, conversions): NN/g puts them on a progress bar, never a skeleton. Do not treat the thresholds as exact: they are heuristics from the 1968 to 1991 work, and the 400 ms Doherty figure is weaker still (research/02).
Fit-facts: load_ms, skeleton, p.frequency
Forms:
- none-under-1s [none]: no indicator for waits under about 1 s; content appears in place.
- looped-module [micro]: a spinner or indeterminate bar inside the loading module for 2 to 10 s waits.
- skeleton-screen [micro]: a layout-matched skeleton when the whole screen loads in under 10 s (load.skeleton-layout-true).
- percent-done [micro]: determinate progress with a time estimate past 10 s, plus a way to leave (load.long-job-survives).
Costs: a11y 4.1.3 (announce busy and done states), 2.2.2 (loops longer than 5 s shown beside other content need pause, unless they are the only thing on screen) · effort S per surface · needs real latency data per surface (RUM or a throttled run)
Build: Measure each async surface's p75 latency (field data, or DevTools throttled to the slowest common device). Map: under 1 s nothing, add a show-delay so fast loads never flash an indicator (Vercel: show-delay about 150 to 300 ms, minimum visible about 300 to 500 ms); 1 to 10 s looped for one module, skeleton for a full screen; over 10 s determinate with an estimate. Set `aria-busy="true"` on the loading region and announce completion in a status region. Use the app's own spinner and progress components.
Verify: Throttle the network and time three surfaces: a sub-second load shows no indicator, a module load of a few seconds shows a looped indicator in that module only, and a 10 s+ task shows percent progress.
Sources: https://www.nngroup.com/articles/response-times-3-important-limits/ · https://www.nngroup.com/articles/progress-indicators/ · https://www.nngroup.com/articles/skeleton-screens/ · https://vercel.com/design/guidelines · research/03 X7 · research/02 M8.1
Verified: 2026-12-20

### load.skeleton-layout-true · Skeletons that match the content, handed off in place
Tier: feel · Grade: V · P1
Surfaces: async.load
Platforms: web, ios, android
Is: A full-screen or container load shows placeholders with the real content's geometry, and each placeholder is replaced by its content in the same box with no blank frame and no layout shift.
Fit: Screens that load as a whole in the 1 to 10 s band (NN/g) with a predictable layout: lists, feeds, dashboards. Vercel: "Skeletons mirror final content exactly to avoid layout shift." Apple: "Show something as soon as possible... replacing these elements as content becomes available." The recording (C3#3) shows "same bounds, no layout shift" and a crossfade; loupe adds the in-place handoff rule.
Avoid: Sub-second loads (NN/g: no skeleton under 1 s; it flashes). Single modules, where NN/g prefers a spinner. Long process tasks. Frame-only skeletons (header and footer), which NN/g says read as a blank, broken page. The evidence on skeletons is small and split: Viget's test reportedly found skeletons felt slowest (secondary figures, primary unreadable), so this is not a default upgrade over a well-timed spinner. Shimmer that runs past 5 s next to other live content needs a way to stop it (WCAG 2.2.2; owner O8), and NN/g warns shimmer can distract.
Fit-facts: skeleton, load_ms, p.frequency
Forms:
- static-matched [none]: geometry-matched blocks in a muted tone, no animation; content swaps in place.
- pulse-matched [micro]: the same blocks with a slow opacity pulse; stops under reduced motion.
- crossfade-handoff [micro]: each block crossfades to its content over the app's micro token, per region as data arrives.
- shimmer-handoff [micro]: the sweep reveals the content as it passes (owner O8); expressive registers only, stops under reduced motion and after 5 s.
Costs: a11y 2.2.2 (animated placeholders over 5 s beside other content), 2.3.3, 4.1.3 (`aria-busy` on the region, a status when loaded) · effort M · each skeleton is a second layout to keep in step with the real one
Present-when: skeleton=skeleton-matched
Absent-when: skeleton=none or skeleton=spinner or skeleton=skeleton
Build: Build the skeleton from the real component with data stubbed (same grid, same line heights, text lines at realistic widths, image boxes with the real `aspect-ratio`), not a generic `<Skeleton/>`. Hide it from assistive tech (`aria-hidden`) and set `aria-busy="true"` on the container. Show only after a short delay and keep it at least a minimum time (Vercel: show-delay 150 to 300 ms, minimum 300 to 500 ms) so it never flashes. Handoff crossfade 100 ms (NN/g simple feedback) to 200 ms (Rauno's interaction ceiling). Pulse or shimmer inside `prefers-reduced-motion: no-preference`. Use the app's own surface and radius tokens.
Verify: Throttle the network and record a trace through the handoff: Layout Shift entries at the swap are zero (or CLS stays under 0.1), and the skeleton never appears on a load under about 300 ms.
Sources: https://www.nngroup.com/articles/skeleton-screens/ · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/loading.json · https://vercel.com/design/guidelines · https://web.dev/articles/cls · https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html · research/03 X109 · research/02 M8.4 · research/02 "Skeleton shimmer" · research/01 O8 · research/01 C3#3 · research/01 C4#1
Verified: 2026-12-20

### load.reserve-space · Reserve space for media before it loads
Tier: foundation · Grade: V · P1
Surfaces: image, image.embed
Platforms: web
Is: Images, video, iframes and embeds have their box sized before their bytes arrive, so text below never jumps when they load.
Fit: Every page with images or third-party embeds, and the cheapest fix in this file. web.dev: "Always include width and height size attributes on your images and video elements", use `aspect-ratio` where fixed sizes do not fit, and give embeds and ad slots a `min-height` near their smallest render. The recording (C4#2) and the reel (loupe r6#11, "text renders first; images keep their space") show the same failure. A shift counts when "a visible element changes its position from one rendered frame to the next"; good CLS is 0.1 or less at p75.
Avoid: Not a pattern to argue against, only to size well: a reserved box that is far larger than the content creates its own gap and shift when it collapses. Do not collapse the box if an embed or ad fails; keep the space and show a placeholder (web.dev).
Fit-facts: reserved_space, p.platforms
Forms:
- attributes [none]: `width` and `height` on `<img>`/`<video>` with `height: auto` in CSS, so the browser derives the ratio.
- aspect-box [none]: `aspect-ratio` on the container for responsive media and art-directed `<picture>`.
- min-height-slot [none]: `min-height` for embeds, ads and iframes whose size varies, near their smallest render.
Costs: a11y 1.4.10 (reserved boxes must still reflow at 320 px) · effort S · CMS and user-uploaded images need their dimensions stored at upload time
Present-when: reserved_space=true
Absent-when: reserved_space=false
Build: Emit intrinsic `width`/`height` from the image pipeline (or framework image component) on every `<img>`; CSS `img { max-width: 100%; height: auto }`. For unknown-ratio user content, store dimensions on upload. Embeds: wrapper with `aspect-ratio: 16 / 9` or a `min-height`. Fonts: a metric-matched fallback with `size-adjust` limits text shifts too (web.dev).
Verify: Load the page throttled with cache disabled and watch the Performance panel's Layout Shift track: no shift is attributed to an image or embed, and CLS is 0.1 or less.
Sources: https://web.dev/articles/optimize-cls · https://web.dev/articles/cls · https://vercel.com/design/guidelines · research/01 C4#2 · loupe reel 6#11
Verified: 2026-12-20

### load.blur-up · Blur-up image placeholders
Tier: feel · Grade: S · P2
Surfaces: image
Platforms: web, ios, android
Is: A tiny blurred preview of the image (or its dominant color) fills the reserved box until the full image loads and fades in over it.
Fit: Image-led products (galleries, listings, media) on slow networks, where a grey box gives no hint of what is coming. The recording (C4#3) shows the blurred preview sharpening into the image at the same total wait. It only works on top of reserved space (load.reserve-space).
Avoid: Icons, logos, diagrams and screenshots, where a blur of text is noise. Pages whose LCP element is the image: since Chrome 112, images under 0.05 bits of data per displayed pixel are not counted for LCP, so a low-content placeholder can push LCP to the later full image (Chromium LCP changelog: "a low-content placeholder was being used to reserve space for a more contentful image"); preload and prioritise the real hero instead. Fast connections where the image arrives in under about 100 ms, where the extra fade only delays it.
Fit-facts: reserved_space, load_ms, p.purpose
Forms:
- blurred-thumb [micro]: a 16 to 32 px wide inline preview (base64 or BlurHash/ThumbHash) scaled up with blur, full image fades in over it.
- dominant-color [none]: a solid background of the image's dominant color, no fade; the cheapest form and the reduced-motion form.
Costs: a11y 2.3.3 only if the sharpen is animated as scaling; an opacity fade is not motion · effort S to M (placeholders generated at upload or build) · inline previews add bytes to the HTML of every listing
Build: Generate the preview at upload or build (a framework image component's `placeholder="blur"`, or BlurHash/ThumbHash strings stored with the record). Render it as the box background with `filter: blur()` and `transform: scale(1.1)` on a clipped wrapper so edges do not go transparent; on the full image's `load`, fade it in over 150 ms (Carbon moderate-01) to 240 ms (Carbon moderate-02) from the app's own tokens. Never apply to the LCP image; give that `fetchpriority="high"` instead.
Verify: On a throttled load the box shows the preview immediately with no shift, the image fades in over it, and Lighthouse still reports the real image as the LCP element.
Sources: https://chromium.googlesource.com/chromium/src/+/refs/heads/main/docs/speed/metrics_changelog/2023_04_lcp.md · https://carbondesignsystem.com/elements/motion/overview/ · research/01 C4#3
Verified: 2026-12-20

### load.optimistic · Optimistic update with visible rollback
Tier: flow · Grade: C · P1
Surfaces: async.mutation
Platforms: web, ios, android, desktop
Requires: trait:mutations
Is: A likely-to-succeed change (like, toggle, rename, reorder, move) shows its result the moment it is made, reconciles with the server, and on failure reverts visibly with a message and a retry.
Fit: High-frequency, low-failure, reversible mutations in daily tools, where waiting on a round trip makes every click feel slow. Vercel: "Update the UI immediately when success is likely; reconcile on server response. On failure, show an error & roll back or provide Undo." Rauno: "Optimistically update data locally and roll back on server error with feedback." React ships it as `useOptimistic`, which renders the real value again when the Action ends, so a failure reverts by itself. Recording C4#5 shows the like filling before the server answers.
Avoid: Payments, sends, invites, anything visible to another person or irreversible on the server: a false "done" there causes harm. Mutations the server often rejects (validation-heavy forms, contested inventory). Silent rollback: if the reverted state is not explained and announced, people believe the change stuck. No controlled study supports the pattern (research/02 1.5), so the case rests on latency limits, not measured outcomes.
Fit-facts: optimistic, pending_state, p.frequency, p.core_verbs
Forms:
- local-optimistic [none]: the changed control and its count update at once; rollback restores the prior value and shows an inline error with Retry.
- cache-optimistic [none]: the shared cache is updated so every view of the record changes (TanStack `onMutate`), with snapshot and restore on error.
- pending-mark [micro]: the optimistic item shows a subtle pending style (reduced opacity) until confirmed; for creates where the server assigns ids.
Costs: a11y 4.1.3 (announce failures in a polite status region; Vercel and research/02 1.5) · effort M · concurrency: two quick toggles can race, so last-write-wins or per-item queues are needed
Present-when: optimistic=true
Absent-when: optimistic=false
Build: React: `const [optimistic, addOptimistic] = useOptimistic(value, reducer)` called inside `startTransition` or an Action prop, with a `try/catch` that sets an error message. TanStack Query: in `onMutate` cancel in-flight queries, snapshot, write the cache; restore in `onError`; invalidate in `onSettled` ("Always refetch after error or success"). Use reducers or updaters, not fixed values, so rapid repeats compute from the latest state (React docs). Keep the server mutation under 500 ms where you can (Vercel). Rollback message near the control, not only a toast.
Verify: Throttle the network and toggle the control: it changes in the next frame; then block the request: it reverts, an error with Retry appears beside it, and a screen reader announces the failure.
Sources: https://vercel.com/design/guidelines · https://interfaces.rauno.me/ · https://react.dev/reference/react/useOptimistic · https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates · https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html · research/03 X3 · research/02 M1.5 · research/01 C4#5 · loupe reel 4#20
Verified: 2026-12-20

### load.stale-while-revalidate · Show cached data, refresh in the background, say so
Tier: flow · Grade: V · P2
Surfaces: async.load
Platforms: web, ios, android, desktop
Is: A revisited screen renders its last known data at once, fetches fresh data in the background, and marks that it is refreshing or how old the data is.
Fit: Dashboards, lists and inboxes people return to many times a session, which today blank to a spinner on each visit. RFC 5861 defines the HTTP form: caches "MAY serve the response... after it becomes stale" while revalidating "in the background". Apple: "Don't make people responsible for initiating every update." TanStack separates the first hard load (`status === 'pending'`) from background `isFetching`, which is what lets a screen show data and a small refreshing mark together.
Avoid: Data where a stale value misleads or harms without a timestamp (balances, stock levels, live prices, medication). Screens viewed once. Showing a full-screen spinner over the cached data on refetch, which throws away the point.
Fit-facts: skeleton, load_ms, state_in_url, p.frequency
Forms:
- quiet-refresh [none]: cached data renders; new data replaces it in place; a small "Updating…" or spinner in the header while `isFetching`.
- timestamp [none]: an "Updated 3 min ago" label that the refresh resets; for data whose age matters.
- http-swr [none]: `Cache-Control: max-age=N, stale-while-revalidate=M` on API or asset responses so the browser does it without app code.
Costs: a11y 4.1.3 (announce "Updated" only when content changed, not on every poll) · effort S with a query library, M without · cache invalidation after mutations must be correct or people see their own edit undone
Build: With a query library, set `staleTime` per resource and render data whenever present; show `isFetching` as a small header indicator, never a skeleton. Over HTTP: `Cache-Control: max-age=1, stale-while-revalidate=59` serves the cache for 60 s while revalidating after the first (web.dev example); add `stale-if-error` to serve cache on 500 to 504 (RFC 5861). New rows from a refresh arrive without moving the row under the pointer (insert above the fold with an indicator, or hold behind a "New items" control).
Verify: Visit a list, leave, come back with the network throttled: the old data shows within one frame, a refreshing indicator appears, and the data updates in place without a blank state.
Sources: https://datatracker.ietf.org/doc/html/rfc5861 · https://web.dev/articles/stale-while-revalidate · https://tanstack.com/query/latest/docs/framework/react/guides/background-fetching-indicators · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/progress-indicators.json · research/03 X110
Verified: 2026-12-20

### load.interaction-budget · Every interaction paints feedback within the budget
Tier: foundation · Grade: V · P2
Surfaces: product.interaction
Platforms: web, ios, android, desktop
Is: Every click, tap and keypress produces a visible change in the next frame and finishes its interaction within 200 ms at the 75th percentile, with heavy work moved off the input path.
Fit: Productivity tools used for hours, where small delays compound, and any app whose filter inputs, menus or toggles lag on mid-range phones. web.dev's INP: good is 200 ms or less, poor above 500 ms, at the 75th percentile, measured on clicks, taps and key presses; "The next frame that the browser will paint is the earliest opportunity" for feedback. Nielsen: 0.1 s "is about the limit for having the user feel that the system is reacting instantaneously".
Avoid: Treating Doherty's 400 ms as research: it traces to a 1982 IBM productivity paper and is a heuristic (research/02). Adding animation to hide latency on frequent actions: it makes the budget harder to meet. Chasing the number on hover and scroll, which INP does not measure.
Fit-facts: pending_state, transition, p.frequency, p.audience
Forms:
- next-frame-ack [none]: the control changes state synchronously on input (pressed, pending, optimistic), then work continues after a yield.
- yield-work [none]: long handlers split with `scheduler.yield()` or `setTimeout(0)` after the visual update; large re-renders deferred with transitions.
- local-first [none]: data needed for the next action is already local (cache, prefetch, preloaded routes), so most interactions never wait on the network.
Costs: a11y 2.2.1 (no hidden time pressure introduced), 4.1.3 · effort M to L when main-thread work is the cause · needs field measurement (web-vitals library, RUM) to know where the budget is broken
Build: Measure INP in the field with the `web-vitals` library and attribute slow interactions. Update the UI first, then `await` a yield before heavy work; in React wrap non-urgent updates in `startTransition` and debounce derived filtering, not the input's own value. Prefetch on intent (hover or pointerdown) for likely next routes. Budget: visual acknowledgement within 100 ms (Nielsen's 0.1 s limit) and full interaction 200 ms or less at p75 (INP good); 500 ms is the poor line.
Verify: With DevTools CPU throttled 4x, type into the main filter and toggle the main controls: every interaction in the Performance panel is under 200 ms and none shows a long task before the first paint.
Sources: https://web.dev/articles/inp · https://www.nngroup.com/articles/response-times-3-important-limits/ · research/03 X108 · research/02 M8.3 · research/02 "Doherty threshold"
Verified: 2026-12-20

### load.long-job-survives · Long jobs run in the background and report back
Tier: flow · Grade: V · P2
Surfaces: async.job
Platforms: web, ios, android, desktop
Requires: trait:mutations
Is: Work that takes more than about 10 s (imports, exports, builds, AI generations, bulk edits) runs as a job the person can leave, shows determinate progress where it can, and tells them when it finishes or fails.
Fit: Imports, exports, report generation and AI runs that today hold a modal or a spinning button and are lost if the tab navigates. Nielsen: past 10 s attention goes, so "let users do other things while they wait" with a percent-done indicator and a way to interrupt. Apple: "Let people do other things in your app or game while they wait for content to load", prefer determinate indicators, and "let people halt processing" with Cancel.
Avoid: Operations under about 10 s, where a job model and notification are more machinery than the wait. Jobs whose result must be confirmed before anything else can happen (a payment authorisation), where leaving makes no sense. Browser notifications as the only completion signal: many people deny permission.
Fit-facts: load_ms, state_in_url, toast_count, p.core_verbs
Forms:
- job-tray [none]: a persistent jobs area (header badge or tray) listing running and finished jobs with progress, Cancel and the result link.
- inline-resume [none]: the page that started the job shows its progress when revisited, keyed by a job id in the URL or storage.
- notify-on-done [none]: an in-app message, and email or push where the person opted in, when the job ends.
Costs: a11y 4.1.3 (progress and completion announced politely, not every percent), 2.2.1 (no timed result download) · effort M to L (a job id, a status endpoint or stream, persistence across reloads)
Build: Start the job server-side and return an id at once; store it in the URL (`?job=…`) or the user's job list so it survives navigation and reload. Poll or stream status; show determinate progress when the server knows the total, switch from indeterminate to determinate when it learns it (Apple). Even pacing: Apple warns that 90% in five seconds and the last 10% in five minutes "can even feel deceptive". Offer Cancel, and Pause where cancelling loses work. Completion in a persistent region, not only a toast.
Verify: Start a long export, navigate to another page and reload: the job is still listed with progress, it can be cancelled, and its completion is shown with a link to the result.
Sources: https://www.nngroup.com/articles/response-times-3-important-limits/ · https://www.nngroup.com/articles/progress-indicators/ · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/loading.json · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/progress-indicators.json · research/03 X13
Verified: 2026-12-20

### load.progress-perception · Progress bars tuned for perceived speed
Tier: feel · Grade: R · P2
Surfaces: progress
Platforms: web, ios, android, desktop
Is: A determinate progress bar paces its advance evenly and carries backwards-moving, decelerating ribbing, which makes the same wait feel shorter.
Fit: Real waits of several seconds or more on a determinate bar (uploads, exports, installs). Harrison, Yeo and Hudson (CHI 2010): "Progress bars with animated ribbing that move backwards in a decelerating manner proved to have the strongest effect"; with 20 participants, a 5 s solid bar felt equal to a 5.61 s ribbed one and a 15 s bar to 16.75 s, so the augmented bar "could be used to make processes appear 11% faster". Apple adds the pacing half: "Consider evening out the pace of advancement".
Avoid: Short waits (under about 2 s), where an animated bar is noise (NN/g). Faking progress: Apple calls 90% in five seconds then a long stall potentially "deceptive", and a ribbed bar on a stalled job hides the stall. Indeterminate spinners, which the study did not test. Dense dashboards with several bars: constant motion beside content that people read, and 2.2.2 applies past 5 s.
Fit-facts: load_ms, transition, p.register
Forms:
- ribbed-backwards [micro]: stripes inside the filled part drift against the fill direction and slow as progress rises.
- even-pacing [none]: no ribbing; the value is smoothed so it advances at a steady rate instead of jumping and stalling. The reduced-motion form.
Costs: a11y 2.2.2 (moving content over 5 s beside other content needs a pause unless it is the only content), 2.3.3, 4.1.3 (`role="progressbar"` with `aria-valuenow`) · effort S · the study used short waits (5 and 15 s); the effect beyond that is the authors' expectation, not a result
Build: `background: repeating-linear-gradient(...)` on the fill with `animation` on `background-position` running against the fill direction, its speed tied to remaining progress via a custom property (the study's decelerating ribbing ran from 31.3 to 7.8 mm/s). Smooth reported progress with a rate limiter rather than easing to fake values. Wrap the ribbing in `prefers-reduced-motion: no-preference`. Use the app's own progress component and colors.
Verify: Watch an upload: the bar advances without long stalls followed by jumps, the ribbing moves against the fill, and with reduced motion on the stripes are still.
Sources: https://www.chrisharrison.net/index.php/Research/ProgressBars2 · https://www.chrisharrison.net/projects/progressbars2/ProgressBarsHarrison.pdf · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/progress-indicators.json · https://www.nngroup.com/articles/progress-indicators/ · research/02 M8.2
Verified: 2026-12-20

### load.degraded-partial · Degrade by region, not by page
Tier: flow · Grade: V · P2
Surfaces: product.page-panels
Platforms: web, ios, android, desktop
Is: When one data source behind a page fails, the rest of the page renders and the failed region explains itself in place with a retry, instead of the whole page becoming an error.
Fit: Dashboards, home screens and detail pages built from independent panels, where one slow or broken service today blanks everything (one `Promise.all`, one top-level error boundary). GitHub's Primer: when secondary content can't load, "it makes sense to show the page without them", "replace the affected content with an error message", keep global navigation, and keep errors on a page to five or fewer. React's error boundaries are scoped for this: wrap where "it makes sense to display an error message", not every avatar.
Avoid: Pages whose numbers depend on every source (a total that silently omits a failed account): Primer says don't "conceal or downplay that something is wrong", so either block or state the gap in the total itself. A generic empty state in place of the person's own content, which reads as data loss (Primer). Fragmenting so finely that a bad deploy shows a dozen small errors.
Fit-facts: error_retry, error_generic, empty_state, p.purpose
Forms:
- region-error [none]: the failed panel shows a short cause and Retry; others render normally.
- stale-with-warning [none]: the panel shows its last good data with a "Couldn't refresh" note and Retry (with load.stale-while-revalidate).
- hide-secondary [none]: purely secondary panels (counts, activity) are hidden when they fail, per Primer's default for unavailable counts.
Costs: a11y 4.1.3 (failure announced once per region, not as an assertive alert for secondary content), 1.4.1 (error not by color alone) · effort M · error boundaries do not catch event-handler or async errors outside transitions, so data-fetch errors need their own per-region state
Build: Fetch per region (`Promise.allSettled`, separate queries, or streamed Suspense boundaries) instead of one combined request. Wrap each independent panel in its own error boundary with a fallback that names what failed and offers Retry; data errors set per-query error state. Keep header and navigation outside every boundary. Use the app's own message component, not a toast.
Verify: Block one panel's API route in DevTools and reload: the other panels render, the blocked panel shows its own message with a working Retry, and navigation still works.
Sources: https://primer.style/product/ui-patterns/degraded-experiences/ · https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary · research/03 X12
Verified: 2026-12-20

### load.streamed-results · Results appear as they are found
Tier: flow · Grade: V · P2
Surfaces: search, async.load
Platforms: web, ios, android, desktop
Is: A page or result set made of parts that arrive at different times shows each part when it is ready, in its final place, instead of holding everything until the slowest part is done.
Fit: Searches across several sources, dashboards with one slow panel, and server-rendered pages with a slow query, which today show a spinner until all of it is ready (research/01 D11#6). web.dev: streaming server rendering sends HTML in chunks that the browser renders as received, which speeds up first paint. React streams each Suspense boundary's HTML and swaps out its fallback as that content arrives. Primer: show items as soon as they load rather than waiting for the whole collection.
Avoid: Results whose order is the point (ranked search, sorted tables): rows that arrive late and jump above what the person is reading or about to click are worse than a wait; append, or hold until the order is known. Totals, counts and "no results" shown before the stream ends. Loads under about a second, where parts popping in read as flicker. Streaming with no reserved space, which turns one wait into several layout shifts (load.skeleton-layout-true).
Fit-facts: skeleton, load_ms, p.purpose
Forms:
- by-region [none]: each region has its own placeholder and fills on its own; the shell and fast regions are usable at once.
- append-only [none]: list results are added at the end as sources answer, with a quiet "Searching more sources…" line until done.
- hold-and-reveal [none]: wait for the whole set; right for ranked or sorted results and for sub-second loads.
Costs: a11y 4.1.3 (announce once when results are complete, not per item), 2.4.3 (focus is not moved by arriving content) · effort M
Build: Put one boundary per independently slow region, not per component. Reserve each region's box. React batches reveals to at most one per 300 ms; do the same elsewhere so parts do not strobe. Set `aria-busy` on the container until the stream ends. State when the set is complete.
Verify: With one data source slowed by three seconds, the rest of the page is usable within the first second, the slow region fills in place, and nothing already on screen moves.
Sources: https://web.dev/articles/rendering-on-the-web · https://react.dev/reference/react/Suspense · https://primer.style/product/ui-patterns/loading/ · https://www.nngroup.com/articles/response-times-3-important-limits/ · research/01 D11#6
Verified: 2026-12-25

### load.late-content-overlay · Late arrivals overlay or fill a saved slot
Tier: foundation · Grade: V · P2
Surfaces: message.banner
Platforms: web
Is: Content that arrives after first paint (a promotion bar, a consent notice, an install prompt, a late form) either fills a box that was sized for it from the start or floats over the page, and never pushes the page down.
Fit: Pages where a banner or notice is injected above the content a moment after load, so the thing about to be tapped moves (research/01 D3#3: aimed at Cancel, hit Delete). Media and embeds are load.reserve-space; this block is the notices and bars that arrive after the page. web.dev: "When placing late-loading content in the content flow, layout shifts can be avoided by reserving the space for them in the initial layout", and of banners, "reserve sufficient space in the viewport for it in advance".
Avoid: An overlay that covers the page's main action, its first field or the bottom navigation, or that traps focus without being a real dialog. A reserved slot for something most visitors never see: it leaves a permanent gap; overlay that instead. Stacking several floating notices (consent, install, promotion, chat) until they cover the screen: queue them. A consent notice that must block by law is a dialog, not this pattern. Sliding the notice in with `top` or `margin`: animate the notice itself with `transform` (web.dev). Moving page content to make room, by any property, still moves what the person is about to tap.
Fit-facts: p.platforms, p.traits, p.purpose
Forms:
- reserved-slot [none]: a `min-height` box in the initial HTML for a banner most visitors get; it keeps its space if the content never comes.
- floating [none]: `position: fixed` at the bottom or a corner, over the page, with safe-area padding and a close control.
- server-rendered [none]: the banner is in the first response, so there is nothing late to place.
Costs: a11y 2.4.11 (the overlay does not hide the focused element), 2.4.3, 1.4.10 (it still fits at 320 px) · effort S
Build: Decide per notice: seen by most (reserve), by few (float), known on the server (render it). Give floating notices `padding-bottom: env(safe-area-inset-bottom)` and add `scroll-padding-bottom` of their height so focused controls are not hidden. Enter with `transform` and opacity from the app's own tokens, or with no motion.
Verify: Load the page throttled and watch the first three seconds: nothing already painted changes position when the notice appears, and the layout-shift score for the load stays under 0.1.
Sources: https://web.dev/articles/optimize-cls · https://web.dev/articles/cls · research/01 D3#3
Verified: 2026-12-25
