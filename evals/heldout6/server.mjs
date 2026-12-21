// Museum registrar's office: static pages from public/ and an in-memory JSON API.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml" };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const jitter = (lo, hi) => wait(lo + Math.random() * (hi - lo));

function seed() {
  const depts = ["Ceramics", "Textiles", "Works on paper", "Metalwork", "Natural history"];
  const things = {
    Ceramics: ["Lustre jug", "Tin-glazed charger", "Stoneware flask", "Teapot with lid", "Tile panel", "Posset pot"],
    Textiles: ["Sampler", "Paisley shawl", "Quilt", "Lace collar", "Banner", "Embroidered purse"],
    "Works on paper": ["Harbour study", "Botanical plate", "Estate map", "Theatre bill", "Portrait sketch", "Etching of the weir"],
    Metalwork: ["Pewter tankard", "Candlestick", "Snuff box", "Trade token", "Clock face", "Brass weight"],
    "Natural history": ["Fossil ammonite", "Moth drawer", "Herbarium sheet", "Bird skin", "Mineral specimen", "Shell case"],
  };
  const makers = ["Unknown maker", "Hollins & Sons", "Ada Thwaite", "Garrick Pottery", "J. Ferreira", "Northfield Works", "Mei Ling Shu", "Abel Crane", "Ruth Okafor"];
  const places = { display: ["Gallery 1", "Gallery 2", "Gallery 3", "Long Room"], store: ["Store A, bay 3", "Store A, bay 9", "Store B, bay 14", "Store C, plan chest 2"], loan: ["Out on loan"] };
  const staff = ["Mira Okonkwo", "Tom Hale", "Saoirse Duffy", "Kenji Arai", "Leah Brandt"];
  const objects = [];
  for (let i = 0; i < 84; i++) {
    const dept = depts[i % 5];
    const view = ["store", "display", "store", "loan", "store", "display"][i % 6];
    const year = 1700 + ((i * 37) % 290);
    objects.push({
      id: i + 1,
      accession: `${1950 + ((i * 7) % 74)}.${100 + ((i * 29) % 800)}.${1 + (i % 4)}`,
      title: things[dept][(i * 7) % 6],
      maker: makers[(i * 5) % makers.length],
      date: i % 4 === 0 ? `c. ${year}` : String(year),
      dept,
      view,
      location: places[view][i % places[view].length],
      starred: i % 11 === 0,
      material: { Ceramics: "Earthenware, glaze", Textiles: "Wool, silk thread", "Works on paper": "Ink and watercolour on laid paper", Metalwork: "Pewter", "Natural history": "Specimen, mounted" }[dept],
      dims: `${12 + (i % 30)} × ${8 + ((i * 3) % 40)} cm`,
      editedBy: staff[i % 5],
      editedAgo: `${2 + (i % 50)} min ago`,
    });
  }
  const lenders = [
    { id: 1, name: "Whitcombe Hall Trust", country: "United Kingdom", contacts: [{ name: "Harriet Vane", role: "Collections manager", email: "h.vane@whitcombe.example" }] },
    { id: 2, name: "Museo Civico di Lucca", country: "Italy", contacts: [{ name: "Giulia Fontana", role: "Registrar", email: "registrar@lucca.example" }] },
    { id: 3, name: "Bergen Kunstforening", country: "Norway", contacts: [{ name: "Øystein Lund", role: "Curator", email: "oystein@bkf.example" }] },
    { id: 4, name: "Private lender (Mr & Mrs Ashdown)", country: "United Kingdom", contacts: [] },
    { id: 5, name: "Haus der Textilien", country: "Germany", contacts: [{ name: "Jürgen Weiß", role: "Conservator", email: "weiss@hdt.example" }] },
    { id: 6, name: "Kyoto Craft Archive", country: "Japan", contacts: [{ name: "Haruki Mori", role: "Loans officer", email: "mori@kca.example" }] },
    { id: 7, name: "Portsmouth City Museums", country: "United Kingdom", contacts: [{ name: "Dev Patel", role: "Registrar", email: "dev.patel@pcm.example" }, { name: "Ann Lowry", role: "Courier", email: "a.lowry@pcm.example" }] },
    { id: 8, name: "Galway Heritage Centre", country: "Ireland", contacts: [] },
    { id: 9, name: "Fondation Lemaire", country: "France", contacts: [{ name: "Camille Roussel", role: "Directrice", email: "c.roussel@lemaire.example" }] },
    { id: 10, name: "Museu de Lisboa", country: "Portugal", contacts: [] },
  ];
  const loans = [
    { id: 1, ref: "LN-2026-028", borrower: "Portsmouth City Museums", venue: "Harbour Gallery", from: "2027-01-12", to: "2027-04-30", state: "Agreed", crates: [{ no: "C1", contents: "Lustre jug, Posset pot", weight: "18 kg" }, { no: "C2", contents: "Tile panel (2 parts)", weight: "41 kg" }] },
    { id: 2, ref: "LN-2026-031", borrower: "Fondation Lemaire", venue: "Salle des textiles", from: "2027-02-03", to: "2027-06-14", state: "Agreed", crates: [{ no: "C1", contents: "Sampler, Lace collar", weight: "9 kg" }, { no: "C2", contents: "Quilt (rolled)", weight: "14 kg" }, { no: "C3", contents: "Banner (rolled)", weight: "22 kg" }] },
    { id: 3, ref: "LN-2026-019", borrower: "Museo Civico di Lucca", venue: "Sala grande", from: "2026-10-01", to: "2027-01-08", state: "Dispatched", seal: "471903", crates: [{ no: "C1", contents: "Estate map, Botanical plate", weight: "11 kg" }] },
    { id: 4, ref: "LN-2026-034", borrower: "Galway Heritage Centre", venue: "Main hall", from: "2027-03-20", to: "2027-08-01", state: "Draft", crates: [] },
  ];
  const imports = [
    { id: 1, file: "ceramics-recount-2026.csv", rows: 412, added: 9, updated: 398, failed: 5, by: "Tom Hale", at: "2026-12-14 16:02", log: ["Row 37: accession 1983.441.2 not found, skipped", "Row 118: date 'c1780' read as c. 1780", "Row 201: duplicate of row 199, skipped", "Row 302: dimensions missing", "Row 377: location 'Store D' does not exist"] },
    { id: 2, file: "paper-store-move.csv", rows: 96, added: 0, updated: 96, failed: 0, by: "Saoirse Duffy", at: "2026-12-02 10:41", log: [] },
    { id: 3, file: "natural-history-legacy.csv", rows: 1530, added: 1488, updated: 0, failed: 42, by: "Kenji Arai", at: "2026-11-21 09:15", log: ["42 rows had no accession number and were skipped"] },
    { id: 4, file: "textiles-photography.csv", rows: 61, added: 0, updated: 61, failed: 0, by: "Mira Okonkwo", at: "2026-11-03 14:30", log: [] },
  ];
  return { objects, lenders, loans, imports, staff, next: { loan: 5, imp: 5 } };
}

