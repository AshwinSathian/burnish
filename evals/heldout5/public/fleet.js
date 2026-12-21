import { api, esc, fmtDate, statusBadge, icons, toast } from "./app.js";

const body = document.getElementById("fleet-body");
const form = document.getElementById("fleet-filters");
const menu = document.getElementById("row-menu");
const sheet = document.getElementById("quick-sheet");
const small = matchMedia("(max-width: 760px)");
let vehicles = [];
let sort = { key: "reg", dir: 1 };
let menuFor = null;

document.getElementById("t-refresh").innerHTML = icons.refresh;
document.getElementById("t-print").innerHTML = icons.print;

async function load() {
  body.innerHTML = '<tr><td colspan="9" class="loading">Loading vehicles…</td></tr>';
  try {
    vehicles = await api("/api/vehicles");
    render();
  } catch (e) {
    body.innerHTML = `<tr><td colspan="9" class="error">${esc(e.message)} <button type="button" id="retry">Try again</button></td></tr>`;
    document.getElementById("retry").onclick = load;
  }
}

function render() {
  const q = form.querySelector("#f-q").value.trim().toLowerCase();
  const depot = form.querySelector("#f-depot").value;
  const status = form.querySelector("#f-status").value;
  const type = form.querySelector("#f-type").value;
  const rows = vehicles
    .filter((v) => (!q || `${v.reg} ${v.model} ${v.driver}`.toLowerCase().includes(q)) && (!depot || v.depot === depot) && (!status || v.status === status) && (!type || v.type === type))
    .sort((a, b) => (typeof a[sort.key] === "number" ? a[sort.key] - b[sort.key] : String(a[sort.key]).localeCompare(String(b[sort.key]))) * sort.dir);
  document.getElementById("fleet-count").textContent = rows.length === vehicles.length ? `${vehicles.length} vehicles` : `${rows.length} of ${vehicles.length} vehicles`;
  body.innerHTML = rows.length ? rows.map((v) => `
    <tr data-id="${v.id}">
      <td><a class="plate" href="vehicle.html?id=${v.id}">${esc(v.reg)}</a></td>
      <td class="hide-sm">${esc(v.model)}</td>
      <td class="hide-sm">${esc(v.depot)}</td>
      <td class="hide-sm">${v.driver ? esc(v.driver) : '<span class="muted">Unassigned</span>'}</td>
      <td>${statusBadge(v.status)}</td>
      <td class="num hide-sm">${v.mileage.toLocaleString("en-GB")}</td>
      <td>${fmtDate(v.nextMot)}</td>
      <td class="hide-sm">${fmtDate(v.nextService)}</td>
      <td class="hide-sm"><div class="row-actions">
        <a class="btn icon-btn" href="log.html?vehicle=${v.id}" aria-label="Log service for ${esc(v.reg)}" title="Log service">${icons.wrench}</a>
        <a class="btn icon-btn" href="vehicle.html?id=${v.id}" aria-label="Edit ${esc(v.reg)}" title="Edit">${icons.pencil}</a>
        <button type="button" class="icon-btn" data-menu="${v.id}" aria-label="More actions for ${esc(v.reg)}" title="More actions">${icons.more}</button>
      </div></td>
    </tr>`).join("") : '<tr><td colspan="9" class="empty">No vehicles match these filters.</td></tr>';
}

function openSheet(v) {
  document.getElementById("qs-title").textContent = v.reg;
  document.getElementById("qs-model").textContent = `${v.model} · ${v.depot}`;
  document.getElementById("qs-details").innerHTML = [
    ["Status", statusBadge(v.status)], ["Driver", esc(v.driver || "Unassigned")], ["Mileage", v.mileage.toLocaleString("en-GB")],
    ["Next MOT", fmtDate(v.nextMot)], ["Next service", fmtDate(v.nextService)],
  ].map(([k, val]) => `<dt>${k}</dt><dd>${val}</dd>`).join("");
  document.getElementById("qs-open").href = `vehicle.html?id=${v.id}`;
  document.getElementById("qs-log").href = `log.html?vehicle=${v.id}`;
  sheet.showModal();
}
sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });

body.addEventListener("click", (e) => {
  const mb = e.target.closest("[data-menu]");
  if (mb) {
    menuFor = vehicles.find((v) => v.id === +mb.dataset.menu);
    const r = mb.getBoundingClientRect();
    menu.querySelector('[data-act="road"]').hidden = menuFor.status === "Off road";
    menu.querySelector('[data-act="active"]').hidden = menuFor.status === "Active";
    menu.showPopover();
    menu.style.top = `${Math.min(r.bottom + 4, innerHeight - menu.offsetHeight - 8)}px`;
    menu.style.left = `${Math.max(8, r.right - menu.offsetWidth)}px`;
    menu.querySelector("button:not([hidden])").focus();
    return;
  }
  if (e.target.closest("a, button")) return;
  const tr = e.target.closest("tr[data-id]");
  if (!tr) return;
  const v = vehicles.find((x) => x.id === +tr.dataset.id);
  if (small.matches) openSheet(v);
  else location.href = `vehicle.html?id=${v.id}`;
});

menu.addEventListener("click", async (e) => {
  const act = e.target.closest("[data-act]")?.dataset.act;
  if (!act || !menuFor) return;
  menu.hidePopover();
  const v = menuFor;
  if (act === "check") { location.href = `checks.html?vehicle=${v.id}`; return; }
  const next = act === "road" ? "Off road" : "Active";
  const dlg = document.getElementById("status-dialog");
  document.getElementById("status-title").textContent = `Mark ${v.reg} ${next.toLowerCase()}?`;
  document.getElementById("status-text").textContent = next === "Off road" ? "Drivers at this depot will not be able to book it until it is marked active again." : "The vehicle will be available for bookings straight away.";
  dlg.returnValue = "";
  dlg.showModal();
  dlg.addEventListener("close", async () => {
    if (dlg.returnValue !== "ok") return;
    try {
      const u = await api(`/api/vehicles/${v.id}`, { method: "PATCH", body: { status: next } });
      Object.assign(v, u);
      render();
      toast(`${v.reg} marked ${next.toLowerCase()}`);
    } catch (err) { toast(err.message); }
  }, { once: true });
});

document.querySelector("thead").addEventListener("click", (e) => {
  const b = e.target.closest("[data-sort]");
  if (!b) return;
  sort = { key: b.dataset.sort, dir: sort.key === b.dataset.sort ? -sort.dir : 1 };
  document.querySelectorAll("thead th").forEach((th) => th.removeAttribute("aria-sort"));
  b.closest("th").setAttribute("aria-sort", sort.dir === 1 ? "ascending" : "descending");
  render();
});
form.addEventListener("input", render);
form.addEventListener("reset", () => setTimeout(render));
form.addEventListener("submit", (e) => e.preventDefault());
document.getElementById("t-refresh").onclick = load;
document.getElementById("t-print").onclick = () => print();

api("/api/depots").then((ds) => {
  form.querySelector("#f-depot").insertAdjacentHTML("beforeend", ds.map((d) => `<option>${esc(d.name)}</option>`).join(""));
}).catch(() => {});
load();
