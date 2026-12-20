// Copies one eval run's output into evals/results/runs/<case>-<arm>-<n>/ with its meta.json.
//   node evals/record-run.mjs <case> <arm> <n> <src> --tokens <n> --model <name>
// src is the review folder (burnish) or the folder holding findings.json (baseline).
import { mkdirSync, copyFileSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const { values: o, positionals: [cs, arm, n, src] } = parseArgs({ allowPositionals: true, options: { tokens: { type: "string" }, model: { type: "string" } } });
if (!src || !["burnish", "baseline"].includes(arm)) { console.error("usage: node evals/record-run.mjs <case> <burnish|baseline> <n> <src> --tokens <n> --model <name>"); process.exit(2); }
const dest = join(fileURLToPath(new URL("results/runs/", import.meta.url)), `${cs}-${arm}-${n}`);
mkdirSync(dest, { recursive: true });
if (arm === "burnish") {
  copyFileSync(join(src, "roadmap.json"), join(dest, "roadmap.json"));
  copyFileSync(join(src, "report.md"), join(dest, "report.md"));
  const ev = JSON.parse(readFileSync(join(src, "evidence.json"), "utf8"));
  writeFileSync(join(dest, "screens.json"), JSON.stringify(ev.screens.map((s) => ({ id: s.id, url: new URL(s.url).pathname + new URL(s.url).search })), null, 1));
  // surface id to its place, so the blind judge can locate off-catalogue items
  writeFileSync(join(dest, "surfaces.json"), JSON.stringify(Object.fromEntries(ev.instances.map((i) => [i.id, i.where || ""])), null, 1));
} else copyFileSync(join(src, "findings.json"), join(dest, "findings.json"));
writeFileSync(join(dest, "meta.json"), JSON.stringify({ case: cs, arm, n: Number.isNaN(+n) ? n : +n, model: o.model || null, tokens: o.tokens ? +o.tokens : null }, null, 1) + "\n");
console.log(dest);
