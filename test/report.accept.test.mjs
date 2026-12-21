// C19: the report has every section of RESEARCH.md §5.6 in order, merges rows, keeps signature,
// T and J items out of the first three moves, and writes roadmap.json with Build notes.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { writeReport } from "../lib/report.mjs";
import { evidence, byId } from "./verdicts.fixture.mjs";

const SECTIONS = ["Where it stands", "House rules", "Roadmap", "Off catalogue", "Already there", "Considered and rejected", "Ruled out by profile", "Scouted this run", "Fix first", "Worth checking", "Coverage", "Offer"];
const P = (id, pattern, tier, grade, surface, extra = {}) => ({ id, pattern, tier, grade, surface, verdict: "adopt", form: "f", motion: "none", because: `Because ${id}.`, why_here: ["s1.x"], cost: { effort: "S" }, depends_on: [], verify: "v", ...extra });

test("sections, order, merging and the first three moves", () => {
  const dir = mkdtempSync(join(tmpdir(), "burnish-report-"));
  const ev = evidence();
  ev.instances.push({ ...ev.instances[0], id: "s7", where: "u2 li > button", file: "src/b.js:9" });
  ev.screens = [{ id: "u1", url: "http://127.0.0.1/x", title: "Tasks", driven: true }];
  ev.blocked = []; ev.codeOnly = false;
  const st = { version: 1, answered: 7, skippedSteps: [], changed: [{ id: "s3", field: "trigger", from: "pointer", to: "keyboard", because: "g then t" }], assumptions: ["No audience given."], landscape: [], live: [], scoutSkipped: "--offline", saw_images: true, refute: null,
    profile: { purpose: "Tracks tasks.", register: "balanced" },
    ledger: { proposals: [
      P("p1", "fl.like-pop", "signature", "S", "s5"), P("p2", "undo.instead-of-confirm", "flow", "V", "s1"), P("p3", "undo.instead-of-confirm", "flow", "V", "s7"),
      P("p4", "type.tabular-nums", "foundation", "C", "s2"), P("p5", "feedback.press-scale", "feel", "C", "s6", { depends_on: ["undo.instead-of-confirm"] }),
      { ...P("p6", "off-catalogue", "flow", "J", "s5"), is: "A count by the tabs.", avoid: "Tiny lists." }],
      rejects: [{ id: "r1", pattern: "feedback.selection-glide", reason: "frequency", because: "Reached by shortcut." }], presents: [{ id: "a1", pattern: "motion.reduced-motion-complete", evidence: ["s0.reduced_motion"] }],
      defers: [{ id: "d1", pattern: "motion.height-auto", depends_on: ["motion.tokens"], because: "Tokens first." }], ruledOut: [{ id: "kbd.command-palette", failed: "input:keyboard" }], reinstated: [] },
    redteam: { order: ["p1", "p2", "p3", "p4", "p5", "p6"], house_rules: [{ topic: "motion", rule: "Two durations.", from: ["p5", "r1"] }], summary: "A competent tracker." } };
  writeReport(dir, ev, st, byId);
  const md = readFileSync(join(dir, "report.md"), "utf8");
  const pos = SECTIONS.map((h) => md.indexOf(`\n## ${h}\n`));
  assert.ok(pos.every((p) => p > 0), `all sections: ${SECTIONS.filter((_, i) => pos[i] < 0)}`);
  assert.deepEqual(pos, [...pos].sort((a, b) => a - b));
  const first = /First three moves: (.*)/.exec(md)[1];
  assert.doesNotMatch(first, /fl\.like-pop|off-catalogue/);
  assert.match(first, /type.tabular-nums/);
  const roadmap = JSON.parse(readFileSync(join(dir, "roadmap.json"), "utf8"));
  const undo = roadmap.rows.filter((r) => r.pattern === "undo.instead-of-confirm");
  assert.equal(undo.length, 1, "same pattern, form and kind merge into one row");
  assert.equal(undo[0].locations.length, 2);
  assert.match(md, /- Also on s7 \(p3\): Because p3\. Verify: v/, "a merged proposal keeps its own reasoning and check");
  assert.ok(undo[0].build, "rows carry the block's Build note");
  const order = roadmap.rows.map((r) => r.tier);
  assert.deepEqual(order, ["foundation", "flow", "feel", "signature"], "a flow item feel work depends on comes before feel");
  assert.match(md, /\[src\/b.js:9\]\(src\/b.js#L9\)/, "clickable file:line");
  assert.match(md, /s3 trigger pointer → keyboard/, "changed values printed in Coverage");
  assert.match(md, /kbd.command-palette`: needs input:keyboard/);
  assert.equal(existsSync(join(dir, "scouted-patterns.md")), false);
});

// gate8 and full polished runs: the red-team summary named proposals the refute pass then struck,
// and a report whose only survivors were off catalogue said "Nothing to build".
test("a summary written before refute is marked, and off-catalogue survivors are offered", () => {
  const dir = mkdtempSync(join(tmpdir(), "burnish-report-"));
  const ev = evidence();
  ev.screens = [{ id: "u1", url: "http://127.0.0.1/x", title: "Tasks", driven: true }];
  ev.blocked = []; ev.codeOnly = false;
  const st = { version: 1, answered: 7, skippedSteps: [], changed: [], assumptions: [], landscape: [], live: [], scoutSkipped: "--offline", saw_images: true,
    refute: { counts: { stands: 1, falls: 1, unsure: 0 } }, profile: { purpose: "Tracks tasks.", register: "utilitarian" },
    ledger: { proposals: [
      { ...P("p1", "type.tabular-nums", "foundation", "C", "s2"), withdrawn: true, refute: { verdict: "falls", because: "Already aligned." } },
      { ...P("p2", "off-catalogue", "flow", "J", "s5"), is: "Show a placeholder for open hours until data loads.", avoid: "Instant data.", refute: { verdict: "stands", because: "Wrong 0 on load." } }],
      rejects: [], presents: [], defers: [], ruledOut: [], reinstated: [] },
    redteam: { order: ["p1", "p2"], house_rules: [], summary: "Two upgrades remain: tabular figures and the hours placeholder." } };
  writeReport(dir, ev, st, byId);
  const md = readFileSync(join(dir, "report.md"), "utf8");
  assert.match(md, /written before the refute pass, which struck p1\./);
  assert.doesNotMatch(md, /Nothing to build/);
  assert.match(md, /- Build first: Show a placeholder for open hours.*off catalogue\./);
  st.ledger.proposals[0].refute = { verdict: "stands", because: "x" }; st.ledger.proposals[0].withdrawn = false;
  writeReport(dir, ev, st, byId);
  assert.doesNotMatch(readFileSync(join(dir, "report.md"), "utf8"), /written before the refute pass/, "no note when nothing fell");
});
