import { animate } from "./anim.js";

const LINKS = [["index.html", "Dashboard"], ["episodes.html", "Episodes"], ["assistant.html", "Producer"], ["account.html", "Account"]];
const here = location.pathname.split("/").pop() || "index.html";
const current = document.body.dataset.section || here;
const links = LINKS.map(([href, label]) => `<a href="${href}"${href === current ? ' aria-current="page"' : ""}>${label}</a>`).join("");

const header = document.createElement("header");
header.className = "topbar";
header.innerHTML = `
  <div class="topbar-inner">
    <a class="brand" href="index.html">Signalhouse <small>Field &amp; Fence</small></a>
    <nav class="mainnav" aria-label="Main">${links}</nav>
    <span class="who">Sam Okoro</span>
    <button class="menu-btn" id="menu-btn" type="button" aria-label="Menu" aria-haspopup="dialog" aria-controls="nav-sheet">
      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
    </button>
  </div>
  <dialog class="sheet" id="nav-sheet" aria-label="Menu">
    <div class="sheet-head"><span class="brand">Signalhouse</span><button class="close" type="button">Close</button></div>
    <nav aria-label="Main">${links}</nav>
  </dialog>`;
document.body.prepend(header);
const sheet = header.querySelector("#nav-sheet");
header.querySelector("#menu-btn").addEventListener("click", () => sheet.showModal());
sheet.querySelector(".close").addEventListener("click", () => sheet.close());

export async function api(path, opts = {}) {
  const res = await fetch(path, {
    method: opts.method || "GET",
    headers: opts.body ? { "content-type": "application/json" } : undefined,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  const data = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.error || `Request failed (${res.status})`);
  return data;
}

const toastEl = document.createElement("div");
toastEl.className = "toast";
toastEl.id = "toast";
toastEl.setAttribute("role", "status");
document.body.append(toastEl);
let toastTimer;
export function toast(text) {
  clearTimeout(toastTimer);
  toastEl.textContent = text;
  toastEl.classList.add("on");
  animate(1, 0, (p) => { toastEl.style.transform = `translateY(${p * 140}%)`; toastEl.style.opacity = String(1 - Math.min(1, Math.max(0, p))); });
  toastTimer = setTimeout(() => {
    animate(0, 1, (p) => { toastEl.style.transform = `translateY(${p * 140}%)`; toastEl.style.opacity = String(1 - p); }, { stiffness: 320, damping: 30 })
      .then(() => toastEl.classList.remove("on"));
  }, 3200);
}

export function openDialog(dlg) {
  dlg.showModal();
  animate(0.94, 1, (s) => { dlg.style.transform = `scale(${s})`; }, { stiffness: 380, damping: 18 });
}

export const fmt = {
  n: (x) => x.toLocaleString("en-GB"),
  date: (iso) => (iso ? new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—"),
  esc: (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]),
};
