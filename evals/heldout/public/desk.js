import { api, esc, toast } from "/common.js";

const today = "2026-12-20";
const tbody = document.querySelector("#loans tbody");
const outToday = document.getElementById("out-today");

function loanRow(l) {
  return `<tr data-id="${l.id}">
    <td>${esc(l.title)}</td><td>${l.barcode}</td><td>${esc(l.member)}</td>
    <td class="${l.due < today ? "overdue" : ""}">${l.due}</td>
    <td><button class="small lost" data-id="${l.id}" data-title="${esc(l.title)}">Lost…</button></td>
  </tr>`;
}

async function loadLoans() {
  const data = await api("GET", "/api/loans");
  outToday.textContent = data.outToday;
  tbody.innerHTML = data.loans.map(loanRow).join("");
}

async function loadHolds() {
  const holds = await api("GET", "/api/holds");
  document.getElementById("holds").innerHTML = holds.map((h) => `<li data-id="${h.id}">
      <span>${esc(h.title)}<br><span class="muted">${esc(h.member)}</span></span>
      <button class="small cancel-hold" data-id="${h.id}">Cancel</button>
    </li>`).join("");
}

async function loadReminders() {
  const box = document.getElementById("reminders");
  try {
    const r = await api("GET", "/api/reminders");
    box.textContent = `${r.length} reminders queued.`;
  } catch {
    box.textContent = "Something went wrong.";
  }
}

document.getElementById("checkout-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.target;
  const msg = document.getElementById("checkout-msg");
  try {
    const r = await api("POST", "/api/loans", { card: f.card.value, barcode: f.barcode.value });
    tbody.insertAdjacentHTML("afterbegin", loanRow(r.loan));
    outToday.textContent = r.outToday;
    msg.className = "msg ok";
    msg.textContent = `${r.loan.title} due ${r.loan.due}.`;
    f.barcode.value = "";
    f.barcode.focus();
  } catch (err) {
    msg.className = "msg err";
    msg.textContent = err.message;
  }
});

document.getElementById("return-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.target;
  const msg = document.getElementById("return-msg");
  try {
    const r = await api("POST", "/api/returns", { barcode: f.barcode.value });
    tbody.querySelector(`tr[data-id="${r.returned.id}"]`)?.remove();
    msg.className = "msg ok";
    msg.textContent = `Returned: ${r.returned.title}`;
    f.barcode.value = "";
    f.barcode.focus();
  } catch (err) {
    msg.className = "msg err";
    msg.textContent = err.message;
  }
});

tbody.addEventListener("click", async (e) => {
  const b = e.target.closest("button.lost");
  if (!b) return;
  if (!confirm(`Write off "${b.dataset.title}" as lost? The item is withdrawn from stock and the member is charged £18.00 replacement. This is sent to the council billing system and cannot be reversed here.`)) return;
  try {
    await api("POST", `/api/loans/${b.dataset.id}/lost`);
    b.closest("tr").remove();
    toast("Item written off");
  } catch (err) {
    toast(err.message);
  }
});

document.getElementById("holds").addEventListener("click", async (e) => {
  const b = e.target.closest("button.cancel-hold");
  if (!b) return;
  if (!confirm("Cancel this hold?")) return;
  await api("DELETE", `/api/holds/${b.dataset.id}`);
  b.closest("li").remove();
});

loadLoans();
loadHolds();
loadReminders();
