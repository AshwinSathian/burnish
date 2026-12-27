// report.md, roadmap.json and scouted-patterns.md (RESEARCH.md §5.6). Plain text built from the
// ledger; the model's words appear only where it wrote them (because, house rules, summary).
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { tellLines } from "./redteam.mjs";

const TIER_RANK = { foundation: 0, flow: 1, feel: 2, signature: 3 };
const clean = (s) => String(s ?? "").replace(/\s+/g, " ").trim();

export function writeReport(dir, ev, st, byId) {
  const L = st.ledger;
  const surf = (id) => (id === "s0" ? ev.s0 : ev.instances.find((i) => i.id === id)) || { id, where: id, kind: "?" };
  const live = L.proposals.filter((p) => !p.withdrawn);
  const catalogued = live.filter((p) => p.pattern !== "off-catalogue");
  const off = live.filter((p) => p.pattern === "off-catalogue");
  const order = st.redteam?.order || live.map((p) => p.id);
  // foundation, then flow items that feel work depends on, then feel, then other flow, then signature
  const feelDeps = new Set(catalogued.filter((p) => p.tier === "feel").flatMap((p) => p.depends_on || []));
  const rank = (p) => (p.tier === "flow" && feelDeps.has(p.pattern) ? 0.5 : p.tier === "flow" ? 2.5 : TIER_RANK[p.tier] ?? 4);
  const sorted = [...catalogued].sort((a, b) => rank(a) - rank(b) || order.indexOf(a.id) - order.indexOf(b.id));
  // merge the same pattern and form on surfaces of the same kind into one row
  // where a proposal goes: the surfaces the redteam kept, and for a product-wide one the file:line it named
  const locsOf = (p) => (p.surfaces || [p.surface]).map((s) => (s === "s0" && p.at ? { surface: s, where: `product · ${p.at}`, file: p.at } : { surface: s, where: surf(s).where, file: surf(s).file || null }));
  const rows = [];
  for (const p of sorted) {
    const kind = surf(p.surface).kind;
    const row = rows.find((r) => r.pattern === p.pattern && r.form === p.form && r.kind === kind);
    const locs = locsOf(p);
    // a merged proposal keeps its own reasoning and check, so nothing the redteam kept is lost
    if (row) { row.locations.push(...locs); row.ids.push(p.id); row.asserted ||= p.asserted; (row.also ||= []).push({ id: p.id, surface: p.surface, because: p.because, verify: p.verify, ...(p.adapted ? { adapted: p.adapted } : {}) }); } else rows.push({ ...p, kind, ids: [p.id], locations: locs });
  }
  const firstThree = rows.filter((r) => r.tier !== "signature" && !["T", "J"].includes(r.grade)).slice(0, 3);
  const block = (id) => byId.get(id);
  const md = [];
  const title = ev.screens[0]?.title || st.profile.purpose || "this product";
  md.push(`# burnish report: ${clean(title).slice(0, 80)}`, "");
  md.push(`Reviewed ${new Date().toISOString().slice(0, 10)} · ${ev.screens.length} screen(s) · ${ev.instances.length} surfaces · burnish ${st.version}`, "");

  md.push("## Where it stands", "");
  const notes = [];
  if (ev.codeOnly) notes.push("Code-only run: browser facts were not measured; surfaces came from markup lines.");
  if (ev.instances.some((i) => i.asserted)) notes.push(`${ev.instances.filter((i) => i.asserted).length} surface(s) were stated by the reviewer, not detected.`);
  if (notes.length) md.push(`*${notes.join(" ")}*`, "");
  md.push(clean(st.redteam?.summary || "The redteam step did not run, so there is no summary."), "");
  // the summary is written at red team; the refute pass runs after it and can strike what it describes
  const struck = L.proposals.filter((p) => p.refute?.verdict === "falls").map((p) => p.id);
  if (st.redteam?.summary && struck.length) md.push(`*That summary was written before the refute pass, which struck ${struck.join(", ")}. The roadmap below is current.*`, "");
  const byTier = (t) => L.presents.filter((p) => block(p.pattern)?.tier === t).length;
  md.push(`Already there: ${["foundation", "feel", "flow", "signature"].map((t) => `${byTier(t)} ${t}`).join(", ")}.`, "");
  if (firstThree.length) md.push(`First three moves: ${firstThree.map((r) => `**${r.pattern}** (${r.locations.map((l) => l.surface).join(", ")})`).join("; ")}.`, "");

  md.push("## House rules", "");
  // A rule written in redteam can cite a proposal the refute pass later knocked out: say so.
  const fell = new Set(L.proposals.filter((p) => p.refute?.verdict === "falls").map((p) => p.id));
  if (st.redteam?.house_rules?.length) for (const r of st.redteam.house_rules) {
    const gone = r.from.filter((id) => fell.has(id));
    md.push(`- **${r.topic}.** ${clean(r.rule)} *(from ${r.from.join(", ")})*${gone.length ? ` Check this rule: ${gone.join(", ")} fell in the refute pass.` : ""}`);
  }
  else md.push("None written: the redteam step did not run.");
  md.push("");

  const rowText = (r, n) => {
    const b = block(r.pattern);
    const locs = r.locations.map((l) => (l.file ? `[${l.file}](${l.file.replace(/:(\d+)$/, "#L$1")})` : l.where) + (l.file && l.where && l.where !== l.file ? ` (${l.where.split(" · ")[0]})` : "")).join(", ");
    return [`### ${n}. ${r.pattern === "off-catalogue" ? clean(r.is).slice(0, 80) : `${b?.name || r.pattern}`} · ${r.verdict}${r.asserted ? " · rests on a reviewer-stated fact" : ""}`,
      `- What: ${r.pattern === "off-catalogue" ? clean(r.is) : `\`${r.pattern}\`, form \`${r.form}\` [${r.motion}]`}${r.adapted ? `, adapted: ${clean(r.adapted)}` : ""}`,
      `- Where: ${locs}`,
      `- Because: ${clean(r.because)}`,
      `- Evidence: ${(r.why_here || []).join(", ")}`,
      `- Cost: effort ${r.cost?.effort}${r.cost?.a11y ? `; a11y: ${clean(r.cost.a11y)}` : ""}${r.cost?.risk ? `; risk: ${clean(r.cost.risk)}` : ""}`,
      `- Grade: ${r.grade} · tier ${r.tier}${r.depends_on?.length ? ` · depends on ${r.depends_on.join(", ")}` : ""}${b?.fields.Support ? ` · support: ${clean(b.fields.Support).slice(0, 140)}` : ""}${r.refute ? ` · refute: ${r.refute.verdict}` : ""}`,
      `- Verify: ${clean(r.verify)}`,
      ...(r.also || []).map((a) => `- Also on ${a.surface} (${a.id}): ${clean(a.because)}${a.adapted ? ` Adapted: ${clean(a.adapted)}` : ""} Verify: ${clean(a.verify)}`), ""].join("\n");
  };
  md.push("## Roadmap", "");
  if (rows.length) rows.forEach((r, i) => md.push(rowText(r, i + 1)));
  else md.push(off.length ? "No catalogue rows: build the off-catalogue items below." : "Nothing to build: every candidate is already there or was rejected.", "");

  md.push("## Off catalogue", "");
  if (off.length) off.forEach((p, i) => md.push(rowText({ ...p, locations: locsOf(p) }, i + 1), `- Avoid when: ${clean(p.avoid)}`, ""));
  else md.push("None.", "");

  md.push("## Already there", "");
  md.push(...(L.presents.length ? L.presents.map((p) => `- \`${p.pattern}\`${p.surface ? ` on ${p.surface}` : ""} (${(p.evidence || []).join(", ")})`) : ["None confirmed."]), "");

  md.push("## Considered and rejected", "");
  const groups = new Map();
  for (const r of L.rejects.filter((x) => !x.screened)) { if (!groups.has(r.reason)) groups.set(r.reason, []); groups.get(r.reason).push(r); }
  const screened = L.rejects.filter((x) => x.screened);
  if (!groups.size && !screened.length) md.push("None.");
  for (const [reason, list] of groups) { md.push(`**${reason}**`); for (const r of list) md.push(`- \`${r.pattern}\`${r.surface ? ` on ${r.surface}` : ""}: ${clean(r.because)}`); md.push(""); }
  if (screened.length) md.push(`**screened out** (the surface qualifier each needs holds nowhere here): ${screened.map((r) => `\`${r.pattern}\``).join(", ")}`, "");
  if (L.defers.length) { md.push("**deferred**"); for (const d of L.defers) md.push(`- \`${d.pattern}\` after ${d.depends_on.join(", ")}: ${clean(d.because)}`); md.push(""); }

  md.push("## Ruled out by profile", "");
  const ruled = [...new Map(L.ruledOut.map((r) => [r.id, r])).values()].filter((r) => !L.reinstated.some((x) => x.pattern === r.id));
  md.push(...(ruled.length ? ruled.map((r) => `- \`${r.id}\`: needs ${r.failed}`) : ["None."]), "");

  md.push("## Scouted this run", "");
  if (st.scoutSkipped) md.push(`Skipped: ${st.scoutSkipped}.`);
  else {
    if (st.landscape.length) md.push("| id | product | point | opened |", "|---|---|---|---|", ...st.landscape.map((l) => `| ${l.id} | ${clean(l.product)} | ${clean(l.point)} | [${l.date || "this run"}](${l.url}) |`));
    for (const lv of st.live) {
      const verdicts = [...L.proposals, ...L.rejects, ...L.presents, ...L.defers].filter((x) => x.pattern === lv.id).map((x) => x.verdict);
      md.push(`- \`${lv.id}\`: ${lv.dropped ? `dropped (${lv.dropped})` : `grade ${lv.grade} by source host; verdicts: ${verdicts.join(", ") || "none"}`}`);
    }
  }
  md.push("");

  md.push("## Fix first", "");
  const defects = [];
  for (const i of ev.instances) {
    if (i.facts.autocomplete_missing === 1) defects.push(`${i.where}: personal-data field with no autocomplete token (WCAG 1.3.5)`);
    if (i.kind === "message" && i.facts.error_silent) defects.push(`${i.screen || ""}: failed data requests show nothing (WCAG 3.3.1, 4.1.3)`);
  }
  if (ev.s0.facts.reduced_motion === false && ev.s0.facts.motion_count > 0) defects.push("Motion with no prefers-reduced-motion handling (WCAG 2.3.3)");
  md.push(...(defects.length ? [...new Set(defects)].map((d) => `- ${d}. A defect, not an upgrade: run loupe for the full defect review.`) : ["Nothing seen in passing. burnish does not review defects; loupe does."]), "");

  md.push("## Worth checking", "");
  const worth = [];
  const unknown = ev.presence.filter((p) => p.state === "unknown");
  for (const p of unknown) if (!L.presents.some((x) => x.pattern === p.pattern) && !L.proposals.some((x) => x.pattern === p.pattern)) worth.push(`\`${p.pattern}\` on ${p.instance}: presence unknown (${Object.entries(p.facts).filter(([, v]) => v === "unknown").map(([k]) => k).join(", ")} not measured)`);
  for (const r of L.rejects.filter((r) => r.reason === "evidence-thin")) worth.push(`\`${r.pattern}\`: ${clean(r.because)}`);
  for (const l of tellLines(ev)) worth.push(`Template look read by the scan, to confirm by eye and remove unless this product asks for it: ${l.slice(2).replace(/<\/?page-data>/g, "")}`);
  if (!st.saw_images) worth.push("Patterns judged by eye (type.hierarchy-roles, layout.optical-alignment, surface.layered-shadows) were not judged: no screenshot was opened.");
  if (ev.codeOnly) worth.push("Browser-only facts (probes, computed style) were not measured in this code-only run.");
  md.push(...(worth.length ? [...new Set(worth)].slice(0, 40).map((w) => `- ${w}`) : ["Nothing."]), "");

  md.push("## Coverage", "");
  if (ev.failed?.length) md.push(`- Did not load, so not reviewed: ${ev.failed.join("; ")}`);
  md.push(`- Screens: ${ev.screens.map((s) => `${s.id} ${s.url}${s.landed ? ` (landed on ${s.landed})` : ""}${s.driven ? " (driven)" : " (measured only)"}`).join(", ") || "none"}${st.storage ? `; storage state ${st.storage}` : ""}`);
  md.push(`- Packets answered: ${st.answered}${st.skippedSteps.length ? `; skipped: ${st.skippedSteps.join("; ")}` : ""}`);
  md.push(`- Changed by the reviewer: ${st.changed.length ? st.changed.map((c) => `${c.id} ${c.field} ${c.from ?? "?"} → ${c.to} (${clean(c.because)})`).join("; ") : "nothing"}`);
  md.push(`- Assumptions: ${st.assumptions.length ? st.assumptions.map(clean).join(" ") : "none stated"}`);
  md.push(`- Scouting: ${st.scoutSkipped ? `skipped (${st.scoutSkipped})` : `${st.landscape.length} peers, ${st.live.length} live patterns`}. Refute pass: ${st.refute ? JSON.stringify(st.refute.counts) : "not run"}.`);
  md.push(`- Requests held and aborted while probing: ${ev.blocked.length}`, "");

  md.push("## Offer", "");
  md.push(rows.length ? `- Build first: ${rows[0].pattern} (${rows[0].locations.map((l) => l.surface).join(", ")}). Each roadmap row is a slice that ships and checks alone. Rows run by tier (foundation, flow that feel work depends on, feel, signature), then by the redteam order within a tier; a row lists every surface its proposals share.` : off.length ? `- Build first: ${clean(off[0].is).slice(0, 80)} (${off[0].surface}), off catalogue.` : "- Nothing to build.");
  md.push("- Write `.burnish.md` with this profile, the house rules and the declined items, so the next run starts from them. Say if you want it.");
  if (st.live.some((l) => !l.dropped)) md.push("- Copy `scouted-patterns.md` into `.burnish/patterns.md` to keep this run's live patterns for the project.");
  md.push("");

  const roadmap = { generated: new Date().toISOString(), profile: st.profile, house_rules: st.redteam?.house_rules || [], summary: st.redteam?.summary || null,
    rows: rows.map((r) => ({ ...r, build: block(r.pattern)?.fields.Build || null, support: block(r.pattern)?.fields.Support || null })),
    off_catalogue: off, rejected: L.rejects.map((r) => ({ id: r.id, pattern: r.pattern, surface: r.surface, reason: r.reason, because: r.because })) };
  writeFileSync(join(dir, "report.md"), md.join("\n"));
  writeFileSync(join(dir, "roadmap.json"), JSON.stringify(roadmap, null, 1));
  const kept = st.live.filter((l) => !l.dropped);
  if (kept.length) writeFileSync(join(dir, "scouted-patterns.md"), `# Scouted patterns\n\nContents: ${kept.map((l) => l.id).join(", ")}\n\n${kept.map((l) => l.text.trim()).join("\n\n")}\n`);
  return { ok: true, text: `Wrote ${join(dir, "report.md")} and roadmap.json${kept.length ? " and scouted-patterns.md" : ""}.\n\n${md.join("\n")}` };
}
