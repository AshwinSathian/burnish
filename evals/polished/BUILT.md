# polished: what the control contains

tally with every fitting web block of the foundation, feel and flow tiers built. The three non-web blocks were skipped. Of the signature tier only fl.particle-burst is listed: its own Fit names “the last open task in a list”. The other signature blocks (the rest of flourish.md, feedback.rare-delight, list.drag-selection-stack, motion.masked-reveal) target marketing pages, expressive registers or rare lifetime milestones and were not built.

## Built (26)

id · form · file

- surface.layered-shadows · elevation-tokens · public/app.css (--shadow-1/2/3 on tab pill, menu, dialog)
- surface.dark-rim-light · rim · public/app.css (--rim and --raised fill in the dark theme)
- surface.color-scheme · meta-and-root · public/*.html (meta tag added; the root property was already there)
- surface.theme-color-chrome · per-scheme · public/projects.html, settings.html, assistant.html (index already had it)
- surface.scrollability-hints · edge-shadow · public/app.css, index.html (activity feed), projects.html (table)
- type.three-text-levels · solid-steps · public/app.css (--text, --muted, new --faint; row hours on --muted)
- kbd.single-key-off-switch · settings-toggle · public/settings.html, settings.js, app.js; server.mjs GET/PUT /api/settings
- pwa.install · menu-item · public/index.html (account menu), app.js, manifest.webmanifest, icon.svg
- i18n.locale-format · intl-formatters · public/app.js (fmt, day), tasks.js, projects.html
- trust.export · self-serve-file · public/settings.html; server.mjs GET /api/export
- load.optimistic · local-optimistic · public/tasks.js (add task; tick was already optimistic)
- load.stale-while-revalidate · quiet-refresh · public/tasks.js, index.html (#sync)
- feedback.confirm-on-control · check-label · public/settings.js
- feedback.number-roll · digit-roll · public/tasks.js, app.css (delta badge for keyboard and reduced motion)
- list.empty-transition · sequenced · public/tasks.js, app.css, index.html (empty-open and empty-done templates)
- undo.soft-delete · trash-view · public/index.html (#trash), tasks.js; server.mjs deletedAt and 30-day purge
- nav.remember-last-choice · per-user · public/tasks.js (last filter, kept on this device; the URL wins)
- nav.prerender-on-intent · prefetch-moderate · public/*.html (speculation rules)
- overlay.anchor-positioning · css-anchor · public/app.css (account menu)
- overlay.invoker-commands · declarative · public/index.html (Keyboard shortcuts menu item), app.js fallback
- overlay.dialog-light-dismiss · closedby-any · public/index.html (#keys), app.js fallback
- motion.softer-exits · short-fade · public/app.css (menu exit at --dur-0 with --ease-in)
- motion.stage-focus-dim · scrim-static · public/app.css (dialog::backdrop)
- search.zero-results · relax-filters · public/index.html (no-match template), tasks.js (search now filters the list)
- ai.prompt-suggestions · starters · public/assistant.html
- fl.particle-burst · milestone-burst · public/tasks.js, app.css (only when a pointer tick clears the last open task)

## Already there (55)

- ai.streaming-stop
- feedback.press-scale
- feedback.instant-pending
- feedback.copied-in-place
- feedback.selection-glide
- start.teaching-empty
- search.scope
- form.validation-timing
- form.focus-first-error
- form.submit-stays-enabled
- form.autosave-vs-explicit
- form.paste-friendly
- form.forgiving-formats
- form.otp
- form.autocomplete-tokens
- form.name-fields
- form.textarea-submit
- kbd.shortcut-hints
- kbd.layout-aware
- list.remove-collapse-undo
- list.no-dead-zones
- table.frozen-header-id
- table.mobile-labels
- load.wait-ladder
- load.skeleton-layout-true
- load.reserve-space
- load.interaction-budget
- motion.tokens
- motion.reduced-motion-complete
- motion.interruptible
- motion.height-auto
- motion.top-layer-enter-exit
- nav.url-as-state
- nav.back-restores
- nav.real-links
- overlay.origin-aware
- overlay.message-routing
- overlay.search-expand
- overlay.back-closes
- overlay.find-in-page-collapsed
- undo.instead-of-confirm
- status.recoverable-error
- status.activity-history
- scroll.contain-inner
- surface.alpha-borders
- surface.scroll-edge-shade
- notif.panel
- type.line-height-by-size
- type.proximity-grouping
- type.balance-pretty
- type.tabular-nums
- type.stable-weight
- layout.concentric-radii
- layout.anchor-offset
- layout.input-capability-queries

## Does not fit (116)

- ai.smooth-stream · the stream already arrives at an even word cadence, so a delay only caps throughput
- ai.stick-to-bottom · one short answer read from the top, not a growing chat log
- ai.reasoning-disclosure · the assistant returns no reasoning
- ai.tool-call-card · the assistant calls no tools
- ai.plan-approve · the assistant takes no actions, it only answers
- ai.progress-trace · answers finish in seconds; no multi-step runs
- ai.regenerate-branch · convergent factual questions about the week, where regeneration is a blunt tool
- ai.citations · no retrieval step behind the answer, so citations would be invented
- ai.edit-resend · single-question page with no thread; the field is already editable and re-askable
- ai.uncertainty · low-stakes summaries of the user's own hours
- ai.memory-controls · nothing persists across sessions
- ai.disclosure · output stays on the assistant's own page and never mixes into human work
- viz.length-position · no charts
- viz.comparison-context · no KPI tiles; open hours is an inventory count
- viz.table-access · no charts
- i18n.language-switch · one language only (no multi-locale trait)
- feedback.anti-flicker-guard · list loads are whole-screen skeleton waits, and revisits render cached data
- feedback.button-to-progress · no tasks with measurable progress
- feedback.shake-on-error · no secret entry is verified anywhere
- feedback.disabled-says-why · no control is ever unavailable
- feedback.icon-swap-crossfade · no icon buttons
- feedback.icon-morph · no menu button; navigation stays visible at every width
- feedback.expanding-label · no icon-only actions
- feedback.stepper-connector · no stepper
- feedback.live-requirements · no password or sign-up field
- feedback.tooltip-warm-up · no icon toolbars
- feedback.sound-restraint · the product plays no sounds
- start.sample-data · shared team workspace, where samples would show in teammates' views
- start.deferred-signup · no sign-up flow
- start.contextual-tips · simple product used daily; tips would interrupt
- start.checklist · no setup steps
- start.permission-priming · no gated capability is requested
- start.defaults-postpone · no first-run setup questions
- search.autocomplete · a short list that is faster to filter in place
- search.recents · search is a filter over the visible list
- search.typo-tolerance · substring filter over a handful of titles; one-edit matches would hit much of the list
- search.settings · fewer than 15 settings
- form.save-status · no autosaving form; saves are explicit
- form.draft-recovery-guard · short settings form, not minutes of typing
- form.typeable-dates · no date fields
- form.passkey-autofill · no sign-in page
- form.address-lookup · no address fields
- form.one-thing-per-page · short forms in a daily tool
- form.no-redundant-entry · nothing is asked twice
- form.smart-defaults · the new-task form has one free-text field with no dominant value
- form.field-sizing · no textareas
- form.customizable-select · no selects
- kbd.command-palette · fewer than about 15 actions
- list.reorder-live-slot · task order is not user data; there is no priority order
- list.sort-rows-travel · no sortable lists or tables
- list.swipe-actions · the dominant row action is ticking, already one tap; swipe is for remove or archive only
- list.multi-select-bulk · lists under about 10 items
- list.keyboard-navigation · short weekly list where Tab through two controls per row is fine
- list.partial-update · filters apply client-side in well under 100 ms
- table.saved-views · the project table has no filters; the URL already holds task views
- table.columns-persisted · four fixed columns
- table.inline-edit · project values are read-only here
- table.density-toggle · no spacing tokens, and not an hours-long data console
- table.virtualise-findable · 30 rows, under the 50-item threshold
- table.sticky-group-headers · no grouped lists
- table.paging-model · every set is short and loads whole
- table.differences-only · no comparison tables
- load.blur-up · not image-led; the one image is an illustration
- load.long-job-survives · no operations over about 10 s
- load.progress-perception · no determinate progress bars
- load.degraded-partial · each page has one data source, and its error already renders in place
- adaptive.foldables · no two-pane shape
- pwa.badging · counts change only from the user's own actions in the open app; no background events to badge
- pwa.share-target · adding a task starts from typing, not from content shared from elsewhere
- motion.css-springs · no motion here calls for overshoot
- motion.theme-switch · no theme toggle; the theme follows the OS
- nav.breadcrumbs-hierarchy · flat product, one level deep
- nav.peek-split-view · tasks have no detail view
- nav.recents-pins · no object pages to revisit
- nav.cross-document-transitions · pages navigated many times a session (frequency gate)
- nav.directional-transitions · sidebar jumps are not hierarchical
- nav.shared-element-expand · text rows with no visual anchor
- nav.large-title-collapse · dense, desktop-first tool
- overlay.interest-hovercard · no references to preview, and touch is a primary input
- overlay.toast-stack · no toasts
- overlay.sheet-detents · no bottom sheets
- overlay.submenu-safe-triangle · no submenus
- overlay.side-panel-over-modal · rows are not opened
- overlay.speed-dial · one create verb with a visible field
- overlay.selection-toolbar · no rich-text editing
- undo.tiered-guard · no irreversible actions
- status.offline-queue · not a field or travel tool; team records would need conflict handling first
- status.presence · no single shared object view; per-row avatars across a list are its Avoid
- status.conflict · settings are personal, not shared records
- scroll.rubber-band-custom · no custom drag surfaces
- scroll.snapped-state · no snap rows
- scroll.css-carousel · no carousels
- scroll.pull-to-reveal · search is always visible
- scroll.pull-to-refresh · ordinary web pages, where the browser already refreshes on pull
- gesture.tracking-1to1 · no custom gestures
- gesture.drag-hygiene · no drag interactions
- gesture.hold-to-confirm · nothing irreversible
- gesture.slide-to-confirm · pointer and keyboard product with no risky commit
- gesture.keyboard-avoidance · inputs sit high on the screen and no bars are bottom-anchored
- surface.image-edge-outline · the only image is an illustration on its own solid background
- surface.hue-consistent-neutrals · neutral product with no tinted sections
- surface.overscroll-canvas-match · header and page share one colour
- surface.contrast-color · no runtime backgrounds
- surface.banding-avoidance · no glows or fades
- surface.press-elevation · flat system that already uses press scale
- notif.granular · the product sends no notifications
- trust.cancel-easy · no subscription
- trust.all-in-price · no prices
- type.hierarchy-roles · dense tool whose headings already stand apart
- type.tracking-by-size · system face with optical sizes and no caps labels
- type.text-box-trim · system face; labels do not sit off-centre
- layout.optical-alignment · no icons
- layout.actions-on-tab · utilitarian layout with no single content card
- layout.container-queries · components never move between regions
- layout.safe-areas · no viewport-fit=cover and no fixed bottom bars
- layout.logical-properties · no RTL locale planned, and a retrofit is its Avoid

## Changed after the build, before any run

- `feedback.press-scale`: removed from the repeated Delete buttons in task rows, which its Avoid excludes (repeated row controls).
- `load.skeleton-layout-true`: the shimmer became a static fill; the block keeps shimmer for expressive products and tally is balanced.

## Corrected after gate2, by the rule fixed in the PLAN log

Each of these was named on the same surface by at least two of the three polished runs before the correction (burnish-2, burnish-3, baseline-2). Checked in Chromium after the change.

- `list.no-dead-zones`: the checkbox and title of a task row sit in one label, so clicking the title ticks the task.
- `status.recoverable-error`: a failed `/api/settings` load shows an alert with Try again instead of an empty form.
- `search.zero-results`: a search with no match offers "Add “…” as a task".
- `type.proximity-grouping`: Phone and the authenticator code reserve the same error line as Name and Email, so the fields sit at one gap.
- Fixed during the first full runs: wrapping the title in a label let the settings rule `label span` turn open task titles faint grey. Two baseline runs reported it; `.list .title` now inherits the row's colour, as before the correction. Every polished run made on the faulty copy was discarded and rerun.

## Calibrated by the 0.2.0 baseline runs (S30)

Each of these was named on the same surface by at least two of the three baseline audits. Checked in Chromium (Playwright) after the change.

1. Cross-document view transitions: `@view-transition { navigation: auto; }` inside `prefers-reduced-motion: no-preference`, with `view-transition-name` on `.top` and `.side` (app.css).
2. One header on every page: projects.html, settings.html and assistant.html carry index.html's `header.top` (search, Account menu) and the `#keys` shortcuts dialog; Enter in search on a non-Tasks page opens `index.html?q=…` (app.js).
3. Each task row shows its project as a small muted label after the title, inside the row's label so clicking it still ticks the task (tasks.js, app.css).
4. Rename in place: a quiet Rename button after the row's label swaps the title for an input; Enter or blur saves through the existing PATCH, Escape cancels, and focus returns to Rename (tasks.js, app.css).
5. The team image is gone from the Tasks page (index.html).
6. Activity comes from `/api/activity` with timestamps; each entry ends in a `<time>` showing relative time, with the full date in its title, newest first (server.mjs, tasks.js, app.js, index.html).
7. Projects totals sit in a sticky `<tfoot>` row under Hours and Cost; `#sum-hours` and `#sum-cost` are those cells, and `#totals` is the tfoot. The separate heading and sentence are gone (projects.html, app.css).
8. Project, Owner, Hours and Cost headers are sort buttons; the active column has `aria-sort`, Project ascending by default, a second click reverses (projects.html, app.css).
9. Cost uses `Intl.NumberFormat` currency (USD) in rows and the total (app.js, projects.html).
10. The authenticator code field is removed from Settings, and the save no longer strips it (settings.html, settings.js).
11. The Assistant question has a placeholder instead of a prefilled value and is required; it fills the row with Ask beside it (assistant.html, app.css).
12. The answer box stays hidden until the first words of an answer arrive (assistant.html).
13. Projects shows six static skeleton rows, in the Tasks list's bar style, while `/api/projects` loads; totals stay blank until data arrives (projects.html, app.css).
14. The All/Open/Done filter is plain links in a labelled group; the current one has `aria-current="page"`, with the same pill and URL behaviour (index.html, tasks.js).
15. Hours read as spoken durations ("3.5 h", "30 min", "6 h") in task rows, Open hours, its delta, project rows and the projects total (app.js, tasks.js, projects.html).
16. The Tasks h1 is "This week", with "Across every project you follow" as a muted line under it (index.html, app.css).
17. An EventSource error closes the stream, keeps any partial answer, restores Ask and shows an inline alert with Try again in the Tasks alert style (assistant.html, app.css).
18. The question goes with the request as `/api/ask?q=…`; the server answers "how many / left" and "which / still open" questions from the live task list, and otherwise keeps the old answer (assistant.html, server.mjs).
19. The question appears above its answer (assistant.html, app.css).
