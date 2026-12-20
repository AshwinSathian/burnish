import { api, toast, money, esc } from "./app.js";

const tbody = document.querySelector("#order-table tbody");
const search = document.getElementById("order-search");
const statusSel = document.getElementById("f-ostatus");
const from = document.getElementById("f-from");
const dialog = document.getElementById("refund-dialog");
const form = document.getElementById("refund-form");
const pin = document.getElementById("refund-pin");
const err = document.getElementById("refund-err");
let orders = [];
let current = null;

function render() {
  const q = search.value.trim().toLowerCase();
  const rows = orders.filter((o) =>
    (!q || String(o.id).includes(q) || o.customer.toLowerCase().includes(q)) &&
    (!statusSel.value || o.status === statusSel.value) &&
    (!from.value || o.placed >= from.value));
  if (!rows.length) { tbody.innerHTML = `<tr><td colspan="7" class="loading">No orders match.</td></tr>`; return; }
  tbody.innerHTML = rows.map((o) => `
    <tr data-id="${o.id}">
      <td>#${o.id}</td>
      <td>${esc(o.customer)}</td>
      <td>${esc(o.items)}</td>
      <td class="num">${money(o.total)}</td>
      <td><span class="pill ${o.status}">${o.status}</span></td>
      <td>${o.placed}</td>
      <td class="num">${o.status === "Refunded" ? "" : `<button type="button" class="btn small" data-refund aria-label="Refund order ${o.id}">Refund</button>`}</td>
    </tr>`).join("");
}

for (const el of [search, statusSel, from]) el.addEventListener("input", render);

tbody.addEventListener("click", (e) => {
  if (!e.target.closest("[data-refund]")) return;
  current = orders.find((o) => o.id === +e.target.closest("tr").dataset.id);
  document.getElementById("refund-text").textContent = `Refund ${money(current.total)} to ${current.customer} for order #${current.id}.`;
  pin.value = "";
  err.textContent = "";
  pin.removeAttribute("aria-invalid");
  dialog.showModal();
});

for (const b of document.querySelectorAll("[data-close]")) b.addEventListener("click", () => b.closest("dialog").close());

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  err.textContent = "";
  pin.removeAttribute("aria-invalid");
  if (!pin.value) { err.textContent = "Enter the manager PIN."; pin.setAttribute("aria-invalid", "true"); pin.focus(); return; }
  const btn = document.getElementById("refund-btn");
  btn.disabled = true;
  try {
    const o = await api(`/api/orders/${current.id}/refund`, { method: "POST", body: { pin: pin.value } });
    Object.assign(current, o);
    dialog.close();
    render();
    toast(`Order #${o.id} refunded`);
  } catch (x) {
    err.textContent = x.message;
    pin.setAttribute("aria-invalid", "true");
    pin.select();
  } finally {
    btn.disabled = false;
  }
});

try {
  orders = await api("/api/orders");
  render();
} catch (x) {
  tbody.innerHTML = `<tr><td colspan="7" class="loading">Couldn't load orders. ${esc(x.message)}</td></tr>`;
}
