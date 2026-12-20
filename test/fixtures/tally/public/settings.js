import { api, say } from "/app.js";

const form = document.querySelector("#account");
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
  input.addEventListener("blur", () => check(input));
  input.addEventListener("input", () => { if (input.getAttribute("aria-invalid") === "true") check(input); });
}
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const bad = [...form.querySelectorAll("input[required]")].filter((i) => !check(i));
  if (bad.length) return bad[0].focus();
  const btn = document.querySelector("#save");
  btn.setAttribute("aria-busy", "true"); btn.textContent = "Saving…";
  try { await api("/api/settings", { method: "PUT", body: Object.fromEntries(new FormData(form)) }); say("Saved."); }
  catch { say("Couldn't save. Your changes are still here; try again."); }
  finally { btn.removeAttribute("aria-busy"); btn.textContent = "Save changes"; }
});
