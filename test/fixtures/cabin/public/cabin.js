import { api, gbp, day, nights, el } from "/app.js";

const id = new URLSearchParams(location.search).get("id") || "1";
const form = document.querySelector("#book-form");
const iso = (d) => d.toISOString().slice(0, 10);
let cabin, booked = [];

function defaultDates() {
  const d = new Date();
  d.setDate(d.getDate() + ((5 - d.getDay() + 7) % 7 || 7));
  const out = new Date(d);
  out.setDate(d.getDate() + 2);
  return [iso(d), iso(out)];
}

function summary() {
  const n = nights(form.from.value, form.to.value);
  const ok = n >= 1;
  document.querySelector("#sum-nights").textContent = ok ? `${gbp(cabin.nightly)} × ${n} night${n > 1 ? "s" : ""}` : "Choose your dates";
  document.querySelector("#sum-stay").textContent = ok ? gbp(cabin.nightly * n) : "";
  document.querySelector("#sum-clean").textContent = gbp(cabin.cleaning);
  document.querySelector("#sum-total").textContent = ok ? gbp(cabin.nightly * n + cabin.cleaning) : "";
  document.querySelector("#book").textContent = ok ? `Book ${n} night${n > 1 ? "s" : ""} · ${gbp(cabin.nightly * n + cabin.cleaning)}` : "Book";
}

function datesProblem() {
  const a = form.from.value, b = form.to.value;
  if (!a || !b) return "Choose the days you arrive and leave.";
  if (nights(a, b) < 1) return "Your leaving day needs to be after the day you arrive.";
  const clash = booked.find((r) => a < r.to && r.from < b);
  if (clash) return `Someone is staying ${day(clash.from)} to ${day(clash.to)}. Try other dates.`;
  return "";
}

form.addEventListener("input", (e) => { if (e.target === form.from || e.target === form.to) summary(); });
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const dates = datesProblem();
  document.querySelector("#dates-err").textContent = dates;
  const missing = [form.name, form.email].find((f) => !f.value.trim() || (f.type === "email" && !f.value.includes("@")));
  document.querySelector("#book-err").textContent = missing && !dates ? `Add your ${missing === form.email ? "email" : "name"} so we can send the booking.` : "";
  if (dates || missing) return;
  try {
    const bk = await api("/api/bookings", { method: "POST", body: { cabin: cabin.id, from: form.from.value, to: form.to.value, guests: form.guests.value, name: form.name.value, email: form.email.value } });
    location.href = `/booking.html?id=${bk.id}`;
  } catch (err) {
    document.querySelector("#book-err").textContent = err.status === 409 ? `${err.message}. Pick other dates and try again.` : "We couldn't make the booking. You haven't been charged; try again in a moment.";
  }
});

async function start() {
  try {
    [cabin, booked] = await Promise.all([api(`/api/cabins/${id}`), api(`/api/cabins/${id}/booked`)]);
  } catch {
    document.querySelector("#load-error").textContent = "Something went wrong.";
    return;
  }
  document.title = `${cabin.name} · Firwood`;
  const photo = document.querySelector("#photo");
  photo.src = cabin.photo;
  photo.alt = `${cabin.name}, ${cabin.area}`;
  document.querySelector("#name").textContent = cabin.name;
  document.querySelector("#where").textContent = `${cabin.area} · ★ ${cabin.rating}`;
  document.querySelector("#blurb").textContent = cabin.blurb;
  document.querySelector("#facts").replaceChildren(...[`Sleeps ${cabin.sleeps}`, "Wood stove", "Dogs welcome", "Self check-in"].map((t) => el("li", { textContent: t })));
  document.querySelector("#rate").textContent = gbp(cabin.nightly);
  form.guests.replaceChildren(...Array.from({ length: cabin.sleeps }, (_, i) => el("option", { value: i + 1, textContent: `${i + 1} guest${i ? "s" : ""}` })));
  form.guests.value = Math.min(2, cabin.sleeps);
  const [a, b] = defaultDates();
  form.from.min = form.to.min = iso(new Date());
  form.from.value = a;
  form.to.value = b;
  summary();
  document.querySelector("#detail").hidden = false;
}
start();
