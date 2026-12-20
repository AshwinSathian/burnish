// Shared: navigation state, keyboard shortcuts and the shortcut help dialog.
const here = location.pathname === "/" ? "/index.html" : location.pathname;
for (const a of document.querySelectorAll(".side a")) if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page");

export const locale = navigator.languages?.[0] || "en";
export const day = (t) => new Intl.DateTimeFormat(locale, { day: "numeric", month: "short" }).format(t);
export const money = (n) => new Intl.NumberFormat(locale, { style: "currency", currency: "USD" }).format(n);
export const dur = (h) => (h > 0 && h < 1 ? `${Math.round(h * 60)} min` : `${new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(h)} h`);
const rel = new Intl.RelativeTimeFormat(locale, { style: "narrow", numeric: "auto" });
export const ago = (t) => {
  const m = Math.round((t - Date.now()) / 60000);
  return Math.abs(m) < 60 ? rel.format(m, "minute") : Math.abs(m) < 1440 ? rel.format(Math.round(m / 60), "hour") : rel.format(Math.round(m / 1440), "day");
};
export const longDate = (t) => new Intl.DateTimeFormat(locale, { dateStyle: "full", timeStyle: "short" }).format(t);

export const charKeysOn = () => localStorage.getItem("tally.charKeys") !== "off";
if (!charKeysOn()) { document.documentElement.dataset.keys = "off"; for (const el of document.querySelectorAll("[aria-keyshortcuts]")) el.removeAttribute("aria-keyshortcuts"); }
const keys = document.querySelector("#keys");
const search = document.querySelector("#search");
if (search && !document.querySelector("#tasks"))
  search.addEventListener("keydown", (e) => { if (e.key === "Enter" && search.value.trim()) location.href = `/index.html?q=${encodeURIComponent(search.value.trim())}`; });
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
