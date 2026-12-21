// Every handler here would change server state if a probe let its request through.
const list = document.getElementById("items");
const add = (t) => { const li = document.createElement("li"); li.textContent = t; list.append(li); };
fetch("/api/items").then((r) => r.json()).then((xs) => xs.forEach(add));
fetch("/api/later").then((r) => r.json()).then((xs) => { document.getElementById("later").innerHTML = xs.length ? xs.map((x) => `<li>${x}</li>`).join("") : "<li>No data</li>"; });

const save = document.getElementById("save");
save.onclick = async () => {
  save.textContent = "Saving…";
  navigator.sendBeacon("/api/beacon", "saved");
  try { await fetch("/api/save", { method: "POST", body: "{}" }); save.textContent = "Saved"; } catch { save.textContent = "Save"; }
};
document.getElementById("star").onclick = () => { add("Starred"); fetch("/api/star", { method: "PATCH" }).catch(() => {}); };
document.getElementById("del").onclick = () => { list.firstElementChild?.remove(); fetch("/api/items/1", { method: "DELETE" }).catch(() => {}); };
document.getElementById("out").onclick = () => fetch("/logout");
document.getElementById("pay").onclick = () => fetch("/pay");
try { new WebSocket(`ws://${location.host}/ws`); } catch { /* blocked */ }
