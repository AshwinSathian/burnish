import { api } from "./app.js";

const $ = (s) => document.querySelector(s);
const thread = $("#thread");

function add(role, text) {
  const li = document.createElement("li");
  li.className = `msg ${role}`;
  const who = document.createElement("span");
  who.className = "who-said";
  who.textContent = role === "user" ? "You" : "Producer";
  li.append(who, text);
  thread.append(li);
  li.scrollIntoView({ block: "nearest" });
  return li;
}

$("#msg").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); $("#ask").requestSubmit(); }
});

$("#ask").addEventListener("submit", async (e) => {
  e.preventDefault();
  const text = $("#msg").value.trim();
  if (!text) return;
  const btn = e.target.querySelector("button");
  btn.disabled = true;
  $("#msg").value = "";
  add("user", text);
  const pending = add("assistant", "Thinking…");
  try {
    const out = await api("/api/assistant", { method: "POST", body: { message: text } });
    pending.lastChild.textContent = out.text;
  } catch (err) {
    pending.lastChild.textContent = `Sorry, that didn't go through: ${err.message}`;
    $("#msg").value = text;
  } finally {
    btn.disabled = false;
    $("#msg").focus();
  }
});

api("/api/assistant")
  .then(({ messages }) => messages.forEach((m) => add(m.role, m.text)))
  .catch((err) => add("assistant", err.message));
