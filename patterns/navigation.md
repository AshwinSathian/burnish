# Navigation

Contents: nav.url-as-state, nav.back-restores, nav.real-links, nav.breadcrumbs-hierarchy, nav.peek-split-view, nav.recents-pins, nav.remember-last-choice, nav.cross-document-transitions, nav.directional-transitions, nav.shared-element-expand, nav.predictive-back, nav.prerender-on-intent, nav.large-title-collapse

### nav.url-as-state · The URL holds the view state
Tier: flow · Grade: V · P1
Surfaces: list.filtered, list.paged, table.filtered, tabs
Platforms: web
Is: Filters, sort, page, active tab and selected item live in the URL query, so sharing, reloading and Back and Forward reproduce the view.
Fit: Dashboards, admin lists, search and commerce listings, and any view people send to a colleague or come back to. Vercel: "Persist state in the URL so share, refresh, Back/Forward navigation work", and deep-link "Filters, tabs, pagination, expanded panels, anytime `useState` is used". Baymard: each filter or sort change is perceived as a new view, so Back should step through them.
Avoid: Sensitive values (search terms that hold personal data, tokens), which leak into history, logs and referrers. Ephemeral state (hover, a half-typed query before debounce). Values that change every frame, such as a slider during drag, written as history entries. Tabs inside a settings dialog nobody links to. Native apps, which use state restoration instead.
Fit-facts: state_in_url, p.traits, p.frequency
Forms:
- push-per-change [none]: discrete changes (a filter chip, a sort, a page, a tab) push a history entry, so Back steps back through them.
- replace-debounced [none]: text queries and continuous controls replace the current entry once input pauses, so Back is not flooded.
Costs: a11y 2.4.2 (the page title names the filtered view where it matters) · effort M · the URL schema becomes a public interface: renamed params break saved links, and every param is untrusted input
Present-when: state_in_url=true
Absent-when: state_in_url=false
Build: Read state from the query with the router's search-params API or a typed helper (Vercel names nuqs); parse with defaults and leave defaults out of the URL; validate and clamp every param; `pushState` for discrete changes, `replaceState` for continuous ones; tabs and pagination as `<a href>` so they open in new tabs.
Verify: Set a filter, a sort and page 2, paste the URL into a new tab: the same view appears; press Back: the last change is undone.
Sources: https://vercel.com/design/guidelines · https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md · https://baymard.com/blog/back-button-expectations · research/03 X59 · research/02 M2.6
Verified: 2026-12-20

### nav.back-restores · Back restores position and state
Tier: flow · Grade: R · P2
Surfaces: product.route
Platforms: web
Is: Back returns to the previous view at once, at the same scroll position with the same filters and loaded data (bfcache for multi-page sites, stored scroll and cached data in SPAs).
Fit: Listing-to-detail flows (search results, feeds, product grids, tables). Baymard: 59% of e-commerce sites get at least one of four core Back expectations wrong. NN/g: after Back from an item on an infinite list, users "find themselves at the top of the list". web.dev: bfcache restores a full in-memory snapshot, JavaScript state included, with no network request.
Avoid: Pages that show sensitive data after sign-out, which keep `no-store` on purpose or refresh on `pageshow` with `persisted`. Live data where a restored snapshot misleads (prices, stock, queues): restore position but refetch. Very long infinite lists where restoring means reloading many pages (NN/g warns of the cost); pagination may serve better.
Fit-facts: state_in_url, p.traits
Forms:
- bfcache-eligible [none]: no `unload` listeners, no `Cache-Control: no-store` on ordinary HTML, connections closed in `pagehide` and reopened in `pageshow`.
- spa-restore [none]: the router restores scroll per history entry and the data cache keeps the list, so Back renders without a loading state.
Costs: a11y 2.4.3 (focus returns to the item that was opened) · effort S for a multi-page site, M for an SPA
Build: Replace `unload` with `pagehide`; use `no-cache` or `max-age=0` instead of `no-store` where content is not sensitive (web.dev); check `NotRestoredReasons` in the field. In SPAs, key scroll positions by history entry, keep list queries cached across the detail route, and restore focus to the opened row.
Verify: Scroll a list, open an item, press Back: the list is at the same position with the same filters and no spinner; DevTools Application > Back/forward cache > Run test reports a restore.
Sources: https://web.dev/articles/bfcache · https://baymard.com/blog/back-button-expectations · https://www.nngroup.com/articles/infinite-scrolling-tips/ · research/03 X60
Verified: 2026-12-20

