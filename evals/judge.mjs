// Blind-judge scoring (PLAN Log, 2026-12-20): a fresh agent decides, per key entry, whether a list of
// recommendations proposes that change at that place, without knowing which arm wrote the list.
//   node evals/judge.mjs prep <case> <out-dir> <run-dir>...   write key.json, list-<n>.json, prompt.md and
//                                                            map.json (kept from the judge)
//   node evals/judge.mjs score <out-dir>                     read verdicts.json and map.json, print per run
// burnish rows become {where, change} with pattern ids replaced by block names and surface and screen
// ids by page paths, so the lists look alike.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, resolve, relative } from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { keyOf, CASES } from "./build-case.mjs";
import { loadCatalogue } from "../lib/patterns.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const read = (p) => JSON.parse(readFileSync(p, "utf8"));

function listOf(dir) {
  const meta = read(join(dir, "meta.json"));
  if (meta.arm === "baseline") return read(join(dir, "findings.json")).map(({ where, change }) => ({ where, change }));
  const { byId } = loadCatalogue({});
  const rm = read(join(dir, "roadmap.json"));
  const screens = existsSync(join(dir, "screens.json")) ? read(join(dir, "screens.json")) : [];
  const page = (s) => String(s || "").replace(/\bu\d+\b/g, (u) => screens.find((x) => x.id === u)?.url || u);
  const evp = existsSync(join(dir, "surfaces.json")) ? read(join(dir, "surfaces.json")) : {};
  const out = rm.rows.map((r) => ({ where: page(r.locations.map((l) => [l.where, l.file].filter(Boolean).join(" ")).join(" | ")), change: `${byId.get(r.pattern)?.name || ""}: ${r.because}` }));
  for (const o of rm.off_catalogue || []) out.push({ where: page((o.locations || []).map((l) => [l.where, l.file].filter(Boolean).join(" ")).join(" | ") || evp[o.surface] || o.surface || ""), change: `${o.is || ""} ${o.because || ""}`.trim() });
  return out;
}

export function prep(cs, out, dirs) {
  mkdirSync(out, { recursive: true });
  const key = keyOf(cs), { byId } = loadCatalogue({});
  // a pattern keyed twice (an opportunity on one surface, a decoy on another) gets pattern@screen+selector
  // on its later entries, so a verdict for one is never read as a verdict for the other
  const seen = new Set(), id = (x) => (seen.has(x.pattern) ? `${x.pattern}@${x.screen}${x.at?.sel || ""}` : (seen.add(x.pattern), x.pattern));
  const strip = (x) => ({ id: id(x), pattern: x.pattern, definition: byId.get(x.pattern)?.fields.Is, screen: x.screen, at: x.at, ...(x.why ? { why: x.why } : {}) });
  writeFileSync(join(out, "key.json"), JSON.stringify({ opportunities: key.opportunities.map(strip), decoys: key.decoys.map(strip) }, null, 1));
  // list order by a hash of the run dir, so arms do not sit in a fixed position
  const order = dirs.map((d) => resolve(d)).sort((a, b) => (createHash("sha256").update(a).digest("hex") < createHash("sha256").update(b).digest("hex") ? -1 : 1));
  const map = {};
  order.forEach((d, n) => { writeFileSync(join(out, `list-${n + 1}.json`), JSON.stringify(listOf(d), null, 1)); map[`list-${n + 1}`] = relative(ROOT, d); });
  writeFileSync(join(out, "map.json"), JSON.stringify(map, null, 1));
  const lists = Object.keys(map).map((l) => join(out, `${l}.json`));
  writeFileSync(join(out, "prompt.md"), `You are a blind judge for a UI review evaluation. Several reviewers each wrote a list of recommended changes to the same web app. You do not know who wrote which list; do not guess. An answer key lists planted opportunities (changes that should be proposed) and decoys (changes that should not be proposed); each entry carries the pattern's definition, which is authoritative.

Read only: ${join(out, "key.json")}, ${lists.join(", ")}. The app's source is at ${CASES[cs] ? join(ROOT, "test", "fixtures", CASES[cs], "public") : join(ROOT, "evals", cs, "public")} if you need to see what a selector or file is. Read nothing else.

For each list separately, and for each key entry, decide: does at least one item in the list propose essentially that change (the same mechanism; wording may differ) at that place (the same page and the same surface, or one clearly equivalent such as the same component or the CSS rule that styles it)? A change that fixes the same problem by a clearly different mechanism does not count. A product-wide item counts for a surface it plainly covers; a product-wide key entry counts when the item applies the mechanism across the product. Apply the identical standard to every list.

Write ${join(out, "verdicts.json")}: {"list-1": {"<id>": {"hit": true|false, "item": <index or null>, "why": "<one sentence>"}, ...}, ...}, every key entry for every list. Final message: per list, opportunities hit (n of ${key.opportunities.length}) and decoys hit (n of ${key.decoys.length}), and any calls that were close.
`);
  return map;
}

export function score(out) {
  const v = read(join(out, "verdicts.json")), map = read(join(out, "map.json")), key = read(join(out, "key.json"));
  return Object.entries(map).map(([l, dir]) => {
    const hits = (xs) => xs.filter((x) => v[l]?.[x.id || x.pattern]?.hit === true).map((x) => x.pattern);
    return { run: dir, arm: read(join(ROOT, dir, "meta.json")).arm, found: hits(key.opportunities), opportunities: key.opportunities.length, adoptedDecoys: hits(key.decoys), decoys: key.decoys.length };
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [cmd, ...a] = process.argv.slice(2);
  if (cmd === "prep") console.log(JSON.stringify(prep(a[0], resolve(a[1]), a.slice(2)), null, 1));
  else if (cmd === "score") console.log(JSON.stringify(score(resolve(a[0])), null, 1));
  else { console.error("usage: see the header of evals/judge.mjs"); process.exit(2); }
}
