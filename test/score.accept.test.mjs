// C12: the scorer grades both arms against the keys and refuses a results file that its runs do not
// back. Every key's terms and locations are well formed.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { scoreRun, summarize, whereMatches } from "../evals/score.mjs";
import { keyOf, CASES } from "../evals/build-case.mjs";
import { loadCatalogue } from "../lib/patterns.mjs";
import { REASONS } from "../lib/proposals.mjs";

const run = (root, name, meta, files) => { const d = join(root, name); mkdirSync(d); writeFileSync(join(d, "meta.json"), JSON.stringify(meta)); for (const [f, v] of Object.entries(files)) writeFileSync(join(d, f), JSON.stringify(v)); return d; };

test("keys are well formed", () => {
  const { byId } = loadCatalogue();
  for (const c of Object.keys(CASES)) {
    const k = keyOf(c);
    for (const x of [...k.opportunities, ...k.decoys]) {
      assert.ok(byId.has(x.pattern), `${c}: ${x.pattern} is a catalogue id`);
      assert.ok(x.screen && x.at, `${c}: ${x.pattern} has a screen and a location`);
      assert.ok(x.terms?.length || x.pattern in JSON.parse(readFileSync(new URL("../evals/terms.json", import.meta.url))), `${c}: ${x.pattern} has terms`);
    }
    for (const d of k.decoys) assert.ok(REASONS.filter((r) => r !== "declined").includes(d.reason), `${c}: ${d.pattern} reason ${d.reason}`);
  }
});

test("both arms score by location and pattern or term", () => {
  const root = mkdtempSync(join(tmpdir(), "burnish-score-"));
  const tab = { pattern: "type.tabular-nums", screen: "/index.html", at: { kind: "table", sel: "#blotter" } };
  assert.equal(whereMatches("index.html #blotter td.px", tab), true);
  assert.equal(whereMatches("positions.html", tab), false);
  const b = run(root, "b", { case: "counter", arm: "baseline", tokens: 100 }, { "findings.json": [
    { where: "public/index.html #blotter", change: "Use font-variant-numeric: tabular-nums so prices stop jittering" },
    { where: "#blotter", change: "Make it prettier" },
    { where: "positions.html #tile-liq", change: "Add a subtle 3D tilt on hover" }] });
  const s = scoreRun(b);
  assert.deepEqual(s.found, ["type.tabular-nums"], "a term at the place scores; a vague change does not");
  assert.deepEqual(s.adoptedDecoys, ["fl.card-tilt"]);
  const u = run(root, "u", { case: "counter", arm: "burnish", tokens: 150 }, { "screens.json": [{ id: "u1", url: "http://127.0.0.1:1/index.html" }, { id: "u3", url: "http://127.0.0.1:1/positions.html" }],
    "roadmap.json": { rows: [{ pattern: "type.tabular-nums", locations: [{ surface: "s22", where: "u1 #blotter · public/index.html:30", file: "public/index.html:30" }] },
      { pattern: "type.tabular-nums", locations: [{ surface: "s9", where: "u3 #wrong", file: null }] }], off_catalogue: [] } });
  const t = scoreRun(u);
  assert.deepEqual(t.found, ["type.tabular-nums"]);
  assert.deepEqual(t.adoptedDecoys, []);
  const sum = summarize("gate", [b, u]);
  assert.equal(sum.hypotheses.H2.burnish, 0);
  assert.equal(sum.hypotheses.H5.pass, true);
});
