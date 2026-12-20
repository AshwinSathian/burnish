import { api, say, day, dur, ago, longDate } from "/app.js";

const list = document.querySelector("#tasks");
const err = document.querySelector("#error");
const search = document.querySelector("#search");
const hoursEl = document.querySelector("#hours");
const params = new URLSearchParams(location.search);
const FILTERS = ["all", "open", "done"];
let filter = params.get("filter") || localStorage.getItem("tally.filter") || "all";
if (!FILTERS.includes(filter)) filter = "all";
if (!params.get("filter") && filter !== "all") { params.set("filter", filter); history.replaceState(null, "", `?${params}`); }
let query = params.get("q") || "";
search.value = query;
let tasks = [];
let lastInput = "pointer";
addEventListener("keydown", () => (lastInput = "key"), true);
addEventListener("pointerdown", () => (lastInput = "pointer"), true);
const still = () => lastInput === "key" || matchMedia("(prefers-reduced-motion: reduce)").matches;

function placePill() {
  const tab = document.querySelector(`.tabs [data-filter="${filter}"]`);
  const pill = document.querySelector(".tabs .pill");
  for (const t of document.querySelectorAll(".tabs a")) if (t === tab) t.setAttribute("aria-current", "page"); else t.removeAttribute("aria-current");
  pill.style.width = `${tab.offsetWidth}px`;
  pill.style.transform = `translateX(${tab.offsetLeft}px)`;
}
function setFilter(f) {
  filter = f;
  localStorage.setItem("tally.filter", f);
  const p = new URLSearchParams(location.search);
  p.set("filter", f);
  history.pushState(null, "", `?${p}`);
  placePill(); render();
}
for (const t of document.querySelectorAll(".tabs a")) t.addEventListener("click", (e) => { e.preventDefault(); setFilter(t.dataset.filter); });
addEventListener("popstate", () => {
  const p = new URLSearchParams(location.search);
  filter = p.get("filter") || "all"; query = p.get("q") || ""; search.value = query;
  placePill(); render();
});

let typing;
search.addEventListener("input", () => {
  query = search.value.trim();
  render();
  clearTimeout(typing);
  typing = setTimeout(() => {
    const p = new URLSearchParams(location.search);
    if (query) p.set("q", query); else p.delete("q");
    history.replaceState(null, "", `?${p}`);
    if (query) { const n = list.querySelectorAll("li[data-id]").length; say(n ? `${n} ${n === 1 ? "task matches" : "tasks match"}.` : `No tasks match “${query}”.`); }
  }, 300);
});
search.addEventListener("keydown", (e) => { if (e.key === "Escape" && search.value) { search.value = ""; search.dispatchEvent(new Event("input")); } });

function row(t) {
  const li = document.createElement("li");
  li.dataset.id = t.id;
  if (t.done) li.className = "done";
  if (t.pending) { li.classList.add("pending"); li.inert = true; }
  li.innerHTML = `<label class="hit"><input type="checkbox"><span class="title"></span><span class="project"></span></label><button class="btn" data-act="rename">Rename</button><span class="num">${dur(t.hours)}</span><button class="btn" data-act="delete">Delete</button>`;
  li.querySelector("input").checked = t.done;
  li.querySelector("input").setAttribute("aria-label", `Done: ${t.title}`);
  li.querySelector("[data-act=delete]").setAttribute("aria-label", `Delete ${t.title}`);
  li.querySelector("[data-act=rename]").setAttribute("aria-label", `Rename ${t.title}`);
  li.querySelector(".title").textContent = t.title;
  li.querySelector(".project").textContent = t.project;
  return li;
}

const live = () => tasks.filter((t) => !t.deleted);
const visible = (t) => !t.deleted && (filter === "all" || (filter === "done") === t.done) && (!query || t.title.toLowerCase().includes(query.toLowerCase()));

