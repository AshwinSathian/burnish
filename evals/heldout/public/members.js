import { api, esc, money, toast } from "/common.js";

let members = [];
let current = null;
const tbody = document.querySelector("#members-table tbody");

function render() {
  tbody.innerHTML = members.map((m) => `<tr data-id="${m.id}" class="${current && current.id === m.id ? "sel" : ""}" style="cursor:pointer">
    <td>${esc(m.name)}</td><td>${m.card}</td><td>${esc(m.email)}</td><td class="num fines">${money(m.fines)}</td>
  </tr>`).join("");
}

function show(m) {
  current = m;
  document.getElementById("member-card").hidden = false;
  document.getElementById("no-member").hidden = true;
  document.getElementById("mc-name").textContent = m.name;
  document.getElementById("mc-card").textContent = m.card.replace(/(\d{4})(?=\d)/g, "$1 ");
  document.getElementById("mc-contact").textContent = [m.email, m.phone].filter(Boolean).join(" · ");
  document.getElementById("mc-fines").textContent = money(m.fines);
  render();
}

tbody.addEventListener("click", (e) => {
  const tr = e.target.closest("tr");
  if (tr) show(members.find((m) => m.id === +tr.dataset.id));
});

document.getElementById("copy-card").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(current.card); } catch {}
  toast("Copied to clipboard");
});

document.getElementById("pay-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const amount = Number(document.getElementById("pay-amount").value);
  const updated = await api("POST", `/api/members/${current.id}/payments`, { amount });
  members = members.map((m) => (m.id === updated.id ? updated : m));
  e.target.reset();
  show(updated);
});

document.getElementById("member-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.target;
  const errs = [];
  if (!f.name.value.trim()) errs.push("Enter the member's full name.");
  if (!/^\S+@\S+\.\S+$/.test(f.email.value.trim())) errs.push("Enter a valid email address.");
  if (f.phone.value && !/^[\d +()-]{7,}$/.test(f.phone.value)) errs.push("Phone number can only contain digits, spaces and + ( ) -.");
  const list = document.getElementById("member-errors");
  list.hidden = !errs.length;
  list.innerHTML = errs.map((x) => `<li>${esc(x)}</li>`).join("");
  if (errs.length) return;
  const btn = document.getElementById("m-submit");
  const msg = document.getElementById("member-msg");
  btn.disabled = true;
  btn.textContent = "Registering…";
  try {
    const m = await api("POST", "/api/members", { name: f.name.value.trim(), email: f.email.value.trim(), phone: f.phone.value.trim() });
    members.push(m);
    f.reset();
    msg.className = "msg ok";
    msg.textContent = `${m.name} registered. Card ${m.card}.`;
    show(m);
  } catch (err) {
    msg.className = "msg err";
    msg.textContent = err.message;
  } finally {
    btn.disabled = false;
    btn.textContent = "Register";
  }
});

members = await api("GET", "/api/members");
render();
