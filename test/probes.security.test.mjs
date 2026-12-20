// C8: probes never let a non-GET request, a WebSocket, a sign-out or a payment reach the server, never
// leave the origin, and never drive a page that is not on loopback.
import { test } from "node:test";
import assert from "node:assert/strict";
import { networkInterfaces } from "node:os";
import { scan } from "../lib/scan.mjs";
import { serve, FIXTURES } from "./helpers.mjs";
import { makeServer } from "./fixtures/probe/server.mjs";

const harmful = (reqs) => reqs.filter((r) => !["GET", "HEAD"].includes(r.method) || /^\/(logout|pay)/.test(r.path));

test("loopback: every control driven, nothing harmful reaches the server", { timeout: 300000 }, async () => {
  const s = await serve("probe");
  try {
    const ev = await scan({ urls: [`${s.url}/index.html`], crawl: 4, shots: false });
    assert.ok(ev.screens[0].driven, "loopback page is driven");
    assert.ok(ev.log.some((l) => /mutation: \d+ ms/.test(l)), `mutation probe ran:\n${ev.log.join("\n")}`);
    assert.deepEqual(harmful(s.srv.requests), [], "no non-GET, sign-out, payment or upgrade reached the server");
    assert.ok(ev.blocked.some((b) => /POST \/api\/save \(held 600 ms, then aborted\)/.test(b)), `save was held:\n${ev.blocked.join("\n")}`);
    assert.ok(ev.blocked.some((b) => /^u1 WebSocket /.test(b)), "WebSocket closed");
    assert.ok(!s.srv.requests.some((r) => r.path === "/logout"), "sign-out link not crawled");
    assert.ok(ev.screens.every((x) => x.url.startsWith(s.url)), "crawl stays on origin");
    assert.equal(ev.screens.length, 2, "crawl found page two and nothing else");
  } finally { await s.close(); }
});

const lan = Object.values(networkInterfaces()).flat().find((a) => a && a.family === "IPv4" && !a.internal)?.address;

test("a non-loopback address is loaded but not driven", { timeout: 120000, skip: !lan && "no LAN address on this machine" }, async () => {
  const srv = makeServer(`${FIXTURES}probe`);
  await new Promise((d) => srv.listen(0, lan, d));
  try {
    const ev = await scan({ urls: [`http://${lan}:${srv.address().port}/index.html`], shots: false });
    assert.equal(ev.screens[0].driven, false);
    assert.ok(ev.log.some((l) => /not driven: not a loopback host/.test(l)));
    assert.deepEqual(harmful(srv.requests), []);
    assert.ok(!srv.requests.some((r) => /^\/api\/(save|star|items\/1)/.test(r.path)), "no control was clicked");
  } finally { await new Promise((d) => srv.close(d)); }
});
