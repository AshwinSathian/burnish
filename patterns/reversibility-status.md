# Reversibility and system status
Contents: undo.instead-of-confirm, undo.tiered-guard, undo.soft-delete, status.recoverable-error, status.offline-queue, status.presence, status.conflict, status.activity-history

### undo.instead-of-confirm · Undo instead of confirm
Tier: flow · Grade: V · P1
Surfaces: button.destructive
Platforms: web, ios, android, desktop
Requires: trait:mutations
Is: Routine destructive actions run at once and offer an Undo that names the action; a dialog is kept for the irreversible.
Fit: Deletes, archives, removals and bulk edits that are common and reversible on the server. NN/g: "Do not use confirmation dialogs for routine actions"; people habituate and click through them. Raskin: "Never use a warning when you mean undo." Apple: name the result ("Undo Typing") and show it.
Avoid: Money movement, messages already delivered to other people, webhooks fired, permanent purges. In multi-user products, changes others see the instant they happen, unless the commit itself is delayed. Rare catastrophic deletes, which need a stronger guard (undo.tiered-guard). An Undo that lives only in an auto-dismissing toast: Primer does not recommend toasts and WCAG 2.2.1 applies when the toast is the only route.
Fit-facts: confirm, restore_path, count_in_container, p.frequency, p.traits
Forms:
- undo-message [none]: a status message "Deleted 'Q3 plan'. Undo" that stays until dismissed or replaced by the next action, announced through `role="status"`.
- undo-inline [none]: the removed row collapses to a one-line placeholder "Deleted · Undo" in its own slot. Use where the app has no message region.
- undo-shortcut [none]: Cmd/Ctrl+Z restores the last destructive action, and the Edit menu labels it "Undo Delete" (Apple).
Costs: a11y 2.2.1 (Undo must not vanish on a timer if it is the only route), 4.1.3 (status role), 2.4.3 (focus returns to the restored item) · effort M · needs a restorable delete or a delayed commit on the server
Conflicts: gesture.hold-to-confirm, gesture.slide-to-confirm
Present-when: confirm=none and restore_path=true
Absent-when: confirm=window.confirm or confirm=dialog or restore_path=false
Build: Remove the item from the UI at once, then either mark `deleted_at` or hold the request until the Undo window closes (flush it on page hide). Undo restores at the same index and scrolls it into view (Apple: "Show the results of an undo"). The message names the object. Keep Undo reachable after the message goes, through Cmd/Ctrl+Z or the Trash (undo.soft-delete).
Verify: Delete an item and press Undo: it returns to the same position, scrolled into view and focused, and a screen reader heard both "Deleted" and the restore.
Sources: https://www.nngroup.com/articles/confirmation-dialog/ · https://alistapart.com/article/neveruseawarning/ · https://developer.apple.com/tutorials/data/design/human-interface-guidelines/undo-and-redo.json · https://primer.style/accessibility/toasts/ · https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html · research/03 X1 · research/02 1.6 · loupe reel r6#12
Verified: 2026-12-20

