// Small-fleet maintenance log: static pages from public/ and an in-memory JSON API.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml" };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const jitter = (lo, hi) => wait(lo + Math.floor(Math.random() * (hi - lo)));

function seed() {
  const depots = [
    { id: 1, name: "Bristol Avonmouth", address: "Unit 4, Kings Weston Lane, Bristol BS11 8AZ", manager: "Priya Shah", created: "2023-03-14" },
    { id: 2, name: "Cardiff Docks", address: "Ocean Way, Cardiff CF24 5PE", manager: "Rhys Morgan", created: "2023-09-02" },
    { id: 3, name: "Swindon North", address: "Kembrey Park, Swindon SN2 8YY", manager: "Dan Okafor", created: "2024-06-20" },
  ];
  const members = [
    { id: 1, name: "Priya Shah", email: "priya@harbourlogistics.co.uk", role: "Fleet manager" },
    { id: 2, name: "Rhys Morgan", email: "rhys@harbourlogistics.co.uk", role: "Depot lead" },
    { id: 3, name: "Dan Okafor", email: "dan@harbourlogistics.co.uk", role: "Depot lead" },
    { id: 4, name: "Ellie Tran", email: "ellie@harbourlogistics.co.uk", role: "Mechanic" },
  ];
  const models = [
    ["Ford Transit Custom", "Van"], ["Mercedes Sprinter 314", "Van"], ["Vauxhall Vivaro", "Van"], ["Iveco Daily 72C", "Truck"],
    ["DAF LF 180", "Truck"], ["Toyota Corolla Estate", "Car"], ["Ford Transit 350 L3", "Van"], ["Renault Master", "Van"],
  ];
  const drivers = ["Sam Patel", "Grace Lewis", "Tomasz Nowak", "Aisha Bello", "Kieran Doyle", "Megan Hughes", "Olu Adeyemi", "Chris Ward", "Hannah Price", "Jamal Reid", "Lucy Evans", "Ben Carter", ""];
  const letters = "ABCDEFGHJKLMNPRSTVWXY";
  const vehicles = [];
  for (let i = 0; i < 26; i++) {
    const [model, type] = models[(i * 3) % models.length];
    const reg = `${["WU", "CY", "AV", "WN", "LK", "YP"][i % 6]}${String(18 + (i % 7)).padStart(2, "0")} ${letters[(i * 5) % 21]}${letters[(i * 7 + 2) % 21]}${letters[(i * 11 + 4) % 21]}`;
    const status = i % 9 === 4 ? "Off road" : i % 5 === 2 ? "Service due" : "Active";
    const mot = new Date(Date.UTC(2027, (i * 5) % 12, 1 + ((i * 7) % 27)));
    const svc = new Date(Date.UTC(2026, 11, 1 + ((i * 13) % 60)));
    vehicles.push({
      id: i + 1, reg, model, type, depotId: depots[i % 3].id, status,
      driver: drivers[i % drivers.length], mileage: 18000 + ((i * 7919) % 120000),
      nextMot: mot.toISOString().slice(0, 10), nextService: svc.toISOString().slice(0, 10),
      notes: i % 4 === 0 ? "Nearside sliding door sticks in cold weather." : "",
      updatedAt: `2026-12-${String(2 + (i % 17)).padStart(2, "0")}T0${(i % 8) + 1}:20:00Z`, updatedBy: members[i % 4].name,
    });
  }
  const types = ["Annual service", "Interim service", "MOT", "Tyres", "Brakes", "Repair"];
  const garages = [["Avonside Commercials", "0117 496 0381"], ["Docks Truck & Van", "029 2018 0422"], ["Kembrey Motors", "01793 960 115"]];
  const services = [];
  for (let i = 0; i < 40; i++) {
    const v = vehicles[(i * 7) % vehicles.length];
    const g = garages[v.depotId - 1];
    services.push({
      id: i + 1, vehicleId: v.id, type: types[i % types.length], date: new Date(Date.UTC(2026, (i * 3) % 12, 1 + ((i * 5) % 27))).toISOString().slice(0, 10),
      garage: g[0], phone: g[1], cost: Math.round((120 + ((i * 2713) % 1600)) * 100) / 100, currency: "GBP", odometer: v.mileage - ((i * 431) % 9000), notes: "",
      by: members[i % 4].name,
    });
  }
  services.sort((a, b) => b.date.localeCompare(a.date));
  const checks = [];
  for (let i = 0; i < 8; i++) {
    const v = vehicles[(i * 5) % vehicles.length];
    checks.push({ id: i + 1, vehicleId: v.id, driver: v.driver || "Pool driver", date: `2026-12-${String(19 - i).padStart(2, "0")}`, defects: i === 2 ? ["Lights"] : i === 5 ? ["Tyres", "Mirrors"] : [] });
  }
  const workspace = { name: "Harbour Logistics", country: "GB", currency: "GBP", distance: "mi", motReminders: true, weeklyDigest: false };
  return { depots, members, vehicles, services, checks, workspace, next: { depot: 4, member: 5, service: 41, check: 9 } };
}

