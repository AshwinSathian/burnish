// S3 detector acceptance: every base kind the static inventory detects is found in the kinds
// fixture, and no decoy is reported as the kind it imitates (RESEARCH.md §5.1 "Detectors").
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { scan } from "../lib/scan.mjs";
import { serve } from "./helpers.mjs";

// Kinds left out of this static test. async: only the probes in lib/states.mjs create it (a slow
// request has to be observed); scripts/inventory.js never emits it. product: the s0 roll-up, not a surface.
const EXCLUDED = new Set(["async", "product"]);

test("inventory finds every kind in the kinds fixture and no decoy", { timeout: 60000 }, async () => {
  const srv = await serve("kinds");
  try {
    const exp = JSON.parse(readFileSync(join(srv.root, "expected.json"), "utf8"));
    const bases = JSON.parse(readFileSync(new URL("../rules/facts.json", import.meta.url), "utf8")).bases;
    const covered = new Set(exp.present.map((p) => p.kind));
    assert.deepEqual(bases.filter((b) => !covered.has(b) && !EXCLUDED.has(b)), [], "every base kind has a fixture instance or a reason to be left out");

    const ev = await scan({ urls: [`${srv.url}${exp.page}`], states: false });
    assert.equal(ev.screens.length, 1, `page scanned: ${ev.log.join("; ")}`);
    const got = ev.instances.map((i) => `${i.kind}${i.qualifiers.length ? "." + i.qualifiers.join(".") : ""} ${i.sel}`).join("\n");

    const missing = exp.present.filter((p) => !ev.instances.some((i) => i.kind === p.kind && i.sel === p.sel && (!p.q || i.qualifiers.includes(p.q))));
    const misread = exp.decoys.filter((d) => ev.instances.some((i) => i.kind === d.looks_like && (i.sel === d.sel || i.sel.startsWith(`${d.sel} `))));
    assert.deepEqual(missing.map((p) => `${p.kind}${p.q ? "." + p.q : ""} ${p.sel}`), [], `expected instances not found; inventory gave:\n${got}`);
    // A fixture row may pin facts: the reading and its look-alikes sit side by side in the fixture.
    const wrong = exp.present.filter((p) => p.facts).flatMap((p) => { const i = ev.instances.find((x) => x.kind === p.kind && x.sel === p.sel); return Object.entries(p.facts).filter(([k, v]) => i?.facts[k] !== v).map(([k, v]) => `${p.sel} ${k}: want ${v}, got ${i?.facts[k]}`); });
    assert.deepEqual(wrong, [], "facts pinned in expected.json");
    assert.deepEqual(misread.map((d) => `${d.looks_like} ${d.sel}`), [], `decoys reported as the kind they imitate; inventory gave:\n${got}`);
  } finally { await srv.close(); }
});

// Template looks: every look the inventory reads is found once on tells.html, at the element that shows
// it, and nothing on tells-plain.html (a look-alike for each) is reported.
test("inventory reads template looks on the page and none on their look-alikes", { timeout: 60000 }, async () => {
  const srv = await serve("kinds");
  try {
    const want = { "arrow-buttons": "#t-arrow", sparkles: "#t-sparkle", "one-italic-word": "#t-italic", "dot-separators": null, "eyebrow-label": "#t-eyebrow", "status-pill": "#t-pill", "stock-copy": "#t-h1",
      "glass-content": "#t-glass", "gradient-text": null, aurora: "#t-aurora", glow: "#t-glow", "side-stripe": "#t-stripe", "live-dot": "#t-dot", "step-numerals": "#t-num", "invented-stats": "#t-stat",
      "mono-accents": "#t-mono", "scroll-fade": "#t-fade", "three-cards": "#t-three", bento: "#t-bento", "nested-cards": "#t-nested" };
    const ev = await scan({ urls: [`${srv.url}/tells.html`], states: false });
    const got = Object.fromEntries(ev.tells.map((t) => [t.id, t.sel]));
    assert.deepEqual(Object.keys(got).sort(), Object.keys(want).sort(), "every look read once");
    assert.deepEqual(Object.entries(want).filter(([id, sel]) => sel && got[id] !== sel).map(([id]) => `${id} at ${got[id]}`), [], "each at the element that shows it");
    const { TRENDS } = await import("../lib/redteam.mjs");
    assert.deepEqual(Object.keys(got).filter((id) => !TRENDS.some((t) => t.id === id)), [], "every look read is on the tells list");
    const plain = await scan({ urls: [`${srv.url}/tells-plain.html`], states: false });
    assert.deepEqual(plain.tells.map((t) => `${t.id} ${t.sel}`), [], "no look-alike reported");
  } finally { await srv.close(); }
});
