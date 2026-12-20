# 04 · Seed index: the deduplicated catalogue

234 patterns merged from the four sources. One row per pattern. The builder writes each row into a full catalogue block (`RESEARCH.md` §6) from the cited entries; this file says which entries merge into which pattern, so nobody dedupes twice.

**Source keys.** `O<n>`: the owner's list, item n (`01` §B). `L r<reel>#<tip>`: loupe's reel digest; `L craft`: loupe `references/augment/craft.md`. `V C<table>#<row>`: the recordings (`01` §C). `M<section>.<n>`: `02-interaction-motion.md`. `X<n>`: `03-structural-prior-art.md` Part A.

**Tier.** `F` foundation, `E` feel, `W` flow, `S` signature (`RESEARCH.md` §4.1). Every row of `flourish.md` is `S`.

**Surface kinds.** Written `base` or `base.qualifier`. There are 32 bases (`RESEARCH.md` §5.1). A block retrieved by `button` matches every button instance; one retrieved by `button.destructive` matches only instances carrying that qualifier. `product` and `product.<qualifier>` mean the pattern has no single surface and is matched against the product instance `s0`.

**Grade** is the best grade any cited source supports (`RESEARCH.md` §4.2). Where sources disagree the row says `conflict` and the block must carry both sides.

**P.** `P1` marks the 33 patterns that ship first with an automated presence rule, a mutation and a detector decoy (`RESEARCH.md` §9). Every other pattern is `P2`: the engine retrieves it by surface and the model judges presence with a citation.

**Rel.** `1.0` (218 patterns): every P1, every pattern graded `R`, `V`, `LAW` or `C`, and every pattern that came from the owner's list, the recordings or loupe. `later` (16 patterns): single-author or trend items found only by research. They are not written in this plan.

## typography.md and layout (18)

| id | Tier | Surface kinds | Sources | Grade | P | Rel |
|---|---|---|---|---|---|---|
| `type.hierarchy-roles` | F | heading, text | V C1#1 | S | P2 | 1.0 |
| `type.line-height-by-size` | F | heading, text | V C1#2; L craft "Measure and text settings" | C | P2 | 1.0 |
| `type.tracking-by-size` | F | heading, text.caps-label | V C1#3 | S | P2 | 1.0 |
| `type.three-text-levels` | F | text | V C1#4 | S | P2 | 1.0 |
| `type.proximity-grouping` | F | text.pair | V C1#5; L craft "Refactoring UI" | C | P2 | 1.0 |
| `type.balance-pretty` | F | heading, text | L r1#6; M9.1 | V | P1 | 1.0 |
| `type.tabular-nums` | F | number.live, table | L r1#1; M3.3; V C2#3 | C | P1 | 1.0 |
| `type.text-box-trim` | F | button, text.badge | M9.2 | V | P2 | 1.0 |
| `type.glue` | F | text | M9.7 | S | P2 | later |
| `type.stable-weight` | F | nav.item, tabs | M9.8 | C | P2 | 1.0 |
| `layout.optical-alignment` | F | button.icon-label, icon | L r1#2; M9.4; L craft | C | P2 | 1.0 |
| `layout.concentric-radii` | F | card.nested | L r1#3; M9.3 | C | P2 | 1.0 |
| `layout.anchor-offset` | F | header.sticky, product.anchor | M7.6 | C | P1 | 1.0 |
| `layout.actions-on-tab` | E | product.page-header | O32 | S | P2 | 1.0 |
| `layout.container-queries` | F | product.component | X85 | V | P2 | 1.0 |
| `layout.input-capability-queries` | F | product.hover-style | X84; M6.8 | V | P1 | 1.0 |
| `layout.safe-areas` | F | product.viewport-mobile | X79 | V | P2 | 1.0 |
| `layout.logical-properties` | F | product.css | X106 | V | P2 | 1.0 |

## surface.md (14)