export function makeServer(root = fileURLToPath(new URL(".", import.meta.url))) {
  const db = seed();
  const depotName = (id) => db.depots.find((d) => d.id === id)?.name || "";
  const withDepot = (v) => ({ ...v, depot: depotName(v.depotId) });
  const withVehicle = (x) => { const v = db.vehicles.find((y) => y.id === x.vehicleId); return { ...x, reg: v?.reg, model: v?.model }; };

  function answer(q) {
    const s = q.toLowerCase();
    const today = "2026-12-20";
    const addDays = (n) => new Date(Date.parse(today) + n * 864e5).toISOString().slice(0, 10);
    const rows = (list) => list.map((v) => ({ id: v.id, label: `${v.reg} · ${v.model}`, detail: v.detail }));
    if (/\bmots?\b/.test(s)) {
      const due = db.vehicles.filter((v) => v.nextMot <= addDays(60)).map((v) => ({ ...v, detail: `MOT ${v.nextMot}` }));
      return { text: due.length ? `${due.length} vehicle${due.length > 1 ? "s have" : " has"} an MOT due in the next 60 days.` : "No MOTs are due in the next 60 days.", rows: rows(due) };
    }
    if (/off.?road/.test(s)) {
      const off = db.vehicles.filter((v) => v.status === "Off road").map((v) => ({ ...v, detail: depotName(v.depotId) }));
      return { text: `${off.length} vehicle${off.length === 1 ? " is" : "s are"} off road.`, rows: rows(off) };
    }
    if (/servic|overdue/.test(s)) {
      const due = db.vehicles.filter((v) => v.nextService <= addDays(14)).map((v) => ({ ...v, detail: `Service ${v.nextService}` }));
      return { text: `${due.length} vehicle${due.length === 1 ? " is" : "s are"} due a service by ${addDays(14)}.`, rows: rows(due) };
    }
    if (/spend|spent|cost/.test(s)) {
      const yr = db.services.filter((x) => x.date.startsWith("2026"));
      const total = yr.reduce((a, x) => a + x.cost, 0);
      return { text: `Recorded maintenance spend in 2026 is £${total.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} across ${yr.length} services.`, rows: [] };
    }
    if (/how many|count|vehicles/.test(s)) {
      const parts = db.depots.map((d) => `${d.name}: ${db.vehicles.filter((v) => v.depotId === d.id).length}`);
      return { text: `There are ${db.vehicles.length} vehicles. ${parts.join(", ")}.`, rows: [] };
    }
    if (/defect|check/.test(s)) {
      const bad = db.checks.filter((c) => c.defects.length).map((c) => { const v = db.vehicles.find((y) => y.id === c.vehicleId); return { ...v, detail: `${c.date}: ${c.defects.join(", ")}` }; });
      return { text: `${bad.length} of the last ${db.checks.length} walkaround checks reported defects.`, rows: rows(bad) };
    }
    return { text: "I can answer questions about this workspace's vehicles, services, MOTs, spend and walkaround checks. Try “Which MOTs are due soon?”", rows: [] };
  }

  async function api(req, path, body, query) {
    const m = req.method;
    let x;
    if (m === "GET" && path === "/api/workspace") { await jitter(120, 300); return [200, db.workspace]; }
    if (m === "PATCH" && path === "/api/workspace") {
      await jitter(400, 800);
      for (const k of ["name", "country", "currency", "distance"]) if (typeof body[k] === "string" && body[k].trim()) db.workspace[k] = body[k].trim();
      for (const k of ["motReminders", "weeklyDigest"]) if (typeof body[k] === "boolean") db.workspace[k] = body[k];
      return [200, db.workspace];
    }
    if (m === "GET" && path === "/api/members") { await jitter(150, 350); return [200, db.members]; }
    if (m === "POST" && path === "/api/members") {
      await jitter(500, 900);
      const email = String(body.email || "").trim();
      if (!/^\S+@\S+\.\S+$/.test(email)) return [422, { error: "Enter a valid email address." }];
      if (db.members.some((y) => y.email === email)) return [409, { error: "That person is already in this workspace." }];
      const mem = { id: db.next.member++, name: email.split("@")[0], email, role: body.role || "Driver", invited: true };
      db.members.push(mem);
      return [201, mem];
    }
    if (m === "GET" && path === "/api/depots") {
      await jitter(200, 450);
      return [200, db.depots.map((d) => ({ ...d, vehicles: db.vehicles.filter((v) => v.depotId === d.id).length }))];
    }
    if (m === "POST" && path === "/api/depots") {
      await jitter(700, 1200);
      const name = String(body.name || "").trim();
      if (!name) return [422, { error: "Give the depot a name." }];
      const d = { id: db.next.depot++, name, address: String(body.address || "").trim(), manager: String(body.manager || "").trim(), created: "2026-12-20" };
      db.depots.push(d);
      return [201, { ...d, vehicles: 0 }];
    }
    if (m === "GET" && path === "/api/vehicles") {
      await jitter(1000, 1800);
      const depot = +query.get("depot") || 0;
      return [200, db.vehicles.filter((v) => !depot || v.depotId === depot).map(withDepot)];
    }
    if ((x = path.match(/^\/api\/vehicles\/(\d+)$/))) {
      const v = db.vehicles.find((y) => y.id === +x[1]);
      if (!v) return [404, { error: "Vehicle not found." }];
      if (m === "GET") { await jitter(250, 500); return [200, withDepot(v)]; }
      if (m === "PATCH") {
        await jitter(600, 1100);
        for (const k of ["driver", "status", "nextMot", "nextService", "notes"]) if (typeof body[k] === "string") v[k] = body[k].trim();
        if (body.depotId && db.depots.some((d) => d.id === +body.depotId)) v.depotId = +body.depotId;
        if (Number.isFinite(+body.mileage) && +body.mileage > 0) v.mileage = Math.round(+body.mileage);
        v.updatedAt = new Date().toISOString();
        v.updatedBy = body.by || "Priya Shah";
        return [200, withDepot(v)];
      }
    }
    if (m === "GET" && path === "/api/services") {
      await jitter(300, 600);
      const vid = +query.get("vehicle") || 0;
      return [200, db.services.filter((s) => !vid || s.vehicleId === vid).map(withVehicle)];
    }
    if (m === "POST" && path === "/api/services") {
      await jitter(900, 1500);
      const v = db.vehicles.find((y) => y.id === +body.vehicleId);
      if (!v) return [422, { error: "Choose a vehicle." }];
      if (!/^\d{4}-\d{2}-\d{2}$/.test(body.date || "")) return [422, { error: "Enter the service date." }];
      const cost = Number(body.cost);
      if (!Number.isFinite(cost) || cost < 0) return [422, { error: "Enter the cost." }];
      const s = {
        id: db.next.service++, vehicleId: v.id, type: String(body.type || "Repair"), date: body.date, garage: String(body.garage || "").trim(),
        phone: String(body.phone || "").trim(), cost: Math.round(cost * 100) / 100, currency: String(body.currency || "GBP"),
        odometer: +body.odometer || null, notes: String(body.notes || "").trim(), by: "Priya Shah",
      };
      db.services.unshift(s);
      if (s.odometer && s.odometer > v.mileage) v.mileage = s.odometer;
      return [201, withVehicle(s)];
    }
    if (m === "GET" && path === "/api/checks") { await jitter(250, 500); return [200, db.checks.map(withVehicle)]; }
    if (m === "POST" && path === "/api/checks") {
      await jitter(600, 1000);
      const v = db.vehicles.find((y) => y.id === +body.vehicleId);
      if (!v) return [422, { error: "Choose a vehicle." }];
      const norm = (r) => String(r || "").toUpperCase().replace(/\s+/g, "");
      if (norm(body.plate) !== norm(v.reg)) return [422, { error: "The registration you typed does not match the vehicle chosen." }];
      const c = { id: db.next.check++, vehicleId: v.id, driver: String(body.driver || "").trim() || "Pool driver", date: "2026-12-20", defects: Array.isArray(body.defects) ? body.defects.map(String) : [] };
      db.checks.unshift(c);
      return [201, withVehicle(c)];
    }
    if (m === "POST" && path === "/api/ask") {
      await jitter(1200, 2800);
      const q = String(body.q || "").trim();
      if (!q) return [422, { error: "Type a question." }];
      return [200, answer(q)];
    }
    return [404, { error: "Not found" }];
  }

  return createServer(async (req, res) => {
    let url;
    try { url = new URL("http://x" + req.url); } catch { res.writeHead(404); return res.end(); }
    const path = url.pathname;
    if (path.startsWith("/api/")) {
      let raw = "";
      for await (const c of req) raw += c;
      let body = {};
      try { body = raw ? JSON.parse(raw) : {}; } catch { res.writeHead(400); return res.end(); }
      if (!body || typeof body !== "object") body = {};
      const [status, out] = await api(req, path, body, url.searchParams);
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
