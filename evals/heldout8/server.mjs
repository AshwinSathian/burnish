// Bicycle repair workshop counter: static pages from public/ and an in-memory JSON API.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".webmanifest": "application/manifest+json",
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function seed() {
  const customers = ["Nadia Farouk", "Ben Aldridge", "Chloe Ward", "Sam Okoro", "Ingrid Holm", "Rafael Duarte", "Megan Price", "Kwame Asante", "Lucy Tran", "Dev Patel", "Fiona Grant", "Oscar Lindgren"];
  const bikes = ["Brompton M6L", "Trek FX 3", "Specialized Allez", "Raleigh Pioneer", "Cube Kathmandu", "Genesis Croix de Fer", "Giant Escape 2", "Boardman MTB 8.6", "Dawes Galaxy", "Ribble CGR AL", "Tern GSD", "Carrera Subway"];
  const work = ["Full service", "Puncture and tube", "Gear indexing", "Brake bleed", "Wheel true", "Chain and cassette", "Headset service", "Bottom bracket", "Spoke replacement", "Safety check"];
  const statuses = ["Booked in", "In the stand", "Waiting on parts", "Ready to collect", "In the stand", "Booked in"];
  const partsPool = [
    { sku: "CH-11S", name: "Chain, 11-speed", price: 32 },
    { sku: "CS-1132", name: "Cassette 11-32", price: 54 },
    { sku: "TB-700", name: "Inner tube 700x28", price: 7 },
    { sku: "BP-RES", name: "Brake pads, resin", price: 14 },
    { sku: "CB-GR", name: "Gear cable and outer", price: 12 },
    { sku: "SP-292", name: "Spoke 292 mm", price: 2.5 },
    { sku: "BB-BSA", name: "Bottom bracket BSA", price: 28 },
    { sku: "HS-ZS", name: "Headset bearings", price: 22 },
  ];
  const jobs = [];
  for (let i = 0; i < 24; i++) {
    const id = 1040 + i;
    const parts = [partsPool[i % 8], partsPool[(i * 3 + 1) % 8]].slice(0, 1 + (i % 2)).map((p, k) => ({ id: k + 1, ...p, qty: 1 }));
    jobs.push({
      id,
      customer: customers[i % 12],
      phone: `07700 900${String(200 + i * 7)}`,
      bike: bikes[(i * 5) % 12],
      work: work[i % 10],
      status: statuses[i % 6],
      bookedIn: `2026-12-${String(8 + (i % 13)).padStart(2, "0")}`,
      promised: `2026-12-${String(14 + (i % 12)).padStart(2, "0")}`,
      labour: 25 + (i % 4) * 15,
      notes: i % 3 === 0 ? "Customer asked for a call before any extra work over £20." : "",
      parts,
      nextPart: parts.length + 1,
      unread: [1041, 1044, 1049, 1052, 1057].includes(id) ? 1 : 0,
    });
  }
  const messages = {};
  for (const j of jobs) {
    messages[j.id] = [
      { id: 1, from: "shop", text: `Hi ${j.customer.split(" ")[0]}, your ${j.bike} is booked in for ${j.work.toLowerCase()}. We'll text when it's ready.`, at: `${j.bookedIn}T09:12` },
    ];
    if (j.unread) messages[j.id].push({ id: 2, from: "customer", text: "Thanks. Could you also have a look at the back brake? It squeals in the wet.", at: "2026-12-21T08:40" });
  }
  const activity = [
    { id: 1, at: "08:02", text: "Job 1046 booked in: Genesis Croix de Fer, gear indexing" },
    { id: 2, at: "08:15", text: "Job 1043 marked ready to collect" },
    { id: 3, at: "08:31", text: "Parts order 7781 delivered: 4 items" },
    { id: 4, at: "08:40", text: "Nadia Farouk replied on job 1041" },
    { id: 5, at: "08:58", text: "Job 1050 moved to the stand" },
  ];
  return { jobs, messages, activity, nextJob: 1064, nextActivity: 6, takingsWeek: 1864, collectedToday: 4, settings: null };
}

