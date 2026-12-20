// C32: the keys and term lists are the ones pinned before the runs, and each results file is backed
// by its runs (counts, hashes, rescoring) and states every hypothesis.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { verifyResults } from "../evals/score.mjs";

const EVALS = fileURLToPath(new URL("../evals/", import.meta.url));

test("keys match the pins written before any run", () => {
  for (const line of readFileSync(join(EVALS, "keys.sha256"), "utf8").trim().split("\n")) {
    const [hash, file] = line.split(/\s+/);
    assert.equal(createHash("sha256").update(readFileSync(join(EVALS, file))).digest("hex"), hash, file);
  }
});

// Every results file is checked; a full evaluation (full.json, or a release's full-<version>.json) must exist.
const RESULTS = readdirSync(join(EVALS, "results")).filter((f) => f.endsWith(".json"));
test("a full evaluation is recorded", () => assert.ok(RESULTS.some((f) => /^full(-[\d.]+)?\.json$/.test(f)), RESULTS.join(", ")));
for (const f of RESULTS) test(`results/${f} is backed by its runs`, () => assert.deepEqual(verifyResults(join(EVALS, "results", f)), []));

test("a dated write-up sits beside the results", () => {
  assert.ok(readdirSync(join(EVALS, "results")).some((f) => /^\d{4}-\d{2}-\d{2}-.+\.md$/.test(f)));
});

test("a results file whose hashes or scores were edited fails", async () => {
  const { mkdtempSync, writeFileSync } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  const res = JSON.parse(readFileSync(join(EVALS, "results", "gate.json"), "utf8"));
  res.runs[0].sha256 = "0".repeat(64);
  res.runs[1].found = [...res.runs[1].found, "made.up"];
  const f = join(mkdtempSync(join(tmpdir(), "burnish-res-")), "gate.json");
  writeFileSync(f, JSON.stringify(res));
  const errors = verifyResults(f);
  assert.ok(errors.some((e) => /sha256 does not match/.test(e)));
  assert.ok(errors.some((e) => /do not match a rescore/.test(e)));
});