### nav.real-links · Navigation uses real links
Tier: flow · Grade: V · P1
Surfaces: nav.item
Platforms: web
Is: Everything that navigates is an `<a href>` or router link, so Cmd or Ctrl-click, middle-click, Copy link and the status-bar preview all work.
Fit: Any web app with click-handler navigation on divs, buttons, cards or table rows. Vercel: "Use `<a>` or `<Link>` for navigation so standard browser behaviors work" and "Never substitute with `<button>` or `<div>` for navigational links". People triaging lists open several items in tabs.
Avoid: Controls that act rather than go (submit, toggle, open a dialog), which stay buttons. Whole table rows wrapped in a link when the row holds other controls: nested interactive content is invalid, so link the primary cell and keep the row click as an extra.
Fit-facts: is_anchor, p.input, p.frequency
Forms:
- anchor [none]: `<a href>` or the router's link component on every navigation item.
- row-link [none]: the primary cell is the link; a row pointer handler forwards plain clicks to it, ignores clicks on inner controls and lets modifier clicks through.
Costs: a11y 4.1.2 (link role, so screen readers list it with links), 2.1.1 · effort S
Present-when: is_anchor=true
Absent-when: is_anchor=false
Build: Replace `onClick={() => router.push(...)}` on non-links with the router's link component; for whole-card targets use a stretched link (a pseudo-element covering the card) so the card stays one link; leave `href` on links even when a handler adds client routing.
Verify: Cmd or Ctrl-click and middle-click every nav item, card and list row: each opens in a new tab, and right-click offers Copy link.
Sources: https://vercel.com/design/guidelines · https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md · research/03 X62
Verified: 2026-12-20

