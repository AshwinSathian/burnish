// Halfmoon Roasters shop back office: static pages from public/ and an in-memory JSON API.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml" };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const REFUND_PIN = "4821";

function seed() {
  const coffees = [
    ["Ethiopia Guji", "Ethiopia", "Natural"], ["Kenya Kiambu AA", "Kenya", "Washed"], ["Colombia Huila", "Colombia", "Washed"],
    ["Brazil Cerrado", "Brazil", "Pulped natural"], ["Guatemala Acatenango", "Guatemala", "Washed"], ["Rwanda Nyamasheke", "Rwanda", "Washed"],
    ["Costa Rica Tarrazú", "Costa Rica", "Honey"], ["Peru Cajamarca", "Peru", "Washed"], ["Sumatra Gayo", "Indonesia", "Wet-hulled"],
    ["Burundi Kayanza", "Burundi", "Natural"], ["El Salvador Santa Ana", "El Salvador", "Honey"], ["Mexico Chiapas Decaf", "Mexico", "Mountain water"],
    ["Halfmoon House Espresso", "Blend", "Mixed"], ["Night Shift Blend", "Blend", "Mixed"], ["Panama Boquete Geisha", "Panama", "Washed"],
    ["Honduras Marcala", "Honduras", "Washed"],
  ];
  const statuses = ["active", "active", "active", "draft", "active", "active", "archived", "active", "active", "draft", "active", "active", "active", "active", "draft", "active"];
  const products = coffees.map(([name, origin, process], i) => ({
    id: i + 1,
    sku: `HM-${String(101 + i * 7)}-250`,
    name, origin, process,
    price: [13.5, 15, 12.5, 11, 13, 14, 13.5, 12, 12.5, 14.5, 13, 12.5, 11.5, 12, 28, 12.5][i],
    stock: [42, 18, 0, 64, 27, 9, 0, 35, 22, 12, 30, 41, 120, 76, 6, 15][i],
    status: statuses[i],
    notes: ["stone fruit, jasmine", "blackcurrant, grapefruit", "caramel, red apple", "cocoa, hazelnut", "brown sugar, orange", "red grape, black tea",
      "honey, apricot", "milk chocolate, almond", "cedar, dark chocolate", "strawberry, cacao nib", "plum, panela", "toffee, walnut",
      "dark chocolate, cherry", "molasses, toasted nut", "bergamot, peach", "red apple, caramel"][i],
    description: "",
    updated: `2026-12-${String(1 + i).padStart(2, "0")}`,
  }));
  const customers = ["Nadia Kerr", "Sam Odhiambo", "Ines Duarte", "Rob Whitcombe", "Mei Lin", "Patrick Doyle", "Aisha Bello", "Gus Petersen", "Lena Vogel", "Theo Marchetti"];
  const orders = [];
  for (let i = 0; i < 24; i++) {
    const p = products[(i * 5) % 16];
    const qty = 1 + (i % 3);
    orders.push({
      id: 1050 - i,
      customer: customers[i % 10],
      items: `${qty} × ${p.name}`,
      total: Math.round((p.price * qty + (i % 4 === 0 ? 0 : 3.95)) * 100) / 100,
      status: i < 5 ? "Paid" : i % 7 === 3 ? "Refunded" : "Shipped",
      placed: `2026-12-${String(19 - Math.floor(i / 2)).padStart(2, "0")}`,
    });
  }
  const daily = [18, 22, 19, 25, 31, 44, 39, 21, 24, 23, 28, 35, 51, 46];
  const roasts = [
    { day: "Mon", coffee: "Halfmoon House Espresso", kg: 24, note: "Wholesale, 3 cafés" },
    { day: "Tue", coffee: "Ethiopia Guji", kg: 12, note: "Web orders + subscriptions" },
    { day: "Wed", coffee: "Kenya Kiambu AA", kg: 8, note: "Low stock" },
    { day: "Thu", coffee: "Night Shift Blend", kg: 18, note: "Subscriptions" },
    { day: "Fri", coffee: "Colombia Huila", kg: 15, note: "Out of stock online" },
  ];
  const settings = {
    shopName: "Halfmoon Roasters",
    contactEmail: "hello@halfmoon.example",
    lowStock: 10,
    emailOnOrder: true,
    returnAddress: { line1: "Unit 4, Tanner's Yard", line2: "Mill Road", city: "Bristol", postcode: "BS3 4LT", country: "United Kingdom" },
  };
  return { products, orders, daily, roasts, settings, events: [], nextEvent: 1, lastEventAt: Date.now() };
}

const DRAFT = (p, tone) => {
  const open = tone === "playful" ? `Meet ${p.name}: the bag we keep sneaking back to.` : tone === "technical" ? `${p.name} is a ${p.process.toLowerCase()} lot from ${p.origin}.` : `${p.name} brings the best of ${p.origin} to your morning cup.`;
  return `${open} In the cup expect ${p.notes}, with a clean finish that holds up as it cools. ` +
    `We roast it to a medium development so the ${p.process.toLowerCase()} character comes through without tipping into roastiness. ` +
    `Brew it as a filter at 60 g per litre, or pull it as a long espresso if you like a brighter shot. Roasted to order in Bristol and dispatched within two working days.`;
};

