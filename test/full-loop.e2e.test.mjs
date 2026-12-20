// C33: a scripted review of tally, one review step per packet, writes report.md and roadmap.json
// with every section of RESEARCH.md §5.6.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, mkdtempSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { start, step, report, refute } from "../lib/review.mjs";
import { serve, scriptedAnswer } from "./helpers.mjs";

const SECTIONS = ["Where it stands", "House rules", "Roadmap", "Off catalogue", "Already there", "Considered and rejected", "Ruled out by profile", "Scouted this run", "Fix first", "Worth checking", "Coverage", "Offer"];

test("full loop on tally", { timeout: 300000 }, async () => {
  const srv = await serve("tally");
  try {
    const out = mkdtempSync(join(tmpdir(), "burnish-e2e-"));
    const s = await start({ urls: [`${srv.url}/index.html`], source: srv.root, crawl: 4, out });
    assert.match(s.text, /step profile/);
    let calls = 0, text = s.text;
    for (;;) {
      const st = JSON.parse(readFileSync(join(out, "state.json"), "utf8"));
      if (st.step === "done") break;
      const ans = scriptedAnswer(out, { coreVerb: JSON.parse(readFileSync(join(out, "evidence.json"), "utf8")).instances.find((i) => i.kind === "list")?.id || "s1" });
      const r = await step(out, JSON.stringify(ans));
      assert.ok(r.ok, `step ${st.step} refused:\n${r.text}`);
      text = r.text; calls++;
      assert.ok(calls < 40, "too many packets");
    }
    const ev = JSON.parse(readFileSync(join(out, "evidence.json"), "utf8"));
    assert.equal(ev.screens.length, 4, "crawl reached all four screens");
    const rf = refute(out);
    assert.match(rf.text, /find the reason it should not be built/);
    const live = JSON.parse(readFileSync(join(out, "state.json"), "utf8")).ledger.proposals.map((p) => ({ proposal: p.id, verdict: "stands", because: "Holds on the evidence." }));
    assert.ok(refute(out, JSON.stringify({ verdicts: live })).ok);
    const r = report(out);
    assert.ok(r.ok);
    const md = readFileSync(join(out, "report.md"), "utf8");
    for (const h of SECTIONS) assert.match(md, new RegExp(`^## ${h}$`, "m"), `report has ${h}`);
    const positions = SECTIONS.map((h) => md.indexOf(`## ${h}`));
    assert.deepEqual(positions, [...positions].sort((a, b) => a - b), "sections in order");
    const roadmap = JSON.parse(readFileSync(join(out, "roadmap.json"), "utf8"));
    assert.ok(Array.isArray(roadmap.rows) && roadmap.house_rules.length >= 1);
    assert.equal(roadmap.off_catalogue.length, 1);
    assert.ok(existsSync(join(out, "u1-desktop.png")) && existsSync(join(out, "u1-mobile.png")), "two screenshots per screen");
    assert.match(md, /Already there/);
  } finally { await srv.close(); }
});
