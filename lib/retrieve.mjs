// Candidate retrieval (RESEARCH.md §5.2). Deterministic: the same evidence and profile give the same
// packets. A packet holds at most CAP candidates; a step with more is split by catalogue file, small
// files packed together.
import { loadCatalogue, layerDirs, matches, failedRequire, FACTS } from "./patterns.mjs";

export const CAP = 25;
export const STEP_TIER = { foundation: "foundation", feel: "feel", flow: "flow", signature: "signature" };
const MAX_INSTANCES = 6;

const platformOf = (ev) => (ev.stack?.native ? (ev.stack.frameworks.includes("SwiftUI") ? "ios" : "android") : "web");

// { candidates: [...], ruledOut: [{id, failed}], declined: [id] } for one tier step.
export function retrieve(step, ev, profile, { byId, live = [] } = {}) {
  const tier = STEP_TIER[step];
  const all = [ev.s0, ...ev.instances];
  const platforms = profile.platforms?.length ? profile.platforms : [platformOf(ev)];
  const declined = new Set((profile.declined || []).map((d) => d.id || d));
  const out = { candidates: [], ruledOut: [], declined: [] };
  for (const b of [...byId.values(), ...live]) {
    if (b.tier !== tier) continue;
    const inst = all.filter((i) => b.surfaces.some((s) => matches(s, i)));
    if (!inst.length) continue;
    if (!b.platforms.some((p) => platforms.includes(p))) continue;
    const failed = failedRequire(b, profile);
    if (failed) { out.ruledOut.push({ id: b.id, name: b.name, failed }); continue; }
    if (declined.has(b.id)) { out.declined.push(b.id); continue; }
    const pres = b.p1 ? Object.fromEntries((ev.presence || []).filter((p) => p.pattern === b.id).map((p) => [p.instance, p.state])) : {};
    out.candidates.push({ block: b, instances: inst, presence: pres });
  }
  return out;
}

// Split candidates into packets of at most CAP, keeping each catalogue file together where it fits.
export function pack(candidates, cap = CAP) {
  const byFile = new Map();
  for (const c of candidates) { const f = c.block.file; if (!byFile.has(f)) byFile.set(f, []); byFile.get(f).push(c); }
  const groups = [...byFile.values()].flatMap((g) => { const parts = []; for (let i = 0; i < g.length; i += cap) parts.push(g.slice(i, i + cap)); return parts; });
  groups.sort((a, b) => b.length - a.length);
  const packets = [];
  for (const g of groups) {
    const p = packets.find((x) => x.length + g.length <= cap);
    if (p) p.push(...g); else packets.push([...g]);
  }
  return packets;
}

const factLine = (i) => Object.entries(i.facts || {}).filter(([k]) => !["trigger"].includes(k)).map(([k, v]) => `${k}=${typeof v === "string" ? v.slice(0, 40) : v}`).join(" ");
// What the model sees for one candidate. Nothing else from the catalogue enters context.
export function candidateText(c) {
  const b = c.block, f = b.fields;
  const shown = c.instances.slice(0, MAX_INSTANCES);
  const lines = [
    `### ${b.id} · ${b.name}  [${b.tier} · grade ${b.grade}${b.unverified ? " · UNVERIFIED: cannot be adopted" : ""}${b.layer && b.layer !== "package" ? ` · ${b.layer} layer` : ""}]`,
    `Is: ${f.Is}`,
    `Fit: ${f.Fit}`,
    `Avoid: ${f.Avoid}`,
    `Fit-facts: ${b.fitFacts.join(", ") || "(none)"}`,
    "Forms:", ...b.forms.map((x) => `- ${x.name} [${x.motion}]: ${x.text}`),
    `Costs: ${f.Costs}`,
  ];
  if (b.conflicts.length) lines.push(`Conflicts: ${b.conflicts.join(", ")}`);
  if (f.Support) lines.push(`Support: ${f.Support}`);
  lines.push("On:");
  for (const i of shown) {
    const pres = c.presence[i.id] ? ` · presence ${c.presence[i.id]}` : "";
    lines.push(`- ${i.id} ${[i.kind, ...(i.qualifiers || [])].join(".")} @ ${i.where || "?"} · ${i.frequency}/${i.trigger}${i.asserted ? " · asserted" : ""}${pres}${factLine(i) ? ` · ${factLine(i)}` : ""}`);
  }
  if (c.instances.length > shown.length) lines.push(`- and ${c.instances.length - shown.length} more of the same kinds`);
  return lines.join("\n");
}

// For corpus check --max-packet: retrieval against the widest evidence the catalogue can match (one
// instance of every surface any block names, every trait, every input) must stay within the cap.
export async function packetSizes() {
  const { byId } = loadCatalogue({ dirs: layerDirs().slice(0, 1) });
  const surfaces = new Set([...byId.values()].flatMap((b) => b.surfaces));
  const instances = [...surfaces].filter((s) => !s.startsWith("product")).map((s, n) => ({ id: `s${n + 1}`, kind: s.split(".")[0], qualifiers: s.split(".").slice(1), facts: {}, where: "x", frequency: "occasional", trigger: "pointer" }));
  const s0 = { id: "s0", kind: "product", qualifiers: [...surfaces].filter((s) => s.startsWith("product.")).map((s) => s.split(".")[1]), facts: {} };
  const profile = { platforms: ["web", "ios", "android", "desktop"], input: ["pointer", "touch", "keyboard"], traits: ["mutations", "multi-user", "long-content", "sign-up", "subscription", "multi-locale", "ai", "pwa", "records", "setup"], frequency: "all-day", register: "expressive" };
  const ev = { s0, instances, presence: [], stack: { native: false } };
  const sizes = [];
  for (const step of Object.keys(STEP_TIER)) {
    const r = retrieve(step, ev, profile, { byId });
    pack(r.candidates).forEach((p, i) => sizes.push([`${step}#${i + 1}`, p.length]));
  }
  return sizes;
}

export const FACT_KEYS = new Set(FACTS.facts.map((f) => f.key));
