// Branch library circulation desk: static pages from public/ and an in-memory JSON API.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css" };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function seed() {
  const authors = ["Okafor", "Lindqvist", "Marsh", "Tanaka", "Reyes", "Byrne", "Haddad", "Novak", "Achebe", "Moreau"];
  const words = ["Harbour", "Winter", "Orchard", "Lantern", "River", "Atlas", "Signal", "Meadow", "Copper", "Glass", "Northern", "Quiet"];
  const formats = ["Book", "Book", "Book", "DVD", "Audio"];
  const titles = [];
  for (let i = 0; i < 64; i++) {
    titles.push({
      barcode: String(31070000 + i * 37),
      title: `The ${words[i % 12]} ${words[(i * 5 + 3) % 12]}`,
      author: `${authors[(i * 3) % 10]}, ${String.fromCharCode(65 + (i % 20))}.`,
      format: formats[i % 5],
      shelf: `${["FIC", "NF", "YA", "REF"][i % 4]} ${100 + ((i * 13) % 800)}`,
      year: 1968 + ((i * 7) % 56),
      branch: ["Central", "Eastgate", "Mill Lane"][i % 3],
      status: "On shelf",
    });
  }
  const names = ["Priya Raman", "Tom Ellery", "Ada Mensah", "Luis Ortega", "Hannah Kim", "Joe Whitlock", "Mira Sato", "Owen Price"];
  const members = names.map((name, i) => ({
    id: i + 1,
    name,
    card: String(21483000123400 + i * 17),
    email: name.toLowerCase().replace(" ", ".") + "@example.org",
    phone: `07700 900${String(100 + i * 11)}`,
    fines: [0, 1.2, 0, 12.4, 3.75, 0, 0.6, 7.1][i],
  }));
  const loans = [];
  for (let i = 0; i < 12; i++) {
    const t = titles[i * 5];
    t.status = "On loan";
    loans.push({ id: i + 1, barcode: t.barcode, title: t.title, memberId: (i % 8) + 1, due: `2026-12-${String(8 + i * 2).padStart(2, "0")}` });
  }
  const holds = [
    { id: 1, barcode: titles[3].barcode, title: titles[3].title, memberId: 2 },
    { id: 2, barcode: titles[9].barcode, title: titles[9].title, memberId: 5 },
    { id: 3, barcode: titles[22].barcode, title: titles[22].title, memberId: 7 },
  ];
  return { titles, members, loans, holds, outToday: 37, next: { loan: 13, hold: 4, member: 9 } };
}

export function makeServer(root = fileURLToPath(new URL(".", import.meta.url))) {
  const db = seed();
  const member = (id) => db.members.find((m) => m.id === id);
  const withName = (x) => ({ ...x, member: member(x.memberId)?.name });

  async function api(req, path, body) {
    const m = req.method;
    let x;
    if (m === "GET" && path === "/api/loans") { await wait(1200); return [200, { outToday: db.outToday, loans: db.loans.map(withName) }]; }
    if (m === "GET" && path === "/api/reminders") { await wait(300); return [503, { error: "upstream mail service unavailable" }]; }
    if (m === "GET" && path === "/api/holds") return [200, db.holds.map(withName)];
    if (m === "GET" && path === "/api/members") return [200, db.members];
    if (m === "GET" && path === "/api/titles") return [200, db.titles];
    if (m === "POST" && path === "/api/loans") {
      await wait(900);
      const mem = db.members.find((y) => y.card === String(body.card || "").trim());
      const t = db.titles.find((y) => y.barcode === String(body.barcode || "").trim());
      if (!mem) return [404, { error: "No member with that card number." }];
      if (!t) return [404, { error: "No item with that barcode." }];
      if (t.status === "On loan") return [409, { error: `${t.title} is already on loan.` }];
      t.status = "On loan";
      const loan = { id: db.next.loan++, barcode: t.barcode, title: t.title, memberId: mem.id, due: "2027-01-10" };
      db.loans.unshift(loan);
      db.outToday++;
      return [201, { loan: withName(loan), outToday: db.outToday }];
    }
    if (m === "POST" && path === "/api/returns") {
      const i = db.loans.findIndex((y) => y.barcode === String(body.barcode || "").trim());
      if (i < 0) return [404, { error: "That item is not on loan." }];
      const [loan] = db.loans.splice(i, 1);
      db.titles.find((y) => y.barcode === loan.barcode).status = "On shelf";
      return [200, { returned: loan }];
    }
    if (m === "POST" && (x = path.match(/^\/api\/loans\/(\d+)\/lost$/))) {
      const i = db.loans.findIndex((y) => y.id === +x[1]);
      if (i < 0) return [404, { error: "Loan not found." }];
      const [loan] = db.loans.splice(i, 1);
      db.titles.find((y) => y.barcode === loan.barcode).status = "Withdrawn";
      member(loan.memberId).fines += 18;
      return [200, { writtenOff: loan, charged: 18 }];
    }
    if (m === "POST" && path === "/api/holds") {
      const mem = db.members.find((y) => y.card === String(body.card || "").trim());
      const t = db.titles.find((y) => y.barcode === body.barcode);
      if (!mem || !t) return [404, { error: "Unknown card or item." }];
      const hold = { id: db.next.hold++, barcode: t.barcode, title: t.title, memberId: mem.id };
      db.holds.push(hold);
      return [201, withName(hold)];
    }
    if (m === "DELETE" && (x = path.match(/^\/api\/holds\/(\d+)$/))) {
      db.holds = db.holds.filter((y) => y.id !== +x[1]);
      return [204, null];
    }
    if (m === "POST" && path === "/api/members") {
      await wait(600);
      const { name, email, phone } = body;
      if (!name || !/^\S+@\S+\.\S+$/.test(email || "")) return [422, { error: "Name and a valid email are required." }];
      const mem = { id: db.next.member++, name, email, phone: phone || "", card: String(21483000124000 + db.next.member), fines: 0 };
      db.members.push(mem);
      return [201, mem];
    }
    if (m === "POST" && (x = path.match(/^\/api\/members\/(\d+)\/payments$/))) {
      const mem = member(+x[1]);
      if (!mem) return [404, { error: "Member not found." }];
      mem.fines = Math.max(0, Math.round((mem.fines - Number(body.amount || 0)) * 100) / 100);
      return [200, mem];
    }
    return [404, { error: "Not found" }];
  }

  return createServer(async (req, res) => {
    const path = new URL(req.url, "http://x").pathname;
    if (path.startsWith("/api/")) {
      let raw = "";
      for await (const c of req) raw += c;
      let body = {};
      try { body = raw ? JSON.parse(raw) : {}; } catch { res.writeHead(400); return res.end(); }
      const [status, out] = await api(req, path, body);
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

if (process.argv[1] === fileURLToPath(import.meta.url)) makeServer().listen(+(process.argv[2] || 4821), "127.0.0.1");
