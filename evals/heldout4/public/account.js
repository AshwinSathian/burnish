import { api, toast, fmt } from "./app.js";

const $ = (s) => document.querySelector(s);
let acct;

function summary() {
  $("#plan-summary").textContent = acct.price
    ? `You're on ${acct.planName}, £${acct.price} a month. Next payment on ${fmt.date(acct.renews)}.`
    : `You're on ${acct.planName}, which is free.`;
}

async function load() {
  acct = await api("/api/account");
  $("#email").textContent = acct.email;
  summary();
  $("#plan-options").innerHTML = Object.entries(acct.plans).map(([key, p]) => `
    <label style="font-weight:400;display:flex;gap:8px;align-items:center;margin-bottom:8px">
      <input type="radio" name="plan" value="${key}"${key === acct.plan ? " checked" : ""}>
      <span><strong>${p.name}</strong> · ${p.price ? `£${p.price}/month` : "Free"}</span>
    </label>`).join("");
  $("#card").textContent = `Paid with ${acct.card}`;
  $("#invoices tbody").innerHTML = acct.invoices.map((i) =>
    `<tr><td>${i.id}</td><td>${fmt.date(i.date)}</td><td class="num">£${i.amount.toFixed(2)}</td><td>${i.status}</td></tr>`).join("");
}

$("#plan-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const plan = new FormData(e.target).get("plan");
  if (!plan || plan === acct.plan) return toast(`You're already on ${acct.planName}.`);
  const btn = e.target.querySelector("button");
  btn.disabled = true;
  try {
    Object.assign(acct, await api("/api/account/plan", { method: "PUT", body: { plan } }));
    summary();
    toast(`Plan changed to ${acct.planName}`);
  } catch (err) {
    toast(err.message);
  } finally {
    btn.disabled = false;
  }
});

$("#pw-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  const err = $("#pw-error");
  err.hidden = true;
  if (!f.current || !f.password) { err.textContent = "Fill in your current and new password."; err.hidden = false; return; }
  if (f.password !== f.confirm) { err.textContent = "The new passwords don't match."; err.hidden = false; return; }
  const btn = e.target.querySelector('[type="submit"]');
  btn.disabled = true;
  try {
    await api("/api/account/password", { method: "POST", body: { current: f.current, password: f.password } });
    e.target.reset();
    toast("Password changed");
  } catch (x) {
    err.textContent = x.message;
    err.hidden = false;
  } finally {
    btn.disabled = false;
  }
});

load().catch((err) => { $("#plan-summary").textContent = err.message; });
