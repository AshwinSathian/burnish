import { api, toast, fmt } from "./app.js";

const $ = (s) => document.querySelector(s);
const form = $("#episode-form");
let id = +new URLSearchParams(location.search).get("id");

async function load() {
  if (!id) {
    const list = await api("/api/episodes?limit=1");
    id = list.items[0].id;
    history.replaceState(null, "", `editor.html?id=${id}`);
  }
  const ep = await api(`/api/episodes/${id}`);
  document.title = `${ep.title} · Signalhouse`;
  $("#title").value = ep.title;
  $("#notes").value = ep.notes;
  $("#title").disabled = $("#notes").disabled = false;
  $("#meta").innerHTML = `<span>Episode ${ep.number}</span><span>${ep.status}${ep.published ? `, ${fmt.date(ep.published)}` : ""}</span>${ep.duration ? `<span>${ep.duration} min</span>` : ""}`;
  $("#transcript pre").textContent = ep.transcript || "No transcript yet. Upload audio, then generate one.";
  const btn = $("#transcribe");
  btn.textContent = ep.transcript ? "Regenerate transcript" : "Generate transcript";
  btn.disabled = false;
}

let timer;
function save() {
  return api(`/api/episodes/${id}`, { method: "PUT", body: { title: $("#title").value, notes: $("#notes").value } });
}
form.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(() => { timer = null; save(); }, 800);
});
form.addEventListener("submit", (e) => e.preventDefault());
addEventListener("pagehide", () => {
  if (!timer) return;
  clearTimeout(timer);
  fetch(`/api/episodes/${id}`, { method: "PUT", keepalive: true, headers: { "content-type": "application/json" }, body: JSON.stringify({ title: $("#title").value, notes: $("#notes").value }) });
});

$("#transcribe").addEventListener("click", async (e) => {
  const btn = e.currentTarget;
  btn.disabled = true;
  try {
    const job = await api(`/api/episodes/${id}/transcribe`, { method: "POST" });
    $("#transcribe-msg").textContent = `Transcribing. This takes about ${job.minutes} minutes and carries on if you leave this page; we'll email you when it's ready.`;
  } catch (err) {
    btn.disabled = false;
    toast(err.message);
  }
});

load().catch((err) => { $("#meta").textContent = err.message; });
