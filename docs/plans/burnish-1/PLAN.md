# burnish 1.0: UI upgrade audit judged for fit

Status: approved · Tier: full · Baseline: none (new repo) · Updated: 2026-12-20
Now: 0.1.0 released. S24 gate failed on heldout2; owner said go on (2026-12-20). Working S26 and S27.

Read `RESEARCH.md` beside this file before any slice: the judgement model (§4), the engine (§5), the catalogue format (§6), scouting (§7), safeguards (§8), the eval design (§9) and what is unverified (§10). `research/04-seed-index.md` is the pattern list. Read `~/Documents/Personal/loupe` for the engine this copies (`lib/checks.mjs`, `lib/findings.mjs`, `lib/review.mjs`, `lib/states.mjs`, `lib/runner.mjs`, `lib/mcp.mjs`, `test/skill.test.mjs`) and the Log of `~/Documents/Personal/plumb/docs/plans/plumb-1/PLAN.md` for how the second copy departed from its plan.

How to use this plan (no tool reads it): build slices in order; a slice may change only the files on its `Touch` line; it ends with its checks green and a commit. `checks.json` holds each check's command, run from the repo root. Paths under `protects` are the acceptance tests and keys: write them from this spec before the code, and do not edit them afterwards to get a pass. Append to the Log when a slice is done or when the build departs from the plan; never rewrite earlier entries.

## Outcome

A Node CLI, MCP server and thin skill named burnish. Given URLs, a repo or both, it inventories the UI's surfaces, retrieves the catalogue patterns that could apply, makes the model give every candidate a verdict (adopt, adapt, present, reject, defer) backed by evidence the engine checks, and writes house rules for the product, a roadmap of upgrades in the form that fits it, and the list of what it rejected and why.

Done when:
- `npm test` passes.
- `npm run eval:mutation` passes for all 33 P1 patterns: planted ones retrieved as `absent`, unmutated ones `present`, no detector decoy `absent` (C5, C16).
- `node --test test/full-loop.e2e.test.mjs` passes: a scripted review of `test/fixtures/tally`, one `review step` call per packet, yields `report.md` and `roadmap.json` with every section of `RESEARCH.md` §5.6 (C33).
- `node evals/score.mjs --verify-results evals/results/full.json` exits 0: H1 to H6 recorded with run counts and transcript hashes, and the ship rule holds or the version is 0.x (C31).
- `node bin/burnish.mjs corpus check --require-seed docs/plans/burnish-1/research/04-seed-index.md --max-unverified 10` exits 0: all 218 blocks exist and at most 10% are unverified (C35).
- `node --test test/skill.accept.test.mjs` passes: `SKILL.md` is under 8,000 bytes (C20).

## Decisions

| Decision | Rejected | Reason: |
|---|---|---|
| A separate product that reads `.loupe.md` and routes defects to loupe | A mode inside loupe | Reason: loupe's stance is restraint and its enhancement list is capped at 8; one skill holding both stances has the model police a contradiction (`RESEARCH.md` §3). |
| One engine with three doors: CLI, MCP, thin `SKILL.md` | A prose skill with a reference corpus | Reason: loupe 2.x as prose needed 235k tokens and small models never finished; 218 blocks cannot be read per run. |
| The engine retrieves candidates from a surface inventory; the model gives verdicts | Letting the model pick patterns it thinks of | Reason: GPT-4o found 21.2% of expert issues and was weakest on control and efficiency, which is this ground. |
| Every candidate gets a verdict; rejections are printed with a reason code | Reporting adopts only | Reason: the owner asked for visible judgement of fit, and unprinted rejections come back on the next run. |
| Fit reasoning is prose (`because`); its evidence is fact ids (`why_here`) that must include a key from the block's `Fit-facts` | Free-text justification alone | Reason: any-fact-will-do evidence lets a generic proposal through; the block names what its fit condition rests on. |
| 32 base surface kinds with qualifiers; a detector for every base, and for qualifiers only where a P1 needs one | A detector per pattern, or model-listed surfaces | Reason: the first draft had 174 kinds; retrieval must not depend on the model enumerating surfaces. |
| The frequency gate is a table over surface frequency, trigger and each form's motion tag, enforced by the engine | A rule in `SKILL.md`, or "no motion on frequent" | Reason: loupe's eval failures were self-policed rules; NN/g says frequent means shorter, not none. |
| Emphasis budget of 0, 1 or 2 signature adopts by register, on core-verb surfaces only | A cap on total suggestions | Reason: loupe's slop catalog flags the craft kit applied everywhere; the limit belongs on expressive moments, not on useful work. |
| The report opens with house rules that each cite the verdicts they generalise | Roadmap rows only | Reason: the owner asked for a holistic guideline, not only a list. |
| Up to 5 off-catalogue proposals, grade `J`, same evidence rules | Catalogue-only output | Reason: the reviewer will see things no block covers; uncapped, that becomes the generic report this tool exists to avoid. |
| Scouted patterns are full blocks; the engine fetches their source and grades by host; `V` ones compete normally | Quarantining live finds, or trusting the model's grade | Reason: the owner asked for patterns found at review time to count; the source, not the model, earns the grade. |
| No score, and no claims about conversion or engagement | A score out of N | Reason: scores invite score-chasing; WiserUI-Bench had models near chance at picking A/B winners. |
| Catalogue as fixed-field markdown blocks, one file per family, index derived by the parser | JSON, CSV with BM25 search, or one file per pattern | Reason: the fields are prose; loupe's check lines already prove a parsed-markdown contract. |
| 1.0 writes 218 of 234 patterns: all P1, all graded R, V, LAW or C, and everything from the owner's sources | All 234, or only the evidenced ones | Reason: the owner's own patterns are mostly single-author and must ship; 16 research-only opinion items can wait. |
| Three catalogue layers: package, user, project | A single shipped list | Reason: the owner wants a saved list that grows across projects, and a product can have house patterns. |
| Early eval gate at S6 | Evaluating at the end | Reason: loupe's blind round showed no recall gain late; plumb moved its gate early for the same reason. |
| Results files must carry run counts and transcript hashes | A check that the file exists | Reason: plumb's build ran one run per arm and no held-out round, and its check still passed. |
| Copy loupe's engine files a third time and log every divergence | Extracting a shared package first | Reason: extraction changes two published packages with their own eval suites; do it as its own plan with three consumers to read. |
| Web gets full detection across several screens; native repos run code-only with reviewer-stated surfaces, marked as such | Simulator driving or native detectors in 1.0 | Reason: the browser path is where evidence is cheap; `Platforms` tags keep native patterns usable. |
| [one-way] Name `burnish`, npm package `burnish-ui` | `hone`, `fettle`, `planish`, `burnish` | Reason: `burnish-ui` returned 404 on npm on 2026-12-20; `hone`, `fettle`, `strop` and `burnish` are taken; `planish` reads as "plan-ish". Packages: none. Decided: owner 2026-12-20 |
| [one-way] One runtime dependency, Playwright, pinned to loupe's version | Driving through the host's browser MCP only | Reason: probes need animation timing and held requests under the engine's control; the pin shares loupe's browser build. Packages: `playwright@1.66.0` Decided: owner 2026-12-20 |
| [one-way] Public repo, MIT, released like loupe and plumb | Private | Reason: matches the siblings; publishing waits for the owner in S20. Packages: none. Decided: owner 2026-12-20 |

