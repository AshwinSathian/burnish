# Mobile and adaptive
Contents: adaptive.foldables, pwa.install, pwa.badging, pwa.share-target

### adaptive.foldables · Layouts that respect the fold
Tier: foundation · Grade: V · P2
Surfaces: product.viewport
Platforms: web, android
Is: On foldable and dual-screen devices the layout reads the fold's position and keeps content and controls off it, using it as the split between two panes when the device is half open or spans two screens.
Fit: Products with a natural two-pane shape (list and detail, video and controls, map and results, reader with two pages) and an Android-heavy audience. Android's guidance: fold-aware apps "avoid placing important content in the area of folds or hinges and use folds and hinges as natural separators"; tabletop posture suits media and video calls, book posture suits reading; "Don't place UI controls too close to a fold or hinge when `isSeparating` is true." On the web, Chrome's Viewport Segments API exposes the same split to CSS and JavaScript.
Avoid: Products without a two-pane shape, where a responsive single column already works when unfolded. Audiences with few foldables (check analytics before spending; research/03 X86 graded it a trend for this reason). Device-model sniffing: use window size and segments, never a device list. Do not depend on hinge angle: Android does not expose it and sensors vary.
Fit-facts: p.platforms, p.input, p.audience
Forms:
- size-class-only [none]: adapt to window width (compact, medium, expanded) so an unfolded device gets the two-pane layout; ignore the fold. The baseline every product should have first.
- segment-split [none]: under `(horizontal-viewport-segments: 2)` put the list in segment 0 and the detail in segment 1 with the fold as a gap; under `(vertical-viewport-segments: 2)` content above and controls below (tabletop).
- native-posture [none]: on Android, read `FoldingFeature` state, orientation, `occlusionType` and `isSeparating` (or `windowPosture.isTabletop`) and lay out per posture.
Costs: a11y 1.3.4 (orientation not locked), 1.4.10 (reflow at each segment width), 2.4.3 (focus order across panes follows reading order) · effort M · testing needs a device or the emulator's fold simulation
Support: Viewport Segments limited (Chrome and Edge 138; no Firefox or Safari), checked 2026-12-20 on webstatus.dev; fallback: width-based responsive layout, which is what unsupported browsers and flat devices get (segments then report a single segment).
Build: Web: `@media (horizontal-viewport-segments: 2) { .wrapper { display: grid; grid-template-columns: env(viewport-segment-width 0 0) calc(env(viewport-segment-left 1 0) - env(viewport-segment-right 0 0)) env(viewport-segment-width 1 0); } }`, with the middle column empty; re-read `window.viewport.segments` on `resize`. Android: `collectFoldingFeaturesAsState()` or `currentWindowAdaptiveInfoV2()` and keep state across fold changes.
Verify: On a foldable device or the Android emulator's foldable profile, fold to two segments: no text or button sits under the fold and each pane fills one segment; flat, the layout is the normal responsive one.
Sources: https://developer.android.com/develop/ui/compose/layouts/adaptive/foldables/make-your-app-fold-aware · https://developer.chrome.com/blog/viewport-segments-api-shipped · https://developer.mozilla.org/en-US/docs/Web/API/Viewport_segments_API/Using · research/03 X86
Verified: 2026-12-20

### pwa.install · Offer install at the right moment
Tier: flow · Grade: V · P2
Surfaces: product.pwa
Platforms: web
Requires: platform:web
Is: An installable web app suppresses the browser's default install prompt and shows its own install control to people who already return, in a place outside the task they are doing.
Fit: Web apps people open several times a week (web.dev: users who return "multiple times in a week" benefit most): mail, task, notes, chat, dashboards, field tools. web.dev: "Only show the promotion after the beforeinstallprompt event has fired", wait for signals like repeat visits or sign-in, "Keep promotions outside of the flow of your user journeys", and "Include the ability to dismiss or decline the promotion."
Avoid: Content sites and one-off tools (a calculator, an article, a checkout for a single purchase) where an install offer is a nag. First visits. Modal install prompts that block the task. Showing a dead install button on Safari and Firefox, which have no `beforeinstallprompt`: there the honest form is brief instructions, or nothing.
Fit-facts: theme_color, color_scheme, p.frequency, p.traits
Forms:
- menu-item [none]: "Install app" at the bottom of the navigation menu or account menu, shown only after `beforeinstallprompt`. Lowest friction.
- after-task [none]: a dismissible inline offer after a completed task (a booking, a sign-in), shown once per relationship change (web.dev).
- ios-instructions [none]: for Safari, a short dismissible note on adding to the Home Screen, shown only to returning users, never as a modal.
Costs: a11y 2.2.1 if the offer is a timed snackbar (web.dev lists 4 to 7 seconds; keep the menu item as the durable route), 2.4.3, 4.1.2 · effort S-M · a valid manifest, service worker and icons are the precondition
Support: beforeinstallprompt limited (Chrome 76, Chrome Android 76, Edge 79; no Firefox or Safari), checked 2026-12-20 on webstatus.dev; fallback: browser-provided install UI plus the instructions form for Safari.
Build: `addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; showInstallUI(); })`; on click call `deferred.prompt()` once and read `userChoice`; listen for `appinstalled` to hide the UI and record it; hide everything when `matchMedia('(display-mode: standalone)')` matches; remember a dismissal and do not re-offer until the user signs in or completes a purchase (web.dev).
Verify: On first visit in Chrome no install offer appears; after the return-visit condition, the menu shows "Install app", which opens the browser install dialog once and disappears after installing.
Sources: https://web.dev/articles/promote-install · https://web.dev/articles/customize-install · research/03 X87
Verified: 2026-12-20

