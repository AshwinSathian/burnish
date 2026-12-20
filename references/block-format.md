# Pattern block format

Every pattern in `patterns/*.md`, in `~/.config/burnish/patterns/*.md` and in a repo's `.burnish/patterns.md` is one block in this format. `burnish corpus check` enforces it; `burnish corpus add <file>` validates a block before saving it.

```markdown
### undo.instead-of-confirm · Undo instead of confirm
Tier: flow · Grade: R · P1
Surfaces: button.destructive
Platforms: web, ios, android
Requires: trait:mutations
Is: Routine destructive actions run at once and offer Undo; a dialog is kept for the irreversible.
Fit: Deletes and bulk edits that are common and reversible. NN/g: routine confirmations habituate into auto-clicking.
Avoid: Money, anything sent to another person, anything the server cannot restore.
Fit-facts: confirm, restore_path, count_in_container, p.frequency
Forms:
- undo-toast [none]: a message with Undo that stays until dismissed or acted on (WCAG 2.2.1).
- undo-inline [none]: Undo in the removed row's slot. Use where the app has no message region.
Costs: a11y 2.2.1, 4.1.3 (status role), focus returns to the restored item · effort M
Conflicts: gesture.hold-to-confirm
Present-when: restore_path=true and confirm=none
Absent-when: confirm=window.confirm or confirm=dialog
Build: Remove from the UI at once, hold the request or mark `deleted_at`, restore at the same index on Undo.
Verify: Delete an item and press Undo: it returns to the same position with focus.
Sources: https://www.nngroup.com/articles/confirmation-dialog/ · research/03 X1
Verified: 2026-12-20
```

## Fields

One field per line, `Name: value`, in any order after the heading. `Forms:` is followed by its list.

| Field | Required | Rule |
|---|---|---|
| heading | yes | `### <id> · <Name>`. The id is lowercase `family.slug` (`[a-z0-9-]` parts). Unique across all files of a layer |
| `Tier` | yes | `foundation`, `feel`, `flow` or `signature` |
| `Grade` | yes | `R` research with data quoted in the block; `V` platform vendor or standards guidance; `C` two or more independent practitioners; `S` one author; `T` trend; `LAW` legal requirement with the jurisdiction named; `J` reviewer judgement (off-catalogue only) |
| `P1` or `P2` | yes | On the Tier line. `P1` needs `Present-when` and `Absent-when` |
| `Surfaces` | yes | Comma list of surface kinds: a base (`button`) or `base.qualifier` (`button.destructive`). Bases are listed in `rules/facts.json` under `bases`. `product` or `product.<qualifier>` for a pattern with no single surface |
| `Platforms` | yes | Any of `web`, `ios`, `android`, `desktop` |
| `Requires` | no | Comma list, all must hold: `trait:<t>`, `input:<i>`, `platform:<p>`, `frequency>=<f>`, `register!=<r>`, `register=<r>`. Values are the profile's (see `references/profile-template.md`) |
| `Is` | yes | One sentence: what element, what changes, on what trigger |
| `Fit` | yes | When it is right, with the reason and its source |
| `Avoid` | yes | When it is wrong. Never empty |
| `Fit-facts` | yes | Comma list of fact keys from `rules/facts.json` and profile fields as `p.<field>`. A proposal's evidence must cite at least one of these |
| `Forms` | yes | One or more `- <name> [none|micro|large]: <text>`. `[micro]` is transform, opacity or clip on the control itself; `[large]` moves layout, crosses the screen or runs long. A block with any moving form also has a `[none]` form (what reduced motion and the frequency gate fall back to) |
| `Costs` | yes | Accessibility first (WCAG criteria by number, required when any form moves or the pattern uses a gesture, hover or timing), then `effort S`, `M` or `L`, then other costs |
| `Conflicts` | no | Comma list of pattern ids that fight this one on the same surface |
| `Present-when` | P1 | Expression over instance facts: `key=value`, `key!=value`, joined with ` and `, groups joined with ` or ` (and binds tighter) |
| `Absent-when` | P1 | Same syntax |
| `Support` | when needed | Required when the build uses a web feature that is not Baseline widely available: status, the date checked, the fallback. Example: `limited (Chromium only), checked 2026-12-20 on webstatus.dev; fallback: instant open` |
| `Build` | yes | How to build it. Numbers are ranges with the source of each end, or the app's own tokens |
| `Verify` | yes | One sentence a person or an agent can check after building it |
| `Sources` | yes | ` · `-separated. At least one `https://` URL that was opened, unless the pattern comes from the owner's sources (`research/01 …`, `owner list`) |
| `Verified` | yes | `YYYY-MM-DD`, the date the sources were opened |
| `Unverified` | no | What could not be confirmed. A block with this field is listed but never adopted |

Named products appear only as evidence of a reason, never as a look to copy.
