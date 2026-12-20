// C14: the emphasis budget (RESEARCH.md §4.5): 0, 1 or 2 signature adopts by register, only on
// core-verb surfaces, counted across packets.
import { test } from "node:test";
import assert from "node:assert/strict";
import { validateVerdicts } from "../lib/proposals.mjs";
import { byId, evidence } from "./verdicts.fixture.mjs";

const sig = [...byId.values()].filter((b) => b.tier === "signature" && b.surfaces.some((s) => s.startsWith("button")) && !b.requires.some((r) => r.startsWith("trait:")));
const adopt = (b, surface) => ({ pattern: b.id, verdict: "adopt", surface, form: b.forms.find((f) => f.motion === "none").name, because: "Completing a task is the moment this product exists for, so it may carry one moment.", why_here: b.fitFacts.length ? [b.fitFacts[0].startsWith("p.") ? b.fitFacts[0] : `${surface}.${b.fitFacts[0]}`] : [`${surface}.x`], cost: { effort: "S" }, depends_on: [], verify: "Complete a task and see it." });
const run = (register, verdicts, proposals = []) => {
  const ev = evidence();
  for (const id of ["s7", "s8"]) ev.instances.push({ id, kind: "button", qualifiers: [...new Set(sig.flatMap((b) => b.surfaces).filter((x) => x.startsWith("button.")).map((x) => x.split(".")[1]))], facts: Object.fromEntries(sig.flatMap((b) => b.fitFacts).filter((k) => !k.startsWith("p.")).map((k) => [k, "x"]).concat([["x", 1]])), frequency: "occasional", trigger: "pointer", where: "x" });
  const profile = { register, frequency: "daily", traits: [], input: ["pointer", "touch"], platforms: ["web"], purpose: "p", audience: "a", motion_character: "brand", core_verbs: [{ verb: "complete", surface: "s7" }] };
  return validateVerdicts({ verdicts, saw_images: true }, { step: "signature", ev, profile, byId, candidates: verdicts.map((v) => v.pattern), ledger: { proposals, rejects: [], presents: [], defers: [] }, tokens: [], landscape: [] });
};

test("there are signature blocks to test with", () => assert.ok(sig.length >= 2, sig.map((b) => b.id).join()));

test("budget by register", () => {
  const [a, b, c] = sig;
  assert.match(run("utilitarian", [adopt(a, "s7")]).errors.join(), /emphasis budget: register utilitarian allows 0/);
  assert.deepEqual(run("balanced", [adopt(a, "s7")]).errors, []);
  assert.match(run("balanced", [adopt(a, "s7"), adopt(b, "s7")]).errors.join(), /allows 1/);
  assert.deepEqual(run("expressive", [adopt(a, "s7"), adopt(b, "s7")]).errors, []);
  if (c) assert.match(run("expressive", [adopt(a, "s7"), adopt(b, "s7"), adopt(c, "s7")]).errors.join(), /allows 2/);
});

test("budget counts adopts from earlier packets", () => {
  assert.match(run("balanced", [adopt(sig[0], "s7")], [{ id: "p1", tier: "signature", pattern: "x" }]).errors.join(), /allows 1/);
});

test("signature adopts only on a core-verb surface", () => {
  assert.match(run("expressive", [adopt(sig[0], "s8")]).errors.join(), /core-verb surface/);
});
