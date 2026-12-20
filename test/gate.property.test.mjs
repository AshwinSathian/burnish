// C11: the frequency gate (RESEARCH.md §4.4) holds for every cell, both as a table and through
// verdict validation on every moving form in the catalogue.
import { test } from "node:test";
import assert from "node:assert/strict";
import { gateAllows, validateVerdicts } from "../lib/proposals.mjs";
import { byId, evidence } from "./verdicts.fixture.mjs";

const TABLE = {
  rare: { pointer: ["none", "micro", "large"], both: ["none", "micro", "large"], keyboard: ["none"] },
  occasional: { pointer: ["none", "micro", "large"], both: ["none", "micro", "large"], keyboard: ["none"] },
  frequent: { pointer: ["none", "micro"], both: ["none", "micro"], keyboard: ["none"] },
  constant: { pointer: ["none"], both: ["none"], keyboard: ["none"] },
};

test("every cell of the gate table", () => {
  for (const [f, row] of Object.entries(TABLE)) for (const [t, ok] of Object.entries(row)) for (const m of ["none", "micro", "large"])
    assert.equal(gateAllows(f, t, m), ok.includes(m), `${f}/${t}/${m}`);
});

test("validation enforces the gate for every feel form on every cell", () => {
  let checked = 0;
  for (const b of byId.values()) {
    if (b.tier !== "feel") continue;
    const base = b.surfaces[0].split(".");
    for (const form of b.forms) for (const [f, row] of Object.entries(TABLE)) for (const t of Object.keys(row)) {
      const ev = evidence();
      const facts = Object.fromEntries(b.fitFacts.filter((k) => !k.startsWith("p.")).map((k) => [k, "x"]));
      ev.instances.push({ id: "s9", kind: base[0], qualifiers: base.slice(1), facts, frequency: f, trigger: t, where: "x" });
      const why = b.fitFacts.length ? [b.fitFacts[0].startsWith("p.") ? b.fitFacts[0] : `s9.${b.fitFacts[0]}`] : ["s9.x"];
      const profile = { register: "expressive", frequency: "daily", traits: ["mutations"], input: ["pointer", "touch", "keyboard"], platforms: ["web"], purpose: "p", audience: "a", motion_character: "m", core_verbs: [{ verb: "v", surface: "s9" }] };
      const v = { pattern: b.id, verdict: "adopt", surface: "s9", form: form.name, because: "This product's surface gains a clear signal from this here.", why_here: why, values_from: ["--dur-1"], cost: { a11y: "WCAG 2.3.3 respected with reduced motion", effort: "S" }, depends_on: [], verify: "Check it on the screen." };
      const r = validateVerdicts({ verdicts: [v], saw_images: true }, { step: "feel", ev, profile, byId, candidates: [b.id], ledger: { proposals: [], rejects: [], presents: [], defers: [] }, tokens: ["--dur-1"], landscape: [] });
      const gate = r.errors.some((e) => /frequency gate/.test(e));
      assert.equal(gate, !gateAllows(f, t, form.motion), `${b.id} ${form.name} [${form.motion}] on ${f}/${t}: ${r.errors.join("; ")}`);
      checked++;
    }
  }
  assert.ok(checked > 100, `checked ${checked} cells`);
});
