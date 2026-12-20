// Signalhouse podcast hosting dashboard: static pages from public/ and an in-memory JSON API.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml" };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const between = (a, b) => wait(a + Math.random() * (b - a));

const PLANS = { hobby: { name: "Hobby", price: 0 }, creator: { name: "Creator", price: 19 }, network: { name: "Network", price: 49 } };

function transcriptFor(ep) {
  const lines = [];
  const bits = ["so that was the week the river came up", "and nobody had a key to the shed", "I think the trick is to listen before you fix anything",
    "we got a lot of letters about the last one", "honestly the tomatoes did better than I did", "you can hear the rain on the mic if you turn it up",
    "my grandmother kept every receipt in a biscuit tin", "the fence is still leaning, for the record", "that's the bit I'd cut if I were editing this"];
  for (let i = 0; i < 260; i++) {
    const t = i * 11;
    lines.push(`[${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}] ${i % 3 ? "Sam" : "Priya"}: ${bits[(i * 7 + ep.id) % bits.length]}.`);
  }
  return lines.join("\n");
}

function seed() {
  const a = ["Leaning", "Borrowed", "Quiet", "Small", "Late", "Wet", "Second", "Lost", "Patient", "Crooked", "Old", "Slow"];
  const b = ["Fence", "Ladder", "Orchard", "Kettle", "Allotment", "Bicycle", "Harbour", "Radio", "Garden", "Shed", "Lantern", "Winter"];
  const episodes = [];
  const last = Date.UTC(2026, 11, 17);
  for (let i = 1; i <= 142; i++) {
    const draft = i > 139;
    episodes.push({
      id: i,
      number: i,
      title: `The ${a[(i * 5) % 12]} ${b[(i * 7 + 3) % 12]}`,
      published: draft ? null : new Date(last - (139 - i) * 7 * 864e5).toISOString().slice(0, 10),
      duration: 28 + ((i * 17) % 47),
      downloads: draft ? 0 : 900 + ((i * 7919) % 5200) + i * 12,
      status: draft ? "Draft" : "Published",
      notes: draft ? "" : `Sam and Priya talk about ${b[(i * 7 + 3) % 12].toLowerCase()}s, patience and the things that outlast us.\n\nMentioned in this episode:\n- A letter from a listener in Leeds\n- The village show results`,
      transcript: draft ? "" : null,
    });
  }
  const countries = [["United Kingdom", 18420], ["United States", 9310], ["Ireland", 2875], ["Canada", 2210], ["Australia", 1984], ["Germany", 1410],
    ["Netherlands", 1022], ["New Zealand", 860], ["France", 641], ["Sweden", 588], ["Spain", 402], ["India", 377]];
  const daily = Array.from({ length: 30 }, (_, i) => 1100 + Math.round(400 * Math.sin(i / 3)) + ((i * 37) % 210) + (i % 7 === 3 ? 900 : 0));
  const guests = [
    { id: 1, name: "Marguerite Fell", email: "m.fell@example.org", status: "Recorded" },
    { id: 2, name: "Dev Anand", email: "dev@example.org", status: "Invited" },
    { id: 3, name: "Rosa Lindqvist", email: "rosa.l@example.org", status: "Booked" },
  ];
  return {
    me: { name: "Sam Okoro", email: "sam@fieldandfence.fm", show: "Field & Fence" },
    episodes, countries, daily, guests,
    scheduled: [],
    account: {
      plan: "creator", renews: "2027-01-14", card: "Visa ending 4412", password: "harbour-lights-42",
      invoices: [
        { id: "SH-20261214", date: "2026-12-14", amount: 19, status: "Paid" },
        { id: "SH-20261114", date: "2026-11-14", amount: 19, status: "Paid" },
        { id: "SH-20261014", date: "2026-10-14", amount: 19, status: "Paid" },
        { id: "SH-20260914", date: "2026-09-14", amount: 9, status: "Paid" },
      ],
    },
    memory: ["like cold opens under 40 seconds", "co-host Thursday episodes with Priya", "write show notes in British English"],
    messages: [],
    next: { guest: 4, schedule: 1 },
  };
}

