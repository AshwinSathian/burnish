import { api, esc, toast } from "/common.js";

const titles = await api("GET", "/api/titles");
const state = { q: "", format: "", branch: "" };
const tbody = document.querySelector("#catalogue-table tbody");

function render() {
  const q = state.q.toLowerCase();
  const rows = titles.filter((t) =>
    (!q || t.title.toLowerCase().includes(q) || t.author.toLowerCase().includes(q) || t.barcode.includes(q)) &&
    (!state.format || t.format === state.format) &&
    (!state.branch || t.branch === state.branch));
  tbody.innerHTML = rows.map((t) => `<tr>
    <td>${t.barcode}</td><td>${esc(t.title)}</td><td>${esc(t.author)}</td><td>${t.format}</td>
    <td>${t.shelf}</td><td>${t.year}</td><td>${t.branch}</td><td>${t.status}</td>
    <td><button class="small hold" data-b="${t.barcode}">Place hold</button></td>
  </tr>`).join("");
  document.getElementById("empty").hidden = rows.length > 0;
  document.getElementById("catalogue-table").hidden = rows.length === 0;
  document.getElementById("count").textContent = `${rows.length} of ${titles.length} items`;
}

document.getElementById("q").addEventListener("input", (e) => { state.q = e.target.value.trim(); render(); });
document.getElementById("branch").addEventListener("change", (e) => { state.branch = e.target.value; render(); });
document.getElementById("formats").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  state.format = b.dataset.f;
  for (const x of document.querySelectorAll("#formats button")) x.setAttribute("aria-pressed", String(x === b));
  render();
});
document.getElementById("clear-filters").addEventListener("click", () => {
  state.format = ""; state.branch = "";
  document.getElementById("branch").value = "";
  for (const x of document.querySelectorAll("#formats button")) x.setAttribute("aria-pressed", String(x.dataset.f === ""));
  render();
});

tbody.addEventListener("click", async (e) => {
  const b = e.target.closest("button.hold");
  if (!b) return;
  const card = document.getElementById("hold-card").value;
  if (!card) { toast("Enter a card number first"); document.getElementById("hold-card").focus(); return; }
  try {
    const h = await api("POST", "/api/holds", { card, barcode: b.dataset.b });
    toast(`Hold placed for ${h.member}`);
  } catch (err) {
    toast(err.message);
  }
});

render();
