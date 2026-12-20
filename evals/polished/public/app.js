// Shared: navigation state, keyboard shortcuts and the shortcut help dialog.
const here = location.pathname === "/" ? "/index.html" : location.pathname;
for (const a of document.querySelectorAll(".side a")) if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page");

export const locale = navigator.languages?.[0] || "en";
export const fmt = (n, digits = 2) => new Intl.NumberFormat(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n);
export const day = (t) => new Intl.DateTimeFormat(locale, { day: "numeric", month: "short" }).format(t);

export const charKeysOn = () => localStorage.getItem("tally.charKeys") !== "off";
if (!charKeysOn()) { document.documentElement.dataset.keys = "off"; for (const el of document.querySelectorAll("[aria-keyshortcuts]")) el.removeAttribute("aria-keyshortcuts"); }
const keys = document.querySelector("#keys");
const SHORTCUTS = { n: () => document.querySelector("#new-title")?.focus(), "/": () => document.querySelector("#search")?.focus(), "?": () => keys?.showModal() };
addEventListener("keydown", (e) => {
  if (!charKeysOn() || e.isComposing || e.target.closest("input, textarea, select, [contenteditable]") || e.metaKey || e.ctrlKey || e.altKey) return;
  const f = SHORTCUTS[e.key.toLowerCase()];
  if (f) { e.preventDefault(); f(); }
});

if (!("commandForElement" in HTMLButtonElement.prototype))
  for (const b of document.querySelectorAll("[commandfor]")) b.addEventListener("click", () => { document.getElementById(b.getAttribute("commandfor"))?.showModal(); document.querySelector(":popover-open")?.hidePopover(); });
for (const b of document.querySelectorAll('[command="show-modal"]')) b.addEventListener("click", () => b.closest("[popover]")?.hidePopover());
if (keys && !("closedBy" in HTMLDialogElement.prototype))
  keys.addEventListener("click", (e) => { const r = keys.getBoundingClientRect(); if (e.target === keys && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) keys.close(); });

const install = document.querySelector("#get-app");
const visits = +localStorage.getItem("tally.visits") + 1;
localStorage.setItem("tally.visits", visits);
let deferred;
addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferred = e;
  if (install && visits > 1 && !localStorage.getItem("tally.installDismissed") && !matchMedia("(display-mode: standalone)").matches) install.hidden = false;
});
install?.addEventListener("click", async () => {
  install.closest("[popover]")?.hidePopover();
  if (!deferred) return;
  deferred.prompt();
  const { outcome } = await deferred.userChoice;
  if (outcome === "dismissed") localStorage.setItem("tally.installDismissed", "1");
  deferred = null; install.hidden = true;
});
addEventListener("appinstalled", () => { if (install) install.hidden = true; });

export const api = async (path, opts = {}) => {
  const r = await fetch(path, { headers: { "content-type": "application/json" }, ...opts, body: opts.body && JSON.stringify(opts.body) });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
};
export const say = (text) => { const s = document.querySelector("#status"); if (s) { s.textContent = ""; requestAnimationFrame(() => (s.textContent = text)); } };