| id | Tier | Surface kinds | Sources | Grade | P | Rel |
|---|---|---|---|---|---|---|
| `surface.layered-shadows` | F | surface.elevated | O28; L r1#5 | C | P2 | 1.0 |
| `surface.dark-rim-light` | F | surface.elevated-dark | O29; L r1#10 | S | P2 | 1.0 |
| `surface.alpha-borders` | F | surface.bordered | L r1#4; M9.5 | S | P2 | 1.0 |
| `surface.image-edge-outline` | F | image | L craft; M9.6 | S | P2 | 1.0 |
| `surface.hue-consistent-neutrals` | F | product.palette | M10.5; O28 | S | P2 | 1.0 |
| `surface.color-scheme` | F | product.theme | M10.3; X74 | V | P1 | 1.0 |
| `surface.theme-color-chrome` | F | product.meta | M10.4; M5.11 | S | P1 | 1.0 |
| `surface.overscroll-canvas-match` | F | product.page | O25 | S | P2 | 1.0 |
| `surface.contrast-color` | F | product.dynamic-background | M10.2 | V | P2 | 1.0 |
| `surface.banding-avoidance` | F | surface.glow, surface.gradient | M10.6 | C | P2 | 1.0 |
| `surface.squircle` | F | button, card | M10.1 | T | P2 | later |
| `surface.press-elevation` | E | button.filled, card.interactive | O30 | S | P2 | 1.0 |
| `surface.scroll-edge-shade` | E | header.sticky | O31; M7.1 | V | P1 | 1.0 |
| `surface.scrollability-hints` | E | scroller | L r1#9; M7.2 | V | P2 | 1.0 |

## motion-system.md (12)

| id | Tier | Surface kinds | Sources | Grade | P | Rel |
|---|---|---|---|---|---|---|
| `motion.tokens` | F | product.motion-census | O33; L r1#8; M "Conflicting numeric advice" | C, conflict | P1 | 1.0 |
| `motion.reduced-motion-complete` | F | product.motion-any | O33; M "Animation in general" | V | P1 | 1.0 |
| `motion.interruptible` | E | disclosure.panel | V C2#12; M6.2 | C | P2 | 1.0 |
| `motion.softer-exits` | E | disclosure.panel, message.toast | M1.8 | C | P2 | 1.0 |
| `motion.css-springs` | E | product.motion-spring | M1.14 | C | P2 | 1.0 |
| `motion.spring-families` | E | product.native-android | M1.13 | V, unverified values | P2 | 1.0 |
| `motion.height-auto` | E | disclosure | O22; M "interpolate-size" | V, limited support | P1 | 1.0 |
| `motion.top-layer-enter-exit` | E | dialog, popover | M5.1 | V | P2 | 1.0 |
| `motion.theme-switch` | E | button.theme-toggle | M1.11; L r2#1; V C3#1 | conflict (instant vs reveal) | P2 | 1.0 |
| `motion.stage-focus-dim` | E | dialog | L r4#16 | C | P2 | 1.0 |
| `motion.masked-reveal` | S | product.arrival | L r4#15 | S | P2 | 1.0 |
| `motion.chunked-stagger` | S | heading.hero | M1.9 | S | P2 | later |

## feedback.md (21)

| id | Tier | Surface kinds | Sources | Grade | P | Rel |
|---|---|---|---|---|---|---|
| `feedback.press-scale` | E | button | O23; L r1#10; V C2#1 | C, range 0.96 to 0.98 | P1 | 1.0 |
| `feedback.instant-pending` | E | async.mutation | V C4#4; M8.5 | C | P1 | 1.0 |
| `feedback.anti-flicker-guard` | E | async.load | M1.4 | C | P2 | 1.0 |
| `feedback.confirm-on-control` | E | button.submit | O13; L r2#8; L r4#11 | S | P2 | 1.0 |
| `feedback.copied-in-place` | E | button.copy | O14 | S | P1 | 1.0 |
| `feedback.button-to-progress` | E | button.long-task | O5; L r3#6 | S | P2 | 1.0 |
| `feedback.shake-on-error` | E | input.refused | O15 | S | P2 | 1.0 |
| `feedback.disabled-says-why` | E | button.disabled | O16; X47; M "Disabled-says-why" | conflict | P2 | 1.0 |
| `feedback.selection-glide` | E | nav.list, tabs, tabs.segmented | O2; L r3#4; V C2#2 | S | P1 | 1.0 |
| `feedback.icon-swap-crossfade` | E | icon.swap | L r4#13; M1.2 | C | P2 | 1.0 |
| `feedback.icon-morph` | E | button.menu | V C2#7 | S | P2 | 1.0 |
| `feedback.text-morph` | E | text.changing-label | M1.3 | S | P2 | later |
| `feedback.number-roll` | E | number.live | O21; L r2#2; V C2#3 | S | P2 | 1.0 |
| `feedback.expanding-label` | E | button.icon-only | V C2#8 | S | P2 | 1.0 |
| `feedback.stepper-connector` | E | stepper | V C3#2 | S | P2 | 1.0 |
| `feedback.live-requirements` | E | input.password | V C3#4; L r6#14 | C | P2 | 1.0 |
| `feedback.travelling-status` | E | async.job | M1.10 | S | P2 | later |
| `feedback.tooltip-warm-up` | E | tooltip.group | M1.1 | C | P2 | 1.0 |
| `feedback.haptics-semantic` | E | product.mobile, product.native | X81; M12.2; O12; M12.1 | V | P2 | 1.0 |
| `feedback.sound-restraint` | E | product.sound | M12.3 | V | P2 | 1.0 |
| `feedback.rare-delight` | S | product.milestone | M1.12; V C3#9 | C | P2 | 1.0 |