### nav.breadcrumbs-hierarchy · Breadcrumbs show hierarchy
Tier: flow · Grade: V · P2
Surfaces: nav.breadcrumbs
Platforms: web
Is: Breadcrumbs show the page's place in the site hierarchy from the root, with the current page last and unlinked, shortened on small screens.
Fit: Products three or more levels deep where people land on leaf pages from search or shared links: docs, commerce categories, admin resources (organisation, project, environment). NN/g: breadcrumbs "are not intended to show the history of pages traversed"; GOV.UK: use them "to help users understand and move between the multiple levels of a website".
Avoid: Flat products one or two levels deep (NN/g guideline 7; GOV.UK). Linear journeys and transactions, where GOV.UK says not to use them for progress; use a stepper. Trails built from session history. Apps whose sidebar tree already shows the location at every width.
Fit-facts: is_anchor, p.purpose, p.platforms
Forms:
- full-trail [none]: root to current page.
- collapse-on-mobile [none]: first and last items on small screens (GOV.UK's collapse option) or the parent level only (NN/g guideline 11).
Costs: a11y 2.4.8 (location), 1.3.1 (`nav` with an `aria-label`, an ordered list), 2.5.8 (targets about 1 cm on touch per NN/g) · effort S
Build: `<nav aria-label="Breadcrumb"><ol>` built from the route hierarchy, not history; the last item is text with `aria-current="page"`; separators drawn in CSS so they are not read; labels are the ancestors' real titles, truncated in the middle rather than dropped.
Verify: Open a leaf page from a fresh tab: the trail shows the full hierarchy, every ancestor link works, and the current page is not a link.
Sources: https://www.nngroup.com/articles/breadcrumbs/ · https://design-system.service.gov.uk/components/breadcrumbs/ · research/03 X63
Verified: 2026-12-20

### nav.peek-split-view · Detail beside the list
Tier: flow · Grade: V · P2
Surfaces: list.detail
Platforms: web, desktop, ios, android
Is: Selecting a list item shows its detail beside the list (split view) or in a temporary peek, so triage needs no list, detail, Back round trip.
Fit: Triage on wide screens: mail, issues, support tickets, file browsers, review queues. HIG: selecting in the primary pane "displays the item's contents in the secondary pane", and "persistently highlight the current selection". Android's list-detail scaffold shows both panes in large windows and one at a time in small ones.
Avoid: Compact widths (HIG: "Prefer using a split view in a regular — not a compact — environment"). Content that needs full width or focus, such as long-form editing or dashboards. Lists opened a few times a month. Back that surprises: Android documents that in two-pane mode Back after switching items may exit the screen, so choose the back behaviour on purpose.
Fit-facts: state_in_url, shortcut, p.platforms, p.frequency
Forms:
- split [none]: list and detail side by side, selection highlighted, detail follows the selection.
- peek [none]: Space or a click opens a temporary preview over part of the list; Escape closes it.
- single-pane [none]: at compact widths the detail is its own route and Back returns to the list.
Costs: a11y 2.4.3 (focus stays in the list while the detail updates), 2.1.1 (arrow keys move the selection), 1.4.10 (single pane at 320 px) · effort M
Conflicts: overlay.side-panel-over-modal
Build: Selection in the URL (`?item=<id>`) so reload and links keep it; arrow keys or the app's existing J and K keys move selection and update the detail without moving focus; at the compact breakpoint switch to routes, and on Android use `NavigableListDetailPaneScaffold` with a chosen `BackNavigationBehavior`; on Apple platforms the system split view.
Verify: With the list focused, press Down: the detail updates, the list keeps its scroll and highlight; at 375 px the list opens a detail route and Back returns to the same list position.
Sources: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/split-views.json · https://developer.android.com/develop/ui/compose/layouts/adaptive/list-detail · research/03 X64
Verified: 2026-12-20

### nav.recents-pins · Recents and pins
Tier: flow · Grade: C · P2
Surfaces: product
Platforms: web, desktop, ios, android
Requires: frequency>=weekly
Is: Recently opened items and items the person pinned sit one step away, in the navigation, the command palette's empty state or the home screen.
Fit: Products with many objects revisited across sessions (files, projects, dashboards, customers, docs). NN/g: access to "pages recently visited and searches performed in the near past" helps people resume unfinished tasks, because "Recognition is easier than recall". HIG: showing recent searches before typing helps people "search faster and type less".
Avoid: Small object counts that already fit in the navigation. Shared devices and sensitive records: HIG warns people may not want history shown where others can see it, and asks for a way to clear it. Products used once or monthly. Pins that move when recents update: keep pinned positions stable under the pointer.
Fit-facts: count_in_container, p.frequency, p.traits
Forms:
- recents-list [none]: a short most-recent-first list in the navigation or home.
- pins [none]: user-ordered pinned items at the top of the navigation.
- palette-recents [none]: recents as the empty state of search or the command palette.
Costs: a11y 2.4.5 (another way to reach content) · effort M · per-user storage and a Clear control for privacy
Build: Record `lastOpenedAt` per user and object on the server so recents follow the person across devices; exclude deleted and inaccessible items at read time; pins keep a manual order; show the object's type and container so two items with the same name are distinguishable.
Verify: Open five items and return home: they appear most recent first, pinned items keep their order, and Clear empties the recents.
Sources: https://www.nngroup.com/articles/recognition-and-recall/ · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/searching.json · research/03 X65
Verified: 2026-12-20

### nav.remember-last-choice · Remember the last choice
Tier: flow · Grade: R · P2
Surfaces: product.sort, product.view-mode
Platforms: web, desktop, ios, android
Is: The sort, view mode, tab, page size or export format a person last chose becomes their default next time.
Fit: Repeat-use tools where people set the same view on every visit. NN/g's defaults study: the top search hit drew 42% of clicks, and still 34% when the top two results were secretly swapped; people take what is presented, and they "rarely utilize fancy customization features". The study shows that defaults stick; making the stuck default the person's own last choice is this pattern's inference, not something the study tested.
Avoid: Destructive or costly choices (permanent delete, a paid tier, notify everyone). Shared devices and account switches, where one person's choice leaks to another. Choices made for a one-off task. Links that carry an explicit view: a remembered preference must never override state in the URL.
Fit-facts: state_in_url, p.frequency, p.traits
Forms:
- per-user [none]: one remembered value per setting, stored with the account.
- per-context [none]: remembered per list or workspace, where different lists want different sorts.
Costs: a11y none specific; the control must show the remembered value so the view is never unexplained · effort S · a visible current value and a Reset to default
Conflicts: nav.url-as-state
Build: Store the last value server-side per user (or per user and list) and apply it only when the URL names no value; show the active value in the control; offer Reset; never remember destructive options.
Verify: Change the sort and view mode, reload, then sign in on another browser: both persist; open a shared link with an explicit sort: the link's sort wins.
Sources: https://www.nngroup.com/articles/the-power-of-defaults/ · research/03 X66 · research/03 X48
Verified: 2026-12-20

### nav.cross-document-transitions · Cross-document view transitions
Tier: feel · Grade: V · P2
Surfaces: product.route-mpa
Platforms: web
Is: Same-origin page navigations in a multi-page site crossfade, or carry a named element across, with `@view-transition { navigation: auto; }` and no SPA router.
Fit: Multi-page sites (content, docs, server-rendered apps) whose pages render fast, where continuity between pages costs one CSS rule on each page. MDN: it runs on same-origin `traverse`, `push` and `replace` navigations started from page content.
Avoid: Slow pages: the transition waits on the new page, so navigation feels slower, not smoother. Tools navigated many times a session (frequency gate: none). Cross-origin hops and redirects, where it silently does not run. Animating the whole page every time when a persistent header held still would do: most of the value is the header not flashing.
Fit-facts: transition, reduced_motion, motion_tokens, p.frequency
Forms:
- root-crossfade [micro]: the default root crossfade.
- persistent-chrome [micro]: `view-transition-name` on the header and navigation so they stay put while content crossfades.
- instant [none]: plain navigation. Used under reduced motion.
Costs: a11y 2.3.3 (no transition under reduced motion), 2.4.3 (focus starts at the new page as usual) · effort S · pointer input is blocked page-wide while a document transition runs (research/02)
Support: cross-document-view-transitions Baseline newly available 2026-12-08 (Chrome 2024-06-11, Safari 2024-12-11, Firefox 2026-12-08), checked 2026-12-20 on webstatus.dev; fallback: browsers without it navigate normally.
Build: `@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }` on both pages; `view-transition-name` on header and navigation; duration under 300 ms (Emil) up to 0.4 s (Chrome's page-slide example), or the app's page token; keep both pages' first render light so the snapshot is quick.
Verify: Navigate between two pages in Chrome and Safari: content crossfades while the header stays still; with reduced motion on, pages swap instantly.
Sources: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@view-transition · https://developer.chrome.com/blog/view-transitions-in-2025 · https://api.webstatus.dev/v1/features?q=cross-document-view-transitions · research/02 M2.1
Verified: 2026-12-20

### nav.directional-transitions · Direction-aware transitions
Tier: feel · Grade: V · P2
Surfaces: product.route-drill, stepper.wizard
Platforms: web, ios, android
Is: Going deeper or forward slides content one way and going back slides it the other, using view transition types, so the motion tells the person which way they moved.
Fit: Drill-down hierarchies and wizards on the web. Recording C2#9: Next enters from the right, Back from the left. Chrome's guide passes the direction in `types` to `document.startViewTransition()` and selects keyframes with `:active-view-transition-type(forward)`. Native iOS and Android navigation stacks already do this.
Avoid: Non-hierarchical jumps (sidebar to sidebar, search to result), where any direction is a lie. Routes walked many times a session (frequency gate). Native apps: never rebuild the system push. Hard-coded left and right in right-to-left locales: direction must mirror.
Fit-facts: transition, reduced_motion, p.frequency, p.platforms
Forms:
- slide [large]: the old view leaves and the new one enters across the width.
- short-shift [micro]: a fraction-of-width shift with a fade, for wizards inside cards.
- instant [none]: content swaps. Used under reduced motion and on keyboard-driven steps.
Costs: a11y 2.3.3 (`animation: none` under reduced motion, as in Chrome's guide), 2.4.3 (focus moves to the new step's heading) · effort M · RTL mirroring
Support: view-transitions Baseline newly available 2025-10-14 and active-view-transition newly available 2026-01-13, checked 2026-12-20 on webstatus.dev; fallback: when `document.startViewTransition` is undefined, update the DOM directly (Chrome's guide).
Build: `document.startViewTransition({ update, types: [dir] })` with `dir` from the route depth or step index; `html:active-view-transition-type(forward)::view-transition-old(root)` and the matching backward rules; `::view-transition-group(root) { animation: 0.4s ease-in-out both; }` (Chrome's guide) or the app's page token; animate transform, not inset; use logical directions so RTL flips.
Verify: In the wizard, Next slides in from the inline end and Back from the inline start, an RTL locale mirrors both, reduced motion swaps instantly, and focus lands on the step heading.
Sources: https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/directional-navigation-transitions · https://api.webstatus.dev/v1/features?q=view-transition-type · research/01 C2#9 · research/02 M2.2
Verified: 2026-12-20

### nav.shared-element-expand · Pressed element grows into the next page
Tier: feel · Grade: V · P2
Surfaces: button.to-page, card.to-detail
Platforms: web, ios, android
Is: The card or button that was pressed grows into the page it opens (a shared-element morph) and shrinks back into its slot on return.
Fit: Browse-to-detail flows with a strong visual anchor (photo grid to photo, product card to product, album to album), where keeping the object in view answers "what did I just open". Owner O18; recordings C2#4 and C5#2. On the web, same-document view transitions pair the old and new snapshots that share a `view-transition-name` (MDN); on iOS 18 and later, `navigationTransition(.zoom(sourceID:in:))` with `matchedTransitionSource` (Apple).
Avoid: Text rows with no visual anchor, where the morph is only a large crossfade. Frequent navigation in tools. Routes already running another page-transition morph (owner). iOS 26: Apple's forum confirms a known issue where interrupting a zoom transition with a back swipe makes the source view vanish while it stays tappable, and many developers reverted. Android with Navigation Compose or FragmentManager, where the predictive-back shared-element variant does not work (Android). React Native Reanimated shared transitions are documented as experimental (research/02).
Fit-facts: transition, reduced_motion, p.frequency, p.register, p.core_verbs
Forms:
- morph [large]: the pressed element's snapshot travels and resizes into the destination's hero.
- crossfade [micro]: the root crossfades with no element travel.
- instant [none]: the page swaps. Used under reduced motion and on frequent routes.
Costs: a11y 2.3.3, 2.4.3 (focus to the new page's title, and back to the card on return) · effort M on the web, L native with an interruptible back · each `view-transition-name` must be unique in the transition
Conflicts: nav.directional-transitions, nav.predictive-back
Support: view-transitions Baseline newly available 2025-10-14, checked 2026-12-20 on webstatus.dev; `match-element` works only for same-document transitions (Chrome); fallback: no animation.
Build: Web: set `view-transition-name` on the clicked card's image only at click time (one element, so the name stays unique), run `document.startViewTransition(update)`, give the detail hero the same name; duration 0.3 s (MDN's example) to 0.5 s (Vaul's large-surface value, research/02), or the app's token. iOS: `matchedTransitionSource` on the cell and `.navigationTransition(.zoom)` on the destination, tested with interrupted back swipes on the current iOS.
Verify: Open a card: its image grows into the detail hero; Back shrinks it into the same slot; reduced motion swaps instantly; on iOS, interrupting the back swipe halfway leaves the source card visible.
Sources: https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API · https://developer.apple.com/tutorials/data/documentation/swiftui/view/navigationtransition(_:).json · https://developer.apple.com/forums/thread/796805 · research/01 O18 · research/01 C2#4, C5#2 · research/02 M2.3, M2.8, M2.9 · loupe 24 r4#12
Verified: 2026-12-20

### nav.predictive-back · Predictive back on Android
Tier: feel · Grade: V · P2
Surfaces: product.native-android
Platforms: android
Requires: platform:android
Is: During the Android back swipe the current screen shrinks and previews where Back leads; releasing past the threshold commits, releasing before it cancels.
Fit: Android apps, especially those with custom transitions or full-screen surfaces. Opting in gives the system back-to-home, cross-activity and cross-task animations; Android enables predictive back by default once an app targets Android 16 (API 36), per the list-detail guide.
Avoid: Designs that suggest Back dismisses in the swipe's direction (Android's guide forbids it). The shared-element variant with FragmentManager, the Navigation component or Navigation Compose, where it does not work; there, do not scale the screen to 90%. Touch targets under the system gesture insets. Back handlers that show an "are you sure" dialog on every screen, which break the preview.
Fit-facts: p.platforms, p.input
Forms:
- system-default [none]: opt in with `android:enableOnBackInvokedCallback="true"` and use the built-in and Material component animations.
- full-screen-preview [large]: exit scale 100% to 90%, enter 110% to 100%, fade-through at 35% progress, interpolator (.1, .1, 0, 1).
- shared-element [large]: the surface detaches from the edge, scaled to 90% with an 8 dp margin, and returns to its list position on commit.
Costs: a11y 2.3.3 (respect the system's remove-animations setting) · effort S for the default, L for custom previews · edge-to-edge layout required
Build: Feed gesture progress through `STANDARD_DECELERATE` or `PathInterpolator(0f, 0f, 0f, 1f)` (Android); x-shift `((screen width / 20) - 8) dp`, y-shift `((available height / 20) - 8) dp`, minimum scale 90% (Android); on cancel, animate back and undo any state changed during the preview; keep custom gesture targets out of the system insets.
Verify: With gesture navigation, swipe back slowly and release early: the screen returns unchanged; swipe past the threshold: it commits; with three-button navigation Back still works.
Sources: https://developer.android.com/design/ui/mobile/guides/patterns/predictive-back · https://developer.android.com/develop/ui/compose/layouts/adaptive/list-detail · research/02 M2.4
Verified: 2026-12-20

### nav.prerender-on-intent · Prerender the next page on intent
Tier: foundation · Grade: V · P2
Surfaces: product.route-mpa
Platforms: web
Is: The likely next page is prefetched or prerendered when the person shows intent (a short hover or pointer down) through Speculation Rules, so the click lands on a ready page.
Fit: Multi-page sites with predictable next clicks: docs, content, listing to product. Chrome: `moderate` fires after a 200 ms hover or on pointer down on desktop, `conservative` on pointer or touch down, with at most 2 prerenders held (FIFO).
Avoid: Links with side effects on GET (logout, add to cart, unsubscribe, one-time tokens): exclude them. Heavy personalised pages where discarded server work costs real money. Analytics that count a view on load without checking `document.prerendering`. SPAs whose router already prefetches route code and data. Chrome itself skips speculation under Save-Data, low-battery Energy Saver and low memory.
Fit-facts: p.platforms, p.purpose
Forms:
- prefetch-moderate [none]: a document rule prefetching same-origin links with `eagerness: "moderate"`, side-effect paths excluded.
- prerender-conservative [none]: prerender on pointer down for the few highest-traffic paths.
Costs: a11y no visible change · effort S · server load from discarded speculations; analytics must wait for activation
Support: speculation-rules limited availability (Chrome and Edge since 2023-01-10, Safari 2026-12-14, no Firefox), checked 2026-12-20 on webstatus.dev; fallback: other browsers ignore the rules and navigate normally.
Build: `<script type="speculationrules">` with a `where` rule on `href_matches: "/*"` and a `not` clause listing logout and other state-changing paths, `eagerness: "moderate"`; log the `Sec-Purpose: prefetch;prerender` header server-side; delay view-only analytics until `prerenderingchange` when `document.prerendering` is true (Chrome).
Verify: Hover a link for a moment and click: DevTools Application > Speculative loads shows it ready and the page appears with no network wait; logout links never appear in the speculation list.
Sources: https://developer.chrome.com/docs/web-platform/prerender-pages · https://api.webstatus.dev/v1/features?q=speculation-rules · research/02 M2.5 · research/03 X107
Verified: 2026-12-20

### nav.large-title-collapse · Large title that collapses on scroll
Tier: feel · Grade: V · P2
Surfaces: header.mobile
Platforms: ios, web
Is: A large page title at the top of a scrolling view shrinks into the standard bar title as content scrolls under it and returns at the top.
Fit: iOS apps, where the system does it: HIG, "Use a large title to help people stay oriented as they navigate and scroll", transitioning to a standard title as scrolling starts and back at the top. Mobile web shells for top-level list screens (inbox, library, settings) that already follow iOS structure.
Avoid: Dense tools where vertical space is scarce (research/03 X83). Desktop web. Detail screens, sheets and modals, which use standard titles. Rebuilding it natively on iOS instead of `prefersLargeTitles`. Android, which has its own collapsing top app bar. Long titles: HIG asks for titles under 15 characters, and a long large title wraps.
Fit-facts: sticky, edge_shade, p.platforms
Forms:
- system [none]: `prefersLargeTitles` in UIKit or the large title display mode in SwiftUI.
- scroll-linked [micro]: on the web, `animation-timeline: scroll()` fades the large title out and the bar title in over the first title-height of scroll.
- static-title [none]: the large title scrolls away with content and a sticky bar shows the small title once stuck. Used under reduced motion and where scroll-driven animation is missing.
Costs: a11y 2.3.3 (scroll-linked motion falls back to static under reduced motion), 1.3.1 (one `h1`, the bar title hidden from the accessibility tree while the large one is visible) · effort S
Support: scroll-driven-animations Baseline newly available 2026-10-27 (Chrome 2023-07-18, Safari 2025-09-15, Firefox 2026-10-27), checked 2026-12-20 on webstatus.dev; fallback: the static-title form.
Build: iOS: the system setting, nothing custom. Web: a sticky bar with the small title at opacity 0, a scroll-driven animation with `animation-range: 0 <large title height>` that raises it to 1 while the large title fades and moves up; no scroll listeners or scroll hijacking; the bar's shade from the app's surface tokens.
Verify: Scroll a list screen: the large title gives way to the bar title within the first title-height of scroll and returns at the top; with reduced motion the swap happens without motion.
Sources: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/toolbars.json · https://api.webstatus.dev/v1/features?q=scroll-driven-animations · research/03 X83
Verified: 2026-12-20
