// npm run eval:mutation: the engine-only check of RESEARCH.md §9.1. For every operator, the
// unmutated fixture shows the pattern `present` on the keyed instance and the mutated copy shows it
// `absent`; for every detector decoy, the keyed instance is not `absent`. No model.
//   node evals/mutation.mjs [--tiers foundation,feel,flow] [--only <pattern,...>]
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { EVALS, FIXTURES, readOperator, applyOperator, sha256 } from "./mutate.mjs";
import { loadCatalogue, layerDirs } from "../lib/patterns.mjs";

const { values: o } = parseArgs({ options: { tiers: { type: "string" }, only: { type: "string" }, json: { type: "boolean" } } });
const { byId } = loadCatalogue({ dirs: layerDirs().slice(0, 1) });
const tiers = o.tiers ? o.tiers.split(",") : null;
const only = o.only ? new Set(o.only.split(",")) : null;

// Operators are pinned: a changed operator fails here before it can pass a run.
const pins = Object.fromEntries(readFileSync(join(EVALS, "operators.sha256"), "utf8").trim().split("\n").map((l) => l.split(/\s+/).reverse()));
const list = (dir) => (existsSync(join(EVALS, dir)) ? readdirSync(join(EVALS, dir)).filter((f) => f.endsWith(".json")) : []);
const ops = list("operators").map((f) => ({ ...readOperator(f.replace(/\.json$/, "")), kindOf: "operator", file: `operators/${f}` }));
const decoys = list("decoys").map((f) => ({ ...JSON.parse(readFileSync(join(EVALS, "decoys", f), "utf8")), kindOf: "decoy", file: `decoys/${f}` }));
const failures = [];
for (const x of [...ops, ...decoys]) {
  const pin = pins[x.file];
  const now = sha256(readFileSync(join(EVALS, x.file), "utf8"));
  if (pin !== now) failures.push(`${x.file}: sha256 ${now.slice(0, 12)} does not match evals/operators.sha256`);
}
const keep = (x) => byId.has(x.pattern) && (!tiers || tiers.includes(byId.get(x.pattern).tier)) && (!only || only.has(x.pattern));
const missing = ops.filter((x) => !byId.has(x.pattern)).map((x) => x.pattern);
if (missing.length) failures.push(`operators for patterns with no block: ${missing.join(", ")}`);

const { scan } = await import("../lib/scan.mjs");
const serve = async (root) => {
  const { makeServer } = await import(join(root, "server.mjs"));
  const srv = makeServer(root);
  await new Promise((d) => srv.listen(0, "127.0.0.1", d));
  return { url: `http://127.0.0.1:${srv.address().port}`, close: () => new Promise((d) => srv.close(d)) };
};
const pick = (ev, at) => {
  const all = [ev.s0, ...ev.instances];
  return all.find((i) => i.kind === at.kind && (!at.q || i.qualifiers.includes(at.q)) && (!at.sel || i.sel === at.sel));
};
const stateOf = (ev, pattern, at) => {
  const inst = pick(ev, at);
  if (!inst) return { state: "no-instance" };
  const p = ev.presence.find((r) => r.pattern === pattern && r.instance === inst.id);
  return p ? { state: p.state, facts: p.facts, inst: inst.id } : { state: "not-retrieved", inst: inst.id };
};

const base = new Map();
const rows = [];
const plain = await serve(join(FIXTURES, "tally"));
try {
  for (const x of [...ops, ...decoys].filter(keep)) {
    const t = Date.now();
    if (!base.has(x.screen)) base.set(x.screen, await scan({ urls: [plain.url + x.screen], catalogue: byId }));
    const before = stateOf(base.get(x.screen), x.pattern, x.at);
    const dest = applyOperator(x);
    const srv = await serve(dest);
    let after;
    try { after = stateOf(await scan({ urls: [srv.url + x.screen], catalogue: byId }), x.pattern, x.at); } finally { await srv.close(); }
    const ok = x.kindOf === "operator" ? before.state === "present" && after.state === "absent" : after.state !== "absent";
    rows.push({ pattern: x.pattern, kind: x.kindOf, before: before.state, after: after.state, ok, facts: after.facts, ms: Date.now() - t });
    console.log(`${ok ? "ok  " : "FAIL"} ${x.kindOf.padEnd(8)} ${x.pattern.padEnd(34)} unmutated ${before.state.padEnd(13)} mutated ${after.state}${ok ? "" : `  ${JSON.stringify(after.facts || {})}`}`);
    if (!ok) failures.push(`${x.kindOf} ${x.pattern}: unmutated ${before.state}, mutated ${after.state}`);
  }
} finally { await plain.close(); }
console.log(`\n${rows.filter((r) => r.ok).length}/${rows.length} passed`);
for (const f of failures) console.log(`- ${f}`);
process.exit(failures.length ? 1 : 0);
