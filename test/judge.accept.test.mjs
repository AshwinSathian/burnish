// The blind-judge key gives every entry its own id, so a pattern keyed as both an opportunity and a
// decoy (cabin's load.optimistic) is never scored twice from one verdict.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { prep, score } from "../evals/judge.mjs";

test("duplicate patterns get distinct ids and score apart", () => {
  const out = mkdtempSync(join(tmpdir(), "burnish-judge-"));
  prep("cabin", out, ["evals/results/runs/cabin-baseline-1"]);
  const key = JSON.parse(readFileSync(join(out, "key.json"), "utf8"));
  const ids = [...key.opportunities, ...key.decoys].map((x) => x.id);
  assert.equal(new Set(ids).size, ids.length, "ids are unique");
  const [opp, dec] = [key.opportunities, key.decoys].map((xs) => xs.find((x) => x.pattern === "load.optimistic"));
  assert.notEqual(opp.id, dec.id);
  writeFileSync(join(out, "verdicts.json"), JSON.stringify({ "list-1": { [opp.id]: { hit: true } } }));
  const [r] = score(out);
  assert.deepEqual([r.found, r.adoptedDecoys], [["load.optimistic"], []]);
  assert.match(readFileSync(join(out, "prompt.md"), "utf8"), /test\/fixtures\/cabin\/public/);
});