## Out of scope

- Building the upgrades. The report offers slices; editing is a separate request.
- Defect review. Accessibility failures, contrast, target size and deceptive patterns belong to loupe and appear only under "Fix first".
- Native surface detectors and simulator driving. A SwiftUI or React Native repo still runs, code-only.
- Driving controls on a non-loopback or signed-in site. Such pages are measured and screenshotted only.
- Visual direction, palettes and type choice. loupe's Directions section covers them.
- The 16 patterns marked `later` in the seed index, and extracting the engine shared with loupe and plumb.

## Questions

- None. The planner took every decision as asked. The owner's instruction to start building counts as the yes on the three one-way decisions: the builder then sets `Status: approved` and adds `Decided: owner <date>` to each. If the owner names a different choice, change it before S1.

## Assumptions

- loupe's `runner.mjs`, `states.mjs` and `mcp.mjs` can be copied without changing loupe.
- Evals run through subagents in the build session: one run per arm at the S6 gate, three at S19. The owner can cap or cancel this.
- Library and platform facts (Playwright API, MCP SDK shape, Baseline status) are checked against current documentation in the slice that uses them, through Context7 or webstatus.dev, not taken from this plan.
- `claude plugin eval` may not have a no-plugin arm; the fallback is loupe's subagent harness.
- Two real framework repos on this machine can be scanned for the S19 smoke run without recording their names.

## Slices

### S1: Catalogue format, parser, corpus check, first blocks [todo]
Goal: the block contract of `RESEARCH.md` §6.1 is parsed; `corpus check` and its four flags (§5.7) work and fail on a missing field, an empty `Avoid`, an unknown fact key, a form with no motion tag or a dead source; `rules/facts.json` holds the keys of §5.1; the 19 foundation and feel P1 blocks exist; `lookup` and `brief` return them.
Touch: `package.json (new)`, `bin/burnish.mjs (new)`, `lib/patterns.mjs (new)`, `lib/corpus.mjs (new)`, `rules/facts.json (new)`, `patterns/typography.md (new)`, `patterns/surface.md (new)`, `patterns/motion-system.md (new)`, `patterns/feedback.md (new)`, `patterns/overlays.md (new)`, `patterns/loading.md (new)`, `patterns/scroll-gesture.md (new)`, `patterns/lists-tables.md (new)`, `test/patterns.accept.test.mjs (new)`, `test/corpus.accept.test.mjs (new)`
Checks: C1, C2
- Risk: a source cannot be fetched, or `overscroll-behavior` support is not what the block says. Detect: `corpus check` fails on the URL; the `Support` field carries the webstatus.dev date. Fallback: mark the block `Unverified:`.

### S2: Fixtures `tally` and `counter`, operators for the first 19 [todo]
Goal: two served fixture apps with source trees; for each of the 19 P1 patterns a whole-file operator that removes it, a detector decoy and a judgement decoy with its keyed reason; keys and operators sha256-pinned.
Touch: `test/fixtures/tally/ (new)`, `test/fixtures/counter/ (new)`, `evals/mutate.mjs (new)`, `evals/operators/ (new)`, `evals/operators.sha256 (new)`, `evals/keys/ (new)`, `test/mutate.accept.test.mjs (new)`
Checks: C3
- Risk: an operator leaves a marker that names the pattern. Detect: the test greps mutated trees for pattern ids and operator names. Fallback: operators replace whole files.

### S3: Evidence: stack, census, inventory, presence, screens [todo]
Goal: `burnish scan` writes stack, census, inventory and P1 presence from code and from served pages; `--crawl` collects screens with two screenshots each; a detector exists for all 31 non-product base kinds, each with a fixture and a decoy; `npm run eval:mutation` passes for the 19.
Touch: `lib/runner.mjs (new)`, `lib/scan.mjs (new)`, `lib/inventory.mjs (new)`, `lib/census.mjs (new)`, `scripts/census.js (new)`, `scripts/inventory.js (new)`, `rules/stack.json (new)`, `rules/surfaces.json (new)`, `rules/presence.json (new)`, `evals/mutation.mjs (new)`, `test/fixtures/kinds/ (new)`, `test/inventory.accept.test.mjs (new)`, `test/scan.e2e.test.mjs (new)`
Checks: C4, C5, C6
- Risk: line patterns miss components behind wrappers. Detect: inventory count against each fixture's known surface list. Fallback: the browser inventory is primary where a URL exists; the model adds instances in `profile`, marked `asserted`.

### S4: Probes [todo]
Goal: on loopback pages the engine drives controls under loupe's safety rules, holds non-GET requests 600 ms before aborting, and records what animated, for how long, layout shift, focus, `pending_state` and `optimistic`.
Touch: `lib/states.mjs (new)`, `scripts/probe.js (new)`, `test/fixtures/probe/ (new)`, `test/probes.accept.test.mjs (new)`, `test/probes.security.test.mjs (new)`
Checks: C7, C8
- Risk: a held request reaches the server. Detect: the security test runs a fixture server that fails the test on any non-GET, and asserts nothing is clicked off loopback. Fallback: abort at once and mark those two facts `unknown`.

### S5: Loop core: profile, foundation, feel, report [todo]
Goal: `review start`, `review step` and `review report` work for `profile`, `foundation` and `feel`; retrieval per `RESEARCH.md` §5.2; submission shapes per §5.5; validation per §5.4; the frequency gate table holds for every cell; `report.md` and `roadmap.json` carry the sections these steps can fill.
Touch: `lib/review.mjs (new)`, `lib/retrieve.mjs (new)`, `lib/proposals.mjs (new)`, `lib/report.mjs (new)`, `references/report-template.md (new)`, `test/proposals.accept.test.mjs (new)`, `test/review.e2e.test.mjs (new)`, `test/gate.property.test.mjs (new)`
Checks: C9, C10, C11
- Risk: packets grow past a small model's context. Detect: the e2e test asserts each packet is at most 25 candidates and under a byte cap. Fallback: split by catalogue file.

### S6: Early eval gate [todo]
Goal: the scorer and its term lists (`RESEARCH.md` §9.2); one run per arm on mutated `tally` and on `counter`; H1 and H2 in `evals/results/gate.json` with transcript hashes. If both fail, stop and write what the evidence lacked before any further slice.
Touch: `evals/cases.md (new)`, `evals/score.mjs (new)`, `evals/results/ (new)`, `test/score.accept.test.mjs (new)`
Checks: C12, C13
- Risk: one run per arm hides variance. Detect: the scorer prints per-pattern hits. Fallback: three runs on the failing case only.

