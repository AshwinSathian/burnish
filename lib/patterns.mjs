// The pattern catalogue: parses the blocks in references/block-format.md from three layers
// (package patterns/, ~/.config/burnish/patterns/, a repo's .burnish/patterns.md), later layers
// overriding earlier ones by id, and answers lookup, brief and expression questions.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";
import { fileURLToPath } from "node:url";

export const ROOT = fileURLToPath(new URL("..", import.meta.url));
export const FACTS = JSON.parse(readFileSync(join(ROOT, "rules", "facts.json"), "utf8"));
// Named laws (rules/laws.json): what each says, where it stops, and the blocks that apply it. A law is
// never evidence for a proposal; its limit is printed wherever a block or a reason leans on it.
export const LAWS = JSON.parse(readFileSync(join(ROOT, "rules", "laws.json"), "utf8")).laws;
export const lawsOf = (id) => LAWS.filter((l) => l.blocks.includes(id));
export const lawsNamed = (text = "") => LAWS.filter((l) => new RegExp(l.match, "i").test(String(text)));
export const lawText = (l) => `${l.name} (${l.origin})\n  Says: ${l.says}\n  Limit: ${l.limit}\n  Source: ${l.url}\n  Applied by: ${l.blocks.join(", ") || "no block; it limits reasoning only"}`;
export const TIERS = ["foundation", "feel", "flow", "signature"];
export const GRADES = ["R", "V", "C", "S", "T", "LAW", "J"];
export const MOTIONS = ["none", "micro", "large"];
export const PLATFORMS = ["web", "ios", "android", "desktop"];
const REQUIRED = ["Tier", "Surfaces", "Platforms", "Is", "Fit", "Avoid", "Fit-facts", "Forms", "Costs", "Build", "Verify", "Sources", "Verified"];
const KNOWN = new Set([...REQUIRED, "Requires", "Conflicts", "Present-when", "Absent-when", "Support", "Unverified"]);
const ID = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/;
const list = (s = "") => s.split(",").map((x) => x.trim()).filter(Boolean);

