# burnish report: Dashboard · Signalhouse

Reviewed 2026-12-20 · 8 screen(s) · 164 surfaces · burnish 1

## Where it stands

*1 surface(s) were stated by the reviewer, not detected.*

Signalhouse is a calm, working podcast dashboard whose main gaps are silence when work is saved, fails or runs long: the episode editor autosaves with no status, the 12-minute transcription looks unstarted on return, and failures land in a toast or a subtitle that offers no retry. Fix those first, then the episodes table (load-more instead of infinite scroll, Back that restores it, rows that stay while searching, a sticky header), then the Producer (editable memory, episode-aware starters). The few motion changes remove the JS spring rather than add motion. Seven proposals were withdrawn as duplicates, rare surfaces or changes hosts would not notice.

Already there: 6 foundation, 2 feel, 10 flow, 0 signature.

First three moves: **form.field-sizing** (s61); **list.partial-update** (s52); **form.save-status** (s109).

## House rules

- **motion.** Signalhouse moves only occasional overlays (two dialogs, the toast), in CSS with an ease-out curve and no overshoot; no JS springs, nothing on navigation, tables or buttons. *(from p6, p7, r45, r51, r52, r57, r59)* Check this rule: p6, p7 fell in the refute pass.
- **feedback and messages.** Errors sit beside the control or region that failed and stay until the next attempt, with Retry when the cause is transient; toasts carry short confirmations only. *(from p21, p22, p9, r47)*
- **forms.** Autosaving fields show a save state in the editor chrome; explicit forms keep one submit and show their rules before the host types. *(from p11, p14, p3, r49)*
- **lists and data.** The episodes table keeps its rows on screen while it refreshes, loads more only when asked, and keeps its header in view; dashboard numbers state their period and comparison. *(from p10, p15, p16, p18, r57)* Check this rule: p15, p18 fell in the refute pass.
- **navigation and state.** Back returns to the exact list a host left; pages stay bfcache-eligible, and nothing on them needs no-store. *(from p20, p16, r59)*
- **loading.** Waits under a second show a quiet in-place placeholder; jobs over a minute say on return that they are running and when they will finish. *(from p17, r60, r46)*
- **keyboard.** The Producer composer sends on Enter and adds lines on Shift+Enter; show notes keep Enter as a newline and never submit. *(from p3, p12)* Check this rule: p12 fell in the refute pass.
- **emphasis.** Signalhouse is utilitarian: no signature flourishes, no raised or squishing buttons, and the AI Producer is labelled in words, not with a magic icon. *(from r45, r49, p13, p12)* Check this rule: p12 fell in the refute pass.

## Roadmap

