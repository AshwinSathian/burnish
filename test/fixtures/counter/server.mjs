// counter: a dense order-entry and watchlist tool, served with a fake API. Data lives in memory per process.
// node server.mjs [port] [--root <dir>]   (root defaults to this folder; mutation runs serve a copy)
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname } from "node:path";
import { fileURLToPath } from "node:url";

const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".json": "application/json" };

const LISTED = [
  ["ALDN", "Alden Rail"], ["BRKS", "Brookside Foods"], ["CALV", "Calvert Energy"], ["DRMT", "Dormont Bio"], ["ELMR", "Elmira Steel"],
  ["FNWK", "Fenwick Media"], ["GRNT", "Granton Mining"], ["HSKL", "Haskell Logistics"], ["IVRY", "Ivory Coast Shipping"], ["JNPR", "Juniper Health"],
  ["KSTL", "Kestrel Aero"], ["LMNT", "Lamont Chemicals"], ["MRDN", "Meridian Bank"], ["NTHL", "Northall Retail"], ["OKMR", "Oakmere Water"],
  ["PRSC", "Prescott Pharma"], ["QNTR", "Quinter Software"], ["RDGW", "Ridgeway Homes"], ["SLTN", "Saltern Gas"], ["TMBR", "Timber Cross"],
  ["UPLD", "Upland Telecom"], ["VRNT", "Verant Insurance"], ["WSTN", "Weston Grain"], ["XLRT", "Exelart Semis"], ["YRKS", "Yorkshire Power"],
  ["ZNTH", "Zenith Paper"], ["ASHF", "Ashford Hotels"], ["BLKW", "Blackwell Tools"], ["CRNL", "Cornell Glass"], ["DNBR", "Dunbar Freight"],
  ["EVRS", "Evers Capital"], ["FRST", "Forrest Timber"], ["GLDW", "Goldway Metals"], ["HRBR", "Harbour Ports"], ["INDG", "Indigo Textiles"],
  ["JSPR", "Jasper Robotics"], ["KNLY", "Kinley Brewing"], ["LNSD", "Lansdowne REIT"], ["MLBR", "Milbrook Dairy"], ["NVLE", "Novale Optics"],
];

