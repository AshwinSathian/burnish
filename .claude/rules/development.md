---
paths:
  - "bin/**"
  - "lib/**"
  - "scripts/**"
  - "test/**"
  - "evals/**"
  - "docs/**"
  - ".github/**"
  - "package.json"
  - "CHANGELOG.md"
  - "CONTRIBUTING.md"
---

# Changing burnish

For work on this repository. If burnish is only installed here as a skill, ignore this file.

## Checks

- CI runs `npm test` (about three minutes, needs Chromium), `npm run check:corpus -- --offline` and `npm run eval:mutation`. Without `--offline` the corpus check opens every cited URL.
- One test file: `node --test test/patterns.accept.test.mjs`; one test in it: add `--test-name-pattern="..."`. One pattern in the mutation check: `node evals/mutation.mjs --only <pattern id>`.
- CONTRIBUTING.md says what a new detector, P1 pattern or review-loop change has to come with.

## Traps

- `SKILL.md`, `patterns/`, `rules/` and `references/` are the product: a user's model reads them. `SKILL.md` has under 100 bytes left below the 8,000-byte limit a test enforces, so adding a line means cutting one.
- Don't read answer keys (`evals/keys/`, the `key` in a held-out case) to decide an engine change, and don't tune the engine to one case. Keys, operators and term lists are pinned by sha256; a changed key makes the recorded results meaningless. `heldout` to `heldout8` have all been used, so new evidence needs a new case, its key pinned before any run. `docs/plans/burnish-1/PLAN.md` records each round.
- If an eval run is using this checkout's `bin/burnish.mjs`, make engine changes in a separate git worktree until it finishes.
- Repository instructions live in this path-scoped file, not in a root `CLAUDE.md` or `AGENTS.md`. `SKILL.md` is at the root, so `npx skills add` copies the whole repository into the user's project, and a root file would load there each time their agent opened one of burnish's patterns.

## Shipping

Push, merge and release without asking. `main` takes direct pushes; for anything a user would notice, open a pull request and merge it once both Test checks are green (about 20 minutes).

To release, set the version in `package.json`, `package-lock.json` (two places), `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json`, and add it to `CHANGELOG.md`. Push the tag `vX.Y.Z`, then run `gh release create vX.Y.Z --verify-tag`: publishing the release is what publishes to npm. `publish.yml` refuses a tag that is not on `main` or does not match `package.json`, and tests before it publishes. A push to `main` only runs CI.