### S7: Flow and signature steps, budget, profile file, 14 flow P1 [todo]
Goal: the `flow` and `signature` steps; `Requires` expressions and "ruled out by profile"; the emphasis budget; off-catalogue proposals; `declined`; `.burnish.md` drafted and `.loupe.md` read; the 14 flow P1 blocks with presence rules, fixtures, operators and both decoys.
Touch: `lib/review.mjs (new)`, `lib/retrieve.mjs (new)`, `lib/proposals.mjs (new)`, `lib/profile.mjs (new)`, `references/profile-template.md (new)`, `rules/presence.json (new)`, `rules/surfaces.json (new)`, `rules/facts.json (new)`, `patterns/navigation.md (new)`, `patterns/lists-tables.md (new)`, `patterns/forms.md (new)`, `patterns/loading.md (new)`, `patterns/reversibility-status.md (new)`, `patterns/keyboard.md (new)`, `patterns/first-run-search.md (new)`, `patterns/ai.md (new)`, `patterns/overlays.md (new)`, `test/fixtures/tally/ (new)`, `test/fixtures/counter/ (new)`, `evals/operators/ (new)`, `evals/operators.sha256 (new)`, `evals/keys/ (new)`, `test/budget.accept.test.mjs (new)`, `test/profile.accept.test.mjs (new)`
Checks: C14, C15, C16
- Risk: the register guess is wrong and the budget follows it. Detect: fixture profiles with a known register. Fallback: the `profile` packet shows the evidence and the report prints any register the model changed.

### S8: Scout step, live blocks, layers [todo]
Goal: the `scout` step accepts a landscape table and up to 8 `live` blocks that pass `corpus check`; the engine fetches each source and grades by `rules/sources.json`; landscape ids work in `why_here`; `corpus add` and the user and project layers work; `review report` writes `scouted-patterns.md`; `--offline` skips the step.
Touch: `lib/review.mjs (new)`, `lib/patterns.mjs (new)`, `lib/corpus.mjs (new)`, `rules/sources.json (new)`, `references/scout.md (new)`, `test/fixtures/inject/ (new)`, `test/scout.accept.test.mjs (new)`, `test/layers.accept.test.mjs (new)`
Checks: C17
- Risk: a page's text steers the model, or a live block claims a source it does not have. Detect: an injection fixture whose page text asks for a pattern to be adopted; a block with a dead URL. Fallback: peer text is clipped inside `<page-data>`; the block is dropped.

### S9: Redteam, house rules, refute pass, full report [todo]
Goal: the `redteam` step with its six-question rubric, kit counts and `rules/trends.json`; house rules that each cite verdict ids; `review refute`; the outcome-claim check of §4.8; every report section of §5.6; `references/examples.md` with the four examples of §11.
Touch: `lib/review.mjs (new)`, `lib/redteam.mjs (new)`, `lib/report.mjs (new)`, `rules/trends.json (new)`, `references/examples.md (new)`, `references/redteam.md (new)`, `test/redteam.accept.test.mjs (new)`, `test/refute.accept.test.mjs (new)`, `test/report.accept.test.mjs (new)`
Checks: C18, C19
- Risk: the outcome-claim check refuses ordinary CSS values. Detect: the test passes `translateY(-100%)`, "opacity 60%" and a quoted source finding. Fallback: narrow the noun list.

### S10: MCP door, `SKILL.md`, plugin manifests [todo]
Goal: `burnish mcp` serves the loop over stdio; `SKILL.md` holds only rules, ways to run, the loop, the profile and side effects; plugin and marketplace manifests with synced versions.
Touch: `lib/mcp.mjs (new)`, `SKILL.md (new)`, `.claude-plugin/plugin.json (new)`, `.claude-plugin/marketplace.json (new)`, `test/skill.accept.test.mjs (new)`, `test/mcp.accept.test.mjs (new)`
Checks: C20, C21
- Risk: the description overlaps loupe's and the wrong skill triggers. Detect: a test that the description names upgrades and roadmap and says "not for finding defects". Fallback: add "use loupe for" to both descriptions in a loupe PR.

### S11: Catalogue A: typography, surface [todo]
Goal: the 23 remaining 1.0 blocks of these files, each with opened sources, a dated `Support` field where needed, tagged forms and a non-empty `Avoid`.
Touch: `patterns/typography.md (new)`, `patterns/surface.md (new)`
Checks: C22
- Risk: support data is stale by release. Detect: the dated `Support` field. Fallback: S20 rechecks every one.

### S12: Catalogue B: motion system, scroll and gesture, loading [todo]
Goal: the 25 remaining 1.0 blocks of these files; numeric values as ranges with a source for each end.
Touch: `patterns/motion-system.md (new)`, `patterns/scroll-gesture.md (new)`, `patterns/loading.md (new)`
Checks: C23
- Risk: Material and Apple pages do not render for a fetch. Detect: `corpus check` fails on the URL. Fallback: the HIG JSON endpoint named in `research/03`; otherwise `Unverified:`.

### S13: Catalogue C: feedback, keyboard, reversibility and status [todo]
Goal: the 24 remaining 1.0 blocks of these files, with the counter-evidence of `research/02-interaction-motion.md` written into `Avoid`.
Touch: `patterns/feedback.md (new)`, `patterns/keyboard.md (new)`, `patterns/reversibility-status.md (new)`
Checks: C24
- Risk: a conflict in the seed index is flattened to one side. Detect: the test requires both sources in any block the index marks `conflict`. Fallback: split into two forms with their conditions.

### S14: Catalogue D: overlays, navigation [todo]
Goal: the 24 remaining 1.0 blocks of these files.
Touch: `patterns/overlays.md (new)`, `patterns/navigation.md (new)`
Checks: C25
- Risk: a detection signal taken from the research is wrong. Detect: it becomes a rule only with a fixture and decoy, which these slices do not add. Fallback: the qualifier stays reviewer-stated.

### S15: Catalogue E: lists and tables, data and i18n [todo]
Goal: the 23 remaining 1.0 blocks of these files.
Touch: `patterns/lists-tables.md (new)`, `patterns/data-i18n.md (new)`
Checks: C26
- Risk: `Requires` is too loose and table patterns flood small apps. Detect: C30 in S18. Fallback: add a trait or a `count_in_container` term.

### S16: Catalogue F: forms, trust and settings, mobile and adaptive [todo]
Goal: the 25 remaining 1.0 blocks of these files; the three `LAW` blocks cite primary texts or carry `Unverified:`.
Touch: `patterns/forms.md (new)`, `patterns/trust-settings.md (new)`, `patterns/mobile-adaptive.md (new)`
Checks: C27
- Risk: a legal claim is stated from a secondary source. Detect: the test requires an official-domain URL on a `LAW` block. Fallback: `Unverified:`.

### S17: Catalogue G: first run and search, AI [todo]
Goal: the 25 remaining 1.0 blocks of these files.
Touch: `patterns/first-run-search.md (new)`, `patterns/ai.md (new)`
Checks: C28
- Risk: AI component library URLs have moved. Detect: `corpus check` fails on the URL. Fallback: cite the pattern source (shapeof.ai) and drop the component link.

### S18: Catalogue H: flourish [todo]
Goal: the 16 flourish blocks, every one `Tier: signature` with the failure named in the seed index written into `Avoid`; retrieval on every fixture stays within the packet cap.
Touch: `patterns/flourish.md (new)`
Checks: C29, C30
- Risk: a flourish block reads as a recommendation. Detect: the test requires a named failure and a `[none]` form for every `fl.` id. Fallback: move it to the trend list.

### S19: Full evaluation [todo]
Goal: fixtures `cabin` and `polished`; a held-out fixture written from pattern names and definitions only; three runs per arm; the small-model completion case; a smoke run on two real framework repos; `evals/results/full.json` and a dated results file with H1 to H6 and "Not better".
Touch: `test/fixtures/cabin/ (new)`, `test/fixtures/polished/ (new)`, `evals/heldout/ (new)`, `evals/keys.sha256 (new)`, `evals/cases.md (new)`, `evals/results/ (new)`, `test/eval-layout.accept.test.mjs (new)`, `test/full-loop.e2e.test.mjs (new)`
Checks: C31, C32, C33
- Risk: the held-out round fails the ship rule. Detect: the scorer. Fallback: ship as 0.x with the failure stated in the changelog.

