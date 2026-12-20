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
    assert.deepEqual(misread.map((d) => `${d.looks_like} ${d.sel}`), [], `decoys reported as the kind they imitate; inventory gave:\n${got}`);
  } finally { await srv.close(); }
});
