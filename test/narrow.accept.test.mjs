// redteam narrow can move a proposal to another form of its block (never one with more motion), and
// the roadmap row carries the new form and verify step.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, mkdtempSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { start, step, report } from "../lib/review.mjs";
import { loadCatalogue } from "../lib/patterns.mjs";
import { scriptedAnswer, FIXTURES, refuteStands } from "./helpers.mjs";

const state = (out) => JSON.parse(readFileSync(join(out, "state.json"), "utf8"));
const RANK = { none: 0, micro: 1, large: 2 };

test("narrow to another form", { timeout: 120000 }, async () => {
  const out = mkdtempSync(join(tmpdir(), "burnish-narrow-"));
  await start({ source: join(FIXTURES, "tally"), out, offline: true });
  while (state(out).step !== "redteam") assert.ok((await step(out, JSON.stringify(scriptedAnswer(out)))).ok);
  const { byId } = loadCatalogue();
  const st = state(out);
  const p = st.ledger.proposals.find((x) => x.pattern !== "off-catalogue" && byId.get(x.pattern).forms.some((f) => f.name !== x.form && RANK[f.motion] <= RANK[x.motion]));
  assert.ok(p, "a proposal with a second form of no more motion");
  const forms = byId.get(p.pattern).forms;
  const lighter = forms.find((f) => f.name !== p.form && RANK[f.motion] <= RANK[p.motion]);
  const heavier = forms.find((f) => RANK[f.motion] > RANK[p.motion]);
  const ans = scriptedAnswer(out);
  const mine = ans.answers.find((a) => a.proposal === p.id);
  if (heavier) {
    Object.assign(mine, { outcome: "narrow", surface: [p.surface], form: heavier.name });
    assert.match((await step(out, JSON.stringify(ans))).text, /narrowing cannot add motion/);
  }
  Object.assign(mine, { outcome: "narrow", surface: [p.surface], form: "no-such-form" });
  assert.match((await step(out, JSON.stringify(ans))).text, /is not a form of/);
  Object.assign(mine, { form: lighter.name, verify: "Check the new form." });
  assert.ok((await step(out, JSON.stringify(ans))).ok);
  await refuteStands(out);
  report(out);
  const row = JSON.parse(readFileSync(join(out, "roadmap.json"), "utf8")).rows.find((r) => r.ids.includes(p.id));
  assert.equal(row.form, lighter.name);
  assert.equal(row.verify, "Check the new form.");
});
