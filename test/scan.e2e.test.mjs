// C6: `burnish scan` writes stack, census, inventory and P1 presence, from served pages (with a crawl)
// and from code alone.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import { serve } from "./helpers.mjs";

const BIN = fileURLToPath(new URL("../bin/burnish.mjs", import.meta.url));
const run = async (...args) => JSON.parse((await promisify(execFile)(process.execPath, [BIN, "scan", ...args, "--json"], { maxBuffer: 64e6 })).stdout);

const check = (ev) => {
  const kinds = new Set(ev.instances.map((i) => i.kind));
  for (const k of ["list", "button", "input", "form"]) assert.ok(kinds.has(k), `inventory has ${k}`);
  assert.ok(ev.instances.every((i) => /^s\d+$/.test(i.id) && i.frequency && i.trigger), "every instance has id, frequency and trigger");
  assert.ok(ev.presence.length > 0, "P1 presence computed");
  assert.ok(ev.presence.every((p) => ["present", "absent", "unknown"].includes(p.state)));
  assert.ok(ev.presence.some((p) => p.state === "present"), "some P1 patterns read as present");
};

test("scan of served pages with a crawl", { timeout: 300000 }, async () => {
  const s = await serve("tally");
  try {
    const ev = await run(`${s.url}/index.html`, "--source", s.root, "--crawl", "4");
    assert.equal(ev.codeOnly, false);
    assert.deepEqual(ev.screens.map((x) => new URL(x.url).pathname).sort(), ["/assistant.html", "/index.html", "/projects.html", "/settings.html"]);
    assert.ok(ev.screens.every((x) => x.driven && x.census), "each screen driven and censused");
    assert.ok(ev.screens.some((x) => x.census.tokens?.length), "design tokens read from :root");
    assert.ok(ev.stack, "stack read from the repo");
    assert.ok(ev.instances.some((i) => /\.(js|html|css):\d+$/.test(i.file || "")), "some instances located to file:line");
    assert.ok(typeof ev.s0.facts.reduced_motion === "boolean");
    check(ev);
    assert.ok(ev.presence.some((p) => p.state === "absent"), "the browser decides facts code cannot, so some P1 read absent");
  } finally { await s.close(); }
});

test("scan of code alone", { timeout: 120000 }, async () => {
  const ev = await run(fileURLToPath(new URL("fixtures/tally", import.meta.url)));
  assert.equal(ev.codeOnly, true);
  assert.equal(ev.screens.length, 0);
  check(ev);
  const at = (id) => ev.presence.filter((p) => p.pattern === id).map((p) => p.state);
  assert.deepEqual(at("motion.reduced-motion-complete"), ["present"], "reduced motion read from the stylesheet");
  assert.ok(ev.presence.some((p) => p.state === "unknown"), "facts only a browser can read stay unknown, not absent");
});

// heldout8: a first-run gate sent every page to setup.html, so every burnish run measured one form.
// The survey packet now says where the pages landed, and --storage gets the scan past the gate.
test("a setup gate is reported, and a storage state gets past it", { timeout: 300000 }, async () => {
  const { start } = await import("../lib/review.mjs");
  const { mkdtempSync, writeFileSync } = await import("node:fs");
  const { join } = await import("node:path");
  const { tmpdir } = await import("node:os");
  const s = await serve("gate");
  try {
    const shut = await start({ urls: [`${s.url}/index.html`], crawl: 3, states: false, offline: true, out: mkdtempSync(join(tmpdir(), "burnish-gate-")) });
    assert.match(shut.text, /landed on http:\/\/127\.0\.0\.1:\d+\/setup\.html/);
    assert.match(shut.text, /## The scan was sent elsewhere/);
    assert.match(shut.text, /--storage <file\.json>/);
    const tmp = mkdtempSync(join(tmpdir(), "burnish-storage-"));
    const file = join(tmp, "state.json");
    writeFileSync(file, JSON.stringify({ cookies: [], origins: [{ origin: s.url, localStorage: [{ name: "shop", value: "Spoke" }] }] }));
    const open = await start({ urls: [`${s.url}/index.html`], crawl: 3, states: false, offline: true, storage: file, out: mkdtempSync(join(tmpdir(), "burnish-gate-")) });
    assert.doesNotMatch(open.text, /sent elsewhere|landed on/);
    const ev = JSON.parse((await import("node:fs")).readFileSync(join(open.dir, "evidence.json"), "utf8"));
    assert.deepEqual(ev.screens.map((x) => new URL(x.url).pathname).sort(), ["/index.html", "/parts.html"]);
    assert.ok(ev.instances.some((i) => i.kind === "table"), "the parts table behind the gate is measured");
    await assert.rejects(start({ urls: [`${s.url}/index.html`], storage: join(tmp, "missing.json"), offline: true }), /--storage .*not a readable JSON file/);
  } finally { await s.close(); }
});
