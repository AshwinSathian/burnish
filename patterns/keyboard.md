# Keyboard
Contents: kbd.command-palette, kbd.shortcut-hints, kbd.single-key-off-switch, kbd.layout-aware

### kbd.command-palette · Command palette
Tier: flow · Grade: C · P2
Surfaces: product
Platforms: web, desktop
Requires: input:keyboard, frequency>=daily
Is: One shortcut, the same on every screen, opens a searchable list of the product's actions and destinations, each row showing its own shortcut.
Fit: Tools with many actions and daily expert users: editors, developer tools, admin consoles, issue trackers. Superhuman: one shortcut everywhere, every command reachable, fuzzy matching with aliases, ranking, context, and shortcuts shown so people "learn the shortcut for next time." Retool: actions and content search in one surface, grouped by the product's own structure.
Avoid: Content sites, checkout, apps with fewer than about 15 actions (research/03 X14), touch-only products, occasional users. As the only route to any action: menus and buttons stay. A shortcut that collides with a browser binding the product's users rely on (Firefox uses Ctrl+K for web search).
Fit-facts: shortcuts, shortcut_help, p.frequency, p.input, p.audience
Forms:
- global-palette [none]: Cmd/Ctrl+K on every screen opens it instantly with no animation; the same keys or Escape close it and return focus where it was.
- palette-with-button [none]: also a visible search-or-command button in the header, so mouse users find it and learn the shortcut from its hint.
- scoped-first [none]: commands for the current object rank first, then global ones; only fully irrelevant commands are hidden (Superhuman).
Costs: a11y 2.1.1, 4.1.2 (APG combobox: DOM focus stays in the input, options via `aria-activedescendant`), 2.4.3 (focus returns on close) · effort M · one command registry shared with menus and the shortcut help
Build: A registry of {id, title, aliases, shortcut, when(context), run}. Fuzzy score over title and aliases; recent commands first on an empty query. Open on the keypress frame with no transition, because the keyboard path gets no animation (research/02 11.4). Arrow keys, Enter and Escape per the APG combobox.
Verify: From three different screens press Cmd/Ctrl+K: the palette opens at once, a misspelling or synonym finds the command, Enter runs it, Escape returns focus to where it was, and the row shows that command's shortcut.
Sources: https://blog.superhuman.com/how-to-build-a-remarkable-command-palette/ · https://retool.com/blog/designing-the-command-palette · https://www.w3.org/WAI/ARIA/apg/patterns/combobox/ · research/03 X14
Verified: 2026-12-20

### kbd.shortcut-hints · Shortcut hints where the action lives
Tier: flow · Grade: V · P1
Surfaces: product.shortcut
Platforms: web, desktop
Requires: input:keyboard
Is: Each action with a shortcut shows it where the action lives, in its tooltip and menu item, and ? opens the full list for the current page.
Fit: Any product that registers shortcuts. GitHub: "Typing ? on GitHub brings up a dialog box that lists the keyboard shortcuts available for that page." MDN: "Show the shortcut in menus and tooltips" and expose it with `aria-keyshortcuts`. Knock: bind shortcuts visually to their actions. Shortcuts nobody can find are unbuilt work.
Avoid: The wrong platform's notation (Knock: showing ⌘ to a Windows user loses credibility). Hint chips on touch layouts with no keyboard. ? firing while focus is in a text field. A hand-written help list that drifts from the real bindings.
Fit-facts: shortcuts, shortcut_help, shortcut, p.input
Forms:
- inline-hints [none]: `<kbd>` hints in tooltips and right-aligned in menu items, plus `aria-keyshortcuts` on the control.
- help-sheet [none]: ? opens a searchable dialog of shortcuts grouped by area, generated from the registry (Linear made theirs searchable).
- palette-hints [none]: command palette rows show each command's shortcut (kbd.command-palette).
Costs: a11y 2.1.4 (if any hint advertises a single-character shortcut), 4.1.2, 1.4.13 for tooltip hints · effort S · needs one shortcut registry driving handlers, hints and the help sheet
Present-when: shortcut_help=true
Absent-when: shortcut_help=false
Build: One registry feeds the key handler, the tooltips, the menus and the help sheet. Detect the platform for ⌘ versus Ctrl. Ignore ? inside inputs, textareas and contenteditable. `aria-keyshortcuts` lists the keys pressed, modifiers first (MDN).
Verify: With focus on the page body press ?: a list of this page's shortcuts opens; hover a button that has a shortcut: its tooltip shows the key in this platform's notation, and the button carries `aria-keyshortcuts`.
Sources: https://docs.github.com/en/get-started/accessibility/keyboard-shortcuts · https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-keyshortcuts · https://knock.app/blog/how-to-design-great-keyboard-shortcuts · https://linear.app/changelog/2021-03-25-keyboard-shortcuts-help · research/03 X15 · research/02 11.1
Verified: 2026-12-20