## overlays.md (17)

| id | Tier | Surface kinds | Sources | Grade | P | Rel |
|---|---|---|---|---|---|---|
| `overlay.origin-aware` | E | menu, popover, tooltip | O3; L r1#7; L r3#7 | C | P1 | 1.0 |
| `overlay.anchor-positioning` | F | menu, popover, tooltip | M5.4 | V, support conflict | P2 | 1.0 |
| `overlay.invoker-commands` | F | dialog, popover | M5.2 | V | P2 | 1.0 |
| `overlay.dialog-light-dismiss` | E | dialog | M5.3 | V | P2 | 1.0 |
| `overlay.interest-hovercard` | E | link.preview | M5.5 | V, Chromium only | P2 | 1.0 |
| `overlay.toast-stack` | E | message.toast | L r2#6; M5.6; M "Toasts" | S, counter-evidence | P2 | 1.0 |
| `overlay.message-routing` | W | message.banner, message.inline, message.toast | X5; M "Toasts" | V | P1 | 1.0 |
| `overlay.sheet-detents` | E | sheet, sheet.drawer | X76; M5.7; O27 | S values, V rules | P2 | 1.0 |
| `overlay.dynamic-tray` | W | dialog.stacked | M5.8 | S | P2 | later |
| `overlay.submenu-safe-triangle` | E | menu.nested | M5.9 | C | P2 | 1.0 |
| `overlay.menu-on-mousedown` | E | menu | M5.10 | S | P2 | later |
| `overlay.side-panel-over-modal` | W | table.row-detail | X54 | V | P2 | 1.0 |
| `overlay.speed-dial` | E | button.add | O17 | S | P2 | 1.0 |
| `overlay.selection-toolbar` | W | text.editable | V C3#8 | S | P2 | 1.0 |
| `overlay.search-expand` | E | search | O4; L r3#8 | S | P2 | 1.0 |
| `overlay.back-closes` | W | dialog, sheet | X61 | R | P2 | 1.0 |
| `overlay.find-in-page-collapsed` | F | disclosure, tabs | M2.7 | V | P2 | 1.0 |

## navigation.md (14)

| id | Tier | Surface kinds | Sources | Grade | P | Rel |
|---|---|---|---|---|---|---|
| `nav.url-as-state` | W | list.filtered, list.paged, tabs | X59; M2.6 | V | P1 | 1.0 |
| `nav.back-restores` | W | product.route | X60 | V | P2 | 1.0 |
| `nav.real-links` | W | nav.item | X62 | V | P1 | 1.0 |
| `nav.breadcrumbs-hierarchy` | W | nav.breadcrumbs | X63 | V | P2 | 1.0 |
| `nav.peek-split-view` | W | list.detail | X64 | C | P2 | 1.0 |
| `nav.recents-pins` | W | product | X65 | C | P2 | 1.0 |
| `nav.remember-last-choice` | W | product.sort, product.view-mode | X66; X48 | R | P2 | 1.0 |
| `nav.cross-document-transitions` | E | product.route-mpa | M2.1 | V | P2 | 1.0 |
| `nav.directional-transitions` | E | product.route-drill, stepper.wizard | V C2#9; M2.2 | V | P2 | 1.0 |
| `nav.shared-element-expand` | E | button.to-page, card.to-detail | O18; L r4#12; V C2#4; V C5#2; M2.3; M2.8; M2.9 | V, known defects | P2 | 1.0 |
| `nav.predictive-back` | E | product.native-android | M2.4 | V | P2 | 1.0 |
| `nav.prerender-on-intent` | F | product.route-mpa | M2.5; X107 | V | P2 | 1.0 |
| `nav.large-title-collapse` | E | header.mobile | X83 | V | P2 | 1.0 |
| `nav.thumb-zone-actions` | W | product.viewport-mobile | X75; M "Bottom sheets" | conflict | P2 | later |

