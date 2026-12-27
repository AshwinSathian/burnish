// `burnish mcp`: a stdio MCP server with no dependency, copied from loupe's lib/mcp.mjs. Newline-
// delimited JSON-RPC 2.0, dual-era: legacy clients open with `initialize`; modern clients (2026-07-28)
// send the version in each request's _meta and may call server/discover. stdout carries protocol
// only; logs go to stderr. Schemas are flat for runtimes that break on $ref and unions.
// Divergence from loupe: one `findings` object per step (burnish's submissions are per-step shapes),
// and no palette, page-source or compact/full detail switch.
import { createInterface } from "node:readline";
import { readFileSync, existsSync } from "node:fs";
import { join, resolve, basename } from "node:path";
import { start, step, refute, report } from "./review.mjs";
import { lookup, brief, blockText, lawsNamed, lawText } from "./patterns.mjs";
import { TRENDS } from "./redteam.mjs";

const VERSION = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version;
const MODERN = ["2026-07-28"], LEGACY = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const SUPPORTED = [...MODERN, ...LEGACY];
const V = "io.modelcontextprotocol/protocolVersion";
const INFO = { name: "burnish", version: VERSION };
const INSTRUCTIONS = "burnish proposes UI and UX upgrades judged for fit. Call review_start with the app's URL (and source folder if you have it). Each result is a packet: answer it with review_step, sending one JSON object as findings, exactly in the shape the packet shows. Refusals say what to fix; resend the whole packet. When the packet says Done, call review_refute, give its packet to a fresh subagent that has not seen your reasoning, record the verdicts with review_refute, then call review_report and show the user the report. Use lookup to read a full pattern block.";
const MAX_TEXT = 60000;

const S = (description, extra = {}) => ({ type: "string", description, ...extra });
const B = (description) => ({ type: "boolean", description });
const A = (description) => ({ type: "array", description, items: { type: "string" } });
const TOOLS = [
  { name: "review_start", description: "Start an upgrade review: scans the app's pages and code, then returns the first packet (survey).",
    inputSchema: { type: "object", properties: { urls: A("Page addresses of the running app"), source: S("Project folder to read"), crawl: { type: "number", description: "Screens to collect by following links (default 8, 0 off)" }, out: S("Optional folder for the review files"), states: B("Drive controls on localhost pages (default true)"), offline: B("Skip the scouting step"), storage: S("Optional Playwright storage state file (cookies, localStorage) to get past a first-run, setup or sign-in gate") } },
    annotations: { title: "Start an upgrade review", readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true } },
  { name: "review_step", description: "Answer the current packet with one JSON object in the shape it shows. Returns the next packet, or what to fix.",
    inputSchema: { type: "object", properties: { review: S("The review folder from review_start"), findings: { type: "object", description: "The step's submission, such as {\"step\": \"feel\", \"verdicts\": [...]}" } }, required: ["review", "findings"] },
    annotations: { title: "Answer a review packet", readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false } },
  { name: "review_refute", description: "Required after redteam: without verdicts, returns refute packets for a fresh agent; with verdicts, records them.",
    inputSchema: { type: "object", properties: { review: S("The review folder"), verdicts: { type: "object", description: "{\"verdicts\": [{\"proposal\": \"p1\", \"verdict\": \"stands|falls|unsure\", \"because\": \"…\"}]}" } }, required: ["review"] } },
  { name: "review_report", description: "Write report.md and roadmap.json once the review is done. Returns the report.",
    inputSchema: { type: "object", properties: { review: S("The review folder") }, required: ["review"] } },
  { name: "view_image", description: "Show a screenshot a packet listed, such as u1-desktop.png.",
    inputSchema: { type: "object", properties: { review: S("The review folder"), name: S("Screenshot name") }, required: ["review", "name"] } },
  { name: "lookup", description: "Read a full catalogue block by id, or search by words. A law's name (Hick, Fitts, Miller) returns what it says and where it stops.",
    inputSchema: { type: "object", properties: { query: S("A pattern id such as undo.instead-of-confirm, or words") }, required: ["query"] } },
  { name: "brief", description: "Before building UI, list the patterns worth weighing for these surface kinds or words, and the looks to keep out.",
    inputSchema: { type: "object", properties: { query: S("Surface kinds or words, such as \"form, table\"") }, required: ["query"] } },
];

class UserError extends Error {}
const reviewDir = (r) => {
  const dir = resolve(String(r || ""));
  if (!r || !existsSync(join(dir, "state.json"))) throw new UserError(`No review at ${r}. Pass the folder review_start returned.`);
  return dir;
};
const asJSON = (x) => (typeof x === "string" ? x : JSON.stringify(x ?? {}));

