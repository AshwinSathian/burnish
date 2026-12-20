# AI products

Contents: ai.streaming-stop, ai.smooth-stream, ai.stick-to-bottom, ai.reasoning-disclosure, ai.tool-call-card, ai.plan-approve, ai.progress-trace, ai.regenerate-branch, ai.citations, ai.prompt-suggestions, ai.edit-resend, ai.uncertainty, ai.memory-controls, ai.disclosure

### ai.streaming-stop · Stream with a Stop that keeps the partial answer
Tier: flow · Grade: V · P1
Surfaces: ai.stream
Platforms: web, ios, android, desktop
Requires: trait:ai
Is: Output renders as it arrives, a Stop control sits where Send was for the whole generation, and stopping keeps what was produced, marked as stopped.
Fit: Any generation that takes more than about a second. Microsoft's Human-AI guideline G8 is "Support efficient dismissal"; NN/g's response-time limits put attention loss at 10 seconds and call for "a clearly signposted way for users to interrupt" long operations. Shape of AI: a stop button "should appear in the same place every time" and "remain clickable until the process is complete". It also notes that a plain stop "causes work to be lost" and offers pause for long tasks: for text, keep the partial output so stopping a wrong answer costs nothing.
Avoid: Structured output that is invalid until complete (JSON, a diff to apply, a form fill): show status and Cancel, not a half-built object. Generations under a second, where the control flickers. Agent runs midway through a write: stopping must wait for the current step to finish or roll back, never leave a half-applied change.
Fit-facts: stream_stop, load_ms, shortcut, p.core_verbs
Forms:
- send-becomes-stop [none]: the Send button turns into Stop in the same place while streaming, and Escape in the composer stops too.
- stop-keep-partial [none]: the stopped message keeps its text with a "Stopped" label and Continue or Retry next to it.
- stop-between-steps [none]: for agents, Stop finishes or rolls back the step in progress, cancels the queued ones, and lists which steps already took effect.
Costs: a11y 2.2.2 arguably applies (WCAG defines auto-updating by a preset interval, not a stream; Stop satisfies it either way), 2.1.1, 4.1.3 (stopped state announced once) · effort M · the server must cancel the upstream model call, or Stop only hides tokens that are still billed
Present-when: stream_stop=true
Absent-when: stream_stop=false
Build: An `AbortController` per request; the server listens for the client disconnect or abort and cancels the upstream call. Store the partial text with a status of stopped rather than discarding it. The control's accessible name is "Stop generating" and focus stays in the composer. Smashing's checklist for a stop: clear the buffer, remove the cursor, mark the response incomplete, reset the controls.
Verify: Send a long prompt and press Stop after a second: text stops growing at once, the partial answer stays labelled as stopped, and the network panel shows the stream closed.
Sources: https://www.microsoft.com/en-us/haxtoolkit/library/ · https://www.shapeof.ai/patterns/controls · https://www.nngroup.com/articles/response-times-3-important-limits/ · https://smashingmagazine.com/2026/05/designing-stable-interfaces-streaming-content/ · https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html · research/03 X90 · research/02 M13.6
Verified: 2026-12-20

### ai.smooth-stream · Even word cadence for streamed text
Tier: feel · Grade: V · P2
Surfaces: ai.stream
Platforms: web, ios, android, desktop
Requires: trait:ai
Is: Streamed text is released word by word at an even pace instead of in the bursts the network delivers.
Fit: Chat and writing surfaces where people read along while the answer arrives, and the model or proxy sends uneven bursts. The AI SDK's `smoothStream` re-chunks text to words with a 10 ms default delay, skips the delay in background tabs, and passes tool calls and step events through undelayed.
Avoid: Fast models whose output already arrives faster than people read: a per-word delay caps throughput (10 ms per word is at most 100 words a second) and adds wait for nothing. Code, tables and anything the user copies or runs, which they want whole. Character-by-character typewriter effects, which slow reading to look busy. Languages without spaces (Chinese, Japanese, Korean, Thai, Vietnamese) chunked by spaces: the SDK says word chunking "does not work well" there.
Fit-facts: reduced_motion, p.motion_character, p.audience, live
Forms:
- word-release [micro]: text appended a word at a time from a buffer, without per-word fades.
- word-fade [micro]: each released chunk fades in over a short opacity change; only for expressive registers.
- as-arrives [none]: chunks appended as received, batched to one DOM write per animation frame; under reduced motion the full response can render at once (Smashing).
Costs: a11y 2.3.3 (reduced motion turns release pacing off) · effort S · throughput capped by the delay
Build: With the AI SDK, `smoothStream({ chunking: 'word' })`, delay between 10 ms (SDK default) and `null` (off); for CJK, Thai and Vietnamese pass `new Intl.Segmenter(locale, { granularity: 'word' })`. Without it, buffer incoming text and release on `requestAnimationFrame`, appending to a text node rather than re-rendering the message (Smashing: rebuilding "destroys and rebuilds the DOM" each update).
Verify: Throttle the network so tokens arrive in bursts: text still appears at a steady word pace, Japanese output breaks at word boundaries, and with reduced motion on it appears as received.
Sources: https://ai-sdk.dev/docs/reference/ai-sdk-core/smooth-stream · https://smashingmagazine.com/2026/05/designing-stable-interfaces-streaming-content/ · research/02 M13.1
Verified: 2026-12-20

