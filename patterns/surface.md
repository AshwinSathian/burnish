# Surface, depth and colour

Contents: surface.layered-shadows, surface.dark-rim-light, surface.alpha-borders, surface.image-edge-outline, surface.hue-consistent-neutrals, surface.color-scheme, surface.theme-color-chrome, surface.overscroll-canvas-match, surface.contrast-color, surface.banding-avoidance, surface.press-elevation, surface.scroll-edge-shade, surface.scrollability-hints

### surface.layered-shadows · Layered, tinted shadows
Tier: foundation · Grade: C · P2
Surfaces: surface.elevated
Platforms: web, android, desktop
Is: Raised surfaces get a stack of shadows, a tight contact shadow under softer ambient layers, tinted toward the background's hue and lit from one direction.
Fit: Menus, popovers, dialogs, floating toolbars and raised cards on light themes, where one large grey shadow looks pasted on. Vercel: "Mimic ambient + direct light with at least two layers"; Josh Comeau: as elevation rises, offset and blur grow and opacity falls, and "every shadow on the page should share the same ratio"; owner's list (O28).
Avoid: Dark themes, where shadows vanish: use surface.dark-rim-light and lighter elevated fills. Native Apple targets, which separate layers with materials, not drop shadows (loupe craft). Animating the layered shadow itself (Josh: "probably a bad idea"). Long lists or grids of many shadowed cards on low-end phones: each layer is more paint work (Josh). A shadow as the only edge of a control: `box-shadow` is forced to none in forced-colours mode, and a soft shadow rarely gives the 3:1 boundary 1.4.11 asks of a control.
Fit-facts: dark_theme, count_in_container, p.register, p.platforms
Forms:
- elevation-tokens [none]: three tokens (small, medium, large) built from more layers as elevation rises, for example 1, 3 and 5 layers (Josh's token shapes, via loupe craft).
- two-layer [none]: the minimum: one contact shadow and one ambient shadow (Vercel).
Costs: a11y 1.4.11 (a control keeps a real boundary), forced-colours mode removes shadows · effort S with tokens, M without · paint cost on many elements
Build: Each layer doubles the previous offset, blur about twice the offset, negative spread on the large layers, light from straight above (owner); one x:y offset ratio across the page (Josh's demo uses 1:2). Colour from the background's hue at lower saturation and lightness, `hsl(var(--shadow-hsl) / a)`, never black (Josh, owner). A transparent `border` on the surface so forced-colours mode still draws an edge. Use the app's own elevation tokens where they exist.
Verify: Every shadow on a page shares one offset direction and none uses pure black; with forced colours emulated, each elevated surface still shows an edge.
Sources: https://www.joshwcomeau.com/css/designing-shadows/ · https://vercel.com/design/guidelines · https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors · research/01 O28 · loupe reels r1#5
Verified: 2026-12-20

### surface.dark-rim-light · Rim light on dark floating panes
Tier: foundation · Grade: S · P2
Surfaces: popover.dark, dialog.dark, menu.dark, sheet.dark, surface.dark
Platforms: web, desktop
Is: In dark themes, floating panes get a 1 px inset highlight along the top edge and a slightly lighter fill, since shadows no longer separate them.
Fit: Menus, popovers, dialogs and command palettes over a dark page, where the pane's edge disappears into the background (owner's list, O29). Apple's dark mode uses the same idea with fills: "base" colours recede and "elevated" colours are brighter, "making foreground interfaces appear to advance".
Avoid: Resting surfaces such as cards and list rows ("Resting things stay flat", owner). Light themes. Stacking the rim with a bright border, a glow and blur, which is the glass trend look. Native Apple apps, where the system's elevated backgrounds already do this. Interactive surfaces whose only boundary is the rim: at 6% white it is far below the 3:1 of 1.4.11.
Fit-facts: dark_theme, color_scheme, p.platforms
Forms:
- rim [none]: `box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.06)` (owner) up to 0.08 (Jakub Krehel's dark ring).
- elevated-fill [none]: each elevation step raises the surface lightness one level (Apple's base and elevated colours).
Costs: a11y 1.4.11 (not the only boundary of a control), forced-colours mode drops the inset shadow · effort S
Build: Scope it to the dark theme: `light-dark(transparent, rgb(255 255 255 / 0.06))` as the shadow colour, or the dark theme selector. Keep a transparent border for forced-colours mode. Use the app's surface tokens where they exist.
Verify: In the dark theme each floating pane has a lighter top edge or fill than the page beneath it, and resting cards have neither.
Sources: research/01 O29 · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/dark-mode.json · loupe reels r1#10
Verified: 2026-12-20

### surface.alpha-borders · Translucent borders
Tier: foundation · Grade: C · P2
Surfaces: surface.bordered
Platforms: web, ios, android, desktop
Is: Borders and hairline rings use black or white at low alpha, so the edge becomes a shade of whatever surface sits behind it.
Fit: Products with several surface colours, tinted sections, themes or user accent colours, where an opaque grey border "looks pasted on" over colour (reel r1#4). Vercel: "semi-transparent borders improve edge clarity"; Jakub Krehel builds borders as a 1 px ring at 6% black, 8% white in dark mode.
Avoid: Boundaries that identify controls (inputs, checkboxes, toggles): at 6 to 12% alpha they fall well under the 3:1 of 1.4.11, so those keep a measured border. Borders over photos or video, where the alpha shade changes pixel by pixel. Overlapping translucent borders, which darken where they cross. Ring-only builds with no real border, which vanish in forced-colours mode.
Fit-facts: dark_theme, p.register
Forms:
- alpha-border [none]: `border-color: rgb(0 0 0 / 0.06)` (Jakub) to `0.12` (reel); dark themes `rgb(255 255 255 / 0.08)` (Jakub).
- shadow-ring [none]: `box-shadow: 0 0 0 1px` ring plus a transparent border, which follows the radius and survives forced colours.
- current-color-mix [none]: `color-mix(in oklch, currentColor 12%, transparent)` so the border follows the text colour of its context.
Costs: a11y 1.4.11 (control boundaries 3:1), forced-colours mode · effort S
Build: One border token per theme in alpha; leave control borders on their own measured token. Use the app's own tokens where they exist.
Verify: Place a bordered card on each surface token and on a brand-coloured section: the border reads as a darker or lighter shade of that surface, never as grey.
Sources: https://vercel.com/design/guidelines · https://jakub.kr/writing/details-that-make-interfaces-feel-better · https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors · research/02 M9.5 · loupe reels r1#4
Verified: 2026-12-20

### surface.image-edge-outline · Hairline outline on images
Tier: foundation · Grade: S · P2
Surfaces: image
Platforms: web, ios, android, desktop
Is: Images get an inset 1 px outline at about 10% black (white in dark mode), so light photos keep their edge on a light page.
Fit: Thumbnails, avatars, product shots and screenshots whose edges are near the page colour, in grids and lists where they otherwise bleed into the background. Jakub Krehel: "a `1px` black or white (depending on the mode) outline with `10%` opacity".
Avoid: Images already framed by a card edge or set on a contrasting background (loupe craft exempts them). Transparent PNG or SVG cut-outs, logos and illustrations: the outline draws a box around a shape. Full-bleed heroes. Forced-colours mode turns `outline-color` into a system colour, so the hairline becomes a hard line; use the pseudo-element form where that matters.
Fit-facts: dark_theme, p.purpose
Forms:
- outline [none]: `outline: 1px solid rgb(0 0 0 / 0.1); outline-offset: -1px`, white at 0.1 in dark mode (Jakub).
- pseudo-ring [none]: an `::after` over the image's wrapper with `box-shadow: inset 0 0 0 1px`, which forced-colours mode removes.
Costs: a11y none (decorative, static) · effort S
Build: Apply to photographic images only (a class or the image component's prop), not to every `img`.
Verify: A product image with a white background shows its edge on the page at 100% zoom, in both themes.
Sources: https://jakub.kr/writing/details-that-make-interfaces-feel-better · research/02 M9.6 · loupe craft "Interface details and micro-interactions"
Verified: 2026-12-20

### surface.hue-consistent-neutrals · Neutrals that follow the surface hue
Tier: foundation · Grade: C · P2
Surfaces: product.palette
Platforms: web, ios, android, desktop
Is: On a tinted surface, borders, shadows and secondary text are mixed toward that surface's hue instead of neutral grey or black.
Fit: Brand-coloured sections, tinted cards and warm or cool themes, where grey borders and black shadows look dirty. Vercel: "On non-neutral backgrounds, tint borders/shadows/text toward the same hue"; Josh Comeau: black shadows desaturate what they fall on; owner's list tints shadows toward the brand's dark hue (O28).
Avoid: Status and data colours: an error red or a chart series stays its own hue. Text after tinting until it is re-measured (1.4.3). Neutral products, where a tint reads as a colour cast. Tints bright or saturated enough to read as a glow (Josh).
Fit-facts: dark_theme, p.register
Forms:
- color-mix-neutrals [none]: `color-mix(in oklch, var(--surface) 20%, black)` and similar mixes for border and shadow colours per tinted section.
- relative-neutrals [none]: `oklch(from var(--surface) calc(l - 0.4) calc(c * 0.5) h)` derives neutrals from the surface in one rule.
Costs: a11y 1.4.3 and 1.4.11 (re-measure tinted text and boundaries) · effort S per section, M for a whole palette
Support: relative colour syntax newly available 2024-09-16 (Chrome 125, Firefox 128, Safari 18), checked 2026-12-20 on webstatus.dev; fallback: the color-mix form, which is widely available.
Build: Keep neutral roles as tokens (`--border`, `--shadow`, `--text-2`) and redefine them inside tinted scopes rather than per component. Use the app's own palette where it exists.
Verify: On every tinted section, border and shadow colours share the section's hue in OKLCH (within about 20°), and tinted text still passes 4.5:1.
Sources: https://vercel.com/design/guidelines · https://www.joshwcomeau.com/css/designing-shadows/ · research/02 M10.5 · research/01 O28
Verified: 2026-12-20

### surface.color-scheme · Declared colour scheme
Tier: foundation · Grade: V · P1
Surfaces: product.theme
Platforms: web
Is: The page declares `color-scheme` (a meta tag in the head and the CSS property on the root, following the active theme), so form controls, scrollbars, the canvas and system colours match the theme.
Fit: Every product with a dark theme or dark sections. Without it a dark page shows light scrollbars, white select popups and date pickers, and a white canvas before the CSS arrives; the meta tag lets the browser paint the background "immediately" (web.dev). It is also what `light-dark()` resolves against (MDN), so tokens built with `light-dark()` depend on it.
Avoid: Declaring a scheme the CSS does not style: `light dark` on a light-only page gives dark form controls and canvas to dark-mode users. Single-scheme brand pages, which declare their one scheme (`only light` also stops Chrome's Auto Dark Theme, per MDN). A manual theme toggle covered only by the meta tag, which states the default and not the user's choice.
Fit-facts: color_scheme, dark_theme, theme_color
Forms:
- meta-and-root [none]: `<meta name="color-scheme" content="light dark">` before the CSS, plus `:root { color-scheme: light dark }` and `light-dark()` tokens.
- toggle-aware [none]: with a theme switch, `[data-theme=dark] { color-scheme: dark }` and `[data-theme=light] { color-scheme: light }` on the root.
- single-scheme [none]: one-scheme pages declare `light` or `dark`, or `only light` to refuse forced darkening.
Costs: a11y 1.4.3 (the scheme does not fix custom colours: WebKit's default link blue is 2.23:1 on black, per web.dev) · effort S
Present-when: color_scheme=true
Absent-when: color_scheme=false
Build: Set explicit `background` and `color` on `select` and `option` for Windows dark mode (research/02 M10.3). Restyle default link and visited colours in the dark theme.
Verify: In the dark theme, scrollbars, select menus, date pickers and autofilled fields are dark, and a hard reload shows no white flash.
Sources: https://web.dev/articles/color-scheme · https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme · https://vercel.com/design/guidelines · research/02 M10.3 · research/03 X74
Verified: 2026-12-20

### surface.theme-color-chrome · Browser chrome matches the page
Tier: foundation · Grade: C · P1
Surfaces: product.meta
Platforms: web
Is: `<meta name="theme-color">` equals the page's top background in each colour scheme, so the browser bar and an installed app's title bar blend with the page.
Fit: Mobile web and installed PWAs whose header is not white. Vercel: set it "to align the browser's theme color with the page background"; Emil Kowalski goes further and steps it toward the scrim while a drawer opens, so the chrome does not stay bright over a dimmed page.
Avoid: Counting on it for iOS Safari: Ben Frain reports that iOS 26 Safari "dropped support for/broke `theme-color`" and tints its bars from the body background and from fixed elements such as open dialogs (WebKit bug 300965, since resolved; recheck on current iOS). There the real fix is the root or body background. Scripting it through every overlay: Emil's sync updates every 10 ms for 50 steps and "doesn't match the overlay transition when some frames are dropped"; keep it for products built around sheets. One static colour on a product with a dark theme.
Fit-facts: theme_color, color_scheme, dark_theme, p.traits
Forms:
- per-scheme [none]: two tags, `media="(prefers-color-scheme: light)"` and `media="(prefers-color-scheme: dark)"`, each equal to the header token.
- toggle-sync [none]: a manual theme switch rewrites the tag's `content`.
- scrim-sync [micro]: while a sheet opens, step the colour from the page background to the background blended with the scrim, on the sheet's curve (Emil).
Costs: a11y 2.3.3 (scrim sync moves with the sheet; skip it under reduced motion) · effort S, M for scrim sync · ignored by Firefox and reportedly by iOS 26 Safari
Support: meta theme-color limited (Chrome Android 92, Safari 15; no Firefox), checked 2026-12-20 on webstatus.dev; fallback: the browser's default chrome, and on iOS 26 Safari the body background colour.
Present-when: theme_color=true
Absent-when: theme_color=false
Build: Match the web manifest's `theme_color`, since the meta tag overrides it (Ben Frain). Use the header's colour token, not a literal.
Verify: In Chrome on Android, in both schemes, the address bar matches the header; on iOS Safari the bar tint matches the body background.
Sources: https://vercel.com/design/guidelines · https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/theme-color · https://emilkowal.ski/ui/building-a-drawer-component · https://benfrain.com/ios26-safari-theme-color-tab-tinting-with-fixed-position-elements/ · research/02 M10.4 · research/02 M5.11
Verified: 2026-12-20

### surface.overscroll-canvas-match · Overscroll area matches the edges
Tier: foundation · Grade: S · P2
Surfaces: product
Platforms: web
Is: The root background, which the browser paints past the page's edges during overscroll, is set to the header's colour at the top and the footer's at the bottom.
Fit: Pages with a coloured header or footer viewed with touch or a trackpad, where the bounce shows a white or body-coloured band (owner's list, O25). The CSS spec explains why: the root element's background "becomes the canvas background" and covers the entire canvas, and the body's background is used only when the root's is transparent.
Avoid: App-like desktop pages with page bounce turned off (scroll.desktop-bounce-off): no area is exposed. Header, footer and page sharing one colour. Short pages, where a root coloured like the header shows below the footer unless the body fills the viewport.
Fit-facts: dark_theme, sticky, p.input
Forms:
- static-root [none]: `html { background: var(--header-bg) }`, `body { background: var(--page-bg); min-height: 100dvh }`.
- scroll-switch [none]: a scroll-driven animation with `steps(1)` switches the root to the footer colour once the page leaves the top (owner); a discrete switch, no visible motion.
Costs: a11y none (no motion) · effort S
Support: scroll-driven animations newly available 2026-10-27 (Chrome 115, Firefox 159, Safari 26), checked 2026-12-20 on webstatus.dev; fallback: the static-root form.
Build: On iOS 26 Safari the root and body backgrounds also tint the browser bars (Ben Frain), so pick the root colour for the top of the page first.
Verify: On iOS Safari or a macOS trackpad, pull past the top and the bottom: the exposed area matches the header and the footer.
Sources: research/01 O25 · https://www.w3.org/TR/css-backgrounds-3/#special-backgrounds · https://benfrain.com/ios26-safari-theme-color-tab-tinting-with-fixed-position-elements/
Verified: 2026-12-20

### surface.contrast-color · Text colour from a runtime background
Tier: foundation · Grade: V · P2
Surfaces: product.dynamic-background
Platforms: web
Is: Text on a background chosen at runtime (user label colours, tenant themes, generated avatars) takes `color: contrast-color(bg)`, which resolves to black or white, whichever contrasts more.
Fit: User-picked tag and label colours, white-label theming and data-driven chips, where hand-written text colours per background go stale. Chrome's guide: "Don't hard-code separate text colors per state when the background is dynamic"; it aims at the 4.5:1 WCAG AA text target.
Avoid: Known, fixed backgrounds (Chrome: hard-code the contrasting colour). Text that must carry a hue, since it returns only black or white. `background-color` (Chrome: foreground only). Gradients and images, which have no single colour to test. Products that target AAA: on mid-tone backgrounds the better of black and white bottoms out near 4.6:1, which passes AA but not 7:1.
Fit-facts: p.traits, p.purpose
Forms:
- native-function [none]: a static `color` first, then `@supports (color: contrast-color(red)) { color: contrast-color(var(--bg)) }`.
- relative-colour-fallback [none]: a luminance flip in relative colour syntax, the guide's "highest-quality CSS-only fallback".
- palette-limit [none]: constrain the user palette on save so every choice passes with the chosen text colour.
Costs: a11y 1.4.3 (AA met; AAA not guaranteed), 1.4.11 for icons on the same background · effort S
Support: contrast-color() newly available 2026-04-10 (Chrome 147, Firefox 146, Safari 26), checked 2026-12-20 on webstatus.dev; fallback: the static colour outside `@supports`, or the relative-colour formula.
Build: Keep the background in one custom property per instance (`--chip-bg`) and derive text, icon and border colours from it.
Verify: For every colour in the user palette, the computed text colour on it measures at least 4.5:1.
Sources: https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/contrast-color · https://webkit.org/blog/17333/webkit-features-in-safari-26-0/ · research/02 M10.2
Verified: 2026-12-20

### surface.banding-avoidance · Glows and fades without banding
Tier: foundation · Grade: C · P2
Surfaces: surface.glow, surface.gradient
Platforms: web
Is: Glows and fades are drawn with radial gradients or background images, not by blurring a scaled filled shape or masking toward dark, so they render without visible steps.
Fit: Hero glows, spotlight effects and fades into dark backgrounds, above all in dark themes where low-contrast gradients show steps. Rauno: "Scaling and blurring filled rectangles will cause banding, use radial gradients instead"; Vercel: "Fading content to dark colors using css masks can cause banding."
Avoid: Glows that are themselves the decoration on the trend list (aurora and mesh backgrounds): the fix is removal, not a smoother gradient. Light themes with short, high-contrast gradients, which rarely band.
Fit-facts: dark_theme, p.register
Forms:
- radial-gradient [none]: `radial-gradient(in oklab, ...)` with several stops in place of a blurred shape.
- image-fade [none]: fades to dark as a `background-image` gradient rather than `mask-image`.
Costs: a11y none (static) · effort S · large `blur()` filters also cost paint
Build: Decorative glow layers also take `pointer-events: none` so they never catch clicks (Rauno). Use the app's colour tokens for the stops.
Verify: On an 8-bit display at full brightness in the dark theme, the glow or fade shows no concentric steps.
Sources: https://interfaces.rauno.me/ · https://vercel.com/design/guidelines · research/02 M10.6
Verified: 2026-12-20

### surface.press-elevation · Press sinks, hover lifts
Tier: feel · Grade: C · P2
Surfaces: button.filled, card.interactive
Platforms: web, desktop
Is: A filled button rests slightly raised and drops flat while pressed; a clickable card rises one elevation level under the pointer.
Fit: Products with a tactile or playful register, on primary buttons pressed a few times a session (owner's list, O30). Josh Comeau's pushable button snaps down in 34 ms on press and settles back over 600 ms, so the press reads at once and the release is felt.
Avoid: Flat design systems, where one raised control breaks the system. Frequent and constant controls (toolbars, list-row buttons) and keyboard-triggered presses, per the frequency gate. Card lift on touch, where hover sticks after a tap (gate it on `hover: hover`). Lifting cards that are not one click target. Animating the layered shadow (Josh: "probably a bad idea"). Running it together with feedback.press-scale on the same button.
Fit-facts: press_feedback, transition, count_in_container, hover_gated, p.register, p.frequency
Forms:
- sink [micro]: `:active` moves the face down 1 to 2 px and the shadow shrinks to the contact layer; press 34 ms (Josh) to 100 ms (NN/g's figure for simple feedback), release 150 ms to 600 ms (Josh).
- card-rise [micro]: under `@media (hover: hover)`, the card moves up 2 to 4 px and a larger shadow fades in.
- flat-press [none]: only the fill darkens on `:active`; the reduced-motion and frequency-gate fallback.
Costs: a11y 2.3.3 (reduced motion falls back to flat-press) · effort S
Conflicts: feedback.press-scale
Build: Move with `transform` only. Put each shadow state on a pseudo-element and cross-fade its `opacity` instead of transitioning `box-shadow`. Durations and easing from the app's motion tokens where they exist.
Verify: Pressing a filled button moves it down 2 px or less within 100 ms without shifting its neighbours, and with reduced motion only its colour changes.
Sources: research/01 O30 · research/02 counter-evidence "Conflicting numeric advice" · https://www.joshwcomeau.com/animation/3d-button/ · https://www.joshwcomeau.com/css/designing-shadows/
Verified: 2026-12-20

### surface.scroll-edge-shade · Shade under a sticky header only when content is beneath
Tier: feel · Grade: V · P1
Surfaces: header.sticky
Platforms: web
Is: A sticky header shows a short shade below it only once content has scrolled underneath, and none at the top of the page.
Fit: Sticky headers the same colour as the page, over long content: a permanent shadow claims depth when nothing is beneath, and no shadow loses the edge once content slides under. Owner's list (O31); Apple's layout guidance replaces solid bars with a "scroll edge effect to visually elevate controls above content"; Chrome's scroll-state queries ship a stuck-header example.
Avoid: Headers that already have their own background and border. Forced-colours mode (owner: keep it off there; draw a border instead). Native Apple apps, whose system bars already have the scroll edge effect. Anything scroll-driven beyond this shade, such as headers that resize or content that moves (NN/g on scrolljacking, research/02 counter-evidence). Translucent blurred headers over imagery, which is the glass trend.
Fit-facts: sticky, edge_shade, transition
Forms:
- scroll-timeline [micro]: an `::after` gradient below the header fades from opacity 0 to 1 with `animation-timeline: scroll()` over the first 2rem of scroll (Chrome's hints guide) to 4rem.
- stuck-query [micro]: `@container scroll-state(stuck: top)` on the sticky header, with a 150 to 200 ms opacity transition.
- hairline [none]: a 1 px border once stuck (an `IntersectionObserver` sentinel toggles a class), or always; the reduced-motion and unsupported fallback.
Costs: a11y 2.3.3 (opacity only; under reduced motion use hairline), forced-colours mode removes the shadow · effort S
Present-when: edge_shade=true
Absent-when: edge_shade=false
Support: scroll-driven animations newly available 2026-10-27 (Chrome 115, Firefox 159, Safari 26); container scroll-state queries limited (Chrome 144 per webstatus.dev, Chrome 133 per the Chrome blog); checked 2026-12-20 on webstatus.dev; fallback: the hairline form.
Build: Shade about 0.75rem tall, `rgb(0 0 0 / 0.15)` at the top fading out (the values Chrome's scrollability guide uses), `pointer-events: none`, hidden under `@media (forced-colors: active)` with a border in its place.
Verify: At scroll position 0 the header has no shade; after scrolling 50 px it does; with forced colours emulated a border shows instead.
Sources: research/01 O31 · https://developer.chrome.com/blog/css-scroll-state-queries · https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline/scroll · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/layout.json · research/02 M7.1
Verified: 2026-12-20

### surface.scrollability-hints · Edge hints only where more content is
Tier: feel · Grade: V · P2
Surfaces: scroller
Platforms: web
Is: Edge shadows or fades appear only on the sides of a scroll region that have more content, and disappear as each end is reached.
Fit: Inner scroll regions where the scrollbar is hidden or overlaid (macOS, mobile): chip rows, carousels, wide tables in narrow containers, dialog bodies. Chrome's guide builds them with scroll-state queries; the reel's masked edges show the failure of a hard-clipped row (r1#9).
Avoid: Page-level scrolling. Fades over content that must stay legible at the edge, such as tables, forms and long text, and scrollers bounded by fixed chrome like a dialog header or sticky table header: use a shadow there (Chrome's guide). A permanent fade at both ends, which signals more content where there is none (loupe craft). Controls that sit inside the faded zone. Hidden scrollbars with a faint hint: the hint is then the only cue and needs 3:1 (1.4.11).
Fit-facts: contained, count_in_container, p.input
Forms:
- edge-shadow [micro]: sticky `::before` and `::after` bands 0.75rem tall with a radial `rgb(0 0 0 / 0.15)`, shown by `scroll-state(scrollable: block-start)` and `block-end`, opacity transition 0.2 s (Chrome's guide).
- edge-fade [micro]: a `mask-image` whose edges are driven by registered custom properties on a scroll timeline, fade size about 3rem, with `scroll-padding` set to the same size.
- peek [none]: items sized so the next one is partly visible, no effect at all; also the reduced-motion form.
Costs: a11y 1.4.11 (3:1 when the scrollbar is hidden), 2.1.1 (the region scrolls by keyboard), 2.3.3 (opacity only) · effort S to M
Support: container scroll-state queries limited (Chrome 144); scroll-driven animations newly available 2026-10-27; checked 2026-12-20 on webstatus.dev; fallback: `background-attachment: local` cover gradients for scrollers with a solid background, or no hint when the scrollbar is visible (Chrome's guide).
Build: Keep the scrollbar visible where the platform shows one; the hint adds to it.
Verify: Scroll the region to each end: a hint shows only on the sides with more content, and none at the end reached.
Sources: https://developer.chrome.com/docs/modern-web-guidance/guides/ui-atoms/scrollability-affordance-hints · research/02 M7.2 · loupe reels r1#9
Verified: 2026-12-20

### surface.squircle-corners · Continuous corners
Tier: foundation · Grade: S · P2
Surfaces: card, surface.elevated
Platforms: web, ios
Requires: register!=utilitarian
Is: Large rounded surfaces use a continuous-curvature corner (a squircle) in place of a circular arc, so the edge has no visible point where the straight side meets the curve.
Fit: Large cards, sheets, app-icon-like tiles and media with radii big enough to show the join, in a product that sits beside native Apple UI or whose brand shape is the squircle (research/01 D7). A CSS radius joins a line to an arc, so curvature jumps at the join; Apple's `continuous` style is "continuous curvature rounded rect corners". MDN: `corner-shape` "specifies the shape of a box's corners, within the area specified by its border-radius", with `squircle` equal to `superellipse(2)`.
Avoid: Small radii (inputs, chips and buttons under about 12 px, our estimate), where the two shapes are within a pixel of each other. MDN and Apple document the shape; the advice to use it on large surfaces is the recording's. Pills and circles. A surface whose inner elements keep circular arcs: the nested curves stop being concentric (layout.concentric-radii). Treating it as identity: Firefox draws the plain arc, so the design has to stand without it. Utilitarian tools, where nobody is served by it. Faking it with an SVG mask or `clip-path` on many elements, which clips shadows and focus rings.
Fit-facts: p.register, p.platforms, count_in_container
Forms:
- corner-shape [none]: `border-radius` plus `corner-shape: squircle` on the large-radius tokens only.
- native-continuous [none]: SwiftUI `RoundedRectangle(cornerRadius:style: .continuous)`; system shapes already use it.
- round [none]: the circular arc everywhere; the right call under about 12 px and in utilitarian registers.
Costs: effort S · Firefox shows the arc
Support: limited (Chrome and Edge 139, Safari 27.3 from 2026-12-14; no Firefox), checked 2026-12-25 on webstatus.dev (corner-shape); fallback: the `border-radius` arc
Build: MDN: "If a border-radius is not applied to a container, or the border-radius resolves to 0, corner-shape will have no effect", so set it on the same token as the radius. A squircle looks tighter than an arc of the same radius, so raise the radius inside `@supports (corner-shape: squircle)` rather than for everyone. Apply to the outer shape and its nested children together.
Verify: In Chrome or Safari the large cards show no kink where the side meets the corner, and in Firefox the same cards render with the plain radius and nothing clipped.
Sources: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-shape · https://api.webstatus.dev/v1/features/corner-shape · https://developer.apple.com/tutorials/data/documentation/swiftui/roundedcornerstyle/continuous.json · research/01 D7
Verified: 2026-12-25

### surface.perceptual-interpolation · Gradients and tints mixed in a perceptual space
Tier: foundation · Grade: V · P2
Surfaces: surface.gradient
Platforms: web
Is: Gradients and colour mixes name a perceptual interpolation space (`in oklab` or `in oklch`), so the middle keeps its vibrance and steps of equal lightness look equal.
Fit: Gradients between two saturated hues that turn grey halfway, and tint or state scales built in HSL whose steps look uneven (research/01 D15#3, #4). Chrome calls the washed-out middle of an sRGB gradient the "dead zone" and lists for OKLab: "No hue shift like LAB. Perceptually consistent gradients."
Avoid: A gradient that is itself the trend look (aurora, mesh, gradient text): remove it, do not smooth it. `in oklch` between distant hues: interpolation travels round the hue arc (MDN: it "defaults to shorter hue"), so the middle shows hues that are in neither stop, and Chrome notes OKLCH is "easy to go out of gamut"; use `in oklab`, or name the hue path. Gradients whose stops are already `oklch()`, `oklab()` or `color()` values, which MDN says interpolate in Oklab by default. Gradients between two near neutrals or two steps of one hue, where the spaces agree. Brand gradients supplied as fixed assets. Choosing a palette: this block fixes how existing colours are mixed, not which colours.
Fit-facts: p.register, p.purpose
Forms:
- oklab-gradient [none]: `linear-gradient(in oklab, a, b)`: no grey middle and no hue detour; the default choice.
- oklch-gradient [none]: `in oklch` with `shorter hue` or `longer hue` stated, when the path through the hues between is wanted.
- oklch-steps [none]: tint, hover and state scales derived by stepping L at a fixed C and H, so equal steps look equal.
Costs: a11y 1.4.3 (re-measure text over the new gradient: the middle is now more saturated) · effort S
Build: Add the space to existing gradients; keep the stops. `color-mix(in oklab, …)` for hover and pressed tints. Check the result on a wide-gamut and an sRGB display. Pair with surface.banding-avoidance for long, low-contrast fades. Use the app's colour tokens for the stops.
Verify: The midpoint of each gradient is not visibly greyer than its ends, and text placed over it still meets its contrast level.
Sources: https://developer.chrome.com/docs/css-ui/access-colors-spaces · https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color-interpolation-method · https://api.webstatus.dev/v1/features/gradient-interpolation · research/01 D15#4
Verified: 2026-12-25

### surface.blend-product-photos · Product photos blended into tinted cards
Tier: feel · Grade: S · P2
Surfaces: image.product
Platforms: web
Is: A product photo shot on white is blended into a tinted card with `mix-blend-mode: multiply`, so its white background takes the card's colour and the box around the product disappears.
Fit: Catalogues and listings that place supplier photos with white backgrounds on cream, grey or coloured cards, where each photo shows as a white rectangle (research/01 D15#10). MDN on multiply: "a white layer leads to no change", so white pixels show the card and the product stays.
Avoid: Dark themes and dark cards: multiply only darkens, so the whole photo goes toward black. White or pale products, which vanish into the tint with their background. Photos with coloured or lifestyle backgrounds, and JPEGs whose background is off-white, which leave a faint rectangle. Saturated card colours, which tint the product itself and misstate its colour: a problem where people buy by colour. Images that already have transparency. It also "creates [a] stacking context" (MDN), which can change how overlays inside the card layer.
Fit-facts: dark_theme, p.purpose
Forms:
- multiply [none]: `mix-blend-mode: multiply` on the image over a light tinted card, light theme only.
- cutout [none]: transparent-background images from the image pipeline; the right fix when colour accuracy matters or a dark theme exists.
Costs: effort S · a pale product loses its edge against the card
Build: Scope to the light theme: `@media (prefers-color-scheme: light)` or the light theme selector. Keep the card tint near neutral and light. Leave the product page's main image unblended so its colour is true.
Verify: On a tinted card the photo shows no white rectangle, no white or pale product is in the blended set, and the dark theme shows the unblended image.
Sources: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mix-blend-mode · https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/blend-mode · research/01 D15#10
Verified: 2026-12-25

### surface.one-light · One light source, one shadow per height
Tier: foundation · Grade: C · P1
Surfaces: product.shadows
Platforms: web, android, desktop
Is: Every drop shadow in the product falls in the same direction, and each height (card, menu, dialog) has one shadow token (of one or more layers) whose offset and blur grow together.
Fit: Products where shadows were written per component, so a card is lit from one side, a menu from another and a dialog from below, and nothing looks like it shares a room (research/01 D1). Josh Comeau: "we should decide on a single light source for all elements on the page", and as elevation rises "the offset should increase, the blur radius should increase, and the shadow's opacity should decrease". Material 2: shadows "must be used consistently throughout your product", and "surfaces at higher elevations have larger shadows". How each shadow is built (layers, tint) is surface.layered-shadows; this block is the direction and the ladder.
Avoid: Dark themes, where shadows barely show and height is carried by lighter fills (surface.dark-rim-light). Native Apple targets, which separate layers with materials. A bar pinned to the bottom edge casting upward, which is a convention, not a second sun. Centred glows, focus rings, inset edges and hairlines, which have no direction to fix. Adding shadows to make the ladder complete: Material 3 uses shadows "only when required", and a flat product is already consistent.
Fit-facts: shadow_light, dark_theme, p.platforms
Forms:
- elevation-ladder [none]: three tokens, each one offset and one blur at twice the offset, light from straight above: for example `0 4px 8px`, `0 12px 24px`, `0 24px 48px` for card, menu and dialog (recording). These are the geometry only; colour and falling alpha come from surface.layered-shadows, since a bare `box-shadow` takes the text colour.
- shared-ratio [none]: light from an angle, with one x:y ratio on every shadow (Josh Comeau).
- layered [none]: each token built from several layers (surface.layered-shadows), all on the same axis.
Costs: a11y 1.4.11 (a shadow is not the only edge of a control; forced-colours mode removes it) · effort S
Present-when: shadow_light=one
Absent-when: shadow_light=mixed
Build: Name the tokens by height, not by component, and replace per-component `box-shadow` values with them. A surface that changes size keeps its shadow (Material 2: "its shadow should not change"); one that rises on hover or drag moves up one token. Use the app's own elevation tokens where they exist and correct the ones off the axis.
Verify: Open a card, a menu and a dialog together: every shadow falls the same way, and the higher the surface, the further and softer its shadow.
Sources: https://www.joshwcomeau.com/css/designing-shadows/ · https://m2.material.io/design/environment/light-shadows.html · https://m3.material.io/styles/elevation/overview · research/01 D1
Verified: 2026-12-25
