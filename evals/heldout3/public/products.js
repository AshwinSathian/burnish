import { api, toast, money, esc } from "./app.js";

const tbody = document.querySelector("#product-table tbody");
const editDialog = document.getElementById("edit-dialog");
const editForm = document.getElementById("edit-form");
const deleteDialog = document.getElementById("delete-dialog");
const LABEL = { active: "On sale", draft: "Draft", archived: "Archived" };
let products = [];
let filter = "all";
let current = null;

function render() {
  const rows = products.filter((p) => filter === "all" || p.status === filter);
  if (!rows.length) { tbody.innerHTML = `<tr><td colspan="7" class="loading">No products here.</td></tr>`; return; }
  tbody.innerHTML = rows.map((p) => `
    <tr data-id="${p.id}">
      <td><strong>${esc(p.name)}</strong><span class="sku">${esc(p.sku)} · updated ${p.updated}</span></td>
      <td>${esc(p.origin)}</td>
      <td>${esc(p.process)}</td>
      <td class="num">${money(p.price)}</td>
      <td class="num">${p.stock}</td>
      <td><span class="pill ${p.status}">${LABEL[p.status]}</span></td>
      <td class="num">
        <button type="button" class="btn small" data-edit aria-label="Edit ${esc(p.name)}">Edit</button>
        <button type="button" class="btn small danger" data-delete aria-label="Delete ${esc(p.name)}">Delete</button>
      </td>
    </tr>`).join("");
}

document.getElementById("status-tabs").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  filter = b.dataset.status;
  for (const x of e.currentTarget.querySelectorAll("button")) x.setAttribute("aria-pressed", String(x === b));
  render();
});

tbody.addEventListener("click", (e) => {
  const row = e.target.closest("tr[data-id]");
  if (!row) return;
  current = products.find((p) => p.id === +row.dataset.id);
  if (e.target.closest("[data-edit]")) {
    for (const k of ["name", "price", "stock", "status", "notes", "description"]) editForm.elements[k].value = current[k];
    editDialog.showModal();
  } else if (e.target.closest("[data-delete]")) {
    document.getElementById("del-text").textContent = `${current.name} will be removed from the shop and from this list. This can't be undone.`;
    deleteDialog.showModal();
  }
});

for (const b of document.querySelectorAll("[data-close]")) b.addEventListener("click", () => b.closest("dialog").close());

editForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = document.getElementById("save-btn");
  btn.disabled = true;
  const f = editForm.elements;
  try {
    const updated = await api(`/api/products/${current.id}`, {
      method: "PATCH",
      body: { name: f.name.value, price: f.price.value, stock: Number(f.stock.value), status: f.status.value, notes: f.notes.value, description: f.description.value },
    });
    Object.assign(current, updated);
    editDialog.close();
    render();
    toast(`${updated.name} saved`);
  } catch (err) {
    toast(err.message, "error");
  } finally {
    btn.disabled = false;
  }
});

document.getElementById("confirm-delete").addEventListener("click", async (e) => {
  e.target.disabled = true;
  try {
    await api(`/api/products/${current.id}`, { method: "DELETE" });
    products = products.filter((p) => p !== current);
    deleteDialog.close();
    render();
    toast(`${current.name} deleted`);
  } catch (err) {
    toast(err.message, "error");
  } finally {
    e.target.disabled = false;
  }
});

try {
  products = await api("/api/products");
  render();
} catch (err) {
  tbody.innerHTML = `<tr><td colspan="7" class="loading">Couldn't load products. ${esc(err.message)}</td></tr>`;
}