export function serve({ input = process.stdin, output = process.stdout, log = (m) => process.stderr.write(`burnish mcp: ${m}\n`) } = {}) {
  const inflight = new Set(), cancelled = new Set();
  const send = (m) => output.write(JSON.stringify(m) + "\n");
  const reply = (id, result) => { if (!cancelled.has(id)) send({ jsonrpc: "2.0", id, result }); cancelled.delete(id); };
  const fail = (id, code, message, data) => send({ jsonrpc: "2.0", id, error: { code, message, ...(data ? { data } : {}) } });
  const text = (t, isError = false) => ({ resultType: "complete", content: [{ type: "text", text: t.length > MAX_TEXT ? `${t.slice(0, MAX_TEXT)}\n… (clipped; the full text is in the review folder)` : t }], isError });

  async function call(name, a) {
    if (name === "review_start") {
      const r = await start({ urls: a.urls || [], source: a.source, crawl: a.crawl ?? 8, out: a.out, states: a.states !== false, offline: a.offline === true, storage: a.storage });
      return text(r.text);
    }
    if (name === "review_step") { const r = await step(reviewDir(a.review), asJSON(a.findings)); return text(r.text, !r.ok); }
    if (name === "review_refute") { const r = refute(reviewDir(a.review), a.verdicts ? asJSON(a.verdicts) : undefined); return text(r.text, !r.ok); }
    if (name === "review_report") { const r = report(reviewDir(a.review)); return text(r.text, r.ok === false); }
    if (name === "view_image") {
      const n = basename(String(a.name || ""));
      if (!/^u\d+-(desktop|mobile)\.png$/.test(n)) throw new UserError("name is a screenshot the packet listed, such as u1-desktop.png");
      const p = join(reviewDir(a.review), n);
      if (!existsSync(p)) throw new UserError(`${n} does not exist in that review`);
      return { resultType: "complete", content: [{ type: "image", data: readFileSync(p).toString("base64"), mimeType: "image/png" }, { type: "text", text: n }] };
    }
    if (name === "lookup") { const r = lookup(String(a.query || "")), laws = lawsNamed(String(a.query || "")); return text(r.length || laws.length ? [...laws.map(lawText), ...r.map(blockText)].join("\n\n") : "No block matches."); }
    if (name === "brief") { const r = brief(String(a.query || "")); return text(r.length ? r.map((b) => `- ${b.id} · ${b.name} [${b.tier} · ${b.grade}]: ${b.fields.Is}`).join("\n") + `\n\nLooks to keep out unless something in this product asks for them:\n${TRENDS.map((t) => `- ${t.look}: ${t.why}`).join("\n")}` : "No block matches."); }
  }

  async function onMessage(m) {
    if (!m || m.jsonrpc !== "2.0" || typeof m.method !== "string") { if (m && m.id !== undefined && !("result" in m || "error" in m)) fail(m.id ?? null, -32600, "Invalid request"); return; }
    const isRequest = m.id !== undefined && m.id !== null;
    if (!isRequest) { if (m.method === "notifications/cancelled" && m.params?.requestId !== undefined) cancelled.add(m.params.requestId); return; }
    const p = m.params || {}, meta = p._meta || {};
    if (meta[V] && !SUPPORTED.includes(meta[V])) return fail(m.id, -32022, "Unsupported protocol version", { supported: SUPPORTED, requested: meta[V] });
    switch (m.method) {
      case "initialize": return reply(m.id, { protocolVersion: LEGACY.includes(p.protocolVersion) ? p.protocolVersion : LEGACY[0], capabilities: { tools: {} }, serverInfo: INFO, instructions: INSTRUCTIONS });
      case "server/discover": return reply(m.id, { resultType: "complete", supportedVersions: SUPPORTED, capabilities: { tools: {} }, _meta: { "io.modelcontextprotocol/serverInfo": INFO }, instructions: INSTRUCTIONS });
      case "ping": return reply(m.id, {});
      case "tools/list": return reply(m.id, { resultType: "complete", tools: TOOLS });
      case "tools/call": {
        if (!TOOLS.some((t) => t.name === p.name)) return fail(m.id, -32602, `Unknown tool: ${p.name}. Tools: ${TOOLS.map((t) => t.name).join(", ")}`);
        let args = p.arguments || {};
        if (typeof args === "string") try { args = JSON.parse(args); } catch { args = {}; }
        try { return reply(m.id, await call(p.name, args)); }
        catch (e) {
          if (e instanceof UserError) return reply(m.id, text(e.message, true));
          log(e.stack || e.message);
          return reply(m.id, text(`burnish hit an internal error: ${e.message}. Try again; if it repeats, report it with the review folder.`, true));
        }
      }
      default: return fail(m.id, -32601, `Method not found: ${m.method}`);
    }
  }

  return new Promise((done) => {
    const rl = createInterface({ input, crlfDelay: Infinity });
    rl.on("line", (line) => {
      if (!line.trim()) return;
      let m;
      try { m = JSON.parse(line); } catch { return fail(null, -32700, "Parse error"); }
      if (Array.isArray(m)) return fail(null, -32600, "Batches are not supported");
      const job = onMessage(m).catch((e) => { log(e.stack || e.message); if (m.id != null) fail(m.id, -32603, "Internal error"); }).finally(() => inflight.delete(job));
      inflight.add(job);
    });
    rl.on("close", async () => { await Promise.allSettled([...inflight]); done(); });
  });
}
