const stored = localStorage.getItem("theme") || "system";
export function applyTheme(t) {
  const dark = t === "dark" || (t === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}
applyTheme(stored);

export const icons = {
  wrench: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/></svg>',
  pencil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
  more: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg>',
  print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
};

export async function api(path, opts = {}) {
  const res = await fetch(path, { method: opts.method || "GET", headers: opts.body ? { "content-type": "application/json" } : {}, body: opts.body ? JSON.stringify(opts.body) : undefined });
  const data = res.status === 204 ? null : await res.json();
  if (!res.ok) throw new Error(data?.error || `Request failed (${res.status})`);
  return data;
}

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
export const fmtDate = (iso) => (iso ? new Date(iso + (iso.length === 10 ? "T00:00:00" : "")).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—");
export const fmtMoney = (n, cur = "GBP") => new Intl.NumberFormat("en-GB", { style: "currency", currency: cur }).format(n);
export const statusBadge = (s) => `<span class="badge ${s === "Active" ? "ok" : s === "Service due" ? "warn" : "bad"}">${esc(s)}</span>`;

let toastTimer;
export function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.hidden = true), 3200);
}

const pages = [["index.html", "Fleet"], ["log.html", "Log service"], ["checks.html", "Walkaround checks"], ["depots.html", "Depots"], ["settings.html", "Settings"]];
const here = location.pathname === "/" ? "index.html" : location.pathname.slice(1);
const current = document.body.dataset.section || here;

document.body.insertAdjacentHTML("afterbegin", `
<header class="app-header"><div class="inner">
  <a class="brand" href="index.html">${icons.truck}<span>Fleetbook <small>· Harbour Logistics</small></span></a>
  <nav class="app-nav" aria-label="Main">${pages.map(([h, l]) => `<a href="${h}"${h === current ? ' aria-current="page"' : ""}>${l}</a>`).join("")}</nav>
  <button class="ask-btn" id="ask-open" aria-expanded="false" aria-controls="helper">${icons.chat}Ask</button>
</div></header>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="app-footer"><div class="inner">
  <span>Fleetbook for Harbour Logistics · 3 depots</span>
  <span><a href="settings.html">Workspace settings</a> · <a href="mailto:support@fleetbook.example">support@fleetbook.example</a></span>
</div></footer>
<aside class="helper" id="helper" hidden aria-labelledby="helper-title">
  <header><h2 id="helper-title">Ask about your fleet</h2><button class="icon-btn" id="helper-close" aria-label="Close" title="Close">${icons.close}</button></header>
  <div class="helper-log" id="helper-log" aria-live="polite"><p class="muted">Ask about MOTs, services, spend, vehicles off road or walkaround defects. Answers come from this workspace's records.</p></div>
  <form id="helper-form"><div class="field"><label for="helper-q">Question</label><input id="helper-q" name="q" autocomplete="off" placeholder="Which MOTs are due soon?" required></div><button class="primary" type="submit">Ask</button></form>
</aside>
<div class="toast" id="toast" role="status" hidden></div>`);

const helper = document.getElementById("helper");
const askOpen = document.getElementById("ask-open");
function setHelper(open) {
  helper.hidden = !open;
  askOpen.setAttribute("aria-expanded", String(open));
  if (open) document.getElementById("helper-q").focus();
  else askOpen.focus();
}
askOpen.addEventListener("click", () => setHelper(helper.hidden));
document.getElementById("helper-close").addEventListener("click", () => setHelper(false));
helper.addEventListener("keydown", (e) => { if (e.key === "Escape") setHelper(false); });
document.getElementById("helper-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const input = e.target.q;
  const q = input.value.trim();
  if (!q) return;
  const log = document.getElementById("helper-log");
  log.insertAdjacentHTML("beforeend", `<div class="q">${esc(q)}</div>`);
  const a = document.createElement("div");
  a.className = "a muted";
  a.textContent = "Looking through the records…";
  log.append(a);
  input.value = "";
  const btn = e.target.querySelector("button");
  btn.disabled = true;
  try {
    const r = await api("/api/ask", { method: "POST", body: { q } });
    a.className = "a";
    a.innerHTML = `<p style="margin:0">${esc(r.text)}</p>${r.rows.length ? `<ul>${r.rows.map((x) => `<li><a href="vehicle.html?id=${x.id}">${esc(x.label)}</a> <span class="muted">${esc(x.detail || "")}</span></li>`).join("")}</ul>` : ""}`;
  } catch (err) {
    a.className = "a error";
    a.textContent = err.message;
  } finally {
    btn.disabled = false;
    log.scrollTop = log.scrollHeight;
  }
});
