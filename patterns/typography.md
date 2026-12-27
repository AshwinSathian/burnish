# Typography and layout

Contents: type.hierarchy-roles, type.line-height-by-size, type.tracking-by-size, type.three-text-levels, type.proximity-grouping, type.balance-pretty, type.tabular-nums, type.text-box-trim, type.stable-weight, layout.optical-alignment, layout.concentric-radii, layout.anchor-offset, layout.actions-on-tab, layout.container-queries, layout.input-capability-queries, layout.safe-areas, layout.logical-properties, layout.primary-in-reach, layout.single-boundary, type.measure

### type.hierarchy-roles · Hierarchy by role
Tier: foundation · Grade: C · P2
Surfaces: heading, text
Platforms: web, ios, android, desktop
Is: Each text role on a screen (eyebrow, headline, body, action label) takes one size-and-weight pair from a small set, so type sets the reading order.
Fit: Heroes, onboarding and empty screens where three or four roles stack at nearly the same size or weight and the eye has no first stop. The recording's hero moved the headline from 28/600 to 48/700 and dropped the eyebrow from 16/600 to 12/500 so only the headline competes. NN/g: "use no more than 3 sizes" and limit big elements "to a maximum of 2".
Avoid: Dense tools (tables, editors, admin) where a two-step jump in size costs rows: there the roles split by weight and text level at one or two sizes, and Butterick's rule applies (the smallest increment that shows a difference). Native Apple and Android targets, where the platform text styles already encode the roles and scale with Dynamic Type or font scale; a custom scale that drops that scaling fails WCAG 1.4.4. Products that already have type tokens: the fix is the misuse of a token, not a new scale. Changing size, weight, colour and case on the same element at once (Lupton, via loupe craft: one variable at a time).
Fit-facts: p.register, p.purpose, p.platforms
Forms:
- role-scale [none]: map each role to an existing token (display, headline, body, label, caption); one element per screen holds the top size.
- weight-led [none]: dense products keep two or three sizes and separate roles by weight (400 against 600) and by the text levels of type.three-text-levels.
- native-styles [none]: iOS and Android use the platform text styles (Apple Large Title to Caption 2, Material type roles) so system text size settings apply.
Costs: a11y 1.4.4 (sizes in rem; a clamp() with no rem term ignores the user's text size), 1.3.1 (a heading that looks like one is a heading element) · effort S with tokens, M without
Build: Inventory computed font-size and font-weight per role on the main screens, then collapse to the sizes the roles need: 3 (NN/g) to 4 when an eyebrow exists (recording). Headline-to-body ratio for a hero 2:1 to 3:1 (recording 48/16); dense tools 1.2:1 to 1.5:1 (no ratio is required: Butterick against Utopia, recorded as a conflict in loupe craft). Headline weight 600 to 700, body 400, button label 500 so it does not outrank the headline (all recording). Use the app's own tokens where they exist.
Verify: Blur a screenshot of each main screen: the headline reads first, then body, then the action, and no screen uses more than four font sizes.
Sources: https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ · research/01 V C1#1 · loupe craft "Typeface choice and the type system"
Verified: 2026-12-20

### type.line-height-by-size · Leading that tightens as size grows
Tier: foundation · Grade: C · P2
Surfaces: heading, text
Platforms: web, ios, android, desktop
Is: Unitless line-height falls as font size rises: open on reading text, tighter on UI text, tightest on display headings.
Fit: Products whose headings inherit body leading (1.5 to 1.6), so a two-line 40 px headline splits into two separate lines, or whose paragraphs sit at 1.2 to 1.3 and crowd. Butterick: "between 120% and 145% of the point size" for most text; the recording moved headings from 1.60 to 1.10 and paragraphs from 1.25 to 1.60.
Avoid: Tight heading leading (under about 1.2) in locales with tall stacked marks (Vietnamese, Thai, Devanagari) or with mixed scripts: the marks collide between lines, so check each shipped locale. Fixed-height text containers or px line clamps: WCAG 1.4.12 requires text to survive a user line-height of 1.5 with nothing clipped. Native Apple text styles, which already pair size and leading (Body 17/22, Caption 2 11/13); override only custom faces.
Fit-facts: p.traits, p.purpose, p.platforms
Forms:
- stepped [none]: three tokens by role: display 1.1 (recording) to 1.2 (Butterick's floor), UI text about 1.3 (Apple Body 17/22), reading text 1.45 (Butterick's ceiling) to 1.6 (recording).
- formula [none]: one rule for fluid type, `line-height: calc(1em + 0.5rem)`, gives 1.5 at 16 px and about 1.17 at 48 px (our derivation, not from a source).
- dense [none]: tables and lists 1.25 to 1.35 to fit rows; three or more lines never go tighter (Apple: avoid tight leading for three or more lines).
Costs: a11y 1.4.12 (no clipping with user line-height 1.5, letter 0.12, word 0.16, paragraph 2), 1.4.8 (AAA, 1.5 in paragraphs) · effort S
Build: Unitless values (Butterick: "preferably without units") on each type token so nested sizes recompute. Replace `height` on text containers with `min-height`. Use the app's own tokens where they exist.
Verify: With the WCAG 1.4.12 text-spacing overrides applied, no text clips or overlaps, and every two-line heading reads as one block.
Sources: https://practicaltypography.com/line-spacing.html · https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/typography.json · research/01 V C1#2 · loupe craft "Measure and text settings"
Verified: 2026-12-20

### type.tracking-by-size · Tracking that follows size
Tier: foundation · Grade: V · P2
Surfaces: heading, text.caps-label
Platforms: web, ios, android, desktop
Is: Letter-spacing goes slightly negative on large lowercase headings, stays at zero on body text and opens up on all-caps labels.
Fit: Display headings of about 32 px and up set in a face drawn for text sizes, which looks loose when large, and uppercase eyebrows or table labels set with no extra spacing, which look cramped. Butterick: caps and small caps take "5–12% extra letterspacing" and large lowercase "often" has spacing removed. Apple's SF tracking table shows size-dependent tracking as a system rule: +41/1000 em at 6 pt, 0 at 12 pt, −26/1000 em at 17 pt.
Avoid: Faces with optical sizes or a display cut (an `opsz` axis with `font-optical-sizing: auto`, SF Pro Display, any "Display" family): the face already tightens, and SF's own table turns positive again from 24 pt where the Display cut takes over, so a blanket negative value double-counts. Negative tracking on body or small text (under about 16 px). Any tracking on connected scripts such as Arabic or Persian, where letter-spacing breaks the joins. Values in px, which do not scale with the text.
Fit-facts: p.platforms, p.traits, p.register
Forms:
- display-tighten [none]: headings of about 32 px and up: −0.01em (light touch) to −0.03em (recording), tuned per face.
- caps-open [none]: `text-transform: uppercase` labels +0.05em to +0.12em (Butterick's 5–12%; recording +0.08em).
- system-auto [none]: Apple system fonts and SwiftUI text styles: leave tracking to the system, which adjusts it at every size (Apple HIG).
Costs: a11y 1.4.12 (user letter-spacing 0.12em must not clip) · effort S · retune when the face changes
Build: Set tracking in em on the type tokens (`--tracking-display`, `--tracking-caps`), reset to 0 under `:lang(ar)`, `:lang(fa)` and other connected scripts, and keep `font-kerning: normal`. Use the app's own tokens where they exist.
Verify: Computed letter-spacing is negative only on text of about 24 px or more, positive only on uppercase labels, zero on body text and zero on Arabic text.
Sources: https://practicaltypography.com/letterspacing.html · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/typography.json · https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html · research/01 V C1#3
Verified: 2026-12-20

### type.three-text-levels · Three text levels
Tier: foundation · Grade: V · P2
Surfaces: text
Platforms: web, ios, android, desktop
Is: Text colour has three named levels (primary, secondary, tertiary) that de-emphasise metadata and hints without changing size or weight.
Fit: Lists, cards and settings rows where timestamps, counts and helper text share the primary label's colour and compete with it (recording reel A #4). Apple ships the same idea as system colours (label, secondary label, tertiary label, with quaternary for "watermark text"); NN/g: "Use no more than 3 contrast variations".
Avoid: Any level under 4.5:1 for normal-size text: WCAG 1.4.3 exempts only disabled controls, decoration and incidental text, and explicitly not placeholder text. Alpha-based greys over images, gradients or user colours, where the contrast changes with what is behind. Using a level as the only sign of state (selected, error, unread): that is colour alone (1.4.1). Tertiary text styled so close to disabled controls that people read live metadata as unavailable. Copying Apple's tertiary and quaternary colours onto required web text: Apple reserves them for lesser text such as watermarks.
Fit-facts: dark_theme, color_scheme, p.register
Forms:
- solid-steps [none]: three solid tokens per theme, each measured against every surface token it sits on.
- alpha-steps [none]: the text colour at decreasing opacity, only on flat solid surfaces, each step measured.
- native-semantic [none]: `UIColor.secondaryLabel` and `.tertiaryLabel`, Android `textColorSecondary`; they adapt to dark mode and Increase Contrast.
Costs: a11y 1.4.3 (4.5:1 for every level used on meaningful text; 3:1 at 24 px, or 18.5 px bold), 1.4.1 · effort S
Build: Semantic tokens `--text-1`, `--text-2`, `--text-3` declared with `light-dark()`; step lightness in OKLCH at a fixed hue so the levels stay one family. The lightest level is the one that fails first on raised or tinted surfaces and in dark mode, so measure it there. Use the app's own tokens where they exist.
Verify: Every text token passes 4.5:1 against every background token it is used on, in both themes, and no screen uses a fourth grey.
Sources: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/color.json · https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ · https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html · research/01 V C1#4
Verified: 2026-12-20

### type.proximity-grouping · Group by space
Tier: foundation · Grade: C · P2
Surfaces: text.pair
Platforms: web, ios, android, desktop
Is: Space alone ties a title to its description and separates groups: tight inside a pair, wider between pairs, widest after a section heading.
Fit: Settings pages, feature lists and forms where one gap is used everywhere (the recording's "before" used 24 px throughout), so each title floats midway between the text above and below, or where borders and boxes do the grouping that space could. NN/g: proximity can "overpower competing visual cues such as similarity of color or shape", and text belongs "closer to the heading than the text from the preceding section".
Avoid: Tables and inboxes, where rows are scanned across columns and dividers or zebra rows carry the row edge. Cards that are themselves click targets: the box marks the hit area (common region), so keep it. Layouts that reflow on mobile, where pairs can split across a wrap (NN/g's Transport for London example); check narrow widths. Form labels: the label-to-field gap stays the smallest gap on the form.
Fit-facts: count_in_container, p.purpose
Forms:
- ratio-spacing [none]: inside a pair 8 to 12 px, between pairs about three times that, after a section heading larger again (recording: 12, 40, 48 px).
- leading-multiples [none]: gaps as multiples of the body line-height, for example 0.5lh inside a pair and 1.5lh to 2lh between groups (Every Layout, via loupe craft).
Costs: a11y 1.3.1 (the grouping also exists in markup: `section` with a heading, `dl`, `fieldset`) · effort S
Build: Spacing comes from the parent (`gap` or a stack rule such as `.stack > * + *`), not from margins on each child, so a pair cannot drift. Remove borders only where space now does the job. Use the app's spacing tokens where they exist.
Verify: In each group the gap between a title and its description is less than half the gap to the next group, measured in the DOM.
Sources: https://www.nngroup.com/articles/gestalt-proximity/ · research/01 V C1#5 · loupe craft "Refactoring UI: borders, space, hierarchy"
Verified: 2026-12-20

### type.balance-pretty · Balanced headings, pretty paragraphs
Tier: foundation · Grade: V · P1
Surfaces: heading, text
Platforms: web
Is: Headings and captions use `text-wrap: balance` so their lines are even, and paragraphs use `text-wrap: pretty` so they do not end on a lone word.
Fit: Multi-line headings on cards, heroes and dialogs, and paragraph copy on reading or marketing surfaces, where a one-word last line shows. MDN: balance suits "headings, captions, and blockquotes"; pretty suits body copy. Safari's pretty works on every line of the paragraph (rag, hyphenation, short last lines); Chromium's adjusts the last four.
Avoid: Balance on body text (WebKit: "Don't use it on long passages of text"). Balance on left-aligned headings beside other content, where the balanced block ends narrower than its container and looks misaligned; use pretty there (WebKit). Text that rewraps while people watch (streaming output, live counters, contenteditable): each change re-balances and the lines jump. Headings over the line cap (Chromium balances six lines or fewer, per MDN), which fall back silently.
Fit-facts: balanced, p.purpose
Forms:
- headings-balance [none]: `h1`–`h3`, `figcaption`, `blockquote` and dialog titles take `text-wrap: balance`.
- prose-pretty [none]: `p` and `li` in content take `text-wrap: pretty`.
- fill-pretty [none]: headings that should fill their width take pretty instead of balance.
Costs: a11y none (static layout) · effort S · pretty is slower layout on very long single blocks (MDN; WebKit says only blocks of many hundreds of lines)
Present-when: balanced=true
Absent-when: balanced=false
Support: text-wrap: pretty limited (Chrome 117, Safari 26, no Firefox); balance widely available; checked 2026-12-20 on webstatus.dev; fallback: normal wrapping, no code needed.
Build: `h1, h2, h3, figcaption, blockquote { text-wrap: balance }` and `p, li { text-wrap: pretty }`, scoped away from editors and streaming regions.
Verify: At 320 px and 1280 px widths no heading on the main screens ends with a single word on its last line.
Sources: https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap · https://webkit.org/blog/16547/better-typography-with-text-wrap-pretty/ · research/02 M9.1 · loupe reels r1#6
Verified: 2026-12-20

### type.tabular-nums · Tabular figures where numbers change or align
Tier: foundation · Grade: C · P1
Surfaces: number.live, table
Platforms: web, ios, android, desktop
Is: Numbers that update in place or stack in columns use equal-width figures, so values do not jitter and digits line up.
Fit: Timers, counters, live prices, KPI tiles that count, and numeric table columns. Rauno: "tabular figures should be applied with `font-variant-numeric: tabular-nums`"; Vercel and Jakub Krehel say the same; the recording's counter uses it so the count holds its width.
Avoid: Numbers in running prose (years, counts in a sentence), where tabular figures leave visible gaps around the 1; use proportional figures, or old-style figures in serif prose (loupe craft). Faces without a `tnum` feature, where the property does nothing: check the brand face, and set figures in a mono such as the product's code face if it lacks one. Inter, whose numerals change design under tnum (Jakub): check the 1 and the 7 against the brand before shipping.
Fit-facts: tabular, live, rows, p.purpose
Forms:
- live-figures [none]: `font-variant-numeric: tabular-nums` on number.live instances.
- table-figures [none]: numeric columns take `tabular-nums lining-nums`, `text-align: end` and a fixed number of decimals per column, so decimal points line up.
- native-figures [none]: SwiftUI `.monospacedDigit()`; Android `fontFeatureSettings = "tnum"`.
Costs: a11y none (static) · effort S
Present-when: tabular=true
Absent-when: tabular=false
Build: Use `font-variant-numeric`, not `font-feature-settings: "tnum"`, which overrides every other feature (loupe craft). Fix decimals with `Intl.NumberFormat` `minimumFractionDigits` so alignment does not depend on the data.
Verify: Run a live value from 1 to 1000: nothing beside it moves; in numeric table columns the decimal points align.
Sources: https://interfaces.rauno.me/ · https://vercel.com/design/guidelines · https://jakub.kr/writing/details-that-make-interfaces-feel-better · https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric · research/02 M3.3 · research/01 V C2#3 · loupe reels r1#1
Verified: 2026-12-20

### type.text-box-trim · Trimmed text boxes on tight labels
Tier: foundation · Grade: V · P2
Surfaces: button, text.badge
Platforms: web
Is: `text-box` trims the font's built-in space above cap height and below the baseline, so padding around a short label is optically equal.
Fit: Badges, tags, pills, buttons and icon-and-label rows where the label sits visibly low or high, which is common with brand faces whose vertical metrics are uneven. Chrome's guide lists "Badges, tags, buttons, and UI labels" and headings that must align flush with an adjacent image.
Avoid: Long body text (Chrome: "DO NOT use it on long-form body text"). Labels that wrap, where the trimmed first and last lines make the control look cramped. Capitals with marks above the cap height (Å, Vietnamese), which a `cap` trim pushes into the padding edge. Codebases that already compensate with asymmetric padding: trimming on top of the hack double-corrects, so remove the hack in the same change. Trimming that shrinks a control below its target size.
Fit-facts: p.traits, p.platforms
Forms:
- cap-alphabetic [none]: `text-box: trim-both cap alphabetic` on the label element.
- ex-lowercase [none]: lowercase-heavy labels use `trim-both ex alphabetic`.
Costs: a11y 2.5.8 (keep the control at 24 px or more with `min-block-size` after trimming) · effort S
Support: text-box newly available 2026-08-18 (Chrome 133, Safari 18.2, Firefox 154), checked 2026-12-20 on webstatus.dev; fallback: default leading, ignored safely by older browsers.
Build: Apply it to the text element itself ("`text-box` does NOT inherit"), always naming both edges. Then set padding from the app's spacing tokens, equal top and bottom, and delete any `padding-top` nudges that existed to fake it.
Verify: On a zoomed screenshot of a badge, cap-top-to-border equals baseline-to-border within 1 px.
Sources: https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/precise-text-alignment · research/02 M9.2
Verified: 2026-12-20

### type.stable-weight · Selection without a weight change
Tier: foundation · Grade: C · P2
Surfaces: nav.item, tabs
Platforms: web, ios, android, desktop
Is: Hover and selected states change colour, background or an indicator, never font-weight, so labels do not widen and push their neighbours.
Fit: Tab bars, horizontal nav, segmented controls and filter chips, where bolding the selected label shifts every sibling by a few pixels. Rauno: "Font weight should not change on hover or selected state to prevent layout shift"; Chris Coyier: changing font-weight "will typically cause a bit of a layout shift".
Avoid: Products where weight is the brand's selection signal (editorial navs): keep it with the reserved-width form rather than dropping it. Swapping weight for colour alone: selected then relies on colour (1.4.1). Vertical lists where each item has its own line and a fixed width: there is nothing to push, so the change costs only consistency.
Fit-facts: selection_indicator, count_in_container, p.register
Forms:
- indicator [none]: constant weight; selected shows an underline, pill or background plus a colour change.
- reserved-width [none]: when bold must stay, a hidden `::after` with `content: attr(data-text)` at the bold weight reserves the width (Ryan Mulligan's technique, via CSS-Tricks).
- uniwidth [none]: a uniwidth family whose glyphs keep their width across weights (suggested in the CSS-Tricks comments).
Costs: a11y 1.4.1 (selected needs a cue besides colour), 4.1.2 (`aria-selected` or `aria-current`) · effort S
Build: Remove `font-weight` from `:hover`, `[aria-selected=true]` and `[aria-current]` rules; move the emphasis to the indicator and the text level tokens.
Verify: Hover and select each item: the bounding boxes of its siblings do not change.
Sources: https://interfaces.rauno.me/ · https://css-tricks.com/bold-on-hover-without-the-layout-shift/ · research/02 M9.8
Verified: 2026-12-20

### layout.optical-alignment · Optical alignment
Tier: foundation · Grade: C · P2
Surfaces: button.icon-label, icon
Platforms: web, ios, android, desktop
Is: Icons and icon-and-label pairs are nudged until they look centred: less padding on the icon side of a button, an asymmetric glyph moved toward its visual mass, fixes made inside the SVG.
Fit: Icon-and-label buttons, circular icon buttons holding asymmetric glyphs (play, arrows, chevrons) and badges with a leading dot, where geometric centring looks off. Vercel: "Adjust ±1px when perception beats geometry"; Jakub Krehel: less padding on the icon side, and fix icons "in the `svg` itself".
Avoid: Icon sets already drawn optically balanced in their own frames (SF Symbols, Material Symbols), where a nudge double-corrects. Directional nudges in RTL layouts: a `translateX` toward the play triangle's point must flip with the direction. Blanket CSS offsets applied to every icon by class: the correction is per glyph.
Fit-facts: p.platforms, p.traits
Forms:
- icon-side-padding [none]: reduce `padding-inline` on the icon side by about the whitespace inside the icon's frame (Jakub gives no number; measure the glyph).
- glyph-fix [none]: move the glyph inside its `viewBox` once, so every use is right; the reel's play icon needed `translateX(15%)`.
- one-pixel [none]: a ±1 px nudge for a single instance (Vercel).
Costs: a11y none (static) · effort S · per-glyph upkeep when the icon set changes
Build: Fix at the source: the SVG file or the icon component's props, never margins at call sites. Use logical properties for the padding so RTL follows.
Verify: At 400% zoom the visible space either side of the icon-and-label content looks equal, and a play glyph's centroid sits within 1 px of its circle's centre.
Sources: https://vercel.com/design/guidelines · https://jakub.kr/writing/details-that-make-interfaces-feel-better · research/02 M9.4 · loupe reels r1#2 · loupe craft "Interface details and micro-interactions"
Verified: 2026-12-20

### layout.concentric-radii · Concentric nested radii
Tier: foundation · Grade: V · P2
Surfaces: card.nested
Platforms: web, ios, android, desktop
Is: A rounded element inside a rounded container takes the container's radius minus the padding between them, so both curves share a centre.
Fit: Cards holding images or buttons near their edge, segmented controls, inputs inside rounded toolbars, and sheets near rounded screen corners. Apple: a corner is concentric "when the corner's radius shares a common center with the containing shape's rounded corner radius", and system sheets and popovers do this automatically; Jakub Krehel and Vercel give the same rule for the web.
Avoid: Padding equal to or larger than the outer radius: the formula gives zero, and a square inner corner in a rounded card can look like a mistake; reduce the padding or accept a small fixed radius deliberately. Pill-shaped inner elements, where the formula does not apply. Native iOS 26 targets, where hard-coded numbers break across devices: use the system shape instead. Rewriting a design system's radius tokens for one card.
Fit-facts: p.platforms, p.register
Forms:
- calc-radius [none]: `border-radius: max(0px, calc(var(--outer-radius) - var(--inset)))` on the inner element.
- native-concentric [none]: SwiftUI `ConcentricRectangle` with `containerShape(_:)` on the container (iOS 26 and later).
Costs: a11y none (static) · effort S
Build: Expose the container's radius and padding as custom properties so children compute theirs, rather than a second hard-coded token. Use the app's radius tokens where they exist.
Verify: For each nested rounded element, inner radius plus inset equals the outer radius within 1 px in computed styles.
Sources: https://developer.apple.com/documentation/swiftui/concentricrectangle · https://jakub.kr/writing/details-that-make-interfaces-feel-better · https://vercel.com/design/guidelines · research/02 M9.3 · loupe reels r1#3
Verified: 2026-12-20

### layout.anchor-offset · Anchors and focus clear the sticky header
Tier: foundation · Grade: V · P1
Surfaces: header.sticky, product.anchor
Platforms: web
Is: In-page jumps and keyboard focus land below a sticky header, through `scroll-padding-top` on the scroller or `scroll-margin-top` on the targets.
Fit: Docs, long settings and FAQ pages with a table of contents or `#` links, skip links, and any page where Tab moves focus under a sticky header. WCAG 2.4.11 (AA) requires a focused component not to be entirely hidden by author content, and lists "Using CSS scroll-padding to un-obscure content" (C43) as its sufficient technique; Vercel: "Set `scroll-margin-top` for headers when linking to sections".
Avoid: Headers that hide on scroll-down, where a full offset leaves an empty band when the header is gone; offset by the collapsed height or reveal the header on focus. Hard-coded px when the header's height changes with breakpoint, zoom or a banner: measure it.
Fit-facts: anchor_offset, sticky, p.purpose
Forms:
- scroll-padding [none]: `html { scroll-padding-top: calc(var(--header-height) + 1rem) }`; covers anchors, Tab focus and `scrollIntoView`.
- scroll-margin [none]: `scroll-margin-top` on `[id]` headings when only some targets need it or the scroller is nested.
- measured-offset [none]: a `ResizeObserver` writes `--header-height` whenever the header resizes (C43's approach).
Costs: a11y 2.4.11 (focus not obscured), 2.4.1 (skip link targets visible) · effort S
Present-when: anchor_offset=true
Absent-when: anchor_offset=false
Build: Breathing room above the target from 0 to 20 px (C43's example uses 20 px). Also cover sticky footers and cookie bars with `scroll-padding-bottom`.
Verify: With the sticky header showing, follow a `#section` link and Tab through the page: each target heading and focused control is fully visible below the header.
Sources: https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html · https://www.w3.org/WAI/WCAG22/Techniques/css/C43 · https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-padding-top · https://vercel.com/design/guidelines · research/02 M7.6
Verified: 2026-12-20

### layout.actions-on-tab · Page actions on the card's edge
Tier: feel · Grade: S · P2
Surfaces: product.page-header
Platforms: web, desktop
Is: Page-level buttons sit half over the top edge of the content card, on one line with the page title, like a folder tab.
Fit: Detail and editor pages with one card that holds the page's content and one to three page-level actions (Edit, Share, Export); the overlap ties the actions to the whole page rather than to the first row. Owner's list (O32).
Avoid: Per-row and form-submit actions, which stay beside the thing they act on (owner). Pages with several cards or no single container, which have no edge to sit on. More than about three actions. Cards that scroll inside their own scroller, where the overlap clips. Narrow widths where title and actions wrap: they drop into a plain header row. Utilitarian tools where people expect a toolbar: this is a look, and a flat header row costs nothing.
Fit-facts: count_in_container, p.register, p.platforms
Forms:
- tab-overlap [none]: the actions row is pulled down by half the button height over the card's border; the card's top padding grows by the same amount so content clears.
- header-row [none]: below the breakpoint (or with more than two actions), a plain header row with an overflow menu.
Costs: a11y 1.3.2 and 2.4.3 (DOM and focus order: title, actions, content), 1.4.10 (no overlap at 320 px) · effort S
Build: A grid header row with a negative `margin-block-end` of half the button height and a stacking context above the card; the title shares the buttons' baseline. Spacing from the app's tokens.
Verify: At 320 px and 1280 px the actions never cover card content, and focus moves title, then actions, then content.
Sources: research/01 O32
Verified: 2026-12-20

### layout.container-queries · Components sized by their container
Tier: foundation · Grade: V · P2
Surfaces: product.component
Platforms: web
Is: Components switch layout on the width of their own container with `@container`, not on the viewport.
Fit: Design systems, dashboards with resizable panels and split views, where the same card, table or form renders in a wide main column and a narrow sidebar at one viewport width, and viewport breakpoints give the sidebar copy the wide layout (research/03 X85).
Avoid: Page layout itself (header, nav, overall grid), which answers to the viewport. Elements that size to their content: `container-type: inline-size` applies containment, so a container inside a flex row with no set width can collapse. Products where components never move between regions: the change adds a wrapper for nothing. Logic that needs style queries on anything but custom properties (MDN: only custom properties).
Fit-facts: count_in_container, p.purpose, p.platforms
Forms:
- inline-size [none]: a wrapper with `container-type: inline-size` and rules such as `@container (width >= 28rem)`.
- named-container [none]: `container-name` when containers nest, so a rule targets the right ancestor.
- container-units [none]: `cqi` for type that scales with the card, always inside `clamp()` with a rem term (1.4.4).
Costs: a11y 1.4.10 (each layout reflows at a 320 px container), 1.4.4 (cqi type keeps a rem term) · effort M
Build: Put the container on a wrapper the component does not size from, keep breakpoints in rem, and move the component's viewport media queries into container queries one component at a time.
Verify: Render one component in the main column and in a 280 px sidebar at desktop width: each picks its own layout with no horizontal scroll.
Sources: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_size_and_style_queries · research/03 X85
Verified: 2026-12-20

### layout.input-capability-queries · Hover styles keyed to input, not width
Tier: foundation · Grade: V · P1
Surfaces: product.hover-style
Platforms: web
Is: Hover effects sit inside `@media (hover: hover)`, pointer-dependent sizing keys off `(pointer: coarse)`, and anything revealed on hover also has a focus and tap path.
Fit: Any product with `:hover` rules, above all rows with hover-revealed actions. Width is the wrong proxy: touch laptops and tablets with trackpads break it (research/03 X84). MDN: `hover` reports whether "the primary input mechanism can conveniently hover"; Rauno: "Hover states should not be visible on touch press".
Avoid: Using `(hover: none)` to hide hover-revealed controls from touch users: show them always instead. Gating essential function on the query: it reports only the primary input, so a touchscreen laptop used by touch still reports hover. Putting focus styles inside the hover query.
Fit-facts: hover_gated, hover_rules, p.input
Forms:
- gated-hover [none]: `:hover` visual rules wrapped in `@media (hover: hover) and (pointer: fine)`.
- reveal-paths [none]: hover-revealed actions also show on `:focus-within`, and stay visible under `(hover: none)`.
- coarse-targets [none]: `@media (pointer: coarse)` raises targets toward 44 px (Vercel, Apple), never under 24 px (WCAG 2.5.8).
Costs: a11y 1.4.13 (hover content dismissible and persistent), 2.1.1 (keyboard reaches hover-revealed controls), 2.5.8 · effort S
Present-when: hover_gated=true
Absent-when: hover_gated=false
Build: Move hover rules into the query. Replace the default tap highlight (`-webkit-tap-highlight-color: transparent`) only together with a designed `:active` state (Rauno).
Verify: Emulate touch at 1280 px: a tap leaves no stuck hover state, and every hover-revealed action can be reached by tap and by Tab.
Sources: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/hover · https://interfaces.rauno.me/ · research/03 X84 · research/02 M6.8
Verified: 2026-12-20

### layout.safe-areas · Safe areas respected
Tier: foundation · Grade: V · P2
Surfaces: product.viewport-mobile
Platforms: web, ios, android
Is: Full-bleed layouts set `viewport-fit=cover` and pad fixed bars and edge content with `env(safe-area-inset-*)`, so notches, rounded corners and the home indicator never cover controls or text.
Fit: Mobile web and PWAs with fixed bottom bars, full-bleed headers or landscape layouts. Apple: "Respecting the safe area is essential to make sure system UI and hardware features like the Dynamic Island don't obstruct content"; MDN: with `cover`, "It's highly recommended to use the safe area inset variables"; Vercel lists it.
Avoid: Pages without `viewport-fit=cover`: the browser already letterboxes and the insets are 0, so adding `env()` alone changes nothing. Padding the whole body, which double-pads against browser chrome. Backgrounds and images meant to bleed under the notch: inset only legible and interactive content. Native apps hard-coding 44 or 34 pt instead of the system layout guides.
Fit-facts: sticky, p.platforms, p.traits
Forms:
- bar-inset [none]: `padding-bottom: calc(1em + env(safe-area-inset-bottom))` on fixed or sticky bottom bars (MDN's example).
- gutter-inset [none]: side gutters `max(var(--gutter), env(safe-area-inset-left))` and the right equivalent, for landscape.
- native-insets [none]: SwiftUI safe area and Android `WindowInsets` for edge-to-edge layouts.
Costs: a11y 2.5.8 (bottom targets clear of the home indicator), 1.4.10 (landscape) · effort S
Build: Add `viewport-fit=cover` only together with the insets, and test standalone PWA mode, where the insets differ from the browser tab.
Verify: In iPhone emulation, portrait and landscape, with `viewport-fit=cover`, no control or text sits under the notch, the rounded corners or the home indicator.
Sources: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/layout.json · https://developer.mozilla.org/en-US/docs/Web/CSS/env · https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport · https://vercel.com/design/guidelines · research/03 X79
Verified: 2026-12-20

### layout.logical-properties · Logical properties for direction
Tier: foundation · Grade: V · P2
Surfaces: product.css
Platforms: web
Is: Spacing, insets, borders, radii and alignment use flow-relative properties (`margin-inline-start`, `inset-inline`, `border-start-start-radius`, `text-align: start`), so the layout mirrors under `dir="rtl"`.
Fit: Products localised into, or planning, Arabic, Hebrew, Persian or Urdu; design systems used by other teams; and new CSS anywhere, where they cost nothing (research/03 X106). MDN: they let content "translated into languages with different writing modes" render "as intended".
Avoid: A wholesale retrofit with no RTL locale planned: an M to L change for no user, so apply to new code only. Things that are physical on purpose: shadow and light direction, transforms (`translateX` does not flip), `background-position`, and icons that must not mirror (media play, clocks, check marks, logos).
Fit-facts: p.traits, p.audience
Forms:
- new-code [none]: a lint rule or review check that flags physical properties in new CSS.
- retrofit [none]: when an RTL locale is scheduled, convert file by file, then run an RTL screenshot pass.
Costs: a11y 1.3.2 (reading order holds in RTL) · effort S for new code, L for a retrofit
Build: In Tailwind use `ms-`, `me-`, `ps-`, `pe-` over `ml-`, `mr-`, `pl-`, `pr-`. Directional icons flip under `:dir(rtl)`; transforms get explicit RTL rules.
Verify: Set `dir="rtl"` on `<html>`: layouts mirror, no element keeps a left-only margin, and directional icons flip while play and check icons do not.
Sources: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values · research/03 X106
Verified: 2026-12-20

### type.fallback-metrics · Fallback font sized to match the web font
Tier: foundation · Grade: V · P1
Surfaces: product.webfont
Platforms: web
Is: Each web font has a local fallback face whose size and line metrics are overridden to match it, so text keeps its place when the web font arrives.
Fit: Pages that load a web font, where text is first laid out in the fallback and reflows on the swap; the recording shows a tap aimed at Cancel landing on Delete (research/01 D3#2). web.dev: "Even if the text is invisible, it's still laid out using the fallback font", and the fix is to "minimize the size differences between the fallback font and the web font" with `size-adjust` and the metric overrides. Chrome: these make it possible "to create fallback font faces that closely or exactly match the dimensions of a web font".
Avoid: System font stacks, where nothing swaps. Icon fonts. Projects whose framework already generates the fallback (`next/font`, Nuxt Fontaine, per Chrome's post): a second hand-written face fights it. One set of overrides reused for a family with very different widths per weight. `font-display: optional` on a face the brand depends on: on a slow first visit it is never shown.
Fit-facts: font_fallback, p.platforms
Forms:
- metric-fallback [none]: a second `@font-face` with `src: local(...)` and `size-adjust`, `ascent-override`, `descent-override`, `line-gap-override`, named after the web font in the stack.
- generated [none]: the framework's font loader (`next/font`, Fontaine) computes the same face at build time.
- optional-display [none]: `font-display: optional`, so the web font is used only if it is ready at first layout (web.dev) and no swap happens.
Costs: effort S · the overrides are recomputed when the font file changes
Present-when: font_fallback=matched
Absent-when: font_fallback=unmatched
Support: the `size-adjust` descriptor works in all three engines per MDN (webstatus.dev does not track it); `ascent-override`, `descent-override` and `line-gap-override` became Baseline newly available with Safari 27.3 (2026-12-14), checked 2026-12-25 on webstatus.dev (font-metric-overrides); fallback: `size-adjust` alone, which matches width but not line height
Build: Compute the overrides from the font file (Chrome: `ascent-override = ascent/unitsPerEm`, written as a percentage) with a tool, not by eye. Put the fallback face directly after the web font in every `font-family` that names it. Preload only the faces used above the fold.
Verify: With the web font throttled to arrive late, no element below the text moves and a performance trace shows no layout shift at the swap; under `optional`, the font is either there at first paint or never swapped in.
Sources: https://web.dev/articles/css-size-adjust · https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/size-adjust · https://developer.chrome.com/blog/font-fallbacks · https://web.dev/articles/optimize-cls · https://api.webstatus.dev/v1/features/font-metric-overrides · research/01 D3#2
Verified: 2026-12-25

### type.fluid-scale · Fluid type that still zooms
Tier: foundation · Grade: V · P2
Surfaces: heading.display
Platforms: web
Is: Display sizes grow with the viewport between a minimum and a maximum through `clamp()` with a rem term in the middle, instead of jumping at breakpoints.
Fit: Marketing and reading pages whose headline is one size on phones and another on desktop with a visible jump between, or overflows at widths in the middle (research/01 D10#19). web.dev shows the shape on the root size, `html { font-size: clamp(1em, 16px + 0.25vw, 1.25em) }`: a floor, a ceiling and a preferred value that mixes a fixed and a viewport part. For a display role the fixed part is in rem, so the reader's default size moves it.
Avoid: A preferred value in viewport units alone: WCAG failure F94, "they cannot be resized by zooming or adjusting text-size", and Adrian Roselli: "If you prevent the text from scaling up 200%, then that is a WCAG SC 1.4.4 failure". web.dev: "the more your typography responds to viewport size, the less it responds to user preferences." Body and UI text in tools, where one size per role is right at every width. Dense apps with no display type. Native targets, which scale by Dynamic Type or font scale.
Fit-facts: p.purpose, p.register, p.platforms
Forms:
- clamp-rem-vw [none]: `font-size: clamp(min, rem + vw, max)` on display roles only, with the maximum at most 2.5 times the minimum.
- stepped [none]: two or three sizes at container or media breakpoints; the right form for UI text.
Costs: a11y 1.4.4 (test at 200% zoom and with a larger browser default size) · effort S
Build: Keep max at or under 2.5 times min (Maxwell Barvian, quoted by web.dev: then "the text will always pass WCAG SC 1.4.4"). Set min and max in rem so a user's default size moves both. Tie `line-height` to the size (type.line-height-by-size). Use the app's own type tokens for the two ends.
Verify: At 320 px and 1920 px wide the headline sits at its minimum and maximum, and stepping browser zoom up to 500% on a 1280 px window, the headline's rendered size reaches at least twice its size at 100%.
Sources: https://web.dev/articles/baseline-in-action-fluid-type · https://adrianroselli.com/2019/12/responsive-type-and-zoom.html · https://w3c.github.io/wcag/techniques/failures/F94 · https://w3c.github.io/wcag/understanding/resize-text.html · research/01 D10#19
Verified: 2026-12-25

### type.optical-size · The display cut at display sizes
Tier: foundation · Grade: V · P2
Surfaces: heading.display
Platforms: web, ios, android, desktop
Is: Large headings use the face's display optical size (an `opsz` axis left on auto, or the family's Display cut) and small text its text cut, instead of one master scaled to every size.
Fit: Products whose typeface ships an optical size axis or separate Display and Text families, and whose headings look heavy and loosely spaced because the text master is scaled up (research/01 D10#20). MDN: "small text sizes are often rendered with thicker strokes and larger serifs", and optical sizing "is enabled by default for fonts that have an optical size variation axis".
Avoid: Faces with no optical sizes: there is nothing to switch on, and the fix for a loose headline is type.tracking-by-size. Setting `font-optical-sizing: none` or a fixed `opsz` in `font-variation-settings` across the page, which turns the default off. Adding negative tracking on top of a display cut, which double-counts (see type.tracking-by-size). Loading a second family for one heading on a page with a tight font budget.
Fit-facts: p.register, p.platforms
Forms:
- opsz-auto [none]: a variable font with an `opsz` axis and `font-optical-sizing: auto` (the default); remove any override that pins it.
- display-family [none]: a separate Display family on the top one or two type roles.
- system [none]: platform fonts already switch cuts by size (SF Pro Text and Display); leave them alone.
Costs: effort S · one more font file when the display cut is a separate family
Build: Check the font's axes before proposing this; a hosted font service may serve the axis only when the request asks for it. Subset the display cut to the weights the headings use. Keep `font-variation-settings` free of `opsz` so the browser picks it from the size.
Verify: The heading's font has an `opsz` axis or is the Display family, no `font-variation-settings` on it names `opsz`, `font-optical-sizing` is not `none`, and its letterforms differ from the same text scaled up from body size.
Sources: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-optical-sizing · https://api.webstatus.dev/v1/features/font-optical-sizing · research/01 D10#20
Verified: 2026-12-25

### type.hanging-punctuation · Opening quotes hang outside the edge
Tier: foundation · Grade: S · P2
Surfaces: heading.quoted, text.quote
Platforms: web
Is: A quotation mark that opens a pull quote or headline sits outside the text edge, so the first letter lines up with the lines below it.
Fit: Testimonials, pull quotes and quoted headlines set large, where the opening mark pushes the first line in and the left edge looks dented (research/01 D10#7). MDN: with `first`, "an opening bracket or quote at the start of the first formatted line of an element hangs".
Avoid: Body text and UI labels, where the dent is too small to see. Containers that clip (`overflow: hidden`) or have no inline padding: the hung mark is cut off or touches the edge. Treating it as required: it reaches Safari only, so most visitors see no change, and a manual negative indent applied to every browser double-hangs in Safari.
Fit-facts: p.purpose, p.register
Forms:
- css-first [none]: `hanging-punctuation: first` on blockquotes and quoted headings.
- none [none]: leave the quote inside the edge; right for body text and for products with no large quotations.
Costs: effort S
Support: limited (Safari only), checked 2026-12-25 on webstatus.dev (hanging-punctuation); fallback: the mark stays inside the edge
Build: `blockquote, .pullquote { hanging-punctuation: first }`, with inline padding on the container at least as wide as the mark. Do not add a negative `text-indent` fallback unless it sits inside `@supports not (hanging-punctuation: first)`.
Verify: In Safari the first letter of a quoted headline shares a left edge with the second line; in other browsers the layout is unchanged.
Sources: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/hanging-punctuation · https://api.webstatus.dev/v1/features/hanging-punctuation · research/01 D10#7
Verified: 2026-12-25

### type.typographic-punctuation · Real quotes and dashes
Tier: foundation · Grade: S · P2
Surfaces: text.straight-marks
Platforms: web, ios, android, desktop
Is: Interface and marketing copy uses curly quotes, real apostrophes, and en and em dashes, with straight marks kept for code and measurements.
Fit: Headlines, empty states, emails and marketing pages whose copy was typed in an editor that does not convert, so it shows `"`, `'` and `--` (research/01 D10#17). Butterick: "Always use curly quotes"; en and em dashes "are often approximated by typing two or three hyphens in a row (-- or ---). Don't do that"; an en dash "indicates a range of values (1880–1912)".
Avoid: Code, terminal output, file paths, identifiers and anything people copy into a shell or a config: curly quotes there break it. Foot and inch marks, Butterick's "one exception". User-written content: converting what a person typed changes their text. Blanket find-and-replace: an apostrophe at the start of a word ('70s) is mis-curled by auto-conversion (Butterick). Locales with their own quotation marks (« », „ “), which come from the translation, not from this rule.
Fit-facts: p.purpose, p.traits
Forms:
- source-strings [none]: fix the marks in the copy itself, in the strings file or CMS.
- lint [none]: a check in CI that flags straight quotes and double hyphens in user-facing strings, skipping code spans.
Costs: effort S · every locale's strings are reviewed, not machine-converted
Build: Edit the strings; do not convert at render time. Exclude `code`, `pre`, `kbd`, `samp` and input values. Set `lang` on the page so `<q>` and hyphenation pick the locale's marks.
Verify: No straight quote or double hyphen appears in visible copy outside code, measurements and user-written content, and every code sample still pastes and runs.
Sources: https://practicaltypography.com/straight-and-curly-quotes.html · https://practicaltypography.com/hyphens-and-dashes.html · research/01 D10#17
Verified: 2026-12-25

### type.sentence-case · Sentence case, capitals for short labels only
Tier: foundation · Grade: V · P2
Surfaces: text.title-case
Platforms: web, android, desktop
Is: Headings, buttons, menu items and labels capitalise only the first word and proper nouns, and all caps is kept for labels shorter than a line.
Fit: Products whose headings and buttons mix title case and sentence case, or set whole headings in capitals (research/01 D10#9, #16). Material: "All text, including titles, headings, labels, menu items, navigation components, app bars, and buttons should use sentence-style capitalization." Microsoft: "Microsoft style uses sentence-style capitalization." GOV.UK: "Always use sentence case, even in page titles and service names." Butterick: caps are "fine for less than one line", and at body sizes capitals "are harder to read than normal lowercase text".
Avoid: Apple platforms, where the HIG asks only for consistency ("Choose a style for each UI element type and use it consistently") and uses title-style capitalisation on buttons. A product that is already consistently title case: Apple's point holds on the web too, and the change touches every string for no gain. Proper nouns, product names and legal terms, which keep their capitals. Languages with their own capitalisation rules (German nouns). All caps typed into the string: a translator cannot undo it and a screen reader may spell it out; use `text-transform: uppercase`, and test short words, which some screen readers spell either way.
Fit-facts: p.platforms, p.traits, p.audience
Forms:
- sentence-case [none]: first word and proper nouns capitalised, everywhere.
- caps-labels [none]: `text-transform: uppercase` with opened tracking on eyebrows and table labels under one line (see type.tracking-by-size).
- per-element [none]: Apple's form: one style per element type, held everywhere.
Costs: effort M · every string and its translations change
Build: Change the strings, not the CSS (`text-transform: capitalize` cannot tell a proper noun). Keep a short list of terms that stay capitalised. Add the rule to the content guide so new strings follow it.
Verify: Every heading, button and menu item on the main screens starts with a capital and has no other capitals outside proper nouns and acronyms, and no heading longer than one line is in all caps.
Sources: https://m3.material.io/foundations/content-design/style-guide/ux-writing-best-practices · https://learn.microsoft.com/en-us/style-guide/capitalization · https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/style-guides/a-to-z-style-guide/ · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/writing.json · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/buttons.json · https://practicaltypography.com/all-caps.html · research/01 D10#9
Verified: 2026-12-25

### layout.dynamic-viewport · Full-height boxes that fit a phone's real viewport
Tier: foundation · Grade: V · P1
Surfaces: product.full-height
Platforms: web
Is: Boxes meant to fill the screen are sized in `svh` or `dvh` instead of `vh`, so nothing sits under a mobile browser's toolbar.
Fit: Heroes, app shells, drawers and sheets sized with `100vh`, whose bottom edge and whatever is pinned there (a button, a tab bar) fall under the address bar on phones (research/01 D15#9). The dynamic units' sizes "are clamped between their lv* and sv* counterparts" (web.dev), so `100svh` always fits and `100dvh` follows the toolbar.
Avoid: `dvh` on a box whose content reflows when its height changes: MDN warns dynamic units "can cause the content to resize while a user is scrolling a page", with "a performance hit"; use `svh` there (MDN: the small units are "safer"). Expecting any of them to clear the on-screen keyboard: it "is not considered part of the UA UI" and "does not affect the size of the viewport units" (web.dev); by default (the viewport meta's `interactive-widget=resizes-content` opts in where a browser supports it); see gesture.keyboard-avoidance. Desktop-only tools, where the three units are equal. Sizing with `height` where `min-height` is meant, which clips tall content at any unit.
Fit-facts: vh_units, sticky, p.platforms
Forms:
- small-viewport [none]: `min-height: 100svh`: fits with the toolbar showing, and leaves a gap when it retracts.
- dynamic-viewport [none]: `min-height: 100dvh`: follows the toolbar; for shells with a pinned bottom bar.
- fallback-pair [none]: `min-height: 100vh; min-height: 100dvh` in one rule, for browsers before the variants.
Costs: effort S · dvh boxes resize during scroll on phones
Present-when: vh_units=dynamic
Absent-when: vh_units=static
Build: Replace `100vh` only where the box must fit the visible area; a tall decorative section can move to `lvh`, which keeps today's size and reads as deliberate. Prefer `min-height` to `height`. Pair with layout.safe-areas for the home indicator.
Verify: On a phone with the address bar showing, the bottom edge of the full-height box and any control pinned to it are visible without scrolling.
Sources: https://web.dev/blog/viewport-units · https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length · https://api.webstatus.dev/v1/features/viewport-unit-variants · research/01 D15#9
Verified: 2026-12-25

### layout.spacing-scale · Spacing from one scale
Tier: foundation · Grade: V · P2
Surfaces: product.spacing
Platforms: web, ios, android, desktop
Is: Padding, gaps and margins come from a short scale of steps on a 4 px base, named as tokens, instead of numbers typed per component.
Fit: Products whose stylesheets hold many one-off spacing values (11 px here, 23 px there), so the two sides of a screen, the gaps in a row and the padding of similar boxes do not match (research/01 D4). Carbon's scale uses "multiples of two, four, and eight" (2, 4, 8, 12, 16, 24, 32, 40, 48…); Atlassian's "is built around a base unit of 8 pixels"; Material 2 aligns components to an 8dp grid and icons and type to 4dp.
Avoid: Rounding optical corrections onto the grid: padding trimmed by 1 px for a border, or an icon nudged to look centred (layout.optical-alignment), is right off the scale. Spacing derived from type (`em`, `lh`, `ch`), which follows the text and is not meant to land on 4. A product already on a consistent scale with a different base (5 or 6): the gain is the consistency, not the number 4. Treating the measured share as a verdict: it counts lengths written in the stylesheets, not what is on screen, and a utility framework's unused classes are counted too.
Fit-facts: spacing_scale, spacing_off, p.register
Forms:
- token-scale [none]: eight to twelve named steps (for example 2, 4, 8, 12, 16, 24, 32, 48, 64) as custom properties or theme keys; every padding, gap and margin uses one.
- role-steps [none]: a few named roles on top of the scale: screen margin (16 on phones in the recording), tight gap inside a group (4 in the recording; type.proximity-grouping gives 8 to 12 for a title and its description), gap between items in a row (12), box padding (16), gap between sections (24 or more).
- fix-outliers [none]: keep the values in use that are already on the scale and move only the off-scale ones to their nearest step.
Costs: a11y 1.4.12 (text spacing set by the reader still fits), 2.5.8 (tighter spacing does not shrink targets under 24 px) · effort M
Build: List the off-scale values the scan found and where each is used; move each to the nearest step and look at the screen, since some were deliberate. Set spacing on the parent with `gap` so siblings cannot drift. Tight inside a group, wider between groups (type.proximity-grouping). Use the app's own spacing tokens where they exist and fill gaps in them.
Verify: Left and right screen margins are equal, items in one row share one gap, and a search of the stylesheets finds no px or rem padding, gap or margin length outside the scale except commented optical corrections.
Sources: https://carbondesignsystem.com/elements/spacing/overview/ · https://atlassian.design/foundations/spacing · https://m2.material.io/design/layout/spacing-methods.html · research/01 D4
Verified: 2026-12-25

### layout.button-proportions · Buttons wider than tall, and tall enough to hit
Tier: foundation · Grade: S · P2
Surfaces: button.filled
Platforms: web, ios, android
Is: A text button's side padding is about twice its top and bottom padding, and its height meets the platform's touch size, with the primary action a step taller.
Fit: Buttons padded equally on all sides, which look boxy and cramped, and buttons too short to tap reliably on touch screens (research/01 D8: 12 and 24 padding, 44 tall, 48 for the main button). Apple's default control size on iOS is 44 by 44 pt, with 28 by 28 the minimum; Material 2 asks for touch targets of "at least 48 x 48 dp"; WCAG 2.5.8 requires 24 by 24 CSS px at AA and 2.5.5 asks 44 by 44 at AAA.
Avoid: Dense pointer tools (tables, toolbars, editors), where 28 to 32 px controls are right and the 24 px floor with spacing is what holds. Icon-only buttons, which are square. Fixing height with a `height` value instead of padding and `min-height`: text set larger by the reader then clips. Growing the visible button when only the hit area is short: extend the target instead (Vercel: "if the visual target is < 24px, expand its hit target"). A primary and a secondary button side by side at different heights. The 2:1 padding ratio and the taller primary button are the recording's rules of thumb; no platform guideline we opened states either.
Fit-facts: count_in_container, p.input, p.platforms
Forms:
- ratio-padding [none]: `padding-block` near half of `padding-inline` (12 and 24 in the recording), from the spacing scale.
- min-target [none]: `min-height` 44 px on touch layouts, or a pseudo-element that extends a smaller button's hit area to it.
- size-steps [none]: two or three sizes (compact for dense rows, default, large for the one primary action), each with its own padding pair.
Costs: a11y 2.5.8, 2.5.5, 1.4.4 (min-height, not height) · effort S
Build: Set padding and `min-height` on the button tokens, not per instance. Use `padding-inline` and `padding-block` so RTL follows. Key the larger target to `@media (pointer: coarse)` where a dense desktop layout must stay dense. Keep the label on one line with `white-space: nowrap` only where the string is short in every locale.
Verify: Each text button's hit target is at least 44 px tall on a touch layout, its side padding is larger than its top padding, and at 200% text size no label is clipped.
Sources: https://developer.apple.com/design/human-interface-guidelines/accessibility · https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html · https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html · https://m2.material.io/design/layout/spacing-methods.html · https://vercel.com/design/guidelines · research/01 D8
Verified: 2026-12-25

### layout.icon-weight-match · Icon stroke matched to the text beside it
Tier: foundation · Grade: V · P2
Surfaces: button.icon-label, nav.item
Platforms: web, ios, android, desktop
Is: An icon set beside a label has a stroke weight that matches the label's font weight, so the pair reads as one piece.
Fit: Menus, nav items and buttons where a hairline icon sits beside semibold text, or a heavy icon beside light text (research/01 D15#5). Apple: "Each of the nine symbol weights — from ultralight to black — corresponds to a weight of the San Francisco system font, helping you achieve precise weight matching between symbols and adjacent text". Material Symbols has a weight axis from 100 to 700 and a grade axis to match with text.
Avoid: Filled or duotone icon sets, which have no stroke to match. SF Symbols used through the platform text styles, which already follow the text weight. Scaling a stroked SVG with CSS without setting its stroke, which changes the weight by accident: set the stroke explicitly whenever the icon is scaled. Different stroke weights within one row of icons to chase each label.
Fit-facts: count_in_container, p.platforms
Forms:
- stroke-token [none]: one `stroke-width` per text weight in use, set on the icon component and chosen by eye against the label, starting from the icon set's own default.
- variable-symbol [none]: a variable icon font's weight and grade axes set from the text style (Material Symbols `wght` and `GRAD`).
- system-symbol [none]: SF Symbols with the text's font; the system matches weight and scale.
Costs: effort S
Build: Pass the weight through the icon component's props, with `vector-effect: non-scaling-stroke` or a size-aware stroke so a 16 px and a 24 px icon keep the same visual weight. On dark backgrounds Material suggests a lower grade to reduce glare. Use the icon set's own weights where it ships them.
Verify: In a menu, squint: the icons and their labels have the same visual weight, and no icon stands out as thinner or heavier than its row.
Sources: https://developer.apple.com/design/human-interface-guidelines/sf-symbols · https://developers.google.com/fonts/docs/material_symbols · research/01 D15#5
Verified: 2026-12-25

### layout.stable-edge-alignment · Align to the edge that stays still
Tier: foundation · Grade: S · P2
Surfaces: nav.list, form.settings
Platforms: web, ios, android, desktop
Is: Section titles and headings start where the content beneath them starts (the icons or the text), and hover and selection backgrounds extend outward past that edge.
Fit: Sidebars, settings groups and tables where the section title lines up with the row's hover box, so it sits a few pixels left of the icons and text below it (research/01 D12: 8 px in the recording). The box appears and moves; the icons never do, so the eye takes the icon column as the edge. Carbon names the same idea for buttons: in hanging alignment "the button label is aligned to the grid rather than the container".
Avoid: Rows whose box is always visible (bordered cards, filled list rows): there the box is the stable edge and the title aligns with it. Tables with cell borders, where headers align with their cell content by the same padding already. Outset backgrounds inside a container that clips or scrolls horizontally, where the hang is cut off. No guideline we opened states this rule for lists; the evidence is the recording and Carbon's analogue.
Fit-facts: count_in_container, p.frequency
Forms:
- outset-background [none]: the row keeps its content on the grid and its hover background grows outward by negative inline margin and equal padding.
- inset-title [none]: the title takes the same inline padding as the rows, where the rows cannot hang.
Costs: a11y 2.5.8 (the outset keeps or enlarges the target) · effort S
Build: One custom property for the row's inline padding; rows use `margin-inline: calc(-1 * var(--row-pad))` and `padding-inline: var(--row-pad)`, titles use neither. Check the focus ring follows the outset box. Use logical properties so RTL mirrors.
Verify: Draw a vertical line down the left edge of the section title: it touches the left edge of every icon or label beneath it, with and without a row hovered.
Sources: https://carbondesignsystem.com/components/button/usage/ · research/01 D12
Verified: 2026-12-25

### layout.primary-in-reach · The primary action large and near the hand
Tier: foundation · Grade: V · P2
Surfaces: button.submit, button.cta
Platforms: web, ios, android
Is: The view's main action is a large target placed where the hand or pointer already is: at the end of the form it submits, and on a phone in the lower part of the screen at full width.
Fit: A small Save, Send or Pay in a top corner, far from the last field or from the thumb (research/01 E3#2, E10#1, E2#8). NN/g on Fitts's law: "the Submit button in a form should be placed next to the last form field". Material puts the main action in the lower corner on compact screens "since it's easy to reach". Apple: "Prefer buttons that span the width of the screen for primary actions".
Avoid: A destructive action as the easiest target (Material: no FAB for "minor, overflow, unclear, or destructive actions"). Treating the bottom of a large window as near: Material moves the action up on expanded screens, and on desktop near means next to the content. A bar pinned to the bottom that covers the focused field (WCAG 2.4.11 names sticky footers) or sits under the keyboard (gesture.keyboard-avoidance). Reading the thumb-zone chart as a rule: its author calls it "The well-known, but incorrect thumb-sweep chart", found people hold phones three ways (one hand 49%, cradled 36%, two hands 15%) and "prefer to view and touch the center of the screen". The reel's 0.66 s and 0.28 s are computed from the formula.
Fit-facts: count_in_container, sticky, p.platforms, p.input
Forms:
- end-of-form [none]: the submit button directly after the last field, aligned with the fields' leading edge.
- bottom-full-width [none]: on narrow screens a full-width button at the foot of the content, pinned only when the content is longer than the screen.
Costs: a11y 2.5.8, 2.4.11 (a pinned bar must not hide the focused control), 1.4.10 · effort S · a pinned bar takes screen height
Build: Size from layout.button-proportions. Pin with `position: sticky` inside the form so it scrolls away with it, and pad for the home indicator (layout.safe-areas). Keep the action in the same place across the steps of one flow.
Verify: On a phone-sized viewport the main action is at least 44 px tall and reachable without scrolling back up; with the keyboard open, the focused field and the action are both visible.
Sources: https://www.nngroup.com/articles/fitts-law/ · https://m3.material.io/components/floating-action-button/guidelines · https://developer.apple.com/design/human-interface-guidelines/buttons · https://www.uxmatters.com/mt/archives/2017/03/design-for-fingers-touch-and-people-part-1.php · https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php · https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html · research/01 E1#3, E3#2, E10#1
Verified: 2026-12-27

### layout.single-boundary · One boundary per group, space before boxes
Tier: foundation · Grade: C · P2
Surfaces: surface.bordered, card
Platforms: web, ios, android, desktop
Is: Groups are made with space first; a border or card is drawn only around a group that needs one, and a bordered box does not sit inside another bordered box.
Fit: Forms and settings where every field, every group and the page each have their own outline, so the eye meets three frames before any content (research/01 E5#1, E5#4, E4#14). NN/g: "When possible, using whitespace alone to create clear groupings reduces the visual complexity of a design" and "too many borders and colored boxes that exist purely for decoration add clutter to the interface". Refactoring UI: borders "aren't the only way, and using too many of them can make your design feel busy and cluttered"; it offers a shadow, a second background colour or more space.
Avoid: A box that is the click target or the drag handle: its edge marks the hit area. Tables, where rules carry the row. Controls whose border is the control (an input's outline, WCAG 1.4.11). Layouts where the gaps cannot grow (NN/g keeps containers for when "adjusting the amount of whitespace between objects isn't possible"). Removing a `<fieldset>` along with its border: the grouping stays in the markup (W3C H71: "most important for related radio buttons and checkboxes"). No design system read states a rule against nested cards; this rests on the two sources above.
Fit-facts: count_in_container, p.purpose, p.register
Forms:
- space-only [none]: inner boxes removed, groups set apart by a gap at least twice the gap inside them (type.proximity-grouping).
- one-surface [none]: one card or border for the whole group, with a hairline divider or a tinted background for sub-groups that still need an edge.
Costs: a11y 1.3.1 (headings, fieldsets and lists still state the groups), 1.4.11 · effort S
Build: Start from the innermost box and remove outward until one boundary is left per group. Reset `fieldset` borders in CSS, not by replacing the element. Spacing from the app's scale (layout.spacing-scale).
Verify: No bordered or filled container has a bordered or filled container as a direct child, except controls and click targets; each group is still announced by a heading or legend.
Sources: https://www.nngroup.com/articles/common-region/ · https://medium.com/refactoring-ui/7-practical-tips-for-cheating-at-design-40c736799886 · https://www.w3.org/WAI/WCAG22/Techniques/html/H71 · research/01 E5#1, E5#4, E4#14, E1#9
Verified: 2026-12-27

### type.measure · Running text held to a readable line length
Tier: foundation · Grade: V · P2
Surfaces: text.running
Platforms: web, ios, android, desktop
Is: Blocks of running text are capped at about 45 to 75 characters a line by limiting the column's width, not by filling the screen.
Fit: Articles, help pages, descriptions and long messages that run the full width of a wide screen (the reel shows 112 characters a line cut to 66, research/01 E9#4). Bringhurst: "Anything from 45 to 75 characters is widely regarded as a satisfactory length of line", with 66 the usual ideal. WCAG 1.4.8 (AAA): "Width is no more than 80 characters or glyphs (40 if CJK)". Baymard gives 50 to 75 and USWDS 45 to 90 with a target of 66.
Avoid: Tables, code, forms and interface labels, which are not read as paragraphs. CJK text, where the cap is 40 and `ch` (the width of "0") is the wrong unit; use `ic`. Short passages and large display text, which USWDS lets fall outside the range. A column so narrow the eye turns back too often (Baymard). Treating `ch` as an exact count: it is an estimate that shifts with the font.
Fit-facts: p.purpose, p.traits, p.platforms
Forms:
- capped-column [none]: `max-inline-size` of about 65ch to 70ch on the text container, left where the page's reading edge is.
- capped-text-only [none]: the cap on paragraphs and lists alone, so media and tables in the same column keep the full width.
Costs: a11y 1.4.8, 1.4.10 (the cap is a maximum, never a fixed width) · effort S
Build: Set the cap on the text, in `ch` or `rem`, as a maximum. Check it at the app's body size with its real font and adjust until a full line counts 60 to 75 characters.
Verify: At the widest viewport, count the characters in three full lines of body text: each is between 45 and 80; at 320 px wide the text still reflows without sideways scrolling.
Sources: https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html · http://webtypography.net/2.1.2 · https://baymard.com/blog/line-length-readability · https://designsystem.digital.gov/components/typography/ · https://developer.mozilla.org/en-US/docs/Web/CSS/length · research/01 E9#4
Verified: 2026-12-27
