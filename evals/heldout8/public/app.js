(() => {
  const saved = localStorage.getItem("theme");
  const theme = saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  applyTheme(theme);
})();

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) meta.content = theme;
}

if (!localStorage.getItem("settings") && !/setup\.html|tag\.html/.test(location.pathname)) location.replace("setup.html");

async function api(path, opts = {}) {
  const res = await fetch(path, {
    ...opts,
    headers: opts.body ? { "content-type": "application/json" } : undefined,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  const data = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) throw new Error((data && data.error) || `Request failed (${res.status})`);
  return data;
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

function settings() {
  try { return JSON.parse(localStorage.getItem("settings")) || {}; } catch { return {}; }
}

function money(n) {
  const cur = settings().currency || "GBP";
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: cur }).format(n);
}

function rememberJob(job) {
  const list = JSON.parse(localStorage.getItem("recentJobs") || "[]").filter((j) => j.id !== job.id);
  list.unshift({ id: job.id, customer: job.customer, bike: job.bike });
  localStorage.setItem("recentJobs", JSON.stringify(list.slice(0, 6)));
}

function recentJobs() {
  try { return JSON.parse(localStorage.getItem("recentJobs")) || []; } catch { return []; }
}

function statusPill(s) {
  const cls = s === "Ready to collect" ? "ready" : s === "Waiting on parts" ? "parts" : "";
  return `<span class="pill ${cls}">${esc(s)}</span>`;
}

async function refreshUnread() {
  const el = document.getElementById("nav-unread");
  if (!el) return;
  try {
    const { unread } = await api("/api/inbox");
    el.hidden = unread === 0;
    el.textContent = unread;
    el.title = `${unread} unread customer ${unread === 1 ? "reply" : "replies"}`;
    el.setAttribute("aria-label", el.title);
  } catch { /* keep the last count */ }
}

document.addEventListener("DOMContentLoaded", () => {
  const here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach((a) => {
    if (a.getAttribute("href") === here || (here === "job.html" && a.getAttribute("href") === "jobs.html")) a.setAttribute("aria-current", "page");
  });

  const btn = document.getElementById("theme-toggle");
  if (btn) {
    const sync = () => {
      const dark = document.documentElement.dataset.theme === "dark";
      btn.setAttribute("aria-pressed", String(dark));
    };
    sync();
    btn.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("theme", next);
      sync();
    });
  }

  refreshUnread();
  setInterval(refreshUnread, 30000);
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
});
