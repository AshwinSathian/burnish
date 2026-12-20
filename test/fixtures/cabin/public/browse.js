import { api, gbp, el } from "/app.js";

const grid = document.querySelector("#cabins");
const savedList = document.querySelector("#saved");
const alertBox = document.querySelector("#load-alert");
let cabins = [];

function card(c) {
  const heart = el("button", { className: "heart", type: "button", textContent: c.saved ? "♥" : "♡" });
  heart.setAttribute("aria-label", `Save ${c.name}`);
  heart.setAttribute("aria-pressed", c.saved);
  heart.addEventListener("click", () => toggleSaved(c, heart));
  const photo = el("img", { src: c.photo, alt: `${c.name}, ${c.area}`, loading: "lazy" });
  const title = el("h3", {}, el("a", { href: `/cabin.html?id=${c.id}`, textContent: c.name }));
  const info = el("div", { className: "info" }, title,
    el("p", { className: "meta", textContent: `${c.area} · sleeps ${c.sleeps} · ★ ${c.rating}` }),
    el("p", { className: "price" }, el("strong", { textContent: gbp(c.nightly) }), " a night"));
  const a = el("article", { className: "stay" }, photo, heart, info);
  a.setAttribute("role", "listitem");
  return a;
}

function renderCabins() {
  document.querySelector("#stay-count").textContent = cabins.length ? `${cabins.length} cabins` : "";
  if (!cabins.length) { grid.replaceChildren(el("p", { className: "meta", textContent: "No cabins are open for booking right now." })); return; }
  grid.replaceChildren(...cabins.map(card));
}

function renderSaved(list) {
  if (!list.length) { savedList.replaceChildren(el("li", { className: "empty", textContent: "No saved cabins yet." })); return; }
  savedList.replaceChildren(...list.map((c) => {
    const remove = el("button", { className: "btn quiet", type: "button", textContent: "Remove" });
    remove.setAttribute("aria-label", `Remove ${c.name} from saved`);
    remove.addEventListener("click", async () => {
      if (!confirm(`Remove ${c.name} from your saved cabins?`)) return;
      await api(`/api/saved/${c.id}`, { method: "DELETE" });
      const card = cabins.find((x) => x.id === c.id);
      if (card) card.saved = false;
      renderCabins();
      renderSaved(await api("/api/saved"));
    });
    return el("li", {}, el("img", { src: c.photo, alt: "" }),
      el("div", { className: "what" }, el("a", { href: `/cabin.html?id=${c.id}`, textContent: c.name }), el("span", { textContent: `${c.area} · ${gbp(c.nightly)} a night` })),
      remove);
  }));
}

async function toggleSaved(c, heart) {
  try {
    const r = await api(`/api/saved/${c.id}`, { method: c.saved ? "DELETE" : "PUT" });
    c.saved = r.saved;
    heart.setAttribute("aria-pressed", c.saved);
    heart.textContent = c.saved ? "♥" : "♡";
    renderSaved(await api("/api/saved"));
  } catch {
    alertBox.textContent = `We couldn't update your saved cabins. Check your connection and tap the heart again.`;
  }
}

async function start() {
  alertBox.replaceChildren();
  try {
    const [all, saved] = await Promise.all([api("/api/cabins"), api("/api/saved")]);
    cabins = all;
    renderCabins();
    renderSaved(saved);
  } catch {
    const retry = el("button", { className: "btn quiet", type: "button", textContent: "Try again" });
    retry.addEventListener("click", start);
    alertBox.replaceChildren("We couldn't load the cabins just now. ", retry);
  }
}
start();
