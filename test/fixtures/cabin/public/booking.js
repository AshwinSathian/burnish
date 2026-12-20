import { api, gbp, day, nights } from "/app.js";

const id = new URLSearchParams(location.search).get("id");
const set = (sel, text) => (document.querySelector(sel).textContent = text);

async function start() {
  let bk;
  try { bk = await api(`/api/bookings/${encodeURIComponent(id)}`); }
  catch (err) {
    set("#load-error", err.status === 404 ? "We can't find that booking. Check the link in your confirmation email." : "We couldn't load your booking. Your stay is still booked; reload to see it.");
    return;
  }
  const c = bk.cabin, n = nights(bk.from, bk.to);
  document.title = `Booked: ${c.name} · Firwood`;
  if (bk.name) set("#headline", `You're booked, ${bk.name}`);
  set("#sub", `${n} night${n > 1 ? "s" : ""} at ${c.name}, ${c.area}. We've emailed the directions and the door code.`);
  const photo = document.querySelector("#photo");
  photo.src = c.photo;
  photo.alt = `${c.name}, ${c.area}`;
  set("#d-cabin", c.name);
  set("#d-from", `${day(bk.from)}, from 4pm`);
  set("#d-to", `${day(bk.to)}, by 10am`);
  set("#d-guests", String(bk.guests));
  set("#d-total", gbp(bk.total));
  set("#d-ref", `FW-${String(bk.id).padStart(5, "0")}`);
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "BEGIN:VEVENT", `DTSTART;VALUE=DATE:${bk.from.replaceAll("-", "")}`, `DTEND;VALUE=DATE:${bk.to.replaceAll("-", "")}`, `SUMMARY:${c.name}, ${c.area}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  document.querySelector("#calendar").href = `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
  document.querySelector("#done").hidden = false;
}
start();