function reply(db, text) {
  const t = text.toLowerCase();
  const m = text.match(/\b(?:remember(?: that)?|i prefer|i like|i always|i never|my)\b\s*(.*)/i);
  if (m && /remember|prefer|always|never|i like/.test(t)) {
    const fact = (m[1] || text).replace(/[.!]+$/, "").trim() || text;
    db.memory.push(fact);
    return `Noted. I'll remember that: ${fact}.`;
  }
  if (/title/.test(t)) return `Three ideas, keeping to your usual short style:\n1. The Fence We Didn't Fix\n2. Patience, Mostly\n3. What the Shed Knows`;
  if (/notes|summary|summar/.test(t)) return `Here's a start for the show notes, in British English as you like them:\n\nSam and Priya open with the week's weather, then get into what it means to leave something half-finished on purpose.`;
  if (/intro|open/.test(t)) return `Since you like cold opens under 40 seconds, I'd start on Priya's line about the biscuit tin and cut straight to the theme.`;
  return `I can help with titles, show notes, intros or guest questions. I'll keep in mind what I know about you, like that you ${db.memory[0]}.`;
}

export function makeServer(root = fileURLToPath(new URL(".", import.meta.url))) {
  const db = seed();
  db.messages.push({ role: "assistant", text: `Morning, Sam. I remember you ${db.memory[0]} and that you ${db.memory[1]}. What are we working on today?` });
  const ep = (id) => db.episodes.find((e) => e.id === id);
  const row = ({ notes, transcript, ...e }) => e;
  const full = (e) => ({ ...e, transcript: e.transcript === null ? transcriptFor(e) : e.transcript });

  async function api(req, url, body) {
    const m = req.method, path = url.pathname;
    let x;
    if (m === "GET" && path === "/api/me") return [200, db.me];
    if (m === "GET" && path === "/api/dashboard") {
      await between(250, 450);
      const pub = db.episodes.filter((e) => e.published);
      return [200, {
        downloads30: db.daily.reduce((s, n) => s + n, 0), followers: 6214, completion: 71,
        daily: db.daily, countries: db.countries.map(([country, listeners]) => ({ country, listeners })),
        scheduled: db.scheduled, guests: db.guests, drafts: db.episodes.filter((e) => e.status === "Draft").map(row),
        latest: row(pub[pub.length - 1]),
      }];
    }
    if (m === "GET" && path === "/api/episodes") {
      const q = (url.searchParams.get("q") || "").trim().toLowerCase();
      const offset = Math.max(0, +url.searchParams.get("offset") || 0);
      const limit = Math.min(50, Math.max(1, +url.searchParams.get("limit") || 25));
      await between(q ? 500 : 300, q ? 1400 : 700);
      const all = db.episodes.slice().reverse().filter((e) => !q || e.title.toLowerCase().includes(q) || e.notes.toLowerCase().includes(q) || String(e.number) === q);
      return [200, { total: all.length, items: all.slice(offset, offset + limit).map(row) }];
    }
    if (m === "POST" && path === "/api/episodes") {
      await between(400, 800);
      const id = db.episodes.length + 1;
      const e = { id, number: id, title: String(body.title || "Untitled episode").slice(0, 120), published: null, duration: 0, downloads: 0, status: "Draft", notes: "", transcript: "" };
      db.episodes.push(e);
      return [201, row(e)];
    }
    if ((x = path.match(/^\/api\/episodes\/(\d+)$/))) {
      const e = ep(+x[1]);
      if (!e) return [404, { error: "Episode not found." }];
      if (m === "GET") { await between(200, 500); return [200, full(e)]; }
      if (m === "PUT") {
        await between(300, 1800);
        if (typeof body.title === "string") e.title = body.title.slice(0, 120);
        if (typeof body.notes === "string") e.notes = body.notes.slice(0, 20000);
        return [200, { id: e.id, updated: new Date().toISOString() }];
      }
    }
    if (m === "POST" && (x = path.match(/^\/api\/episodes\/(\d+)\/transcribe$/))) {
      if (!ep(+x[1])) return [404, { error: "Episode not found." }];
      await between(500, 900);
      return [202, { status: "processing", minutes: 12 }];
    }
    if (m === "POST" && path === "/api/guests") {
      await between(500, 1000);
      const name = String(body.name || "").trim(), email = String(body.email || "").trim();
      if (!name || !/^\S+@\S+\.\S+$/.test(email)) return [422, { error: "Add a name and a valid email address." }];
      const g = { id: db.next.guest++, name, email, status: "Invited" };
      db.guests.unshift(g);
      return [201, g];
    }
    if (m === "POST" && path === "/api/schedule") {
      await between(400, 900);
      const e = ep(+body.episodeId);
      if (!e || e.status !== "Draft") return [422, { error: "Pick a draft episode." }];
      if (!/^\d{4}-\d{2}-\d{2}$/.test(body.date || "") || body.date < "2026-12-21") return [422, { error: "Pick a date from tomorrow on." }];
      const s = { id: db.next.schedule++, episodeId: e.id, title: e.title, date: body.date };
      db.scheduled.push(s);
      db.scheduled.sort((p, q) => p.date.localeCompare(q.date));
      return [201, s];
    }
    if (m === "GET" && path === "/api/assistant") { await between(200, 400); return [200, { messages: db.messages }]; }
    if (m === "POST" && path === "/api/assistant") {
      const text = String(body.message || "").trim();
      if (!text) return [422, { error: "Write a message first." }];
      await between(1000, 3000);
      db.messages.push({ role: "user", text });
      const out = { role: "assistant", text: reply(db, text) };
      db.messages.push(out);
      return [200, out];
    }
    if (m === "GET" && path === "/api/account") {
      await between(300, 600);
      const { password, ...rest } = db.account;
      return [200, { ...rest, planName: PLANS[rest.plan].name, price: PLANS[rest.plan].price, plans: PLANS, email: db.me.email }];
    }
    if (m === "PUT" && path === "/api/account/plan") {
      await between(800, 1600);
      if (!PLANS[body.plan]) return [422, { error: "Unknown plan." }];
      db.account.plan = body.plan;
      return [200, { plan: body.plan, planName: PLANS[body.plan].name, price: PLANS[body.plan].price }];
    }
    if (m === "POST" && path === "/api/account/password") {
      await between(600, 1100);
      if (body.current !== db.account.password) return [403, { error: "Your current password is incorrect." }];
      const p = String(body.password || "");
      if (p.length < 12 || !/\d/.test(p) || !/[^A-Za-z0-9]/.test(p) || p.toLowerCase().includes("signalhouse"))
        return [422, { error: "That password doesn't meet the requirements: at least 12 characters, one number, one symbol, and not containing “signalhouse”." }];
      db.account.password = p;
      return [200, { ok: true }];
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
      if (body === null || typeof body !== "object") body = {};
      const [status, out] = await api(req, url, body);
      res.writeHead(status, { "content-type": "application/json" });
      return res.end(out == null ? "" : JSON.stringify(out));
    }
    const file = path === "/" ? "index.html" : path.slice(1);
    if (!/^[\w.-]+$/.test(file)) { res.writeHead(404); return res.end(); }
    try {
      const data = await readFile(join(root, "public", file));
      const ext = file.slice(file.lastIndexOf("."));
      res.writeHead(200, { "content-type": TYPES[ext] || "application/octet-stream", ...(ext === ".html" ? { "cache-control": "no-store" } : {}) });
      res.end(data);
    } catch { res.writeHead(404); res.end(); }
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) makeServer().listen(+(process.argv[2] || 4861), "127.0.0.1");
