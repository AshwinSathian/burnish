import { api, toast, esc } from "./app.js";

const form = document.getElementById("writer-form");
const select = document.getElementById("w-product");
const status = document.getElementById("status");
const draft = document.getElementById("draft");
const writeBtn = document.getElementById("write-btn");
const applyBtn = document.getElementById("apply-btn");
const copyBtn = document.getElementById("copy-btn");
let products = [];
let lastFor = null;

async function write() {
  if (!select.value) { select.focus(); return; }
  const p = products.find((x) => x.id === +select.value);
  writeBtn.disabled = true;
  applyBtn.disabled = copyBtn.disabled = true;
  status.innerHTML = `<span class="working"><span class="spinner" aria-hidden="true"></span>Writing…</span>`;
  try {
    const r = await api("/api/writer", { method: "POST", body: { productId: p.id, tone: form.elements.tone.value, extra: form.elements.extra.value } });
    draft.value = r.draft;
    draft.disabled = false;
    lastFor = p;
    status.textContent = `${r.words} words for ${p.name}.`;
    applyBtn.disabled = copyBtn.disabled = false;
    toast(`Description ready for ${p.name}`);
  } catch (e) {
    status.textContent = "";
    toast(e.message, "error");
  } finally {
    writeBtn.disabled = false;
  }
}

form.addEventListener("submit", (e) => { e.preventDefault(); write(); });
form.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && !writeBtn.disabled) { e.preventDefault(); write(); }
});

copyBtn.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(draft.value); toast("Copied"); } catch { draft.select(); }
});

applyBtn.addEventListener("click", async () => {
  applyBtn.disabled = true;
  try {
    await api(`/api/products/${lastFor.id}`, { method: "PATCH", body: { description: draft.value } });
    toast(`Description saved to ${lastFor.name}`);
  } catch (e) {
    toast(e.message, "error");
  } finally {
    applyBtn.disabled = false;
  }
});

try {
  products = await api("/api/products");
  const pre = new URLSearchParams(location.search).get("product");
  select.innerHTML = `<option value="">Choose a coffee</option>` +
    products.filter((p) => p.status !== "archived").map((p) => `<option value="${p.id}"${String(p.id) === pre ? " selected" : ""}>${esc(p.name)}</option>`).join("");
} catch (e) {
  toast(e.message, "error");
}