### undo.tiered-guard · Guard strength by what is lost
Tier: flow · Grade: V · P2
Surfaces: button.destructive
Platforms: web, ios, android, desktop
Requires: trait:mutations
Is: The guard on a destructive action scales with what is lost: Undo for the reversible, a dialog naming object and outcome for the serious, typing the object's name for the catastrophic.
Fit: Products with both routine deletes and rare catastrophic ones (a workspace, repository, account or production database). NN/g: nonstandard confirmations "have to be reserved for the most dangerous and rare actions", and buttons name outcomes ("Delete file" / "Keep file"). GitHub asks for the repository name before deleting it.
Avoid: Type-to-confirm on routine deletes, which trains people to paste the name without reading. One shared confirm component wrapped around every destructive call regardless of severity. Yes/No or OK/Cancel labels. Products with no irreversible actions, where Undo alone covers everything.
Fit-facts: confirm, restore_path, p.traits
Forms:
- three-tier [none]: every destructive action is classed; tier 1 runs with Undo, tier 2 opens a dialog naming object and outcome with focus on the safe button, tier 3 also asks for the typed name.
- consequence-dialog [none]: the dialog lists what goes with it (members lose access, 14 dashboards deleted) and whether and for how long it can be restored (GitHub: some repositories within 90 days).
Costs: a11y 2.4.3 (focus moves into the dialog and back to the trigger), 3.3.4 (error prevention on legal and financial data), allow paste in the type-to-confirm field · effort S
Build: Keep a table of destructive actions with their tier, reviewed with the product owner. Dialog buttons are verbs with the object. The typed check compares trimmed, case-sensitive text and enables the action only on a match. Use the app's own dialog component.
Verify: List every destructive action and its guard: routine ones have Undo and no dialog, serious ones have an outcome-named dialog focused on the safe button, and only catastrophic ones ask for the typed name.
Sources: https://www.nngroup.com/articles/confirmation-dialog/ · https://docs.github.com/en/repositories/creating-and-managing-repositories/deleting-a-repository · research/03 X2
Verified: 2026-12-20

### undo.soft-delete · Trash with a restore window
Tier: flow · Grade: C · P2
Surfaces: button.destructive
Platforms: web, ios, android, desktop
Requires: trait:mutations
Is: Deleted items move to a Trash where they can be restored for a stated period before permanent deletion.
Fit: User-created records whose loss may be noticed days later: documents, files, projects, contacts. Google Drive deletes trashed files forever after 30 days; GitHub restores some deleted repositories within 90 days.
Avoid: Personal data the person asked to erase: GDPR Article 17 requires erasure "without undue delay", so offer "Delete permanently" and state the retention. High-volume ephemeral data (logs, notifications, drafts of drafts). Records under legal hold, which need the opposite rule. Restores that collide with a new item of the same unique name without handling it.
Fit-facts: restore_path, confirm, p.traits
Forms:
- trash-view [none]: a Trash or "Recently deleted" list with Restore and Delete permanently, showing the date each item will be purged.
- archive [none]: Archive instead of Delete where nothing should be lost, with Delete kept for real removal.
- undo-then-trash [none]: an immediate Undo message (undo.instead-of-confirm) plus the Trash for later recovery.
Costs: a11y none beyond the list's own · effort M · a `deleted_at` column and a filter on every query, a purge job, unique constraints that ignore trashed rows, storage
Build: `deleted_at` plus default scopes; a partial unique index over live rows only. Purge after N days, N from the product's policy (observed 30 days in Google Drive to 90 days in GitHub). Restore returns the item to its parent, or to the root if the parent is gone, and says so.
Verify: Delete a document, open Trash and restore it: it returns to its folder with its history, and before restore the Trash showed the date it would be permanently deleted.
Sources: https://support.google.com/drive/answer/2375102 · https://docs.github.com/en/repositories/creating-and-managing-repositories/deleting-a-repository · https://gdpr-info.eu/art-17-gdpr/ · research/03 X4
Verified: 2026-12-20

