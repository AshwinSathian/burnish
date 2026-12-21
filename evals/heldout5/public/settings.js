import { api, esc, applyTheme, toast } from "./app.js";

const theme = localStorage.getItem("theme") || "system";
document.querySelector(`#theme-choice input[value="${theme}"]`).checked = true;
document.getElementById("theme-choice").addEventListener("change", (e) => {
  localStorage.setItem("theme", e.target.value);
  applyTheme(e.target.value);
});

const ws = document.getElementById("workspace-form");
api("/api/workspace").then((w) => {
  for (const k of ["name", "country", "currency", "distance"]) ws[k].value = w[k];
  ws.motReminders.checked = w.motReminders;
  ws.weeklyDigest.checked = w.weeklyDigest;
});
ws.addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = ws.querySelector("[type=submit]");
  btn.disabled = true;
  try {
    await api("/api/workspace", { method: "PATCH", body: { name: ws.name.value, country: ws.country.value, currency: ws.currency.value, distance: ws.distance.value, motReminders: ws.motReminders.checked, weeklyDigest: ws.weeklyDigest.checked } });
    toast("Workspace saved");
  } catch (x) { toast(x.message); }
  finally { btn.disabled = false; }
});

const ul = document.getElementById("members");
const row = (m) => `<li><strong>${esc(m.name)}</strong> · ${esc(m.role)}${m.invited ? ' <span class="badge warn">Invited</span>' : ""}<br><span class="muted">${esc(m.email)}</span></li>`;
api("/api/members").then((ms) => { ul.innerHTML = ms.map(row).join(""); });
const inv = document.getElementById("invite-form");
inv.addEventListener("submit", async (e) => {
  e.preventDefault();
  document.getElementById("inv-error").textContent = "";
  try {
    const m = await api("/api/members", { method: "POST", body: { email: inv.email.value, role: inv.role.value } });
    ul.insertAdjacentHTML("beforeend", row(m));
    inv.reset();
    toast(`Invite sent to ${m.email}`);
  } catch (x) { document.getElementById("inv-error").textContent = x.message; }
});
