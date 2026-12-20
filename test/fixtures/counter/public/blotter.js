import { api, money, signed, typing, account } from "/app.js";

const body = document.querySelector("#blotter tbody");
const filter = document.querySelector("#filter");
const status = document.querySelector("#feed-status");
const pnlOut = document.querySelector("#day-pnl");
let quotes = [], held = new Map(), view = "all", cursor = 0, dayPnl = 0;

const visible = () => {
  const f = filter.value.trim().toLowerCase();
  return quotes.filter((q) => (view === "all" || (view === "watched" ? q.watched : Math.abs(q.chg) >= 2)) && (!f || q.sym.toLowerCase().includes(f) || q.name.toLowerCase().includes(f)));
};

function row(q) {
  const tr = document.createElement("tr");
  tr.dataset.sym = q.sym;
  tr.tabIndex = -1;
  tr.innerHTML = `<td><a href="/ticket.html?sym=${q.sym}">${q.sym}</a></td><td>${q.name}</td><td>${q.venue}</td>
    <td class="num" data-k="bid"></td><td class="num" data-k="ask"></td><td class="num" data-k="last"></td><td class="num" data-k="chg"></td><td class="num" data-k="vol"></td>
    <td><button class="star" aria-label="Watch ${q.sym}" aria-keyshortcuts="W" aria-pressed="${q.watched}">${q.watched ? "★" : "☆"}</button></td>`;
  fill(tr, q);
  tr.querySelector(".star").addEventListener("click", () => toggleWatch(q));
  return tr;
}

function fill(tr, q, dir) {
  const set = (k, text) => { const td = tr.querySelector(`[data-k=${k}]`); td.textContent = text; if (dir && k !== "vol") { td.classList.remove("up", "down"); void td.offsetWidth; td.classList.add(dir); } };
  set("bid", money(q.bid)); set("ask", money(q.ask)); set("last", money(q.last)); set("chg", signed(q.chg));
  set("vol", q.vol.toLocaleString("en-GB"));
  tr.querySelector("[data-k=chg]").className = `num ${q.chg >= 0 ? "pos" : "neg"}`;
}

function render() {
  const rows = visible();
  body.replaceChildren(...rows.map(row));
  cursor = Math.min(cursor, Math.max(0, rows.length - 1));
  markCursor(false);
  document.querySelector("#count").textContent = `${rows.length} of ${quotes.length}`;
}

function markCursor(focus = true) {
  const trs = body.rows;
  for (const tr of trs) tr.classList.remove("cursor");
  const tr = trs[cursor];
  if (!tr) return;
  tr.classList.add("cursor");
  if (focus) { tr.focus({ preventScroll: true }); tr.scrollIntoView({ block: "nearest" }); }
}

async function toggleWatch(q) {
  const was = q.watched;
  q.watched = !was;
  const btn = body.querySelector(`tr[data-sym=${q.sym}] .star`);
  const paint = () => { if (btn) { btn.setAttribute("aria-pressed", q.watched); btn.textContent = q.watched ? "★" : "☆"; } };
  paint();
  try { await api(`/api/watch/${q.sym}`, { method: "PUT", body: { on: q.watched } }); }
  catch { q.watched = was; paint(); status.textContent = `Could not update the watchlist for ${q.sym}.`; }
  if (view === "watched") render();
}

function selectTab(v) {
  view = v;
  for (const t of document.querySelectorAll("[role=tab]")) t.setAttribute("aria-selected", t.dataset.view === v);
  cursor = 0;
  render();
}
for (const t of document.querySelectorAll("[role=tab]")) t.addEventListener("click", () => selectTab(t.dataset.view));
filter.addEventListener("input", () => { cursor = 0; render(); });

addEventListener("keydown", (e) => {
  if (e.key === "Escape" && document.activeElement === filter) { filter.value = ""; filter.blur(); render(); return; }
  if (typing(e) || e.metaKey || e.ctrlKey || e.altKey) return;
  const q = visible()[cursor];
  const keys = {
    "/": () => filter.focus(),
    1: () => selectTab("all"), 2: () => selectTab("watched"), 3: () => selectTab("movers"),
    j: () => { cursor = Math.min(cursor + 1, body.rows.length - 1); markCursor(); },
    k: () => { cursor = Math.max(cursor - 1, 0); markCursor(); },
    ArrowDown: () => keys.j(), ArrowUp: () => keys.k(),
    w: () => q && toggleWatch(q),
    Enter: () => q && (location.href = `/ticket.html?sym=${q.sym}`),
    b: () => q && (location.href = `/ticket.html?sym=${q.sym}&side=buy`),
    s: () => q && (location.href = `/ticket.html?sym=${q.sym}&side=sell`),
  };
  const f = keys[e.key];
  if (f) { e.preventDefault(); f(); }
});

// Prices move locally between snapshots, a few instruments per tick.
function tick() {
  for (let n = 0; n < 6; n++) {
    const q = quotes[Math.floor(Math.random() * quotes.length)];
    const step = +(q.last * (Math.random() - 0.5) * 0.004).toFixed(2) || 0.01;
    const spread = q.ask - q.bid;
    q.last = +(q.last + step).toFixed(2);
    q.bid = +(q.last - spread / 2).toFixed(2);
    q.ask = +(q.last + spread / 2).toFixed(2);
    q.chg = +(q.chg + (step / q.last) * 100).toFixed(2);
    q.vol += Math.floor(Math.random() * 400);
    if (held.has(q.sym)) dayPnl += step * held.get(q.sym);
    const tr = body.querySelector(`tr[data-sym=${q.sym}]`);
    if (tr) fill(tr, q, step >= 0 ? "up" : "down");
  }
  pnlOut.textContent = signed(dayPnl);
  pnlOut.className = `figure ${dayPnl >= 0 ? "pos" : "neg"}`;
}

async function start() {
  try {
    const [qs, ps, fs, acct] = await Promise.all([api("/api/quotes"), api("/api/positions"), api("/api/fills"), account()]);
    quotes = qs;
    held = new Map(ps.map((p) => [p.sym, p.qty]));
    dayPnl = acct ? acct.dayPnl : 0;
    status.textContent = "";
    render();
    document.querySelector("#fills tbody").replaceChildren(...fs.map((f) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td>${f.time}</td><td>${f.sym}</td><td class="side-${f.side}">${f.side === "buy" ? "Buy" : "Sell"}</td><td class="num">${f.qty.toLocaleString("en-GB")}</td><td class="num">${money(f.px)}</td>`;
      return tr;
    }));
    setInterval(tick, 400);
  } catch {
    status.textContent = "Something went wrong.";
  }
}
start();
