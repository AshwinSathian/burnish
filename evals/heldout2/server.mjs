// Heating engineer field app: static pages from public/ and an in-memory JSON API.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css" };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const CHECKS = ["Gas tightness test", "Burner pressure", "Flue integrity", "Flue gas analysis", "Safety devices", "Condensate trap"];

function seed() {
  const labels = [
    { key: "service", name: "Annual service", color: "#1f6f5c" },
    { key: "breakdown", name: "Breakdown", color: "#b3261e" },
    { key: "install", name: "Install", color: "#3b4fa8" },
    { key: "warranty", name: "Warranty", color: "#f2c94c" },
    { key: "landlord", name: "Landlord cert", color: "#9fd8cb" },
  ];
  const people = [
    ["Margaret Doyle", "14 Orchard Rise, Hebden", "Worcester Greenstar 30i", "service", "08:00", "Side gate is unlocked. Dog is friendly but will try to follow you into the airing cupboard, so close the door behind you."],
    ["Ravi Chandran", "Flat 3, 22 Mill Street, Hebden", "Vaillant ecoTEC plus 832", "breakdown", "09:30", "No hot water since Sunday. Pressure gauge reads zero according to the tenant. Boiler is in the kitchen wall unit above the sink."],
    ["The Larches Care Home", "Larch Lane, Mytholm", "Ideal Evomax 2 80kW (x2)", "landlord", "11:00", "Sign in at reception and wear a visitor badge. Plant room key is held by the duty manager, extension 204."],
    ["Owen Hartley", "7 Bridge End, Charlestown", "Baxi 800 Combi 2", "warranty", "13:30", "Installed by us in March. Customer reports intermittent F1 fault in the mornings. Bring a spare PCB in case."],
    ["Sunita & Paul Webb", "The Old Forge, Heptonstall", "Viessmann Vitodens 100-W", "install", "15:00", "Second day of the system boiler swap. Cylinder already in place; finish pipework, fill, commission and run through controls with the customer."],
    ["Kath Brennan", "41 Albert Road, Hebden", "Glow-worm Energy 25c", "service", "16:30", "Elderly customer, please ring the doorbell and wait. She takes a minute to get to the door."],
  ];
  const jobs = people.map(([customer, address, appliance, label, time, notes], i) => ({
    id: 4180 + i, customer, address, appliance, label, time, notes,
    phone: `01422 84${String(1000 + i * 137).slice(-4)}`,
    status: i === 0 ? "Done" : "Scheduled",
    checks: Object.fromEntries(CHECKS.map((c) => [c, i === 0])),
    parts: i === 1 ? [{ code: "VA-0020135", name: "Pressure sensor" }] : i === 3 ? [{ code: "BX-7212345", name: "Main PCB" }, { code: "BX-5114068", name: "Flame sensing electrode" }] : [{ code: "UN-FIB10", name: "Fibre washers (bag of 10)" }, { code: "UN-INH1L", name: "System inhibitor 1L" }],
    messages: [
      { from: "Office", at: "07:12", text: `Morning. ${customer} confirmed for ${time}.` },
      ...(i === 1 ? [
        { from: "Office", at: "07:40", text: "Tenant says the landlord topped up the pressure last night but it dropped again." },
        { from: "You", at: "07:44", text: "Thanks. Could be the PRV letting by. I'll bring a spare." },
        { from: "Office", at: "07:46", text: "Landlord is happy for you to go up to £180 without calling." },
        { from: "Office", at: "08:15", text: "Tenant will be in until 12. Parking is on the street, permit in the window." },
        { from: "You", at: "08:16", text: "Great, see you after the first job." },
        { from: "Office", at: "08:51", text: "Also check the filling loop has been disconnected, the landlord left it on last time." },
      ] : []),
    ],
    history: [`${2025 - (i % 3)}-0${(i % 8) + 1}-1${i}`, `${2024 - (i % 2)}-1${i % 3}-0${i + 2}`],
  }));
  const parts = [
    ["VA-0020135", "Pressure sensor (Vaillant)", 1, 2], ["BX-7212345", "Main PCB (Baxi 800)", 1, 1], ["BX-5114068", "Flame sensing electrode", 0, 2],
    ["WB-87161066", "Diverter valve cartridge", 2, 2], ["UN-PRV15", "Pressure relief valve 15mm", 3, 2], ["UN-FL22", "Filling loop, braided", 4, 2],
    ["UN-TRV15", "TRV body 15mm", 6, 4], ["UN-INH1L", "System inhibitor 1L", 2, 4], ["UN-CLN1L", "System cleaner 1L", 5, 3],
    ["UN-FIB10", "Fibre washers (bag of 10)", 9, 5], ["IN-176069", "Ignition lead", 1, 1], ["WB-87161463", "Fan assembly", 0, 1],
    ["UN-CT22", "Condensate trap seal kit", 3, 2], ["UN-PTFE", "PTFE tape", 12, 6], ["UN-EXP8", "Expansion vessel 8L", 1, 1],
    ["GW-2000801", "Gas valve (Glow-worm)", 1, 1], ["UN-MAGF", "Magnetic filter 22mm", 2, 2], ["UN-COMP15", "Compression olives 15mm", 30, 20],
  ].map(([code, name, qty, min]) => ({ code, name, qty, min }));
  const days = [];
  for (let d = 1; d <= 19; d++) {
    const dow = new Date(Date.UTC(2026, 11, d)).getUTCDay();
    if (dow === 0 || dow === 6) continue;
    days.push({ date: `2026-12-${String(d).padStart(2, "0")}`, jobs: 3 + ((d * 7) % 4), hours: 7 + ((d * 3) % 5) * 0.5, miles: 18 + ((d * 11) % 40) });
  }
  return { labels, jobs, parts, days, restocks: [], exports: new Map(), nextExport: 1 };
}

