// Shared: navigation state, keyboard shortcuts and the shortcut help dialog.
const here = location.pathname === "/" ? "/index.html" : location.pathname;
for (const a of document.querySelectorAll(".side a")) if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page");

const SHORTCUTS = { n: () => document.querySelector("#new-title")?.focus(), "/": () => document.querySelector("#search")?.focus(), "?": () => document.querySelector("#keys")?.showModal() };
addEventListener("keydown", (e) => {
  if (e.target.closest("input, textarea") || e.metaKey || e.ctrlKey || e.altKey) return;
  const f = SHORTCUTS[e.key];
  if (f) { e.preventDefault(); f(); }
});

export const api = async (path, opts = {}) => {
  const r = await fetch(path, { headers: { "content-type": "application/json" }, ...opts, body: opts.body && JSON.stringify(opts.body) });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
};
export const say = (text) => { const s = document.querySelector("#status"); if (s) { s.textContent = ""; requestAnimationFrame(() => (s.textContent = text)); } };
