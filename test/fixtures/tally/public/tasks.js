import { api, say } from "/app.js";

const list = document.querySelector("#tasks");
const err = document.querySelector("#error");
const params = new URLSearchParams(location.search);
let filter = params.get("filter") || "all";
let tasks = [];

function placePill() {
  const tab = document.querySelector(`.tabs [data-filter="${filter}"]`);
  const pill = document.querySelector(".tabs .pill");
  for (const t of document.querySelectorAll(".tabs [role=tab]")) t.setAttribute("aria-selected", String(t === tab));
  pill.style.width = `${tab.offsetWidth}px`;
  pill.style.transform = `translateX(${tab.offsetLeft}px)`;
}
for (const t of document.querySelectorAll(".tabs [role=tab]")) t.addEventListener("click", (e) => {
  e.preventDefault();
  filter = t.dataset.filter;
  history.pushState(null, "", `?filter=${filter}`);
  placePill(); render();
});
addEventListener("popstate", () => { filter = new URLSearchParams(location.search).get("filter") || "all"; placePill(); render(); });

function row(t) {
  const li = document.createElement("li");
  li.dataset.id = t.id;
  if (t.done) li.className = "done";
  li.innerHTML = `<input type="checkbox"><span class="title"></span><span class="num">${t.hours.toFixed(2)} h</span><button class="btn" data-act="delete">Delete</button>`;
  li.querySelector("input").checked = t.done;
  li.querySelector("input").setAttribute("aria-label", `Done: ${t.title}`);
  li.querySelector("button").setAttribute("aria-label", `Delete ${t.title}`);
  li.querySelector(".title").textContent = t.title;
  return li;
}

function render() {
  list.classList.remove("skeleton");
  list.removeAttribute("aria-busy");
  const shown = tasks.filter((t) => !t.deleted && (filter === "all" || (filter === "done") === t.done));
  list.replaceChildren(...shown.map(row));
  if (!shown.length) list.replaceChildren(document.querySelector("#empty-tpl").content.cloneNode(true));
  document.querySelector("#hours").textContent = tasks.filter((t) => !t.done && !t.deleted).reduce((s, t) => s + t.hours, 0).toFixed(2);
}

async function load() {
  err.replaceChildren();
  try { tasks = await api("/api/tasks"); render(); }
  catch {
    list.classList.remove("skeleton");
    err.innerHTML = `<div class="alert"><span>Couldn't load your tasks. Your connection may have dropped; nothing was lost.</span><button class="btn" data-act="retry">Try again</button></div>`;
  }
}

function remove(li) {
  const id = +li.dataset.id;
  const t = tasks.find((x) => x.id === id);
  t.deleted = true;
  li.style.height = `${li.offsetHeight}px`;
  requestAnimationFrame(() => li.classList.add("leaving"));
  setTimeout(() => { render(); offerUndo(t); }, 200);
  api(`/api/tasks/${id}`, { method: "DELETE" }).catch(() => { delete t.deleted; render(); say(`Couldn't delete "${t.title}". It is back in the list.`); });
}

function offerUndo(t) {
  const bar = document.createElement("div");
  bar.className = "undo";
  bar.innerHTML = `<span></span><button class="btn" data-act="undo">Undo</button>`;
  bar.querySelector("span").textContent = `Deleted “${t.title}”.`;
  document.querySelector("#status").replaceChildren(bar);
  bar.querySelector("button").addEventListener("click", async () => {
    delete t.deleted; render(); bar.remove();
    list.querySelector(`[data-id="${t.id}"] input`)?.focus();
    await api(`/api/tasks/${t.id}/restore`, { method: "POST" }).catch(() => {});
  });
}

list.addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]");
  if (b?.dataset.act === "delete") remove(b.closest("li"));
  if (b?.dataset.act === "focus-new") document.querySelector("#new-title").focus();
});
list.addEventListener("change", (e) => {
  const li = e.target.closest("li");
  const t = tasks.find((x) => x.id === +li.dataset.id);
  t.done = e.target.checked;
  li.classList.toggle("done", t.done);
  render();
  api(`/api/tasks/${t.id}`, { method: "PATCH", body: { done: t.done } }).catch(() => { t.done = !t.done; render(); say("Couldn't save that change. It has been undone."); });
});
err.addEventListener("click", (e) => { if (e.target.closest("[data-act=retry]")) load(); });

document.querySelector("#new-task").addEventListener("submit", async (e) => {
  e.preventDefault();
  const input = document.querySelector("#new-title");
  const btn = document.querySelector("#add");
  if (!input.value.trim()) return;
  btn.setAttribute("aria-busy", "true"); btn.textContent = "Adding…";
  try { tasks.push(await api("/api/tasks", { method: "POST", body: { title: input.value } })); input.value = ""; render(); say("Task added."); }
  catch { say("Couldn't add the task. Check your connection and try again."); }
  finally { btn.removeAttribute("aria-busy"); btn.textContent = "Add task"; }
});

document.querySelector("#copy-link").addEventListener("click", async (e) => {
  const b = e.currentTarget;
  await navigator.clipboard.writeText(location.href).catch(() => {});
  b.textContent = "Copied"; say("Link copied.");
  setTimeout(() => (b.textContent = "Copy link to this view"), 2000);
});

placePill();
load();
