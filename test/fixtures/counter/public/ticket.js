import { api, money, account } from "/app.js";

const form = document.querySelector("#ticket");
const out = document.querySelector("#ticket-status");
const params = new URLSearchParams(location.search);
let known = new Set();

if (params.get("sym")) form.sym.value = params.get("sym").toUpperCase();
if (params.get("side") === "sell") form.side.value = "sell";

async function showQuote(sym) {
  try {
    const q = await api(`/api/quotes/${encodeURIComponent(sym)}`);
    document.querySelector("#q-name").textContent = q.name;
    document.querySelector("#q-bid").textContent = money(q.bid);
    document.querySelector("#q-ask").textContent = money(q.ask);
    document.querySelector("#q-last").textContent = money(q.last);
    document.querySelector("#q-time").textContent = new Date().toLocaleTimeString("en-GB");
    if (!form.limit.value) form.limit.value = q.last.toFixed(2);
  } catch {
    document.querySelector("#q-name").textContent = "No quote for this symbol";
  }
}

function setError(field, msg) {
  const err = document.querySelector(`#${field.id}-err`);
  err.textContent = msg || "";
  if (msg) field.setAttribute("aria-invalid", "true"); else field.removeAttribute("aria-invalid");
  return !msg;
}

function check() {
  const sym = form.sym.value.trim().toUpperCase();
  const qty = Number(form.qty.value.replace(/[,\s]/g, ""));
  const limit = Number(form.limit.value);
  const ok = [
    setError(form.sym, !sym ? "Enter a symbol" : known.size && !known.has(sym) ? `${sym} is not a listed symbol` : ""),
    setError(form.qty, !Number.isInteger(qty) || qty <= 0 ? "Whole number above zero" : ""),
    setError(form.limit, form.type.value !== "MKT" && !(limit > 0) ? "Enter a price above zero" : ""),
  ];
  if (!ok.every(Boolean)) form.querySelector("[aria-invalid=true]").focus();
  return ok.every(Boolean) && { sym, qty, limit, side: form.side.value, type: form.type.value, tif: form.tif.value, postOnly: form.postOnly.checked };
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const order = check();
  if (!order) return;
  try {
    const o = await api("/api/orders", { method: "POST", body: order });
    out.textContent = `Order ${o.id} accepted: ${o.side === "buy" ? "Buy" : "Sell"} ${o.qty.toLocaleString("en-GB")} ${o.sym}${o.limit ? ` @ ${money(o.limit)}` : ""} ${o.type} ${o.tif}`;
  } catch (err) {
    out.textContent = `Order rejected: ${err.message}`;
  }
});

form.type.addEventListener("change", () => {
  form.limit.disabled = form.type.value === "MKT";
  form.postOnly.disabled = form.type.value !== "LMT";
});
form.sym.addEventListener("change", () => { form.limit.value = ""; showQuote(form.sym.value.trim().toUpperCase()); });

addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); form.requestSubmit(); return; }
  if (e.altKey && e.code === "KeyB") { e.preventDefault(); form.side.value = "buy"; return; }
  if (e.altKey && e.code === "KeyS") { e.preventDefault(); form.side.value = "sell"; return; }
  if (e.key === "Escape") { form.reset(); out.textContent = ""; form.sym.focus(); }
});

account();
api("/api/quotes").then((qs) => {
  known = new Set(qs.map((q) => q.sym));
  document.querySelector("#symbols").replaceChildren(...qs.map((q) => Object.assign(document.createElement("option"), { value: q.sym, label: q.name })));
}).catch(() => {});
showQuote(form.sym.value);
form.sym.focus();
