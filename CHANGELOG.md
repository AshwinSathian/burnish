# Changelog

All notable changes to burnish. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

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
