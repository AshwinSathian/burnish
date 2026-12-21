// Grades eval runs against the answer keys (RESEARCH.md §9.2).
//   node evals/score.mjs <run-dir>                          score one run
//   node evals/score.mjs --summarize <gate|full> <run-dir>... write evals/results/<name>.json
//   node evals/score.mjs --verify-results <file>             check a results file against its runs
// A run dir holds meta.json ({case, arm, model, tokens}) and the arm's output: roadmap.json and
// screens.json for burnish, findings.json ([{where, change}]) for the baseline.
// burnish items score by pattern id and location; baseline items score when `where` names the
// key's location and `change` contains one of the key's terms.
import { readFileSync, writeFileSync, existsSync, readdirSync } from "node:fs";
import { join, basename, relative, resolve } from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { keyOf } from "./build-case.mjs";

const EVALS = fileURLToPath(new URL(".", import.meta.url));
const ROOT = join(EVALS, "..");
const TERMS = JSON.parse(readFileSync(join(EVALS, "terms.json"), "utf8"));
// gate: the 0.1.0 early gate. gate1: the 1.0 gate on the second held-out case and the rebuilt control.
// full: the 1.0 evaluation, three runs per arm (RESEARCH.md §9.3).
export const MIN_RUNS = { gate: 1, "full-0.1.0": 1, gate1: 1, gate2: 1, gate3: 1, gate4: 1, gate5: 1, gate6: 1, gate7: 1, gate8: 1, full: 3, "full-0.2.0": 3 };
export const GATE_CASES = { gate: ["tally", "counter"], gate1: ["heldout2", "polished"], gate2: ["heldout3", "polished"], gate3: ["heldout4", "polished"], gate4: ["heldout5", "polished"], gate5: ["heldout5", "polished"], gate6: ["heldout6", "polished"], gate7: ["heldout7", "polished"], gate8: ["heldout8", "polished"], full: ["tally", "counter", "cabin", "polished", "heldout8"], "full-0.1.0": ["tally", "counter", "cabin", "polished", "heldout"], "full-0.2.0": ["tally", "counter", "cabin", "polished", "heldout3"] };
// the held-out case each results name is judged on
const HELDOUT_OF = { gate1: "heldout2", gate2: "heldout3", gate3: "heldout4", gate4: "heldout5", gate5: "heldout5", gate6: "heldout6", gate7: "heldout7", gate8: "heldout8", full: "heldout8", "full-0.1.0": "heldout", "full-0.2.0": "heldout3" };
const OUTPUT = { burnish: "roadmap.json", baseline: "findings.json" };
const sha = (p) => createHash("sha256").update(readFileSync(p)).digest("hex");
const read = (p) => JSON.parse(readFileSync(p, "utf8"));
const lower = (s) => String(s ?? "").toLowerCase();
const pathOf = (url) => { try { const u = new URL(url, "http://x"); return u.pathname + u.search; } catch { return String(url); } };

const filesOf = (at = {}) => [...(at.files || []), ...(at.file ? [at.file] : [])].map((f) => basename(f).toLowerCase());
const termsOf = (x) => (x.terms?.length ? x.terms : TERMS[x.pattern] || []).map(lower);

// Does a free-text location name the key's place? A selector, a file, or the screen's page name.
export function whereMatches(where, x) {
  if (x.at?.kind === "product") return true;
  const w = lower(where);
  if (x.at?.sel && w.includes(lower(x.at.sel))) return true;
  if (filesOf(x.at).some((f) => w.includes(f))) return true;
  const page = basename(pathOf(x.screen).split("?")[0]).toLowerCase();
  return !!page && w.includes(page);
}

function burnishHits(run, x) {
  const screens = new Map((run.screens || []).map((s) => [s.id, pathOf(s.url).split("?")[0]]));
  const want = pathOf(x.screen).split("?")[0];
  return (run.roadmap.rows || []).filter((r) => r.pattern === x.pattern && (x.at?.kind === "product" || r.locations.some((l) => {
    const u = /^(u\d+)\b/.exec(l.where || "")?.[1];
    return (u && screens.get(u) === want) || (x.at?.sel && lower(l.where).includes(lower(x.at.sel))) || filesOf(x.at).some((f) => lower(l.file).includes(f));
  })));
}
// A term matches at a word start; a term of four letters or fewer must also end at a word end, so
// "roll" does not match "scroll" and "pop" does not match "popover".
const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
export const hasTerm = (text, t) => new RegExp(`(^|[^a-z0-9])${esc(t)}${t.replace(/[^a-z]/g, "").length <= 4 ? "(?![a-z])" : ""}`).test(lower(text));
const baselineHits = (run, x) => (run.findings || []).filter((f) => whereMatches(f.where, x) && termsOf(x).some((t) => hasTerm(f.change, t)));

