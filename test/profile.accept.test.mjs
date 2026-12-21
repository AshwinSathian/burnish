// C15: the profile is drafted from code, reads .burnish.md and the shared fields of .loupe.md, is
// validated in the profile step, and rules blocks out through Requires.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { draftProfile, validateProfile, readProfileFile } from "../lib/profile.mjs";
import { retrieve } from "../lib/retrieve.mjs";
import { evidence, byId } from "./verdicts.fixture.mjs";
import { start, step } from "../lib/review.mjs";
import { loadCatalogue } from "../lib/patterns.mjs";
import { scriptedAnswer, FIXTURES } from "./helpers.mjs";

const ev = () => ({ ...evidence(), traits: { mutations: "src/api.js:3", "multi-user": "src/team.js:9" }, stack: { native: false, frameworks: ["React"] }, screens: [{ id: "u1", title: "Ops dashboard" }] });

test("draft from code: traits with their lines, register from words", () => {
  const repo = mkdtempSync(join(tmpdir(), "burnish-prof-"));
  writeFileSync(join(repo, "README.md"), "# ops\n\nAn internal admin dashboard for the support team to triage tickets.\n");
  const d = draftProfile(ev(), repo);
  assert.equal(d.profile.register, "utilitarian");
  assert.ok(d.profile.traits.includes("mutations") && d.profile.traits.includes("multi-user"));
  assert.match(d.evidence.join("\n"), /mutations \(src\/api.js:3\)/);
  assert.match(d.profile.purpose, /internal admin dashboard/);
});

test(".burnish.md wins; .loupe.md gives only shared fields", () => {
  const repo = mkdtempSync(join(tmpdir(), "burnish-prof-"));
  writeFileSync(join(repo, ".loupe.md"), "purpose: Loupe's purpose line.\nregister: expressive\nsomething_else: ignored\n");
  let d = draftProfile(ev(), repo);
  assert.equal(d.profile.purpose, "Loupe's purpose line.");
  assert.equal(d.profile.register, "expressive");
  assert.equal(d.profile.something_else, undefined);
  writeFileSync(join(repo, ".burnish.md"), "register: balanced\ntraits: mutations, ai\ndeclined:\n- fl.magnetic-button: pointer only (2026-12-01)\n");
  d = draftProfile(ev(), repo);
  assert.equal(d.profile.register, "balanced");
  assert.deepEqual(d.profile.traits, ["mutations", "ai"]);
  assert.deepEqual(readProfileFile(join(repo, ".burnish.md")).declined, [{ id: "fl.magnetic-button", reason: "pointer only", date: "2026-12-01" }]);
});

test("profile step validation", () => {
  const ok = { profile: { purpose: "Tracks tasks for teams.", audience: "Small teams.", frequency: "daily", register: "balanced", platforms: ["web"], input: ["pointer"], traits: ["mutations"], core_verbs: [{ verb: "complete", surface: "s5" }] } };
  assert.deepEqual(validateProfile(ok, evidence()).errors, []);
  const bad = validateProfile({ profile: { ...ok.profile, register: "loud", traits: ["vibes"], core_verbs: [{ verb: "x", surface: "s99" }, {}, {}] }, changed: [{ id: "s1", field: "frequency", to: "often" }] }, evidence());
  const all = bad.errors.join("\n");
  for (const re of [/register is one of/, /traits: vibes/, /at most 2/, /changed/]) assert.match(all, re);
});

test("Requires rules blocks out, with the failed term", () => {
  const e = evidence();
  e.instances.push({ id: "s9", kind: "product", qualifiers: [], facts: {} });
  const narrow = retrieve("flow", e, { register: "utilitarian", frequency: "once", traits: [], input: ["pointer"], platforms: ["web"] }, { byId });
  const wide = retrieve("flow", e, { register: "expressive", frequency: "all-day", traits: ["mutations", "multi-user", "records", "ai", "sign-up", "subscription", "multi-locale", "pwa", "long-content", "setup"], input: ["pointer", "touch", "keyboard"], platforms: ["web"] }, { byId });
  assert.ok(narrow.ruledOut.length > 0 && narrow.ruledOut.every((r) => r.failed));
  assert.ok(wide.candidates.length > narrow.candidates.length);
  const declined = retrieve("flow", e, { register: "balanced", frequency: "daily", traits: ["mutations"], input: ["pointer"], platforms: ["web"], declined: [{ id: "undo.instead-of-confirm" }] }, { byId });
  assert.ok(declined.declined.includes("undo.instead-of-confirm"));
});

test("a trait the profile confirms becomes a product qualifier, so blocks on product.<trait> can match", { timeout: 60000 }, async () => {
  const out = mkdtempSync(join(tmpdir(), "burnish-traits-"));
  await start({ source: join(FIXTURES, "tally"), out, offline: true });
  await step(out, JSON.stringify({ step: "survey", items: [] }));
  const s0 = () => JSON.parse(readFileSync(join(out, "evidence.json"), "utf8")).s0.qualifiers;
  const ans = scriptedAnswer(out);
  ans.profile.traits = [...new Set([...(ans.profile.traits || []).filter((t) => t !== "pwa"), "subscription"])];
  assert.ok((await step(out, JSON.stringify(ans))).ok);
  assert.ok(s0().includes("subscription"), `s0: ${s0().join(", ")}`);
  assert.ok(!s0().includes("pwa"), "a trait the profile left out is not set");
  const { byId } = loadCatalogue();
  const st = JSON.parse(readFileSync(join(out, "state.json"), "utf8"));
  const ev = JSON.parse(readFileSync(join(out, "evidence.json"), "utf8"));
  assert.ok(retrieve("flow", ev, st.profile, { byId }).candidates.some((c) => c.block.id === "trust.cancel-easy"), "trust.cancel-easy is retrieved for a subscription product");
});
