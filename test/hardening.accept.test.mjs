// 1.2.0 adversarial review: each case here was a demonstrated failure before the fix.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { join } from "node:path";
import { scan } from "../lib/scan.mjs";
import { chromium } from "playwright";
import { isLoopback, openContext, load } from "../lib/states.mjs";
import { codeFacts, codeInventory } from "../lib/census.mjs";
import { parseBlocks } from "../lib/patterns.mjs";
import { validateVerdicts } from "../lib/proposals.mjs";
import { start, refute, report } from "../lib/review.mjs";
import { FIXTURES } from "./helpers.mjs";
import { ctx } from "./verdicts.fixture.mjs";

const PAGES = {
  "/": `<!doctype html><title>Hostile</title><link rel="stylesheet" href="/app.css">
    <nav><a href="/">Home</a> <a href="/two.html">Two</a> <a href="/logout"><svg width="8" height="8"></svg></a>
      <a href="/sign-out" aria-label="Leave">x</a> <a href="/items/3/delete">Third item</a> <a href="/signOut">Bye</a> <a href="/go">Elsewhere</a> <a href="/far">Far</a> <a href="/%E0%A4%A/logout">Odd</a></nav>
    <iframe src="/framed.html" title="f" width="10" height="10"></iframe>
    <main><div class="x">moves</div>
    <form id="payf" action="/pay"><input type="email" name="email" required><button>Continue</button></form>
    <form id="getf" action="/apply"><input id="promo" name="promo" aria-label="Promo code" required><input type="submit" value="Apply"></form>
    <input id="folder-name" aria-label="Folder">
    <button id="plain">Plain</button> <button id="go" class="btn">Go</button>
    <ul id="rows"><li>One <button id="del">Delete</button></li><li>Two <button>Delete</button></li></ul>
    <button id="rd">Restore defaults</button>
    <form id="fa" method="post" action="/save"><input name="note" required><button formaction="/pay" formmethod="get">Continue</button></form>
    <a href="/account/remove"><button id="inlink">Tidy up</button></a>
    <button id="js" onclick="location.href = '/logout'">Leave now</button>
    <button id="bg" onclick="fetch('/api/session/revoke')">Refresh</button>
    <button id="px" onclick="new Image().src = '/logout'">Ping</button>
    <button id="inv" onclick="location.href = '/invite/' + encodeURIComponent('probe@example.com')">Invite</button>
    <script>const hidden = "/unsubscribe.html"; document.body.append(Object.assign(document.createElement("iframe"), { src: "http://localhost:" + location.port + "/account/delete", title: "other origin", width: 10, height: 10 }));</script></main>`,
  "/framed.html": `<!doctype html><meta http-equiv="refresh" content="0; url=/account/delete"><p>frame</p>`,
  "/two.html": `<!doctype html><title>Two</title><link rel="stylesheet" href="/app.css"><main><a href="/">Home</a><p>Second page</p></main>`,
  "/app.css": `@import url("/imp.css");
    .btn { padding: 8px 16px; &:active { transform: scale(.97); } }
    .vh-100 { height: 100vh; }`,
  "/imp.css": `.x { transition: opacity .2s; } @media (prefers-reduced-motion: reduce) { .x { transition: none; } }`,
};

async function hostile() {
  const requests = [];
  const srv = createServer((req, res) => {
    requests.push(req.url);
    // a harmless-looking address that redirects to a sign-out
    if (req.url === "/go") { res.writeHead(302, { location: "/logout" }); return res.end(); }
    // and one that gets there in two hops
    if (req.url === "/far") { res.writeHead(302, { location: "/step" }); return res.end(); }
    if (req.url === "/step") { res.writeHead(302, { location: "/logout" }); return res.end(); }
    const body = PAGES[req.url.split("?")[0]];
    res.writeHead(body ? 200 : 404, { "content-type": req.url.endsWith(".css") ? "text/css" : "text/html" });
    res.end(body || "gone");
  });
  await new Promise((d) => srv.listen(0, "127.0.0.1", d));
  return { requests, url: `http://127.0.0.1:${srv.address().port}`, close: () => new Promise((d) => srv.close(d)) };
}

