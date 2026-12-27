// Candidate retrieval (RESEARCH.md §5.2). Deterministic: the same evidence and profile give the same
// packets. A packet holds at most CAP candidates; a step with more is split by catalogue file, small
// files packed together.
import { loadCatalogue, layerDirs, matches, failedRequire, FACTS, lawsOf } from "./patterns.mjs";

export const CAP = 25;
export const STEP_TIER = { foundation: "foundation", feel: "feel", flow: "flow", signature: "signature" };
const MAX_INSTANCES = 6;

const platformOf = (ev) => (ev.stack?.native ? (ev.stack.frameworks.includes("SwiftUI") ? "ios" : "android") : "web");

// { candidates: [...], ruledOut: [{id, failed}], declined: [id] } for one tier step.
// named: blocks the reviewer's survey mapped a change to. They are candidates on any surface of their
// kind (strict or loose) whatever their Requires say, since the reviewer saw the case in the product.
export function retrieve(step, ev, profile, { byId, live = [], named = new Set() } = {}) {
  const tier = STEP_TIER[step];
  const all = [ev.s0, ...ev.instances];
  const platforms = profile.platforms?.length ? profile.platforms : [platformOf(ev)];
  const declined = new Set((profile.declined || []).map((d) => d.id || d));
  const out = { candidates: [], ruledOut: [], declined: [] };
  for (const b of [...byId.values(), ...live]) {
    if (b.tier !== tier) continue;
    let inst = all.filter((i) => b.surfaces.some((s) => matches(s, i) === true)), unchecked = null;
    if (!inst.length) {
      inst = all.filter((i) => b.surfaces.some((s) => matches(s, i, { loose: true })));
      unchecked = named.has(b.id) ? null : b.surfaces.filter((s) => all.some((i) => matches(s, i, { loose: true }) === "unchecked"));
    }
    if (!inst.length) continue;
    if (!b.platforms.some((p) => platforms.includes(p))) continue;
    const failed = !named.has(b.id) && failedRequire(b, profile);
    if (failed) { out.ruledOut.push({ id: b.id, name: b.name, failed }); continue; }
    if (declined.has(b.id)) { out.declined.push(b.id); continue; }
    const pres = b.p1 ? Object.fromEntries((ev.presence || []).filter((p) => p.pattern === b.id).map((p) => [p.instance, p.state])) : {};
    out.candidates.push({ block: b, instances: inst, presence: pres, ...(unchecked ? { unchecked } : {}), ...(named.has(b.id) ? { surveyed: true } : {}) });
  }
  return out;
}

// A P1 candidate measured present on every surface it was retrieved for needs no judgement: the
// engine records it and the packet lists it in one line the model may dispute.
export const measuredPresent = (c) => c.block.p1 && c.instances.length > 0 && c.instances.every((i) => c.presence[i.id] === "present");

// Split candidates into packets of at most CAP candidates and CHARS characters of candidate text,
// keeping each catalogue file together where it fits.
export const CHARS = 40000;
export function pack(candidates, cap = CAP, chars = CHARS) {
  const size = (c) => candidateText(c).length;
  const byFile = new Map();
  for (const c of candidates) { const f = c.block.file; if (!byFile.has(f)) byFile.set(f, []); byFile.get(f).push(c); }
  const groups = [];
  for (const g of byFile.values()) {
    let part = [], n = 0;
    for (const c of g) {
      if (part.length && (part.length >= cap || n + size(c) > chars)) { groups.push(part); part = []; n = 0; }
      part.push(c); n += size(c);
    }
    if (part.length) groups.push(part);
  }
  const total = (g) => g.reduce((n, c) => n + size(c), 0);
  groups.sort((a, b) => b.length - a.length);
  const packets = [];
  for (const g of groups) {
    const p = packets.find((x) => x.length + g.length <= cap && total(x) + total(g) <= chars);
    if (p) p.push(...g); else packets.push([...g]);
  }
  return packets;
}

// Only the facts the block's fit rests on, so instance lines stay short; a block with no
// Fit-facts shows them all.
const factLine = (i, keys) => Object.entries(i.facts || {}).filter(([k]) => k !== "trigger" && (!keys.length || keys.includes(k))).map(([k, v]) => `${k}=${typeof v === "string" ? v.slice(0, 40) : v}`).join(" ");
// What the model sees for one candidate. Nothing else from the catalogue enters context.
// A candidate retrieved on an unchecked qualifier (no detector reads it) is first screened in one
// line; only those the model says apply come back in full.
export function screenLine(c) {
  const b = c.block, is = b.fields.Is.length > 140 ? `${b.fields.Is.slice(0, 137)}…` : b.fields.Is;
  const on = c.instances.slice(0, 2).map((i) => i.id).join(", ");
  return `- ${b.id} · ${b.name} · needs ${c.unchecked.join(" or ")} · ${is} (e.g. ${on}${c.instances.length > 2 ? `, +${c.instances.length - 2}` : ""})`;
}
export function candidateText(c) {
  const b = c.block, f = b.fields;
  const shown = c.instances.slice(0, MAX_INSTANCES);
  const lines = [
    `### ${b.id} · ${b.name}  [${b.tier} · grade ${b.grade}${b.unverified ? " · UNVERIFIED: cannot be adopted" : ""}${b.layer && b.layer !== "package" ? ` · ${b.layer} layer` : ""}${c.unchecked ? ` · ${c.unchecked.join(", ")} unchecked: you said it applies` : ""}]`,
    `Is: ${f.Is}`,
    `Fit: ${f.Fit}`,
    `Avoid: ${f.Avoid}`,
    ...lawsOf(b.id).map((l) => `Law: ${l.name}. Limit: ${l.limit}`),
    `Fit-facts: ${b.fitFacts.join(", ") || "(none)"}`,
    "Forms:", ...b.forms.map((x) => `- ${x.name} [${x.motion}]: ${x.text}`),
    `Costs: ${f.Costs}`,
  ];
  if (b.conflicts.length) lines.push(`Conflicts: ${b.conflicts.join(", ")}`);
  if (f.Support) lines.push(`Support: ${f.Support}`);
  lines.push("On:");
  const keys = b.fitFacts.filter((k) => !k.startsWith("p."));
  for (const i of shown) {
    const pres = c.presence[i.id] ? ` · presence ${c.presence[i.id]}` : "";
    const facts = factLine(i, keys);
    lines.push(`- ${i.id} ${[i.kind, ...(i.qualifiers || [])].join(".")} @ ${i.where || "?"} · ${i.frequency}/${i.trigger}${i.asserted ? " · asserted" : ""}${pres}${facts ? ` · ${facts}` : ""}`);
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
