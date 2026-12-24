// Validation of one tier step's verdicts (RESEARCH.md §4, §5.4). Every refusal says what to change.
// The engine fills grade and tier from the block; the model never sets them.
import { matches } from "./patterns.mjs";
export const VERDICTS = ["adopt", "adapt", "present", "reject", "defer"];
export const REASONS = ["register", "frequency", "native-does-it", "no-surface", "cost-exceeds-gain", "conflict", "trend", "evidence-thin", "better-removed", "declined"];
export const BUDGET = { utilitarian: 0, balanced: 1, expressive: 2 };
export const MAX_OFF = 5;
const IMAGE_ONLY = new Set(["type.hierarchy-roles", "layout.optical-alignment", "surface.layered-shadows"]);

// The frequency gate (§4.4): which motion tags a surface accepts.
export function gateAllows(frequency, trigger, motion) {
  if (motion === "none") return true;
  if (trigger === "keyboard") return false;
  if (frequency === "constant") return false;
  if (frequency === "frequent") return motion === "micro";
  return true;
}

// §4.8: no promised outcomes. Backticked text is skipped; a quoted finding is allowed when the
// sentence names its source ("Baymard found ...", "per NN/g ...").
const OUTCOME = /\b(conversions?|convert|engagement|retention|revenue|sign-?ups?|churn|sales)\b/i;
export function outcomeClaim(text = "") {
  const plain = String(text).replace(/`[^`]*`/g, " ");
  for (const sentence of plain.split(/(?<=[.!?])\s+/)) {
    if (!OUTCOME.test(sentence)) continue;
    if (/\b(found|reports?|measured|according to|per|study|studies)\b/i.test(sentence) && /\b(Baymard|NN\/g|Nielsen|Google|Apple|Microsoft|et al\.?|CHI|UIST)\b/.test(sentence)) continue;
    return sentence.trim().slice(0, 160);
  }
  const words = plain.split(/\s+/);
  for (let i = 0; i < words.length; i++) if (/\d+(\.\d+)?%/.test(words[i]) && words.slice(Math.max(0, i - 5), i + 6).some((w) => OUTCOME.test(w))) return words.slice(Math.max(0, i - 5), i + 6).join(" ");
  return null;
}

// Resolves one why_here id. Returns { ok, key, asserted } or { ok: false, why }.
export function resolveFact(id, { ev, profile, landscape = [] }) {
  if (typeof id !== "string") return { ok: false, why: "ids are strings" };
  let m;
  if ((m = /^p\.([a-z_]+)$/.exec(id))) {
    const v = profile[m[1]];
    return v === undefined || v === null || (Array.isArray(v) && !v.length) ? { ok: false, why: `profile field ${m[1]} is not set` } : { ok: true, key: id };
  }
  if ((m = /^l(\d+)$/.exec(id))) return landscape.some((l) => l.id === id) ? { ok: true, key: id } : { ok: false, why: `no landscape row ${id}` };
  if ((m = /^(s\d+)\.([a-z_]+)$/.exec(id))) {
    const inst = m[1] === "s0" ? ev.s0 : ev.instances.find((i) => i.id === m[1]);
    if (!inst) return { ok: false, why: `no surface ${m[1]}` };
    if (!(m[2] in (inst.facts || {})) && !(m[1] !== "s0" && m[2] in (ev.s0.facts || {}))) return { ok: false, why: `${m[1]} has no fact ${m[2]} (its facts: ${Object.keys(inst.facts || {}).join(", ") || "none"})` };
    return { ok: true, key: m[2], asserted: Boolean(inst.asserted || inst.assertedFacts?.includes(m[2])) };
  }
  return { ok: false, why: `"${id}" is not p.<field>, s<n>.<fact> or l<n>` };
}

const str = (x, n = 12) => typeof x === "string" && x.trim().length >= n;

// Validates the verdicts of one packet. ctx: { step, ev, profile, byId, candidates (ids), ledger,
// tokens (census names), landscape }. Returns { errors, accepted: [normalised verdicts] }.
export function validateVerdicts(sub, ctx) {
  const errors = [], accepted = [];
  const err = (i, m) => errors.push(`verdicts[${i}] (${sub.verdicts?.[i]?.pattern ?? "?"}): ${m}`);
  if (!Array.isArray(sub.verdicts)) return { errors: ['"verdicts" must be an array, one entry or more per candidate'], accepted };
  const answered = new Set();
  const offSoFar = ctx.ledger.proposals.filter((p) => p.pattern === "off-catalogue").length;
  let off = 0, sig = 0;
  const sigSoFar = ctx.ledger.proposals.filter((p) => p.tier === "signature").length;
  const budget = BUDGET[ctx.profile.register] ?? 1;
  const coreSurfaces = new Set((ctx.profile.core_verbs || []).map((c) => c.surface));
  sub.verdicts.forEach((v, i) => {
    if (!v || typeof v !== "object") return err(i, "each verdict is an object");
    const offCat = v.pattern === "off-catalogue";
    const b = offCat ? null : ctx.byId.get(v.pattern);
    if (!offCat && !ctx.candidates.includes(v.pattern)) return err(i, `not a candidate in this packet (candidates: ${ctx.candidates.join(", ")})`);
    if (!VERDICTS.includes(v.verdict)) return err(i, `verdict is one of ${VERDICTS.join(", ")}`);
    if (offCat && !["adopt", "adapt"].includes(v.verdict)) return err(i, "an off-catalogue entry is a proposal: adopt or adapt");
    if (v.depends_on !== undefined && (!Array.isArray(v.depends_on) || v.depends_on.some((d) => typeof d !== "string"))) return err(i, '"depends_on" is an array of pattern ids or named preconditions');
    answered.add(v.pattern);
    const n = { ...v };
    if (v.verdict === "present") {
      if (!Array.isArray(v.evidence) || !v.evidence.length) return err(i, '"present" needs "evidence": fact ids (s12.tabular, p.<field>)');
      const res = v.evidence.map((id) => resolveFact(id, ctx));
      if (!res.some((r) => r.ok)) return err(i, `"present" evidence needs a fact id that resolves: ${res[0].why}`);
      // A reading the engine took as absent is not overturned by saying "present": it takes a reason.
      const named = new Set([v.surface, ...v.evidence.map((id) => String(id).split(".")[0])]);
      const absent = (ctx.ev.presence || []).filter((p) => p.pattern === v.pattern && p.state === "absent" && named.has(p.instance));
      if (absent.length && !str(v.because, 20)) return err(i, `measured absent on ${absent.map((p) => p.instance).join(", ")} (${Object.entries(absent[0].facts).map(([k, x]) => `${k}=${x}`).join(", ")}). Adopt or reject it, or add "because": why the reading is wrong`);
      if (absent.length) n.against_measured = absent.map((p) => p.instance);
      return accepted.push(n);
    }
    if (v.verdict === "reject") {
      if (!REASONS.includes(v.reason)) return err(i, `reject needs "reason", one of ${REASONS.join(", ")}`);
      if (!str(v.because)) return err(i, 'reject needs "because": one sentence on why it does not belong here');
      // Each reason names a rule the engine holds; a reason used outside its rule hides a judgement.
      if (v.reason === "register" && b && b.tier !== "signature") return err(i, `"register" sets only the signature budget, and ${v.pattern} is a ${b.tier} block. If it does not fit, give the reason that does (cost-exceeds-gain, no-surface, conflict, ...)`);
      const on = v.surface && ctx.ev.instances.find((x) => x.id === v.surface);
      const passes = on && b?.forms.filter((f) => f.motion !== "none" && gateAllows(on.frequency, on.trigger, f.motion)).map((f) => f.name);
      if (v.reason === "frequency" && passes?.length) return err(i, `"frequency" is the frequency gate, and ${v.surface} (${on.frequency}/${on.trigger}) allows the moving form(s) ${passes.join(", ")}. Consider one, or give the reason that holds`);
      return accepted.push(n);
    }
    if (v.verdict === "defer") {
      if (!Array.isArray(v.depends_on) || !v.depends_on.length) return err(i, 'defer needs "depends_on": a pattern id or a named precondition');
      if (!str(v.because)) return err(i, 'defer needs "because"');
      return accepted.push(n);
    }
    // adopt, adapt
    const surface = v.surface === "s0" ? ctx.ev.s0 : ctx.ev.instances.find((x) => x.id === v.surface);
    if (!surface) return err(i, `"surface" must be a surface id from the packet (got ${JSON.stringify(v.surface)})`);
    if (b && !b.surfaces.some((s) => matches(s, surface, { loose: true }))) return err(i, `${v.surface} is a ${surface.kind}; this pattern applies to ${b.surfaces.join(", ")}`);
    // A product-wide row still has to say where the work starts, or the roadmap reads "product".
    if (v.surface === "s0" && !/^\S+:\d+$/.test(v.at || "")) return err(i, '"at": a product-wide proposal names the file:line where the change goes first, e.g. "public/settings.html:20"');
    if (b?.unverified) return err(i, "this block is unverified and cannot be adopted; list it under Worth checking by rejecting with evidence-thin");
    const form = b ? b.forms.find((f) => f.name === v.form) : { name: v.form, motion: ["none", "micro", "large"].includes(v.motion) ? v.motion : null };
    if (!form || (offCat && !form.motion)) return err(i, b ? `"form" is one of ${b.forms.map((f) => f.name).join(", ")}` : 'an off-catalogue proposal names its "form" and its "motion": none, micro or large');
    if (v.verdict === "adapt" && !str(v.adapted)) return err(i, 'adapt needs "adapted": what changed from the block\'s form and why this system needs the change');
    if (offCat && (!str(v.is) || !str(v.avoid, 8))) return err(i, 'an off-catalogue proposal needs "is" (one sentence defining it) and "avoid" (when it would be wrong)');
    if (!str(v.because, 30)) return err(i, '"because" is the fit reasoning: at least a sentence that names this product');
    if (!Array.isArray(v.why_here) || !v.why_here.length) return err(i, '"why_here" needs at least one fact id');
    const res = v.why_here.map((id) => [id, resolveFact(id, ctx)]);
    const bad = res.find(([, r]) => !r.ok);
    if (bad) return err(i, `why_here ${bad[0]}: ${bad[1].why}`);
    if (b && b.fitFacts.length && !res.some(([, r]) => b.fitFacts.includes(r.key.startsWith("p.") ? r.key : r.key))) return err(i, `why_here must include a fact of a kind this pattern's fit rests on: ${b.fitFacts.join(", ")} (as p.<field> or <surface>.<fact>)`);
    if (b?.grade === "T" && !v.why_here.some((id) => /^p\.motion_character$|\.brand_asset$/.test(id))) return err(i, "a trend-graded pattern needs p.motion_character or a brand_asset fact in why_here");
    if (IMAGE_ONLY.has(v.pattern) && sub.saw_images !== true) return err(i, 'this pattern needs the screenshots: open them and send "saw_images": true');
    if (!gateAllows(surface.frequency, surface.trigger, form.motion)) {
      return err(i, `frequency gate: ${v.surface} is ${surface.frequency}/${surface.trigger}, which allows ${["none", "micro", "large"].filter((m) => gateAllows(surface.frequency, surface.trigger, m)).join(", ")} forms; ${form.name} is [${form.motion}]. Pick another form, or reject with "frequency"`);
    }
    if (form.motion !== "none") {
      const vf = v.values_from;
      if (!Array.isArray(vf) || !vf.length) return err(i, '"values_from" names the census tokens the values come from, or ["new"] with motion.tokens in depends_on');
      if (vf.includes("new")) { if (!(v.depends_on || []).includes("motion.tokens")) return err(i, 'values_from "new" needs "motion.tokens" in depends_on'); }
      else { const unknown = vf.filter((t) => !ctx.tokens.includes(t)); if (unknown.length) return err(i, `values_from ${unknown.join(", ")} not found in the census (tokens: ${ctx.tokens.slice(0, 12).join(", ") || "none"})`); }
    }
    if (!v.cost || !/^[SML]$/.test(v.cost.effort || "")) return err(i, '"cost" needs "effort": S (one file), M (one component and its callers) or L (data or architecture)');
    if (form.motion !== "none" && !str(v.cost.a11y, 6)) return err(i, 'a moving form needs cost.a11y: the criterion it touches and the alternative path');
    if (!str(v.verify)) return err(i, '"verify": one sentence a person or agent could check after building');
    for (const [field, text] of [["because", v.because], ["adapted", v.adapted]]) { const hit = outcomeClaim(text); if (hit) return err(i, `${field} promises an outcome ("${hit}"); say what the change does here, not what it earns`); }
    if (offCat) { if (offSoFar + ++off > MAX_OFF) return err(i, `at most ${MAX_OFF} off-catalogue proposals per review`); }
    // An off-catalogue idea sent in the signature step is a signature: same surface rule, same budget.
    if ((b ? b.tier : ctx.step) === "signature") {
      if (!coreSurfaces.has(v.surface)) return err(i, `a signature adopt goes only on a core-verb surface (${[...coreSurfaces].join(", ") || "none named in profile"})`);
      if (sigSoFar + ++sig > budget) return err(i, `emphasis budget: register ${ctx.profile.register} allows ${budget} signature adopt(s); pick and reject the rest with "register"`);
    }
    n.tier = b ? b.tier : ctx.step; n.grade = b ? b.grade : "J"; n.motion = form.motion;
    n.asserted = res.some(([, r]) => r.asserted);
    accepted.push(n);
  });
  const missing = ctx.candidates.filter((c) => !answered.has(c));
  if (missing.length) errors.push(`every candidate needs a verdict; missing: ${missing.join(", ")}`);
  return { errors, accepted };
}
