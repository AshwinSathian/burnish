// C18 (refute half): refute packets hide the reviewer's reasoning; falls moves a proposal to
// rejected; the report says the pass ran.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { refute, report } from "../lib/review.mjs";
import { evidence } from "./verdicts.fixture.mjs";

function folder(presents = []) {
  const dir = mkdtempSync(join(tmpdir(), "burnish-refute-"));
  const st = { step: "done", version: 1, ledger: { proposals: [
    { id: "p1", pattern: "undo.instead-of-confirm", verdict: "adapt", surface: "s1", form: "inline", because: "SECRET-REASONING about soft delete.", adapted: "In the row.", why_here: ["s1.confirm"], verify: "Delete then undo." },
    { id: "p2", pattern: "feedback.press-scale", verdict: "adopt", surface: "s6", form: "scale", because: "SECRET-REASONING two.", why_here: ["s6.press_feedback"], verify: "Press it." }],
    rejects: [], presents, defers: [], ruledOut: [], reinstated: [] }, n: { p: 2, r: 0, a: 0, d: 0 } };
  writeFileSync(join(dir, "state.json"), JSON.stringify(st));
  writeFileSync(join(dir, "evidence.json"), JSON.stringify(evidence()));
  return dir;
}

test("packets carry evidence, not the reviewer's because", () => {
  const dir = folder();
  const r = refute(dir);
  assert.match(r.text, /p1 · undo.instead-of-confirm/);
  assert.match(r.text, /s1.confirm/);
  assert.match(r.text, /Avoid: /, "the block's Avoid line is there to refute against");
  assert.doesNotMatch(r.text, /SECRET-REASONING/);
});

test("on a mature product the packet raises the bar; elsewhere it does not", () => {
  assert.doesNotMatch(refute(folder()).text, /This product is mature/, "no presents: no raised bar");
  const many = Array.from({ length: 8 }, (_, n) => ({ pattern: `x.p${n}`, surface: "s1" }));
  assert.match(refute(folder(many)).text, /This product is mature: 8 patterns .* against 2 proposals/, "8 present vs 2 live is 0.8");
  assert.doesNotMatch(refute(folder(many.slice(0, 7))).text, /This product is mature/, "7 vs 2 is under 0.8");
});

test("verdicts are validated and falls moves to rejected", () => {
  const dir = folder();
  assert.equal(refute(dir, JSON.stringify({ verdicts: [{ proposal: "p1", verdict: "stands", because: "ok" }] })).ok, false, "missing p2");
  assert.equal(refute(dir, JSON.stringify({ verdicts: [{ proposal: "p1", verdict: "maybe", because: "?" }, { proposal: "p2", verdict: "stands", because: "ok" }] })).ok, false);
  const r = refute(dir, JSON.stringify({ verdicts: [{ proposal: "p1", verdict: "falls", because: "Delete is not reversible server-side." }, { proposal: "p2", verdict: "stands", because: "Holds." }] }));
  assert.ok(r.ok, r.text);
  const st = JSON.parse(readFileSync(join(dir, "state.json"), "utf8"));
  assert.equal(st.ledger.proposals[0].withdrawn, true);
  assert.equal(st.ledger.rejects[0].reason, "refuted");
  assert.deepEqual(st.refute.counts, { stands: 1, falls: 1, unsure: 0 });
});

test("the report refuses until the refute pass has run", () => {
  const dir = folder();
  const r = report(dir);
  assert.equal(r.ok, false);
  assert.match(r.text, /refute pass has not run/);
});