### kbd.single-key-off-switch · Single-key shortcuts can be turned off
Tier: flow · Grade: V · P2
Surfaces: product.shortcut
Platforms: web, desktop
Requires: input:keyboard
Is: Shortcuts made of single printable characters (j, k, "g then i") can be turned off or given a modifier in settings, and never fire while the person types.
Fit: Any product with single-character shortcuts: WCAG 2.1.4 (Level A) requires a way to turn them off, remap them, or limit them to when their component has focus. W3C: speech-input users trigger them with dictated words. GitHub offers a setting that turns off character-key shortcuts while keeping modifier ones.
Avoid: Adding single-key shortcuts at all to products with occasional users and text fields everywhere: use modifier shortcuts and this pattern is never needed. A global setting where every single-key shortcut is already scoped to a focused list or grid, which meets 2.1.4 on its own.
Fit-facts: shortcuts, shortcut, p.input, p.audience
Forms:
- settings-toggle [none]: an accessibility setting "Character key shortcuts" on or off, saved per account.
- remap [none]: each single-key shortcut can gain a modifier.
- focus-scoped [none]: single-key shortcuts act only while their list or grid has focus.
Costs: a11y 2.1.4 (Level A) · effort S
Build: In the handler, return early when the target is an input, textarea, select or contenteditable, when `event.isComposing` is true (IME input), or when the setting is off. Read the setting before registering handlers so a reload is not needed.
Verify: Turn the setting off and press j on the page body: nothing happens; turn it on and type j in a text field: the field gets a j and the selection does not move.
Sources: https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html · https://docs.github.com/en/get-started/accessibility/keyboard-shortcuts · research/03 X16
Verified: 2026-12-20

### kbd.layout-aware · Layout-aware shortcuts
Tier: flow · Grade: C · P2
Surfaces: product.shortcut
Platforms: web, desktop
Requires: input:keyboard
Is: Shortcuts work on non-QWERTY layouts and are shown with the platform's symbols and the key the person's own layout uses.
Fit: Products with international users and shortcuts beyond Cmd plus a letter. Vercel: "Internationalize keyboard shortcuts for non-QWERTY layouts" and show platform symbols. Linear remapped shortcuts that broke on non-US layouts. MDN: `KeyboardEvent.code` "isn't altered by keyboard layout", so a `KeyQ` binding is the A key on AZERTY.
Avoid: Positional controls (WASD movement, piano keys), which should use `code` on purpose (MDN). Internal tools on a single known layout. Punctuation shortcuts (`[`, `/`, `` ` ``) on products with many European users: those characters need AltGr or Shift on many layouts, and MDN notes numbers need Shift on a French keyboard.
Fit-facts: shortcuts, p.audience, p.platforms
Forms:
- match-by-key [none]: letter shortcuts match `event.key` (lower-cased) so the printed letter works on any layout; hints render from the same value.
- layout-map-labels [none]: positional shortcuts keep `event.code` and label themselves through `navigator.keyboard.getLayoutMap()` where it exists.
- letters-over-symbols [none]: rebind punctuation shortcuts to letters or offer a second binding.
Costs: a11y 2.1.4 still applies to single-character bindings · effort S
Support: keyboard-map limited (Chromium only), checked 2026-12-20 on webstatus.dev; fallback: show the US QWERTY key name
Build: Cmd/Ctrl combos match `event.key` (MDN example). On macOS, Option changes `event.key` (Option+K gives "˚"), so Alt/Option combos match `event.code` and display through the layout map. Hints use ⌘ ⌥ ⇧ ⌃ on macOS and Ctrl, Alt, Shift elsewhere.
Verify: Switch the OS layout to AZERTY and then German: every documented shortcut fires with the keys its hint shows, and hints read ⌘ ⌥ ⇧ on macOS and Ctrl Alt Shift on Windows.
Sources: https://vercel.com/design/guidelines · https://linear.app/changelog/2019-06-20-international-keyboard-shortcut-improvements · https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/code · https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-keyshortcuts · research/02 11.3
Verified: 2026-12-20