## lists-tables.md (20)

| id | Tier | Surface kinds | Sources | Grade | P | Rel |
|---|---|---|---|---|---|---|
| `list.remove-collapse-undo` | E | list.removable | L r2#10; V C2#13 | S | P1 | 1.0 |
| `list.reorder-live-slot` | E | list.reorderable | L r2#4; V C2#11; V C5#7; X19 | V | P2 | 1.0 |
| `list.sort-rows-travel` | E | table.sortable | V C2#10; M3.1 | V | P2 | 1.0 |
| `list.no-dead-zones` | F | list, menu | M3.2 | C | P2 | 1.0 |
| `list.swipe-actions` | E | list.touch | L r2#7; V C3#6; M6.5; X77 | V | P2 | 1.0 |
| `list.multi-select-bulk` | W | list.selectable | X18; X52 | V | P2 | 1.0 |
| `list.keyboard-navigation` | W | list | X17; M11.2 | C | P2 | 1.0 |
| `list.empty-transition` | E | list.emptyable | V C3#11 | S | P2 | 1.0 |
| `list.partial-update` | E | list.filtered | V C4#6 | S | P2 | 1.0 |
| `list.drag-selection-stack` | S | list.selectable | V C3#10 | S | P2 | 1.0 |
| `table.saved-views` | W | table | X49 | C | P2 | 1.0 |
| `table.frozen-header-id` | W | table | X50 | V | P1 | 1.0 |
| `table.columns-persisted` | W | table | X51 | V | P2 | 1.0 |
| `table.inline-edit` | W | table | X53 | V | P2 | 1.0 |
| `table.density-toggle` | W | table | X55 | V | P2 | 1.0 |
| `table.virtualise-findable` | W | table.long | X56; M3.4 | V | P2 | 1.0 |
| `table.sticky-group-headers` | W | table.grouped | X57 | C | P2 | 1.0 |
| `table.paging-model` | W | list.feed, table | X58; M "Infinite scroll" | V | P2 | 1.0 |
| `table.differences-only` | W | table.comparison | L r6#13 | S | P2 | 1.0 |
| `table.mobile-labels` | W | table | L r6#20 | C | P2 | 1.0 |

## forms.md (20)

| id | Tier | Surface kinds | Sources | Grade | P | Rel |
|---|---|---|---|---|---|---|
| `form.validation-timing` | W | form | X33; M4.1 | R | P1 | 1.0 |
| `form.focus-first-error` | W | form | X34 | V | P2 | 1.0 |
| `form.submit-stays-enabled` | W | form.submit | X47; M4.2 | V | P1 | 1.0 |
| `form.autosave-vs-explicit` | W | form.settings | X35 | V | P2 | 1.0 |
| `form.save-status` | W | form.autosave | X9 | V | P2 | 1.0 |
| `form.draft-recovery-guard` | W | form.long | X36; M4.8 | V | P2 | 1.0 |
| `form.paste-friendly` | W | input | X37 | V | P2 | 1.0 |
| `form.forgiving-formats` | W | input.formatted | X38; M4.7 | V | P2 | 1.0 |
| `form.typeable-dates` | W | input.date | X39 | V | P2 | 1.0 |
| `form.otp` | W | input.code | X40; M4.4 | V | P1 | 1.0 |
| `form.passkey-autofill` | W | form.sign-in | X41 | V | P2 | 1.0 |
| `form.autocomplete-tokens` | W | input | X42; M4.6 | V | P1 | 1.0 |
| `form.address-lookup` | W | input.address | X43 | R | P2 | 1.0 |
| `form.name-fields` | W | input.name | X44 | V | P2 | 1.0 |
| `form.one-thing-per-page` | W | form.long | X45 | V | P2 | 1.0 |
| `form.no-redundant-entry` | W | form.multi-step | X46 | V | P2 | 1.0 |
| `form.smart-defaults` | W | form | X48; X26 | R | P2 | 1.0 |
| `form.field-sizing` | F | input.textarea | M4.3 | V | P2 | 1.0 |
| `form.customizable-select` | F | input.select | M4.5 | V, limited support | P2 | 1.0 |
| `form.textarea-submit` | W | input.textarea | M4.8 | C | P2 | 1.0 |

