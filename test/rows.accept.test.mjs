// S22: the three engine gaps the 0.1.0 eval traced (RESEARCH.md §9): a bare "Cancel" in a row is
// destructive and one in a dialog or form is not; a table under filter controls is filtered and the
// filter probe reads whether the URL follows; pages the source names but no link reaches are crawled.
import { test } from "node:test";
import assert from "node:assert/strict";
import { scan } from "../lib/scan.mjs";
import { serve } from "./helpers.mjs";

test("row Cancel, filter controls, script-only pages", { timeout: 120000 }, async () => {
  const s = await serve("kinds");
  try {
    const ev = await scan({ urls: [`${s.url}/rows.html`], source: s.root, crawl: 6 });
    const at = (sel) => ev.instances.find((i) => i.sel === sel);
    assert.ok(at("#list-holds")?.qualifiers.includes("removable"), "a list whose rows hold Cancel is removable");
    for (const sel of ["#dlg-cancel", "#form-cancel"]) assert.ok(!at(sel)?.qualifiers.includes("destructive"), `${sel} only dismisses`);
    const table = at("#table-stock");
    assert.ok(table?.qualifiers.includes("filtered"), "a table under filter controls is filtered");
    assert.equal(table.facts.state_in_url, true, "the filter probe reads the URL change");
    assert.ok(ev.screens.some((x) => x.url.endsWith("/unlinked.html")), `script-only page crawled: ${ev.screens.map((x) => x.url).join(", ")}`);
  } finally { await s.close(); }
});
