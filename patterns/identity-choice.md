# Identity and choice
Contents: identity.avatar-fallback, identity.avatar-group, choice.few-then-more, choice.one-primary, choice.progressive-disclosure

### identity.avatar-fallback · Initials on the person's own colour when there is no photo
Tier: foundation · Grade: V · P2
Surfaces: image.avatar
Platforms: web, ios, android, desktop
Requires: trait:multi-user
Is: A user with no photo is shown as one or two initials on a colour taken from a fixed set by a hash of their name or id, so the same person has the same colour everywhere.
Fit: Products where several people appear in one view (comments, assignees, members, presence) and most have no photo, so a row of identical grey silhouettes tells nobody apart (research/01 E7#1). Fluent's Avatar offers exactly this: "colorful: picks a color from a set of pre-defined colors, based on a hash of the name (or idForColor if provided)", with initials "displayed when there is no image (including while the image is loading)", at most two characters.
Avoid: Names with no usable initials: Fluent returns none for Arabic, CJK, Kana and Hangul names and for phone numbers, and falls back to the icon; do the same, not a Latin guess. A single-user product, or one where the only avatar is the signed-in user's. Views where many coloured discs would outshout the content: Fluent's own default is neutral grey. Colour as the only way to tell two people apart (WCAG 1.4.1); the name stays reachable.
Fit-facts: count_in_container, p.traits, p.audience
Forms:
- initials-hashed [none]: initials on one of a fixed set of colours (the reel uses eight) chosen by a hash of a stable id, with each pair checked for text contrast.
- initials-neutral [none]: initials on the neutral surface colour, where colour is already used for status or labels.
Costs: a11y 1.4.3 (initials on every colour in the set), 1.4.1, 1.1.1 (empty alt when the name is beside it; the name as alt when it stands alone) · effort S
Build: Hash the user id, not the display name, so a rename keeps the colour. Pick colours from the app's tokens and test the initials colour on each. Derive initials from the first and last word; when none can be derived, show the icon.
Verify: The same user has the same colour in every view and after a reload, a renamed user keeps it, and a name in a script without initials shows the icon.
Sources: https://raw.githubusercontent.com/microsoft/fluentui/master/packages/react-components/react-avatar/library/src/components/Avatar/Avatar.types.ts · https://raw.githubusercontent.com/microsoft/fluentui/master/packages/react-components/react-avatar/library/src/utils/getInitials.ts · https://primer.style/product/components/avatar/ · research/01 E7#1
Verified: 2026-12-27

### identity.avatar-group · Shape, stack and size rules for avatars
Tier: foundation · Grade: V · P2
Surfaces: image.avatar
Platforms: web, ios, android, desktop
Requires: trait:multi-user
Is: Avatars follow a few fixed rules: one shape for people and another for teams or bots, a capped stack that ends in a count, a status mark with a border in the surface colour, and sizes from a short scale.
Fit: Products that show people, teams and bots side by side, or member stacks on cards and headers. Primer: "Circle Avatars represent individual people" and "Square Avatars represent non-human entities, such as bots, AI agents, teams, or organizations"; Atlassian says the same and adds a hexagon for agents. Stacks are capped: Primer shows "a maximum of 4 Avatars", Atlassian five with the rest as "+N". Sizes come from a scale in every system read (Primer 16 to 64 on a 4 then 8 step; Polaris 20 to 40).
Avoid: Stacks of large avatars (Atlassian: stacks "should only be used with medium or small avatars"). A status dot on small avatars as the only signal: Fluent warns it is hard to perceive at 32 px, so pair it with text. Copying the reel's numbers as rules: 30% overlap, a 2 px ring, a dot a quarter of the width at the bottom right, sizes 24, 32, 40 and 64 and initials at 40% of the diameter are one author's values, and no design system read states them (Atlassian puts presence at the bottom left). A product with one kind of entity needs no shape rule.
Fit-facts: count_in_container, p.traits
Forms:
- shape-by-entity [none]: circles for people, rounded squares for teams, organisations, workspaces and bots.
- capped-stack [none]: at most four or five overlapped faces, each ringed in the surface colour so the edges read, then "+N" that opens the full list.
- status-mark [none]: a dot on the avatar's lower edge with the same ring, plus the status in text wherever there is room.
- size-scale [none]: three or four avatar sizes from the spacing scale, used by role (inline, row, header, profile).
Costs: a11y 1.4.11 (ring and dot against both neighbours), 1.4.1 (status not by colour alone), 2.1.1 (the +N opens from the keyboard) · effort S
Build: Draw the ring with an outline or box-shadow in the surface token so it follows the theme. The "+N" is a button that lists everyone. Take sizes from the app's existing scale before adding new ones.
Verify: A team and a person are told apart with the names hidden; a stack of nine shows the capped count and the "+N" lists all nine by keyboard; the status is readable in text somewhere on the same view.
Sources: https://primer.style/product/components/avatar/ · https://atlassian.design/components/avatar/usage · https://primer.style/product/components/avatar-stack/ · https://atlassian.design/components/avatar-group/usage · https://fluent2.microsoft.design/components/web/react/core/avatar/usage · research/01 E7#2 to #5
Verified: 2026-12-27

### choice.few-then-more · The few most-used choices, then a visible More
Tier: flow · Grade: V · P2
Surfaces: menu, sheet, tabs, nav
Platforms: web, ios, android, desktop
Is: A share sheet, action menu, toolbar or tab bar shows the handful of options most people use and puts the rest one visible step away.
Fit: A set of a dozen equal-looking actions or destinations where a few carry most of the use (research/01 E3#1, E10#2, E2#10). The platforms give counts: Material's navigation bar holds "three to five destinations"; Apple says "Avoid displaying more than four buttons in an action sheet" and, for a crowded toolbar, "Add a More menu to contain additional actions. Prioritize less important actions". NN/g: past five options "it's hard to fit them in a tab or navigation bar and still keep an optimum touch-target size".
Avoid: Main navigation on a wide screen: NN/g's test of 179 people found hidden navigation's discoverability "cut almost in half" and concludes "Do not use hidden navigation (such as hamburger icons) in desktop user interfaces". Overflow as the first resort: Apple warns the More tab "makes it harder for people to reach and notice content on tabs that are hidden", and says to add a More menu "only … if you really need it". Lists people find by a known order (alphabetical, numeric): they scan, they do not choose, and Hick's law does not describe scanning. A "most used" set that reorders itself between visits, which moves the targets people have learned. The reel's times (0.74 s for twelve, 0.46 s for four) are the output of the formula, not a measurement.
Fit-facts: count_in_container, p.frequency, p.platforms
Forms:
- primary-plus-more [none]: three to five choices shown, chosen from use or by the product's core verbs, and a labelled More that opens the full list.
- grouped-list [none]: every choice stays visible but in named groups, for sets too important to hide.
Costs: a11y 2.5.8 (targets stay full size), 3.2.3 (the shown set and its order do not change between screens), 4.1.2 (More has a name and an expanded state) · effort M · needs usage data or a judgement on which few
Conflicts: nav.recents-pins
Build: Pick the shown set once and keep its order fixed; let people pin their own where the product has saved preferences. More is a real button with a text label or accessible name, and everything behind it is reachable by keyboard.
Verify: The main surface shows five choices or fewer plus More; every choice that was there before is reachable in one further step; the shown set is identical on two visits.
Sources: https://m3.material.io/components/navigation-bar/guidelines · https://developer.apple.com/design/human-interface-guidelines/toolbars · https://developer.apple.com/design/human-interface-guidelines/tab-bars · https://developer.apple.com/design/human-interface-guidelines/action-sheets · https://www.nngroup.com/articles/hamburger-menus/ · https://www.nngroup.com/articles/mobile-navigation-patterns/ · research/01 E1#2, E3#1, E10#2
Verified: 2026-12-27

### choice.one-primary · One primary action per view
Tier: foundation · Grade: V · P2
Surfaces: button.cta, button.submit, card
Platforms: web, ios, android, desktop
Is: A view or section has one filled, high-emphasis button, the other actions step down to secondary and tertiary styles, and among peer options (plans, tiers) at most one is marked.
Fit: Screens where two or more buttons carry the primary style, or every plan card is "Popular", so nothing leads (research/01 E10#6, E2#13). The design systems agree: Primer, "Only use one primary Button on a page, whenever possible"; Carbon, "Primary button should only appear once per screen"; Atlassian, "Only include one primary button or call to action (CTA) in a page or area"; GOV.UK, "Avoid using multiple default buttons on a single page". Apple allows "one or two per view".
Avoid: Marking the option that costs the user most where the choices are genuinely equal: steering by prominence is how the FTC describes designs that "trick or manipulate consumers", and a paid option is never both highlighted and pre-selected. The destructive action as the primary one (Apple: "Don't assign the primary role to a button that performs a destructive action, even if that action is the most likely choice"). Difference by colour alone (WCAG 1.4.1): the standout also differs in weight, fill or label. Repeating rows, where each row's action is the same and none should outrank the others.
Fit-facts: count_in_container, p.register, p.core_verbs
Forms:
- one-filled [none]: one filled button per view; the rest outlined or text buttons, in the app's existing button styles.
- one-marked-option [none]: one option card set apart by border weight and a text label that says why (most chosen, current plan), with the claim true.
Costs: a11y 1.4.1, 1.4.11 (secondary buttons keep 3:1 against the surface) · effort S
Build: Name the view's core verb first; its button takes the primary style. Demote the others with the styles the app already has before inventing a new one. A label such as "Most popular" needs data behind it.
Verify: Count the primary-styled buttons on each view: one, or one per clearly separate section; with colour removed (greyscale) the primary is still the heaviest control.
Sources: https://primer.style/product/components/button/guidelines/ · https://carbondesignsystem.com/components/button/usage/ · https://atlassian.design/components/button/usage · https://design-system.service.gov.uk/components/button/ · https://developer.apple.com/design/human-interface-guidelines/buttons · https://www.ftc.gov/news-events/news/press-releases/2022/09/ftc-report-shows-rise-sophisticated-dark-patterns-designed-trick-trap-consumers · research/01 E1#13, E10#6
Verified: 2026-12-27

### choice.progressive-disclosure · Rare options one labelled step away
Tier: flow · Grade: V · P2
Surfaces: form, disclosure, product.settings
Platforms: web, ios, android, desktop
Is: A form or settings screen shows the options most people set and puts advanced or rare ones behind one control whose label says what it holds.
Fit: Long forms and settings pages where rarely changed options sit level with the ones everybody sets (research/01 E1#11). Nielsen: it "defers advanced or rarely used features to a secondary screen, making applications easier to learn and less error-prone", on two conditions: "You must get the right split between initial and secondary features" and "It must be obvious how users progress from the primary to the secondary disclosure levels". Apple: keep likely controls "always visible, with more advanced functionality hidden by default".
Avoid: Content most people need (GOV.UK: "Do not use the details component to hide information that the majority of your users will need"). A third level: "designs that go beyond 2 disclosure levels typically have low usability because users often get lost". Items people compare side by side, and steps that depend on each other. Any reliance on everyone opening it: GOV.UK has "evidence that some users avoid clicking the link to show more details". Error messages and required fields, which never sit inside a closed section.
Fit-facts: count_in_container, p.audience, p.frequency
Forms:
- labelled-disclosure [none]: one disclosure per view, labelled with its contents ("Advanced options", not "More"), closed by default and remembered once opened.
- secondary-screen [none]: the rare options on their own page or panel, linked from where they apply.
Costs: a11y 4.1.2 (expanded state), 1.3.1, 3.3.1 (a field with an error opens its section) · effort S · hidden options are found by fewer people
Conflicts: form.one-thing-per-page
Build: Split by how many people change each option, from usage data where it exists. Use `<details>` or a button with `aria-expanded`; keep the content searchable with `hidden="until-found"` (overlay.find-in-page-collapsed). Open the section on load when any value inside differs from its default.
Verify: A new user can finish the main task without opening the section; find-in-page for a hidden option's label opens it; a validation error inside a closed section opens it and takes focus.
Sources: https://www.nngroup.com/articles/progressive-disclosure/ · https://design-system.service.gov.uk/components/details/ · https://developer.apple.com/design/human-interface-guidelines/disclosure-controls · research/01 E1#11
Verified: 2026-12-27