// One file's text to { blocks, errors }. Each block keeps its file and line for messages.
export function parseBlocks(text, file = "") {
  const blocks = [], errors = [];
  const lines = text.split("\n");
  let cur = null, inForms = false;
  const close = () => { if (cur) { finish(cur, errors); blocks.push(cur); } cur = null; };
  lines.forEach((raw, i) => {
    const line = raw.trimEnd();
    const h = /^### (\S+) · (.+)$/.exec(line);
    if (h) { close(); cur = { id: h[1], name: h[2].trim(), fields: {}, forms: [], file, line: i + 1 }; inForms = false; return; }
    if (/^### [\w-]+\.[\w.-]+(\s|$)/.test(line)) errors.push(`${file}:${i + 1}: a block heading is "### id · Name" (a middle dot); this block is not read`);
    if (/^#{1,3} /.test(line)) { close(); return; }
    if (!cur) return;
    if (inForms && /^- /.test(line)) {
      const f = /^- ([a-z0-9-]+) \[(\w+)\]: (.+)$/.exec(line);
      if (!f) errors.push(`${file}:${i + 1}: ${cur.id}: form line is "- name [none|micro|large]: text"`);
      else cur.forms.push({ name: f[1], motion: f[2], text: f[3] });
      return;
    }
    const m = /^([A-Z][A-Za-z-]*): ?(.*)$/.exec(line);
    if (m) {
      inForms = m[1] === "Forms";
      if (cur.fields[m[1]] !== undefined) errors.push(`${file}:${i + 1}: ${cur.id}: ${m[1]} given twice`);
      cur.fields[m[1]] = m[2].trim();
      return;
    }
    if (line.trim() && !inForms) errors.push(`${file}:${i + 1}: ${cur.id}: stray line (fields are "Name: value")`);
  });
  close();
  return { blocks, errors };
}

function finish(b, errors) {
  const at = `${b.file}:${b.line}: ${b.id}`;
  const err = (m) => errors.push(`${at}: ${m}`);
  if (!ID.test(b.id)) err("id must be lowercase family.slug");
  const f = b.fields;
  for (const k of Object.keys(f)) if (!KNOWN.has(k)) err(`unknown field ${k}`);
  const tierLine = f.Tier || "";
  const parts = tierLine.split("·").map((s) => s.trim());
  b.tier = parts[0];
  const g = parts.find((p) => p.startsWith("Grade:"));
  b.grade = g ? g.slice(6).trim() : undefined;
  b.p1 = parts.includes("P1");
  if (!parts.includes("P1") && !parts.includes("P2")) err("Tier line needs P1 or P2");
  for (const k of REQUIRED) if (k !== "Forms" && !f[k]) err(`missing ${k}`);
  if (!TIERS.includes(b.tier)) err(`Tier "${b.tier}" is not one of ${TIERS.join(", ")}`);
  if (!GRADES.includes(b.grade)) err(`Grade "${b.grade}" is not one of ${GRADES.join(", ")}`);
  b.surfaces = list(f.Surfaces);
  for (const s of b.surfaces) if (!FACTS.bases.includes(s.split(".")[0])) err(`surface "${s}" has no base kind in rules/facts.json`);
  b.platforms = list(f.Platforms);
  for (const p of b.platforms) if (!PLATFORMS.includes(p)) err(`platform "${p}"`);
  b.requires = list(f.Requires);
  for (const r of b.requires) if (!parseRequire(r)) err(`Requires term "${r}"`);
  b.fitFacts = list(f["Fit-facts"]);
  const keys = new Set(FACTS.facts.map((x) => x.key));
  for (const k of b.fitFacts) {
    if (k.startsWith("p.")) { if (!FACTS.profile.includes(k.slice(2))) err(`Fit-facts "${k}" is not a profile field`); }
    else if (!keys.has(k)) err(`Fit-facts "${k}" is not a key in rules/facts.json`);
  }
  b.conflicts = list(f.Conflicts);
  if (!b.forms.length) err("needs at least one form under Forms:");
  for (const fm of b.forms) if (!MOTIONS.includes(fm.motion)) err(`form ${fm.name}: motion tag [${fm.motion}]`);
  if (b.forms.some((x) => x.motion !== "none") && !b.forms.some((x) => x.motion === "none")) err("a block with a moving form needs a [none] form");
  if (b.forms.some((x) => x.motion !== "none") && !/\b\d\.\d+\.\d+\b/.test(f.Costs || "")) err("Costs must name a WCAG criterion (such as 2.3.3) when a form moves");
  if (!/effort [SML]\b/.test(f.Costs || "")) err("Costs must give effort S, M or L");
  if (f.Avoid !== undefined && f.Avoid.length < 8) err("Avoid is empty or too short");
  for (const k of ["Present-when", "Absent-when"]) if (f[k]) {
    const e = parseExpr(f[k]);
    if (!e) err(`${k} is not "key=value [and|or ...]"`);
    else for (const t of e.flat()) if (!keys.has(t.key)) err(`${k} uses unknown fact "${t.key}"`);
  }
  if (b.p1 && (!f["Present-when"] || !f["Absent-when"])) err("P1 needs Present-when and Absent-when");
  b.sources = (f.Sources || "").split("·").map((s) => s.trim()).filter(Boolean);
  b.urls = b.sources.filter((s) => /^https?:\/\//.test(s));
  const owner = b.sources.some((s) => /^(research\/01|owner)/.test(s));
  if (!b.urls.length && !owner && !f.Unverified) err("Sources needs an https URL, an owner source, or an Unverified: field");
  if (f.Verified && !/^\d{4}-\d{2}-\d{2}$/.test(f.Verified)) err("Verified is YYYY-MM-DD");
  b.unverified = Boolean(f.Unverified);
  b.motion = b.forms.some((x) => x.motion === "large") ? "large" : b.forms.some((x) => x.motion === "micro") ? "micro" : "none";
}

// "a=b and c!=d or e=f" -> [[{key,op,value},...], ...] (or of ands). null when malformed.
export function parseExpr(s) {
  const groups = s.split(/\s+or\s+/).map((g) => g.split(/\s+and\s+/).map((t) => {
    const m = /^([a-z_]+)(!=|=)(\S+)$/.exec(t.trim());
    return m && { key: m[1], op: m[2], value: m[3] };
  }));
  return groups.every((g) => g.every(Boolean)) ? groups : null;
}
// true, false, or null when a fact the expression needs is unknown.
export function evalExpr(expr, facts) {
  const groups = typeof expr === "string" ? parseExpr(expr) : expr;
  let unknown = false;
  for (const g of groups) {
    let ok = true;
    for (const t of g) {
      const v = facts[t.key];
      if (v === undefined || v === null || v === "unknown") { unknown = true; ok = false; break; }
      if ((String(v) === t.value) !== (t.op === "=")) { ok = false; break; }
    }
    if (ok) return true;
  }
  return unknown ? null : false;
}

const FREQ = ["once", "monthly", "weekly", "daily", "all-day"];
export function parseRequire(r) {
  let m;
  if ((m = /^(trait|input|platform):([a-z-]+)$/.exec(r))) return { kind: m[1], value: m[2] };
  if ((m = /^frequency>=([a-z-]+)$/.exec(r)) && FREQ.includes(m[1])) return { kind: "frequency", value: m[1] };
  if ((m = /^register(!=|=)(utilitarian|balanced|expressive)$/.exec(r))) return { kind: "register", op: m[1], value: m[2] };
  return null;
}
// The first failed term, or null when the profile meets every requirement.
export function failedRequire(block, profile) {
  for (const r of block.requires) {
    const q = parseRequire(r);
    const has = (k) => (profile[k] || []).includes(q.value);
    const ok = q.kind === "trait" ? has("traits") : q.kind === "input" ? has("input") : q.kind === "platform" ? has("platforms")
      : q.kind === "frequency" ? FREQ.indexOf(profile.frequency || "weekly") >= FREQ.indexOf(q.value)
      : q.op === "=" ? profile.register === q.value : profile.register !== q.value;
    if (!ok) return r;
  }
  return null;
}

// Does a block's surface entry match an instance? "button" matches every button; "button.destructive"
// only instances with that qualifier. With loose, a qualifier no detector emits (not in facts.json
// "qualifiers") matches on the base kind and returns "unchecked": the model confirms it applies.
const DETECTED = new Set(FACTS.qualifiers || []);
export function matches(entry, inst, { loose = false } = {}) {
  const [base, q] = entry.split(".");
  if (base !== inst.kind) return false;
  if (!q || (inst.qualifiers || []).includes(q)) return true;
  return loose && !DETECTED.has(q) ? "unchecked" : false;
}

export function layerDirs(repo) {
  const dirs = [{ layer: "package", dir: join(ROOT, "patterns") }];
  const user = process.env.BURNISH_HOME || join(homedir(), ".config", "burnish");
  dirs.push({ layer: "user", dir: join(user, "patterns") });
  if (repo) dirs.push({ layer: "project", dir: join(repo, ".burnish") });
  return dirs;
}

// Every block of every layer, keyed by id. A later layer overrides an earlier one.
export function loadCatalogue({ repo, dirs = layerDirs(repo) } = {}) {
  const byId = new Map(), errors = [];
  for (const { layer, dir } of dirs) {
    if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir).filter((x) => x.endsWith(".md")).sort()) {
      const { blocks, errors: e } = parseBlocks(readFileSync(join(dir, f), "utf8"), layer === "package" ? `patterns/${f}` : join(dir, f));
      errors.push(...e);
      const seen = new Set();
      for (const b of blocks) {
        if (seen.has(b.id)) errors.push(`${b.file}:${b.line}: duplicate id ${b.id}`);
        seen.add(b.id);
        b.layer = layer;
        if (layer === "package" && byId.has(b.id)) errors.push(`${b.file}:${b.line}: duplicate id ${b.id}`);
        byId.set(b.id, b);
      }
    }
  }
  return { byId, errors };
}

export function blockText(b) {
  const f = b.fields;
  const order = ["Tier", "Surfaces", "Platforms", "Requires", "Is", "Fit", "Avoid", "Fit-facts"];
  const rest = ["Costs", "Conflicts", "Present-when", "Absent-when", "Support", "Build", "Verify", "Sources", "Verified", "Unverified"];
  const out = [`### ${b.id} · ${b.name}`];
  for (const k of order) if (f[k]) out.push(`${k}: ${f[k]}`);
  out.push("Forms:", ...b.forms.map((x) => `- ${x.name} [${x.motion}]: ${x.text}`));
  for (const k of rest) if (f[k]) out.push(`${k}: ${f[k]}`);
  return out.join("\n");
}

export function lookup(query, opts = {}) {
  const { byId } = loadCatalogue(opts);
  if (byId.has(query)) return [byId.get(query)];
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const score = (b) => words.filter((w) => `${b.id} ${b.name} ${b.fields.Is} ${b.fields.Surfaces}`.toLowerCase().includes(w)).length;
  return [...byId.values()].map((b) => [score(b), b]).filter(([s]) => s === words.length).map(([, b]) => b).slice(0, 12);
}

// Patterns worth weighing before building UI of the given surface kinds or words.
export function brief(query, opts = {}) {
  const { byId } = loadCatalogue(opts);
  const terms = query.toLowerCase().split(/[\s,]+/).filter(Boolean);
  const hit = (b) => terms.some((t) => b.surfaces.some((s) => s === t || s.startsWith(`${t}.`) || s.split(".")[0] === t) || b.id.includes(t) || b.name.toLowerCase().includes(t));
  return [...byId.values()].filter(hit).sort((a, b) => TIERS.indexOf(a.tier) - TIERS.indexOf(b.tier) || a.id.localeCompare(b.id));
}
