import { api, esc, fmtDate, fmtMoney, toast } from "./app.js";

const id = +new URLSearchParams(location.search).get("id") || 1;
const form = document.getElementById("vehicle-form");
const savedLine = (v) => `Last saved ${new Date(v.updatedAt).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} by ${v.updatedBy}`;

function fill(v) {
  document.getElementById("v-reg").textContent = v.reg;
  document.getElementById("v-model").textContent = `${v.model} · ${v.type} · ${v.depot}`;
  document.getElementById("v-log").href = `log.html?vehicle=${v.id}`;
  document.title = `${v.reg} · Fleetbook`;
  form.depotId.value = v.depotId;
  form.status.value = v.status;
  form.driver.value = v.driver;
  form.mileage.value = v.mileage;
  form.nextMot.value = v.nextMot;
  form.nextService.value = v.nextService;
  form.notes.value = v.notes;
  document.getElementById("v-saved").textContent = savedLine(v);
}

const [depots, v] = await Promise.all([api("/api/depots"), api(`/api/vehicles/${id}`)]).catch((e) => {
  document.getElementById("v-reg").textContent = "Vehicle not found";
  toast(e.message);
  return [[], null];
});
form.depotId.innerHTML = depots.map((d) => `<option value="${d.id}">${esc(d.name)}</option>`).join("");
if (v) fill(v);

api(`/api/services?vehicle=${id}`).then((list) => {
  document.getElementById("v-services").innerHTML = list.length
    ? list.map((s) => `<li><strong>${esc(s.type)}</strong> · ${fmtDate(s.date)}<br><span class="muted">${esc(s.garage)} · ${fmtMoney(s.cost, s.currency)}${s.odometer ? ` · ${s.odometer.toLocaleString("en-GB")} mi` : ""}</span></li>`).join("")
    : '<li class="muted">No services logged for this vehicle yet.</li>';
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!v) return;
  const btn = form.querySelector("[type=submit]");
  btn.disabled = true;
  btn.textContent = "Saving…";
  try {
    const data = Object.fromEntries(new FormData(form));
    const u = await api(`/api/vehicles/${id}`, { method: "PATCH", body: { ...data, by: "Priya Shah" } });
    fill(u);
    toast("Vehicle record saved");
  } catch (err) { toast(err.message); }
  finally { btn.disabled = false; btn.textContent = "Save changes"; }
});
