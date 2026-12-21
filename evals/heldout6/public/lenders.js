import { api, toast, esc } from "/app.js";

const country = new URLSearchParams(location.search).get("country") || "";
const list = document.getElementById("lenders");
const countrySel = document.getElementById("country");
const lenderSel = document.getElementById("lender");
const form = document.getElementById("contact-form");
const err = document.getElementById("contact-error");
let lenders = [];

function render() {
  list.innerHTML = lenders.length ? lenders.map((l) => `
    <article class="card">
      <h3>${esc(l.name)}</h3>
      <p class="muted">${esc(l.country)}</p>
      ${l.contacts.length
        ? `<ul>${l.contacts.map((c) => `<li>${esc(c.name)}${c.role ? `, ${esc(c.role)}` : ""} · <a href="mailto:${esc(c.email)}">${esc(c.email)}</a></li>`).join("")}</ul>`
        : `<p class="muted">No named contact yet.</p>`}
    </article>`).join("") : `<p class="muted">No lenders in ${esc(country)}.</p>`;
}

async function load() {
  const data = await api(`/api/lenders${country ? `?country=${encodeURIComponent(country)}` : ""}`);
  lenders = data.lenders;
  countrySel.insertAdjacentHTML("beforeend", data.countries.map((c) => `<option${c === country ? " selected" : ""}>${esc(c)}</option>`).join(""));
  lenderSel.innerHTML = `<option value="">Choose…</option>` + data.all.map((l) => `<option value="${l.id}">${esc(l.name)}</option>`).join("");
  render();
  list.setAttribute("aria-busy", "false");
}

const MESSAGES = {
  lender: "Choose the organisation this person works for.",
  first: "Enter a first name using letters only.",
  last: "Enter a last name using letters only.",
  email: "Enter an email address like name@example.org.",
};

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  err.textContent = "";
  for (const el of form.elements) el.removeAttribute?.("aria-invalid");
  const bad = [...form.elements].find((el) => el.willValidate && !el.checkValidity());
  if (bad) {
    bad.setAttribute("aria-invalid", "true");
    err.textContent = MESSAGES[bad.name] || "Check this field.";
    bad.focus();
    return;
  }
  const body = Object.fromEntries(new FormData(form));
  const btn = form.querySelector("button[type=submit]");
  btn.disabled = true;
  try {
    const c = await api(`/api/lenders/${body.lender}/contacts`, { method: "POST", body });
    lenders.find((l) => l.id === +body.lender)?.contacts.push(c);
    render();
    form.reset();
    toast(`${c.name} added`);
  } catch (ex) {
    err.textContent = ex.message;
  } finally {
    btn.disabled = false;
  }
});

load().catch((e) => { list.innerHTML = `<p class="error">${esc(e.message)}</p>`; list.setAttribute("aria-busy", "false"); });