export function scoreRun(dir) {
  const meta = read(join(dir, "meta.json"));
  const key = keyOf(meta.case);
  const run = meta.arm === "burnish"
    ? { roadmap: read(join(dir, "roadmap.json")), screens: existsSync(join(dir, "screens.json")) ? read(join(dir, "screens.json")) : [] }
    : { findings: read(join(dir, "findings.json")) };
  const hits = (x) => (meta.arm === "burnish" ? burnishHits(run, x) : baselineHits(run, x));
  const found = key.opportunities.filter((o) => hits(o).length).map((o) => o.pattern);
  const adoptedDecoys = key.decoys.filter((d) => hits(d).length).map((d) => d.pattern);
  const keyedForms = meta.arm === "burnish" ? key.opportunities.filter((o) => o.form && hits(o).length).map((o) => ({ pattern: o.pattern, want: o.form, got: hits(o)[0].form })) : [];
  const items = meta.arm === "burnish" ? (run.roadmap.rows || []).length + (run.roadmap.off_catalogue || []).length : run.findings.length;
  return { case: meta.case, arm: meta.arm, model: meta.model, tokens: meta.tokens ?? null, items,
    opportunities: key.opportunities.length, found, missed: key.opportunities.map((o) => o.pattern).filter((p) => !found.includes(p)),
    decoys: key.decoys.length, adoptedDecoys, keyedForms, output: relative(ROOT, join(dir, OUTPUT[meta.arm])), sha256: sha(join(dir, OUTPUT[meta.arm])) };
}

// H3: every file:line a burnish row cites exists in the case folder the run was given.
export function citationsResolve(dir, caseDir) {
  const run = read(join(dir, "roadmap.json")), bad = [];
  for (const r of run.rows || []) for (const l of r.locations || []) {
    const m = /^(.+):(\d+)$/.exec(l.file || "");
    if (!m) continue;
    const f = join(caseDir, m[1]);
    if (!existsSync(f) || readFileSync(f, "utf8").split("\n").length < +m[2]) bad.push(l.file);
  }
  return bad;
}

const pct = (a, b) => (b ? Math.round((100 * a) / b) : null);

export function summarize(name, dirs, { caseDirs = {} } = {}) {
  const runs = dirs.map((d) => ({ ...scoreRun(d), dir: relative(ROOT, d) }));
  const arm = (a, cases) => runs.filter((r) => r.arm === a && (!cases || cases.includes(r.case)));
  const recall = (a) => { const rs = arm(a, ["tally", "counter", "cabin", "heldout", "heldout2", "heldout3", "heldout4", "heldout5", "heldout6", "heldout7", "heldout8"]); return pct(rs.reduce((n, r) => n + r.found.length, 0), rs.reduce((n, r) => n + r.opportunities, 0)); };
  const decoyRate = (a) => { const rs = arm(a).filter((r) => r.decoys); return pct(rs.reduce((n, r) => n + r.adoptedDecoys.length, 0), rs.reduce((n, r) => n + r.decoys, 0)); };
  const tokens = (a) => arm(a).reduce((n, r) => n + (r.tokens || 0), 0);
  const h3 = arm("burnish").map((r) => ({ run: r.dir, unresolved: caseDirs[r.case] ? citationsResolve(join(ROOT, r.dir), caseDirs[r.case]) : null }));
  const forms = arm("burnish").flatMap((r) => r.keyedForms);
  const polished = arm("burnish", ["polished"]);
  const HELDOUT = HELDOUT_OF[name];
  const heldB = arm("burnish", [HELDOUT]), heldN = arm("baseline", [HELDOUT]);
  const heldRecall = (rs) => pct(rs.reduce((n, r) => n + r.found.length, 0), rs.reduce((n, r) => n + r.opportunities, 0));
  const H = {
    H1: { claim: "burnish recall at least 20 points above baseline", burnish: recall("burnish"), baseline: recall("baseline") },
    H2: { claim: "burnish adopts at most 10% of judgement decoys", burnish: decoyRate("burnish"), baseline: decoyRate("baseline") },
    H3: { claim: "every burnish citation resolves", runs: h3 },
    H4: { claim: "at most 3 adopts on polished", adopts: polished.map((r) => r.items) },
    H5: { claim: "burnish tokens at most twice baseline", burnish: tokens("burnish"), baseline: tokens("baseline") },
    H6: { claim: "keyed form chosen in at least two thirds", keyed: forms.length, matched: forms.filter((f) => f.want === f.got).length },
  };
  H.H1.pass = H.H1.burnish != null && H.H1.baseline != null && H.H1.burnish - H.H1.baseline >= 20;
  H.H2.pass = H.H2.burnish != null && H.H2.burnish <= 10;
  H.H3.pass = h3.length > 0 && h3.every((x) => x.unresolved && x.unresolved.length === 0);
  H.H4.pass = name === "gate" ? null : polished.length > 0 && polished.every((r) => r.items <= 3);
  H.H5.pass = H.H5.baseline > 0 ? H.H5.burnish <= 2 * H.H5.baseline : null;
  H.H6.pass = forms.length ? forms.filter((f) => f.want === f.got).length * 3 >= forms.length * 2 : null;
  const out = { name, at: new Date().toISOString(), runs_per_arm: Math.min(...["burnish", "baseline"].flatMap((a) => GATE_CASES[name].map((c) => arm(a, [c]).length))), hypotheses: H, runs };
  // run-to-run overlap: mean pairwise Jaccard of the opportunities found, per case and arm
  const jac = (a, b) => { const u = new Set([...a, ...b]); return u.size ? [...a].filter((x) => b.includes(x)).length / u.size : 1; };
  out.overlap = {};
  for (const a of ["burnish", "baseline"]) for (const c of GATE_CASES[name]) {
    const rs = arm(a, [c]); if (rs.length < 2) continue;
    const pairs = rs.flatMap((r, i) => rs.slice(i + 1).map((q) => jac(r.found, q.found)));
    out.overlap[`${c}/${a}`] = Math.round((100 * pairs.reduce((n, x) => n + x, 0)) / pairs.length);
  }
  if (name !== "gate") {
    const hb = heldRecall(heldB), hn = heldRecall(heldN);
    const hd = heldB.filter((r) => r.decoys);
    out.ship_rule = { claim: `H1, H2 and H4 hold on the held-out fixture (${HELDOUT})`, heldout_recall: { burnish: hb, baseline: hn }, heldout_decoy_rate: pct(hd.reduce((n, r) => n + r.adoptedDecoys.length, 0), hd.reduce((n, r) => n + r.decoys, 0)) };
    out.ship_rule.pass = hb != null && hn != null && hb - hn >= 20 && out.ship_rule.heldout_decoy_rate != null && out.ship_rule.heldout_decoy_rate <= 10 && H.H4.pass === true;
  }
  return out;
}

