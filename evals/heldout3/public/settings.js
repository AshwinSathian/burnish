import { api, toast } from "./app.js";

const form = document.getElementById("settings-form");
const f = form.elements;
const ADDR = ["line1", "line2", "city", "postcode", "country"];
const errs = { contactEmail: [f.contactEmail, document.getElementById("s-email-err")], line1: [f.line1, document.getElementById("a-err")] };

function fill(s) {
  f.shopName.value = s.shopName;
  f.contactEmail.value = s.contactEmail;
  f.lowStock.value = s.lowStock;
  f.emailOnOrder.checked = s.emailOnOrder;
  for (const k of ADDR) f[k].value = s.returnAddress[k] || "";
}

async function save() {
  for (const [input, msg] of Object.values(errs)) { input.removeAttribute("aria-invalid"); msg.textContent = ""; }
  const btn = document.getElementById("settings-save");
  btn.disabled = true;
  try {
    const s = await api("/api/settings", {
      method: "PUT",
      body: {
        shopName: f.shopName.value.trim(), contactEmail: f.contactEmail.value.trim(), lowStock: f.lowStock.value, emailOnOrder: f.emailOnOrder.checked,
        returnAddress: Object.fromEntries(ADDR.map((k) => [k, f[k].value.trim()])),
      },
    });
    fill(s);
    toast("Settings saved");
  } catch (e) {
    const target = errs[e.field];
    if (target) { target[0].setAttribute("aria-invalid", "true"); target[1].textContent = e.message; target[0].focus(); }
    else toast(e.message, "error");
  } finally {
    btn.disabled = false;
  }
}

form.addEventListener("submit", (e) => { e.preventDefault(); save(); });
document.addEventListener("keydown", (e) => {
  if (e.key === "s" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); save(); }
});

try { fill(await api("/api/settings")); } catch (e) { toast(e.message, "error"); }