## scroll-gesture.md (15)

| id | Tier | Surface kinds | Sources | Grade | P | Rel |
|---|---|---|---|---|---|---|
| `scroll.contain-inner` | F | scroller.inner | O26; M "Rubber-band and overscroll" | V, support unresolved | P1 | 1.0 |
| `scroll.rubber-band-custom` | E | gesture.surface | O24; L r4#14; V C3#5 | S | P2 | 1.0 |
| `scroll.desktop-bounce-off` | F | product.page-app | M7.5 | S | P2 | later |
| `scroll.snapped-state` | E | scroller.carousel | M7.3 | V, Chromium only | P2 | 1.0 |
| `scroll.css-carousel` | E | scroller.carousel | M7.4; M "Carousels" | V, limited support | P2 | 1.0 |
| `scroll.pull-to-reveal` | E | search.secondary | M6.6 | V, limited support | P2 | 1.0 |
| `scroll.pull-to-refresh` | W | list.feed | X78 | V | P2 | 1.0 |
| `gesture.tracking-1to1` | E | gesture.surface | M6.2 | C | P2 | 1.0 |
| `gesture.commit-by-stakes` | E | gesture.surface | M6.1 | S | P2 | later |
| `gesture.momentum-release` | E | gesture.surface | M6.3 | S | P2 | later |
| `gesture.drag-hygiene` | F | gesture.surface | M6.4 | C | P2 | 1.0 |
| `gesture.reveal-under-finger` | E | input.slider, text.selection | M6.7 | S | P2 | later |
| `gesture.hold-to-confirm` | E | button.destructive | O6; L r3#2; V C3#7; M "Hold/slide to confirm" | S, counter-evidence | P2 | 1.0 |
| `gesture.slide-to-confirm` | E | button.destructive | O7 | S, counter-evidence | P2 | 1.0 |
| `gesture.keyboard-avoidance` | F | input.mobile | X80; M5.7 | V | P2 | 1.0 |

## loading.md (10)

| id | Tier | Surface kinds | Sources | Grade | P | Rel |
|---|---|---|---|---|---|---|
| `load.wait-ladder` | W | async.load | X7; M8.1 | R lineage | P2 | 1.0 |
| `load.skeleton-layout-true` | E | async.load | X109; M8.4; V C4#1; V C3#3; O8; M "Skeleton shimmer" | conflict | P1 | 1.0 |
| `load.reserve-space` | F | image, image.embed | V C4#2; L r6#11 | V | P1 | 1.0 |
| `load.blur-up` | E | image | V C4#3 | S | P2 | 1.0 |
| `load.optimistic` | W | async.mutation | X3; M1.5; V C4#5; L r4#20 | C | P1 | 1.0 |
| `load.stale-while-revalidate` | W | async.load | X110 | V | P2 | 1.0 |
| `load.interaction-budget` | F | product.interaction | X108; M8.3 | R lineage | P2 | 1.0 |
| `load.long-job-survives` | W | async.job | X13 | R lineage | P2 | 1.0 |
| `load.progress-perception` | E | progress | M8.2 | R, primary unopened | P2 | 1.0 |
| `load.degraded-partial` | W | product.page-panels | X12 | V | P2 | 1.0 |

## reversibility-status.md (8)

| id | Tier | Surface kinds | Sources | Grade | P | Rel |
|---|---|---|---|---|---|---|
| `undo.instead-of-confirm` | W | button.destructive | X1; M1.6; L r6#12 | R-adjacent | P1 | 1.0 |
| `undo.tiered-guard` | W | button.destructive | X2 | V | P2 | 1.0 |
| `undo.soft-delete` | W | button.destructive | X4 | C | P2 | 1.0 |
| `status.recoverable-error` | W | message.error | X6 | V | P1 | 1.0 |
| `status.offline-queue` | W | product | X8 | V | P2 | 1.0 |
| `status.presence` | W | product.multi-user | X10 | C | P2 | 1.0 |
| `status.conflict` | W | form.shared | X11 | C | P2 | 1.0 |
| `status.activity-history` | W | product.records | X69 | C | P2 | 1.0 |

