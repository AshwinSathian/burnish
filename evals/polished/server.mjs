// tally: a small task and project tool, served with a fake API. Data lives in memory per process.
// node server.mjs [port] [--root <dir>]   (root defaults to this folder; mutation runs serve a copy)
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname } from "node:path";
import { fileURLToPath } from "node:url";

const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".json": "application/json", ".webmanifest": "application/manifest+json" };
const DAY = 86400000;
const HOUR = 3600000;

export function makeServer(root = fileURLToPath(new URL(".", import.meta.url))) {
  let tasks = [
    { id: 1, title: "Draft the Q3 plan", project: "Planning", hours: 3.5, done: false },
    { id: 2, title: "Review onboarding copy", project: "Website", hours: 1.25, done: false },
    { id: 3, title: "Fix invoice rounding", project: "Billing", hours: 6, done: true },
    { id: 4, title: "Call the venue", project: "Offsite", hours: 0.5, done: false },
  ];
  let next = 5;
  const now = Date.now();
  const activity = [
    { text: 'Ana closed "Fix invoice rounding".', at: now - 0.4 * HOUR },
    { text: 'Ben added "Call the venue".', at: now - 2 * HOUR },
    { text: 'Chi moved "Review onboarding copy" to Website.', at: now - 5 * HOUR },
    { text: "Dev renamed Q3 plan.", at: now - 1.2 * DAY },
    { text: 'Ana reopened "Draft the Q3 plan".', at: now - 2 * DAY },
    { text: "Ben archived 3 tasks.", at: now - 3 * DAY },
    { text: "Chi commented on Billing.", at: now - 6 * DAY },
  ];
  let settings = { name: "", email: "", phone: "", charKeys: true };
  const projects = Array.from({ length: 30 }, (_, i) => ({ id: i + 1, name: `Project ${String(i + 1).padStart(2, "0")}`, owner: ["Ana", "Ben", "Chi", "Dev"][i % 4], hours: ((i * 7.3) % 41).toFixed(1), cost: ((i * 913.37) % 12000).toFixed(2) }));
  const json = (res, code, body) => { res.writeHead(code, { "content-type": "application/json" }); res.end(JSON.stringify(body)); };
  const body = (req) => new Promise((ok) => { let s = ""; req.on("data", (c) => (s += c)); req.on("end", () => { try { ok(JSON.parse(s || "{}")); } catch { ok({}); } }); });

  return createServer(async (req, res) => {
    const url = new URL(req.url, "http://x");
    const p = url.pathname;
    if (p === "/api/tasks" && req.method === "GET") { tasks = tasks.filter((t) => !t.deleted || Date.now() - t.deletedAt < 30 * DAY); return json(res, 200, tasks); }
    if (p === "/api/tasks" && req.method === "POST") { const b = await body(req); const t = { id: next++, title: String(b.title || "Untitled"), project: "Inbox", hours: 0, done: false }; tasks.push(t); return json(res, 201, t); }
    const m = /^\/api\/tasks\/(\d+)(\/restore)?$/.exec(p);
    if (m && req.method === "DELETE") { const t = tasks.find((x) => x.id === +m[1]); if (t) { t.deleted = true; t.deletedAt = Date.now(); } return json(res, 200, { ok: true }); }
    if (m && m[2] && req.method === "POST") { const t = tasks.find((x) => x.id === +m[1]); if (t) { delete t.deleted; delete t.deletedAt; } return json(res, 200, t || {}); }
    if (m && req.method === "PATCH") { const b = await body(req); const t = tasks.find((x) => x.id === +m[1]); Object.assign(t || {}, b); return json(res, 200, t || {}); }
    if (p === "/api/activity") return json(res, 200, activity);
    if (p === "/api/projects") return json(res, 200, projects);
    if (p === "/api/settings" && req.method === "GET") return json(res, 200, settings);
    if (p === "/api/settings" && req.method === "PUT") { const { code, ...b } = await body(req); settings = { ...settings, ...b }; return json(res, 200, { ok: true }); }
    if (p === "/api/export") {
      res.writeHead(200, { "content-type": "application/json", "content-disposition": `attachment; filename="tally-export-${new Date().toISOString().slice(0, 10)}.json"` });
      return res.end(JSON.stringify({ exportedAt: new Date().toISOString(), profile: settings, tasks: tasks.map(({ deletedAt, ...t }) => ({ ...t, ...(deletedAt && { deletedAt: new Date(deletedAt).toISOString() }) })) }, null, 2));
    }
    if (p === "/api/ask") {
      res.writeHead(200, { "content-type": "text/event-stream", "cache-control": "no-cache" });
      const q = (url.searchParams.get("q") || "").toLowerCase();
      const open = tasks.filter((t) => !t.done && !t.deleted);
      const answer = /left|how many/.test(q) ? `${open.length} tasks are open, with ${open.reduce((s, t) => s + t.hours, 0)} hours left.`
        : /which|still/.test(q) ? `Still open: ${open.map((t) => t.title).join(", ")}.`
        : "Three tasks are open. The invoice fix took longest, at six hours.";
      const words = answer.split(" ");
      let i = 0;
      const t = setInterval(() => { if (i >= words.length) { res.write("event: done\ndata: \n\n"); clearInterval(t); return res.end(); } res.write(`data: ${words[i++]} \n\n`); }, 120);
      req.on("close", () => clearInterval(t));
      return;
    }
    const file = p === "/" ? "/index.html" : p;
    try {
      const data = await readFile(join(root, "public", file));
      res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream" });
      res.end(data);
    } catch { res.writeHead(404, { "content-type": "text/plain" }); res.end("Not found"); }
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.argv[2] || 4810);
  const r = process.argv.indexOf("--root");
  makeServer(r > 0 ? process.argv[r + 1] : undefined).listen(port, "127.0.0.1", () => console.log(`tally on http://127.0.0.1:${port}/`));
}
