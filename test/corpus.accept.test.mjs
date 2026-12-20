// C2: corpus check validates blocks, fails on a dead source, holds the catalogue to the seed index
// and caps unverified blocks.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, mkdirSync } from "node:fs";
import { createServer } from "node:http";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { corpusCheck } from "../lib/corpus.mjs";

const block = (id, url, extra = "") => `### ${id} · Name
Tier: foundation · Grade: V · P2
Surfaces: heading
Platforms: web
Is: A thing.
Fit: Where it fits.
Avoid: Where it does not fit at all.
Fit-facts: balanced
Forms:
- plain [none]: Do it.
Costs: effort S
Build: Build it.
Verify: Check it.
Sources: ${url}
Verified: 2026-12-20
${extra}`;

test("dead source, seed gap and unverified cap", async () => {
  process.env.BURNISH_HOME = mkdtempSync(join(tmpdir(), "burnish-home-"));
  const srv = createServer((q, r) => { r.statusCode = q.url === "/ok" ? 200 : 404; r.end(); });
  await new Promise((d) => srv.listen(0, "127.0.0.1", d));
  const base = `http://127.0.0.1:${srv.address().port}`;
  try {
    const dir = mkdtempSync(join(tmpdir(), "burnish-corpus-"));
    mkdirSync(join(dir, "patterns"));
    writeFileSync(join(dir, "patterns", "typography.md"), [block("type.one", `${base}/ok`), block("type.two", `${base}/gone`), block("type.three", "research/01-owner-sources.md", "Unverified: not yet fetched")].join("\n"));
    const seed = join(dir, "seed.md");
    writeFileSync(seed, "## typography.md\n\n| id | Tier | Surface kinds | Sources | Grade | P | Rel |\n|---|---|---|---|---|---|---|\n| `type.one` | F | heading | x | V | P2 | 1.0 |\n| `type.missing` | F | heading | x | V | P2 | 1.0 |\n| `type.later` | F | heading | x | V | P2 | later |\n");
    const dirs = [{ layer: "package", dir: join(dir, "patterns") }];
    const r = await corpusCheck({ dirs, requireSeed: seed, maxUnverified: 10, offline: false });
    const all = r.errors.join("\n");
    assert.match(all, /type.two: source does not resolve/);
    assert.match(all, /seed: type.missing .* has no block/);
    assert.doesNotMatch(all, /type.later/);
    assert.match(all, /1 of 3 blocks are Unverified/);
    assert.equal(r.ok, false);
    const ok = await corpusCheck({ dirs, offline: true });
    assert.equal(ok.errors.length, 0, ok.errors.join("\n"));
  } finally { srv.close(); }
});
