import { api, toast, esc } from "/app.js";

const list = document.getElementById("loans");
const tray = document.getElementById("tray");
const handle = document.getElementById("tray-handle");
const digits = [...document.querySelectorAll(".seal input")];
const body = document.getElementById("tray-body");
const PEEK = 56;
let dragged = false;
let loans = [];
let current = null;

function renderLoans() {
  list.innerHTML = loans.map((l) => `
    <article class="card">
      <span class="state ${l.state.toLowerCase()}">${esc(l.state)}</span>
      <h3>${esc(l.ref)} · ${esc(l.borrower)}</h3>
      <p class="muted">${esc(l.venue || "Venue to confirm")}<br>${esc(l.from)} to ${esc(l.to)}</p>
      ${l.state === "Agreed" ? `<button type="button" data-prepare="${l.id}">Prepare dispatch</button>`
        : l.seal ? `<p class="muted">Seal <span class="mono">${esc(l.seal)}</span></p>` : ""}
    </article>`).join("");
  list.setAttribute("aria-busy", "false");
}

async function load() {
  const data = await api("/api/loans");
  loans = data.loans;
  document.getElementById("courier").innerHTML = data.staff.map((s) => `<option>${esc(s)}</option>`).join("");
  renderLoans();
}

// Tray: closed shows only the handle; open shows the whole sheet.
const closedY = () => tray.offsetHeight - PEEK;
let y = null;
function place(next, animate) {
  y = Math.min(closedY(), Math.max(0, next));
  tray.classList.toggle("settle", animate);
  tray.style.transform = `translateY(${y}px)`;
}
function setOpen(open) {
  place(open ? 0 : closedY(), true);
  handle.setAttribute("aria-expanded", String(open));
  body.inert = !open;
}
window.addEventListener("resize", () => setOpen(handle.getAttribute("aria-expanded") === "true"));

let drag = null;
handle.addEventListener("pointerdown", (e) => {
  if (y === null) y = closedY();
  drag = { start: e.clientY, from: y, moved: false };
  handle.setPointerCapture(e.pointerId);
});
handle.addEventListener("pointermove", (e) => {
  if (!drag) return;
  const dy = e.clientY - drag.start;
  if (Math.abs(dy) > 4) drag.moved = true;
  if (drag.moved) place(drag.from + dy, false);
});
handle.addEventListener("pointerup", () => {
  if (!drag) return;
  const { moved } = drag;
  drag = null;
  dragged = moved;
  if (moved) setOpen(y < closedY() / 2);
});
handle.addEventListener("pointercancel", () => { drag = null; setOpen(handle.getAttribute("aria-expanded") === "true"); });
handle.addEventListener("click", (e) => {
  if (dragged) { dragged = false; return; }
  setOpen(handle.getAttribute("aria-expanded") !== "true");
});

function showLoan(l) {
  current = l;
  document.getElementById("tray-title").textContent = `Dispatch ${l.ref}`;
  document.getElementById("tray-empty").hidden = true;
  document.getElementById("tray-loan").hidden = false;
  document.getElementById("tray-summary").textContent = `${l.borrower}, ${l.venue}. ${l.crates.length} crates, leaving ${l.from}.`;
  document.getElementById("crates").innerHTML = l.crates.map((c) => `<tr><td>${esc(c.no)}</td><td>${esc(c.contents)}</td><td>${esc(c.weight)}</td></tr>`).join("");
  for (const d of digits) d.value = "";
  document.getElementById("dispatch-error").textContent = "";
  setOpen(true);
  digits[0].focus({ preventScroll: true });
}

list.addEventListener("click", (e) => {
  const b = e.target.closest("[data-prepare]");
  if (b) showLoan(loans.find((l) => l.id === +b.dataset.prepare));
});

digits.forEach((d, i) => {
  d.addEventListener("focus", () => d.select());
  d.addEventListener("input", () => {
    d.value = d.value.replace(/\D/g, "");
    if (d.value && digits[i + 1]) digits[i + 1].focus();
  });
  d.addEventListener("keydown", (e) => {
    if (e.key === "Backspace" && !d.value && digits[i - 1]) digits[i - 1].focus();
  });
});

document.getElementById("dispatch-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const err = document.getElementById("dispatch-error");
  const seal = digits.map((d) => d.value).join("");
  if (seal.length !== 6) { err.textContent = "Enter all six digits of the seal number."; return; }
  const btn = e.target.querySelector("button[type=submit]");
  btn.disabled = true;
  try {
    const l = await api(`/api/loans/${current.id}/dispatch`, { method: "POST", body: { seal } });
    Object.assign(current, l);
    renderLoans();
    setOpen(false);
    document.getElementById("tray-loan").hidden = true;
    document.getElementById("tray-empty").hidden = false;
    document.getElementById("tray-title").textContent = "Dispatch";
    toast(`${l.ref} dispatched, seal ${l.seal}`);
  } catch (ex) {
    err.textContent = ex.message;
  } finally {
    btn.disabled = false;
  }
});

document.getElementById("loan-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target;
  const err = document.getElementById("loan-error");
  err.textContent = "";
  const btn = form.querySelector("button[type=submit]");
  btn.disabled = true;
  try {
    const l = await api("/api/loans", { method: "POST", body: Object.fromEntries(new FormData(form)) });
    loans.unshift(l);
    renderLoans();
    form.reset();
    toast(`${l.ref} saved as a draft`);
  } catch (ex) {
    err.textContent = ex.message;
  } finally {
    btn.disabled = false;
  }
});

load().catch((e) => { list.innerHTML = `<p class="error">${esc(e.message)}</p>`; });
