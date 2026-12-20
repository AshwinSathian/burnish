// C21: `burnish mcp` over stdio drives a whole review (code only, so no browser), serves lookup and
// brief, refuses screenshot names outside the review, and writes nothing but JSON-RPC to stdout.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { scriptedAnswer, FIXTURES } from "./helpers.mjs";

const BIN = fileURLToPath(new URL("../bin/burnish.mjs", import.meta.url));

function client() {
  const p = spawn(process.execPath, [BIN, "mcp"], { stdio: ["pipe", "pipe", "pipe"] });
  const waiting = new Map(), lines = [];
  let buf = "", n = 0;
  p.stdout.on("data", (d) => {
    buf += d;
    for (let i; (i = buf.indexOf("\n")) >= 0;) {
      const line = buf.slice(0, i); buf = buf.slice(i + 1);
      lines.push(line);
      const m = JSON.parse(line);
      waiting.get(m.id)?.(m); waiting.delete(m.id);
    }
  });
  const rpc = (method, params) => new Promise((ok) => { const id = ++n; waiting.set(id, ok); p.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n"); });
  const call = async (name, args) => (await rpc("tools/call", { name, arguments: args })).result;
  return { rpc, call, lines, close: () => new Promise((d) => { p.on("close", d); p.stdin.end(); }) };
}

test("mcp drives a review end to end", { timeout: 120000 }, async () => {
  const c = client();
  try {
    const init = await c.rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "test", version: "0" } });
    assert.equal(init.result.serverInfo.name, "burnish");
    const tools = (await c.rpc("tools/list", {})).result.tools.map((t) => t.name);
    assert.deepEqual(tools, ["review_start", "review_step", "review_refute", "review_report", "view_image", "lookup", "brief"]);
    const out = mkdtempSync(join(tmpdir(), "burnish-mcp-"));
    const s = await c.call("review_start", { source: join(FIXTURES, "tally"), out, offline: true });
    assert.match(s.content[0].text, /step profile/);
    for (let i = 0; ; i++) {
      assert.ok(i < 40, "too many packets");
      if (JSON.parse(readFileSync(join(out, "state.json"), "utf8")).step === "done") break;
      const r = await c.call("review_step", { review: out, findings: scriptedAnswer(out) });
      assert.equal(r.isError, false, r.content[0].text);
    }
    const refused = await c.call("review_step", { review: out, findings: { step: "feel", verdicts: [] } });
    assert.equal(refused.isError, true, "a step after done is refused");
    assert.equal((await c.call("review_report", { review: out })).isError, true, "no report before the refute pass");
    const live = JSON.parse(readFileSync(join(out, "state.json"), "utf8")).ledger.proposals.filter((p) => !p.withdrawn);
    assert.equal((await c.call("review_refute", { review: out, verdicts: { verdicts: live.map((p) => ({ proposal: p.id, verdict: "stands", because: "Holds." })) } })).isError, false);
    const rep = await c.call("review_report", { review: out });
    assert.match(rep.content[0].text, /## Roadmap/);
    for (const name of ["../state.json", "/etc/passwd", "u1-desktop.png.bak"]) assert.equal((await c.call("view_image", { review: out, name })).isError, true, name);
    assert.equal((await c.call("review_step", { review: "/nonexistent", findings: {} })).isError, true);
    assert.match((await c.call("lookup", { query: "undo.instead-of-confirm" })).content[0].text, /^### undo\.instead-of-confirm/);
    assert.match((await c.call("brief", { query: "table" })).content[0].text, /^- table\./m);
    assert.equal((await c.rpc("tools/call", { name: "nope", arguments: {} })).error.code, -32602);
    assert.equal((await c.rpc("ping", { _meta: { "io.modelcontextprotocol/protocolVersion": "1999-01-01" } })).error.code, -32022);
  } finally { await c.close(); }
  for (const l of c.lines) assert.doesNotThrow(() => JSON.parse(l), `stdout carries only JSON-RPC: ${l.slice(0, 80)}`);
});