### pwa.badging · Count on the app icon
Tier: flow · Grade: V · P2
Surfaces: product.pwa
Platforms: web, desktop
Requires: trait:pwa
Is: An installed web app sets its icon badge to the number of unread or pending items (or a dot) with `navigator.setAppBadge()` and clears it when they are dealt with.
Fit: Installed apps with inbox-like state: mail, chat, review queues, tasks assigned to me, a game where it is the player's turn. Chrome's guide names "Chat, email, and social apps", long-running jobs that "completed", and games where "a player action is required". A badge is a quiet, persistent cue that needs no notification permission: badges "don't need the user's permission".
Avoid: Counts that never reach zero (total items, a backlog the user does not own): a badge that is always on is ignored. Marketing or "new feature" badges. Android, where Chrome says "the Badging API is not supported". Relying on push to update the badge silently: Chrome requires a visible notification for every push, so badge-only updates need the app open or periodic sync.
Fit-facts: p.traits, p.frequency, p.platforms
Forms:
- count [none]: the number of unread items; very large numbers may show as 99+ or a marker (MDN).
- flag [none]: `setAppBadge()` with no argument for "something needs you" when a count would mislead.
- clear-on-view [none]: clear when the user opens the list the count describes, not on app launch.
Costs: a11y 1.4.1 (the in-app unread count is also shown in text; the icon badge is an addition) · effort S · count must match the in-app unread count or users stop trusting both
Support: limited (Chrome 81 and Edge 81 on desktop, Safari 17, Safari iOS 16.4 for Home Screen web apps; not Firefox, not Android), checked 2026-12-20 on webstatus.dev; fallback: the in-app unread count and the page title count.
Build: Feature-detect `'setAppBadge' in navigator`; on load and whenever the unread count changes call `navigator.setAppBadge(n)` or `navigator.clearAppBadge()` at zero; in the service worker update it from push handlers that also show the notification; derive `n` from the same source as the in-app count.
Verify: Install the app, receive two unread items with the app in the background: the icon shows 2; open the list: the badge clears.
Sources: https://developer.mozilla.org/en-US/docs/Web/API/Badging_API · https://developer.chrome.com/docs/capabilities/web-apis/badging-api · research/03 X88
Verified: 2026-12-20

### pwa.share-target · Receive shares from other apps
Tier: flow · Grade: V · P2
Surfaces: product.pwa
Platforms: web, android, desktop
Requires: trait:pwa
Is: The installed web app registers a `share_target` in its manifest so it appears in the operating system's share sheet and receives shared links, text or files.
Fit: Apps whose core verb starts with content from elsewhere: bookmarks and read-later, notes, messaging, photo and file tools, expense capture from receipts. Chrome's guide: add `share_target` with `action`, `method`, `enctype` and `params` mapping `title`, `text`, `url` and `files`; the app must be installed to appear.
Avoid: Apps with no clear thing to do with a shared item: an entry in the share sheet that lands on a home screen is worse than none. iOS audiences, where Safari has no share target support. Do not trust the `url` field alone: "On Android, `url` is often empty", with links arriving in `text` or `title`.
Fit-facts: p.core_verbs, p.platforms, p.traits
Forms:
- link-text-get [none]: `method: "GET"` with title, text and url params, for link and note capture; the action page reads `searchParams`.
- files-post [none]: `method: "POST"`, `enctype: "multipart/form-data"` and a `files` entry with `accept` types; a service worker `fetch` handler stores the files and redirects with 303.
- compose-first [none]: the action URL opens the app's own create screen prefilled with the shared content, so the user confirms before anything is saved.
Costs: a11y 2.4.3 (focus starts on the prefilled create form), 3.3.4 if sharing creates a public or sent item · effort S-M · only one `share_target` per manifest; installation required
Support: limited (Chrome 89 desktop, Chrome Android 76, Edge 89; no Safari or Firefox), checked 2026-12-20 on webstatus.dev; fallback: a paste or upload field on the create screen and an "Add link" control.
Build: Add to the manifest `"share_target": { "action": "/share", "method": "GET", "params": { "title": "title", "text": "text", "url": "url" } }` (or the POST form for files); on the action page extract a URL from `url`, then `text`, then `title`; validate and sanitise everything; precache the action page so sharing works offline.
Verify: Install the app on Android, share a link from another app: the app is listed in the share sheet and opens its create screen with the link filled in.
Sources: https://developer.chrome.com/docs/capabilities/web-apis/web-share-target · research/03 X89
Verified: 2026-12-20
