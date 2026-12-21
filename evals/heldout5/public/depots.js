import { api, esc, fmtDate, statusBadge } from "./app.js";

const list = document.getElementById("depot-list");
const detail = document.getElementById("depot-detail");
const dlg = document.getElementById("depot-dialog");
const form = document.getElementById("depot-form");
let depots = [];
let selected = +new URLSearchParams(location.search).get("id") || 0;

function renderList() {
  list.innerHTML = depots.map((d) => `<button type="button" data-id="${d.id}" aria-pressed="${d.id === selected}"><span>${esc(d.name)}</span><span class="muted">${d.vehicles}</span></button>`).join("");
}

async function show(id) {
  selected = id;
  renderList();
  history.replaceState(null, "", `?id=${id}`);
  const d = depots.find((x) => x.id === id);
  detail.innerHTML = `<h2>${esc(d.name)}</h2><p class="muted" style="margin-top:-6px">${esc(d.address || "No address")} · Lead: ${esc(d.manager || "none")} · Since ${fmtDate(d.created)}</p><p class="loading">Loading vehicles…</p>`;
  const vs = await api(`/api/vehicles?depot=${id}`);
  if (selected !== id) return;
  detail.querySelector(".loading").outerHTML = vs.length
    ? `<div class="table-wrap"><table><thead><tr><th>Registration</th><th class="hide-sm">Vehicle</th><th>Status</th><th>Next MOT</th></tr></thead><tbody>${vs.map((v) =>
        `<tr><td><a class="plate" href="vehicle.html?id=${v.id}">${esc(v.reg)}</a></td><td class="hide-sm">${esc(v.model)}</td><td>${statusBadge(v.status)}</td><td>${fmtDate(v.nextMot)}</td></tr>`).join("")}</tbody></table></div>`
    : `<div class="empty"><p><strong>No vehicles at this depot yet.</strong></p><p>Move a vehicle here by changing the depot on its record.</p><a class="btn" href="index.html">Go to the fleet list</a></div>`;
}

list.addEventListener("click", (e) => { const b = e.target.closest("[data-id]"); if (b) show(+b.dataset.id); });

api("/api/members").then((ms) => {
  form.manager.insertAdjacentHTML("beforeend", ms.map((m) => `<option>${esc(m.name)}</option>`).join(""));
});
document.getElementById("new-depot").onclick = () => { form.reset(); document.getElementById("dd-error").textContent = ""; dlg.showModal(); };
document.getElementById("dd-cancel").onclick = () => dlg.close();
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = form.querySelector("[type=submit]");
  btn.disabled = true;
  try {
    const d = await api("/api/depots", { method: "POST", body: Object.fromEntries(new FormData(form)) });
    depots.push(d);
    dlg.close();
    show(d.id);
  } catch (x) { document.getElementById("dd-error").textContent = x.message; }
  finally { btn.disabled = false; }
});

depots = await api("/api/depots");
show(depots.some((d) => d.id === selected) ? selected : depots[0].id);
