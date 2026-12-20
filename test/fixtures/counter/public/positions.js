import { api, money, signed, typing, account } from "/app.js";

const posBody = document.querySelector("#positions tbody");
const ordBody = document.querySelector("#orders tbody");
const say = (t) => (document.querySelector("#orders-status").textContent = t);
const dialog = document.querySelector("#cancel-dialog");

async function load() {
  try {
    const [ps, os, a] = await Promise.all([api("/api/positions"), api("/api/orders"), api("/api/account")]);
    account();
    posBody.replaceChildren(...ps.map((p) => {
      const tr = document.createElement("tr");
      const upnl = (p.mark - p.avg) * p.qty;
      tr.innerHTML = `<td><a href="/ticket.html?sym=${p.sym}">${p.sym}</a></td><td class="num">${p.qty.toLocaleString("en-GB")}</td><td class="num">${money(p.avg)}</td><td class="num">${money(p.mark)}</td><td class="num">${money(p.mark * p.qty)}</td><td class="num ${upnl >= 0 ? "pos" : "neg"}">${signed(upnl)}</td>`;
      return tr;
    }));
    renderOrders(os);
    document.querySelector("#t-liq").textContent = money(a.netLiq);
    document.querySelector("#t-upnl").textContent = signed(a.upnl);
    document.querySelector("#t-bp").textContent = money(a.buyingPower);
    document.querySelector("#marked").textContent = `Marked ${new Date().toLocaleTimeString("en-GB")}`;
  } catch {
    say("Could not load positions. Press R to try again.");
  }
}

function renderOrders(os) {
  document.querySelector("#t-open").textContent = os.length;
  document.querySelector("#cancel-all").disabled = !os.length;
  ordBody.replaceChildren(...os.map((o) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${o.id}</td><td>${o.sym}</td><td class="side-${o.side}">${o.side === "buy" ? "Buy" : "Sell"}</td><td class="num">${o.qty.toLocaleString("en-GB")}</td><td class="num">${o.filled.toLocaleString("en-GB")}</td><td>${o.type}</td><td class="num">${o.limit ? money(o.limit) : "MKT"}</td><td>${o.tif}</td>
      <td><button class="btn" aria-label="Cancel order ${o.id}">Cancel</button></td>`;
    tr.querySelector("button").addEventListener("click", async (e) => {
      e.currentTarget.disabled = true;
      try { await api(`/api/orders/${o.id}`, { method: "DELETE" }); say(`Order ${o.id} cancelled.`); renderOrders(await api("/api/orders")); }
      catch { e.currentTarget.disabled = false; say(`Order ${o.id} could not be cancelled. It may have filled.`); }
    });
    return tr;
  }));
}

document.querySelector("#refresh").addEventListener("click", load);
document.querySelector("#cancel-all").addEventListener("click", () => {
  document.querySelector("#cancel-title").textContent = `Cancel all ${ordBody.rows.length} open orders?`;
  dialog.showModal();
});
dialog.addEventListener("close", async () => {
  if (dialog.returnValue !== "cancel") return;
  try { const r = await api("/api/orders/cancel-all", { method: "POST" }); say(`${r.cancelled} orders cancelled.`); renderOrders(await api("/api/orders")); account(); }
  catch { say("Cancel all failed. Some orders may still be working; check the list."); }
});

addEventListener("keydown", (e) => {
  if (typing(e) || e.metaKey || e.ctrlKey || e.altKey || dialog.open) return;
  if (e.key === "r") { e.preventDefault(); load(); }
  if (e.key === "X" && e.shiftKey && ordBody.rows.length) { e.preventDefault(); document.querySelector("#cancel-all").click(); }
});

load();
