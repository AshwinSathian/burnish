import { api, say } from "/app.js";

const form = document.querySelector("#account");
const charKeys = document.querySelector("#char-keys");
const rules = {
  name: (v) => (v.trim() ? "" : "Enter your full name."),
  email: (v) => (/^\S+@\S+\.\S+$/.test(v) ? "" : "Enter an email address like name@example.com."),
};
function check(input) {
  const msg = rules[input.name]?.(input.value) ?? "";
  input.setAttribute("aria-invalid", String(Boolean(msg)));
  const out = document.getElementById(`${input.name}-err`);
  if (out) out.textContent = msg;
  return !msg;
}
// Errors appear when a field is left, and clear on the keystroke that fixes them.
for (const input of form.querySelectorAll("input[required]")) {
  input.addEventListener("blur", () => { if (input.value || input.getAttribute("aria-invalid")) check(input); });
  input.addEventListener("input", () => { if (input.getAttribute("aria-invalid") === "true") check(input); });
}

charKeys.checked = localStorage.getItem("tally.charKeys") !== "off";
const loadErr = document.querySelector("#load-err");
function load() {
  loadErr.replaceChildren();
  api("/api/settings").then((s) => {
    for (const k of ["name", "email", "phone"]) if (s[k] && !form.elements[k].value) form.elements[k].value = s[k];
    if (typeof s.charKeys === "boolean") charKeys.checked = s.charKeys;
  }).catch(() => {
    loadErr.innerHTML = `<div class="alert" role="alert"><span>Couldn't load your settings, so the fields may be out of date. Saving now could overwrite them.</span><button class="btn" type="button">Try again</button></div>`;
    loadErr.querySelector("button").addEventListener("click", load);
  });
}
load();

let reset;
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const bad = [...form.querySelectorAll("input[required]")].filter((i) => !check(i));
  if (bad.length) return bad[0].focus();
  const btn = document.querySelector("#save");
  clearTimeout(reset);
  btn.style.minWidth = `${btn.offsetWidth}px`;
  btn.setAttribute("aria-busy", "true"); btn.textContent = "Saving…";
  const { code, ...data } = Object.fromEntries(new FormData(form));
  data.charKeys = charKeys.checked;
  try {
    await api("/api/settings", { method: "PUT", body: data });
    localStorage.setItem("tally.charKeys", charKeys.checked ? "on" : "off");
    btn.removeAttribute("aria-busy");
    btn.innerHTML = `Saved <span aria-hidden="true">✓</span>`;
    say("Saved.");
    reset = setTimeout(() => (btn.textContent = "Save changes"), 2000);
  } catch {
    btn.removeAttribute("aria-busy"); btn.textContent = "Save changes";
    say("Couldn't save. Your changes are still here; try again.");
  }
});
