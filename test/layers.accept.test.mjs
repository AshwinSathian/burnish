// C17 (layers): corpus add writes to the user layer (BURNISH_HOME) or the project layer
// (.burnish/patterns.md); loadCatalogue reads package, user, then project, and a later layer
// overrides an earlier one; malformed and duplicate blocks are refused.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { loadCatalogue } from "../lib/patterns.mjs";
import { corpusAdd } from "../lib/corpus.mjs";

const block = (id, name) => `### ${id} · ${name}
Tier: feel · Grade: J · P2
Surfaces: list
Platforms: web
Is: ${name}.
Fit: Lists people scan.
Avoid: Short lists.
Fit-facts: count_in_container
Forms:
- plain [none]: as text.
Costs: effort S
Build: Render it.
Verify: Look at it.
Sources: owner: house rule
Verified: 2026-12-20`;

test("user and project layers", () => {
  const home = mkdtempSync(join(tmpdir(), "burnish-home-")), repo = mkdtempSync(join(tmpdir(), "burnish-repo-"));
  const old = process.env.BURNISH_HOME;
  process.env.BURNISH_HOME = home;
  try {
    const f = join(repo, "in.md");
    writeFileSync(f, block("mine.row-count", "Row count by the filter"));
    const u = corpusAdd(f);
    assert.ok(u.ok, JSON.stringify(u));
    assert.equal(u.dest, join(home, "patterns", "mine.md"));
    assert.equal(corpusAdd(f).ok, false, "same id twice is refused");
    writeFileSync(f, block("type.tabular-nums", "Project override of a package block"));
    const p = corpusAdd(f, { project: true, repo });
    assert.ok(p.ok);
    assert.equal(p.dest, join(repo, ".burnish", "patterns.md"));
    const { byId, errors } = loadCatalogue({ repo });
    assert.deepEqual(errors, []);
    assert.equal(byId.get("mine.row-count").layer, "user");
    assert.equal(byId.get("type.tabular-nums").layer, "project");
    assert.equal(byId.get("type.tabular-nums").name, "Project override of a package block");
    assert.equal(loadCatalogue().byId.get("type.tabular-nums").layer, "package", "no repo, no project layer");
    writeFileSync(f, "### broken\nTier: nowhere");
    const bad = corpusAdd(f);
    assert.equal(bad.ok, false);
    assert.ok(bad.errors.length);
    assert.doesNotMatch(readFileSync(join(home, "patterns", "mine.md"), "utf8"), /broken/);
  } finally { if (old === undefined) delete process.env.BURNISH_HOME; else process.env.BURNISH_HOME = old; }
});
