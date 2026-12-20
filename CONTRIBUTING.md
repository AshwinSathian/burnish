# Contributing to burnish

Most useful contributions start as an issue:

- **A wrong verdict or a missed upgrade.** burnish proposed a pattern that does not fit, rejected one that does, or never offered one a screen plainly needs. Include the surface (a minimal HTML snippet is best), what burnish said, and what you expected.
- **An outdated block.** A pattern's `Support`, `Sources` or guidance no longer matches the page it cites. Include the link to the current page.

Security problems go through [private vulnerability reporting](https://github.com/AshwinSathian/burnish/security/advisories/new), not an issue.

## What burnish won't take

- A second runtime dependency. Playwright is the only one, pinned.
- A probe that can change the app under review. Probes run on loopback only, hold every non-GET request and abort it, and never click sign out or payment controls. `test/probes.security.test.mjs` enforces this.
- A block without a source. Every block cites an https source, an owner source, or carries an `Unverified:` line, and `npm run check:corpus` limits unverified blocks to 10%.
- A pattern whose fit is "it looks modern". Each block says when it fits (`Fit`, `Fit-facts`) and when it does not (`Avoid`), and the engine refuses a verdict whose evidence does not include a fit fact.

## Rules for changes

- **A new or changed detector** (in `scripts/inventory.js` or `lib/states.mjs`) comes with an instance in `test/fixtures/kinds/` and a decoy that looks like it but is not, both listed in `test/fixtures/kinds/expected.json`.
- **A new P1 pattern** comes with `Present-when` and `Absent-when`, an operator in `evals/operators/` that removes it from a fixture where it belongs, and a decoy in `evals/decoys/` that must not read absent. Regenerate `evals/operators.sha256` in the same commit.
- **A change to the review loop, retrieval or validation** comes with an eval case: an entry in `evals/keys/` (an opportunity with its accepted terms, or a judgement decoy with its reason code), written before you look at what the change does to scores.
- Do not edit a test or a key to make a run pass. If a test is wrong, say why in the commit.

## Setting up

Node 22 or later.

```bash
git clone https://github.com/AshwinSathian/burnish.git
cd burnish
npm ci
npx playwright install chromium
npm test
npm run eval:mutation
npm run check:corpus
```

`npm test` runs the catalogue parser, the inventory against the kinds fixture, the probes (including the safety test), the review loop end to end with a scripted reviewer, the scorer and the MCP server. `npm run eval:mutation` plants and removes each P1 pattern in the fixtures and checks the engine reads it correctly. To try your copy as a skill in Claude Code, run `claude --plugin-dir /path/to/burnish`. To try the loop by hand, run `node test/fixtures/tally/server.mjs 4810`, then `node bin/burnish.mjs review start http://127.0.0.1:4810/index.html --source test/fixtures/tally` and follow what it prints.
