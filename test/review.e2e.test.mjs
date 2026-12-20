// C10: on served fixtures, every packet holds at most 25 candidates and fits under the MCP text cap
// (60,000 characters), so no door ever clips a packet.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, mkdtempSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { start, step, SCREEN_MAX } from "../lib/review.mjs";
import { serve, scriptedAnswer } from "./helpers.mjs";

const CAP = 60000;

for (const fixture of ["tally", "counter", "cabin"]) {
  test(`packets stay small on ${fixture}`, { timeout: 300000 }, async () => {
    const s = await serve(fixture);
    try {
      const out = mkdtempSync(join(tmpdir(), `burnish-${fixture}-`));
      let r = await start({ urls: [`${s.url}/index.html`], source: s.root, crawl: 8, out, offline: true });
      const sizes = [];
      for (let i = 0; ; i++) {
        assert.ok(i < 60, "too many packets");
        assert.ok(r.text.length <= CAP, `packet ${i} is ${r.text.length} characters`);
        sizes.push(r.text.length);
        const st = JSON.parse(readFileSync(join(out, "state.json"), "utf8"));
        if (st.step === "done") break;
        // full candidates at most 25 a packet; a screening packet holds one line each, at most SCREEN_MAX
        const pk = st.packets?.[st.packet];
        if (pk) assert.ok(pk.ids.length <= (pk.screen ? SCREEN_MAX : 25), `${st.step} packet ${st.packet} has ${pk.ids.length} ${pk.screen ? "screening lines" : "candidates"}`);
        r = await step(out, JSON.stringify(scriptedAnswer(out)));
        assert.ok(r.ok, `${st.step} refused:\n${r.text}`);
      }
      console.log(`${fixture}: ${sizes.length} packets, largest ${Math.max(...sizes)} characters`);
    } finally { await s.close(); }
  });
}
