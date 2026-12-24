// The profile (RESEARCH.md §5.8): drafted from code and pages, confirmed by the model in the profile
// step, offered as .burnish.md after the report. Reads .loupe.md for the fields the two share.
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

export const FIELDS = {
  frequency: ["once", "monthly", "weekly", "daily", "all-day"],
  register: ["utilitarian", "balanced", "expressive"],
  platforms: ["web", "ios", "android", "desktop"],
  input: ["pointer", "touch", "keyboard"],
  traits: ["mutations", "multi-user", "long-content", "sign-up", "subscription", "multi-locale", "ai", "pwa", "records", "setup"],
};
const SHARED_WITH_LOUPE = ["purpose", "audience", "register", "platforms"];

// "key: value" lines; lists comma-separated; declined as "- id: reason (YYYY-MM-DD)" lines under "declined:".
export function readProfileFile(path) {
  if (!existsSync(path)) return null;
  const out = {}; let inDeclined = false;
  for (const raw of readFileSync(path, "utf8").split("\n")) {
    const line = raw.replace(/^\s*[-*]\s+(?=\w+:)/, "").trimEnd();
    const d = /^\s*-\s+([a-z0-9.-]+):\s*(.*?)(?:\s+\((\d{4}-\d{2}-\d{2})\))?$/.exec(raw);
    if (inDeclined && d) { out.declined.push({ id: d[1], reason: d[2], date: d[3] || null }); continue; }
    const m = /^(?:\*\*)?([a-z_]+)(?:\*\*)?:\s*(.*)$/.exec(line);
    if (!m) continue;
    inDeclined = m[1] === "declined";
    if (inDeclined) { out.declined = []; continue; }
    const v = m[2].trim();
    out[m[1]] = ["platforms", "input", "traits"].includes(m[1]) ? v.split(/[,\s]+/).filter(Boolean) : v;
  }
  return out;
}

export function draftProfile(ev, repo) {
  const evidence = [];
  const readme = repo && ["README.md", "readme.md", "README"].map((f) => join(repo, f)).find(existsSync);
  const para = readme ? readFileSync(readme, "utf8").split(/\n\s*\n/).map((p) => p.trim()).find((p) => p && !p.startsWith("#") && !p.startsWith("![") && !p.startsWith("[!") && p.length > 30) : null;
  const words = `${para || ""} ${ev.screens.map((s) => s.title).join(" ")}`;
  const traits = new Set(Object.keys(ev.traits || {}));
  if (ev.instances.some((i) => i.kind === "async" && i.qualifiers.includes("mutation"))) traits.add("mutations");
  if (ev.instances.some((i) => i.kind === "ai")) traits.add("ai");
  if (ev.instances.some((i) => i.kind === "table")) traits.add("records");
  const dense = ev.instances.filter((i) => ["table", "input", "number"].includes(i.kind)).length;
  let register = "balanced";
  if (/\b(admin|dashboard|internal|dev ?tool|trading|terminal|finance|ops|monitor|console|analytics)\b/i.test(words) || dense >= 25) register = "utilitarian";
  else if (/\b(game|portfolio|booking|travel|holiday|shop|store|recipe|music|fun|kids|consumer)\b/i.test(words)) register = "expressive";
  evidence.push(`register ${register}: README or titles say "${(words.match(/\b(admin|dashboard|internal|dev ?tool|trading|terminal|finance|ops|monitor|console|analytics|game|portfolio|booking|travel|holiday|shop|store|recipe|music|fun|kids|consumer)\b/i) || ["nothing decisive"])[0]}"; ${dense} dense surfaces (tables, inputs, numbers)`);
  const keyboard = (ev.s0.facts.shortcuts || 0) > 0;
  const profile = {
    purpose: para ? para.replace(/\s+/g, " ").slice(0, 240) : null,
    audience: null,
    frequency: traits.has("mutations") ? "daily" : "weekly",
    register,
    platforms: ev.stack?.native ? [ev.stack.frameworks.includes("SwiftUI") ? "ios" : "android"] : ["web"],
    input: ["pointer", "touch", ...(keyboard ? ["keyboard"] : [])],
    traits: [...traits],
    core_verbs: [],
    motion_character: null,
    declined: [],
  };
  evidence.push(`traits: ${Object.entries(ev.traits || {}).map(([t, at]) => `${t} (${at})`).join(", ") || "none from code"}`);
  if (keyboard) evidence.push(`input keyboard: ${ev.s0.facts.shortcuts} shortcut(s) registered`);
  for (const [name, file] of [["loupe", ".loupe.md"], ["burnish", ".burnish.md"]]) {
    const f = repo && readProfileFile(join(repo, file));
    if (!f) continue;
    for (const [k, v] of Object.entries(f)) if (name === "burnish" || SHARED_WITH_LOUPE.includes(k)) { profile[k] = v; evidence.push(`${k} from ${file}`); }
  }
  return { profile, evidence, purposeFrom: readme ? readme.split("/").pop() : null };
}

