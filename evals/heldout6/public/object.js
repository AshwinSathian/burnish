import { api, toast, esc, ICONS } from "/app.js";

const id = new URLSearchParams(location.search).get("id") || "1";
const record = document.getElementById("record");
const copyBtn = document.getElementById("copy-accession");

async function load() {
  try {
    const o = await api(`/api/objects/${encodeURIComponent(id)}`);
    document.title = `${o.accession} ${o.title} · Halden Museum Registry`;
    document.getElementById("record-title").textContent = o.title;
    document.getElementById("acc-no").textContent = o.accession;
    document.getElementById("edited").textContent = `Last edited by ${o.editedBy}, ${o.editedAgo}`;
    copyBtn.innerHTML = ICONS.copy;
    copyBtn.hidden = false;
    copyBtn.dataset.value = o.accession;
    record.innerHTML = `
      <div>
        <h2 style="margin-top:0">Description</h2>
        <p>${esc(o.description)}</p>
        <h2>Provenance</h2>
        <ol>${o.provenance.map((p) => `<li>${esc(p)}</li>`).join("")}</ol>
        <h2>Condition history</h2>
        <ul class="timeline">${o.condition.map((c) => `
          <li><strong>${esc(c.date)}</strong> <span class="grade">${esc(c.grade)}</span> <span class="muted">by ${esc(c.by)}</span><p>${esc(c.note)}</p></li>`).join("")}</ul>
        <h2>Movements</h2>
        <ul class="timeline">${o.movements.map((m) => `
          <li><strong>${esc(m.date)}</strong><br>${esc(m.from)} → ${esc(m.to)}</li>`).join("")}</ul>
        <h2>Exhibition history</h2>
        <ul class="timeline">${o.exhibitions.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      </div>
      <aside class="card">
        <dl class="facts">
          <dt>Maker</dt><dd>${esc(o.maker)}</dd>
          <dt>Date</dt><dd>${esc(o.date)}</dd>
          <dt>Department</dt><dd>${esc(o.dept)}</dd>
          <dt>Material</dt><dd>${esc(o.material)}</dd>
          <dt>Dimensions</dt><dd>${esc(o.dims)}</dd>
          <dt>Location</dt><dd>${esc(o.location)}</dd>
        </dl>
      </aside>`;
  } catch (e) {
    document.getElementById("record-title").textContent = "Record not found";
    record.innerHTML = `<p class="error">${esc(e.message)}</p>`;
  } finally {
    record.setAttribute("aria-busy", "false");
  }
}

let reset;
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(copyBtn.dataset.value);
  } catch {
    toast("Couldn't copy. Select the number and copy it instead.");
    return;
  }
  copyBtn.innerHTML = ICONS.check;
  copyBtn.setAttribute("aria-label", "Copied");
  clearTimeout(reset);
  reset = setTimeout(() => {
    copyBtn.innerHTML = ICONS.copy;
    copyBtn.setAttribute("aria-label", "Copy accession number");
  }, 1800);
});

load();