const LIVE = [
  "Job 1048 moved to the stand",
  "Walk-in: puncture repair quoted at £15",
  "Megan Price collected job 1046",
  "Parts order 7790 shipped by supplier",
  "Job 1055 marked waiting on parts",
  "Ben Aldridge called about job 1053",
];

export function makeServer(root = fileURLToPath(new URL(".", import.meta.url))) {
  const db = seed();
  const started = Date.now();
  const job = (id) => db.jobs.find((j) => j.id === id);
  const brief = (j) => ({ id: j.id, customer: j.customer, bike: j.bike, work: j.work, status: j.status, promised: j.promised, unread: j.unread });
  const log = (text) => {
    const d = new Date();
    db.activity.push({ id: db.nextActivity++, at: d.toTimeString().slice(0, 5), text });
  };
  // A new workshop event every 20 s, so the feed moves while the page is open.
  function tick() {
    const due = Math.floor((Date.now() - started) / 20000);
    while (db.activity.length - 5 < due) log(LIVE[(db.activity.length - 5) % LIVE.length]);
  }

  function assistant(q) {
    const text = String(q || "").trim();
    const lower = text.toLowerCase();
    const num = +(text.match(/\b(10[4-9]\d)\b/) || [])[1];
    const steps = [];
    const reasoning = [];
    let answer = "";
    let target = num ? job(num) : null;
    if (!target && /ready|collect/.test(lower)) target = null;
    if (num && !target) {
      reasoning.push(`The person asked about job ${num}. I should look it up before saying anything about it.`);
      steps.push({ tool: "lookup_job", args: { id: num }, result: { error: "No job with that number" } });
      reasoning.push("The lookup found nothing, so the number is probably mistyped. I'll say so rather than guess.");
      return { reasoning: reasoning.join(" "), steps, answer: `I couldn't find job ${num}. Job numbers this month run from 1040 to ${db.nextJob - 1}.`, followups: ["Which jobs are ready to collect?"] };
    }
    if (target) {
      reasoning.push(`The question mentions job ${target.id}. I need its current status, the bike, and the parts on it before I can answer.`);
      steps.push({ tool: "lookup_job", args: { id: target.id }, result: brief(target) });
      reasoning.push(`It's a ${target.bike} in for ${target.work.toLowerCase()}, currently "${target.status}", promised for ${target.promised}.`);
      if (/stock|part|chain|cassette|pad|tube|order/.test(lower) || target.status === "Waiting on parts") {
        reasoning.push("Parts might be holding it up, so I'll check the supplier's stock for each part on the job.");
        const res = target.parts.map((p) => ({ sku: p.sku, name: p.name, inStock: p.sku.charCodeAt(1) % 2 === 0 ? 6 : 0, eta: p.sku.charCodeAt(1) % 2 === 0 ? "next day" : "5 working days" }));
        steps.push({ tool: "check_stock", args: { skus: target.parts.map((p) => p.sku) }, result: res });
        const short = res.filter((r) => !r.inStock);
        reasoning.push(short.length ? `${short.map((s) => s.name).join(", ")} is out of stock with a ${short[0].eta} lead time. That pushes the date.` : "Everything is in stock for next-day delivery.");
      }
      if (/draft|message|text|tell|update/.test(lower)) {
        reasoning.push("They want a message to the customer. Keep it short, give the status and a realistic date, and don't promise anything the stock check doesn't support.");
        const draft = `Hi ${target.customer.split(" ")[0]}, quick update on your ${target.bike}: it's ${target.status.toLowerCase()} and we expect to have it ready by ${target.promised}. Any questions, just reply here.`;
        steps.push({ tool: "draft_message", args: { job: target.id, tone: "friendly" }, result: { draft } });
        answer = `Here's a draft for ${target.customer}:\n\n"${draft}"\n\nIt isn't sent. Open job ${target.id} to send it or change it first.`;
      }
      if (/note|file|log|record/.test(lower)) {
        const note = (text.includes(":") ? text.slice(text.indexOf(":") + 1) : text.replace(/.*?\b(note|log|record|file)\b( that| this)?\s*/i, "")).trim() || "Checked by assistant.";
        reasoning.push("They asked me to file a note on the job. I'll add it to the job notes exactly as written.");
        target.notes = (target.notes ? target.notes + "\n" : "") + note;
        steps.push({ tool: "file_note", args: { job: target.id, note }, result: { saved: true } });
        answer = (answer ? answer + "\n\n" : "") + `I've added the note to job ${target.id}.`;
      }
      if (!answer) answer = `Job ${target.id} is a ${target.bike} for ${target.customer}, in for ${target.work.toLowerCase()}. It's ${target.status.toLowerCase()}, promised for ${target.promised}.`;
      return { reasoning: reasoning.join(" "), steps, answer, followups: [`Draft an update for job ${target.id}`, `Check stock for job ${target.id}`] };
    }
    reasoning.push("No job number in the question, so I'll work from the whole board.");
    const filter = /wait|part/.test(lower) ? "Waiting on parts" : /stand|progress/.test(lower) ? "In the stand" : "Ready to collect";
    reasoning.push(`The closest reading is a question about jobs that are "${filter}". I'll list them, then pick out anything past its promised date.`);
    const list = db.jobs.filter((j) => j.status === filter).map(brief);
    steps.push({ tool: "search_jobs", args: { status: filter }, result: list });
    const late = list.filter((j) => j.promised < "2026-12-21");
    reasoning.push(late.length ? `${late.length} of them are past the promised date, which is worth flagging.` : "None are past the promised date.");
    answer = `${list.length} jobs are ${filter.toLowerCase()}:\n` + list.map((j) => `• ${j.id} ${j.customer}, ${j.bike}`).join("\n") + (late.length ? `\n\n${late.length} are past the promised date: ${late.map((j) => j.id).join(", ")}.` : "");
    return { reasoning: reasoning.join(" "), steps, answer, followups: list.length ? [`Draft an update for job ${list[0].id}`, "Which jobs are waiting on parts?"] : ["Which jobs are in the stand?"] };
  }

  async function api(req, path, body, query) {
    const m = req.method;
    let x;
    if (m === "GET" && path === "/api/summary") {
      await wait(450);
      const open = db.jobs.filter((j) => j.status !== "Collected");
      return [200, {
        bikesIn: open.length,
        ready: db.jobs.filter((j) => j.status === "Ready to collect").length,
        takings: db.takingsWeek,
        turnaround: 3.4,
        collectedToday: db.collectedToday,
      }];
    }
    if (m === "GET" && path === "/api/activity") {
      await wait(250);
      tick();
      const since = +(query.get("since") || 0);
      return [200, db.activity.filter((a) => a.id > since).slice(-30)];
    }
    if (m === "GET" && path === "/api/inbox") {
      return [200, { unread: db.jobs.reduce((n, j) => n + j.unread, 0) }];
    }
    if (m === "GET" && path === "/api/jobs") {
      await wait(500);
      const s = query.get("status");
      const q = (query.get("q") || "").toLowerCase();
      return [200, db.jobs.filter((j) => j.status !== "Collected" && (!s || j.status === s) && (!q || `${j.id} ${j.customer} ${j.bike}`.toLowerCase().includes(q))).map(brief)];
    }
    if (m === "POST" && path === "/api/jobs") {
      await wait(700);
      const { customer, phone, bike, work } = body;
      if (!customer || !bike || !work) return [422, { error: "Customer, bike and work are required." }];
      const j = { id: db.nextJob++, customer, phone: phone || "", bike, work, status: "Booked in", bookedIn: "2026-12-21", promised: "2026-12-24", labour: 25, notes: "", parts: [], nextPart: 1, unread: 0 };
      db.jobs.unshift(j);
      db.messages[j.id] = [];
      log(`Job ${j.id} booked in: ${bike}, ${work.toLowerCase()}`);
      return [201, brief(j)];
    }
    if (m === "GET" && (x = path.match(/^\/api\/jobs\/(\d+)$/))) {
      await wait(300);
      const j = job(+x[1]);
      if (!j) return [404, { error: "No job with that number." }];
      j.unread = 0;
      const { nextPart, ...out } = j;
      return [200, out];
    }
    if (m === "GET" && (x = path.match(/^\/api\/jobs\/(\d+)\/messages$/))) {
      await wait(400);
      const list = db.messages[+x[1]];
      return list ? [200, list] : [404, { error: "No job with that number." }];
    }
    if (m === "POST" && (x = path.match(/^\/api\/jobs\/(\d+)\/messages$/))) {
      await wait(500);
      const list = db.messages[+x[1]];
      const text = String(body.text || "").trim();
      if (!list) return [404, { error: "No job with that number." }];
      if (!text) return [422, { error: "Write a message first." }];
      const msg = { id: list.length + 1, from: "shop", text, at: new Date().toLocaleString("sv-SE").slice(0, 16).replace(" ", "T") };
      list.push(msg);
      return [201, msg];
    }
    if (m === "POST" && (x = path.match(/^\/api\/jobs\/(\d+)\/status$/))) {
      const j = job(+x[1]);
      if (!j) return [404, { error: "No job with that number." }];
      j.status = String(body.status || j.status);
      log(`Job ${j.id} marked ${j.status.toLowerCase()}`);
      return [200, brief(j)];
    }
    if (m === "POST" && (x = path.match(/^\/api\/jobs\/(\d+)\/parts$/))) {
      const j = job(+x[1]);
      if (!j) return [404, { error: "No job with that number." }];
      const { sku, name, price, qty } = body;
      if (!sku || !name) return [422, { error: "Part needs a SKU and a name." }];
      const p = { id: j.nextPart++, sku, name, price: Number(price) || 0, qty: Number(qty) || 1 };
      j.parts.push(p);
      return [201, p];
    }
    if (m === "DELETE" && (x = path.match(/^\/api\/jobs\/(\d+)\/parts\/(\d+)$/))) {
      const j = job(+x[1]);
      if (!j) return [404, { error: "No job with that number." }];
      j.parts = j.parts.filter((p) => p.id !== +x[2]);
      return [204, null];
    }
    if (m === "GET" && path === "/api/stock") {
      await wait(1600);
      const j = job(+query.get("job"));
      if (!j) return [404, { error: "No job with that number." }];
      if (j.id % 3 === 0) return [503, { error: "Supplier stock service did not respond." }];
      return [200, j.parts.map((p) => ({ sku: p.sku, inStock: p.sku.charCodeAt(1) % 2 === 0 ? 6 : 0, eta: p.sku.charCodeAt(1) % 2 === 0 ? "Next day" : "5 working days" }))];
    }
    if (m === "POST" && path === "/api/assistant") {
      await wait(1400 + Math.min(1200, String(body.q || "").length * 15));
      if (!String(body.q || "").trim()) return [422, { error: "Ask a question first." }];
      return [200, assistant(body.q)];
    }
    if (m === "POST" && path === "/api/settings") {
      await wait(600);
      if (!body.shopName) return [422, { error: "Shop name is required." }];
      db.settings = body;
      return [200, db.settings];
    }
    return [404, { error: "Not found" }];
  }

  return createServer(async (req, res) => {
    let url;
    try { url = new URL("http://x" + req.url); } catch { res.writeHead(400); return res.end(); }
    const path = url.pathname;
    if (path.startsWith("/api/")) {
      let raw = "";
      for await (const c of req) raw += c;
      let body = {};
      try { body = raw ? JSON.parse(raw) : {}; } catch { res.writeHead(400); return res.end(); }
      const [status, out] = await api(req, path, body || {}, url.searchParams);
      res.writeHead(status, { "content-type": "application/json" });
      return res.end(out == null ? "" : JSON.stringify(out));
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

if (process.argv[1] === fileURLToPath(import.meta.url)) makeServer().listen(+(process.argv[2] || 4861), "127.0.0.1");
