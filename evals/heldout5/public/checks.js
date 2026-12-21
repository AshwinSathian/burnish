import { api, esc, fmtDate, toast } from "./app.js";

const form = document.getElementById("check-form");
const err = document.getElementById("ck-error");
const items = ["Tyres and wheels", "Lights and indicators", "Mirrors and glass", "Fluid levels", "Brakes", "Bodywork and load security"];
const pre = new URLSearchParams(location.search).get("vehicle");

document.getElementById("ck-items").insertAdjacentHTML("beforeend", items.map((it, i) => `
  <div class="field" role="radiogroup" aria-labelledby="ck-l${i}">
    <span id="ck-l${i}" style="display:block;margin-bottom:4px">${it}</span>
    <label class="inline"><input type="radio" name="item${i}" value="ok" checked> OK</label>
    <label class="inline"><input type="radio" name="item${i}" value="defect"> Defect</label>
  </div>`).join(""));

let recent = [];
const renderRecent = () => {
  document.getElementById("ck-recent").innerHTML = recent.slice(0, 8).map((c) =>
    `<li><span class="plate">${esc(c.reg)}</span> · ${fmtDate(c.date)}<br><span class="muted">${esc(c.driver)} · ${c.defects.length ? `<span class="badge bad">${esc(c.defects.join(", "))}</span>` : "No defects"}</span></li>`).join("");
};

api("/api/vehicles").then((vs) => {
  form.vehicleId.insertAdjacentHTML("beforeend", vs.map((v) => `<option value="${v.id}">${esc(v.reg)} · ${esc(v.model)}</option>`).join(""));
  if (pre) form.vehicleId.value = pre;
});
api("/api/checks").then((l) => { recent = l; renderRecent(); });

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  err.textContent = "";
  const defects = items.filter((_, i) => form[`item${i}`].value === "defect");
  const btn = form.querySelector("[type=submit]");
  btn.disabled = true;
  try {
    const c = await api("/api/checks", { method: "POST", body: { vehicleId: form.vehicleId.value, driver: form.driver.value, plate: form.plate.value, defects } });
    recent.unshift(c);
    renderRecent();
    form.plate.value = "";
    toast(defects.length ? `Check saved. ${defects.length} defect${defects.length > 1 ? "s" : ""} reported to the depot lead.` : "Check saved. No defects.");
  } catch (x) { err.textContent = x.message; }
  finally { btn.disabled = false; }
});
