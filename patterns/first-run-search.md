# First run and search

Contents: start.teaching-empty, start.sample-data, start.deferred-signup, start.contextual-tips, start.checklist, start.permission-priming, start.defaults-postpone, search.autocomplete, search.recents, search.scope, search.zero-results, search.typo-tolerance, search.settings

### start.teaching-empty · Teaching empty state
Tier: flow · Grade: V · P1
Surfaces: list.emptyable
Platforms: web, ios, android, desktop
Is: A list with no items says what will appear there and gives the one action that makes the first item, instead of rendering nothing or "No data".
Fit: Any list, inbox or dashboard panel the user fills by their own action. NN/g names three jobs for an empty state (system status, learnability through in-context tips, a direct pathway to filling it) and warns that "totally empty states cause confusion about how and whether the system is working". Carbon splits empties into no-data (first use: say what will be there and how to add it), user-action (after a search or filter) and error-management (data exists but cannot be shown).
Avoid: Lists that are only empty while loading: NN/g calls an early "No records" before the data arrives "particularly harmful", so show progress until the request settles. Lists emptied by a search or filter (that is search.zero-results, whose next step is to change the query, not create an item). Lists the user has no permission to add to: a create button they cannot use is a dead end; say why and who can. Dense expert tools with many small panels empty at once, where an illustration per panel is noise (Carbon: text only when space is limited, one primary action per screen).
Fit-facts: empty_state, count_in_container, load_ms, p.frequency, p.audience
Forms:
- first-use [none]: one sentence naming what will appear, then a primary button that opens the same create flow as the toolbar. Where several empties share a screen, the action drops to a tertiary button (Carbon).
- pull-tip [none]: for lists filled from elsewhere (favourites, pins, assigned to me), a line that teaches the gesture that fills it, such as "Star a project to pin it here" (NN/g's DataDog example). No button.
- cause-and-fix [none]: for permission, configuration or integration gaps, the reason in plain words without error codes, and the one step that fixes it or the person who can (Carbon error-management).
- text-only [none]: one line and an inline link, for side panels, tiles and table cells.
Costs: a11y 1.1.1 (an illustration is decorative, empty alt), 4.1.3 only if the state is announced, and then only after loading ends · effort S per surface
Present-when: empty_state=teaching
Absent-when: empty_state=text or empty_state=none
Build: Branch on "loaded and zero items", never on length alone. The empty state replaces the list chrome (Carbon: a table's headers and footer do not show). Copy names the object the product uses ("No invoices yet"), not "data". Reuse the app's existing create action and button styles; no new illustration set unless the product already has one.
Verify: With a fresh account and the list request held, progress shows; after it resolves empty, a sentence names what will appear and one control creates the first item.
Sources: https://www.nngroup.com/articles/empty-state-interface-design/ · https://carbondesignsystem.com/patterns/empty-states-pattern/ · research/03 X20
Verified: 2026-12-20

### start.sample-data · Removable sample data
Tier: flow · Grade: V · P2
Surfaces: product
Platforms: web, ios, android, desktop
Requires: trait:records
Is: A new workspace starts with labelled example records or a template choice, removable in one action, instead of a blank canvas.
Fit: Tools whose value only shows once data is present: dashboards, reports, project boards, CRMs, pipelines. Carbon lists starter content ("pre-built sample data or workflows") as a first-use alternative to a bare empty state; ServiceTitan's Anvil says it suits "features that store content" or generate templated content, should "demonstrate primary features", and users must be able to "delete and replace starter content".
Avoid: Regulated or financial records where a sample row could be mistaken for real, exported, billed or reported (keep samples in a separate demo space instead). Shared workspaces where one person's samples appear in teammates' views, notifications or counts. Editors where the blank page is the work and the user arrives with their own content (offer templates, not fake documents). Products whose first action imports real data in under a minute: samples delay the real thing.
Fit-facts: empty_state, p.purpose, p.audience, p.traits
Forms:
- removable-samples [none]: a few records marked "Sample" in text, with one "Remove sample data" action; once removed, the teaching empty state shows (Carbon's fallback rule).
- template-picker [none]: choose a starting structure on creation, with Blank as the first option, for tools where structure matters more than rows.
- demo-space [none]: a separate read-only workspace filled with examples, leaving the user's own workspace empty, for regulated or shared data.
Costs: a11y 1.4.1 (the sample marker is text, not only a tint) · effort M · samples must be excluded from billing, exports, analytics, search counts and notifications
Conflicts: start.teaching-empty
Build: An `is_sample` flag (or a separate demo workspace id) set when seeding, inside the workspace-creation transaction. Every aggregate, export and notification query excludes the flag. Removal is one call that deletes by the flag. Content shows the product's main verbs, written in the product's own domain, not lorem ipsum.
Verify: Create a workspace: samples are labelled; remove them in one action; no sample appears in an export or report and the list shows its teaching empty state.
Sources: https://carbondesignsystem.com/patterns/empty-states-pattern/ · https://anvil.servicetitan.com/docs/web/patterns/empty-states · research/03 X21
Verified: 2026-12-20

### start.deferred-signup · Use first, sign up when there is something to save
Tier: flow · Grade: V · P2
Surfaces: product.sign-up
Platforms: web, ios, android, desktop
Requires: trait:sign-up
Is: The core action works before an account exists, and sign-up is asked for at the moment there is something to save, share or buy.
Fit: Consumer tools, editors with a try-it surface, and shops. NN/g "rarely have seen users more annoyed" than at login walls, says a wall on first launch is worst because "there may be no next time", and recommends deferring login until the user is committed, guest use and guest checkout. Baymard's abandonment survey lists "the site wanted me to create an account" as a reason for 18% of checkout abandonment. Luke Wroblewski's gradual engagement: let people succeed in the first one or two interactions before asking for much.
Avoid: Products meaningless without identity (banking, health records, email, anything behind company SSO where accounts are provisioned). Free compute or hosting open to abuse (AI generation, file uploads): anonymous use needs rate limits or a bot check, or the gate stays. Collaborative spaces where anonymous edits cannot be attributed. Any build that cannot carry the anonymous work into the new account: asking late and then losing the work is worse than asking first.
Fit-facts: p.audience, p.purpose, p.core_verbs, p.traits
Forms:
- try-first [none]: the core verb works logged out; saving, sharing or exporting asks for an account and resumes the interrupted action afterwards.
- guest-checkout [none]: purchase without an account, offered at least as prominently as sign-in (NN/g: hiding the guest option makes users think an account is required).
- save-after [none]: after the transaction, offer to keep the details in an account with the fields already filled (NN/g's reciprocity point).
- local-first [none]: work is stored on the device; signing in only adds sync.
Costs: a11y 2.4.3 (focus moves into the save prompt and back to the resumed action) · effort M for guest checkout, L when anonymous state must migrate
Build: An anonymous session id or on-device store holds the work. Sign-up carries an intent (the pending action and its payload) through the auth redirect, merges anonymous records into the new user in one server transaction, then runs the pending action. Existing users who sign in mid-flow get the same merge.
Verify: Logged out, do the core action, then sign up from the save prompt: the work is in the new account and the interrupted action has completed.
Sources: https://www.nngroup.com/articles/login-walls/ · https://baymard.com/lists/cart-abandonment-rate · https://www.lukew.com/ff/entry.asp?1128 · research/03 X22
Verified: 2026-12-20

### start.contextual-tips · Tips at the point of use instead of a tour
Tier: flow · Grade: V · P2
Surfaces: product
Platforms: web, ios, android, desktop
Is: Help appears next to a feature when the user first reaches it and it becomes usable, one tip at a time, instead of a tutorial carousel on first launch.
Fit: Products with features a new user would not find or understand from the interface alone. NN/g: their research on deck-of-cards tutorials "showed that tutorials didn't improve task performance", and tips in context are "often more effective". Apple HIG: "consider providing a collection of context-specific tips instead of a single onboarding flow", display instructions "near that area", and "teach through interactivity".
Avoid: Simple products: NN/g says "avoid creating app onboarding whenever possible" and fix the UI first; a tip on an unclear control is a sign to relabel the control. Tips on screens experts use all day, where every tip is an interruption. More than one tip visible at once. Tips anchored over content the tip is about, or that block the control they describe. Products where the tip would repeat platform conventions (HIG: people "don't need to learn how to use the system or the device").
Fit-facts: p.audience, p.frequency, p.purpose, empty_state
Forms:
- inline-hint [none]: a line of text in the region it explains, often inside an empty state ("pull revelation"), gone once the user has used the feature.
- anchored-tip [micro]: a small popover beside the control on first arrival, with an opacity fade, dismissed by Escape or a close button.
- try-it [none]: a safe practice action on the real control (HIG: "safely test an action"), such as a sample item that can be acted on.
- skippable-tour [none]: only where a tour is unavoidable, a few cards with a visible Skip, never shown again after Skip, and findable later in Help or Settings (HIG, NN/g).
Costs: a11y 1.4.13 (dismissible without moving focus, stays while hovered), 2.4.3, 2.3.3 for the fade · effort S per tip, M for the dismissal store
Conflicts: start.checklist
Build: Trigger on first arrival at the feature when it is actionable, never at login. Store dismissals per user and tip id on the server so they hold across devices. A queue allows one tip per session. Use the app's own popover component and motion tokens; under reduced motion the tip appears without a fade.
Verify: With a fresh account, landing shows no tip; reaching the feature shows one; after dismissing and reloading on another device it stays gone and is listed in Help.
Sources: https://www.nngroup.com/articles/mobile-app-onboarding/ · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/onboarding.json · research/03 X23
Verified: 2026-12-20

### start.checklist · Setup checklist driven by real state
Tier: flow · Grade: V · P2
Surfaces: product.setup
Platforms: web, ios, android, desktop
Requires: trait:setup
Is: A short, dismissible list of setup steps with progress, where each step ticks itself when the product sees it done.
Fit: Products that need several pieces of configuration before they deliver value (connect a domain, add keys, invite a team, import data), most of which can be done in any order. Shopify documents a setup guide composition (progress line "0 out of 3 steps completed", expandable steps, collapse and dismiss) and its app guidance says steps should be "marked complete automatically", onboarding should be dismissible if not essential, merchants should be able to "complete the onboarding at a later time", and to "avoid more than five steps".
Avoid: Products with one core action and no setup (consumer apps): a checklist invents work. Two or fewer steps: do them inline. Steps that must happen in order (a wizard fits better). Any build where the product cannot observe completion: a self-ticked checklist lies. Never block the rest of the product behind it.
Fit-facts: p.audience, p.purpose, p.traits, empty_state
Forms:
- home-card [none]: a collapsible card at the top of the home screen with "n of m done", each step linking into the real screen where it is done.
- nav-progress [none]: a compact "Setup 2/5" entry in navigation, for products whose home is the work list.
- step-done [micro]: the step's check fills with a short opacity and scale change when the product detects completion; [none] fallback is the same state change without motion.
Costs: a11y 4.1.3 (progress change announced as status), 2.3.3 for the check animation · effort M · each step needs a query for its real state
Conflicts: start.contextual-tips
Build: Steps are computed from server state (domain verified, first key created, teammate joined), not stored as clicks. Three to five steps, Shopify's upper bound being five. Dismiss persists per workspace and the list stays reachable from Help or Settings. Steps deep-link into the real screens, not a copy of them inside the checklist.
Verify: Finish one step from its own screen without touching the checklist: the count rises; dismiss it, reload, and it stays dismissed but opens from Help.
Sources: https://shopify.dev/docs/api/app-home/patterns/compositions/setup-guide · https://shopify.dev/docs/apps/design/user-experience/onboarding · research/03 X24
Verified: 2026-12-20

### start.permission-priming · Ask for permissions in context
Tier: flow · Grade: V · P2
Surfaces: product.permission
Platforms: web, ios, android
Is: Notification, location, camera and similar permission prompts fire only from the action that needs them, optionally after the app's own explanation, never on load.
Fit: Any product that uses a gated capability for one feature. web.dev: "don't ask for permission as soon as the user opens your site"; ask when the benefit is obvious, and for messaging-style apps show an app-owned explainer first so a "no" there does not burn the real prompt, because once blocked "your web app can't ask for permission again". Apple HIG: request "when people first access the specific function", unless the app cannot work without it. MDN: request "in response to user interaction".
Avoid: Apps whose main function is the permission (a camera or map app): ask directly on first use of that function, a pre-prompt adds a step for nothing. Pre-prompt dialogs shown on load, which are the same failure with an extra screen. A "Not now" that comes back every session. Web push to iOS users in the browser tab: web notifications there need an installed home-screen web app, so the ask must follow installation.
Fit-facts: p.platforms, p.purpose, p.traits, p.audience
Forms:
- in-context-ask [none]: the native request runs inside the click of the control that needs it ("Notify me when it's back in stock").
- double-permission [none]: an app-owned explainer with the concrete benefit; the native prompt only runs on Yes, and No leaves the browser state untouched (web.dev).
- passive-toggle [none]: an off-by-default switch in Settings or a notifications panel that asks when turned on (web.dev).
- denied-recovery [none]: when the state is denied, the control explains how to re-enable it in browser or system settings instead of failing silently.
Costs: a11y 2.4.3 (focus into and out of the explainer) · effort S · browser gaps for notifications
Support: Notifications API limited (not in iOS Safari outside installed web apps), checked 2026-12-20 on webstatus.dev; fallback: email or an in-app inbox. Permissions API (`navigator.permissions.query`) is Baseline widely available.
Build: Find `Notification.requestPermission`, `getCurrentPosition`, `getUserMedia` and push subscription calls in mount effects or startup code and move each into the handler of the control that needs it. Read the current state with `navigator.permissions.query` to show the right control (ask, on, or how-to-re-enable). Record a declined explainer and do not show it again for a period the product picks.
Verify: Load the app fresh: no native prompt appears until the feature that needs it is used; after denying, the control explains how to re-enable it.
Sources: https://web.dev/articles/push-notifications-permissions-ux · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/onboarding.json · https://developer.mozilla.org/en-US/docs/Web/API/Notification/requestPermission_static · research/03 X25
Verified: 2026-12-20

### start.defaults-postpone · Defaults so setup can wait
Tier: flow · Grade: R · P2
Surfaces: product.setup
Platforms: web, ios, android, desktop
Requires: trait:setup
Is: Nonessential setup questions are removed, detected or given a sensible default, and asked later only when a feature needs the answer.
Fit: Any first-run flow that asks for preferences before the first use. Apple HIG: "Postpone nonessential setup flows or customization steps" and "provide reasonable default settings so most people can immediately start". Defaults are sticky: in the Cornell study NN/g cites, swapping the top two search results only dropped the top link's click share "from 42% to 34%", so whatever is preset is largely what people keep, which makes the choice of default the real design decision.
Avoid: Settings with no value right for most people (NN/g: prefill only "if you can determine it in advance"). Defaults that serve the vendor: the most expensive plan, marketing opt-ins, public visibility (NN/g: "you'll lose credibility"). Privacy, sharing and destructive settings, which default to the safe value whatever is most common. Information the product needs before it can work at all (a currency for an accounting ledger): ask, once, early.
Fit-facts: p.audience, p.purpose, p.traits, p.frequency
Forms:
- detect [none]: read what the platform already knows instead of asking: time zone, language, color scheme, region (HIG: "avoid using settings to ask for setup information you can get in other ways").
- default-and-skip [none]: preset the most common value and drop the question from onboarding; the setting lives in Settings.
- ask-at-first-need [none]: ask when the user first uses the feature that depends on the answer, with the default preselected.
Costs: a11y none beyond the forms that remain · effort S
Build: List every required input before first value. For each, choose delete, detect (`Intl.DateTimeFormat().resolvedOptions().timeZone`, `navigator.languages`, `prefers-color-scheme`), default (most common value from the product's own data), or defer. Show detected values where they matter so a wrong guess is easy to correct.
Verify: Count the required inputs between sign-up and the first use of the core verb before and after; each removed one is detected, defaulted or asked later.
Sources: https://www.nngroup.com/articles/the-power-of-defaults/ · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/onboarding.json · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/settings.json · research/03 X26
Verified: 2026-12-20

### search.autocomplete · Autocomplete with scoped suggestions
Tier: flow · Grade: R · P2
Surfaces: search
Platforms: web, ios, android, desktop
Is: Typing in search shows a short, keyboard-navigable list of query suggestions, with suggestions that narrow to a category styled apart from the rest.
Fit: Large catalogues, document stores and multi-entity apps where people do not know the exact name. Baymard's benchmark: autocomplete is on 80% of e-commerce sites but "only 19% of sites get all the implementation details right"; their rules are at most 10 suggestions on desktop and 4 to 8 on mobile, no scrollbar inside the list, scope suggestions in a distinct style, the untyped part of each suggestion emphasised, and arrow keys plus Return.
Avoid: Small sets (a few dozen items) that are faster to filter in place. Exact-identifier lookups (order numbers, hashes) where a suggestion list adds nothing. Suggestions drawn from other users' queries in private or sensitive data, which leak what colleagues searched. Backends slow enough that suggestions arrive after the user pressed Enter: a list that replaces what was submitted is worse than none.
Fit-facts: count_in_container, shortcut, state_in_url, p.input, p.audience
Forms:
- query-suggestions [none]: completions of the typed text, the completed part emphasised.
- scoped-suggestions [none]: one or two "in Invoices"-style rows that search within a category, styled apart.
- instant-results [none]: top matching records listed directly with type labels, opening the record on Enter, for app navigation rather than result pages.
Costs: a11y 4.1.2 (combobox, listbox and option roles), 2.1.1, 4.1.3 (suggestion count announced) · effort M
Build: The WAI-ARIA combobox with listbox popup: `aria-expanded`, `aria-controls`, `aria-activedescendant` with focus kept in the input, `aria-autocomplete="list"`; Down and Up move, Enter accepts, Escape closes. Cap at 10 desktop and 4 to 8 mobile (Baymard). Abort the previous request with `AbortController` on each keystroke so a slow reply never overwrites a newer one, and never let an arriving list change what Enter submits.
Verify: Type three letters, press Down twice and Enter: the second suggestion is searched, and a screen reader announces the options as they are reached.
Sources: https://baymard.com/blog/autocomplete-design · https://www.w3.org/WAI/ARIA/apg/patterns/combobox/ · research/03 X27
Verified: 2026-12-20

### search.recents · Recent searches with clear
Tier: flow · Grade: V · P2
Surfaces: search
Platforms: web, ios, android, desktop
Is: Focusing the empty search field lists the user's recent queries, each removable, with a way to clear them all.
Fit: Products where people repeat searches: catalogues, ticket and record systems, docs. Apple HIG: showing "recent searches before they start typing" helps people "search faster and type less", and "if you do show search history, provide a way for people to clear it".
Avoid: Shared or kiosk devices, and sensitive domains (health, legal, HR, personal finance), where HIG says to "take privacy into consideration before displaying search history"; default off there or keep it on the device only. Products where queries rarely repeat (one-off lookups). Search that is mostly a filter over the visible list, where the list is already the memory.
Fit-facts: p.frequency, p.audience, p.purpose, state_in_url
Forms:
- recents-on-focus [none]: a short list of recent queries when the field is focused and empty, each with a remove control and one Clear for all.
- recents-and-suggested [none]: recents first, then a few popular or saved searches under their own heading.
Costs: a11y 4.1.2 (same combobox semantics as suggestions), 2.1.1 (remove controls reachable by keyboard) · effort S · privacy: stored per user, never shared across accounts
Build: Store a short list per user (on the device for sensitive products), most recent first, deduplicated. Selecting a recent runs it with its original scope. Keep the list inside the same listbox as suggestions so keyboard handling is shared, within the overall cap of 10 desktop and 4 to 8 mobile items (Baymard).
Verify: Search twice, focus the empty field: both queries show; remove one and clear the other, then reload: none return.
Sources: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/searching.json · https://baymard.com/blog/autocomplete-design · research/03 X28
Verified: 2026-12-20

### search.scope · Search scope made explicit
Tier: flow · Grade: V · P2
Surfaces: search
Platforms: web, ios, android, desktop
Is: The search field says what it searches, and the user can narrow or widen the scope without retyping the query.
Fit: Products with several kinds of record (people, projects, files, messages) or nested containers. Apple HIG: "Clearly display the current scope of a search. Use a descriptive placeholder text, a scope bar, or a title", with Mail always naming the mailbox being searched. GitHub's search syntax shows the expert form: qualifiers such as `repo:` and `org:` typed into the query.
Avoid: Single-entity search, where a scope control is clutter. Scopes that silently hide results: a zero-result search inside a narrow scope must offer "search everywhere". More scopes than fit in one row (past about five, use filters on the results page). Qualifier syntax as the only way to scope for non-technical audiences.
Fit-facts: state_in_url, p.audience, p.input, count_in_container
Forms:
- placeholder-scope [none]: the placeholder names the scope ("Search invoices") and changes with it.
- scope-bar [none]: a segmented control under the field (All, People, Files), keeping the query when switched.
- tokens [none]: removable chips or typed qualifiers in the field for experts, each removable by Backspace.
- here-then-everywhere [none]: search defaults to the current container with one control to widen to everything.
Costs: a11y 2.1.1 (scope controls and tokens operable by keyboard), 2.5.3 (visible scope label in the accessible name) · effort S to M
Build: Put scope in the URL with the query (`?q=…&in=files`) so results can be shared and Back works. Scope changes rerun the query without clearing it. The search endpoint takes a type parameter rather than the client filtering one mixed list.
Verify: Search, switch scope: the query stays, the results and placeholder change, and the URL carries the scope.
Sources: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/searching.json · https://docs.github.com/en/search-github/github-code-search/understanding-github-code-search-syntax · research/03 X29
Verified: 2026-12-20

### search.zero-results · Zero-result recovery
Tier: flow · Grade: R · P2
Surfaces: search
Platforms: web, ios, android, desktop
Is: A search with no matches says so plainly and offers the next move: a corrected or broader query, removing the filters that excluded everything, or widening the scope.
Fit: Every search and filter UI. NN/g's three rules: make it obvious there are no results (in their eyetracking example the user never fixated on a small no-results line), offer a path forward, and do not joke. Baymard: "nearly 50% of sites fail to provide users with effective ways to recover from a search that yields no results"; if only one alternative query works, apply it and say so.
Avoid: Showing "No results" while the request is still running (NN/g: inaccurate empty messages are "particularly harmful"). Silent auto-correction of identifiers, codes and names, where the corrected match is a different record. Filler such as "popular items" in data and admin tools, where it reads as matches. Humour and illustrations of confused people (NN/g).
Fit-facts: empty_state, state_in_url, load_ms, p.purpose
Forms:
- corrected-query [none]: "No results for 'invoce'. Showing results for 'invoice'", with a link to search the original exactly (Baymard's auto-apply rule).
- relax-filters [none]: names each active filter that excluded results, each removable in one click, plus Clear all.
- widen-scope [none]: "Nothing in this project. Search all projects" with the count if cheap to get.
- create-it [none]: in tools where the user can make the missing thing, "Create 'Acme Ltd'" prefilled with the query.
Costs: a11y 4.1.3 (the result count, including zero, announced as status) · effort S to M
Build: Keep the query in the field. Distinguish loading, zero and error states in code. Ask the backend for a spelling suggestion and for counts with each filter removed; show only suggestions that return results. Log zero-result queries; they feed search.typo-tolerance aliases.
Verify: Search a misspelling of a real item and a nonsense string with a filter on: the first shows the corrected results with a way back, the second names the filter and removes it in one click.
Sources: https://www.nngroup.com/articles/search-no-results-serp/ · https://baymard.com/blog/no-results-page · research/03 X30
Verified: 2026-12-20

### search.typo-tolerance · Typo tolerance and aliases
Tier: flow · Grade: R · P2
Surfaces: search
Platforms: web, ios, android, desktop
Is: Search matches near-misses (a transposed, missing or extra letter) and known synonyms, ranking exact matches above corrected ones.
Fit: Product and catalogue search, command palettes and people search, wherever users type names they half-remember. Baymard: 69% of sites do not support autocomplete suggestions for slightly misspelled queries, and in testing misspelled queries were "frequently met with irrelevant autocomplete suggestions" or suggestions that vanished; mobile users had to "delete characters one-by-one". Superhuman's palette matches "opn" and "oepn" to Open and scores commands against aliases.
Avoid: Exact-identifier fields (order numbers, SKUs, hashes, code symbols), where a one-edit match is a different record. Very short tokens, where one edit matches much of the index. Lookups that reveal data by closeness (searching user emails). Domains where a near miss is a different thing (drug names, legal citations): suggest, never auto-apply.
Fit-facts: count_in_container, p.purpose, p.audience, p.core_verbs
Forms:
- fuzzy-rank [none]: edit-distance matching with exact matches first, then one-edit, then two-edit (Algolia's ranking).
- aliases [none]: a synonym table (alternative names users type for a feature or product), built from zero-result logs.
- did-you-mean [none]: a corrected suggestion inside autocomplete or on the zero-result page, applied only on selection.
Costs: a11y 4.1.3 when a correction is applied, it is stated in text · effort S for a client-side fuzzy matcher on small sets, M on the server
Build: Edit distance with a transposition counted as one edit ("micheal" is one from "Michael"), at most two per word (Algolia). Turn it off for numeric and code fields. Start the alias table from zero-result queries in search logs (Baymard: "careful monitoring of autocomplete query logs and search logs"). Superhuman's approach for palettes: score each command as the best match across its title and aliases, drop matches below a threshold.
Verify: Search a real item with two letters swapped: it is the first result; search an exact ID with one digit changed: nothing else is returned.
Sources: https://baymard.com/blog/offer-autocomplete-suggestions-for-misspellings · https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/ · https://blog.superhuman.com/how-to-build-a-remarkable-command-palette/ · research/03 X31
Verified: 2026-12-20

### search.settings · Searchable, linkable settings
Tier: flow · Grade: V · P2
Surfaces: product.settings
Platforms: web, ios, android, desktop
Is: Settings can be searched by name, description and synonym, each result shows where it lives, and every setting has its own link.
Fit: Products with many settings across several screens. Android's app guidance: "For complex or deep settings hierarchies, add search functionality", grouping at 15 or more settings. AOSP: results show "the title, subtext (if available), and the breadcrumb location of the setting". VS Code shows the expert end: filters (`@modified`, `@id:`), and a URL per setting (`vscode://settings/<id>`) that support docs can link to.
Avoid: Settings pages short enough to scan (under about 15 items). A large, badly grouped settings area, where search hides the problem: Apple HIG says "minimize the number of settings" and put task options "in the screens they affect", so cut and regroup first. Search that matches labels only, since people search for what a setting does, not what it is called.
Fit-facts: state_in_url, anchor_offset, p.audience, p.frequency
Forms:
- settings-filter [none]: a field at the top of Settings that filters in place, with each match showing its breadcrumb.
- deep-link [none]: each setting has an anchor or route; opening the link scrolls to it and marks it.
- global-results [none]: settings appear as results in the app's main search or command palette, opening the setting directly.
- modified-filter [none]: a filter for settings changed from their defaults, with reset per setting (VS Code), for expert tools.
Costs: a11y 4.1.3 (result count), 2.4.3 (focus moves to the linked setting) · effort S to M
Build: Index label, description, synonyms and breadcrumb path for every setting. Give each an id and route or `#anchor`; set `scroll-margin-top` to the sticky header's height so a linked setting is not hidden. Highlight the target briefly with the app's own selection color. Results with zero matches offer to search help.
Verify: Search for a word that is only in a setting's description: it appears with its breadcrumb; copy its link, open it in a new tab: the page scrolls to that setting with focus on it.
Sources: https://developer.android.com/design/ui/mobile/guides/patterns/settings · https://source.android.com/docs/core/settings/settings-guidelines · https://code.visualstudio.com/docs/configure/settings · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/settings.json · research/03 X32
Verified: 2026-12-20
