# Changelog

All notable changes to burnish. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## 0.2.0 (2026-12-20)

- Retrieval reaches more of the catalogue. 36 new qualifier detectors (each with a positive and a decoy fixture), and blocks whose qualifier no detector reads are screened in one-line packets before foundation, where the model says which apply and why.
- P1 blocks the engine measures as present are recorded as present without asking the model; `disputes` reopens one.
- Packets are split by size as well as count, and show only the facts each block's fit depends on.
- The inventory marks a bare "Cancel" in a row as destructive and a filtered table as filtered. Probes check whether filters reach the URL. The crawl follows `.html` paths named in source, and the slow-load probe runs in a fresh browser context.
- The refute packet carries each block's Is and Avoid lines, the product's purpose and the patterns already present.
- Report: a merged row keeps every merged proposal's reasoning and check, and screened-out patterns are listed once.

Released as 0.x because the 1.0 ship rule failed again. On heldout3, the held-out case, burnish found 20% of planted opportunities against the plain agent's 0% by the pinned scorer, and 33% against 20% by a blind judge (the rule needs 20 points under both). On polished it proposed 14, 7 and 5 changes where the limit is 3. Decoys: 3%. Tokens: 2.17 times the baseline. Details in `evals/results/2026-12-20-full-0.2.0.md`.

Known limits:

- AI detection keys on a few words, so an AI feature named in other words (heldout3's "Description writer") gets no `ai` surface and no AI pattern. Five listed qualifiers (`answers`, `native`, `refused`, `setup`, `touch`) had no detector, so their patterns could never be retrieved.
- The refute pass is optional, and most runs skip it.
- A dark-only page can read as having no dark theme.

## 0.1.0 (2026-12-20)

First release. A CLI, an MCP server and a skill for Claude Code.

- A catalogue of 218 pattern blocks in 18 files, each with when it fits, when to avoid it, the facts its fit rests on, its forms with motion tags, costs, support and sources. 33 are P1: the engine measures whether they are present.
- `burnish review`: a seven-step loop (profile, scout, foundation, feel, flow, signature, redteam) with checked submissions, an optional refute pass, and a report with house rules, a roadmap, the rejected list and coverage.
- Probes on loopback pages that hold every non-GET request for 600 ms before aborting it, and read pending states, optimistic updates, skeletons, error and empty states, validation timing, menu origins and more.
- `burnish lookup`, `brief`, `scan`, `corpus check`, `corpus add` (user and project pattern layers) and `mcp`.

Released as 0.x because the ship rule failed. On the agent evaluation burnish found 74% of planted opportunities against a plain agent's 77% (70% against 90% on the held-out fixture), proposed 8 changes on an app with nothing planted where the limit was 3, and used 2.15 times the tokens. It adopted 1 of 24 judgement decoys and every citation resolved. Details in `evals/results/2026-12-20-eval.md`.

Known limits:

- On the held-out fixture the inventory missed a "Cancel" button in a row as destructive and a catalogue filter as a filtered list, so two planted patterns never reached the model.
- A crawl that follows links does not reach pages that need an id in the URL unless a link carries one.
- Code-only reviews leave most P1 facts unknown; they need the browser.
- One eval run per arm, so run-to-run variance is not measured.