function emptyState() {
  if (query) {
    const el = document.querySelector("#no-match-tpl").content.cloneNode(true);
    el.querySelector("p").textContent = filter === "all" ? `No tasks match “${query}”.` : `No ${filter} tasks match “${query}”.`;
    el.querySelector('[data-act="add-query"]').textContent = `Add “${query}” as a task`;
    if (filter === "all") el.querySelector('[data-act="show-all"]').remove();
    return el;
  }
  const id = !live().length ? "#empty-tpl" : filter === "open" ? "#empty-open-tpl" : "#empty-done-tpl";
  return document.querySelector(id).content.cloneNode(true);
}

let shownHours = null;
function showHours(value) {
  const text = dur(value);
  const before = hoursEl.textContent;
  if (shownHours === null || text === before || still()) {
    hoursEl.textContent = text;
    if (shownHours !== null && text !== before) {
      const d = document.querySelector("#hours-delta");
      d.textContent = `${value > shownHours ? "+" : "−"}${dur(Math.abs(value - shownHours))}`;
      clearTimeout(d.timer); d.timer = setTimeout(() => (d.textContent = ""), 3000);
    }
    shownHours = value;
    return;
  }
  const dir = value > shownHours ? "up" : "down";
  const pad = Math.max(text.length, before.length);
  const a = before.padStart(pad), b = text.padStart(pad);
  hoursEl.replaceChildren(...[...b].map((ch, i) => {
    if (ch === " ") return "";
    if (ch === a[i]) return ch;
    const outer = document.createElement("span");
    outer.className = `roll ${dir}`;
    outer.append(Object.assign(document.createElement("span"), { textContent: ch }));
    return outer;
  }));
  shownHours = value;
}

function render({ arrive = false } = {}) {
  list.classList.remove("skeleton");
  list.removeAttribute("aria-busy");
  const shown = tasks.filter(visible);
  const f = document.activeElement;
  const fid = list.contains(f) && f.closest("li")?.dataset.id;
  const fsel = f?.dataset?.act ? `[data-act="${f.dataset.act}"]` : "input";
  list.replaceChildren(...shown.map(row));
  if (fid) list.querySelector(`[data-id="${fid}"] ${fsel}`)?.focus();
  if (!shown.length) {
    list.replaceChildren(emptyState());
    if (arrive) list.querySelector(".empty")?.classList.add("arrive");
  }
  showHours(tasks.filter((t) => !t.done && !t.deleted).reduce((s, t) => s + t.hours, 0));
  renderTrash();
  localStorage.setItem("tally.tasks", JSON.stringify(tasks.filter((t) => !t.pending)));
}

function renderTrash() {
  const box = document.querySelector("#trash");
  const gone = tasks.filter((t) => t.deleted && t.deletedAt);
  box.hidden = !gone.length;
  document.querySelector("#trash-count").textContent = gone.length ? `(${gone.length})` : "";
  document.querySelector("#trash-list").replaceChildren(...gone.map((t) => {
    const li = document.createElement("li");
    li.dataset.id = t.id;
    li.innerHTML = `<span class="title"></span><button class="btn" data-act="restore">Restore</button><small></small>`;
    li.querySelector(".title").textContent = t.title;
    li.querySelector("button").setAttribute("aria-label", `Restore ${t.title}`);
    li.querySelector("small").textContent = `Deleted ${day(t.deletedAt)} · removed for good on ${day(t.deletedAt + 30 * 86400000)}`;
    return li;
  }));
}

async function load() {
  err.replaceChildren();
  const sync = document.querySelector("#sync");
  const cached = JSON.parse(localStorage.getItem("tally.tasks") || "null");
  if (cached && !tasks.length) { tasks = cached; render(); sync.hidden = false; }
  try { tasks = await api("/api/tasks"); render(); }
  catch {
    list.classList.remove("skeleton");
    err.innerHTML = `<div class="alert"><span>${cached ? "Couldn't refresh your tasks. You're seeing the last saved list; nothing was lost." : "Couldn't load your tasks. Your connection may have dropped; nothing was lost."}</span><button class="btn" data-act="retry">Try again</button></div>`;
  }
  finally { sync.hidden = true; }
}

