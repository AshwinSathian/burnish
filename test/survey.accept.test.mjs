// S39: the survey step. A block the reviewer names comes back for a verdict even when retrieval would
// have ruled it out; a named block with no surface is listed in the profile packet and recorded.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { start, step } from "../lib/review.mjs";
import { retrieve } from "../lib/retrieve.mjs";
import { loadCatalogue } from "../lib/patterns.mjs";
import { FIXTURES, scriptedAnswer } from "./helpers.mjs";

const read = (out, f) => JSON.parse(readFileSync(join(out, f), "utf8"));

test("survey: named blocks join their tier, gaps are shown, bad ids refused", { timeout: 120000 }, async () => {
  const out = mkdtempSync(join(tmpdir(), "burnish-survey-"));
  const first = await start({ source: join(FIXTURES, "tally"), out, offline: true });
  assert.match(first.text, /step survey/);
  assert.match(first.text, /form\.paste-friendly · /, "the packet carries the catalogue index");
  const { byId } = loadCatalogue();
  const ev = read(out, "evidence.json"), st = read(out, "state.json");
  // a block retrieval rules out on this product's draft profile
  const ruled = ["foundation", "feel", "flow"].flatMap((t) => retrieve(t, ev, st.profile, { byId }).ruledOut.map((x) => ({ ...x, tier: t })))[0];
  assert.ok(ruled, "tally has a ruled-out block to name");
  const gap = [...byId.values()].find((b) => b.tier === "flow" && b.surfaces.every((s) => s.startsWith("product.sign-up")));
  const bad = await step(out, JSON.stringify({ step: "survey", items: [{ where: "x", change: "too short", pattern: "no.such" }] }));
  assert.equal(bad.ok, false);
  assert.match(bad.text, /catalogue block id/);
  const items = [{ where: "public/index.html #tasks", change: "The reviewer saw this case in the product and names it.", pattern: ruled.id },
    { where: "public/index.html", change: "A visitor has to make an account before trying anything.", pattern: gap.id }];
  const r = await step(out, JSON.stringify({ step: "survey", items }));
  assert.ok(r.ok, r.text);
  assert.match(r.text, /step profile/);
  assert.match(r.text, new RegExp(`Survey blocks with no surface[\\s\\S]*${gap.id.replace(".", "\\.")}`));
  // walk to the named block's tier: its packet holds it with the survey note
  let text = r.text;
  for (let i = 0; i < 40; i++) {
    const s = read(out, "state.json");
    if (s.step === ruled.tier && s.packets[s.packet].ids.includes(ruled.id) && !s.packets[s.packet].screen) break;
    const r1 = await step(out, JSON.stringify(scriptedAnswer(out)));
    assert.ok(r1.ok, r1.text); text = r1.text;
  }
  assert.match(text, new RegExp(`Your survey[\\s\\S]*v1 ${ruled.id.replace(".", "\\.")}`), "the tier packet shows the survey note");
  const s = read(out, "state.json");
  assert.ok(s.packets.some((p) => p.ids.includes(ruled.id)), `${ruled.id} is a ${ruled.tier} candidate`);
  for (let i = 0; i < 40 && read(out, "state.json").step !== "redteam"; i++) {
    const r2 = await step(out, JSON.stringify(scriptedAnswer(out)));
    assert.ok(r2.ok, r2.text);
  }
  const end = read(out, "state.json");
  assert.ok(end.ledger.rejects.some((x) => x.pattern === gap.id && x.reason === "no-surface"), "the gap is recorded as no-surface");
  assert.ok([...end.ledger.proposals, ...end.ledger.rejects, ...end.ledger.presents, ...end.ledger.defers].some((x) => x.pattern === ruled.id), `${ruled.id} got a verdict`);
});
