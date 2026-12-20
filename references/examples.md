# Worked verdicts

Six verdicts as the reviewer should write them. Four come from RESEARCH.md §11 on the `tally` fixture; two from the eval fixtures. The redteam packet shows the first two.

## Adapt, flow: undo instead of confirm, inline

`undo.instead-of-confirm` on task delete (`s14`), form `undo-inline`, adapted.

- because: Task delete is the most repeated destructive action here and already soft-deletes, so the confirm dialog guards something that can be put back.
- adapted: Undo sits in the removed row's own slot for 8 s instead of a toast: this app has no message region, and adding one for this would be a second new thing.
- why_here: `p.frequency`, `s14.confirm`, `s14.restore_path`
- cost: status role on the restored row; focus returns to the row; effort M; risk: restore must keep list order.
- verify: Delete a task, press Undo within 8 s: the row is back at the same index and has focus.

## Reject, feel: selection glide on a keyboard-driven sidebar

`feedback.selection-glide` on the sidebar (`s3`), reason `frequency`.

- because: The sidebar is reached by `g` then a letter (`s3.shortcut`), so its trigger is keyboard and the gate allows no motion. The same pattern is adopted on the three-tab project view, which is switched by pointer a few times a session.

## Adopt, foundation: tabular numbers on two columns only

`type.tabular-nums` on the project table's hours and cost columns (`s22`), form `columns-only`.

- because: The columns right-align proportional digits and the totals row updates while the user edits, so widths jitter under the cursor.
- why_here: `s22.tabular`, `s22.live`
- adapted: on the two columns only, since Inter changes its numeral shapes under the feature and body text should not change.
- cost: none; effort S.
- verify: Edit an hours cell; no other digit in the column moves.

## Present: theme colour

`surface.theme-color-chrome` on `s0`, present, evidence `s0.theme_color`. Confirming a measured presence takes one line; do not re-argue it.

## Reject, signature: a flourish on a dense tool

`fl.magnetic-button` on the order ticket's submit (`s7`) in a utilitarian trading tool, reason `register`.

- because: Register is utilitarian, so the budget is zero; the submit button is pressed dozens of times an hour and must sit still under the pointer.

## Reject, better-removed: the dialog that should not exist

`motion.height-auto` on the "Are you sure?" panel that slides open before archiving (`s31`), reason `better-removed`.

- because: Archive is undoable from the archive view, so the confirming panel guards nothing; removing it is better than animating it, and `undo.instead-of-confirm` covers the safety.
