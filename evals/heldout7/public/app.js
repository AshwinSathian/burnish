// Shared helpers for every page: API calls, the signed-in member, the request basket and the site bar.
const store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { localStorage.setItem(key, JSON.stringify(value)); },
  drop(key) { localStorage.removeItem(key); },
};

async function api(path, { method = "GET", body } = {}) {
  const session = store.get("hsl.session", null);
  const headers = { "content-type": "application/json" };
  if (session) headers.authorization = "Bearer " + session.token;
  const res = await fetch(path, { method, headers, body: body ? JSON.stringify(body) : undefined });
  const data = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) {
    if (res.status === 401) store.drop("hsl.session");
    const err = new Error((data && data.error) || "Something went wrong.");
    err.status = res.status;
    err.field = data && data.field;
    throw err;
  }
  return data;
}

const session = () => store.get("hsl.session", null);
const basket = {
  all: () => store.get("hsl.basket", {}),
  count() { return Object.values(this.all()).reduce((a, b) => a + b, 0); },
  set(id, qty) { const b = this.all(); if (qty > 0) b[id] = Math.min(3, qty); else delete b[id]; store.set("hsl.basket", b); renderBar(); },
  clear() { store.drop("hsl.basket"); renderBar(); },
};

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function renderBar() {
  const count = document.querySelector("#basket-count");
  if (count) { const n = basket.count(); count.textContent = n; count.hidden = n === 0; }
  const acct = document.querySelector("#account");
  if (!acct) return;
  const s = session();
  if (s) {
    acct.innerHTML = `<span>${esc(s.member.name.split(" ")[0])}</span><button type="button" id="sign-out">Sign out</button>`;
    acct.querySelector("#sign-out").onclick = () => { store.drop("hsl.session"); basket.clear(); location.href = "index.html"; };
  } else {
    const next = encodeURIComponent(location.pathname.slice(1) || "index.html");
    acct.innerHTML = `<a href="join.html?next=${next}">Sign in</a>`;
  }
}

function photo(src, alt) {
  return `<div class="photo"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" width="640" height="480"></div>`;
}

document.addEventListener("DOMContentLoaded", renderBar);