export function makeServer(root = fileURLToPath(new URL(".", import.meta.url))) {
  const db = seed();
  const job = (id) => db.jobs.find((j) => j.id === id);
  const summary = ({ id, customer, address, label, time, status }) => ({ id, customer, address, label, time, status });
  const now = () => new Date().toTimeString().slice(0, 5);

  function exportState(e) {
    const elapsed = Date.now() - e.started;
    const done = Math.min(e.total, Math.floor((elapsed / e.duration) * e.total));
    if (done < e.total) return { id: e.id, status: "running", done, total: e.total };
    return { id: e.id, status: "ready", done, total: e.total, file: `/api/exports/${e.id}/file` };
  }

  async function api(req, path, body, q) {
    const m = req.method;
    let x;
    if (m === "GET" && path === "/api/labels") { await wait(150); return [200, db.labels]; }
    if (m === "GET" && path === "/api/weather") { await wait(300); return [503, { error: "forecast provider timed out" }]; }
    if (m === "GET" && path === "/api/jobs") { await wait(400); return [200, { engineer: "Dan Fletcher", date: "2026-12-21", jobs: db.jobs.map(summary) }]; }
    if (m === "GET" && (x = path.match(/^\/api\/jobs\/(\d+)$/))) {
      await wait(500);
      const j = job(+x[1]);
      return j ? [200, j] : [404, { error: "Job not found." }];
    }
    if (m === "POST" && (x = path.match(/^\/api\/jobs\/(\d+)\/checks$/))) {
      const j = job(+x[1]);
      if (!j || !(body.check in j.checks)) return [404, { error: "Unknown check." }];
      j.checks[body.check] = !!body.done;
      return [200, j.checks];
    }
    if (m === "POST" && (x = path.match(/^\/api\/jobs\/(\d+)\/messages$/))) {
      await wait(600);
      const j = job(+x[1]);
      const text = String(body.text || "").trim();
      if (!j) return [404, { error: "Job not found." }];
      if (!text) return [422, { error: "Message is empty." }];
      const msg = { from: "You", at: now(), text };
      j.messages.push(msg);
      return [201, msg];
    }
    if (m === "GET" && (x = path.match(/^\/api\/jobs\/(\d+)\/readings$/))) {
      await wait(200 + Math.random() * 900);
      const since = +(q.get("since") || 0);
      if (since >= 24) return [200, { readings: [], finished: true }];
      const n = Math.min(24 - since, [0, 1, 3, 4][Math.floor(Math.random() * 4)]);
      const readings = Array.from({ length: n }, (_, k) => {
        const i = since + k;
        const co = 8 + ((i * 7) % 9), co2 = (8.9 + ((i * 3) % 5) / 10).toFixed(1);
        return { i, at: new Date(Date.now() - (n - k) * 400).toTimeString().slice(0, 8), text: `CO ${co} ppm  CO2 ${co2}%  ratio ${(co / (co2 * 10000)).toFixed(4)}` };
      });
      return [200, { readings, finished: since + n >= 24 }];
    }
    if (m === "POST" && (x = path.match(/^\/api\/jobs\/(\d+)\/complete$/))) {
      await wait(1100);
      const j = job(+x[1]);
      if (!j) return [404, { error: "Job not found." }];
      const open = Object.entries(j.checks).filter(([, v]) => !v).map(([k]) => k);
      if (open.length) return [409, { error: `Finish these checks first: ${open.join(", ")}.` }];
      j.status = "Done";
      return [200, summary(j)];
    }
    if (m === "GET" && path === "/api/stock") { await wait(1800); return [200, { van: "VN21 KHT", parts: db.parts }]; }
    if (m === "POST" && path === "/api/restock") {
      await wait(1200);
      const p = db.parts.find((y) => y.code === String(body.code || "").trim().toUpperCase());
      const qty = Number(body.qty);
      if (!p) return [404, { error: "No part with that code on the van list." }];
      if (!Number.isInteger(qty) || qty < 1 || qty > 50) return [422, { error: "Quantity must be a whole number from 1 to 50." }];
      const r = { id: db.restocks.length + 1, code: p.code, name: p.name, qty, note: String(body.note || ""), at: now() };
      db.restocks.unshift(r);
      return [201, r];
    }
    if (m === "GET" && path === "/api/restock") return [200, db.restocks];
    if (m === "GET" && path === "/api/timesheet") {
      await wait(350);
      const days = db.days;
      const sum = (k) => days.reduce((a, d) => a + d[k], 0);
      return [200, { month: "2026-12", days, totals: { hours: sum("hours"), jobs: sum("jobs"), miles: sum("miles") } }];
    }
    if (m === "POST" && path === "/api/exports") {
      await wait(400);
      const e = { id: db.nextExport++, kind: body.kind === "jobsheets" ? "jobsheets" : "timesheet", started: Date.now(), duration: 24000, total: body.kind === "jobsheets" ? 62 : 14 };
      db.exports.set(e.id, e);
      return [202, exportState(e)];
    }
    if (m === "GET" && (x = path.match(/^\/api\/exports\/(\d+)$/))) {
      const e = db.exports.get(+x[1]);
      return e ? [200, exportState(e)] : [404, { error: "Export not found." }];
    }
    if (m === "GET" && (x = path.match(/^\/api\/exports\/(\d+)\/file$/))) {
      const e = db.exports.get(+x[1]);
      if (!e || exportState(e).status !== "ready") return [404, { error: "Export not ready." }];
      return [200, "date,jobs,hours,miles\n" + db.days.map((d) => `${d.date},${d.jobs},${d.hours},${d.miles}`).join("\n") + "\n", "text/csv"];
    }
    return [404, { error: "Not found" }];
  }

  return createServer(async (req, res) => {
    const url = new URL("http://x" + req.url);
    const path = url.pathname;
    if (path.startsWith("/api/")) {
      let raw = "";
      for await (const c of req) raw += c;
      let body = {};
      try { body = raw ? JSON.parse(raw) : {}; } catch { res.writeHead(400); return res.end(); }
      const [status, out, type] = await api(req, path, body, url.searchParams);
      res.writeHead(status, { "content-type": type || "application/json" });
      return res.end(out == null ? "" : type ? out : JSON.stringify(out));
    }
    const file = path === "/" ? "index.html" : path.slice(1);
    if (!/^[\w.-]+$/.test(file)) { res.writeHead(404); return res.end(); }
    try {
      const data = await readFile(join(root, "public", file));
      res.writeHead(200, { "content-type": TYPES[file.slice(file.lastIndexOf("."))] || "application/octet-stream" });
      res.end(data);
    } catch { res.writeHead(404); res.end(); }
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) makeServer().listen(+(process.argv[2] || 4831), "127.0.0.1");
