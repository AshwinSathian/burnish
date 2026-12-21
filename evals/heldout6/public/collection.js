import { api, toast, esc, ICONS } from "/app.js";

const results = document.getElementById("results");
const count = document.getElementById("count");
const q = document.getElementById("q");
const dept = document.getElementById("dept");
const seg = document.getElementById("view-seg");
const params = new URLSearchParams(location.search);
let view = params.get("view") || "all";
q.value = params.get("q") || "";
dept.value = params.get("dept") || "";
let seq = 0;

function markView() {
  for (const b of seg.querySelectorAll("button")) b.setAttribute("aria-pressed", String(b.dataset.view === view));
}

function starButton(o) {
  return `<button type="button" class="star" data-id="${o.id}" aria-pressed="${o.starred}" aria-label="Shortlist ${esc(o.title)}">${o.starred ? ICONS.starFilled : ICONS.star}</button>`;
}

async function load() {
  const mine = ++seq;
  const p = new URLSearchParams();
  if (q.value.trim()) p.set("q", q.value.trim());
  if (dept.value) p.set("dept", dept.value);
  if (view !== "all") p.set("view", view);
  history.replaceState(null, "", p.size ? `?${p}` : location.pathname);
  results.setAttribute("aria-busy", "true");
  try {
    const data = await api(`/api/objects?${p}`);
    if (mine !== seq) return;
    count.textContent = `${data.objects.length} of ${data.total} objects`;
    results.innerHTML = data.objects.length
      ? `<ul class="objects">${data.objects.map((o) => `
          <li>
            <span class="mono acc-no">${esc(o.accession)}</span>
            <span><a href="/object.html?id=${o.id}">${esc(o.title)}</a><br><span class="muted">${esc(o.maker)}, ${esc(o.date)}</span></span>
            <span class="where">${esc(o.dept)}<br>${esc(o.location)}</span>
            ${starButton(o)}
          </li>`).join("")}</ul>`
      : `<p class="empty">No results</p>`;
  } catch (e) {
    if (mine === seq) results.innerHTML = `<p class="empty error">${esc(e.message)}</p>`;
  } finally {
    if (mine === seq) results.setAttribute("aria-busy", "false");
  }
}

let debounce;
q.addEventListener("input", () => { clearTimeout(debounce); debounce = setTimeout(load, 250); });
dept.addEventListener("change", load);
document.getElementById("filters").addEventListener("submit", (e) => { e.preventDefault(); load(); });
seg.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-view]");
  if (!b || b.dataset.view === view) return;
  view = b.dataset.view;
  markView();
  load();
});

results.addEventListener("click", async (e) => {
  const btn = e.target.closest(".star");
  if (!btn) return;
  const next = btn.getAttribute("aria-pressed") !== "true";
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner" aria-hidden="true"></span>';
  try {
    const o = await api(`/api/objects/${btn.dataset.id}/star`, { method: "POST", body: { starred: next } });
    btn.setAttribute("aria-pressed", String(o.starred));
    btn.innerHTML = o.starred ? ICONS.starFilled : ICONS.star;
    toast(o.starred ? `${o.title} added to the shortlist` : `${o.title} removed from the shortlist`);
  } catch (err) {
    btn.innerHTML = next ? ICONS.star : ICONS.starFilled;
    toast(err.message);
  } finally {
    btn.disabled = false;
  }
});

markView();
load();