export function makeServer(root = fileURLToPath(new URL(".", import.meta.url))) {
  const quotes = LISTED.map(([sym, name], i) => {
    const last = +(12 + ((i * 37.73) % 240)).toFixed(2);
    const spread = Math.max(0.01, +(last * 0.0004).toFixed(2));
    return { sym, name, venue: ["XLON", "XPAR", "XAMS"][i % 3], bid: +(last - spread).toFixed(2), ask: +(last + spread).toFixed(2), last, chg: +((((i * 13) % 9) - 4) * 0.61).toFixed(2), vol: 40000 + ((i * 7919) % 900000), watched: i % 3 === 0 };
  });
  const bySym = new Map(quotes.map((q) => [q.sym, q]));
  const positions = quotes.filter((_, i) => i % 3 === 1).slice(0, 12).map((q, i) => ({ sym: q.sym, qty: (i % 4 === 3 ? -1 : 1) * (100 + i * 150), avg: +(q.last * (1 - ((i % 5) - 2) * 0.012)).toFixed(2), mark: q.last }));
  let orders = [
    { id: 1036, sym: "CALV", side: "buy", qty: 500, type: "LMT", limit: 87.1, tif: "DAY", filled: 0 },
    { id: 1037, sym: "MRDN", side: "sell", qty: 1200, type: "LMT", limit: 64.55, tif: "DAY", filled: 300 },
    { id: 1038, sym: "QNTR", side: "buy", qty: 250, type: "LMT", limit: 141.2, tif: "GTC", filled: 0 },
    { id: 1039, sym: "ELMR", side: "sell", qty: 800, type: "STP", limit: 158.4, tif: "DAY", filled: 0 },
    { id: 1040, sym: "HRBR", side: "buy", qty: 2000, type: "LMT", limit: 33.05, tif: "DAY", filled: 1100 },
    { id: 1041, sym: "XLRT", side: "buy", qty: 150, type: "LMT", limit: 210.6, tif: "IOC", filled: 0 },
  ];
  let nextId = 1042;
  const fills = [
    ["09:31:04", "BRKS", "buy", 300, 49.71], ["09:44:19", "KSTL", "sell", 150, 113.82], ["10:02:51", "HRBR", "buy", 1100, 33.05], ["10:15:37", "MRDN", "sell", 300, 64.55],
    ["10:48:02", "DNBR", "buy", 400, 72.4], ["11:06:45", "OKMR", "sell", 200, 180.13], ["11:20:11", "ALDN", "buy", 1000, 12.02], ["11:52:30", "TMBR", "buy", 600, 95.67],
  ].map(([time, sym, side, qty, px]) => ({ time, sym, side, qty, px }));

  const json = (res, code, body) => { res.writeHead(code, { "content-type": "application/json" }); res.end(JSON.stringify(body)); };
  const body = (req) => new Promise((ok) => { let s = ""; req.on("data", (c) => (s += c)); req.on("end", () => { try { ok(JSON.parse(s || "{}")); } catch { ok({}); } }); });
  const wait = (ms) => new Promise((d) => setTimeout(d, ms));

  return createServer(async (req, res) => {
    const url = new URL(req.url, "http://x");
    const p = url.pathname;
    if (p === "/api/quotes") return json(res, 200, quotes);
    let m = /^\/api\/quotes\/([A-Z]+)$/.exec(p);
    if (m) return bySym.has(m[1]) ? json(res, 200, bySym.get(m[1])) : json(res, 404, { error: `Unknown symbol ${m[1]}` });
    m = /^\/api\/watch\/([A-Z]+)$/.exec(p);
    if (m && req.method === "PUT") { const b = await body(req); const q = bySym.get(m[1]); if (!q) return json(res, 404, { error: "Unknown symbol" }); q.watched = !!b.on; return json(res, 200, { sym: q.sym, on: q.watched }); }
    if (p === "/api/orders" && req.method === "GET") return json(res, 200, orders);
    if (p === "/api/orders" && req.method === "POST") {
      const b = await body(req);
      const qty = Number(b.qty), limit = Number(b.limit);
      if (!bySym.has(b.sym)) return json(res, 422, { error: `Unknown symbol ${b.sym}` });
      if (!Number.isInteger(qty) || qty <= 0) return json(res, 422, { error: "Quantity must be a whole number above zero" });
      if (b.type !== "MKT" && !(limit > 0)) return json(res, 422, { error: "Limit price required" });
      await wait(350);
      const o = { id: nextId++, sym: b.sym, side: b.side === "sell" ? "sell" : "buy", qty, type: b.type || "LMT", limit: b.type === "MKT" ? null : limit, tif: b.tif || "DAY", filled: 0 };
      orders.push(o);
      return json(res, 201, o);
    }
    if (p === "/api/orders/cancel-all" && req.method === "POST") { const n = orders.length; orders = []; await wait(200); return json(res, 200, { cancelled: n }); }
    m = /^\/api\/orders\/(\d+)$/.exec(p);
    if (m && req.method === "DELETE") { orders = orders.filter((o) => o.id !== +m[1]); return json(res, 200, { ok: true }); }
    if (p === "/api/positions") return json(res, 200, positions);
    if (p === "/api/fills") return json(res, 200, fills);
    if (p === "/api/account") {
      const upnl = positions.reduce((s, x) => s + (x.mark - x.avg) * x.qty, 0);
      return json(res, 200, { netLiq: 2481230.55 + upnl, dayPnl: 18342.1, buyingPower: 1204410.0, upnl });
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
  const port = Number(process.argv[2] || 4820);
  const r = process.argv.indexOf("--root");
  makeServer(r > 0 ? process.argv[r + 1] : undefined).listen(port, "127.0.0.1", () => console.log(`counter on http://127.0.0.1:${port}/`));
}