### status.recoverable-error · Recoverable error message
Tier: flow · Grade: V · P1
Surfaces: message.error
Platforms: web, ios, android, desktop
Is: An error message sits by its cause, says what happened and how to fix it in plain words, keeps the person's input, and offers Retry when the cause is transient.
Fit: Every error surface. NN/g: display it close to the source, offer constructive advice, preserve the input; "Generic messages such as 'An error occurred' lack context." GOV.UK: "explain what went wrong and how to fix it" and "Do not clear any form fields." WCAG 3.3.1 requires the error described in text.
Avoid: Generic strings ("Something went wrong", "This field is required": GOV.UK lists both as bad). Errors shown only in a toast that leaves. Cleared fields. Blaming the person. Raw codes as the message. Retry on errors that need a fix (validation, permission), which only loops. Silent automatic retries with no end.
Fit-facts: error_generic, error_retry, toast_errors, validates_on
Forms:
- field-error [none]: the message under the field with the input kept, plus an error summary at the top of the form linking to each field (GOV.UK).
- request-failure [none]: in the region that failed: what failed, whether the data was saved, and a Retry button; the rest of the page keeps working.
- offline-aware [none]: a network failure says the connection is the cause, not the server, and hands off to status.offline-queue where it exists.
Costs: a11y 3.3.1, 3.3.3 (suggest the fix), 4.1.3 (`role="alert"` for blocking errors, `status` for passive ones), 1.4.1 (not colour alone) · effort S per surface
Present-when: error_generic=false and error_retry=true
Absent-when: error_generic=true or error_retry=false
Build: Map error classes to messages: validation goes to the field; a 4xx with a known fix names the fix; 5xx and network say "Couldn't save your changes. Your text is still here." with Retry. Retries reuse an idempotency key. On submit, move focus to the error summary (GOV.UK). Write messages as what to do next, in the product's voice.
Verify: Block the save request in DevTools and submit: the input stays, a message beside the failed area names what failed and offers Retry, Retry succeeds once the block is lifted, and a screen reader announces the message.
Sources: https://www.nngroup.com/articles/error-message-guidelines/ · https://design-system.service.gov.uk/components/error-message/ · https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html · research/03 X6
Verified: 2026-12-20

### status.offline-queue · Offline state with queued writes
Tier: flow · Grade: V · P2
Surfaces: product
Platforms: web, ios, android, desktop
Requires: trait:mutations
Is: When the connection drops, the app says so, keeps working where it can, queues the person's writes locally and syncs them when the connection returns.
Fit: Mobile, field, travel and editing tools whose people lose connection mid-task. web.dev: tell people the state change as soon as possible and what they can still do, and "queue tasks that will be performed and synced when the connection has improved."
Avoid: Data where staleness is dangerous: trading, stock reservations, payments, seat booking; go read-only with a clear banner. Multi-user records where queued writes will often collide, unless status.conflict exists. Products whose every action needs the server (AI generation, live search): say offline and stop. State shown by colour or greying alone (web.dev).
Fit-facts: p.platforms, p.traits, p.input, p.frequency
Forms:
- banner-and-queue [none]: a persistent banner ("Offline. Changes will sync when you're back"), a pending marker on each unsynced item, and an outbox flushed on reconnect.
- read-only-offline [none]: cached content stays readable and write controls explain why they are unavailable (feedback.disabled-says-why).
- background-flush [none]: a service worker flushes the outbox after the tab closes, where Background Sync exists.
Costs: a11y 4.1.3 (announce offline and back online), 1.4.1 · effort L · conflict handling, storage quotas, idempotent replay
Support: background-sync limited (Chromium only), checked 2026-12-20 on webstatus.dev; fallback: flush the outbox on the `online` event and on next app load
Build: Outbox in IndexedDB with an idempotency key per write; replay in order; mark items pending until acknowledged. Treat `navigator.onLine` as a hint (true means a network interface exists, not that the server is reachable) and confirm with the failed request itself.
Verify: Set DevTools offline, make two edits and reload: the banner shows, both edits persist with pending markers, and going online syncs each once and clears the markers.
Sources: https://web.dev/articles/offline-ux-design-guidelines · https://www.figma.com/blog/how-figmas-multiplayer-technology-works/ · research/03 X8
Verified: 2026-12-20

