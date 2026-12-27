// The redteam step (RESEARCH.md §5.3, §4.6): the numbers and lists the model answers against, and the
// validation of its answers, order and house rules.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT, lawsOf, lawsNamed } from "./patterns.mjs";
import { BUDGET, outcomeClaim } from "./proposals.mjs";

export const TRENDS = JSON.parse(readFileSync(join(ROOT, "rules", "trends.json"), "utf8")).trends;
export const TOPICS = ["motion", "feedback and messages", "forms", "lists and data", "navigation and state", "loading", "keyboard", "emphasis"];
const FIELDS = ["any_product", "subtraction", "cost", "conflict", "native", "kit_trend"];

// Live proposals whose block can produce a look on the trend list: [{trend, proposals: [ids]}].
export function trendHits(ledger) {
  const live = ledger.proposals.filter((p) => !p.withdrawn);
  return TRENDS.map((t) => ({ trend: t, proposals: live.filter((p) => (t.blocks || []).includes(p.pattern)).map((p) => p.id) })).filter((x) => x.proposals.length);
}
// Looks the scan read on the product itself (scripts/inventory.js), one line each. The path, the selector
// and the note all come from the page, so all three sit inside the fence, with its marks and backticks replaced.
export const tellLines = (ev) => (ev.tells || []).map((t) => `- ${TRENDS.find((x) => x.id === t.id)?.look || t.id} · ${t.screen} · <page-data>${`${t.path} ${t.sel}${t.note ? ` · ${t.note}` : ""}`.replace(/</g, "‹").replace(/>/g, "›").replace(/`/g, "'").replace(/\s+/g, " ")}</page-data>`);
// The laws a proposal leans on: those its block applies and those its reasoning names.
export const lawsIn = (p) => [...new Set([...lawsOf(p.pattern), ...lawsNamed(`${p.because || ""} ${p.adapted || ""}`)])];

export function kitCounts(ledger, ev, profile) {
  const surf = (id) => (id === "s0" ? ev.s0 : ev.instances.find((i) => i.id === id)) || {};
  const live = ledger.proposals.filter((p) => !p.withdrawn);
  return {
    motion_on_frequent: live.filter((p) => p.motion !== "none" && ["frequent", "constant"].includes(surf(p.surface).frequency)).length,
    signature: live.filter((p) => p.tier === "signature").length,
    budget: BUDGET[profile.register] ?? 1,
    distinct_motion_patterns: new Set(live.filter((p) => p.motion !== "none").map((p) => p.pattern)).size,
  };
}

// Pairs of live proposals on the same surface whose blocks list each other in Conflicts.
export function conflicts(ledger, byId) {
  const live = ledger.proposals.filter((p) => !p.withdrawn);
  const out = [];
  for (let i = 0; i < live.length; i++) for (let j = i + 1; j < live.length; j++) {
    const a = live[i], b = live[j];
    if (a.surface !== b.surface) continue;
    const ca = byId.get(a.pattern)?.conflicts || [], cb = byId.get(b.pattern)?.conflicts || [];
    if (ca.includes(b.pattern) || cb.includes(a.pattern)) out.push([a.id, b.id, a.pattern, b.pattern]);
  }
  return out;
}

export function validateRedteam(sub, ledger) {
  const errors = [];
  const live = ledger.proposals.filter((p) => !p.withdrawn);
  const ids = new Set(live.map((p) => p.id));
  const known = new Set([...ledger.proposals.map((p) => p.id), ...ledger.rejects.map((r) => r.id), ...ledger.presents.map((p) => p.id), ...ledger.defers.map((d) => d.id)]);
  if (!Array.isArray(sub.answers)) errors.push('"answers": one per proposal');
  const got = new Set();
  for (const a of sub.answers || []) {
    if (!a || typeof a !== "object") { errors.push("answers: each answer is an object"); continue; }
    if (!ids.has(a.proposal)) { errors.push(`answers: ${a.proposal} is not a live proposal`); continue; }
    got.add(a.proposal);
    const miss = FIELDS.filter((f) => typeof a[f] !== "string" || a[f].trim().length < 2);
    if (miss.length) errors.push(`answers ${a.proposal}: answer ${miss.join(", ")}`);
    if (!["keep", "narrow", "withdraw"].includes(a.outcome)) errors.push(`answers ${a.proposal}: outcome is keep, narrow (with "surface": [ids]) or withdraw`);
    if (a.outcome === "narrow" && (!Array.isArray(a.surface) || !a.surface.length)) errors.push(`answers ${a.proposal}: narrow needs "surface": the ids it keeps`);
    // A withdraw rests on one of the six questions; "acceptable as it is" is the refuter's call, not the author's.
    if (a.outcome === "withdraw" && !FIELDS.includes(a.fails)) errors.push(`answers ${a.proposal}: withdraw needs "fails": the question it failed, one of ${FIELDS.join(", ")}; if it failed none, keep it and let the refute pass judge it`);
  }
  const missing = [...ids].filter((id) => !got.has(id));
  if (missing.length) errors.push(`answers missing for ${missing.join(", ")}`);
  const kept = new Set((sub.answers || []).filter((a) => a && a.outcome !== "withdraw").map((a) => a.proposal));
  if (!Array.isArray(sub.order)) errors.push('"order": the kept proposal ids, most worth building first');
  else {
    const extra = sub.order.filter((id) => !kept.has(id));
    const left = [...kept].filter((id) => !sub.order.includes(id));
    if (extra.length) errors.push(`order holds ids that are not kept proposals: ${extra.join(", ")}`);
    if (left.length) errors.push(`order leaves out kept proposals: ${left.join(", ")}`);
  }
  if (!Array.isArray(sub.house_rules) || !sub.house_rules.length) errors.push('"house_rules": rules for this product, each {topic, rule, from: [ids]}');
  for (const [n, r] of (sub.house_rules || []).entries()) {
    if (!TOPICS.includes(r.topic)) errors.push(`house_rules[${n}]: topic is one of ${TOPICS.join(", ")}`);
    if (typeof r.rule !== "string" || r.rule.length < 15) errors.push(`house_rules[${n}]: rule is a sentence`);
    if (!Array.isArray(r.from) || !r.from.length || r.from.some((id) => !known.has(id))) errors.push(`house_rules[${n}]: from cites the proposal, rejection, defer or present ids it generalises (p3, r7, a2, d1)`);
    const hit = outcomeClaim(r.rule); if (hit) errors.push(`house_rules[${n}] promises an outcome ("${hit}")`);
  }
  if (typeof sub.summary !== "string" || sub.summary.length < 40) errors.push('"summary": three or four sentences for "Where it stands"');
  else { const hit = outcomeClaim(sub.summary); if (hit) errors.push(`summary promises an outcome ("${hit}")`); }
  return errors;
}

export function examples(n = 2) {
  const text = readFileSync(join(ROOT, "references", "examples.md"), "utf8");
  return text.split(/\n(?=## )/).filter((s) => s.startsWith("## ")).slice(0, n).join("\n\n");
}
