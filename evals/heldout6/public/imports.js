import { api, toast, esc } from "/app.js";

const form = document.getElementById("import-form");
const input = document.getElementById("csv");
const startBtn = document.getElementById("start-import");
const status = document.getElementById("import-status");
const bar = document.getElementById("import-progress");
const fill = bar.querySelector(".fill");
const label = document.getElementById("import-label");
const pct = document.getElementById("import-pct");
const tbody = document.querySelector("#history tbody");
const dialog = document.getElementById("run-dialog");

function setProgress(n) {
  fill.style.width = `${n}%`;
  bar.setAttribute("aria-valuenow", String(n));
  pct.textContent = `${n}%`;
}

async function loadHistory() {
  const runs = await api("/api/imports");
  tbody.innerHTML = runs.map((r) => `
    <tr data-id="${r.id}" tabindex="0">
      <td>${esc(r.file)}</td><td class="hide-sm">${esc(r.by)}</td><td class="hide-sm">${esc(r.at)}</td>
      <td class="num">${r.rows}</td><td class="num">${r.failed}</td>
    </tr>`).join("");
}

async function openRun(id) {
  document.body.style.cursor = "progress";
  try {
    const r = await api(`/api/imports/${id}`);
    document.getElementById("run-title").textContent = r.file;
    document.getElementById("run-body").innerHTML = `
      <p class="muted">Run by ${esc(r.by)} on ${esc(r.at)}</p>
      <p>${r.rows} rows: ${r.added} added, ${r.updated} updated, ${r.failed} failed.</p>
      ${r.log.length ? `<ul>${r.log.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : "<p>No problems reported.</p>"}`;
    dialog.showModal();
  } catch (e) {
    toast(e.message);
  } finally {
    document.body.style.cursor = "";
  }
}

tbody.addEventListener("click", (e) => {
  const tr = e.target.closest("tr[data-id]");
  if (tr) openRun(tr.dataset.id);
});
tbody.addEventListener("keydown", (e) => {
  const tr = e.target.closest("tr[data-id]");
  if (tr && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openRun(tr.dataset.id); }
});

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const file = input.files[0];
  if (!file) return;
  startBtn.disabled = true;
  input.disabled = true;
  status.hidden = false;
  label.textContent = `Uploading ${file.name}…`;
  setProgress(0);
  try {
    const { job } = await api("/api/imports", { method: "POST", body: { file: file.name, size: file.size } });
    label.textContent = `Importing ${file.name}`;
    for (;;) {
      const s = await api(`/api/jobs/${job}`);
      setProgress(s.pct);
      if (s.state === "done") break;
      await sleep(700);
    }
    label.textContent = `Imported ${file.name}`;
    toast("Import finished");
    form.reset();
    await loadHistory();
  } catch (err) {
    label.textContent = err.message;
  } finally {
    startBtn.disabled = false;
    input.disabled = false;
  }
});

loadHistory().catch((e) => toast(e.message));
