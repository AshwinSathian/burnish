export async function api(path, opts = {}) {
  const res = await fetch(path, {
    method: opts.method || "GET",
    headers: opts.body ? { "content-type": "application/json" } : {},
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  const data = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) {
    const err = new Error((data && data.error) || `Request failed (${res.status})`);
    err.status = res.status;
    err.field = data && data.field;
    throw err;
  }
  return data;
}

const region = document.getElementById("toasts");

export function toast(text, kind = "info") {
  const el = document.createElement("div");
  el.className = `toast ${kind}`;
  const msg = document.createElement("span");
  msg.textContent = text;
  const close = document.createElement("button");
  close.type = "button";
  close.setAttribute("aria-label", "Dismiss");
  close.textContent = "×";
  close.onclick = () => el.remove();
  el.append(msg, close);
  region.append(el);
  setTimeout(() => el.remove(), kind === "error" ? 8000 : 5000);
}

export const money = (n) => `£${Number(n).toFixed(2)}`;

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

let since = Number(sessionStorage.getItem("eventsSince") || 0);
async function poll() {
  try {
    const events = await api(`/api/events?since=${since}`);
    for (const e of events) {
      toast(e.text);
      since = e.id;
    }
    sessionStorage.setItem("eventsSince", since);
  } catch {
    /* next poll retries */
  }
}
setInterval(poll, 15000);