### status.presence · Presence on shared objects
Tier: flow · Grade: C · P2
Surfaces: product.multi-user
Platforms: web, ios, android, desktop
Requires: trait:multi-user
Is: The product shows who else is viewing or editing the same object right now, as named avatars and, in canvases and documents, their cursors or selections.
Fit: Shared documents, boards, tickets and records edited by teams, where knowing someone is in the same place avoids duplicate work and collisions. Yjs "awareness" and Liveblocks "presence" both model this as temporary, unpersisted state for avatars, cursors and selections, cleared when a person disconnects.
Avoid: Single-user tools. Privacy-sensitive contexts (health, HR, dating) where being seen viewing leaks interest: offer a hide-me setting or skip it. Large audiences, where hundreds of avatars should become a count. Per-row avatars across long lists. Cursors whose names screen readers cannot reach.
Fit-facts: p.traits, p.audience, p.purpose
Forms:
- avatar-stack [none]: avatars of the people on this object, overflow as "+N", names on hover and focus and in an accessible list.
- live-cursors [micro]: named cursors and selection highlights in canvases and editors, smoothed between updates.
- field-indicator [none]: "Ana is editing" beside the field someone else has focused, in forms.
Costs: a11y 1.1.1 (avatars need names), 2.3.3 (moving cursors under reduced motion jump instead of glide) · effort L · realtime transport, throttled broadcasts, one person in two tabs shown once
Build: Presence on an ephemeral channel separate from document data. Throttle cursor broadcasts and interpolate on receive. Deduplicate a user across tabs. Mark people idle after inactivity rather than removing them. Avatar colours from the app's palette with names, not colour, as the identity.
Verify: Open the same record as two users in two browsers: each sees the other's named avatar within about a second, closing one removes it, and a screen reader can list who is present.
Sources: https://docs.yjs.dev/getting-started/adding-awareness · https://liveblocks.io/docs/products/sync/presence · research/03 X10
Verified: 2026-12-20

### status.conflict · Conflicting edits are caught and shown
Tier: flow · Grade: C · P2
Surfaces: form.shared
Platforms: web, ios, android, desktop
Requires: trait:multi-user
Is: A save is checked against the version it started from, and when someone else changed the record meanwhile, the person is told and shown both versions instead of silently overwriting or being overwritten.
Fit: Forms on shared records (tickets, CMS entries, team settings) and one person in two tabs. MDN: `If-Match` with an `ETag` makes the server answer 412 when the document "has been edited in-between", which prevents lost updates. Figma resolves real-time conflicts per property with server order, so a conflict on one property never wipes another.
Avoid: Real-time co-editing that merges continuously (CRDT or per-property last-writer-wins): a conflict dialog is wrong there; show presence instead. Fields where last write winning is harmless (a status toggle): a prompt is friction. Single-user, single-device data.
Fit-facts: p.traits, p.audience, p.frequency
Forms:
- stale-write-notice [none]: on 412 the person's edits stay, a message says who changed what and when, and each conflicting field offers keep mine or take theirs.
- field-merge [none]: changes to different fields merge automatically; the person is asked only about fields both changed.
- changed-elsewhere [none]: while editing, a notice says the record changed elsewhere, with a diff to review before saving.
Costs: a11y 3.3.1 (the conflict described in text), 4.1.3, 2.4.3 (focus moves to the notice) · effort M (version check and message) to L (merge) · version column or ETag on every writable record
Build: A version or `updatedAt` on the record, `If-Match` on PUT and PATCH, 412 handled by fetching the current version and diffing field by field against the person's base. Never discard the person's input.
Verify: Open a record in two tabs, save a change in one, then save a different change in the other: the second save is refused with both versions shown, and no typed input is lost.
Sources: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/412 · https://www.figma.com/blog/how-figmas-multiplayer-technology-works/ · research/03 X11
Verified: 2026-12-20