// The profile step's submission. Returns { errors, profile, changed, added, assumptions }.
export function validateProfile(sub, ev) {
  const errors = [];
  const p = sub.profile;
  if (!p || typeof p !== "object") return { errors: ['"profile" is an object with purpose, audience, frequency, register, platforms, input, traits, core_verbs'] };
  if (typeof p.purpose !== "string" || p.purpose.length < 10) errors.push("profile.purpose: one sentence on what the product is for");
  if (typeof p.audience !== "string" || p.audience.length < 5) errors.push("profile.audience: one sentence on who uses it (state it as an assumption if nobody answered)");
  if (!FIELDS.frequency.includes(p.frequency)) errors.push(`profile.frequency is one of ${FIELDS.frequency.join(", ")}`);
  if (!FIELDS.register.includes(p.register)) errors.push(`profile.register is one of ${FIELDS.register.join(", ")}`);
  for (const k of ["platforms", "input", "traits"]) {
    if (!Array.isArray(p[k])) { errors.push(`profile.${k} is a list`); continue; }
    const bad = p[k].filter((x) => !FIELDS[k].includes(x));
    if (bad.length) errors.push(`profile.${k}: ${bad.join(", ")} not in ${FIELDS[k].join(", ")}`);
  }
  if (!Array.isArray(p.core_verbs) || p.core_verbs.length > 2) errors.push("profile.core_verbs: a list of at most 2 {verb, surface}");
  const ids = new Set(["s0", ...ev.instances.map((i) => i.id)]);
  const addedCount = Array.isArray(sub.added) ? sub.added.length : 0;
  for (const c of p.core_verbs || []) if (!c || typeof c.verb !== "string" || !(ids.has(c.surface) || /^a\d+$/.test(c.surface || ""))) errors.push(`core_verbs entry ${JSON.stringify(c)}: needs verb and a surface id (s<n>, or a<n> for the n-th added surface)`);
  const changed = [];
  for (const c of sub.changed || []) {
    if (!c || !ids.has(c.id) || !["frequency", "trigger"].includes(c.field) || typeof c.because !== "string") { errors.push(`changed ${JSON.stringify(c)}: {id, field: frequency|trigger, to, because}`); continue; }
    if (c.field === "frequency" && !["rare", "occasional", "frequent", "constant"].includes(c.to)) errors.push(`changed ${c.id}: frequency is rare, occasional, frequent or constant`);
    if (c.field === "trigger" && !["pointer", "keyboard", "both"].includes(c.to)) errors.push(`changed ${c.id}: trigger is pointer, keyboard or both`);
    changed.push(c);
  }
  const added = [];
  for (const a of sub.added || []) {
    if (!a || typeof a.kind !== "string" || typeof a.where !== "string") { errors.push(`added ${JSON.stringify(a).slice(0, 80)}: {kind, qualifiers, where, facts}`); continue; }
    added.push(a);
  }
  if (addedCount > 40) errors.push("added: at most 40 surfaces");
  if (sub.assumptions !== undefined && !Array.isArray(sub.assumptions)) errors.push("assumptions is a list of sentences");
  return { errors, profile: p, changed, added, assumptions: sub.assumptions || [] };
}