## keyboard.md (5)

| id | Tier | Surface kinds | Sources | Grade | P | Rel |
|---|---|---|---|---|---|---|
| `kbd.command-palette` | W | product | X14 | C | P2 | 1.0 |
| `kbd.shortcut-hints` | W | product.shortcut | X15; M11.1 | V | P1 | 1.0 |
| `kbd.single-key-off-switch` | W | product.shortcut | X16 | V | P2 | 1.0 |
| `kbd.layout-aware` | W | product.shortcut | M11.3 | C | P2 | 1.0 |
| `kbd.go-to-chords` | W | product | M11.5 | T | P2 | later |

## first-run-search.md (13)

| id | Tier | Surface kinds | Sources | Grade | P | Rel |
|---|---|---|---|---|---|---|
| `start.teaching-empty` | W | list.emptyable | X20 | V | P1 | 1.0 |
| `start.sample-data` | W | product | X21 | C | P2 | 1.0 |
| `start.deferred-signup` | W | product.sign-up | X22 | V | P2 | 1.0 |
| `start.contextual-tips` | W | product | X23 | V | P2 | 1.0 |
| `start.checklist` | W | product.setup | X24 | C | P2 | 1.0 |
| `start.permission-priming` | W | product.permission | X25 | V | P2 | 1.0 |
| `start.defaults-postpone` | W | product.setup | X26 | V | P2 | 1.0 |
| `search.autocomplete` | W | search | X27 | V | P2 | 1.0 |
| `search.recents` | W | search | X28 | V | P2 | 1.0 |
| `search.scope` | W | search | X29 | V | P2 | 1.0 |
| `search.zero-results` | W | search | X30 | V | P2 | 1.0 |
| `search.typo-tolerance` | W | search | X31 | C | P2 | 1.0 |
| `search.settings` | W | product.settings | X32 | C | P2 | 1.0 |

## trust-settings.md (5)

| id | Tier | Surface kinds | Sources | Grade | P | Rel |
|---|---|---|---|---|---|---|
| `notif.granular` | W | product.settings-notifications | X67 | V | P2 | 1.0 |
| `notif.panel` | W | product.notifications | X68 | V | P2 | 1.0 |
| `trust.export` | W | product.records | X70 | LAW | P2 | 1.0 |
| `trust.cancel-easy` | W | product.subscription | X71 | LAW, primary unopened | P2 | 1.0 |
| `trust.all-in-price` | W | product.checkout | X72 | LAW, primary unopened | P2 | 1.0 |

## mobile-adaptive.md (4)

| id | Tier | Surface kinds | Sources | Grade | P | Rel |
|---|---|---|---|---|---|---|
| `adaptive.foldables` | F | product.viewport | X86 | V | P2 | 1.0 |
| `pwa.install` | W | product.pwa | X87 | V | P2 | 1.0 |
| `pwa.badging` | W | product.pwa | X88 | V | P2 | 1.0 |
| `pwa.share-target` | W | product.pwa | X89 | V | P2 | 1.0 |

## ai.md (17)

| id | Tier | Surface kinds | Sources | Grade | P | Rel |
|---|---|---|---|---|---|---|
| `ai.streaming-stop` | W | ai.stream | X90; M13.6 | C | P1 | 1.0 |
| `ai.smooth-stream` | E | ai.stream | M13.1 | V | P2 | 1.0 |
| `ai.stick-to-bottom` | E | ai.stream | M13.2 | C | P2 | 1.0 |
| `ai.reasoning-disclosure` | E | ai.stream | M13.3 | V | P2 | 1.0 |
| `ai.tool-call-card` | W | ai.tools | M13.4 | V | P2 | 1.0 |
| `ai.plan-approve` | W | ai.agent | X96; M13.5 | C | P2 | 1.0 |
| `ai.progress-trace` | W | ai.agent | X97 | V | P2 | 1.0 |
| `ai.regenerate-branch` | W | ai.chat | X91; M13.10 | C | P2 | 1.0 |
| `ai.citations` | W | ai.answers | X92; M13.8 | C | P2 | 1.0 |
| `ai.prompt-suggestions` | W | ai.prompt | X93; M13.9 | V | P2 | 1.0 |
| `ai.edit-resend` | W | ai.chat | X94 | C | P2 | 1.0 |
| `ai.uncertainty` | W | ai.answers | X95 | V | P2 | 1.0 |
| `ai.memory-controls` | W | ai.memory | X98 | V | P2 | 1.0 |
| `ai.disclosure` | W | ai.output | X99 | V | P2 | 1.0 |
| `ai.generative-ui` | W | ai.chat | X100 | T | P2 | later |
| `ai.announce-once` | F | ai.stream | M13.7 | S | P2 | later |
| `ai.markdown-safe` | E | ai.stream | M13.11 | S | P2 | later |