### 1. Fields that grow with their content · adopt
- What: `form.field-sizing`, form `grow-capped` [none]
- Where: [public/assistant.html:22](public/assistant.html#L22) (u3 #msg)
- Because: Signalhouse's Producer composer is a one-row textarea (assistant.html:22), so a host pasting a guest bio or a paragraph of notes to rework sees one line at a time.
- Evidence: p.traits, p.platforms
- Cost: effort S; a11y: 1.4.4: cap max-block-size in rem; risk: on mobile the sticky composer must cap low so Send stays visible
- Grade: V · tier foundation · support: newly available (Chrome 123, Firefox 152, Safari 26.2; Baseline since 2026-06-16), checked 2026-12-20 on webstatus.dev; fallback: a fixed `r · refute: stands
- Verify: Paste five lines into the Producer box: it grows to the cap then scrolls; Send stays beside it at 390 px wide.

### 2. Only the list region updates on filter · adopt
- What: `list.partial-update`, form `dim-in-place` [micro]
- Where: [public/episodes.html:29](public/episodes.html#L29) (u2 #episodes)
- Because: Signalhouse's episode search empties the table on every keystroke pause (episodes.js reset() sets innerHTML to empty) and waits 500-1400 ms for results, so a host hunting a back-catalogue episode watches the table vanish; keeping the old rows dimmed with aria-busy holds the place.
- Evidence: s52.state_in_url, s56.load_ms, p.core_verbs
- Cost: effort S; a11y: aria-busy on the table; announce the new count via #count; risk: stale rows must not be clickable while pending (pointer-events none)
- Grade: S · tier feel · refute: stands
- Verify: Type 'fence' in Search episodes: the old rows stay at about 60% opacity until results arrive, then swap; the count line updates once.

### 3. Save status near what was saved · adopt
- What: `form.save-status`, form `document-status` [none]
- Where: [public/editor.html:13](public/editor.html#L13) (u5 #episode-form)
- Because: Signalhouse's episode editor autosaves title and show notes 800 ms after typing (editor.js:29-32) and says nothing, while the PUT takes up to 1.8 s and a failure is dropped silently; a host writing show notes before release cannot tell whether they were kept.
- Evidence: p.frequency, p.core_verbs, s0.toast_count
- Cost: effort S; a11y: 4.1.3: status in a polite live region, announced on Saved and on failure only; risk: low; reuse the existing .meta row
- Grade: V · tier flow · refute: stands
- Verify: Type in show notes: the meta row shows 'Saving…' then 'Saved'; stop the server and type: it shows 'Couldn't save · Retry' and keeps the text.

### 4. Long jobs run in the background and report back · adopt
- What: `load.long-job-survives`, form `inline-resume` [none]
- Where: [public/editor.html:26](public/editor.html#L26) (u5 #transcribe)
- Because: Signalhouse's Generate transcript starts a 12-minute job and says it carries on if the host leaves, but on return the editor shows 'No transcript yet' and an enabled Generate transcript button, so the host cannot tell the job is running and can start it again.
- Evidence: p.core_verbs, s0.toast_count, s118.pending_state
- Cost: effort M; a11y: status text in the existing role=status line; risk: needs a job status field on GET /api/episodes/:id
- Grade: V · tier flow · refute: stands
- Verify: Press Generate transcript, leave and reopen the episode: the line reads 'Transcribing, started 2 min ago, about 10 min left' and the button is disabled until done.

### 5. Recoverable error message · adopt
- What: `status.recoverable-error`, form `request-failure` [none]
- Where: u1 body
- Because: When Signalhouse's /api/dashboard call fails, the raw error lands in the 'Latest' subtitle while every tile keeps its dash and the tables stay empty, with no retry; the same one-line catch repeats on Episodes, Producer, Account and the editor.
- Evidence: s32.error_generic, s32.error_retry, p.traits
- Cost: effort S; a11y: 4.1.3: message in a role=status region; Retry is a real button; risk: low; one shared helper in app.js for all five pages
- Grade: V · tier flow · refute: stands
- Verify: Stop the server and open the dashboard: a message in the page says the show's stats could not load, with Retry; restart the server and press Retry: the dashboard fills without a reload.

### 6. A routing rule for feedback channels · adopt
- What: `overlay.message-routing`, form `inline-errors-only` [none]
- Where: u1 #toast
- Because: Signalhouse sends failures to a toast that leaves after 3.2 s (New episode on dashboard and Episodes, Generate transcript, Update plan), while its dialogs and password form already show errors inline; moving those four to the control that failed makes one rule for the whole app.
- Evidence: s0.toast_count, p.traits
- Cost: effort S; a11y: 4.1.3: inline errors in role=alert or status lines next to the control; risk: none
- Grade: V · tier flow · refute: stands
- Verify: Make each of New episode, Generate transcript and Update plan fail: each error appears beside its button and stays until the next attempt; success toasts are unchanged.

### 7. Paging model matched to the task · adapt
- What: `table.paging-model`, form `load-more` [none], adapted: Replace the IntersectionObserver infinite scroll with a 'Show more episodes' button under the table and a 'Showing 25 of 142' count in the existing #more line; focus moves to the first new row.
- Where: [public/episodes.html:29](public/episodes.html#L29) (u2 #episodes)
- Because: Signalhouse hosts open the episodes table to find a specific episode, the task NN/g says infinite scroll serves badly; with 142 episodes loading 25 at a time, find in page misses unloaded ones and Back lands at the top.
- Evidence: s52.state_in_url, s52.rows, p.core_verbs
- Cost: effort S; a11y: 2.4.3: focus to first new row; risk: low
- Grade: V · tier flow · refute: stands
- Verify: Open Episodes: 25 rows and 'Showing 25 of 142'; press Show more: 50 rows, focus on row 26, nothing loads on scroll alone.

### 8. Back restores position and state · adopt
- What: `nav.back-restores`, form `bfcache-eligible` [none]
- Where: product
- Because: Signalhouse serves every HTML page with Cache-Control: no-store (server.mjs), which keeps pages out of the back/forward cache, so going Back from an episode to the episodes table refetches from row 1 and drops the search; the pages hold no signed-in secrets that need no-store.
- Evidence: s52.state_in_url, p.traits, p.core_verbs
- Cost: effort S; a11y: none; risk: editor's pagehide keepalive save already fits bfcache; dashboard numbers may be a visit old
- Grade: R · tier flow · refute: stands
- Verify: In Chrome DevTools > Application > Back/forward cache, test Episodes: eligible; search 'fence', open a result, press Back: same rows, query and scroll.

### 9. Visible, editable memory · adopt
- What: `ai.memory-controls`, form `memory-manager` [none]
- Where: [public/assistant.html:20](public/assistant.html#L20) (u3 #ask)
- Because: Signalhouse's Producer saves facts from chat ('Noted. I'll remember that…') and greets Sam with them, but there is nowhere to see, fix or delete what it holds, and the show has two hosts whose preferences could bleed into each other's answers.
- Evidence: p.traits, p.audience, s0.toast_count
- Cost: effort M; a11y: list with labelled Edit and Delete buttons per item; risk: delete must remove the stored fact, not only hide it
- Grade: V · tier flow · refute: stands
- Verify: Tell Producer 'remember I prefer titles under five words'; open the memory list from the Producer page: the item is there, can be edited and deleted, and the next greeting no longer uses a deleted item.

## Off catalogue

### 1. The new-password field lists its rules (12+ characters, a number, a symbol, not  · adopt
- What: The new-password field lists its rules (12+ characters, a number, a symbol, not containing the product name) under the field before the first keystroke, each ticking as it is met.
- Where: [public/account.html:35](public/account.html#L35) (u4 #pw-form)
- Because: Signalhouse's Change password form shows no rules until the server rejects the submit with a long sentence of four requirements (server.mjs password check), so the host guesses, fails, rereads and retypes three fields.
- Evidence: s86.disabled_until_valid, p.audience
- Cost: effort S; a11y: 3.3.2: rules tied to the field with aria-describedby; state shown by text and icon, not colour; risk: client rules must match the server's four checks
- Grade: J · tier flow · refute: stands
- Verify: Open Account: the four rules show under New password before typing; typing 'harbour-lights-2026!' ticks each; the server never returns the requirements error for a password that ticks all four.

- Avoid when: Hiding rules until the server refuses; ticking marks that rely on colour alone; announcing every keystroke to screen readers.

## Already there

- `surface.color-scheme` on s0 (s0.color_scheme)
- `type.tabular-nums` on s24, s52, s97 (s24.tabular, s52.tabular, s97.tabular)
- `type.line-height-by-size` on s11 (p.register)
- `type.stable-weight` on s9 (s9.count_in_container)
- `overlay.find-in-page-collapsed` on s112 (s112.height_animated)
- `i18n.locale-format` on s16 (s16.tabular, p.audience)
- `feedback.instant-pending` on s33, s58, s74, s103, s118, s133, s148, s163 (s33.pending_state, s33.optimistic, s58.pending_state, s58.optimistic, s74.pending_state, s74.optimistic, s103.pending_state, s103.optimistic, s118.pending_state, s118.optimistic, s133.pending_state, s133.optimistic, s148.pending_state, s148.optimistic, s163.pending_state, s163.optimistic)
- `motion.stage-focus-dim` on s26 (p.platforms)
- `form.submit-stays-enabled` on s62, s85, s86 (s62.disabled_until_valid, s85.disabled_until_valid, s86.disabled_until_valid)
- `form.autocomplete-tokens` on s61, s79, s80, s81, s82, s83, s84, s107, s108, s122, s123, s137, s138, s152, s153 (s61.autocomplete_missing, s79.autocomplete_missing, s80.autocomplete_missing, s81.autocomplete_missing, s82.autocomplete_missing, s83.autocomplete_missing, s84.autocomplete_missing, s107.autocomplete_missing, s108.autocomplete_missing, s122.autocomplete_missing, s123.autocomplete_missing, s137.autocomplete_missing, s138.autocomplete_missing, s152.autocomplete_missing, s153.autocomplete_missing)
- `nav.real-links` on s9, s48, s63, s87, s110, s125, s140, s155 (s9.is_anchor, s48.is_anchor, s63.is_anchor, s87.is_anchor, s110.is_anchor, s125.is_anchor, s140.is_anchor, s155.is_anchor)
- `search.scope` on s47 (p.audience)
- `form.autosave-vs-explicit` on s85 (s103.pending_state, p.platforms)
- `form.paste-friendly` on s82 (s82.autocomplete_missing)
- `form.textarea-submit` on s61 (p.input)
- `table.mobile-labels` on s52 (s52.rows, p.platforms)
- `viz.length-position` on s164 (p.purpose)
- `overlay.back-closes` on s25 (p.platforms)

## Considered and rejected

**register**
- `type.hierarchy-roles` on s11: Signalhouse is a dense dashboard of tables and stat cards; it already uses three steps (h1 1.6rem, h2 1.1rem, body 15px, app.css) and the screenshots read in order, so a bigger scale would only cost rows.
- `feedback.shake-on-error` on s82: Signalhouse is a utilitarian account page; the password form already shows a text error in a role=alert line, and its failures span several fields (mismatch, rules), where a shake on one field misleads.
- `surface.press-elevation` on s1: Signalhouse is a flat, bordered utilitarian dashboard with no raised controls; one raised button would break that system.
- `layout.actions-on-tab` on s0: Signalhouse's dashboard has many cards and its page actions sit in a plain header row beside the title, which is what a utilitarian tool expects.

**no-surface**
- `type.tracking-by-size` on s11: Signalhouse's largest heading is 1.6rem (about 26 px) in the system face and there are no uppercase labels, so neither form has a target.
- `list.no-dead-zones` on s23: Signalhouse's guest and scheduled lists are read-only rows (names and status pills), so there are no hit targets with gaps between them.
- `feedback.confirm-on-control` on s59: In Signalhouse's Producer chat the reply appearing in the thread is the confirmation.
- `feedback.selection-glide` on s9: Signalhouse's top nav items are full page loads (multi-page app), so there is no single indicator that could slide between them.
- `overlay.speed-dial` on s1: Signalhouse has one create kind (an episode); New episode is already a labelled button.
- `list.swipe-actions` on s23: Signalhouse's guest and scheduled lists have no per-row actions to swipe to.
- `start.sample-data` on s0: Signalhouse opens on a show with 142 real episodes, guests and stats; there is no blank workspace to seed.
- `form.smart-defaults` on s109: Signalhouse's episode editor has free-text title and notes only; the field with a predictable answer is the release date in the Schedule dialog, which is not among these forms.
- `form.textarea-submit` on s108: Signalhouse's show-notes field autosaves and has no submit, so Enter must stay a newline.
- `ai.citations` on s71: Signalhouse's Producer has no retrieval behind its answers (server.mjs reply()), so citations would be invented.

**cost-exceeds-gain**
- `type.three-text-levels` on s93: Signalhouse uses --text and --muted consistently for labels against metadata (stat captions, episode meta); there is no third tier of text that competes, so a tertiary token adds nothing.
- `type.text-box-trim` on s1: Signalhouse buttons and status pills use the system UI face, whose labels sit centred in the screenshots; trimming would fix nothing a host would see.
- `overlay.invoker-commands` on s26: The Schedule release dialog in Signalhouse needs its draft-episode list from /api/dashboard before it is useful, and both dialogs already open with one line of script; declarative opening buys nothing a host would notice.
- `surface.alpha-borders` on s19: Signalhouse cards sit on one background per theme and --line is already redefined for dark mode, so the opaque border never sits over a tint where it would look pasted on.
- `feedback.press-scale` on s1: Every Signalhouse action button already disables the moment it is pressed (instant pending measured on New episode, Send, Change password, Generate transcript), so a scale adds a second acknowledgement to a utilitarian tool.
- `motion.softer-exits` on s30: Signalhouse's toast is one short line; once motion.css-springs moves it to a plain CSS transition, a separately tuned exit is a difference hosts would not notice.
- `motion.height-auto` on s112: Signalhouse's transcript disclosure holds about 260 timestamped lines, so animating to its natural height would be a long slide pushing nothing below it; opening instantly is right.
- `list.sort-rows-travel` on s24: Signalhouse's listeners-by-country table has 12 rows and the sort buttons sit in the thead outside the rebuilt tbody, so focus survives; rows travelling would be motion in a utilitarian stats card.
- `load.skeleton-layout-true` on s31: Signalhouse's page loads come back in 200-700 ms (server.mjs waits), under the 1 s floor, and the dashboard already holds its layout with dash placeholders in each stat card; a skeleton would flash.
- `start.contextual-tips` on s0: Signalhouse has four labelled pages and plainly named buttons; nothing on them needs a tip that a label does not already give.
- `search.autocomplete` on s47: Signalhouse's episode search already filters the table in place across 142 episodes the hosts made themselves; a suggestion list would duplicate the results below it.
- `search.zero-results` on s47: Signalhouse already says 'No episodes match your search.' only after the request returns, and with one scope and no filters there is nothing to relax.
- `form.focus-first-error` on s86: Signalhouse's password card is three fields with one role=alert error line above them, all in view at once; moving focus adds nothing there.
- `ai.uncertainty` on s71: Signalhouse's Producer writes titles, intros and show-note drafts, low-stakes creative output the host edits before use, where hedges carry no meaning.
- `table.saved-views` on s52: Signalhouse's episodes table has one search box and no other filters or sort, so there is no view worth naming.
- `table.columns-persisted` on s52: Signalhouse's episodes table has six fixed columns that already drop to three on phones (hide-sm).
- `table.virtualise-findable` on s52: Signalhouse's episodes table tops out at 142 short rows, well inside what the browser renders fast.
- `load.wait-ladder` on s31: Signalhouse's page loads finish in 200-700 ms and show a quiet 'Loading…' or dash in place, which is the under-1 s rung; the one long wait, transcription, is handled by load.long-job-survives.
- `load.stale-while-revalidate` on s31: Signalhouse's dashboard comes back in 250-450 ms with layout held by placeholders; caching it would save under half a second on a page opened a few times a week.
- `nav.url-as-state` on s52: Signalhouse's only view state is the episode search text; once Back restores the page (nav.back-restores), keeping it in the URL adds little for two hosts who do not share search links.
- `nav.recents-pins` on s0: Signalhouse has four nav items and the episodes table and dashboard already list the newest episodes first, which is where the hosts' recent work is.
- `status.offline-queue` on s0: Signalhouse is a desk-side hosting dashboard whose writes (invites, schedules, transcripts, Producer) need the server; the one offline risk, unsaved show notes, is covered by form.save-status saying 'Couldn't save' and keeping the text.

**evidence-thin**
- `type.balance-pretty` on s11: Every Signalhouse heading is a one- or two-word single line (Dashboard, Guests, Plan), so balance changes nothing visible on these screens.
- `search.typo-tolerance` on s47: Signalhouse hosts search their own episode titles and numbers; nothing in the app suggests misspelled lookups fail them, and number search must stay exact.
- `status.conflict` on s109: Signalhouse shows one signed-in host (Sam Okoro) and no co-host accounts or presence, so concurrent edits to one episode have no evidence yet; revisit if Priya gets her own login.

**native-does-it**
- `layout.safe-areas` on s0: Signalhouse pages do not set viewport-fit=cover, so the browser already keeps the Producer composer and toast out of the notch area.
- `feedback.confirm-on-control` on s75: Signalhouse's Update plan already rewrites the plan summary right above the button (account.js summary()), so the result is visible where the host looks.
- `ai.regenerate-branch` on s71: Signalhouse's Producer thread is append-only: asking for titles again adds a new reply and earlier ideas stay above it, so nothing is overwritten.

**conflict**
- `form.field-sizing` on s108: Signalhouse's show-notes field is already a 14-row long-form box with vertical resize; growing it would push Generate transcript and the transcript down as notes get long.
- `feedback.anti-flicker-guard` on s56: Signalhouse's one load that straddles the window is episode search (500-1400 ms); list.partial-update below keeps the old rows dimmed there, which replaces a delayed indicator.
- `overlay.dialog-light-dismiss` on s26: Both Signalhouse dialogs hold typed input (guest name and email, release date), so a stray backdrop click would discard it.
- `overlay.sheet-detents` on s25: Signalhouse's sheet is the full-screen navigation menu on phones; detents and dragging fit contextual tasks, not a menu people navigate from.
- `overlay.search-expand` on s47: Finding an episode is a Signalhouse core verb, so the always-visible search field it has is the right form.
- `search.recents` on s47: Signalhouse's episode search is a filter over the visible table, which is already the memory; hosts rarely repeat a search for their own episode.
- `form.validation-timing` on s86: Signalhouse's password form has strict rules the host builds toward, where blur timing is wrong; the off-catalogue rules-shown-up-front row below covers it.
- `table.inline-edit` on s52: Signalhouse edits an episode's title and notes together on the autosaving editor page; a second edit path in the table would split that.
- `load.optimistic` on s33: Signalhouse's mutations are creates, invites, plan and password changes and job starts, the kinds that must not show a false done; none is a high-frequency toggle.

**frequency**
- `nav.cross-document-transitions` on s0: Signalhouse hosts hop between Episodes and the editor many times a session, and the gate leaves frequent navigation instant; the header flash there comes from app.js injecting the top bar at load, which a transition would only mask.

**withdrawn**
- `layout.input-capability-queries` on s0: Names Signalhouse's seven ungated hover rules and the row tint on its tables.
- `surface.theme-color-chrome` on s0: Specific to the ink top bar.
- `nav.prerender-on-intent` on s0: Names the editor's API wait.
- `feedback.confirm-on-control` on s76: Names the Account password card.
- `motion.top-layer-enter-exit` on s27: Same as p7.
- `overlay.toast-stack` on s115: Names the editor's transcribe failure.
- `viz.table-access` on s164: Names the bars' aria-label.

**refuted**
- `motion.css-springs` on s0: The toast spring in anim.js is near-critically damped (only a few percent overshoot) and already skips to the end state under reduced motion, so replacing it with a bezier changes nothing a podcaster would notice; it is code cleanup, not a user-facing upgrade.
- `motion.top-layer-enter-exit` on s26: openDialog already scales the occasional Schedule and Invite dialogs in, so the only visible gain is an exit fade on a rarely opened dialog (and it is instant in Firefox anyway), which is polish on something that already works.
- `ai.prompt-suggestions` on s71: The thread is never empty (Producer greets by name and asks what to work on), the subtitle and placeholder already list titles, notes, intro ideas and guest prep, and the default reply repeats them, so the product already teaches what it can do.
- `table.frozen-header-id` on s52: The cells label themselves (dates, 'NN min', comma-grouped downloads beside a short episode number, Draft/Published pills), so losing the header while scrolling costs almost nothing, and the overflow-x .table-wrap would also stop a vertical sticky header from pinning to the viewport.
- `viz.comparison-context` on s16: The downloads tile already names its period ('last 30 days') and shows the daily trend in bars, Followers is a running total where a delta adds little, and the API has no previous-period data to compare against.

**screened out** (the surface qualifier each needs holds nowhere here): `load.interaction-budget`, `adaptive.foldables`, `gesture.keyboard-avoidance`, `surface.dark-rim-light`, `surface.hue-consistent-neutrals`, `surface.banding-avoidance`, `type.proximity-grouping`, `layout.container-queries`, `layout.logical-properties`, `feedback.button-to-progress`, `feedback.sound-restraint`, `motion.interruptible`, `nav.directional-transitions`, `nav.shared-element-expand`, `nav.large-title-collapse`, `overlay.interest-hovercard`, `scroll.pull-to-reveal`, `ai.tool-call-card`, `ai.plan-approve`, `ai.progress-trace`, `ai.edit-resend`, `ai.disclosure`, `start.permission-priming`, `form.forgiving-formats`, `table.differences-only`, `load.degraded-partial`, `nav.peek-split-view`, `nav.remember-last-choice`, `overlay.side-panel-over-modal`, `overlay.selection-toolbar`, `notif.granular`, `notif.panel`, `trust.all-in-price`, `motion.masked-reveal`

## Ruled out by profile

- `feedback.live-requirements`: needs trait:sign-up
- `start.checklist`: needs trait:setup
- `start.defaults-postpone`: needs trait:setup
- `kbd.command-palette`: needs input:keyboard
- `list.keyboard-navigation`: needs input:keyboard
- `table.density-toggle`: needs frequency>=daily
- `fl.magnetic-button`: needs register!=utilitarian
- `fl.mouse-spotlight`: needs register!=utilitarian
- `fl.border-glow`: needs register!=utilitarian
- `fl.card-tilt`: needs register=expressive
- `fl.card-parallax`: needs register=expressive
- `fl.card-flip`: needs register!=utilitarian
- `fl.card-swipe-stack`: needs register!=utilitarian
- `fl.accordion-strips`: needs register!=utilitarian

## Scouted this run

Skipped: --offline.

## Fix first

- u1: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u2: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u3: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u4: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u5: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u6: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u7: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.
- u8: failed data requests show nothing (WCAG 3.3.1, 4.1.3). A defect, not an upgrade: run loupe for the full defect review.

## Worth checking

- `feedback.selection-glide` on s9: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s48: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s63: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s87: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s110: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s125: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s140: presence unknown (selection_indicator not measured)
- `feedback.selection-glide` on s155: presence unknown (selection_indicator not measured)
- `form.validation-timing` on s62: presence unknown (validates_on not measured)
- `form.validation-timing` on s85: presence unknown (validates_on not measured)
- `form.validation-timing` on s86: presence unknown (validates_on not measured)
- `form.validation-timing` on s109: presence unknown (validates_on not measured)
- `form.validation-timing` on s124: presence unknown (validates_on not measured)
- `form.validation-timing` on s139: presence unknown (validates_on not measured)
- `form.validation-timing` on s154: presence unknown (validates_on not measured)
- `type.balance-pretty` on s15: presence unknown (balanced not measured)
- `type.balance-pretty`: Every Signalhouse heading is a one- or two-word single line (Dashboard, Guests, Plan), so balance changes nothing visible on these screens.
- `search.typo-tolerance`: Signalhouse hosts search their own episode titles and numbers; nothing in the app suggests misspelled lookups fail them, and number search must stay exact.
- `status.conflict`: Signalhouse shows one signed-in host (Sam Okoro) and no co-host accounts or presence, so concurrent edits to one episode have no evidence yet; revisit if Priya gets her own login.

## Coverage

- Screens: u1 http://127.0.0.1:5601/index.html (driven), u2 http://127.0.0.1:5601/episodes.html (driven), u3 http://127.0.0.1:5601/assistant.html (driven), u4 http://127.0.0.1:5601/account.html (driven), u5 http://127.0.0.1:5601/editor.html?id=142 (driven), u6 http://127.0.0.1:5601/editor.html?id=141 (driven), u7 http://127.0.0.1:5601/editor.html?id=140 (driven), u8 http://127.0.0.1:5601/editor.html?id=139 (driven)
- Packets answered: 9; skipped: signature: no candidates
- Changed by the reviewer: s109 frequency occasional → frequent (Episode form is where the host types title and show notes every week; autosave on input (editor.js:29) shows it is a typing surface used each session.); s52 frequency occasional → frequent (Episodes table is the hub every editor visit starts from (editor 'back to Episodes' link, editor.html:12).); s61 trigger pointer → both (Producer textarea submits on Enter (assistant.js:18), so it is keyboard-driven.); s25 frequency occasional → frequent (Menu sheet is the only navigation under 860px (app.css media query), opened on every mobile page change.)
- Assumptions: Nobody to ask: audience and cadence inferred from seed data (142 weekly episodes, two hosts) in server.mjs. Register kept utilitarian: it is a working dashboard with tables, forms and stats. Frequency set to weekly because the show releases weekly (server.mjs seed spaces episodes 7 days apart).
- Scouting: skipped (--offline). Refute pass: {"stands":10,"falls":5,"unsure":0}.
- Requests held and aborted while probing: 9

## Offer

- Build first: form.field-sizing (s61). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.
- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.