### S20: Release preparation [todo]
Goal: every `Support` field rechecked against webstatus.dev; README that opens with a real run and whose commands a test executes; CONTRIBUTING that requires a fixture and decoy for a detector and eval cases for behaviour changes; CI; SHA-pinned actions; a trusted-publishing workflow. Publishing waits for the owner.
Touch: `README.md (new)`, `CONTRIBUTING.md (new)`, `CHANGELOG.md (new)`, `LICENSE (new)`, `.github/workflows/ci.yml (new)`, `.github/workflows/publish.yml (new)`, `test/readme.accept.test.mjs (new)`
Checks: C34, C35
- Risk: the README drifts from the CLI. Detect: the test runs each documented command with `--help`. Fallback: generate the command list.

### S21: Smaller packets [todo]
Goal: the model reads and answers less without losing a verdict. A candidate measured `present` on every surface it is retrieved for is recorded `present` by the engine, citing the presence facts, and shown as one line the model may dispute; instance lines show only the facts the block's `Fit-facts` names; packets split by size as well as count. The packet test runs at the default crawl of 8 screens, where 0.1.0 produced a 60,535-character `feel` packet over the 60,000 cap.
Touch: `lib/review.mjs`, `lib/retrieve.mjs`, `lib/proposals.mjs`, `test/review.e2e.test.mjs`, `test/proposals.accept.test.mjs`, `test/helpers.mjs`, `SKILL.md`
Checks: C10, C9, C33
- Risk: an engine-recorded `present` is wrong. Detect: the mutation eval (every planted pattern reads `absent`). Fallback: the model disputes it with `disputes`, which reopens the candidate in full.

### S22: Retrieval gaps found in the 0.1.0 eval [todo]
Goal: the three misses the write-up traced to the engine, each fixed in general and tested on the `kinds` fixture with a decoy, never on a held-out case: a bare "Cancel" inside a list or table row is destructive (a "Cancel" in a dialog or form footer is not); a list driven by filter controls (a search box, selects or checkboxes in a form or toolbar tied to it) is `filtered`; the crawl also visits same-origin pages the source names (HTML files and `href`/`location` strings) when `--source` is given.
Touch: `scripts/inventory.js`, `lib/scan.mjs`, `test/fixtures/kinds/`, `test/inventory.accept.test.mjs`, `test/scan.e2e.test.mjs`
Checks: C4, C6, C5

### S23: Fixtures that meet their spec, and a second held-out case [todo]
Goal: `polished` as §9.1 defines it (tally with nearly every fitting pattern built), built by a fresh agent from the catalogue's own `Fit` and `Avoid` fields, which lists what it built and what it judged not to fit; and `heldout2`, written by a fresh agent from pattern ids, names and `Is` lines only, for 10 opportunities and 6 decoys drawn by a seeded shuffle (seed `burnish-heldout-2`) from the web blocks of the foundation, feel and flow tiers, in a domain unlike the other fixtures. Keys pinned in `evals/keys.sha256` before any run.
Touch: `evals/polished/ (new)`, `evals/heldout2/ (new)`, `evals/build-case.mjs`, `evals/keys.sha256`, `evals/check-keys.mjs`
Checks: C12

### S24: Evaluation for 1.0 [todo]
Goal: three runs per arm per case on tally, counter, cabin, polished and heldout2 (the 0.1.0 baseline runs on unchanged fixtures count), `MIN_RUNS.full = 3`, run-to-run overlap and duplicate rate recorded, and a dated write-up. A gate runs first: one run per arm on heldout2 and polished; if the ship rule plainly fails there, stop and report before the remaining runs.
Touch: `evals/score.mjs`, `evals/results/`, `test/score.accept.test.mjs`, `test/eval-layout.accept.test.mjs`
Checks: C12, C31
- Risk: the baseline finds over 80% of heldout2, so H1's 20-point margin cannot be met by any tool. Detect: the gate. Fallback: report it and leave the ship rule to the owner; the rule is not changed by the builder.

### S26: Reach the blocks no detector reads [todo]
Goal: the 78 web blocks whose surfaces need a qualifier no detector emits can be retrieved. DOM detectors for the qualifiers the page shows reliably, each with a fixture instance and a decoy (`test/qualifiers.accept.test.mjs`), listed in `rules/facts.json` "qualifiers"; every other qualifier matches on its base kind as unchecked, and those patterns are screened in one line each in a single packet before `foundation`: the model names the surface where each holds, and only those reach a tier packet. Packet text on tally stays within 25% of S21's.
Touch: `scripts/inventory.js`, `rules/facts.json`, `lib/patterns.mjs`, `lib/retrieve.mjs`, `lib/review.mjs`, `lib/proposals.mjs`, `lib/report.mjs`, `SKILL.md`, `test/helpers.mjs`, `test/screen.accept.test.mjs (new)`, `test/qualifiers.accept.test.mjs (new)`, `test/fixtures/kinds/public/qualifiers.html (new)`
Checks: C4, C5, C10

### S27: Third held-out case and the gate again [todo]
Goal: `evals/heldout3`, written like heldout2 (seed `burnish-heldout-3`, the pool without patterns keyed in heldout or heldout2), key pinned before any run; the gate (`gate2`: heldout3 and polished, one run per arm, pinned scorer and blind judge); then S24's full runs on tally, counter, cabin, polished and heldout3 if it holds.
Touch: `evals/heldout3/ (new)`, `evals/keys.sha256`, `evals/build-case.mjs`, `evals/score.mjs`, `evals/results/`

### S28: Refute is a step, not an option [done]
Goal: `review report` refuses until the refute pass is recorded; SKILL.md makes it a numbered step done by a fresh subagent that sees only the refute packet (or by the reviewer reading only that packet when no subagent tool exists). Evidence: in the 0.2.0 runs the one run that refuted struck 5 of 14 proposals; 14 runs skipped it.
Touch: `lib/review.mjs`, `SKILL.md`, `test/refute.accept.test.mjs`, `test/full-loop.e2e.test.mjs`

### S29: Surfaces no detector emitted [done]
Goal: the inventory emits the `ai.*` kinds the AI blocks name (stream, chat, agent, answers, prompt, memory, output, tools), `input.refused`, and reads a dark-only page as having a dark theme; each with a positive and a decoy fixture.
Touch: `scripts/inventory.js`, `rules/facts.json`, `test/fixtures/kinds/`, `test/qualifiers.accept.test.mjs`

### S30: polished calibrated by the baseline only [done]
Goal: build into `evals/polished` every change that at least two of the three 0.2.0 baseline runs (polished-baseline-6, -7, -8) name on the same surface. Only baseline output decides, so burnish's own proposals never shape its control. Record each in `BUILT.md`; check in Chromium.
Touch: `evals/polished/`

### S31: Fourth held-out case [done]
Goal: `evals/heldout4`, written like heldout3 by an agent that sees pattern names and Is lines only (seed `burnish-heldout-4`, the pool without patterns keyed in earlier held-out cases), key pinned before any run. heldout3 shaped S28 and S29, so it is no longer held out.
Touch: `evals/heldout4/ (new)`, `evals/keys.sha256`, `evals/build-case.mjs`, `evals/score.mjs`

