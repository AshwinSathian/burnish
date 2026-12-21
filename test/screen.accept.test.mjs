// S26: patterns whose surface qualifier no detector reads are screened in one packet before the tier
// steps; the model names where each holds, a wrong surface is refused, the rest are rejected
// no-surface, and only screened-in patterns reach a tier packet.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, mkdtempSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { start, step } from "../lib/review.mjs";
import { loadCatalogue } from "../lib/patterns.mjs";
import { serve, scriptedAnswer } from "./helpers.mjs";

test("screening gates unchecked patterns", { timeout: 300000 }, async () => {
  const s = await serve("tally");
  try {
    const out = mkdtempSync(join(tmpdir(), "burnish-screen-"));
    const st = () => JSON.parse(readFileSync(join(out, "state.json"), "utf8"));
    const ev = () => JSON.parse(readFileSync(join(out, "evidence.json"), "utf8"));
    await start({ urls: [`${s.url}/index.html`], source: s.root, crawl: 2, out, offline: true });
    await step(out, JSON.stringify({ step: "survey", items: [] }));
    let r = await step(out, JSON.stringify(scriptedAnswer(out)));
    assert.ok(r.ok, r.text);
    assert.equal(st().step, "foundation");
    const pk = st().packets[0];
    assert.equal(pk.screen, true, "the first foundation packet is the screening packet");
    assert.match(r.text, /screening/);
    const { byId } = loadCatalogue();
    // a surface of the wrong kind is refused
    const id = pk.ids[0], base = byId.get(id).surfaces[0].split(".")[0];
    const wrong = ev().instances.find((i) => i.kind !== base && !byId.get(id).surfaces.some((x) => x.split(".")[0] === i.kind));
    r = await step(out, JSON.stringify({ step: "foundation", applies: [{ pattern: id, surface: wrong.id, because: "A deliberately wrong surface for this test." }] }));
    assert.equal(r.ok, false);
    assert.match(r.text, /not a surface of the kind/);
    // the scripted answer applies the first one; the rest are screened out
    r = await step(out, JSON.stringify(scriptedAnswer(out)));
    assert.ok(r.ok, r.text);
    const after = st();
    assert.equal(after.ledger.rejects.filter((x) => x.screened).length, pk.ids.length - 1);
    assert.ok(!after.packets.some((p) => p.screen), "no second screening packet");
    const tierOf = byId.get(id).tier;
    const reaches = async () => { for (let i = 0; i < 40; i++) { const t = st(); if (t.step === tierOf && t.packets.some((p) => p.ids.includes(id))) return true; if (t.step === "redteam") return false; r = await step(out, JSON.stringify(scriptedAnswer(out))); assert.ok(r.ok, r.text); } return false; };
    assert.ok(await reaches(), `${id} reaches a ${tierOf} packet`);
    for (const x of pk.ids.slice(1)) assert.ok(!st().packets.some((p) => p.ids.includes(x)) || byId.get(x).tier !== st().step, `${x} was screened out`);
  } finally { await s.close(); }
});
