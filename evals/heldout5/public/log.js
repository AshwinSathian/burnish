import { api, esc, fmtDate, fmtMoney, toast } from "./app.js";

const form = document.getElementById("service-form");
const err = document.getElementById("svc-error");
const pre = new URLSearchParams(location.search).get("vehicle");

form.phone.addEventListener("input", () => { form.phone.value = form.phone.value.replace(/\D/g, ""); });
form.cost.addEventListener("beforeinput", (e) => {
  if (!e.data) return;
  const next = form.cost.value.slice(0, form.cost.selectionStart) + e.data + form.cost.value.slice(form.cost.selectionEnd);
  if (!/^\d*\.?\d{0,2}$/.test(next)) e.preventDefault();
});

function renderRecent(list) {
  document.getElementById("recent").innerHTML = list.slice(0, 6).map((s) =>
    `<li><span class="plate">${esc(s.reg)}</span> · ${esc(s.type)}<br><span class="muted">${fmtDate(s.date)} · ${fmtMoney(s.cost, s.currency)} · ${esc(s.by)}</span></li>`).join("");
}

api("/api/vehicles").then((vs) => {
  form.vehicleId.insertAdjacentHTML("beforeend", vs.map((v) => `<option value="${v.id}">${esc(v.reg)} · ${esc(v.model)}</option>`).join(""));
  if (pre) form.vehicleId.value = pre;
});
let recent = [];
api("/api/services").then((l) => { recent = l; renderRecent(l); });

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  err.textContent = "";
  const bad = [...form.elements].find((el) => el.willValidate && !el.checkValidity());
  if (bad) {
    const name = form.querySelector(`label[for="${bad.id}"]`).textContent;
    err.textContent = bad.validity.patternMismatch ? `${name}: check the format.` : `${name} is required.`;
    bad.focus();
    return;
  }
  const btn = form.querySelector("[type=submit]");
  btn.disabled = true;
  btn.textContent = "Saving…";
  try {
    const s = await api("/api/services", { method: "POST", body: Object.fromEntries(new FormData(form)) });
    recent.unshift(s);
    renderRecent(recent);
    form.reset();
    toast(`${s.type} saved for ${s.reg}`);
  } catch (x) { err.textContent = x.message; }
  finally { btn.disabled = false; btn.textContent = "Save service"; }
});