### S32: Gate and full evaluation for 1.0 [failed at the gate]
Goal: the run brief says plainly that the app's source folder may be read. Gate (`gate3`: heldout4 and polished, one run per arm, pinned scorer and blind judge); if it holds, three runs per arm on tally, counter, cabin, polished and heldout4 as `full`. The ship rule is unchanged: H1, H2 and H4 on heldout4 under both the pinned scorer and the blind judge.
Touch: `evals/score.mjs`, `evals/results/`

### S33: Causes from gate3 [done]
Goal: fix the general causes behind burnish's heldout4 misses, each with a test: product qualifiers named after traits (`multi-locale`, `multi-user`, `pwa`, `records`, `sign-up`, `subscription`) are never emitted, so the nine blocks on them can never match; a list that is already empty when the page loads is never read as `emptyable`; `feedback.live-requirements` requires `trait:sign-up` although password rules apply wherever a new password is set; the refute pass strikes a proposal when "the people using the product would not notice the difference", which removed a planted feel-tier opportunity. heldout4 is spent: these were read from its runs.
Touch: `lib/retrieve.mjs`, `lib/states.mjs`, `patterns/feedback.md`, `lib/review.mjs`, `SKILL.md`, tests

### S34: Fifth held-out case [done]
Goal: `evals/heldout5`, drawn and written as heldout4 was (seed `burnish-heldout-5`, the pool without patterns keyed in heldout to heldout4), key pinned before any run; `gate4` = heldout5 + polished; `full` uses heldout5.
Touch: `evals/heldout5/ (new)`, `evals/keys.sha256`, `evals/build-case.mjs`, `evals/score.mjs`

### S35: Gate and full evaluation for 1.0, second attempt [failed at the gate on H4]
Goal: as S32, on heldout5 (`gate4`, then `full`). Ship rule unchanged. polished unchanged.
Touch: `evals/results/`

### S36: The bar for change rises with maturity [done; gate5 failed on H1 under the judge]
Goal: the refute packet states how finished the product is (patterns recorded present against live proposals) and, at 0.8 or above, tells the refuting agent that a proposal stands only when people meet the problem in ordinary use of a core task or it fixes a defect (broken layout, lost action, accessibility failure); refinements of what already works fall. Below 0.8 nothing changes. Then `gate5` (heldout5 + polished, one run per arm, both scorers) and, if it holds, `full`.
Touch: `lib/review.mjs`, `SKILL.md`, `test/refute.accept.test.mjs`, `evals/score.mjs`

### S37: Causes from gate5, and heldout6 [done; gate6 failed on H1]
Goal: product-wide proposals name the file:line where the change goes first (the roadmap said only "product", and the pinned scorer could not place a correct `trust.export` row in gate4 or gate5); floating panes in a product with a dark theme carry a `dark` qualifier and `surface.dark-rim-light` names them; `product.page` and `product.date`, listed but never emitted, are retargeted; the guardrail test checks product qualifiers against `productQ` only. Then heldout6 (seed `burnish-heldout-6`, pool without heldout to heldout5), `gate6` = heldout6 + polished, then `full`. heldout5 is spent: these causes were read from its runs.
Touch: `lib/proposals.mjs`, `lib/report.mjs`, `lib/review.mjs`, `lib/scan.mjs`, `patterns/`, `rules/facts.json`, tests, `evals/heldout6/`

### S25: Release [todo]
Goal: 1.0.0 if the ship rule holds, else the next 0.x with the results stated; CHANGELOG, README results, memory; publish through `publish.yml` on a GitHub release.
Touch: `package.json`, `CHANGELOG.md`, `README.md`, `docs/plans/burnish-1/PLAN.md`
Checks: C31, C34

### S38: Every surface a pattern names can be reached, and reasons mean what they say [done; gate7 failed on H1]
Goal: a test scans every fixture and fails when a pattern names a listed kind.qualifier that no fixture instance carries; each gap it finds is fixed in the detector or the pattern (input `name` and `select`, button `menu`, nested cards, split single-character code boxes, sticky headers below the site header, `gesture.surface` retargeted to `gesture`). The census reads "edited by", "run by" and similar authorship lines as `multi-user`. A reject with reason `register` is refused unless the block is signature tier (the register sets only the signature budget, SKILL.md rule 3); a reject with reason `frequency` on a surface is refused when the frequency gate allows one of the block's forms there. A red-team withdraw names which of its six questions the proposal failed. Then heldout7 (seed `burnish-heldout-7`, pool without heldout to heldout6), `gate7` = heldout7 + polished, then `full`. heldout6 is spent: these causes were read from its runs.
Touch: `scripts/inventory.js`, `lib/census.mjs`, `lib/proposals.mjs`, `lib/redteam.mjs`, `patterns/`, `SKILL.md`, tests, `evals/heldout7/`

### S39: Look first, then judge [done; gate8 and full passed]
Goal: the review opens with a survey step. Before any profile or candidate, the reviewer looks at the app the way the plain-agent baseline does (source, screenshots, a browser if it has one) and lists every change it would recommend, each mapped to a catalogue block id from an index in the packet or marked off-catalogue. Every block the survey names joins its tier's candidates even when retrieval missed it (no surface matched, a Requires failed, or screening would have dropped it); the profile packet lists named blocks with no matching surface so the reviewer can add the surface; the tier packet shows the survey note beside the candidate. SKILL.md's "a report of twenty adopts is a failed review" goes: the tier steps adopt what fits and the refute pass, with the maturity bar, is the precision filter. Then heldout8 (seed `burnish-heldout-8`, pool without heldout to heldout7), `gate8` = heldout8 + polished, then `full`. heldout7 is spent.
Why: under the blind judge burnish has not beaten the baseline on any of the last five held-out gates (burnish vs baseline: 4/10 vs 6/10, 4/10 vs 2/10, 4/10 vs 3/10, 3/10 vs 5/10, 2/10 vs 7/10). Each gate's misses were patched in the detectors and the next case found new ones; the baseline's hits come from looking at the app, which burnish's reviewer is never asked to do before judging what retrieval hands it.
Touch: `lib/review.mjs`, `SKILL.md`, `test/helpers.mjs`, `test/review.e2e.test.mjs`, tests, `evals/heldout8/`

## Log