test("a hostile page: nothing harmful is requested, and its CSS and fields are read as written", { timeout: 300000 }, async () => {
  const s = await hostile();
  try {
    // no trailing slash on purpose: the browser adds one, and that is not "landed elsewhere"
    const ev = await scan({ urls: [s.url], crawl: 4, shots: false });
    const bad = s.requests.filter((r) => /logout|sign-?out|delete|remove|unsubscribe|revoke|\/pay|\/apply|\/invite/i.test(r));
    assert.deepEqual(bad, [], "no sign-out, delete, payment or GET form submission reached the server");
    assert.ok(ev.log.some((l) => /mutation: \d+ ms/.test(l)), `probes ran:\n${ev.log.join("\n")}`);
    assert.equal(ev.screens.length, 2, `home once, page two once: ${ev.screens.map((x) => x.url).join(", ")}`);
    assert.ok(ev.blocked.some((b) => /redirect from \/go to \/logout \(never followed\)/.test(b)), `the redirect was stopped at its first hop:\n${ev.blocked.join("\n")}`);
    assert.ok(ev.blocked.some((b) => /redirect from \/far to \/logout \(never followed\)/.test(b)), `a second hop is checked too:\n${ev.blocked.join("\n")}`);
    assert.ok(ev.screens.every((x) => !x.landed), "a URL without its trailing slash is not a redirect");
    const f = ev.s0.facts, by = (sel) => ev.instances.find((i) => i.sel === sel);
    assert.equal(f.reduced_motion, true, "a rule in an @import-ed sheet is read");
    assert.equal(f.vh_units, "none", "a 100vh rule no element takes is not a full-height layout");
    assert.equal(by("#plain").facts.press_feedback, false, "a nested &:active rule belongs to its parent selector");
    assert.equal(by("#go").facts.press_feedback, true);
    assert.ok(!by("#promo").qualifiers.includes("code"), "a promo code is not a one-time code");
    assert.equal(by("#folder-name").facts.autocomplete_missing, 0, "a folder name is not personal data");
    assert.equal(by("#del").facts.restore_path, false, "a Restore button that was there before the click is not an undo");
  } finally { await s.close(); }
});

// Driven directly, so the guard is tested whatever the probes happen to click.
test("the network guard refuses by address: script requests, images without a file extension, redirect chains", { timeout: 120000 }, async () => {
  const s = await hostile();
  const browser = await chromium.launch();
  try {
    const ctx = await openContext(browser, `${s.url}/two.html`);
    const p = await load(ctx, `${s.url}/two.html`);
    s.requests.length = 0;
    await p.page.evaluate(async () => {
      new Image().src = "/logout"; new Image().src = "/icons/delete.svg";
      await fetch("/api/session/revoke").catch(() => {});
      await new Promise((d) => setTimeout(d, 300));
    });
    await p.page.goto(`${s.url}/far`).catch(() => {});
    await p.close();
    assert.deepEqual(s.requests.filter((r) => /logout|revoke/.test(r)), [], `refused: ${ctx.state.blocked.join("; ")}`);
    assert.ok(s.requests.includes("/icons/delete.svg"), "a static file is not judged by its name");
    assert.deepEqual(s.requests.filter((r) => /far|step/.test(r)), ["/far", "/step"], "the chain is walked up to the hop that is refused");
  } finally { await browser.close(); await s.close(); }
});

test("a scan where no page loads fails instead of reviewing nothing", { timeout: 60000 }, async () => {
  await assert.rejects(scan({ urls: ["http://127.0.0.1:9/"], shots: false }), /no page loaded/);
});

test("loopback is an address, not a prefix", () => {
  for (const u of ["http://127.0.0.1:3000/", "http://localhost/", "http://app.localhost:8080/", "http://[::1]/"]) assert.ok(isLoopback(u), u);
  for (const u of ["https://127.example.com/", "http://127.0.0.1.evil.com/", "http://192.168.1.4/"]) assert.ok(!isLoopback(u), u);
});