### ai.stick-to-bottom · Follow the stream only while at the bottom
Tier: feel · Grade: C · P2
Surfaces: ai.stream
Platforms: web, ios, android, desktop
Requires: trait:ai
Is: The conversation view follows new output only while the reader is at the bottom; scrolling up releases it, and a "Jump to latest" control brings it back.
Fit: Chat and log views where output grows while people read. Three independent implementations agree on the rule: use-stick-to-bottom (user can "cancel the stickiness at any time by scrolling up"), MUI X Chat (pauses past a 150 px buffer, shows a scroll-to-bottom control with an unseen-message count, always scrolls on the user's own send) and Smashing Magazine ("Stop auto-scrolling when the user has scrolled upwards", with a 60 px threshold).
Avoid: Long single answers people read from the top: following the bottom pushes the opening lines away as they read; anchor the question at the top instead. Screen-reader and keyboard users moving through earlier messages, whose position must never be pulled. Logs where the newest entry is at the top, which need the inverse rule.
Fit-facts: contained, reduced_motion, live, p.purpose
Forms:
- follow-smooth [micro]: while pinned, the view eases to the new bottom with a velocity-based spring, not a fixed-duration ease (use-stick-to-bottom: fixed durations fail "with variable sizing").
- follow-instant [none]: while pinned, `scrollTop` jumps to the bottom each frame; the reduced-motion and frequency-gate fallback.
- jump-to-latest [none]: a button that appears only when unpinned, with the count of unseen messages in its label (MUI).
- anchor-question [none]: on send, scroll the user's message to the top of the view and let the answer grow below without following.
Costs: a11y 2.2.2 (scrolling up is the user's way to stop movement), 2.3.3 for the smooth form, 2.4.3 (no focus jumps) · effort S with a library, M by hand
Support: `overflow-anchor` is Baseline newly available (Safari since 2026-09-14), checked 2026-12-20 on webstatus.dev; fallback: script-driven pinning, which works with or without it.
Build: Pinned when within 60 px (Smashing) to 150 px (MUI) of the bottom. Release on upward wheel or touch input, not on scroll position alone, so the script's own scrolling is not mistaken for the user's. `ResizeObserver` on the content catches growth and shrinking. Set `overflow-anchor: none` on the log while the script pins. Always scroll to bottom when the user sends. Reset the pinned state at the start of each new answer.
Verify: During a long answer scroll up one screen: the view stays put while text grows below, a Jump to latest button with a count appears, and pressing it resumes following.
Sources: https://github.com/stackblitz-labs/use-stick-to-bottom · https://mui.com/x/react-chat/behavior/scrolling/ · https://smashingmagazine.com/2026/05/designing-stable-interfaces-streaming-content/ · https://developer.mozilla.org/en-US/docs/Web/CSS/overflow-anchor · research/02 M13.2
Verified: 2026-12-20

### ai.reasoning-disclosure · Reasoning open while thinking, collapsed after
Tier: feel · Grade: V · P2
Surfaces: ai.stream
Platforms: web, ios, android, desktop
Requires: trait:ai
Is: A model's reasoning shows in a disclosure that is open while it streams, collapses when the answer starts, and keeps its duration in the label ("Thought for 12 s").
Fit: Products on reasoning models where the wait before an answer is long enough to need evidence of progress, yet the reasoning is not what users came for. Two component libraries ship the same behaviour: AI Elements' Reasoning opens while `isStreaming` and closes after, with a `duration`; Nuxt UI's ChatReasoning closes 500 ms after streaming ends by default and skips the auto-close if the user toggled it.
Avoid: Showing raw reasoning as if it were a checked explanation in high-stakes products (health, finance, legal): people read it as justification. Providers that only return reasoning summaries: label it as a summary. Dense chats where every message opening and closing a panel is motion on a frequent surface: keep it collapsed and let the label carry progress. Collapsing a block the user opened and is reading.
Fit-facts: height_animated, reduced_motion, p.audience, p.frequency
Forms:
- auto-open-close [large]: opens while thinking, collapses when the answer begins, height animated.
- label-only [none]: stays collapsed; the label reads "Thinking…" then "Thought for N s", the text one click away.
- user-pinned [none]: a user toggle during streaming cancels the auto-close for that message (Nuxt UI's behaviour).
Costs: a11y 4.1.2 (`aria-expanded` on the trigger), 2.3.3 (height animation off under reduced motion), 2.2.2, 4.1.3 (one "Thought for N seconds" status, not the reasoning text) · effort S
Build: `<details>`/`<summary>` or the app's collapsible. Auto-close delay from 0 (instant) to 500 ms (Nuxt UI default). Duration measured from first reasoning token to first answer token, shown in seconds. If the user toggled during streaming, do not auto-close. Animate height only under `prefers-reduced-motion: no-preference`, using the app's disclosure motion if it has one.
Verify: Ask a question that triggers reasoning: the block is open while thinking, closes when the answer starts, shows a duration; opening it during streaming keeps it open.
Sources: https://elements.ai-sdk.dev/components/reasoning · https://ui.nuxt.com/docs/components/chat-reasoning · research/02 M13.3
Verified: 2026-12-20

### ai.tool-call-card · Tool calls as stateful inline cards
Tier: flow · Grade: V · P2
Surfaces: ai.tools
Platforms: web, ios, android, desktop
Requires: trait:ai
Is: Each tool the assistant calls shows inline as a compact row with a named state (pending, running, awaiting approval, done, error, denied) that expands to its parameters and result.
Fit: Assistants that search, read files, query data or call APIs, where users need to know what was done on their behalf and why an answer says what it says (HAX G11 "Make clear why the system did what it did"). AI Elements' Tool maps stream states to Pending, Running, Awaiting Approval, Completed, Error and Denied, and opens errored calls by default so the failure is visible.
Avoid: Consumer chat where tool names are internal jargon (`search_v2`): describe the act in words ("Searched the web for …"). Agents making dozens of calls, where one card per call buries the answer; group them in ai.progress-trace. Parameters or results that hold secrets or other people's data: redact before render.
Fit-facts: live, p.audience, p.purpose
Forms:
- one-line [none]: verb and object with a state icon and word ("Read 3 files · Done"), expanding to details.
- full-card [none]: parameters and result visible, for developer tools where inputs are the point.
- error-open [none]: failed calls render expanded with the error and a retry.
Costs: a11y 1.4.1 (state in words, not only color), 4.1.2 (expand control), 4.1.3 (state changes as one polite status) · effort M
Build: Render from the message's tool parts and their state. Collapsed by default except error and approval states. Format parameters as readable key-value rows for non-developers, JSON for developer tools. Redact known secret fields server-side.
Verify: Trigger a tool call that fails: the card shows Error in words, is expanded with the reason, and a screen reader hears one state change.
Sources: https://elements.ai-sdk.dev/components/tool · https://www.microsoft.com/en-us/haxtoolkit/library/ · research/02 M13.4
Verified: 2026-12-20

### ai.plan-approve · Plan first, approve consequential actions
Tier: flow · Grade: C · P2
Surfaces: ai.agent
Platforms: web, ios, android, desktop
Requires: trait:ai
Is: Before an agent acts it shows the steps it intends, and actions that write, send, spend or delete wait for the user's approval.
Fit: Agents with write access and runs that cost real compute. Shape of AI separates "advisory" plans (shown, not gated) from "contractual" ones ("require user verification before proceeding") and argues "the right time to stop an erroneous run is before it begins"; HAX G16 "Convey the consequences of user actions"; AI Elements ships Plan and Confirmation components with tools marked `requireApproval`.
Avoid: Gating trivial or reversible steps: approvals on every read become auto-clicked, the same habituation NN/g documents for routine confirmation dialogs (research/03 X1). Quick chat answers. Plans shown "as a vanity" that the run then ignores (Shape of AI: "Silent deviation quickly erodes trust"). Approval prompts that time out and proceed.
Fit-facts: confirm, restore_path, p.traits, p.audience
Forms:
- contractual-plan [none]: an editable step list with Run; nothing executes before it.
- advisory-plan [none]: the plan is shown and execution starts, with Stop; for low-risk runs.
- approve-per-action [none]: execution pauses only at tools marked consequential, with a card naming the object and effect ("Delete 3 files in /src") and Approve or Reject.
- standing-grant [none]: "Allow for this session" on a repeated same-scope action, revocable in one place.
Costs: a11y 2.2.1 (approvals never time out), 2.4.3 (focus to the request), 4.1.3 (awaiting approval announced) · effort M, L when plans are editable
Build: Classify every tool as read, reversible write or irreversible/external; gate only the last, and the second when it touches many records. The approval card states the exact target and effect from the tool's arguments, not the model's description of them. After approval, execution that departs from the plan stops and asks again.
Verify: Ask the agent to delete a file: it stops before the delete with a card naming the file; Reject leaves the file in place and the agent says it did not delete it.
Sources: https://www.shapeof.ai/patterns/action-plan · https://elements.ai-sdk.dev/components/confirmation · https://www.microsoft.com/en-us/haxtoolkit/library/ · research/03 X96 · research/02 M13.5
Verified: 2026-12-20

### ai.progress-trace · Agent progress and step trace
Tier: flow · Grade: V · P2
Surfaces: ai.agent
Platforms: web, ios, android, desktop
Requires: trait:ai
Is: A long agent run shows its current step and a collapsible list of finished steps with their state, instead of a spinner until the answer.
Fit: Multi-step runs that pass NN/g's 10-second attention limit, after which "users switch to other tasks". Shape of AI's Stream of Thought: "a bounded box, with details minimized or altogether hidden behind a click", every step "a clear state: queued, running, waiting for approval, error, retried, completed", and "keep three views synchronized: what will happen, what happened, and what supports the result".
Avoid: Runs under about 10 seconds, where a trace is noise. Raw logs or reasoning open by default for non-technical users. A trace that claims progress the system cannot measure (a fake percentage). Voice surfaces, which need a one-sentence status instead (Shape of AI).
Fit-facts: load_ms, skeleton, live, p.audience
Forms:
- current-step [none]: one line naming the step in progress ("Reading invoice 3 of 12"), with a count when known.
- step-list [none]: collapsed list of steps with states, expanding to inputs and results.
- background-run [none]: the run continues when the user leaves, with a status in navigation and a notice on completion.
Costs: a11y 4.1.3 (step changes as polite status at a readable rate, not every log line), 2.2.2 · effort M · tool events must be sent to the client
Build: Stream step events (start, state change, result) alongside text. Keep "planned" and "done" visually distinct so a citation from a proposed step is never mistaken for a finished one. Throttle announcements to step boundaries. Show counts only from real totals.
Verify: Start a run of a minute or more: the current step is named and changes; collapsing and reopening the list shows finished steps with states; navigating away and back keeps the run.
Sources: https://www.shapeof.ai/patterns/stream-of-thought · https://www.nngroup.com/articles/response-times-3-important-limits/ · research/03 X97
Verified: 2026-12-20

### ai.regenerate-branch · Regenerate without losing earlier versions
Tier: flow · Grade: C · P2
Surfaces: ai.chat
Platforms: web, ios, android, desktop
Requires: trait:ai
Is: A response can be regenerated or branched, and earlier versions stay reachable instead of being overwritten.
Fit: Creative and exploratory generation, where the first answer is a draft. Shape of AI: overwriting causes "accidental data loss", so "make past results easy to recover" and "use variations instead of overwriting"; branches should keep a visible link to their source and "avoid destructive merges". NN/g's diary study found half of conversations included a follow-up action.
Avoid: Turns that ran tools with side effects: regenerating must not resend the email or rerun the write (offer regenerate of the text only, and say so). Convergent tasks with one right answer, where regeneration is "a blunt tool" (Shape of AI) and the fix is a better prompt or source. Paid generation where each retry costs the user, without the cost shown.
Fit-facts: restore_path, p.purpose, p.audience
Forms:
- version-pager [none]: "‹ 2 / 3 ›" on the response, paging through regenerations in place.
- variations [none]: several results side by side to compare and pick, for images and short copy.
- branch-here [none]: fork the conversation from a message into a new thread that keeps context up to that point, with a link back.
Costs: a11y 4.1.2 (pager buttons named "Previous version, 2 of 3"), 2.1.1 · effort M · the message model needs parent and version ids
Build: Store messages as a tree (parent id, version index); the visible thread is one path through it. Regenerate adds a sibling; the pager switches siblings; later messages follow the selected path. Tool calls from the original turn are not replayed on regenerate.
Verify: Regenerate an answer twice: three versions are pageable in place, and switching versions changes the following messages to that path.
Sources: https://www.shapeof.ai/patterns/regenerate · https://www.shapeof.ai/patterns/branches · https://www.nngroup.com/articles/prompt-controls-genai/ · research/03 X91 · research/02 M13.10
Verified: 2026-12-20

### ai.citations · Inline citations to the source passage
Tier: flow · Grade: C · P2
Surfaces: ai.answers
Platforms: web, ios, android, desktop
Requires: trait:ai
Is: Claims in an answer carry markers that preview and open the exact passage they came from.
Fit: Retrieval answers, research and summaries over the user's documents. Shape of AI's four forms: inline highlights ("best for attached material like PDFs"), direct quotations (transcripts), multi-source references (search) and lightweight links ("best for verification rather than exploration"); HAX G11 "Make clear why the system did what it did".
Avoid: Answers with no retrieval behind them: model-written links are often invented. Citations attached after the fact to sources that did not produce the claim, which add false authority (Shape of AI: citations make AI "seem more authoritative than it may be"). A marker on every sentence of a long answer. Hiding a missing source: "Empty states maintain trust, filler content erodes it."
Fit-facts: p.purpose, p.audience, p.traits
Forms:
- inline-marker [none]: numbered markers per claim; hover or focus shows title and the quoted passage, activation opens the source at that passage.
- passage-highlight [none]: for attached documents, the document opens scrolled to the highlighted passage.
- sources-list [none]: sources listed after the answer with title, site and date, for verification rather than reading.
Costs: a11y 1.4.13 (previews dismissible and hoverable), 2.1.1 (previews on focus too), 2.4.4 (marker named "Source 2: title", not "[2]") · effort M, L when chunk ids must be carried through the pipeline
Support: Scroll to Text Fragment (`#:~:text=`) is Baseline newly available (2024-10-01), checked 2026-12-20 on webstatus.dev; fallback: open the page and show the quoted passage beside the link.
Build: Keep chunk ids from retrieval through generation; render each marker from a chunk id, never from a URL the model wrote. Check server-side that the quoted span exists in the source before showing it. External links carry a text fragment for the passage; internal documents open at an anchor or page with the passage highlighted.
Verify: Ask a question over an uploaded document: each marker previews a passage that appears verbatim in that document and opens it there.
Sources: https://www.shapeof.ai/patterns/citations · https://www.microsoft.com/en-us/haxtoolkit/library/ · research/03 X92 · research/02 M13.8
Verified: 2026-12-20

### ai.prompt-suggestions · Prompt suggestions and follow-ups
Tier: flow · Grade: V · P2
Surfaces: ai.prompt
Platforms: web, ios, android, desktop
Requires: trait:ai
Is: The empty prompt offers a few labelled starting points, and answers offer follow-up actions, so users learn what the assistant can do without guessing.
Fit: Novice or occasional users and open-ended inputs. NN/g found new users "struggled to understand what genAI bots could do" and lists four purposes for prompt controls: discoverability, education, constraints and follow-ups. Shape of AI: suggestions help most when "the system's knowledge of you is cold", in a set of "roughly three to six".
Avoid: Focus-heavy expert tools (Shape of AI: "In focus-heavy tasks, a blank input may be better"). Generic starters that ignore the page or data in context. Icon-only or branded labels (NN/g: a magic-wand icon "confused every participant"; "Think Carefully" left users asking "about what?"). A suggestion that publishes, spends or reads private data on click without a preview.
Fit-facts: empty_state, p.audience, p.frequency, p.core_verbs
Forms:
- starters [none]: three to six chips at the empty prompt, written as tasks in the product's domain.
- follow-ups [none]: two or three actions after an answer, labelled in words ("Shorter", "As a table").
- templates [none]: fill-in prompts that insert into the composer with the blanks selected, not sent.
- contextual [none]: suggestions drawn from the current page or selection.
Costs: a11y 2.5.3 (chip text is the accessible name), 2.1.1 · effort S to M
Build: Chips are buttons. A chip that needs specifics inserts into the composer for editing; a complete one sends. Hide starters once the thread has messages; refresh or drop starters nobody uses. Labels are words, never icon-only.
Verify: Open a new thread: three to six labelled suggestions show; choosing a template puts text in the composer with the blank selected and sends nothing.
Sources: https://www.nngroup.com/articles/prompt-controls-genai/ · https://www.shapeof.ai/patterns/suggestions · research/03 X93 · research/02 M13.9
Verified: 2026-12-20

### ai.edit-resend · Edit an earlier prompt and rerun
Tier: flow · Grade: C · P2
Surfaces: ai.chat
Platforms: web, ios, android, desktop
Requires: trait:ai
Is: A sent message can be edited and rerun from that point, with the original exchange kept as a version.
Fit: Iterative work where the fix is usually a better prompt, not a new thread. HAX G9 "Support efficient correction"; Shape of AI's branches keep each path's inputs and results so editing does not destroy the old one.
Avoid: Messages whose turn ran tools with side effects: rerunning repeats them, so the edit must say which effects will not be undone and skip replaying them. Shared threads where others already replied: editing rewrites what they saw. Edits that silently delete everything after the edited message.
Fit-facts: restore_path, p.audience, p.purpose
Forms:
- edit-forks [none]: Edit opens the message in place; Save reruns and creates a new version, with a pager back to the original.
- retry-with [none]: quick modifiers on the last prompt ("Retry shorter", "Retry with sources") without retyping.
Costs: a11y 2.1.1 (Edit reachable by keyboard, not only on hover), 1.4.13 (hover-revealed controls also show on focus) · effort M · shares the message tree with ai.regenerate-branch
Build: Editing creates a sibling of the user message in the same tree as regenerate; the pager sits on the user message. Escape cancels without change. Turns with external effects show a note and do not replay those tools.
Verify: Edit the second prompt in a thread and save: a new answer follows, a "1 / 2" pager on the prompt returns to the original exchange intact.
Sources: https://www.microsoft.com/en-us/haxtoolkit/library/ · https://www.shapeof.ai/patterns/branches · research/03 X94
Verified: 2026-12-20

### ai.uncertainty · Uncertainty users can act on
Tier: flow · Grade: R · P2
Surfaces: ai.answers
Platforms: web, ios, android, desktop
Requires: trait:ai
Is: Answers say how far to trust them in specific, checkable terms (a first-person hedge on the uncertain claim, a pointed caveat, a mark that no source was found), not a blanket disclaimer.
Fit: High-stakes domains (health, legal, finance, code changes) and any answer the user will act on. In a pre-registered experiment with 404 participants (Kim et al., FAccT 2024), first-person uncertainty expressions ("I'm not sure, but…") decreased "participants' confidence in the system and tendency to agree with the system's answers" while "increasing participants' accuracy", by reducing (not eliminating) overreliance on wrong answers; impersonal phrasing had weaker, non-significant effects. HAX G2 "Make clear how well the system can do what it can do". Shape of AI: "a targeted note such as 'Check dates for accuracy' is more actionable than a blanket warning".
Avoid: Numeric confidence the system cannot back: token probabilities are not calibrated truth. Hedging every answer, which becomes noise and drops trust in good answers too. A single footer disclaimer as the whole treatment (Shape of AI: "Assume they will be ignored"). Low-stakes creative generation, where uncertainty has no meaning.
Fit-facts: p.purpose, p.audience, error_generic
Forms:
- claim-hedge [none]: the answer states uncertainty in the first person on the specific claim it is unsure of.
- pointed-caveat [none]: one note next to the output naming what to check ("Dates come from a 2024 source").
- ungrounded-mark [none]: answers produced with no retrieved source, or after a tool failed, are marked as such in text.
Costs: a11y 1.4.1 (marks in words, not only color) · effort M
Build: Drive marks from signals the system knows: retrieval returned nothing or low scores, a tool errored, the question is outside the indexed corpus. Instruct the model to hedge in the first person only on claims those signals touch. Put caveats beside the output, not in a footer.
Verify: Ask a question outside the product's sources: the answer says it found no source and names what to check; ask one inside them: no caveat appears.
Sources: https://arxiv.org/abs/2405.00623 · https://www.shapeof.ai/patterns/caveat · https://www.microsoft.com/en-us/haxtoolkit/library/ · research/03 X95
Verified: 2026-12-20

### ai.memory-controls · Visible, editable memory
Tier: flow · Grade: V · P2
Surfaces: ai.memory
Platforms: web, ios, android, desktop
Requires: trait:ai
Is: Users see when the assistant saves something about them, can review, edit and delete what it remembers, and can work with memory off.
Fit: Assistants that persist facts or preferences across sessions. HAX G12 "Remember recent interactions", G13 "Learn from user behavior", G17 "Provide global controls", G18 "Notify users about changes". Shape of AI: "Memory should never be a black box", "mark the moment of capture", "scoping to clear boundaries prevents bleed-through", and "offer clear 'memory off' or 'incognito' options".
Avoid: Products with no persistence across sessions (nothing to control; say so in settings instead). Team or shared accounts where one user's memory would shape another's answers, unless memory is scoped per person. A delete control that removes the visible entry but not the stored embedding or profile row.
Fit-facts: toast_count, p.audience, p.traits
Forms:
- capture-notice [none]: a small inline note in the conversation when something is saved, with View and Undo.
- memory-manager [none]: a settings page listing remembered items, each editable and deletable, with Reset all.
- scoped-memory [none]: memory per project or workspace, with the current scope named.
- memory-off [none]: a session or global switch to work without memory, with the state visible in the composer.
Costs: a11y 4.1.3 (capture notice as polite status) · effort M · deletion must reach every store the memory lives in
Build: Each memory item is a record with source message, scope and timestamp; retrieval reads only the active scope. Capture writes an inline notice with Undo, not a toast that disappears. Delete and Reset remove the record and its index entries in the same operation.
Verify: Tell the assistant a preference: a saved notice appears; delete it from the manager and start a new chat: the preference is not used.
Sources: https://www.shapeof.ai/patterns/memory · https://www.microsoft.com/en-us/haxtoolkit/library/ · research/03 X98
Verified: 2026-12-20

### ai.disclosure · Disclose AI output and keep a footprint
Tier: flow · Grade: V · P2
Surfaces: ai.output
Platforms: web, ios, android, desktop
Requires: trait:ai
Is: Content and actions produced by AI are labelled where they appear and stay attributable afterwards in history and exports.
Fit: Products where AI output mixes with human work (documents, tickets, messages, support chats). Shape of AI: "Name the actor, every time", label the action ("Summarized with AI" over a bare "AI" tag), and keep footprints to prevent "AI laundering where generated work is passed off as fully human". In the EU, the AI Act's Article 50 requires people to be told when they interact with an AI system unless it is obvious, and machine-readable marking of synthetic content, applying from 2 August 2026 (per artificialintelligenceact.eu; check the official text for a given product).
Avoid: AI-native tools where every output is AI: a badge on each message is noise (Shape of AI: disclosure "might not be needed"); separate user content from generated content instead. AI styling that resembles the treatment of human content. Support chats that pass an AI off as a person, or hide the way to a human.
Fit-facts: p.traits, p.audience, p.purpose
Forms:
- actor-label [none]: a sender name and avatar that mark the assistant, consistent across handoffs to humans.
- action-badge [none]: a label on generated or edited content that names what was done ("Drafted with AI").
- history-footprint [none]: version history records AI edits as AI on behalf of the user, not as the user alone.
- export-mark [none]: machine-readable metadata on exported generated media and documents.
Costs: a11y 1.1.1 (badge icons have text) · effort S for labels, M for history attribution
Build: Store an `origin` on each content edit (human, ai, ai-assisted) with the invoking user; render labels from it in the document and in history. Exports carry the origin in metadata. Labels use the app's existing badge component.
Verify: Have the AI edit a document: the edit shows a label in place and appears in history as an AI edit invoked by the user.
Sources: https://www.shapeof.ai/patterns/disclosure · https://www.shapeof.ai/patterns/footprints · https://artificialintelligenceact.eu/article/50/ · research/03 X99
Verified: 2026-12-20
