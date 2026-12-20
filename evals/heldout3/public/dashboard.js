import { api, toast, money, esc } from "./app.js";

function spark(svg, values) {
  const max = Math.max(...values), min = Math.min(...values);
  const pts = values.map((v, i) => `${(i / (values.length - 1)) * 100},${26 - ((v - min) / (max - min || 1)) * 24}`).join(" ");
  svg.innerHTML = `<polyline points="${pts}" fill="none" stroke="#8a3b1f" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`;
}

function chart(daily) {
  const svg = document.getElementById("orders-chart");
  const max = Math.max(...daily.map((d) => d.orders));
  const w = 560 / daily.length;
  svg.innerHTML = daily.map((d, i) => {
    const h = (d.orders / max) * 160;
    const day = new Date(d.date + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric" });
    return `<rect class="bar${i >= 7 ? " recent" : ""}" x="${i * w + 6}" y="${176 - h}" width="${w - 12}" height="${h}" rx="2"></rect>` +
      `<text x="${i * w + w / 2}" y="194" text-anchor="middle">${day}</text>`;
  }).join("");
  const last = daily.slice(7).reduce((s, d) => s + d.orders, 0);
  const prev = daily.slice(0, 7).reduce((s, d) => s + d.orders, 0);
  const peak = daily.reduce((a, b) => (b.orders > a.orders ? b : a));
  document.getElementById("orders-cap").textContent =
    `${last} orders in the last 7 days, up from ${prev}. Busiest day was ${new Date(peak.date + "T12:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "short" })} with ${peak.orders}. Darker bars are this week.`;
  document.querySelector("#orders-data tbody").innerHTML = daily.map((d) => `<tr><td>${d.date}</td><td class="num">${d.orders}</td></tr>`).join("");
}

try {
  const s = await api("/api/summary");
  document.querySelector('[data-k="revenue"]').textContent = money(s.kpis.revenue);
  document.querySelector('[data-k="orders"]').textContent = s.kpis.orders;
  document.querySelector('[data-k="subscribers"]').textContent = s.kpis.subscribers;
  document.querySelector('[data-k="lowStock"]').textContent = s.kpis.lowStock;
  spark(document.querySelector("#kpi-revenue .spark"), s.spark.revenue);
  spark(document.querySelector("#kpi-orders .spark"), s.spark.orders);
  spark(document.querySelector("#kpi-subscribers .spark"), s.spark.subscribers);
  chart(s.daily);
  document.getElementById("roast-list").innerHTML = s.roasts.map((r) =>
    `<li><span class="day">${r.day}</span><span>${esc(r.coffee)}<span class="note">${esc(r.note)}</span></span><span class="kg">${r.kg} kg</span></li>`).join("");
  if (s.syncDelayed) toast("Storefront sync is running behind. Stock shown here may be up to 30 minutes old.", "warn");
} catch (e) {
  toast(e.message, "error");
}
