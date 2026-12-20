import { api, toast, openDialog, fmt } from "./app.js";

const $ = (s) => document.querySelector(s);
let data;
let sort = { key: "listeners", dir: -1 };

function renderScheduled() {
  $("#scheduled").innerHTML = data.scheduled.length
    ? data.scheduled.map((s) => `<li><a href="editor.html?id=${s.episodeId}">${fmt.esc(s.title)}</a><span class="muted">${fmt.date(s.date)}</span></li>`).join("")
    : `<li class="muted">No data</li>`;
}

function renderGuests() {
  $("#guests").innerHTML = data.guests.map((g) => `<li><span>${fmt.esc(g.name)}</span><span class="pill">${g.status}</span></li>`).join("");
}

function renderCountries() {
  const total = data.countries.reduce((s, c) => s + c.listeners, 0);
  const q = $("#country-filter").value.trim().toLowerCase();
  const rows = data.countries
    .map((c) => ({ ...c, share: c.listeners / total }))
    .filter((c) => c.country.toLowerCase().includes(q))
    .sort((a, b) => (a[sort.key] < b[sort.key] ? -1 : a[sort.key] > b[sort.key] ? 1 : 0) * sort.dir);
  $("#countries tbody").innerHTML = rows.length
    ? rows.map((c) => `<tr><td>${c.country}</td><td class="num">${fmt.n(c.listeners)}</td><td class="num">${(c.share * 100).toFixed(1)}%</td></tr>`).join("")
    : `<tr><td colspan="3" class="muted">No countries match “${fmt.esc(q)}”.</td></tr>`;
  for (const th of document.querySelectorAll("#countries th")) {
    const key = th.querySelector("button").dataset.key;
    th.setAttribute("aria-sort", key === sort.key ? (sort.dir > 0 ? "ascending" : "descending") : "none");
  }
}

async function load() {
  data = await api("/api/dashboard");
  $("#latest").textContent = `Latest: #${data.latest.number} ${data.latest.title}, published ${fmt.date(data.latest.published)}`;
  $("#downloads").textContent = fmt.n(data.downloads30);
  $("#followers").textContent = fmt.n(data.followers);
  $("#completion").textContent = `${data.completion}%`;
  const max = Math.max(...data.daily);
  $("#bars").innerHTML = data.daily.map((d) => `<span style="height:${Math.round((d / max) * 100)}%"></span>`).join("");
  $("#sd-episode").innerHTML = data.drafts.map((e) => `<option value="${e.id}">#${e.number} ${fmt.esc(e.title)}</option>`).join("");
  renderScheduled();
  renderGuests();
  renderCountries();
}

$("#country-filter").addEventListener("input", renderCountries);
for (const b of document.querySelectorAll("#countries th button")) {
  b.addEventListener("click", () => {
    const key = b.dataset.key;
    sort = { key, dir: sort.key === key ? -sort.dir : key === "country" ? 1 : -1 };
    renderCountries();
  });
}

$("#new-episode").addEventListener("click", async (e) => {
  e.currentTarget.disabled = true;
  try {
    const ep = await api("/api/episodes", { method: "POST", body: { title: "Untitled episode" } });
    location.href = `editor.html?id=${ep.id}`;
  } catch (err) {
    e.currentTarget.disabled = false;
    toast(err.message);
  }
});

for (const b of document.querySelectorAll("[data-close]")) b.addEventListener("click", () => b.closest("dialog").close());
$("#open-schedule").addEventListener("click", () => openDialog($("#schedule-dialog")));
$("#open-guest").addEventListener("click", () => openDialog($("#guest-dialog")));

function submitter(form, errEl, run) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector('[type="submit"]');
    btn.disabled = true;
    errEl.hidden = true;
    try {
      await run(Object.fromEntries(new FormData(form)));
      form.closest("dialog").close();
      form.reset();
    } catch (err) {
      errEl.textContent = err.message;
      errEl.hidden = false;
    } finally {
      btn.disabled = false;
    }
  });
}

submitter($("#schedule-form"), $("#schedule-error"), async (body) => {
  const s = await api("/api/schedule", { method: "POST", body });
  data.scheduled.push(s);
  data.scheduled.sort((a, b) => a.date.localeCompare(b.date));
  renderScheduled();
  toast(`“${s.title}” will go out on ${fmt.date(s.date)}`);
});

submitter($("#guest-form"), $("#guest-error"), async (body) => {
  const g = await api("/api/guests", { method: "POST", body });
  data.guests.unshift(g);
  renderGuests();
  toast(`Invite sent to ${g.name}`);
});

load().catch((err) => { $("#latest").textContent = err.message; });