export function makeServer(root = fileURLToPath(new URL(".", import.meta.url))) {
  const db = seed();
  const product = (id) => db.products.find((p) => p.id === id);

  function pollEvents(since) {
    if (Date.now() - db.lastEventAt > 40000) {
      db.lastEventAt = Date.now();
      const p = db.products[(db.nextEvent * 3) % 16];
      const id = db.orders[0].id + 1;
      db.orders.unshift({ id, customer: ["Clara Hughes", "Dev Patel", "Yusuf Kaya", "Erin Walsh"][db.nextEvent % 4], items: `1 × ${p.name}`, total: Math.round((p.price + 3.95) * 100) / 100, status: "Paid", placed: "2026-12-20" });
      db.events.push({ id: db.nextEvent++, kind: "order", text: `New order #${id} — ${p.name}` });
    }
    return db.events.filter((e) => e.id > since);
  }

  async function api(req, path, query, body) {
    const m = req.method;
    let x;
    if (m === "GET" && path === "/api/summary") {
      await wait(600);
      const revenue = db.orders.filter((o) => o.status !== "Refunded").slice(0, 12).reduce((s, o) => s + o.total, 0);
      return [200, {
        kpis: { revenue: Math.round(revenue * 100) / 100, orders: db.daily.slice(7).reduce((a, b) => a + b, 0), subscribers: 312, lowStock: db.products.filter((p) => p.status === "active" && p.stock < db.settings.lowStock).length },
        spark: { revenue: [410, 455, 430, 520, 610, 702, 688], orders: db.daily.slice(7), subscribers: [296, 298, 301, 303, 306, 309, 312] },
        daily: db.daily.map((n, i) => ({ date: `2026-12-${String(6 + i).padStart(2, "0")}`, orders: n })),
        roasts: db.roasts,
        syncDelayed: true,
      }];
    }
    if (m === "GET" && path === "/api/products") { await wait(400); return [200, db.products]; }
    if (m === "PATCH" && (x = path.match(/^\/api\/products\/(\d+)$/))) {
      await wait(500);
      const p = product(+x[1]);
      if (!p) return [404, { error: "Product not found." }];
      const price = body.price === undefined ? p.price : Number(body.price);
      const stock = body.stock === undefined ? p.stock : Number(body.stock);
      if (!(price > 0) || price > 500) return [422, { error: "Price must be between £0.01 and £500.", field: "price" }];
      if (!Number.isInteger(stock) || stock < 0) return [422, { error: "Stock must be a whole number, 0 or more.", field: "stock" }];
      if (body.name !== undefined && !String(body.name).trim()) return [422, { error: "Name can't be empty.", field: "name" }];
      Object.assign(p, { price, stock });
      for (const k of ["name", "status", "notes", "description"]) if (body[k] !== undefined) p[k] = String(body[k]).trim();
      p.updated = "2026-12-20";
      return [200, p];
    }
    if (m === "DELETE" && (x = path.match(/^\/api\/products\/(\d+)$/))) {
      await wait(300);
      const i = db.products.findIndex((p) => p.id === +x[1]);
      if (i < 0) return [404, { error: "Product not found." }];
      db.products.splice(i, 1);
      return [204, null];
    }
    if (m === "GET" && path === "/api/orders") { await wait(1200); return [200, db.orders]; }
    if (m === "POST" && (x = path.match(/^\/api\/orders\/(\d+)\/refund$/))) {
      await wait(800);
      const o = db.orders.find((y) => y.id === +x[1]);
      if (!o) return [404, { error: "Order not found." }];
      if (String(body.pin || "") !== REFUND_PIN) return [403, { error: "That PIN isn't right. Check with the shift manager." }];
      if (o.status === "Refunded") return [409, { error: "This order has already been refunded." }];
      o.status = "Refunded";
      return [200, o];
    }
    if (m === "POST" && path === "/api/writer") {
      const p = product(Number(body.productId));
      if (!p) { await wait(300); return [404, { error: "Choose a product first." }]; }
      await wait(8500);
      return [200, { productId: p.id, draft: DRAFT(p, body.tone), words: DRAFT(p, body.tone).split(/\s+/).length }];
    }
    if (m === "GET" && path === "/api/settings") { await wait(300); return [200, db.settings]; }
    if (m === "PUT" && path === "/api/settings") {
      await wait(700);
      if (!/^\S+@\S+\.\S+$/.test(body.contactEmail || "")) return [422, { error: "Enter a valid contact email.", field: "contactEmail" }];
      const a = body.returnAddress || {};
      if (!a.line1 || !a.city || !a.postcode) return [422, { error: "Return address needs a first line, town and postcode.", field: "line1" }];
      Object.assign(db.settings, { shopName: body.shopName || db.settings.shopName, contactEmail: body.contactEmail, lowStock: Math.max(0, Number(body.lowStock) || 0), emailOnOrder: !!body.emailOnOrder, returnAddress: a });
      return [200, db.settings];
    }
    if (m === "GET" && path === "/api/events") return [200, pollEvents(Number(query.get("since")) || 0)];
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
      const [status, out] = await api(req, path, url.searchParams, body || {});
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

if (process.argv[1] === fileURLToPath(import.meta.url)) makeServer().listen(+(process.argv[2] || 4851), "127.0.0.1");