function focusAfter(li) {
  const id = (li.nextElementSibling || li.previousElementSibling)?.dataset.id;
  return () => (list.querySelector(`[data-id="${id}"] input`) || list.querySelector(".empty .btn") || document.querySelector("#new-title")).focus();
}

function leave(li, then) {
  const hadFocus = li.contains(document.activeElement);
  const refocus = focusAfter(li);
  const last = list.querySelectorAll("li[data-id]").length === 1;
  const done = () => { render({ arrive: last && !still() }); then?.(); if (hadFocus) refocus(); };
  if (still()) return done();
  li.style.height = `${li.offsetHeight}px`;
  requestAnimationFrame(() => li.classList.add("leaving"));
  setTimeout(done, 200);
}

function remove(li) {
  const id = +li.dataset.id;
  const t = tasks.find((x) => x.id === id);
  t.deleted = true; t.deletedAt = Date.now();
  leave(li, () => offerUndo(t));
  api(`/api/tasks/${id}`, { method: "DELETE" }).catch(() => { delete t.deleted; delete t.deletedAt; render(); say(`Couldn't delete "${t.title}". It is back in the list.`); });
}

function restore(t, focusRow) {
  delete t.deleted; delete t.deletedAt; render();
  if (focusRow) list.querySelector(`[data-id="${t.id}"] input`)?.focus();
  return api(`/api/tasks/${t.id}/restore`, { method: "POST" }).catch(() => { t.deleted = true; t.deletedAt = Date.now(); render(); say(`Couldn't restore "${t.title}". It is still in Recently deleted.`); });
}

function offerUndo(t) {
  const bar = document.createElement("div");
  bar.className = "undo";
  bar.innerHTML = `<span></span><button class="btn" data-act="undo">Undo</button>`;
  bar.querySelector("span").textContent = `Deleted “${t.title}”.`;
  document.querySelector("#status").replaceChildren(bar);
  bar.querySelector("button").addEventListener("click", () => { bar.remove(); restore(t, true); });
}

list.addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]");
  if (b?.dataset.act === "delete") remove(b.closest("li"));
  if (b?.dataset.act === "rename") rename(b.closest("li"));
  if (b?.dataset.act === "focus-new") document.querySelector("#new-title").focus();
  if (b?.dataset.act === "show-all") { setFilter("all"); list.querySelector("input, .empty .btn")?.focus(); }
  if (b?.dataset.act === "add-query") { const title = query; search.value = ""; search.dispatchEvent(new Event("input")); add(title); }
  if (b?.dataset.act === "clear-search") { search.value = ""; search.dispatchEvent(new Event("input")); search.focus(); }
});
function burst(box) {
  const r = box.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const layer = Object.assign(document.createElement("div"), { className: "burst" });
  layer.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 12; i++) {
    const dot = document.createElement("span");
    const a = (i / 12) * 2 * Math.PI, d = 18 + (i % 3) * 6;
    dot.style.cssText = `left:${cx}px;top:${cy}px`;
    dot.animate([{ transform: "translate(-50%, -50%) scale(1)", opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d}px)) scale(0.4)`, opacity: 0 }], { duration: 360, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", fill: "forwards" });
    layer.append(dot);
  }
  document.body.append(layer);
  setTimeout(() => layer.remove(), 400);
}

list.addEventListener("change", (e) => {
  if (e.target.type !== "checkbox") return;
  const li = e.target.closest("li");
  const t = tasks.find((x) => x.id === +li.dataset.id);
  t.done = e.target.checked;
  if (t.done && !still() && !live().some((x) => !x.done)) burst(e.target);
  li.classList.toggle("done", t.done);
  if (visible(t)) render(); else leave(li);
  api(`/api/tasks/${t.id}`, { method: "PATCH", body: { done: t.done } }).catch(() => { t.done = !t.done; render(); say("Couldn't save that change. It has been undone."); });
});
err.addEventListener("click", (e) => { if (e.target.closest("[data-act=retry]")) load(); });
document.querySelector("#trash-list").addEventListener("click", (e) => {
  const b = e.target.closest("[data-act=restore]");
  if (!b) return;
  const t = tasks.find((x) => x.id === +b.closest("li").dataset.id);
  restore(t, true).then(() => say(`Restored “${t.title}”.`));
});

function rename(li) {
  const t = tasks.find((x) => x.id === +li.dataset.id);
  const input = Object.assign(document.createElement("input"), { value: t.title, autocomplete: "off" });
  input.setAttribute("aria-label", `Rename ${t.title}`);
  li.querySelector(".title").replaceWith(input);
  input.focus(); input.select();
  let finished = false;
  const finish = (save) => {
    if (finished) return;
    finished = true;
    const title = input.value.trim(), old = t.title;
    if (save && title && title !== old) {
      t.title = title;
      api(`/api/tasks/${t.id}`, { method: "PATCH", body: { title } }).then(() => say("Renamed.")).catch(() => { t.title = old; render(); say(`Couldn't rename “${old}”. The old name is back.`); });
    }
    render();
    list.querySelector(`[data-id="${t.id}"] [data-act=rename]`)?.focus();
  };
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); finish(true); }
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); finish(false); }
  });
  input.addEventListener("blur", () => finish(true));
}

