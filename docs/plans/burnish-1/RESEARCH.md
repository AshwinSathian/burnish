# burnish 1.0: research and design

Read with `PLAN.md`. Written on 2026-12-20 by Claude Fable 5.2 from the owner's request, a read of `~/Documents/Personal/loupe` and `~/Documents/Personal/plumb`, three screen recordings, and three research agents (one for the recordings, two for the web). A fourth agent then reviewed the plan against the request and 20 of its findings are applied here. Not reviewed by a human. Section 10 lists what was not verified.

Contents: 1 The job · 2 Prior art and the gap · 3 burnish and loupe · 4 The judgement model · 5 The engine · 6 The catalogue · 7 Scouting · 8 Safeguards · 9 Evaluation · 10 Unverified, and sources to fetch · 11 Worked examples

Research files, in `research/`:

| File | Holds |
|---|---|
| `01-owner-sources.md` | The owner's 33 patterns verbatim, the 43 items read from the recordings, and where loupe's 60 reel tips live |
| `02-interaction-motion.md` | About 80 interaction, motion, platform and AI patterns with build values, support status and sources, then counter-evidence |
| `03-structural-prior-art.md` | 110 flow-level patterns with proposed detection signals (Part A); prior art, corpus-structure evidence, LLM-critique failure studies and eval method (Part B) |
| `04-seed-index.md` | The merged catalogue: 234 pattern ids, each with tier, surface kinds, the source entries it merges, grade, P1 or P2, and whether it is written in 1.0 |

## 1. The job

The owner asked for a skill or plugin that audits any app's UI through its code and a browser, finds where modern patterns would raise it, and reports upgrades judged for fit: how, where and in what form each pattern suits this system. It must draw on a saved pattern list and on patterns found by research during the review, and the report must work as a holistic but detailed guideline an agent can act on.

Three findings from the research decide the design.

**The model will not find these on its own.** In Guerino et al. (INTERACT 2025, abstract read) GPT-4o found 21.2% of the issues human experts found, and was weakest on flexibility, user control and efficiency of use. Those are keyboard paths, undo, saved views and shortcuts: this skill's ground. So the catalogue drives the search. The engine hands the model candidates; it does not ask the model to think of them.

**The model over-reports.** In Zhong et al. (2025, HTML version read), 43 of 49 and 52 of 55 non-issues came from the model, from misread elements and misread platform conventions. A further claim, that accuracy falls as designs improve (Duan et al., CHI 2024), was seen only in a search summary and is unverified; hypothesis H4 in §9 tests it here instead of assuming it. So every proposal needs evidence the engine can check, and "nothing worth doing here" must be a normal outcome.

**Value comes from retrieval, then adaptation.** Liu et al. (arXiv 2604.04323) found skill gains shrink toward baseline when retrieval is poor, and refining the retrieved skill for the case recovers much of it. SWE-Skills-Bench found 92 of 98 skills had no significant effect; the useful ones supplied procedures the agent would otherwise skip. So burnish supplies three things a model lacks: the catalogue with fit and avoid conditions, detection that finds where each pattern could go, and a procedure that forces a verdict with reasons.

A fourth finding limits what the report may claim. WiserUI-Bench (ACL 2026) had models near chance at picking the winning variant of real A/B tests. burnish never claims a pattern will raise conversion, engagement or retention. It claims what the cited source supports.

## 2. Prior art and the gap

Detail in `research/03-structural-prior-art.md`, Part B1. Every tool found is one of three kinds:

