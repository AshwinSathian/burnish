import { api, toast, fmt } from "./app.js";

const $ = (s) => document.querySelector(s);
const PAGE = 25;
const body = $("#episodes tbody");
let q = "", offset = 0, total = Infinity, loading = false, gen = 0;

function rowHtml(e) {
  return `<tr>
    <td class="num">${e.number}</td>
    <td><a href="editor.html?id=${e.id}">${fmt.esc(e.title)}</a></td>
    <td>${fmt.date(e.published)}</td>
    <td class="num hide-sm">${e.duration ? `${e.duration} min` : "—"}</td>
    <td class="num hide-sm">${fmt.n(e.downloads)}</td>
    <td class="hide-sm"><span class="pill ${e.status.toLowerCase()}">${e.status}</span></td>
  </tr>`;
}

async function loadMore() {
  if (loading || offset >= total) return;
  loading = true;
  const mine = gen;
  $("#more").textContent = "Loading…";
  try {
    const page = await api(`/api/episodes?q=${encodeURIComponent(q)}&offset=${offset}&limit=${PAGE}`);
    if (mine !== gen) return;
    total = page.total;
    offset += page.items.length;
    body.insertAdjacentHTML("beforeend", page.items.map(rowHtml).join(""));
    $("#count").textContent = q ? `${fmt.n(total)} matching “${q}”` : `${fmt.n(total)} episodes`;
    $("#more").textContent = total === 0 ? "No episodes match your search." : offset >= total ? "" : "Loading more as you scroll…";
  } catch (err) {
    $("#more").textContent = err.message;
  } finally {
    if (mine === gen) loading = false;
  }
  if (mine === gen && offset < total && $("#more").getBoundingClientRect().top < innerHeight) loadMore();
}

function reset() {
  gen++;
  loading = false;
  offset = 0;
  total = Infinity;
  body.innerHTML = "";
  loadMore();
}

new IntersectionObserver((entries) => { if (entries[0].isIntersecting) loadMore(); }, { rootMargin: "400px" }).observe($("#more"));

let t;
$("#q").addEventListener("input", (e) => {
  clearTimeout(t);
  t = setTimeout(() => { q = e.target.value.trim(); reset(); }, 300);
});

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

reset();