async function loadActivity() {
  const feed = document.querySelector(".feed");
  const [top, bottom] = feed.querySelectorAll(".edge");
  let items;
  try { items = await api("/api/activity"); }
  catch { feed.replaceChildren(top, Object.assign(document.createElement("p"), { className: "status", textContent: "Couldn't load activity." }), bottom); return; }
  feed.replaceChildren(top, ...items.sort((a, b) => b.at - a.at).map((a) => {
    const p = document.createElement("p");
    const time = document.createElement("time");
    time.dateTime = new Date(a.at).toISOString();
    time.title = longDate(a.at);
    time.textContent = ago(a.at);
    p.append(`${a.text} `, time);
    return p;
  }), bottom);
}

let tmp = 0;
async function add(title) {
  const t = { id: --tmp, title, project: "Inbox", hours: 0, done: false, pending: true };
  tasks.push(t);
  err.replaceChildren();
  if (filter === "done") setFilter("all"); else render();
  try {
    Object.assign(t, await api("/api/tasks", { method: "POST", body: { title } }));
    delete t.pending;
    render(); say("Task added.");
  } catch {
    tasks.splice(tasks.indexOf(t), 1); render();
    const input = document.querySelector("#new-title");
    if (!input.value) input.value = title;
    err.innerHTML = `<div class="alert"><span></span><button class="btn" data-act="retry-add">Try again</button></div>`;
    err.querySelector("span").textContent = `Couldn't add “${title}”. Check your connection; the title is back in the field.`;
    err.querySelector("button").addEventListener("click", () => { input.value = ""; add(title); });
    say(`Couldn't add “${title}”.`);
  }
}
document.querySelector("#new-task").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.querySelector("#new-title");
  const title = input.value.trim();
  if (!title) return;
  input.value = "";
  add(title);
});

document.querySelector("#copy-link").addEventListener("click", async (e) => {
  const b = e.currentTarget;
  b.style.minWidth = `${b.offsetWidth}px`;
  try { await navigator.clipboard.writeText(location.href); } catch { say("Couldn't copy. Copy the address from the browser bar instead."); return; }
  b.textContent = "Copied"; say("Link copied.");
  setTimeout(() => (b.textContent = "Copy link to this view"), 2000);
});

placePill();
load();
loadActivity();
