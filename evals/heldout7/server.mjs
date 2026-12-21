// Hedgerow Seed Library: static pages from public/ and an in-memory JSON API.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml" };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Photo stand-ins: each crop is drawn as a still life of its produce on a bench, soil or linen.
const LOOKS = {
  Kale: [["#24402a", "#2f5a35", "#3b6b3f"], "leaf"], Broccoli: [["#4b3a5e", "#3d5c35", "#5a4870"], "round"],
  Turnip: [["#e8d27a", "#d8b84a", "#f0e3a8"], "round"], "Broad bean": [["#7a9a4a", "#8fae5a", "#6b8a3e"], "long"],
  "Climbing bean": [["#5a2e5e", "#6e3a70", "#3e5a2a"], "long"], Pea: [["#7fae4f", "#93c060", "#6a9840"], "long"],
  Tomato: [["#c0392b", "#d9482f", "#8e2a20"], "round"], Pepper: [["#e8c547", "#e07a2a", "#c9342a"], "long"],
  Potato: [["#c7a27a", "#b08a62", "#d8b892"], "round"], Squash: [["#e07a2a", "#d0662a", "#8a9aa8"], "big"],
  Cucumber: [["#3d6b34", "#4b7a3e", "#5a8a48"], "long"], Courgette: [["#5f8a3c", "#6f9a48", "#e8b83a"], "long"],
  Beetroot: [["#7a1f3d", "#8e2a4a", "#9c3a5a"], "round"], Carrot: [["#e0742a", "#d0601f", "#6a2a5a"], "long"],
  Parsnip: [["#e8dcb8", "#d8c89a", "#efe6c8"], "long"], Lettuce: [["#8cbf5a", "#9e3a4a", "#a8cf70"], "leaf"],
  Chard: [["#e8c23a", "#d0485a", "#3f7a34"], "leaf"], Rocket: [["#4a7a34", "#5a8a40", "#3a6a2a"], "leaf"],
  Basil: [["#3f8a3a", "#52a048", "#347a30"], "leaf"], Fennel: [["#7a5a3a", "#8a6a4a", "#5a7a3a"], "leaf"],
  Calendula: [["#f08a1a", "#f5a623", "#e0701a"], "flower"], Phacelia: [["#9a8ad0", "#8a7ac0", "#7a6ab4"], "flower"],
};
const GROUNDS = [["#8a6a4a", "#5e4530"], ["#4a3a2a", "#2e2318"], ["#e8e0cc", "#cfc4aa"], ["#6f7a5a", "#465036"]];
const PLOTS = ["Climbing bean", "Squash", "Calendula", "Broad bean", "Fennel", "Tomato"];
const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
function rng(seed) { return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

function still(crop, key) {
  const r = rng(hash(key));
  const between = (a, b) => a + r() * (b - a);
  const [colours, shape] = LOOKS[crop] || LOOKS.Lettuce;
  const [g1, g2] = GROUNDS[hash(key + "g") % GROUNDS.length];
  const pick = () => colours[Math.floor(r() * colours.length)];
  const piece = (x, y, scale) => {
    const c = pick(), a = between(-70, 70).toFixed(0);
    const t = `transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${a}) scale(${scale.toFixed(2)})"`;
    if (shape === "flower") {
      let petals = "";
      for (let k = 0; k < 14; k++) petals += `<ellipse rx="34" ry="11" cx="34" fill="${c}" transform="rotate(${k * 360 / 14})"/>`;
      return `<g ${t}>${petals}<circle r="20" fill="#7a4a1a"/><circle r="20" fill="url(#shade)"/></g>`;
    }
    const d = shape === "leaf" ? `<path d="M-90 0 C-50 -48 50 -52 95 0 C50 52 -50 48 -90 0Z"`
      : shape === "long" ? `<ellipse rx="${between(80, 120).toFixed(0)}" ry="${between(16, 26).toFixed(0)}"`
      : `<ellipse rx="${(shape === "big" ? between(95, 130) : between(42, 66)).toFixed(0)}" ry="${(shape === "big" ? between(80, 110) : between(40, 60)).toFixed(0)}"`;
    const rib = shape === "leaf" ? `<path d="M-88 0 C-20 -6 40 -4 92 0" stroke="rgba(255,255,255,.35)" stroke-width="3" fill="none"/>` : "";
    return `<g ${t}>${d} fill="${c}"/>${d} fill="url(#shade)"/>${rib}</g>`;
  };
  const count = shape === "big" ? 4 : shape === "flower" ? 9 : 12;
  let back = "", front = "";
  for (let k = 0; k < 5; k++) back += piece(between(-40, 680), between(-40, 200), between(0.9, 1.4));
  for (let k = 0; k < count; k++) front += piece(between(60, 580), between(150, 440), between(0.7, 1.15));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" width="640" height="480">
<defs>
<linearGradient id="ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g1}"/><stop offset="1" stop-color="${g2}"/></linearGradient>
<radialGradient id="shade" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></radialGradient>
<radialGradient id="light" cx=".4" cy=".35" r=".85"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>
<filter id="depth" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter>
<filter id="drop" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="6" dy="10" stdDeviation="8" flood-opacity=".35"/></filter>
</defs>
<rect width="640" height="480" fill="url(#ground)"/>
<g filter="url(#depth)" opacity=".85">${back}</g>
<g filter="url(#drop)">${front}</g>
<rect width="640" height="480" fill="url(#light)"/>
</svg>`;
}

function seed() {
  const rows = [
    ["Cavolo Nero", "Kale", "Brassicas", 3, 6, "Tall, dark, crinkled leaves that stand through frost."],
    ["Red Russian", "Kale", "Brassicas", 3, 7, "Flat oak-shaped leaves with purple stems; good for salads young."],
    ["Early Purple Sprouting", "Broccoli", "Brassicas", 4, 5, "Overwinters and crops in the hungry gap of March and April."],
    ["Golden Ball", "Turnip", "Brassicas", 3, 8, "Yellow-fleshed and sweet; pull at tennis-ball size."],
    ["Crimson Flowered", "Broad bean", "Legumes", 2, 4, "Heritage bean with red flowers; saved by members since 2011."],
    ["Aquadulce Claudia", "Broad bean", "Legumes", 10, 11, "Autumn-sown for the earliest beans in late May."],
    ["Blauhilde", "Climbing bean", "Legumes", 5, 6, "Purple pods that turn green when cooked."],
    ["Cherokee Trail of Tears", "Climbing bean", "Legumes", 5, 6, "Black seeds, purple-tinged pods; dries well for winter."],
    ["Kelvedon Wonder", "Pea", "Legumes", 3, 6, "Dwarf, reliable, and quick from sowing to picking."],
    ["Carlin", "Pea", "Legumes", 3, 5, "Old northern field pea for drying and soups."],
    ["Gardener's Delight", "Tomato", "Nightshades", 2, 4, "Cherry tomato with long trusses; the members' favourite."],
    ["Black Krim", "Tomato", "Nightshades", 2, 3, "Dark beefsteak; best in the polytunnel."],
    ["Latah", "Tomato", "Nightshades", 2, 4, "Very early bush type for short, cool summers."],
    ["Hungarian Hot Wax", "Pepper", "Nightshades", 2, 3, "Pale yellow to red, moderately hot, sets fruit outdoors."],
    ["Pink Fir Apple", "Potato", "Nightshades", 3, 4, "Knobbly salad potato; tubers, collected at the shed."],
    ["Uchiki Kuri", "Squash", "Cucurbits", 4, 5, "Orange onion-squash that stores until March."],
    ["Crown Prince", "Squash", "Cucurbits", 4, 5, "Blue-grey skin, deep orange flesh, keeps for months."],
    ["Marketmore", "Cucumber", "Cucurbits", 4, 6, "Outdoor ridge cucumber, tolerant of mildew."],
    ["Romanesco", "Courgette", "Cucurbits", 4, 6, "Ribbed, nutty courgette with edible flowers."],
    ["Boltardy", "Beetroot", "Roots", 3, 7, "Slow to bolt, so it can be sown early."],
    ["Chioggia", "Beetroot", "Roots", 4, 7, "Pink and white rings inside; sweet raw."],
    ["Autumn King", "Carrot", "Roots", 4, 6, "Large, late carrot for storing in sand."],
    ["Purple Haze", "Carrot", "Roots", 4, 6, "Purple outside, orange inside."],
    ["Hollow Crown", "Parsnip", "Roots", 3, 5, "Long roots that sweeten after the first frosts."],
    ["Lollo Rosso", "Lettuce", "Salads", 3, 8, "Frilly red loose-leaf; pick a few leaves at a time."],
    ["Little Gem", "Lettuce", "Salads", 3, 8, "Small sweet cos, quick to heart."],
    ["Bright Lights", "Chard", "Salads", 4, 7, "Stems in yellow, pink and orange; crops for a year."],
    ["Wild Rocket", "Rocket", "Salads", 4, 9, "Peppery perennial; slow to run to seed."],
    ["Genovese", "Basil", "Herbs", 4, 6, "Large-leaved sweet basil for pesto; indoors early."],
    ["Bronze Fennel", "Fennel", "Herbs", 4, 6, "Feathery bronze leaves; loved by hoverflies."],
    ["Calendula Indian Prince", "Calendula", "Flowers", 3, 6, "Deep orange petals; edible and draws pests off beans."],
    ["Phacelia", "Phacelia", "Flowers", 3, 9, "Green manure with lavender flowers bees adore."],
  ];
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const varieties = rows.map(([name, crop, family, from, to, note], i) => ({
    id: slug(`${crop} ${name}`),
    name, crop, family, note,
    sowFrom: from, sowTo: to,
    window: `${MONTHS[from - 1]}–${MONTHS[to - 1]}`,
    packets: [14, 6, 3, 9, 22, 11, 0, 5, 18, 4, 26, 7, 2, 8, 6, 12, 10, 4, 9, 15, 7, 13, 8, 5, 20, 16, 11, 9, 3, 6, 19, 24][i],
    photo: `/img/${slug(`${crop} ${name}`)}.svg`,
    companions: [],
  }));
  const byId = Object.fromEntries(varieties.map((v) => [v.id, v]));
  const pair = (a, ...b) => (byId[a].companions = b);
  pair("tomato-gardener-s-delight", "basil-genovese", "calendula-calendula-indian-prince", "lettuce-little-gem");
  pair("climbing-bean-blauhilde", "squash-uchiki-kuri", "calendula-calendula-indian-prince", "lettuce-lollo-rosso");
  pair("carrot-autumn-king", "pea-kelvedon-wonder", "lettuce-little-gem", "rocket-wild-rocket");
  for (const v of varieties) if (!v.companions.length) v.companions = ["calendula-calendula-indian-prince", "phacelia-phacelia", "lettuce-lollo-rosso"].filter((c) => c !== v.id);

  const slots = ["10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "13:00"].map((time, i) => ({ time, capacity: 10, taken: [6, 9, 7, 5, 6, 4, 5][i] }));
  const people = ["June Hartley", "Sam Okoro", "Bea Lindgren", "Raf Morales", "Ines Duarte", "Kit Fairbairn", "Noor Haddad", "Ollie Brandt", "Petra Nowak", "Dev Raman", "Ruth Achterberg", "Tomasz Bielski", "Ama Owusu", "Hugh Penrose", "Lena Vogt", "Yusuf Kaya", "Cerys Pugh", "Marta Silva", "Ian McRae", "Sofia Bianchi", "Gwen Abbott", "Ravi Menon"];
  const requests = [];
  let n = 1001;
  slots.forEach((s, si) => {
    for (let k = 0; k < s.taken; k++) {
      const i = requests.length;
      const items = [varieties[(i * 7) % 32], varieties[(i * 11 + 3) % 32], varieties[(i * 5 + 9) % 32]].slice(0, 1 + (i % 3));
      requests.push({
        id: n++, slot: s.time, member: people[(i * 5) % people.length],
        items: items.map((v) => ({ id: v.id, name: v.name, crop: v.crop, qty: 1 + ((i + v.name.length) % 2) })),
        status: si < 2 && k < s.taken - 2 ? "collected" : "waiting",
        collectedAt: si < 2 && k < s.taken - 2 ? `${s.time.slice(0, 3)}${String(4 + k * 3).padStart(2, "0")}` : null,
      });
    }
  });

  const returns = [
    { id: 1, variety: "Crimson Flowered", crop: "Broad bean", grams: 180, site: "Ash Grove allotments", member: "June Hartley", logged: "2026-10-04" },
    { id: 2, variety: "Gardener's Delight", crop: "Tomato", grams: 6, site: "Back garden, Mill St", member: "Sam Okoro", logged: "2026-10-09" },
    { id: 3, variety: "Blauhilde", crop: "Climbing bean", grams: 140, site: "Ash Grove allotments", member: "Ines Duarte", logged: "2026-10-12" },
    { id: 4, variety: "Bronze Fennel", crop: "Fennel", grams: 22, site: "Riverside community garden", member: "Kit Fairbairn", logged: "2026-10-18" },
    { id: 5, variety: "Carlin", crop: "Pea", grams: 260, site: "Hillside plots", member: "Raf Morales", logged: "2026-10-27" },
    { id: 6, variety: "Calendula Indian Prince", crop: "Calendula", grams: 35, site: "School garden", member: "Noor Haddad", logged: "2026-11-02" },
  ];
  const gallery = [
    ["Drying Blauhilde pods in the shed", "Ines D."], ["Crown Prince curing on the bench", "Hugh P."], ["Calendula gone to seed, plot 14", "Noor H."],
    ["Threshing broad beans", "June H."], ["Fennel heads in paper bags", "Kit F."], ["Seed tomatoes fermenting", "Sam O."],
  ].map(([caption, by], i) => ({ caption, by, photo: `/img/plot-${i + 1}.svg` }));

  const members = [{ id: 1, name: "Maya Thorne", email: "maya@example.org", password: "seedling", site: "Ash Grove allotments" }];
  return { varieties, byId, slots, requests, returns, gallery, members, sessions: new Map(), day: { date: "Saturday 16 January", closed: false }, next: { request: n, ret: 7, member: 2 } };
}

export function makeServer(root = fileURLToPath(new URL(".", import.meta.url))) {
  const db = seed();
  const memberFor = (req) => db.sessions.get(String(req.headers.authorization || "").replace(/^Bearer /, ""));
  const signIn = (m) => { const token = randomUUID(); db.sessions.set(token, m); return { token, member: { name: m.name, email: m.email, site: m.site } }; };

  async function api(req, path, body) {
    const m = req.method;
    let x;
    if (m === "GET" && path === "/api/varieties") { await wait(450); return [200, db.varieties]; }
    if (m === "GET" && path === "/api/slots") { await wait(250); return [200, { date: db.day.date, closed: db.day.closed, slots: db.slots.map((s) => ({ time: s.time, left: s.capacity - s.taken })) }]; }
    if (m === "GET" && path === "/api/gallery") { await wait(300); return [200, db.gallery]; }
    if (m === "GET" && path === "/api/returns") { await wait(600); return [200, db.returns.slice().reverse()]; }
    if (m === "GET" && path === "/api/desk") { await wait(1500); return [200, { date: db.day.date, closed: db.day.closed, requests: db.requests }]; }

    if (m === "POST" && path === "/api/accounts") {
      await wait(900);
      const name = String(body.name || "").trim(), email = String(body.email || "").trim().toLowerCase(), password = String(body.password || "");
      if (!name) return [422, { error: "Tell us your name.", field: "name" }];
      if (!/^\S+@\S+\.\S+$/.test(email)) return [422, { error: "Enter a valid email address.", field: "email" }];
      if (password.length < 8) return [422, { error: "Use at least 8 characters for your password.", field: "password" }];
      if (db.members.some((y) => y.email === email)) return [409, { error: "That email already has an account. Sign in instead.", field: "email" }];
      const mem = { id: db.next.member++, name, email, password, site: String(body.site || "") };
      db.members.push(mem);
      return [201, signIn(mem)];
    }
    if (m === "POST" && path === "/api/session") {
      await wait(700);
      const mem = db.members.find((y) => y.email === String(body.email || "").trim().toLowerCase() && y.password === body.password);
      if (!mem) return [401, { error: "That email and password don't match an account." }];
      return [200, signIn(mem)];
    }
    if (m === "POST" && path === "/api/requests") {
      await wait(1100);
      const mem = memberFor(req);
      if (!mem) return [401, { error: "Sign in to send a request." }];
      if (db.day.closed) return [409, { error: "This swap day is closed to new requests." }];
      const slot = db.slots.find((s) => s.time === body.slot);
      if (!slot) return [422, { error: "Choose a collection time." }];
      if (slot.taken >= slot.capacity) return [409, { error: `${slot.time} is full. Pick another time.` }];
      const items = Array.isArray(body.items) ? body.items : [];
      if (!items.length) return [422, { error: "Add at least one packet." }];
      for (const it of items) {
        const v = db.byId[it.id];
        if (!v) return [404, { error: "One of those varieties is no longer listed." }];
        if (!(it.qty >= 1 && it.qty <= 3)) return [422, { error: `Up to 3 packets of ${v.name}.` }];
        if (v.packets < it.qty) return [409, { error: `Only ${v.packets} packets of ${v.name} left.` }];
      }
      for (const it of items) db.byId[it.id].packets -= it.qty;
      slot.taken++;
      const r = { id: db.next.request++, slot: slot.time, member: mem.name, notes: String(body.notes || ""), items: items.map((it) => ({ id: it.id, name: db.byId[it.id].name, crop: db.byId[it.id].crop, qty: it.qty })), status: "waiting", collectedAt: null };
      db.requests.push(r);
      return [201, { request: r, date: db.day.date }];
    }
    if (m === "POST" && (x = path.match(/^\/api\/requests\/(\d+)\/collect$/))) {
      await wait(400);
      if (db.day.closed) return [409, { error: "The swap day is closed." }];
      const r = db.requests.find((y) => y.id === +x[1]);
      if (!r) return [404, { error: "Request not found." }];
      r.status = "collected";
      r.collectedAt = new Date().toTimeString().slice(0, 5);
      return [200, r];
    }
    if (m === "POST" && path === "/api/swapday/close") {
      await wait(2200);
      if (db.day.closed) return [409, { error: "Already closed." }];
      let released = 0;
      for (const r of db.requests) if (r.status === "waiting") {
        r.status = "released";
        for (const it of r.items) if (db.byId[it.id]) db.byId[it.id].packets += it.qty;
        released++;
      }
      db.day.closed = true;
      return [200, { released }];
    }
    if (m === "POST" && path === "/api/returns") {
      await wait(800);
      const mem = memberFor(req);
      if (!mem) return [401, { error: "Sign in to log a return." }];
      const v = db.byId[body.variety];
      const grams = Number(body.grams);
      if (!v) return [422, { error: "Choose the variety you saved.", field: "variety" }];
      if (!(grams > 0 && grams < 5000)) return [422, { error: "Enter the weight in grams.", field: "grams" }];
      const r = { id: db.next.ret++, variety: v.name, crop: v.crop, grams, site: String(body.site || mem.site || ""), member: mem.name, logged: new Date().toISOString().slice(0, 10) };
      db.returns.push(r);
      return [201, r];
    }
    return [404, { error: "Not found" }];
  }

  return createServer(async (req, res) => {
    let path, x;
    try { path = new URL("http://x" + req.url).pathname; } catch { res.writeHead(400); return res.end(); }
    if ((x = path.match(/^\/img\/([a-z0-9-]+)\.svg$/))) {
      const plot = x[1].match(/^plot-(\d+)$/);
      const crop = plot ? PLOTS[(+plot[1] - 1) % PLOTS.length] : db.byId[x[1]]?.crop;
      if (!crop) { res.writeHead(404); return res.end(); }
      await wait(400 + (hash(x[1]) % 1100));
      res.writeHead(200, { "content-type": "image/svg+xml", "cache-control": "no-store" });
      return res.end(still(crop, x[1]));
    }
    if (path.startsWith("/api/")) {
      let raw = "";
      for await (const c of req) raw += c;
      let body = {};
      try { body = raw ? JSON.parse(raw) : {}; } catch { res.writeHead(400); return res.end(); }
      const [status, out] = await api(req, path, body || {});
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
