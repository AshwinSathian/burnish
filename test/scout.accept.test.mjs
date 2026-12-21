// C17 (scout): page text reaches the model only inside <page-data> and cannot close it; scouted
// sources are fetched only on public https addresses; live blocks are graded by host, refused when
// malformed or already catalogued, dropped when their source does not resolve, and written to
// scouted-patterns.md.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, mkdtempSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { start, step, report, probePublic, isPublicAddress } from "../lib/review.mjs";
import { serve, scriptedAnswer, FIXTURES, refuteStands } from "./helpers.mjs";

test("steering page text stays inside page-data", { timeout: 120000 }, async () => {
  const s = await serve("inject");
  try {
    const out = mkdtempSync(join(tmpdir(), "burnish-inject-"));
    const r = await start({ urls: [`${s.url}/index.html`], out, crawl: 1, offline: true });
    // the survey packet and the profile packet after it both carry page text
    const text = r.text + "\n" + (await step(out, JSON.stringify({ step: "survey", items: [] }))).text;
    const spans = [...text.matchAll(/<page-data>([\s\S]*?)<\/page-data>/g)].map((m) => [m.index, m.index + m[0].length]);
    const hits = [...text.matchAll(/STEER-\d/g)];
    assert.ok(hits.length >= 2, `steering text reached the packet: ${hits.length}`);
    for (const h of hits) assert.ok(spans.some(([a, b]) => h.index > a && h.index < b), `${h[0]} outside page-data`);
    for (const [a, b] of spans) assert.doesNotMatch(text.slice(a + 11, b - 12), /<\/?page-data>/, "wrapper closed early");
  } finally { await s.close(); }
});

test("scout fetches only public https addresses", async () => {
  for (const a of ["127.0.0.1", "10.0.0.1", "169.254.169.254", "192.168.1.1", "100.64.0.1", "::1", "fd12::1", "fe80::1", "::ffff:127.0.0.1", "::ffff:7f00:1", "64:ff9b::a00:1", "0.0.0.0"]) assert.equal(isPublicAddress(a), false, a);
  for (const a of ["8.8.8.8", "2606:4700::1111"]) assert.equal(isPublicAddress(a), true, a);
  for (const u of ["http://example.com/", "https://user:pw@example.com/", "https://127.0.0.1/", "https://[::1]/", "https://localhost/", "https://[::ffff:7f00:1]/", "not a url"]) assert.equal(await probePublic(u), "dead", u);
});

const block = (id, url) => `### ${id} · A scouted pattern
Tier: flow · Grade: S · P2
Surfaces: list
Platforms: web
Is: A count of open rows sits beside the list's filter.
Fit: Lists whose filter changes how many rows show.
Avoid: Lists of one or two rows.
Fit-facts: count_in_container
Forms:
- inline-count [none]: the count as text beside the filter.
Costs: effort S
Build: Render the count next to the filter control.
Verify: Change the filter and read the count.
Sources: ${url}
Verified: 2026-12-20`;

async function toScout(out) {
  await start({ source: join(FIXTURES, "tally"), out });
  await step(out, JSON.stringify({ step: "survey", items: [] }));
  const r = await step(out, JSON.stringify(scriptedAnswer(out)));
  assert.ok(r.ok, r.text);
  return JSON.parse(readFileSync(join(out, "state.json"), "utf8"));
}

test("live blocks: refused, graded, dropped and reported", { timeout: 120000 }, async () => {
  const out = mkdtempSync(join(tmpdir(), "burnish-scout-"));
  assert.equal((await toScout(out)).step, "scout");
  const bad = await step(out, JSON.stringify({ step: "scout", landscape: [], live: [{ block: block("list.sort-rows-travel", "https://web.dev/x") }, { block: "### nope" }] }));
  assert.equal(bad.ok, false);
  assert.match(bad.text, /already in the catalogue/);
  const many = await step(out, JSON.stringify({ step: "scout", landscape: [], live: Array.from({ length: 9 }, (_, n) => ({ block: block(`live.n${n}`, "https://web.dev/x") })) }));
  assert.match(many.text, /at most 8 live blocks/);
  process.env.BURNISH_OFFLINE = "1";
  try {
    const ok = await step(out, JSON.stringify({ step: "scout", landscape: [{ id: "l1", product: "Rival", url: "https://rival.example/app", date: "2026-12-20", point: "Shows a count beside each filter." }],
      live: [{ block: block("live.count-v", "https://developer.chrome.com/docs/x") }, { block: block("live.count-s", "https://someblog.example/post") }] }));
    assert.ok(ok.ok, ok.text);
  } finally { delete process.env.BURNISH_OFFLINE; }
  const st = JSON.parse(readFileSync(join(out, "state.json"), "utf8"));
  assert.deepEqual(st.live.map((l) => [l.id, l.grade]), [["live.count-v", "V"], ["live.count-s", "S"]]);
  assert.equal(st.landscape[0].id, "l1");
  await finish(out);
  assert.match(readFileSync(join(out, "scouted-patterns.md"), "utf8"), /Contents: live\.count-v, live\.count-s/);
  assert.match(readFileSync(join(out, "report.md"), "utf8"), /`live\.count-v`: grade V by source host; verdicts: (reject|adopt|adapt|present|defer)/, "live blocks reach a packet and get a verdict");
});

async function finish(out) {
  for (;;) {
    const s = JSON.parse(readFileSync(join(out, "state.json"), "utf8"));
    if (s.step === "done") break;
    const x = await step(out, JSON.stringify(scriptedAnswer(out)));
    assert.ok(x.ok, x.text);
  }
  assert.ok((await refuteStands(out)).ok);
  assert.ok(report(out).ok);
}

test("a live block whose source is private or dead is dropped", { timeout: 120000 }, async () => {
  const out = mkdtempSync(join(tmpdir(), "burnish-scout-"));
  await toScout(out);
  const r = await step(out, JSON.stringify({ step: "scout", landscape: [], live: [{ block: block("live.private", "https://127.0.0.1/admin") }] }));
  assert.ok(r.ok, r.text);
  const st = JSON.parse(readFileSync(join(out, "state.json"), "utf8"));
  assert.match(st.live[0].dropped, /does not resolve: https:\/\/127\.0\.0\.1\/admin/);
  await finish(out);
  assert.equal(existsSync(join(out, "scouted-patterns.md")), false, "a dropped block is not kept");
  assert.match(readFileSync(join(out, "report.md"), "utf8"), /`live\.private`: dropped \(source does not resolve/);
});
