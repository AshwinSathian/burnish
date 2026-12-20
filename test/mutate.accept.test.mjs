// C3: every operator and decoy applies to its fixture, is pinned, and leaves no marker that names
// the pattern it plants or removes.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { EVALS, readOperator, applyOperator, sha256 } from "../evals/mutate.mjs";
import { loadCatalogue, layerDirs } from "../lib/patterns.mjs";

const { byId } = loadCatalogue({ dirs: layerDirs().slice(0, 1) });
const pins = Object.fromEntries(readFileSync(join(EVALS, "operators.sha256"), "utf8").trim().split("\n").map((l) => l.split(/\s+/).reverse()));
const files = (d) => readdirSync(join(EVALS, d)).filter((f) => f.endsWith(".json")).map((f) => `${d}/${f}`);

test("one operator per P1 pattern", () => {
  const p1 = [...byId.values()].filter((b) => b.p1).map((b) => b.id).sort();
  assert.deepEqual(files("operators").map((f) => f.slice(10, -5)).sort(), p1);
  assert.deepEqual(files("decoys").map((f) => f.slice(7, -5)).sort(), p1);
});

test("pinned, applicable and free of markers", () => {
  const ids = [...byId.keys()];
  for (const f of [...files("operators"), ...files("decoys")]) {
    const text = readFileSync(join(EVALS, f), "utf8");
    assert.equal(pins[f], sha256(text), `${f} matches evals/operators.sha256`);
    const op = JSON.parse(text);
    const dest = applyOperator(op);
    for (const e of op.edits) {
      const out = readFileSync(join(dest, e.file), "utf8");
      for (const id of ids) assert.ok(!e.replace.includes(id), `${f}: replacement names ${id}`);
      assert.ok(!/burnish|operator|mutat|decoy|planted/i.test(e.replace), `${f}: replacement names the eval`);
      assert.ok(out.includes(e.replace), `${f}: edit applied`);
    }
  }
});

test("an operator that no longer fits fails loudly", () => {
  const op = readOperator("type.balance-pretty");
  assert.throws(() => applyOperator({ ...op, edits: [{ file: op.edits[0].file, find: "no such text", replace: "" }] }), /occurs 0 times/);
});
