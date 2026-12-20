// cabin: a small cabin-rental site, served with a fake API. Data lives in memory per process.
// node server.mjs [port] [--root <dir>]   (root defaults to this folder; mutation runs serve a copy)
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname } from "node:path";
import { fileURLToPath } from "node:url";

const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".json": "application/json" };

const CABINS = [
  ["Fernhollow", "Glen Affric", 4, 142, 4.9, "A larch-clad cabin above the river, with a wood stove, a deep bath and a deck that catches the last of the evening sun."],
  ["The Bothy at Carn", "Cairngorms", 2, 96, 4.8, "One room, one stove, one very good window. Walk to the loch in ten minutes; the nearest shop is twenty minutes by car."],
  ["Owl Lodge", "Kielder", 6, 188, 4.7, "Two bedrooms and a sleeping loft under the darkest skies in England, with a telescope on the porch and logs stacked for you."],
  ["Hazel Rest", "Wye Valley", 2, 118, 4.9, "A cabin in a hazel coppice with a hot tub, an outdoor shower and a footpath straight down to the river."],
  ["Stonecrop", "Snowdonia", 4, 134, 4.6, "Slate floors, thick walls and a view of the ridge from the bed. Bring boots; the path to the summit starts at the gate."],
  ["Lowmoor Shepherd's Hut", "North York Moors", 2, 84, 4.8, "A restored hut on a working farm, with lambs in spring, a fire pit and breakfast eggs left on the step."],
  ["Tidewater", "Pembrokeshire", 5, 165, 4.7, "Timber and glass on the coast path. Seals in the cove most mornings, and a drying room for wet kit."],
  ["Birchwood Cabin", "Lake District", 3, 152, 4.8, "A quiet cabin in birch woods above the lake, with a boat to borrow, a sauna and a long table for slow dinners."],
];

export function makeServer(root = fileURLToPath(new URL(".", import.meta.url))) {
  const cabins = CABINS.map(([name, area, sleeps, nightly, rating, blurb], i) => ({ id: i + 1, name, area, sleeps, nightly, rating, blurb, photo: `/photos/cabin-${i + 1}.svg`, cleaning: 35 + (i % 3) * 10 }));
  const saved = new Set([1, 4]);
  const booked = { 1: [["2027-01-15", "2027-01-18"]], 2: [["2027-01-08", "2027-01-11"]], 4: [["2027-01-22", "2027-01-24"]] };
  const bookings = [{ id: 1, cabin: 3, from: "2027-02-12", to: "2027-02-15", guests: 4, total: 3 * 188 + 55, name: "Sam" }];
  const nights = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
  const overlaps = (id, a, b) => (booked[id] || []).some(([x, y]) => a < y && x < b);

  const json = (res, code, body) => { res.writeHead(code, { "content-type": "application/json" }); res.end(JSON.stringify(body)); };
  const body = (req) => new Promise((ok) => { let s = ""; req.on("data", (c) => (s += c)); req.on("end", () => { try { ok(JSON.parse(s || "{}")); } catch { ok({}); } }); });
  const wait = (ms) => new Promise((d) => setTimeout(d, ms));

  return createServer(async (req, res) => {
    const url = new URL(req.url, "http://x");
    const p = url.pathname;
    if (p === "/api/cabins") return json(res, 200, cabins.map((c) => ({ ...c, saved: saved.has(c.id) })));
    let m = /^\/api\/cabins\/(\d+)$/.exec(p);
    if (m) { const c = cabins.find((x) => x.id === +m[1]); return c ? json(res, 200, { ...c, saved: saved.has(c.id) }) : json(res, 404, { error: "No such cabin" }); }
    m = /^\/api\/cabins\/(\d+)\/booked$/.exec(p);
    if (m) return json(res, 200, (booked[m[1]] || []).map(([from, to]) => ({ from, to })));
    if (p === "/api/saved" && req.method === "GET") return json(res, 200, cabins.filter((c) => saved.has(c.id)));
    m = /^\/api\/saved\/(\d+)$/.exec(p);
    if (m && req.method === "PUT") { await wait(250); saved.add(+m[1]); return json(res, 200, { id: +m[1], saved: true }); }
    if (m && req.method === "DELETE") { await wait(250); saved.delete(+m[1]); return json(res, 200, { id: +m[1], saved: false }); }
    if (p === "/api/bookings" && req.method === "POST") {
      const b = await body(req);
      const c = cabins.find((x) => x.id === +b.cabin);
      const n = nights(b.from, b.to);
      if (!c) return json(res, 404, { error: "No such cabin" });
      if (!(n >= 1)) return json(res, 422, { error: "Choose at least one night" });
      if (overlaps(c.id, b.from, b.to)) return json(res, 409, { error: "Those dates were just booked by someone else" });
      await wait(700);
      (booked[c.id] ||= []).push([b.from, b.to]);
      const bk = { id: bookings.length + 1, cabin: c.id, from: b.from, to: b.to, guests: +b.guests || 1, total: n * c.nightly + c.cleaning, name: String(b.name || "") };
      bookings.push(bk);
      return json(res, 201, bk);
    }
    m = /^\/api\/bookings\/(\d+)$/.exec(p);
    if (m) { const bk = bookings.find((x) => x.id === +m[1]); return bk ? json(res, 200, { ...bk, cabin: cabins.find((c) => c.id === bk.cabin) }) : json(res, 404, { error: "No such booking" }); }
    const file = p === "/" ? "/index.html" : p;
    try {
      const data = await readFile(join(root, "public", file));
      res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream" });
      res.end(data);
    } catch { res.writeHead(404, { "content-type": "text/plain" }); res.end("Not found"); }
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.argv[2] || 4830);
  const r = process.argv.indexOf("--root");
  makeServer(r > 0 ? process.argv[r + 1] : undefined).listen(port, "127.0.0.1", () => console.log(`cabin on http://127.0.0.1:${port}/`));
}