export function verifyResults(file) {
  const res = read(file), errors = [];
  const need = MIN_RUNS[res.name];
  if (!need) return [`unknown results name ${res.name}`];
  for (const c of GATE_CASES[res.name]) for (const a of ["burnish", "baseline"]) {
    const n = res.runs.filter((r) => r.case === c && r.arm === a).length;
    if (n < need) errors.push(`${c}/${a}: ${n} runs, ${need} required`);
  }
  for (const r of res.runs) {
    const p = join(ROOT, r.output || "");
    if (!r.output || !p.startsWith(join(ROOT, "evals", "results", "runs")) || !existsSync(p)) { errors.push(`${r.dir}: output ${r.output} is not in evals/results/runs`); continue; }
    if (sha(p) !== r.sha256) errors.push(`${r.output}: sha256 does not match`);
    const again = scoreRun(join(ROOT, r.dir));
    if (JSON.stringify(again.found) !== JSON.stringify(r.found) || JSON.stringify(again.adoptedDecoys) !== JSON.stringify(r.adoptedDecoys)) errors.push(`${r.dir}: scores do not match a rescore`);
  }
  for (const h of ["H1", "H2", "H3", "H4", "H5", "H6"]) if (!res.hypotheses?.[h] || !("pass" in res.hypotheses[h])) errors.push(`${h}: no value`);
  if (res.name === "full") {
    const v = read(join(ROOT, "package.json")).version;
    if (!res.ship_rule?.pass && !v.startsWith("0.")) errors.push(`ship rule fails and version ${v} is not 0.x`);
  }
  return errors;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2);
  if (a[0] === "--verify-results") {
    const errors = verifyResults(a[1]);
    console.log(errors.length ? errors.map((e) => `- ${e}`).join("\n") : `${a[1]}: ok`);
    process.exit(errors.length ? 1 : 0);
  } else if (a[0] === "--summarize") {
    const caseDirs = {};
    const dirs = a.slice(2).filter((x) => { const m = /^--case-dir=(\w+)=(.+)$/.exec(x); if (m) caseDirs[m[1]] = resolve(m[2]); return !m; }).map((d) => resolve(d));
    const out = summarize(a[1], dirs, { caseDirs });
    writeFileSync(join(EVALS, "results", `${a[1]}.json`), JSON.stringify(out, null, 1) + "\n");
    console.log(JSON.stringify(out.hypotheses, null, 1));
  } else if (a[0]) console.log(JSON.stringify(scoreRun(resolve(a[0])), null, 1));
  else { console.error("usage: see the header of evals/score.mjs"); process.exit(2); }
}

export const runDirs = (root) => readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => join(root, d.name));