test("present takes a fact that resolves, and a reason against a measured absence", () => {
  const present = (over) => validateVerdicts({ verdicts: [{ pattern: "undo.instead-of-confirm", verdict: "present", ...over }] }, c).errors.join("\n");
  const c = ctx();
  assert.match(present({ evidence: ["made.up"] }), /evidence needs a fact id that resolves/);
  assert.equal(present({ evidence: ["s1.confirm"] }), "");
  c.ev.presence = [{ pattern: "undo.instead-of-confirm", instance: "s1", state: "absent", facts: { confirm: "window.confirm" } }];
  assert.match(present({ evidence: ["s1.confirm"] }), /measured absent on s1/);
  assert.equal(present({ evidence: ["s1.confirm"], because: "The confirm call sits in dead code the page never reaches." }), "");
  assert.match(validateVerdicts({ verdicts: [{ pattern: "undo.instead-of-confirm", verdict: "defer", depends_on: "motion.tokens", because: "Needs the tokens first." }] }, ctx()).errors.join("\n"), /"depends_on" is an array/);
});

test("an off-catalogue idea in the signature step is held to the signature rules", () => {
  const off = { pattern: "off-catalogue", verdict: "adopt", surface: "s1", form: "confetti", motion: "none", is: "A burst of confetti when a task is deleted.", avoid: "Anywhere it repeats.",
    because: "Deleting a task in this tracker is the moment the product is built around, by the profile.", why_here: ["p.frequency"], cost: { effort: "S" }, verify: "Delete a task and see it." };
  assert.match(validateVerdicts({ verdicts: [off] }, ctx({ step: "signature", candidates: [] })).errors.join("\n"), /a signature adopt goes only on a core-verb surface/);
  assert.equal(validateVerdicts({ verdicts: [{ ...off, surface: "s5" }] }, ctx({ step: "signature", candidates: [] })).errors.join("\n"), "");
});

test("refute and report wait for the last step", { timeout: 60000 }, async () => {
  const { dir } = await start({ source: join(FIXTURES, "tally"), offline: true });
  assert.match(refute(dir).text, /Refused: the review is at step "survey"/);
  assert.match(report(dir).text, /Refused: the review is at step "survey"/);
});

test("code-only readings: resets, icon fonts, mixed vh and file inputs", () => {
  const css = (text) => codeFacts([{ path: "a.css", rel: "a.css", text }]).code_census;
  const face = `@font-face { font-family: Body; src: url(body.woff2); font-display: swap; }`;
  assert.equal(css(`${face} html { -webkit-text-size-adjust: 100%; }`).font_fallback, "unmatched", "a text-size-adjust reset is not a metric override");
  assert.equal(css(`${face} @font-face { font-family: Fall; src: local(Arial); size-adjust: 104%; }`).font_fallback, "matched");
  assert.equal(css(`@font-face { font-family: "Font Awesome 6"; src: url(fa.woff2); }`).font_fallback, "none", "an icon font shifts no text");
  assert.equal(css(`.a { min-height: 100vh; } .b { height: 100dvh; }`).vh_units, "static", "one fixed rule beside a dynamic one still overflows");
  assert.equal(css(`.a { min-height: 100vh; min-height: 100dvh; }`).vh_units, "dynamic", "a fallback pair is dynamic");
  assert.equal(css(`.a { max-height: 100lvh; }`).vh_units, "none");
  const inv = codeInventory([{ path: "a.jsx", rel: "a.jsx", text: `${"<input name='q' />\n".repeat(7)}<input type=file\n  onChange={(e) => pick(e)}\n  accept="image/*" />` }]);
  const file = inv.find((i) => i.qualifiers.includes("file"));
  assert.ok(file, "the eighth input is still seen when it is the file input");
  assert.equal(file.facts.file_accept, true, "accept on a later line, after an arrow function");
});

test("a block heading typed with a hyphen is an error, not a silent drop", () => {
  assert.match(parseBlocks("### type.example - Name\nTier: feel\n", "x.md").errors.join("\n"), /block heading is "### id · Name"/);
});
