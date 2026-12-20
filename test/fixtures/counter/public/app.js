// Shared: the top bar, page keys and the fetch helper.
const here = location.pathname === "/" ? "/index.html" : location.pathname;
for (const a of document.querySelectorAll(".bar nav a")) if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page");

export const typing = (e) => !!e.target.closest("input, select, textarea") && e.key !== "Escape";

// Alt+1..3 switch pages from anywhere, even inside a field.
addEventListener("keydown", (e) => {
  if (!e.altKey || e.metaKey || e.ctrlKey) return;
  const a = document.querySelector(`.bar nav a[aria-keyshortcuts="Alt+${e.code.replace("Digit", "")}"]`);
  if (a) { e.preventDefault(); location.href = a.href; }
});

export const api = async (path, opts = {}) => {
  const r = await fetch(path, { headers: { "content-type": "application/json" }, ...opts, body: opts.body && JSON.stringify(opts.body) });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(data.error || `HTTP ${r.status}`), { status: r.status });
  return data;
};

export const money = (n, d = 2) => n.toLocaleString("en-GB", { minimumFractionDigits: d, maximumFractionDigits: d });
export const signed = (n, d = 2) => (n > 0 ? "+" : "") + money(n, d);

// Header account strip, on every page.
export async function account() {
  const pnl = document.querySelector("#day-pnl"), liq = document.querySelector("#net-liq");
  if (!pnl) return null;
  try {
    const a = await api("/api/account");
    liq.textContent = money(a.netLiq);
    pnl.textContent = signed(a.dayPnl);
    pnl.classList.toggle("pos", a.dayPnl >= 0);
    pnl.classList.toggle("neg", a.dayPnl < 0);
    return a;
  } catch { return null; }
}