## data-i18n.md (5)

| id | Tier | Surface kinds | Sources | Grade | P | Rel |
|---|---|---|---|---|---|---|
| `viz.length-position` | W | chart | X101 | R | P2 | 1.0 |
| `viz.comparison-context` | W | number.kpi | X102 | V | P2 | 1.0 |
| `viz.table-access` | W | chart | X103 | V | P2 | 1.0 |
| `i18n.locale-format` | F | number, product.date | X104 | V | P2 | 1.0 |
| `i18n.language-switch` | W | product.multi-locale | X105 | V | P2 | 1.0 |

## flourish.md (16)

Every row is tier `S`, pointer-only or decorative, with no usability evidence found for or against (`02`, last counter-evidence entry). Each block's `Avoid` field carries the failure named in the Note.

| id | Surface kinds | Sources | Grade | Note | Rel |
|---|---|---|---|---|---|
| `fl.toggle-squash` | input.switch | O1; L r3#1 | S | native switches already do it; fails the frequency gate where a screen has many switches | 1.0 |
| `fl.bouncy-switch` | input.switch | O19 | S | overshoot; the owner's own note prefers squash | 1.0 |
| `fl.magnetic-button` | button.cta | O9; L r3#3; V C2#5 | S | pointer only; moves the target; conflicts with Apple pointer guidance | 1.0 |
| `fl.velocity-tilt` | input.slider | O10; L r3#9 | S | continuous sliders only | 1.0 |
| `fl.liquid-fill` | button.like | O11; L r3#10 | S | text over a part-filled shape loses contrast | 1.0 |
| `fl.like-pop` | button.like | O12 | S | vibration is Android only | 1.0 |
| `fl.particle-burst` | input.checkbox | V C3#9 | S | rare milestones only (`feedback.rare-delight`) | 1.0 |
| `fl.mouse-spotlight` | card | V C2#6 | S | pointer only | 1.0 |
| `fl.border-glow` | card | V C5#8 | S | pointer only | 1.0 |
| `fl.card-tilt` | card | V C5#1 | S | pointer only; WCAG 2.3.3 | 1.0 |
| `fl.card-parallax` | card | V C5#3 | S | pointer only; WCAG 2.3.3 | 1.0 |
| `fl.card-flip` | card | V C5#4 | S | hides content behind an action with no affordance | 1.0 |
| `fl.card-swipe-stack` | card.stack | V C5#5 | S | needs a button alternative (WCAG 2.5.7) | 1.0 |
| `fl.accordion-strips` | card.row | V C5#6 | S | hover-only reveal fails on touch | 1.0 |
| `fl.avatar-fan` | image.avatar-stack | L r2#5 | S | hover-only; fails touch and keyboard | 1.0 |
| `fl.carousel-depth` | scroller.carousel | L r2#9 | S | blur lowers legibility | 1.0 |

## Carried as rules, not patterns

- `surface.glass` is not a pattern to adopt. It lives in the engine's trend list (`RESEARCH.md` §4.6) from O20, M10.7 and M "Liquid Glass and glassmorphism".
- Text decode (L r2#3) is a tell in loupe and stays out.
- UX laws (L r4#18 to #20: Fitts, Hick, Doherty) are reasons cited inside `Fit` fields, not patterns. Doherty's 400 ms is a heuristic (M "Doherty threshold").

## Left to loupe (floor, never proposed as an upgrade)

Visible focus (L r6#18), contrast in every state (L r6#19), touch target floor (X82), deceptive choice architecture (X73), descriptive button text (L r6#16), optional fields marked (L r6#15), format hints (L r6#17), and the fifteen vibe-coded tells (L reel 5). When burnish sees one of these broken it lists it under "Fix first" and names loupe.