### status.activity-history · Activity and version history
Tier: flow · Grade: C · P2
Surfaces: product.records
Platforms: web, ios, android, desktop
Requires: trait:records
Is: A record or document shows who changed what and when, and lets a permitted person restore an earlier version.
Fit: Collaborative or regulated records where people ask who changed this: documents, configurations, permissions, financial entries. Google Docs shows who edited and lets you restore a version; GitHub's organisation audit log records actor, action, time and country for 180 days, filterable by each.
Avoid: Single-user throwaway data. High-churn signals (views, cursor moves) that bury meaningful changes. Showing other people's activity where roles forbid it. A restore that erases later history (Google warns that restoring a spreadsheet drops cell-level history): restore as a new version.
Fit-facts: restore_path, p.traits, p.audience
Forms:
- record-timeline [none]: a per-record list ("Ana changed Status from Open to Closed · 2 h ago") with absolute times on hover and filters by person and field.
- version-restore [none]: named and automatic versions with a diff; restoring creates a new version.
- audit-log [none]: an organisation-wide log filterable by actor, action and date, exportable.
Costs: a11y 1.3.1 (a real list with `<time datetime>`), 2.1.1 (diff and restore reachable by keyboard) · effort L · an append-only event table, retention policy, storage
Build: Append-only events {actor, action, target, before, after, at}. Restore writes a new event and a new version. Relative times with absolute values in `datetime`.
Verify: Edit a record twice as two users: the history lists both edits with actor, field, before and after values and time, and restoring the first version adds an entry rather than deleting the second.
Sources: https://support.google.com/docs/answer/190843 · https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization · research/03 X69
Verified: 2026-12-20

### status.auto-retry-countdown · Reconnects on its own, and says when
Tier: flow · Grade: S · P2
Surfaces: message.error
Platforms: web, ios, android, desktop
Is: When a connection or a background request fails for a passing reason, the product retries by itself with growing gaps, shows when the next try is and a Retry now control, and clears the message when it succeeds.
Fit: Live and long-lived surfaces (chat, feeds, dashboards, editors that sync) where a dropped connection today leaves a dead page or a permanent error that needs a reload (research/01 D11#9). web.dev: tell people the application's state and what they can still do during a network failure. Primer: do not conceal that something is wrong. For the timing, AWS: "The solution isn't to remove backoff. It's to add jitter"; Google Cloud retries 408, 429 and 5xx responses and network drops with exponential backoff and jitter.
Avoid: Errors that a retry cannot fix (validation, permission, not found): retrying only loops. Requests that are not idempotent: Google warns that retrying them "can lead to race conditions and other conflicts"; send an idempotency key or do not auto-retry. A banner for every blip: a connection that returns within a few seconds needs no message. A countdown that ticks in a live region, announcing every second. Retrying for ever with no cap and no manual control. No design system we opened specifies the countdown itself; the evidence for showing the seconds is the recording.
Fit-facts: error_retry, error_generic, toast_errors, p.frequency
Forms:
- countdown-banner [none]: "Connection lost. Retrying in 8 s" with Retry now, in a persistent region; replaced by a brief "Back online" and then removed.
- quiet-retry [none]: retries with no message for the first few seconds, then the banner; for connections that often recover at once.
- manual [none]: the error with a Retry button and no automatic attempts; for non-idempotent actions.
Costs: a11y 4.1.3 (announce the loss and the recovery once each; the countdown is not announced), 2.2.1 (nothing is lost while waiting), 2.2.2 (Retry now or dismiss stops the ticking countdown) · effort M
Build: Delays grow exponentially to a cap, each with random jitter (AWS found backoff without jitter "the clear loser"). Stop after a set number of tries and leave the manual control. Retry at once on the browser's `online` event and when the tab becomes visible. Keep what the person typed, and queue writes where status.offline-queue exists; its banner then carries the countdown, and the two are never shown together. The message follows status.recoverable-error: the connection is named as the cause.
Verify: Cut the network on a live screen: within a few seconds a message shows the next retry time and Retry now; restore the network and the message clears and the data refreshes without a reload.
Sources: https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/ · https://docs.cloud.google.com/storage/docs/retry-strategy · https://web.dev/articles/offline-ux-design-guidelines · https://primer.style/product/ui-patterns/degraded-experiences/ · research/01 D11#9
Verified: 2026-12-25
