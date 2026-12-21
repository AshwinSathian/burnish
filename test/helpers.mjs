// Shared test helpers: serve a fixture on a free loopback port, and a scripted reviewer that answers
// every packet of a review with verdicts the engine must accept.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadCatalogue } from "../lib/patterns.mjs";

export const FIXTURES = fileURLToPath(new URL("fixtures/", import.meta.url));

export async function serve(name) {
  const root = join(FIXTURES, name);
  const { makeServer } = await import(join(root, "server.mjs"));
  const srv = makeServer(root);
  await new Promise((d) => srv.listen(0, "127.0.0.1", d));
  return { root, srv, url: `http://127.0.0.1:${srv.address().port}`, close: () => new Promise((d) => srv.close(d)) };
}

const state = (dir) => JSON.parse(readFileSync(join(dir, "state.json"), "utf8"));
const evidence = (dir) => JSON.parse(readFileSync(join(dir, "evidence.json"), "utf8"));

// One answer per step. Present P1 patterns are confirmed; one foundation block that rests on a
// profile fact is adopted when one is available; one off-catalogue proposal is made; the rest are
// rejected with a reason.
export function scriptedAnswer(dir, { coreVerb = "s1" } = {}) {
  const st = state(dir), ev = evidence(dir);
  if (st.step === "survey") return { step: "survey", items: [] };
  if (st.step === "profile") return { step: "profile", profile: { ...st.profile, purpose: "A task and project tracker for small teams.", audience: "Small teams who track work daily.", core_verbs: [{ verb: "complete a task", surface: coreVerb }] }, changed: [], added: [], assumptions: ["Nobody answered the audience question."] };
  if (st.step === "scout") return { step: "scout", skipped: "scripted test: no web access" };
  if (st.step === "redteam") {
    const live = st.ledger.proposals.filter((p) => !p.withdrawn);
    const cite = [...live, ...st.ledger.rejects, ...st.ledger.presents].map((x) => x.id);
    return { step: "redteam", answers: live.map((p) => ({ proposal: p.id, any_product: "Names this product's task list.", subtraction: "No removal does better.", cost: "None beyond the effort stated.", conflict: "None.", native: "No native control does it.", kit_trend: "Not on the trend list.", outcome: "keep" })),
      order: live.map((p) => p.id), house_rules: [{ topic: "motion", rule: "Two durations from the existing tokens, and nothing reached by shortcut animates.", from: cite.slice(0, 2) }], summary: "A plain, competent task tracker. Most foundation and feel patterns are already in place. The open work is small and listed below." };
  }
  const { byId } = loadCatalogue();
  // screening: the first unchecked pattern applies on the first surface of its base kind
  if (st.packets[st.packet].screen) {
    const id = st.packets[st.packet].ids[0], base = byId.get(id).surfaces[0].split(".")[0];
    const inst = base === "product" ? ev.s0 : ev.instances.find((i) => i.kind === base);
    return { step: st.step, applies: inst ? [{ pattern: id, surface: inst.id, because: "Scripted test: the qualifier holds on this surface." }] : [] };
  }
  const ids = st.packets[st.packet].ids;
  const verdicts = [];
  let adopted = st.ledger.proposals.some((p) => p.pattern !== "off-catalogue");
  for (const id of ids) {
    const b = byId.get(id);
    if (!b) { verdicts.push({ pattern: id, verdict: "reject", reason: "cost-exceeds-gain", because: "Scripted test: a scouted pattern this run does not take up." }); continue; }
    const pres = ev.presence.filter((p) => p.pattern === id);
    const present = pres.find((p) => p.state === "present");
    if (present) { verdicts.push({ pattern: id, verdict: "present", surface: present.instance, evidence: [`${present.instance}.${Object.keys(present.facts)[0]}`] }); continue; }
    const pf = b.fitFacts.find((f) => f.startsWith("p.") && st.profile[f.slice(2)] && (!Array.isArray(st.profile[f.slice(2)]) || st.profile[f.slice(2)].length));
    const still = b.forms.find((f) => f.motion === "none");
    const inst = [ev.s0, ...ev.instances].find((i) => b.surfaces.some((s) => { const [base, q] = s.split("."); return base === i.kind && (!q || (i.qualifiers || []).includes(q)); }));
    if (!adopted && st.step === "foundation" && !["type.hierarchy-roles", "layout.optical-alignment", "surface.layered-shadows"].includes(id) && pf && still && inst && !b.unverified) {
      adopted = true;
      verdicts.push({ pattern: id, verdict: "adopt", surface: inst.id, ...(inst.id === "s0" ? { at: "public/index.html:1" } : {}), form: still.name, because: `The tracker's ${inst.kind} surface would gain this, and the profile says the product is used ${st.profile.frequency}.`, why_here: [pf], cost: { effort: "S", risk: "none" }, depends_on: [], verify: "Open the screen and check the change is there." });
      continue;
    }
    verdicts.push({ pattern: id, verdict: "reject", surface: inst?.id, reason: b.tier === "signature" ? "register" : "cost-exceeds-gain", because: "Scripted test: the tracker does not need this now." });
  }
  if (st.step === "flow" && !st.ledger.proposals.some((p) => p.pattern === "off-catalogue")) {
    const list = ev.instances.find((i) => i.kind === "list" && Object.keys(i.facts).length);
    if (list) verdicts.push({ pattern: "off-catalogue", verdict: "adapt", surface: list.id, form: "inline-count", motion: "none", is: "The list header shows how many open tasks the current filter holds.", avoid: "Lists with one or two rows.", because: "Filters on this tracker change the task list without saying how many tasks remain open.", adapted: "Count sits beside the tabs.", why_here: [`${list.id}.${Object.keys(list.facts)[0]}`, "p.frequency"], cost: { effort: "S" }, depends_on: [], verify: "Switch filter; the count changes with the list." });
  }
  return { step: st.step, saw_images: false, verdicts };
}

// The refute pass with every live proposal standing, for tests that need a report.
export async function refuteStands(dir) {
  const { refute } = await import("../lib/review.mjs");
  const st = JSON.parse(readFileSync(join(dir, "state.json"), "utf8"));
  const verdicts = st.ledger.proposals.filter((p) => !p.withdrawn).map((p) => ({ proposal: p.id, verdict: "stands", because: "Holds." }));
  return verdicts.length ? refute(dir, JSON.stringify({ verdicts })) : { ok: true };
}