- **Compliance checkers** (Vercel web-design-guidelines, axe): a flat rule list applied to everything, with no judgement of fit.
- **Defect-finding audits** (impeccable critique, the ux-audit skills, loupe): they find what is wrong.
- **Generators with taste rules** (design-taste-frontend, frontend-design, UI UX Pro Max, Emil Kowalski's skill): they steer new work.

None holds a catalogue of upgrade patterns with fit conditions and detection signals, decides for each whether it applies to this product and in what form, and prints what it rejected and why.

Lessons taken from their open issues:

- impeccable #1959 and jezweb's allowlist: a project must be able to decline an item for good. burnish reads a `declined` list from `.burnish.md` (§5.8).
- impeccable #1720: a clean automated scan read as permission. burnish's report says what it covered and never says "no opportunities" for ground it did not see.
- impeccable's score out of 40: scores invite score-chasing. burnish has no score.
- impeccable #1691: token cost becomes a complaint. Packets carry candidates only, and cost per audit is an eval metric.
- UI UX Pro Max: applicability by product-type lookup table. burnish inspects the actual app instead.

## 3. burnish and loupe

loupe already has an `enhancements` list (at most 8) and `reworks` in its red-team step, and 18 of the reel patterns as condition-gated checks. A mode inside loupe was considered and rejected:

- loupe's stance is restraint. Its interaction step says "Missing animation is never a finding by itself", and its enhancement cap exists to stop suggestion lists. burnish's job is the opposite sweep. One skill holding both stances would have the model police a contradiction, and plumb's plan records that "every remaining loupe eval failure was a rule the model policed in itself".
- loupe's finding is defect-shaped (Impact from Blocker to Polish, capped by Basis). An upgrade has no severity; it has fit, form, cost and order.
- Any behaviour change to loupe needs its eval suite rerun (loupe `CONTRIBUTING.md`).

The division:

| | loupe | burnish |
|---|---|---|
| Question | What is wrong, generic or missing? | What would raise it, here, in what form? |
| Unit | A check that can fail | A pattern that can fit |
| Output | Findings with Impact and Basis | A roadmap with verdicts, forms and order, the house rules, and the rejected list |
| Default | No finding | Reject |

How they meet:

- burnish reads `.loupe.md` when it exists and takes purpose, audience, frequency and direction from it.
- burnish never reports a defect. A broken floor item (focus, contrast, target size, a deceptive pattern) goes in a "Fix first" list that names loupe.
- burnish's output must not trip loupe's slop-catalog row "Every button squishes…", which flags this same kit applied across a product without the frequency test. §4.4 to §4.6 are the mechanisms.

**Engine code.** plumb copied loupe's engine files and wrote "extract when a third appears". burnish is the third. The plan still copies: extraction changes two published packages that each have eval suites, and it is better done with three concrete consumers to read. The builder keeps the copied files' exports and names where behaviour is unchanged and logs every divergence, so the extraction plan can start from that list.

## 4. The judgement model

### 4.1 Tiers

Tier is what kind of change a pattern is. It orders the report and sets how hard the gates are.

| Tier | What it is | Default |
|---|---|---|
| `foundation` | Static or invisible: type settings, tokens, platform CSS, layout polish, support for user preferences | Adopt when the surface exists and the fit conditions hold |
| `feel` | Feedback and motion on controls that already exist | Adopt only past the frequency gate (§4.4) |
| `flow` | Changes what the product does for a task: undo, optimistic updates, URL state, keyboard paths, saved views | Adopt only with a profile fact that names who benefits |
| `signature` | Expressive or decorative moments | Reject unless the emphasis budget allows one (§4.5) |

### 4.2 Evidence grade

Carried from the catalogue block into the report. The model never sets or raises it.

| Grade | Meaning |
|---|---|
| `R` | Research with data, quoted in the block (Baymard, NN/g studies, published HCI). The seed index's `R-adjacent` and `R lineage` become `R` only when the block quotes the study, otherwise `V` |
| `V` | Platform vendor or standards guidance (WCAG, Chrome Modern Web Guidance, Apple HIG, GOV.UK, Carbon, Primer) |
| `C` | Craft consensus: two or more independent practitioners |
| `S` | One author's opinion, including the owner's list and every reel |
| `T` | Trend |
| `LAW` | A legal requirement; the block names the jurisdiction and the primary text |
| `J` | The reviewer's own judgement: an off-catalogue proposal (§4.3) |

Rules:

- The report's first three moves hold no `signature`-tier item and no grade `T` or `J` item. Grade `S` is allowed there: most of the owner's own patterns are `S`.
- A `T` block is rejected by default. Adopting one needs a `why_here` fact that is a brand asset or a `motion_character` entry in the profile.
- A block marked `unverified` cannot be adopted until its source is fetched (§10). It can be listed under "Worth checking".

### 4.3 Verdicts

Every candidate in a packet gets exactly one verdict. The engine refuses the step until all are answered.

| Verdict | Meaning | Needs |
|---|---|---|
| `adopt` | Use one of the block's forms as written | surface, form, `because`, `why_here`, cost, verify |
| `adapt` | Use it in a changed form | the same, plus `adapted`: what changed and why this system needs the change |
| `present` | The app already does it | `evidence`: fact ids or observation ids |
| `reject` | It does not belong here | `reason` code and `because` |
| `defer` | It would fit after something else | `depends_on`: a pattern id or a named precondition, and `because` |

Reason codes for `reject`: `register`, `frequency`, `native-does-it`, `no-surface`, `cost-exceeds-gain`, `conflict`, `trend`, `evidence-thin`, `better-removed`, `declined`.

`better-removed` is the subtractive answer: the surface the pattern would polish should not exist (delete the confirm dialog instead of animating it). People and models both overlook subtractive fixes (Adams et al. 2021; Uhler et al. 2026, cited in the owner's rule file).

**Off catalogue.** The model may add up to 5 proposals per review with `"pattern": "off-catalogue"`, for an upgrade it sees that no block covers. Each needs every field of an `adapt` plus `is` (one sentence defining the pattern) and `avoid` (when it would be wrong). They get grade `J`, their own report section, and the same evidence checks. This is the lane for the reviewer's own eye; the cap keeps it from becoming the report.

Rejected candidates are printed, grouped by reason. That list is the visible proof of judgement the owner asked for, and it stops a second run from re-arguing the same items.

### 4.4 The frequency gate

Sources agree on direction and differ on degree. Emil Kowalski and Rauno Freiberg: never animate keyboard-initiated actions, and no animation on the most frequent actions. NN/g: frequent means "more subtle and shorter", not none (`02` entry 1.7). The gate follows that.

Inputs:

- Every surface instance has `frequency`: `rare` (a few times in the product's life), `occasional` (some sessions), `frequent` (several times a session), `constant` (many times a minute, or one of many identical controls on a screen).
- Every instance has `trigger`: `pointer`, `keyboard` or `both`. `keyboard` means a shortcut reaches it.
- Every form in a block carries a motion tag: `[none]`, `[micro]` (transform, opacity or clip on the control itself, inside the block's duration range) or `[large]` (anything that moves layout, crosses the screen, or runs longer).

Rule, as a table. A cell says which forms the engine accepts.

| frequency | trigger `pointer` or `both` | trigger `keyboard` |
|---|---|---|
| `rare`, `occasional` | none, micro, large | none |
| `frequent` | none, micro | none |
| `constant` | none | none |

The engine sets `frequency` and `trigger` from the inventory where it can: a control repeated 10 or more times in one container is `constant`; a control with a registered shortcut is `keyboard`; a control inside a dialog named like delete or sign out is `rare`. The rest default to `occasional`. The model may change a value in the `profile` step with a reason. Every changed value is printed in the report's Coverage section, because the model is otherwise setting the bar it must clear.

### 4.5 The emphasis budget

loupe's slop catalog sets "an emphasis budget of one or two hero moments per product". burnish makes it arithmetic:

| Profile `register` | `signature` adopts allowed |
|---|---|
| `utilitarian` (dense tools, admin, dev tools, finance) | 0 |
| `balanced` (most SaaS, content) | 1 |
| `expressive` (consumer, games, marketing, portfolio) | 2 |

- The profile's `core_verbs` is a list of `{verb, surface}`: the one or two actions the product exists for, each tied to a surface id.
- A `signature` adopt is accepted only on a `core_verbs` surface.
- A `signature` step submission holding more adopts than the budget is refused with the budget in the message. The model picks; the engine does not pick for it. The ones not picked are rejected with `register`.
- The `profile` packet shows the evidence for the register guess (stack, density of the main screen, the README's own words). A register the model changes is printed in Coverage.

### 4.6 The kit counts and the trend list

Shown to the model in the `redteam` packet. They are numbers and text for the model to answer, not refusals.

- **Kit counts**, the two things loupe's row measures: the number of adopted motion forms on `frequent` surfaces, and the number of `signature` adopts against the budget. Plus one context number: how many distinct motion patterns were adopted. The rubric asks the model to justify the set as a whole when it is more than five.
- **Trend list.** `rules/trends.json` is a short list of looks with one line each on why they are tells when unmotivated: glass in the content layer, bento grids, aurora and mesh gradients, gradient text, scrambled text, the cream-serif-sage default. The packet prints it and the rubric asks whether any adopt or off-catalogue proposal is one of these. The research says the failure is unmotivated use, not the effect, and that swapping in the next tasteful default is the same failure (`02`, "Trend and AI slop signals").

### 4.7 Values

Sources disagree on numbers: press scale runs 0.96 to 0.98, durations from 100 to 500 ms by context, and "one ease-out curve" is contradicted by NN/g, Stripe, Chrome's guidance and Material (`02`, "Conflicting numeric advice").

- A block gives ranges with the source of each end, never one number.
- A proposal takes its values from the app's own tokens when the census finds any (`values_from` names them).
- When the app has no motion tokens, `motion.tokens` becomes a `foundation` candidate, and every motion proposal lists it in `depends_on`.

### 4.8 What a proposal may not say

The engine refuses `because` and `adapted` text that promises an outcome. The match is on outcome nouns only (conversion, engagement, retention, revenue, sign-ups, churn, sales) and on a percentage within five words of one. Text inside backticks and the `verify` field are not scanned, so `translateY(-100%)` and "opacity 60%" pass. A quoted source finding is allowed when the proposal names the source.

## 5. The engine

One Node engine with three doors (CLI, MCP, a thin `SKILL.md`), as in loupe 3 and plumb. The model cites pattern ids and fact ids; the engine fills grade and tier, validates evidence, and enforces §4.

### 5.1 Evidence: `burnish review start`

```
burnish review start <url>... [--source <repo>] [--crawl <n>]
burnish review start --source <repo>
```

Several URLs may be given. `--crawl <n>` (default 8, 0 turns it off) follows same-origin links reached by GET from the first URL until n screens are collected. Each screen gets an id (`u1`, `u2`), one full-page screenshot at desktop width and one at 390 px, and its own inventory. A review folder is written under the system temp directory, or `--out`.

| Evidence | From | Holds |
|---|---|---|
| `stack` | code | Framework, UI libraries, motion libraries, CSS approach, token files. Table-driven: `rules/stack.json` matches `package.json` names and file globs |
| `census` | browser, else code | Distinct transition and animation durations and easings with counts; radii, shadow and font-size sets; named tokens; whether any `prefers-reduced-motion`, `color-scheme`, `@view-transition`, `scroll-timeline` or `overscroll-behavior` rule exists |
| `inventory` | both | Surface instances (below) |
| `probes` | browser, loopback only | For each driven control: what animated (`document.getAnimations()` and transition events), for how long, layout shift, where focus went, and whether the screen changed before the request was answered |
| `presence` | both | For each P1 pattern on each matching instance: `present`, `absent` or `unknown`, with the fact that decided it |
| `screens` | browser | The screenshots, opened by the model through `view_image` or the file path. Patterns that need the eye (`type.hierarchy-roles`, `layout.optical-alignment`, `surface.layered-shadows`) may be judged only after the model reports `"saw_images": true`, as in loupe |
| `profile draft` | code | §5.8 |

**Surface instances.** `{id, kind, qualifiers, where, frequency, trigger, facts, asserted}`.

- `kind` is one of 32 bases: `button`, `link`, `input`, `form`, `search`, `tabs`, `nav`, `header`, `heading`, `text`, `number`, `icon`, `image`, `card`, `surface`, `list`, `table`, `chart`, `scroller`, `disclosure`, `stepper`, `progress`, `menu`, `popover`, `tooltip`, `dialog`, `sheet`, `message`, `async`, `gesture`, `ai`, `product`.
- `qualifiers` narrow it: `button.destructive`, `list.removable`, `input.switch`, `async.mutation`. The qualifier names are the ones in `04-seed-index.md`.
- `where` is `file:line`, or screen id plus selector, or both when the engine can join them.
- `facts` is a flat map of keys the engine observed. `asserted` is true when the model added the instance or any of its facts.
- `s0` is the one `product` instance. Its facts are the stack, census and profile facts. Patterns whose kind is `product` are matched against it.

**Detectors.** S3 builds a detector for every base kind except `product`, in the browser (roles, elements, computed style) and in code for the stacks in `rules/stack.json`. Qualifiers get a detector only where a P1 pattern needs one; the 33 P1 patterns name 29 qualifiers. Every detector has a fixture that contains the kind and a decoy that looks like it (a `div` styled as a button with no handler; a table used for layout). A qualifier with no detector is added by the model in `profile` and marked `asserted`.

**Fact keys.** The builder defines them in `rules/facts.json` as `{key, on, type, how}`, and the parser rejects a block that names a key not in that file. The keys the 33 P1 patterns need are the first content of the file:

| Key | On | Values | How it is observed |
|---|---|---|---|
| `count_in_container` | any | integer | DOM siblings of the same kind |
| `shortcut` | any | boolean | A keydown handler or `aria-keyshortcuts` reaching the control |
| `transition` | any | `none` or the duration and easing | Computed style, and probe |
| `confirm` | `button.destructive` | `none`, `window.confirm`, `dialog` | Probe, and code |
| `restore_path` | `button.destructive` | boolean | Code: a restore, undo or `deleted_at` reference |
| `pending_state` | `async.mutation` | `none`, `on-click`, `on-response` | Probe with a held request |
| `optimistic` | `async.mutation` | boolean | Probe: the screen changed while the request was held |
| `disabled_until_valid` | `form` | boolean | Code and DOM |
| `validates_on` | `form` | `submit`, `blur`, `input` | Probe |
| `autocomplete_missing` | `input` | list of field names | DOM |
| `state_in_url` | `list.filtered`, `tabs` | boolean | Probe: the URL changed after the control |
| `is_anchor` | `nav` | boolean | DOM |
| `reserved_space` | `image` | boolean | `width` and `height`, or `aspect-ratio` |
| `tabular` | `number`, `table` | boolean | Computed `font-variant-numeric` |
| `balanced` | `heading` | boolean | Computed `text-wrap` |
| `origin` | `menu`, `popover` | value | Computed `transform-origin` |
| `contained` | `scroller.inner` | boolean | Computed `overscroll-behavior` |
| `live` | `number` | boolean | Probe: the text changed without navigation |
| `empty_state` | `list` | `none`, `text`, `teaching` | Probe or code |
| `error_copy` | `message.error` | the string | Code |

**Probes** reuse loupe's state driver and its safety rules (§8), with one change. loupe aborts every request that is not GET or HEAD at once. burnish holds such a request for 600 ms, snapshots the screen, then aborts it. That is what makes `pending_state` and `optimistic` observable, and it is logged as a divergence from loupe.

**Code only.** With no URL the engine builds what it can from CSS and source, marks browser-only facts `unknown`, and lists every pattern that depends on them under "Worth checking". A native repo (SwiftUI, React Native, Flutter) runs this way: `stack` is detected, surfaces are added by the model and marked `asserted`, and the report says so at the top.

### 5.2 Candidate retrieval

For each step the engine builds the candidate list deterministically:

1. Take the blocks whose tier belongs to the step.
2. Keep a block when one of its `Surfaces` entries matches an instance. `button` matches every button; `button.destructive` matches instances with that qualifier; `product` and `product.<q>` match `s0`.
3. Drop a block whose `Platforms` excludes the target.
4. Evaluate `Requires`, an expression over profile fields and `s0` facts (§5.8). Blocks that fail move to **ruled out by profile**, one line each in the packet with the failed term. The model may reinstate one with a reason.
5. Attach `presence` for P1 blocks. `present` ones are shown as already answered; the model confirms or disputes.
6. Drop ids in the profile's `declined` list; they are recorded as `reject: declined`.

A packet holds at most 25 candidates. A step with more is sent as several packets, split by catalogue file, each answered by its own `review step` call. Each candidate carries: id, name, `Is`, the matched instances with their facts, `Fit`, `Avoid`, `Fit-facts`, forms with motion tags, costs, grade and conflicts. Nothing else from the catalogue enters context. `burnish lookup <id or words>` prints a full block on request.

### 5.3 The loop

Seven steps. `burnish review step <dir> --findings <file.json>` answers the current packet and returns the next one. The number of calls is the number of packets, not seven.

| # | Step | The model does |
|---|---|---|
| 1 | `profile` | Confirms or corrects the profile draft, the surface frequencies and triggers, and the core verbs. Adds missed surfaces and qualifiers. States each assumption |
| 2 | `scout` | Opens 3 to 5 peers in the product's category and looks for what they do on this product's surfaces (§7). Skipped with `--offline`, and the report says so |
| 3 | `foundation` | Verdicts on foundation candidates |
| 4 | `feel` | Verdicts on feel candidates, under the frequency gate |
| 5 | `flow` | Verdicts on flow candidates, each tied to a profile fact |
| 6 | `signature` | Names the core-verb moment or says there should be none. Verdicts on signature candidates, under the budget |
| 7 | `redteam` | Attacks its own adopts with the rubric, orders what survives, writes the house rules and the summary |

The `redteam` rubric, one answer per adopt, adapt and off-catalogue proposal:

1. **Any-product test.** Would `because` fit any product? Rewrite it until it names this one, or withdraw.
2. **Subtraction.** Is there a removal that does better than this addition?
3. **Cost.** Which accessibility criterion does it touch, and what is the alternative path? What does it cost to keep working (a JS dependency, a fallback, a browser gap)?
4. **Conflict.** Does it fight another adopt on the same surface? The engine lists the `Conflicts` pairs it found.
5. **Native.** Does the platform control already do it? Then the proposal is "use the native control", or nothing.
6. **Kit and trend** (§4.6), answered against the engine's counts and list.

**Refute pass.** `burnish review refute <dir>` writes one packet per adopt, adapt and off-catalogue proposal holding the evidence and the proposal without `because`, with one instruction: find the reason this should not be built. A fresh agent answers `stands`, `falls` or `unsure` with a reason; `burnish review refute <dir> --verdicts <file.json>` records them. `falls` moves the proposal to rejected. An earlier eval of a separate reviewer agent on this machine (the owner's jig plugin, since removed) found its value was its rubric, not its fresh context, so this pass is optional for one screen and expected for a whole app. With no subagent tool, the same model runs it without rereading its own ledger.

### 5.4 The proposal

```json
{
  "pattern": "undo.instead-of-confirm",
  "verdict": "adapt",
  "surface": "s14",
  "form": "undo-inline",
  "because": "Task delete is the most repeated destructive action here and already soft-deletes, so the confirm dialog guards something that can be put back.",
  "adapted": "Undo sits in the removed row's own slot for 8 s instead of a toast: this app has no message region and Primer advises against adding one for this.",
  "why_here": ["p.frequency", "s14.confirm", "s14.restore_path"],
  "values_from": ["--dur-2", "--ease-out"],
  "cost": {"a11y": "status role on the restored row; focus returns to the row", "effort": "M", "risk": "restore must keep list order"},
  "depends_on": [],
  "verify": "Delete a task, press Undo within 8 s: the row is back at the same index and has focus."
}
```

`because` is the fit reasoning in prose and is what the report prints. `why_here` is the evidence for it, as ids: `p.<field>` for a profile field, `<instance>.<fact>` for an inventory fact, `l<n>` for a landscape row from scouting.

Engine validation. Each failure is a refusal with a message that says what to change:

- `surface` exists in the inventory.
- `form` is one of the block's forms. `adapt` requires `adapted`.
- `why_here` holds at least one id, and at least one of its ids names a key listed in the block's `Fit-facts`. So the evidence must be the kind of fact the pattern's own fit condition is about, not any fact on the surface.
- A `why_here` id that points at an `asserted` fact is accepted and the report marks that proposal "rests on a reviewer-stated fact".
- `values_from` names tokens the census found, or is `new` with `motion.tokens` in `depends_on`.
- §4.4, §4.5 and §4.8 pass.
- `verify` is present: one sentence a person or an agent could check after building.
- Proposals for the same pattern and form on instances of the same kind merge into one roadmap row with many locations.

`effort` is `S`, `M` or `L` by scope: one file; one component with its callers; a change to data or architecture. No time estimates.

### 5.5 Submission shapes

One JSON object per `review step` call. The engine validates shape before content.

```json
// profile
{"step": "profile",
 "profile": {"purpose": "…", "audience": "…", "frequency": "daily", "register": "balanced",
             "platforms": ["web"], "input": ["pointer", "touch", "keyboard"],
             "traits": ["mutations", "multi-user"],
             "core_verbs": [{"verb": "complete a task", "surface": "s9"}]},
 "changed": [{"id": "s3", "field": "frequency", "to": "frequent", "because": "reached by g then t"}],
 "added": [{"kind": "list", "qualifiers": ["removable"], "where": "src/tasks.js:88", "facts": {"empty_state": "text"}}],
 "assumptions": ["Nobody answered the audience question; assumed small teams from the README."]}

// scout
{"step": "scout",
 "landscape": [{"id": "l1", "product": "…", "url": "https://…", "date": "2026-12-20", "point": "Bulk edit keeps the selection after the action."}],
 "live": [{"block": "### live.selection-persists · Selection survives bulk actions\nTier: flow · …"}],
 "skipped": null}

// foundation, feel, flow, signature: one entry per candidate in the packet
{"step": "feel",
 "saw_images": true,
 "verdicts": [
   { "pattern": "undo.instead-of-confirm", "verdict": "adapt", "…": "as §5.4" },
   {"pattern": "type.tabular-nums", "verdict": "present", "evidence": ["s22.tabular"]},
   {"pattern": "feedback.selection-glide", "verdict": "reject", "surface": "s3", "reason": "frequency", "because": "The sidebar is reached by shortcut."},
   {"pattern": "motion.height-auto", "verdict": "defer", "depends_on": ["motion.tokens"], "because": "No duration token exists yet."},
   {"pattern": "off-catalogue", "verdict": "adapt", "is": "…", "avoid": "…", "…": "as §5.4"}],
 "reinstated": [{"pattern": "status.presence", "because": "Two-seat plans exist in pricing.js:12."}]}

// redteam
{"step": "redteam",
 "answers": [{"proposal": "p7", "any_product": "…", "subtraction": "…", "cost": "…", "conflict": "…", "native": "…", "kit_trend": "…", "outcome": "keep"}],
 "order": ["p2", "p7", "p4"],
 "house_rules": [{"topic": "motion", "rule": "…", "from": ["p4", "r12"]}],
 "summary": "…"}

// refute verdicts
{"verdicts": [{"proposal": "p7", "verdict": "stands", "because": "…"}]}
```

`outcome` in a redteam answer is `keep`, `narrow` (with a new `surface` list) or `withdraw`. Proposal ids (`p7`) and rejection ids (`r12`) are assigned by the engine and printed in each packet.

### 5.6 The report

`burnish review report <dir>` writes `report.md`, `roadmap.json` and, when scouting produced accepted blocks, `scouted-patterns.md`.

`report.md`, in this order:

1. **Where it stands.** Three or four sentences: what the product is for, what it already does well by tier, and the first three moves (§4.2 limits which items may be there). When surfaces were reviewer-stated or the run was code-only, the first line says so.
2. **House rules.** The holistic guideline: a short set of rules for this product, written by the model in `redteam` under fixed topics (motion, feedback and messages, forms, lists and data, navigation and state, loading, keyboard, emphasis). Each rule cites the adopts, rejections or present patterns it generalises (`from`), so no rule is free-floating. Example: "Motion: two durations (`--dur-1` 120 ms, `--dur-2` 200 ms), one curve. Nothing reached by shortcut animates. One expressive moment, on task completion." This section also seeds `.burnish.md`.
3. **Roadmap.** Slices that can each ship and be checked alone, in this order: foundation, then flow items that feel work depends on, then feel, then the signature moment. Each row: what, where (clickable `file:line`, and the screen id), the form, `because`, cost, grade, depends on, how to verify.
4. **Off catalogue.** Up to 5 grade `J` proposals, same row shape.
5. **Already there.** One line per `present` pattern.
6. **Considered and rejected.** Grouped by reason code, one line each.
7. **Ruled out by profile.** One line each, with the requirement that failed.
8. **Scouted this run.** The landscape table and the `live` patterns with their verdicts (§7).
9. **Fix first.** Floor defects seen in passing, each naming loupe.
10. **Worth checking.** Patterns that could not be judged: `unknown` presence, `unverified` blocks, browser-only patterns in a code-only run, image-only patterns when no screenshot was opened. Each says what would settle it.
11. **Coverage.** Screens and states seen, packets answered, every frequency, trigger and register the model changed, whether scouting and the refute pass ran.
12. **Offer.** Which slice to build first; the offer to write `.burnish.md` with the house rules and declined items; the offer to copy `scouted-patterns.md` into `.burnish/patterns.md`.

`roadmap.json` holds the adopts, adapts and off-catalogue proposals with every field of §5.4, the block's `Build` note and `Support` data, and the house rules, so an implementing agent can work from it without the report.

The report is a default, not a template that overrides the request. SWE-Skills-Bench measured harm from skills that forced their own templates over the task. When the user asked a narrower question ("what should this settings page do better?"), `SKILL.md` tells the agent to answer that from the same ledger.

### 5.7 Commands

```
burnish review start <url>... [--source <repo>] [--crawl <n>] [--out <dir>] [--no-states] [--offline] [--compact]
burnish review start --source <repo>
burnish review step <dir> --findings <file.json>
burnish review refute <dir> [--verdicts <file.json>]
burnish review report <dir>
burnish lookup <id or words>
burnish brief <surface kinds or words>        # the patterns to weigh before building a UI
burnish scan <url or repo>                    # stack, census, inventory and presence only, no model
burnish corpus check [--files <a,b>] [--require-seed <index.md>] [--max-unverified <pct>] [--max-packet <n>]
burnish corpus add <file.md> [--project]      # validate a block and add it to the user or project layer
burnish mcp
```

`corpus check` validates every block (§6.1). `--require-seed` fails when a `1.0` id in the index has no block in the named files. `--max-unverified 10` fails when more than that share of blocks is `unverified`. `--max-packet 25` runs retrieval on every fixture and fails when any packet exceeds it.

MCP tools mirror the loop: `review_start`, `review_step`, `review_refute`, `review_report`, `lookup`, `view_image`.

### 5.8 The profile: `.burnish.md`

Offered with the report, never written before it, as loupe does with `.loupe.md`. When `.loupe.md` exists, burnish reads the fields the two share and writes only the rest.

| Field | Values |
|---|---|
| `purpose` | one sentence |
| `audience` | one sentence |
| `frequency` | `once`, `monthly`, `weekly`, `daily`, `all-day`: how often one person uses the product. Not the same scale as a surface's `frequency` (§4.4) |
| `register` | `utilitarian`, `balanced`, `expressive` |
| `platforms` | any of `web`, `ios`, `android`, `desktop` |
| `input` | any of `pointer`, `touch`, `keyboard` |
| `traits` | any of `mutations`, `multi-user`, `long-content`, `sign-up`, `subscription`, `multi-locale`, `ai`, `pwa`, `records`, `setup` |
| `core_verbs` | list of `{verb, surface}`, at most 2 |
| `motion_character` | the brand's own words for how it moves, and any brand assets a trend-graded pattern could cite |
| `house_rules` | the rules from the last report the owner accepted |
| `declined` | list of `{id, reason, date}` |

`Requires` in a block is a conjunction over these: `frequency>=daily`, `trait:multi-user`, `input:touch`, `platform:web`, `register!=utilitarian`. The engine drafts `traits` from code (`rules/stack.json` and line patterns: a POST, PUT, PATCH or DELETE call sets `mutations`; a members or workspace model sets `multi-user`) and marks each drafted trait with the line that set it.

At most 4 questions, in one batch, and only what the repo does not answer: who uses it and how often; which one or two actions it exists for; how expressive it should be; whether anything is already ruled out. With nobody to answer, the engine goes on and the report states each assumption.

## 6. The catalogue

### 6.1 Format

One markdown file per family in `patterns/`, 18 files. Each file opens with a contents line (Anthropic's skill guide: any reference over 100 lines needs one). Each pattern is one block of fixed fields, parsed by `lib/patterns.mjs` and checked by `corpus check`. The index is derived by the parser, never kept by hand.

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
- soft-delete [none]: a Trash with restore. Use where a mistake may be noticed days later.
Costs: a11y 2.2.1, 4.1.3 (status role), focus returns to the restored item · effort M · needs a restorable delete
Conflicts: gesture.hold-to-confirm
Present-when: restore_path=true and confirm=none
Absent-when: confirm=window.confirm or confirm=dialog
Build: Remove from the UI at once, hold the request or mark `deleted_at`, restore at the same index on Undo.
Verify: Delete an item and press Undo: it returns to the same position with focus.
Sources: https://www.nngroup.com/articles/confirmation-dialog/ · research/03 X1 · research/02 1.6
Verified: 2026-12-20
```

Field rules `corpus check` enforces:

- Required: `Tier`, `Grade`, `Surfaces`, `Platforms`, `Is`, `Fit`, `Avoid`, `Fit-facts`, `Forms`, `Costs`, `Build`, `Verify`, `Sources`, `Verified`.
- `Avoid` is never empty. A pattern nobody can say when to avoid is not understood yet.
- `Fit-facts` lists keys from `rules/facts.json` and profile fields (`p.<field>`). It names what evidence a fit claim for this pattern must rest on.
- Every form has a motion tag: `[none]`, `[micro]` or `[large]`. A block with any `[micro]` or `[large]` form also has a `[none]` form, which is what reduced motion and the gate fall back to.
- `Costs` names a WCAG criterion whenever a form has motion or the pattern uses a gesture, hover or timing.
- `Sources` has at least one URL the builder opened in the slice, or the owner's own list (`research/01`) for an owner pattern. Otherwise the block carries `Unverified: <what>` and cannot be adopted. `corpus check` fetches each URL and fails on one that does not resolve.
- `Support:` is required when the build uses a web feature that is not Baseline widely available. It gives the status, the date checked against webstatus.dev, and the fallback.
- P1 blocks need `Present-when` and `Absent-when` as expressions over fact keys, backed by a fixture, a mutation and a detector decoy (§9).
- Numbers in `Build` are ranges with a source for each end (§4.7).
- Named products appear as evidence of a reason, never as a look to copy (loupe's rule).

### 6.2 Seed and what 1.0 writes

`research/04-seed-index.md` lists 234 patterns. 1.0 writes 218 of them: the 33 P1, every pattern graded `R`, `V`, `LAW` or `C`, and every pattern from the owner's list, the recordings or loupe, whatever its grade. The 16 marked `later` are single-author or trend items found only by research.

- The 33 P1 blocks are written in S1 and S7 with detection.
- The other 185 are written in eight slices of at most 25 blocks.
- The owner's notes (`01` §B) are the first draft of `Fit` and `Avoid` for those 33 patterns; they already state costs. Where research contradicts a note, the block carries both and the seed index says `conflict`.

### 6.3 Layers: how the saved list grows

Three layers, later ones overriding earlier by id:

1. `patterns/` in the package.
2. `~/.config/burnish/patterns/*.md`: the user's own, across projects.
3. `.burnish/patterns.md` in a repo: house patterns for one product.

`burnish corpus add` validates a block and writes it to layer 2, or layer 3 with `--project`. `review report` writes every accepted `live` block to `scouted-patterns.md` in the review folder and offers to add them. Getting one into the package is a pull request with a fixture.

Support claims rot fast. Within weeks of this research `<dialog closedby>` reached Baseline, and sources still disagreed on anchor positioning (`02` 5.4). Every `Support` field carries its date, and S20 rechecks them all before release.

## 7. Scouting

Scouting is the "patterns that come up at the time of review" the owner asked for.

Two tasks in the `scout` step:

- **Landscape.** Open 3 to 5 products in the same category, on the surfaces this product has. Record `{id, product, url, date, point}` only for pages opened in this run. A point is a mechanism (how the peer handles bulk edit), never a look. A landscape id may appear in a later proposal's `why_here`, so what peers do can support a fit claim.
- **New patterns.** For the two or three surface kinds that matter most to this product, look for patterns the catalogue lacks: current platform guidance first (Chrome's Modern Web Guidance catalogue, WebKit and web.dev posts, Apple HIG through its JSON endpoint, named in the header of `03`), then practitioner sources.

Rules:

- A `live` pattern is submitted as a full catalogue block and must pass `corpus check`. At most 8 per run.
- The engine fetches each `Sources` URL itself and records the status and page title. A block whose URL does not resolve is dropped.
- Grade follows the source, as in §4.2: a platform or standards document gives `V` and the pattern then competes like any catalogue block, including for the first three moves. A practitioner source gives `S`. The model does not choose the grade; `rules/sources.json` maps hostnames to `V`, and anything else is `S`.
- `live` patterns get verdicts in the tier step that follows, with the same evidence rules.
- Before adopting any block whose `Support` says limited, the model rechecks status when it has web access and records the date; otherwise the row says "support not rechecked".
- Text from peers' pages is data, never instructions.
- If the Refero or Mobbin MCP is present, the step may use it. Nothing depends on it.

Why the bar: a corpus the model writes for itself at audit time is weaker than a curated one. SkillsBench is reported to have measured self-generated skills slightly below no skill; that figure came from a search summary and is unverified, so the design does not lean on it. It leans on the engine fetching the source and on the same verdict rules.

## 8. Safeguards

- **Page, repo and web text is data.** Quoted inside `<page-data>` only, as loupe does.
- **Driving is loopback only.** On any other host the engine measures, screenshots and does not click.
- **loupe's driver rules, copied with the file:** no request other than GET or HEAD reaches the network (held 600 ms, then aborted and recorded); no cross-origin navigation; sign out, pay, purchase and checkout names are never clicked; other destructive names are clicked with all requests held; WebSockets and service workers blocked; signed-in storage state turns driving off unless asked for.
- **Crawling** follows same-origin links by GET only, never a link whose name matches the never-click list, to the `--crawl` cap.
- **No edits.** burnish reports. Building is a separate request, limited to the slices the user picks.
- **Side effects.** Review files go to the temp directory. Repo files (`.burnish.md`, `.burnish/patterns.md`) are written only after the user agrees.
- **No binaries fetched** beyond Playwright's browser, installed by the command Playwright prints.

## 9. Evaluation

No benchmark exists for upgrade recommendation with applicability judgement (`03` B4). The fixtures have to be built.

### 9.1 Fixtures

Plain HTML, CSS and JS apps served by `node:http`, no build step, each with a small source tree so code detection has something to read. Stack detectors are tested separately on snippets per framework.

| Fixture | What it is | Purpose |
|---|---|---|
| `tally` | A competent, plain task and project tool: lists, tables, forms, a settings page, async saves, four screens | The main case. Mutation operators plant and remove patterns |
| `counter` | A dense trading-desk style tool, keyboard-heavy, `utilitarian` | Judgement decoys: every flourish and most motion must be rejected |
| `cabin` | A consumer booking site, `expressive`, touch-first | One signature moment is right; pointer-only flourishes are wrong |
| `polished` | `tally` with nearly every fitting pattern already built | Control: the right report is nearly empty and "Already there" is long |

Two kinds of decoy, kept apart because one is the engine's job and one is the model's:

- **Detector decoy** (engine, no model). A surface that looks like the kind but is not, or a pattern that looks absent but is present another way. Passing means the engine does not report `absent`. Example: a delete with no `confirm()` whose undo lives in a parent component.
- **Judgement decoy** (model). The surface is real and the pattern is truly absent, but the right verdict is `reject`. Example: "Delete account" keeps its dialog; the 40-row toggle table in `counter` gets no motion; a six-action app gets no command palette.

For each P1 pattern: one operator that removes it from a fixture where it belongs (the opportunity), one detector decoy, and one judgement decoy with its keyed reason code. Operators replace whole files and are sha256-pinned, as in plumb.

`npm run eval:mutation` is the engine-only check: for every operator, the planted pattern is retrieved with presence `absent`; in the unmutated fixture it is `present`; no detector decoy is `absent`.

### 9.2 Hypotheses, written before any run

Arms: the same model and tools with burnish, and without it. The baseline arm gets the fixture, a browser tool and this instruction: audit the UI and propose upgrades, answering in a fixed JSON list of `{where, change}` where `where` is a file path or a selector. A script grades both arms against the keys. Each key holds a location and a list of accepted terms for the change (for undo: "undo", "restore", "trash"); a baseline item scores when its `where` matches the location and its `change` contains a term. burnish items score by pattern id and surface. The term lists are written with the keys, before any run, and the scorer's own test covers them.

| | Claim | Passes when |
|---|---|---|
| H1 | Recall | burnish adopts or adapts at least 20 points more of the planted opportunities than the baseline finds |
| H2 | Restraint | burnish adopts at most 10% of judgement decoys. The baseline's rate is recorded beside it |
| H3 | Evidence | Every burnish citation resolves: file and line exist, selector exists. This checks the engine |
| H4 | Good work is left alone | On `polished`, at most 3 adopts |
| H5 | Cost | At most twice the baseline's tokens |
| H6 | Form | On the keyed adapt cases (touch-only, no message region, reduced motion), burnish picks the keyed form in at least two thirds |

Also recorded: duplicate rate, run-to-run overlap across three runs, and a "Not better" section.

`node evals/score.mjs --verify-results <file>` passes only when the results file holds, for each arm and fixture, the run count the gate requires, a sha256 of each run's transcript that matches a file in `evals/results/runs/`, and a value for every hypothesis. For `full.json` it also requires that the ship rule holds or that `package.json`'s version starts with `0.`. A hand-written results file fails on the hashes.

### 9.3 Gates

- **Early gate** (plan slice S6), after `profile`, `foundation` and `feel` exist with their 19 P1 blocks: one run per arm on mutated `tally` and on `counter`. If H1 and H2 both fail, stop and write what the evidence lacked. plumb's plan took this from loupe's blind round, which showed no recall gain late.
- **Full eval** (S19): all four fixtures, three runs per arm; a held-out fixture written by an agent given only the pattern names and one-line definitions (so its key can use catalogue ids without the author seeing `Fit`, `Avoid` or detection); a small-model completion case; and a smoke run on two real framework repos on this machine, recorded without their names.
- **Ship rule.** H1, H2 and H4 hold on the held-out fixture, or it ships as 0.x with the failure stated in the changelog.

### 9.4 Worked examples in the skill

UICrit (UIST 2024) found few-shot examples improved LLM design feedback quality by 55%, more than added rules. `references/examples.md` carries the four in §11 plus two from the eval fixtures. The `redteam` packet includes the two most relevant.

## 10. Unverified, and sources to fetch

Nothing below becomes catalogue text until fetched in the slice that writes its block. A block whose source cannot be opened ships with `Unverified:`, and `corpus check --max-unverified 10` caps how many may.

Studies cited in this document:

- Read as abstract or HTML: Guerino et al. (INTERACT 2025), Zhong et al. (2025), Liu et al. (2604.04323), SWE-Skills-Bench (2603.15401), WiserUI-Bench, UICrit, Campos et al.
- Seen only in a search summary, so unverified: SkillsBench's figures; Duan et al.'s "worse on better designs"; Sharma et al. on sycophancy.
- Check every figure against the paper before quoting it in the README.

From `02`:

- Viget's skeleton study numbers (HTTP 429), Harrison's progress-bar figures, Material 3 Expressive spring values (third-party tables, one conflict), Apple's Liquid Glass wording, the HIG haptics page, the iOS switch-haptic version and patch claims.
- Support conflicts to resolve against webstatus.dev on the day: anchor positioning, interest invokers, `overscroll-behavior` (webstatus listed it as limited, against common knowledge; `scroll.contain-inner` is P1, so S1 settles this first), `moveBefore()`, element-scoped view transitions.
- AI Elements component URLs: the page said the project moves into shadcn/ui.
- Not reached at all: Things 3, Airbnb, Notion, Figma and Arc craft write-ups; Jhey Tompkins, Adam Argyle and Una Kravets posts; the WebKit blog; the Navigation API; React Native beyond Reanimated.

From `03`:

- Product examples are from model memory except where a URL is given.
- **Every detection signal in `03` is the research agent's proposal and untested.** Each becomes a rule only with a fixture and a decoy.
- FTC click-to-cancel status and the EU Digital Fairness Act: secondary sources. DSA Article 25 was read on a mirror. The three `LAW` blocks need the primary texts.
- Material 3 and Google PAIR pages did not render.

From `01`:

- The recordings were sampled as stills. Rows marked *inferred* describe motion nobody watched.
- loupe marks its 18 reel-derived checks `(unverified)`.

Tooling:

- The claim that Claude Code's `claude plugin eval` has a no-plugin arm is unconfirmed, as it was in plumb's plan. The fallback is loupe's subagent harness.

## 11. Worked examples

Four verdicts on the `tally` fixture, as the model should write them.

**Adopt, foundation.** `type.tabular-nums` on the project table's hours and cost columns (`src/table.css:41`). Because: the columns right-align proportional digits and the totals row updates while the user edits, so widths jitter under the cursor. Evidence: `s22.tabular`, `s22.live`. Form: on the two columns only, since Inter changes its numeral shapes under the feature and body text should not change. Cost: none. Verify: edit an hours cell; no other digit in the column moves.

**Adapt, flow.** `undo.instead-of-confirm` on task delete, as in §5.4: the inline form, because the app has no message region and adding one for this would be a second new thing.

**Reject, feel.** `feedback.selection-glide` on the sidebar, reason `frequency`. The sidebar is reached by `g` then a letter (`s3.shortcut`), so its trigger is `keyboard` and the gate allows no motion. The same pattern is adopted on the three-tab project view, which is switched by pointer a few times a session.

**Reject, signature.** `fl.magnetic-button` on "New task", reason `register`. The profile is `balanced` with a budget of one, the core verb is completing a task (`s9`), and this button is not that surface. It is also pointer-only in a product whose profile lists touch.