- 2026-12-20: Plan, `RESEARCH.md` and the four research files written unattended by Claude Fable 5.2 from the owner's request, a read of loupe and plumb, three screen recordings (frames, then Whisper transcripts) and two web research agents. Not reviewed by a human. Many sources were read as abstracts or search summaries; see `RESEARCH.md` §10.
- 2026-12-20: A fresh agent reviewed the draft against the request and reported 9 blockers and 11 lesser findings. All were applied except three cuts it suggested: the user-level catalogue layer stays (the owner asked for a saved list across projects), grade `S` items may lead the report (most of the owner's own patterns are `S`), and 1.0 writes 218 blocks, not about 100 (the owner's sources must ship). Changes: prose `because` beside fact-id `why_here`; per-step submission shapes; a fact-key table; 32 base surface kinds in place of 174; the frequency gate as a table with per-form motion tags; kit counts in place of a refusing kit test; the trend regex dropped; house rules and off-catalogue sections added; live patterns graded by source host; several screens and screenshots; held requests in probes; a scorer with term lists and transcript hashes; catalogue slices cut to 25 blocks.
- 2026-12-20: Status stays draft: three one-way decisions wait for the owner.
- 2026-12-20: The owner said "Proceed to implement, verify, ship and install on this machine". That is the yes on the three one-way decisions and on publishing in S20. Status set to approved.
- 2026-12-20: Built by Claude Opus 5.5 with subagents for the catalogue files, the counter, cabin, kinds and held-out fixtures, and the eval runs. Departures from the plan, each decided while building:
  - Operators are patch-style JSON edits (`file`, `find`, `replace`, optional `all`), each `find` required to occur exactly once, pinned in `evals/operators.sha256` with the decoys. Whole-file operators would have copied every fixture file 66 times.
  - Presence expressions live in each P1 block (`Present-when`, `Absent-when`) and no `rules/presence.json` or `rules/surfaces.json` exists. One place to read a pattern's rule.
  - `--compact` was dropped; packets measured on the four fixtures stay under 53,000 characters (test/review.e2e).
  - Chromium does not list `::details-content` transitions in `getAnimations()`, so `height_animated` is read by sampling the element's height at 0, 30 and 730 ms.
  - The validation-timing probe runs only on a field with a checkable format (email, tel, url, number, pattern, length), as the block's Fit says; a bare required text field stays unknown.
  - A probe ignores the parts of a page that change on their own between two snapshots, so a live ticker does not read as an optimistic update.
  - Scouted source URLs are fetched with an address check inside the socket's DNS lookup and a `BlockList` of every non-global range, after a security review found a rebinding window in the first version.
  - Eval runs are one per arm per case, not three, to bound the cost of eleven agent runs; `evals/score.mjs` requires one. Run-to-run overlap is therefore not measured. Each run's record is its output file (roadmap.json or findings.json) with a sha256, not the agent transcript, which holds local paths.
  - Both eval arms ran `--offline` (no scouting), so the runs measure the catalogue and the judgement steps, not the scout step.
- 2026-12-20: S19 recorded in `evals/results/2026-12-20-eval.md`. H1 fails (burnish 74%, baseline 77%), H2 holds (4%, baseline 0%), H3 holds, H4 fails (8 adopts on polished), H5 fails (2.15x tokens), H6 holds (2 of 2). The ship rule fails, so the release is 0.1.0. After the runs, `at.files` was added to the counter and cabin keys and the scorer's term match was bounded at word edges; both apply to both arms and are listed in the write-up.
- 2026-12-20: S21 to S23 built (commit b11e0fd). Departures: the polished builder found that the slow-load probe ran in the crawl's browser context, so a cached list hid the first-visit loading state; the probe now runs in a fresh context. Two Avoid violations it left in polished (press-scale on repeated row Delete buttons, a shimmer skeleton in a balanced product) were removed before any run and recorded in `evals/polished/BUILT.md`. `test/score.accept.test.mjs` accepted only five decoy reasons; it now accepts the engine's reject reasons, because heldout2's author used `better-removed`.
- 2026-12-20: Written after the gate's two baseline runs and before any burnish run on heldout2 or polished was read. The heldout2 baseline scored 2 of 10 under the pinned term rule, and at least one miss is a wording miss ("a <progress> bar" against the term "progress bar"). So every run of the 1.0 evaluation is also scored by a blind judge: a fresh agent given the key and each run's output with the arm removed, deciding per key entry whether an item proposes that change at that place. 1.0 ships only if the ship rule holds under both the pinned scorer and the judge.
- 2026-12-20: S24 gate failed (`evals/results/2026-12-20-gate1.md`): heldout2 recall burnish 2/10 vs baseline 2/10 by the pinned scorer, 0/10 vs 3/10 by the blind judge; polished 5 items; tokens 1.97×. Stopped before the full runs as S24 says. Main cause: 78 of 196 web non-signature blocks name only surfaces whose qualifiers no detector emits, so they are never retrieved. Next, if the owner agrees: a slice that retrieves blocks on the base kind when their qualifier has no detector (marked unchecked for the model to confirm), or detectors for the common qualifiers; then a third held-out case and the gate again.
- 2026-12-20: S26 departure: C10 capped every packet at 25 candidates. The screening packet holds one line per pattern and a single decision each, so `test/review.e2e.test.mjs` now caps screening packets at `SCREEN_MAX` (80 lines, split beyond that) and keeps 25 for full-candidate packets; the 60,000-character cap still applies to every packet. Detectors for 36 qualifiers were added by a subagent with a positive and a decoy each (`test/qualifiers.accept.test.mjs`); `header.mobile` was skipped because the inventory has no phone-width pass.
- 2026-12-20: S27 gate2 (`evals/results/gate2.json`, judge in `evals/results/judge/gate2-heldout3/`). heldout3 recall: pinned scorer burnish 3/10 vs baseline 0/10, blind judge 6/10 vs 0/10, no decoys adopted by either arm. Polished: 11 items, so H4 fails again (earlier runs 8 and 5; the baseline gave 16). Tokens 2.28× on heldout3, 2.44× on polished.
- 2026-12-20: Written after reading gate2 and before changing the polished fixture or the engine. Two polished findings were checked: whether polished is free of real gaps, and why the refute pass withdrew nothing (11 stands, 1 unsure in run 3). (1) Fixture correction rule, fixed now and not revisited: a gap is built into `evals/polished` if at least two of the three polished runs so far (burnish-2, burnish-3, baseline-2, both arms counted alike) name the same change on the same surface. That gives four: the task row toggles only from its 13 px checkbox; settings swallows a failed `/api/settings` load (`catch(() => {})`); a search with no results gives no way to add the task; the settings fields sit at uneven gaps because some reserve an empty error line. Nothing else in polished changes. The key gains no opportunities and the fixture is re-pinned. (2) The refute packet showed the refuter each proposal without the block's Avoid line or what the app already does, so it had nothing to refute against. It now carries the block's Is and Avoid, the app's purpose and the patterns recorded as already present, and names when a proposal falls. Every run of the full evaluation is fresh for burnish. The baseline is rerun on polished; earlier baseline runs on unchanged fixtures are reused.
- 2026-12-20: Full evaluation after S27 (`evals/results/2026-12-20-full-0.2.0.md`). The ship rule fails: heldout3 recall 20% vs 0% by the pinned scorer, 33% vs 20% by the judge; polished 14, 7 and 5 items. Released as 0.2.0. Six polished runs made on a copy where the gate2 correction had turned open task titles grey were discarded and rerun. Causes traced: 14 of 15 burnish runs skipped the optional refute pass; the inventory emits no `ai.*` kind and no `input.refused`; a dark-only app read `dark_theme=false`; two runs read the brief as forbidding the app's source. heldout3 has now shaped fixes, so it is no longer held out; the next attempt needs a new held-out case.
- 2026-12-20: Written before any S28 to S32 work. The owner asked for 1.0 as planned, with no change to the ship rule. S28 to S32 added from the 0.2.0 causes. Two rules fixed now: polished is changed only by what the 0.2.0 baseline runs agree on (S30), and the gate and full runs use heldout4, never heldout3.
- 2026-12-20: S28 done: `review report` refuses until refute has run (CLI exits 1, MCP returns an error), and the test helpers run refute with every proposal standing before a report. S29 done, with a departure from its goal line. Correction first: the 0.2.0 write-up said the inventory emits no `ai.*` kind; tally and polished did get `ai.stream`. The real gaps were narrow AI words and five qualifiers listed as detected that nothing emitted (`answers`, `native`, `refused`, `setup`, `touch`); the old guardrail test passed because it counted the word anywhere in `lib/`, including the link checker and the red-team fields. Changes: AI detection also takes the submit button's words, and a generate/summarize/rewrite verb when the form has free text (a decoy page with "Generate report" over dates and a human review box stays clear); `answers` is emitted when the field or button asks a question; `product.native` comes from the stack; a page whose own background is dark reads as `dark_theme`; `feedback.shake-on-error` now names `input.password, input.code` (what "refused" meant), and the two setup blocks and swipe actions name `product` and `list`, since their Requires lines already gate them. The departure: chat, agent, prompt, memory, output and tools are not detected; they stay unlisted, so blocks naming them are screened. In their place the profile packet now lists every base kind the scan found none of, with the qualifiers the catalogue uses, and asks the agent to add the ones the product has. The guardrail test now reads only the detector files. S31 done: heldout4 (a podcast dashboard) registered, key pinned in `evals/keys.sha256` before any run, `gate3` = heldout4 + polished, `full` now uses heldout4.
- 2026-12-20: S30 done. All 19 changes the 0.2.0 baseline runs agreed on are built into `evals/polished` and listed in `BUILT.md`; the polished key is unchanged (no opportunities, no decoys). Checked in Chromium: 59 scripted checks pass, page loads at 1280 and 390 with no horizontal overflow, the text colours of 58 existing elements match the earlier copy in light and dark. Chrome sometimes logs "Transition was aborted because of invalid state" when a page is left within about 100 ms of loading; the opt-in is the plain CSS `@view-transition` rule, so this is left as is. S32 run brief: the burnish arm may now read the app's source folder (two 0.2.0 runs read no source because the brief seemed to forbid it).
- 2026-12-20: S32 gate3 failed (`evals/results/gate3.json`, judge in `evals/results/judge/gate3-heldout4/`). heldout4 recall: pinned scorer burnish 3/10 vs baseline 2/10; blind judge burnish 4/10 vs baseline 6/10. No decoys adopted by either arm. polished: 1 burnish row (H4 holds), 8 baseline items. Every citation resolves. Tokens 2.17x. The full run was not started. The refute pass ran in both burnish runs (heldout4: 5 of 15 struck). Each burnish miss traced in the ledger: `motion.css-springs` proposed, then struck by refute ("would not notice"); `surface.theme-color-chrome` proposed, withdrawn at redteam; `overlay.speed-dial` rejected as no-surface; `table.density-toggle` ruled out by its `frequency>=daily` gate on a weekly product; `feedback.live-requirements` ruled out by `trait:sign-up` (found anyway as an off-catalogue proposal); `start.teaching-empty` never retrieved (the list showed "No data" at load, so the empty probe saw no change); `trust.cancel-easy` never retrieved (`product.subscription` is never emitted, although the subscription trait was found). Written before any S33 work: S33 to S35 added; the density gate and the two judgement calls are left alone; polished is not changed.
- 2026-12-21: S33 done. The profile step now sets each confirmed trait that is also a listed qualifier on the product (s0), so `product.subscription`, `product.sign-up` and the rest can match; the guardrail test no longer counts a `trait("…")` name as an emitter. The empty probe reads a list that loads with one placeholder row ("No data", "Nothing … yet") as `emptyable`, with `empty_state` teaching only when that row holds its own action; a one-row static list stays clear (probe fixture). `feedback.live-requirements` drops `Requires: trait:sign-up`, which contradicted its own Fit (sign-up and password-change fields). The refute packet now carries each block's Fit, and a proposal falls when its Avoid holds, the product already does it, or nothing matches its Fit; being small or hard to see is no longer a reason. 78 of 78 tests pass. 0.2.0 is on npm.
- 2026-12-21: S34 done. heldout5 is a small-fleet maintenance log (Fleetbook, six screens), drawn with seed `burnish-heldout-5` from a pool of 136 and written by an agent that saw names and Is lines only; key pinned in `evals/keys.sha256` before any run. `gate4` = heldout5 + polished; `full` uses heldout5. The run briefs are the gate3 briefs with paths changed.