const STEPS = [0, 3, 3, 11, 11, 11, 34, 38, 38, 61, 77, 77, 77, 90, 96, 100];

export function makeServer(root = fileURLToPath(new URL(".", import.meta.url))) {
  const db = seed();
  const jobs = new Map();
  const brief = ({ id, accession, title, maker, date, dept, view, location, starred }) => ({ id, accession, title, maker, date, dept, view, location, starred });

  async function api(req, path, query, body) {
    const m = req.method;
    let x;
    if (m === "GET" && path === "/api/objects") {
      await jitter(300, 800);
      const q = (query.get("q") || "").trim().toLowerCase();
      const view = query.get("view") || "all";
      const dept = query.get("dept") || "";
      const list = db.objects.filter((o) =>
        (view === "all" || o.view === view) && (!dept || o.dept === dept) &&
        (!q || `${o.accession} ${o.title} ${o.maker}`.toLowerCase().includes(q)));
      return [200, { total: db.objects.length, objects: list.map(brief) }];
    }
    if (m === "GET" && (x = path.match(/^\/api\/objects\/(\d+)$/))) {
      await jitter(300, 600);
      const o = db.objects.find((y) => y.id === +x[1]);
      if (!o) return [404, { error: "No object with that id." }];
      const i = o.id;
      return [200, {
        ...o,
        description: `${o.title} attributed to ${o.maker}. Acquired with the ${["Pell", "Garside", "Marlow"][i % 3]} bequest. Wear consistent with domestic use; see the condition history below for treatment.`,
        provenance: [
          `${o.date}: made, probably in the north of England`,
          `1890s: in the collection of the ${["Pell", "Garside", "Marlow"][i % 3]} family, ${["Whitby", "Kendal", "Hexham"][i % 3]}`,
          `${1950 + (i % 40)}: bequeathed to the museum`,
        ],
        condition: [
          { date: "2026-09-18", by: "Leah Brandt", grade: "Good", note: "Stable. Minor surface dirt removed with soft brush." },
          { date: "2024-03-02", by: "Kenji Arai", grade: "Fair", note: "Old repair to rim visible under UV. No active deterioration." },
          { date: "2019-11-27", by: "Tom Hale", grade: "Fair", note: "Photographed for catalogue. Loose label re-adhered." },
          { date: "2012-06-05", by: "Mira Okonkwo", grade: "Good", note: "Checked on return from loan to Bergen." },
        ],
        movements: [
          { date: "2026-09-20", from: "Conservation studio", to: o.location },
          { date: "2026-09-02", from: "Store A, bay 3", to: "Conservation studio" },
          { date: "2021-05-11", from: "Gallery 3", to: "Store A, bay 3" },
          { date: "2012-06-04", from: "Bergen Kunstforening", to: "Gallery 3" },
          { date: "2012-01-16", from: "Gallery 3", to: "Bergen Kunstforening" },
        ],
        exhibitions: ["Northern Hands, 2012", "Kitchen and Hearth, 2018", "Recent Acquisitions, 1998"],
      }];
    }
    if (m === "POST" && (x = path.match(/^\/api\/objects\/(\d+)\/star$/))) {
      await jitter(700, 1600);
      const o = db.objects.find((y) => y.id === +x[1]);
      if (!o) return [404, { error: "No object with that id." }];
      if (Math.random() < 0.08) return [503, { error: "Could not save. Try again." }];
      o.starred = !!body.starred;
      return [200, brief(o)];
    }
    if (m === "GET" && path === "/api/imports") { await jitter(300, 500); return [200, db.imports.map(({ log, ...r }) => r)]; }
    if (m === "GET" && (x = path.match(/^\/api\/imports\/(\d+)$/))) {
      await jitter(1000, 1600);
      const r = db.imports.find((y) => y.id === +x[1]);
      return r ? [200, r] : [404, { error: "No import with that id." }];
    }
    if (m === "POST" && path === "/api/imports") {
      await jitter(1200, 2000);
      const file = String(body.file || "").trim();
      if (!/\.csv$/i.test(file)) return [422, { error: "Choose a CSV file exported from the catalogue." }];
      const id = `j${Date.now().toString(36)}`;
      jobs.set(id, { file, rows: Math.max(1, Math.round((+body.size || 24000) / 180)), polls: 0 });
      return [202, { job: id }];
    }
    if (m === "GET" && (x = path.match(/^\/api\/jobs\/(\w+)$/))) {
      await jitter(150, 400);
      const j = jobs.get(x[1]);
      if (!j) return [404, { error: "No such job." }];
      const pct = STEPS[Math.min(j.polls++, STEPS.length - 1)];
      if (pct === 100 && !j.done) {
        j.done = true;
        const failed = j.rows > 20 ? 2 : 0;
        db.imports.unshift({ id: db.next.imp++, file: j.file, rows: j.rows, added: Math.round(j.rows * 0.1), updated: j.rows - Math.round(j.rows * 0.1) - failed, failed, by: "Leah Brandt", at: "2026-12-21 11:20", log: failed ? ["Row 4: location 'Store E' does not exist", "Row 9: accession number missing"] : [] });
      }
      return [200, { pct, state: pct === 100 ? "done" : "running", rows: j.rows }];
    }
    if (m === "GET" && path === "/api/lenders") {
      await jitter(400, 900);
      const c = query.get("country") || "";
      return [200, { countries: [...new Set(db.lenders.map((l) => l.country))].sort(), lenders: db.lenders.filter((l) => !c || l.country === c), all: db.lenders.map(({ id, name }) => ({ id, name })) }];
    }
    if (m === "POST" && (x = path.match(/^\/api\/lenders\/(\d+)\/contacts$/))) {
      await jitter(500, 900);
      const l = db.lenders.find((y) => y.id === +x[1]);
      if (!l) return [404, { error: "Choose a lender." }];
      const name = `${String(body.first || "").trim()} ${String(body.last || "").trim()}`.trim();
      if (!name || !/^\S+@\S+\.\S+$/.test(body.email || "")) return [422, { error: "Name and a valid email are required." }];
      const c = { name, role: String(body.role || ""), email: body.email };
      l.contacts.push(c);
      return [201, c];
    }
    if (m === "GET" && path === "/api/loans") { await jitter(1000, 1500); return [200, { staff: db.staff, loans: db.loans }]; }
    if (m === "POST" && path === "/api/loans") {
      await jitter(800, 1200);
      if (!body.borrower || !body.from || !body.to) return [422, { error: "Borrower and loan dates are required." }];
      const accs = String(body.objects || "").split(/[\s,;]+/).filter(Boolean);
      const loan = { id: db.next.loan, ref: `LN-2026-0${34 + db.next.loan++}`, borrower: body.borrower, venue: body.venue || "", from: body.from, to: body.to, state: "Draft", crates: [], objects: accs };
      db.loans.unshift(loan);
      return [201, loan];
    }
    if (m === "POST" && (x = path.match(/^\/api\/loans\/(\d+)\/dispatch$/))) {
      await jitter(600, 1000);
      const l = db.loans.find((y) => y.id === +x[1]);
      if (!l) return [404, { error: "No loan with that id." }];
      if (l.state !== "Agreed") return [409, { error: `${l.ref} is ${l.state.toLowerCase()}, not ready to dispatch.` }];
      if (!/^\d{6}$/.test(String(body.seal || ""))) return [422, { error: "The seal number is six digits." }];
      l.state = "Dispatched";
      l.seal = body.seal;
      return [200, l];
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
      const [status, out] = await api(req, path, url.searchParams, body);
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