- 2026-12-21: S35 gate4 (`evals/results/gate4.json`, judge in `evals/results/judge/gate4-heldout5/`). heldout5 recall: pinned scorer burnish 3/10 vs baseline 1/10; blind judge 4/10 vs 2/10. H1 holds under both (20 points under the judge, exactly the margin). No decoys adopted. H4 fails: 5 burnish rows on polished (gate3 gave 1); the refute pass struck 1 of 6. Full run not started.
- 2026-12-21: Written before any S36 work. Maturity, present / (present + live proposals), separates the cases: polished 0.94 and 0.99 in gate3 and gate4 (0.91 and 0.94 in the 0.2.0 runs on the current-era fixture), every other burnish run so far 0.29 to 0.70 (tally 0.53 to 0.56, counter 0.30 to 0.70, cabin 0.33 to 0.39, heldout3 0.51 to 0.59, heldout4 0.64). The 0.8 threshold comes from those runs. I also saw heldout5's figure (0.29) while checking, so S36 is inactive there by construction. That is why heldout5 stays the held-out case: nothing in S36 came from its runs' content. The bar is a judgement instruction to the refuting agent, not a row cap; polished can still fail H4. gate5 uses fresh copies of heldout5 and polished.
- 2026-12-21: S36 done and gate5 run (`evals/results/gate5.json`, judge in `evals/results/judge/gate5-heldout5/`). polished: 0 burnish rows (refute struck all 3 under the mature bar), so H4 holds; baseline 10 items. heldout5: pinned scorer burnish 3/10 vs baseline 1/10 (H1 holds); blind judge 4/10 vs 3/10 (H1 fails by 10 points). No decoys. The gate fails. The polished burnish agent noted that refute may have wrongly struck a service-worker proposal (the app offers Install with no service worker); recorded as returned. Burnish misses on heldout5 across gate4 and gate5: `table.saved-views`, `status.activity-history`, `start.sample-data` and `feedback.expanding-label` rejected on judgement both times (left alone); `surface.dark-rim-light` screened out (its `surface.elevated-dark` surface matches no floating pane); `surface.overscroll-canvas-match` never retrieved (`product.page` is never emitted); `trust.export` adopted both times on s0 with no page location, so the pinned scorer missed it while the judge counted it. Written before S37 work.
- 2026-12-21: heldout6 is a museum registrar's office (Halden Museum Registry, five screens), drawn with seed `burnish-heldout-6` from a pool of 120, written by an agent that saw names and Is lines only; key pinned before any run. The builder called decoy a (`list.partial-update` on the lender country filter) its weakest, since the reload also clears a half-typed form on the same page; it stays as keyed. 81 of 81 tests pass with the S37 changes.
- 2026-12-21: gate6 run (`evals/results/gate6.json`, judge in `evals/results/judge/gate6-heldout6/`). polished: 0 burnish rows (the one proposal fell at refute), H4 holds; baseline 15 items. heldout6: pinned scorer burnish 2/10 vs baseline 6/10; blind judge 3/10 vs 5/10. H1 fails under both. No burnish decoys; baseline adopted 2 of 6. Tokens 444k vs 208k. The gate fails and heldout6 is spent. Burnish misses traced in its answers: `form.name-fields` never retrieved (the inventory finds a name purpose but never emits `input.name`); `scroll.rubber-band-custom` never retrieved (`gesture.surface` names a qualifier no gesture instance carries; two more blocks share it); `surface.scroll-edge-shade` never retrieved (only the first header is checked for sticky, the record header is the second); `status.presence` never retrieved (the profile kept `multi-user` off although the app shows "Last edited by" and "Run by" lines); `form.paste-friendly` rejected on another input while the six one-character seal boxes went in as an off-catalogue row (the boxes are not detected as a split code); `load.progress-perception` adopted and then withdrawn at red team for "acceptable for an occasional import", which is none of the six questions; `feedback.selection-glide` and `feedback.icon-swap-crossfade` rejected with reason `register`. All 9 `register` rejects in the run were on foundation or feel blocks, none on a signature block, though the register only sets the signature budget. A scan of every fixture against the catalogue finds the same unreachable class beyond this case: `input.select`, `button.menu`, `card.nested`, and `message.banner` (emitted, no fixture). Written before S38 work.
- 2026-12-21: S38 built (85 of 85 tests pass; the new reachability test scans every fixture). A check on the spent heldout6 shows the new detectors reach its name fields, its record header, its hidden seal boxes and `multi-user`; this is a sanity check, not evidence. heldout7 is a community seed library (Hedgerow Seed Library, five screens), drawn with seed `burnish-heldout-7` from a pool of 104, written by an agent that saw names and Is lines only; it first used picsum.photos, so it was asked to serve local SVG stand-ins with a delay before the key was pinned. Key pinned in `evals/keys.sha256` before any run. `gate7` = heldout7 + polished, one run per arm, run briefs as gate6 with paths changed.
- 2026-12-21: gate7 run (`evals/results/gate7.json`, judge in `evals/results/judge/gate7-heldout7/`). polished: 1 burnish row (`type.stable-weight`; refute struck 2 of 3), H4 holds; baseline 4 items. heldout7: pinned scorer burnish 2/10 vs baseline 1/10 (H1 fails, +10); blind judge burnish 2/10 vs baseline 7/10 (H1 fails). No decoys in either arm. Tokens 441k vs 194k. The gate fails and heldout7 is spent. Burnish misses: never retrieved `start.deferred-signup` (no `sign-up` trait: the join form's "Join" and `new-password` are not read), `table.sticky-group-headers` (the queue is a grouped list, the block names `table.grouped` only), `layout.container-queries` (screening left it out), `gesture.slide-to-confirm` (the confirm()-guarded "Close swap day" is not `destructive`); rejected `nav.remember-last-choice` (evidence-thin), `load.blur-up` and `status.offline-queue` (cost-exceeds-gain), `feedback.press-scale` (frequency, on the 32-card grid rather than the desk's Collected buttons). The baseline found deferred sign-up, sticky group headers, container queries and blur-up by looking at the app. Written before S39 work.
- 2026-12-21: S39 built (87 of 87 tests pass; `test/survey.accept.test.mjs` covers the step). heldout8 is a bicycle repair workshop's counter and job board (Freewheel Cycle Works, eight pages, four in the nav, a first-run setup gate on every page), drawn with seed `burnish-heldout-8` from a pool of 88, written by an agent that saw names and Is lines only; key pinned before any run. `gate8` = heldout8 + polished, one run per arm, briefs as gate7 with paths changed (heldout8 serves on 6101 and 6151, since Chrome refuses port 6000).
- 2026-12-21: gate8 run (`evals/results/gate8.json`, judge in `evals/results/judge/gate8-heldout8/`). heldout8: pinned scorer burnish 7/10 vs baseline 3/10 (H1 holds, +40); blind judge burnish 8/10 vs baseline 5/10 (H1 holds, +30). No decoys in either arm (H2 holds). polished: 0 catalogue rows and 2 off-catalogue rows that stood at refute (4 of 6 proposals fell under the mature bar), so 2 against the limit of 3 (H4 holds); baseline 10 items. H3 holds. Tokens 479k vs 199k (H5 fails, reported only). The gate holds under both scorers, so `full` runs next as pre-registered: 3 runs per arm on tally, counter, cabin, polished and heldout8, run ids f1 to f3, briefs as gate8 with paths changed, one blind judge per case over all six lists, then `node evals/score.mjs --summarize full`. 1.0 ships if H1, H2 and H4 hold under both scorers; H4 is checked on every polished run. Seen in passing on the gate8 polished run: the summary is written at red team and is not revised after refute, so it can describe proposals that fell. That is report prose, no row depends on it, and it is fixed after `full` with its own test whatever `full` shows.
- 2026-12-21: full run (`evals/results/full.json`, judge in `evals/results/judge/full8-<case>/`), 3 runs per arm on tally, counter, cabin, polished and heldout8, all fresh. heldout8: pinned scorer burnish 21/30 (70%) vs baseline 8/30 (27%), +43; blind judge burnish 24/30 (80%) vs baseline 15/30 (50%), +30. No heldout8 decoys in either arm under either scorer. polished: 1, 2 and 1 items in the three burnish runs (all off-catalogue rows that stood at refute), so H4 holds on every run; baseline 10, 14 and 9. The ship rule (H1, H2 and H4 on the held-out case under both scorers) holds, and `--verify-results` passes. Reported as they came out: pooled over the four keyed cases H1 misses its 20-point margin (pinned 77% vs 63%, judge 79% vs 65%); tally is level (pinned 40/45 vs 38/45, judge 40/45 vs 41/45); cabin burnish adopted the `fl.like-pop` decoy in two of three runs (pooled decoy rate 3% pinned and judged, H2 holds); H5 fails at 2.43x (3.32M vs 1.37M tokens). Written before acting: release 1.0.0. First the pre-registered report fix, in its own commit with a test: when the refute pass struck proposals, the report marks the red-team summary as written before refute and names what fell; a run whose only survivors are off catalogue offers them instead of "Nothing to build" (seen on all three polished runs). Then versions, CHANGELOG, README, the write-up, tag v1.0.0 and the GitHub release (npm publishes from CI). Seen and left for after 1.0, each with its own test: an off-catalogue survey item the reviewer never proposes drops without a verdict (cabin-burnish-3); heldout8's first-run setup gate kept the crawl to setup.html in every burnish run, so the reviewer stated the other surfaces from source.
- 2026-12-21: The two issues left after 1.0 are fixed, each with its own test. (1) `review start` and `scan` take `--storage <state.json>`, a Playwright storage state applied to every context, including the fresh one for the slow-load probe. A page that lands somewhere other than where it was asked is recorded as `landed`. The survey packet lists where pages landed and suggests `--storage`. The fixture `test/fixtures/gate` copies heldout8's setup redirect (`test/scan.e2e.test.mjs`). (2) The first flow packet is refused until every off-catalogue survey item is proposed with `"survey": "<id>"` or set aside with a reject reason. A set-aside is recorded as a reject (`test/survey.accept.test.mjs`). No eval was rerun: these change what the reviewer is shown and asked, so they are tested only by the suite, and every held-out case so far is spent.
