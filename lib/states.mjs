// Probes (RESEARCH.md §5.1, §8). Safety rules copied from loupe's lib/states.mjs: no request other
// than GET or HEAD reaches the network, no cross-origin navigation, WebSockets closed, service workers
// blocked, downloads refused, new windows closed, sign out and payment names never clicked, and
// nothing is clicked off loopback.
// Divergence from loupe, logged in PLAN.md: a non-GET request is held for HOLD_MS, then aborted, so
// the screen can be read while the request is in flight (pending_state, optimistic).
// Each probe loads the page fresh, so one probe's leftovers cannot decide another's fact.
import { evaluator, watchNetwork, quiet } from "./runner.mjs";

export const HOLD_MS = 600;
export const NEVER = /\b(log[ -]?out|sign[ -]?out|pay|purchase|buy|send money|checkout|place order|delete account|close account)\b/i;

// An address the scan never requests on its own: the names above, or a verb that removes something.
export const UNSAFE = new RegExp(`${NEVER.source}|\\b(delete|remove|destroy|unsubscribe|deactivate|revoke)\\b`, "i");
// A path or query as words: /signOut and /items/3/delete read like the labels they stand for.
export const words = (s) => String(s ?? "").replace(/(%[0-9a-f]{2})+/gi, (m) => { try { return decodeURIComponent(m); } catch { return " "; } }).replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[/_.?=&+-]+/g, " ");
// What the probes type into fields. A navigation whose query carries one is a form submitting natively.
const FILL = { email: "probe@example.com", tel: "5550100", numeric: "123456", text: "Probe", ask: "What changed this week?" };
// The long values are matched anywhere in the address (a script may build /invite/<email>); the short
// ones only as a whole path segment or query value, since "Probe" and "123456" occur in ordinary addresses.
const carriesFill = (u) => {
  const whole = [...u.searchParams.values(), ...u.pathname.split("/").map((x) => words(x).trim())].map((x) => x.toLowerCase());
  const all = words(u.pathname + u.search).toLowerCase();
  return Object.values(FILL).some((v) => (v.length > 8 ? all.includes(words(v).toLowerCase()) : whole.includes(v.toLowerCase())));
};
// Never requested by the scan on its own: any origin, any frame, any hop of a redirect.
const refused = (url) => { try { const u = new URL(url); return UNSAFE.test(words(u.pathname + u.search)) || carriesFill(u); } catch { return true; } };

export const isLoopback = (url) => {
  try { const h = new URL(url).hostname; return h === "localhost" || h.endsWith(".localhost") || /^127(\.\d{1,3}){3}$/.test(h) || h === "[::1]"; } catch { return false; }
};
const sleep = (ms) => new Promise((d) => setTimeout(d, ms));

// A browser context with the safety routes. mode switches what data GETs do for one probe:
// delay (ms), fail (500), empty (JSON arrays become []).
// storage: a Playwright storage state (a path or object) the app would hold after setup or sign-in,
// so a first-run gate does not send every page to one screen.
export async function openContext(browser, url, { width = 1440, height = 900, storage } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, acceptDownloads: false, serviceWorkers: "block", ...(storage ? { storageState: storage } : {}) });
  const origin = new URL(url).origin, entry = new URL(url).href.split("#")[0];
  const state = { mode: {}, blocked: [], nonGet: [], dataGets: [], streams: [] };
  await context.route("**/*", async (route) => {
    const r = route.request();
    let other = false;
    // A navigation whose frame cannot be read (a popup already closing) counts as the top frame.
    const nav = r.isNavigationRequest();
    let top = nav;
    if (nav) try { top = !r.frame().parentFrame(); } catch { top = true; }
    try { other = top && new URL(r.url()).origin !== origin; } catch { other = top; }
    const path = (() => { try { const u = new URL(r.url()); return u.origin === origin ? u.pathname + u.search : u.origin + u.pathname; } catch { return r.url(); } })();
    if (other) { state.blocked.push(`navigation to ${path} (another site)`); return route.abort("blockedbyclient").catch(() => {}); }
    // The last line of defence, under every click and every crawl: whatever the page's markup or script
    // says, the top frame never navigates to a sign-out, payment or removal address, nor submits a GET
    // form with the probe's values. Only the address the scan was asked to open is exempt.
    // A static file is let through by name (a delete.svg icon is not an action), but only when its address
    // ends like one: an image whose source is /logout is a request to /logout.
    const active = nav || !(["image", "stylesheet", "script", "font", "media"].includes(r.resourceType()) && /\.(svg|png|jpe?g|gif|webp|avif|ico|css|m?js|woff2?|ttf|otf|mp4|webm|mp3|ogg|wav)$/i.test(path.split("?")[0]));
    if (active && r.url().split("#")[0] !== entry && refused(r.url())) { state.blocked.push(`${nav ? "navigation to" : "request for"} ${path} (never followed)`); return route.abort("blockedbyclient").catch(() => {}); }
    if (!["GET", "HEAD"].includes(r.method())) {
      const rec = { method: r.method(), path, at: Date.now(), nav: r.isNavigationRequest() };
      state.nonGet.push(rec); state.blocked.push(`${r.method()} ${path} (held ${HOLD_MS} ms, then aborted)`);
      await sleep(HOLD_MS);
      return route.abort("blockedbyclient").catch(() => {});
    }
    const data = ["fetch", "xhr"].includes(r.resourceType()) && r.url().startsWith(origin);
    if (r.resourceType() === "eventsource") state.streams.push(path);
    // The browser follows a redirect without asking this handler again, so the whole chain is walked
    // here first, one hop at a time, and each hop is checked before it is requested. The browser is then
    // sent straight to the last address, which answered without redirecting a moment ago.
    if (nav && r.method() === "GET") {
      try {
        let resp = await route.fetch({ maxRedirects: 0 }), at = r.url(), hops = 0;
        for (let to; (to = resp.status() >= 300 && resp.status() < 400 && resp.headers().location); hops++) {
          const next = new URL(to, at);
          if (hops >= 8 || (top && next.origin !== origin) || refused(next.href)) { state.blocked.push(`redirect from ${path} to ${next.origin === origin ? next.pathname + next.search : next.origin + next.pathname} (never followed)`); return route.abort("blockedbyclient").catch(() => {}); }
          at = next.href;
          resp = await route.fetch({ url: at, maxRedirects: 0 });
        }
        return (hops ? route.fulfill({ status: 302, headers: { location: at } }) : route.fulfill({ response: resp })).catch(() => {});
      } catch { return route.abort("failed").catch(() => {}); }
    }
    if (!data) return route.continue().catch(() => {});
    state.dataGets.push(path);
    const m = state.mode;
    if (m.fail) return route.fulfill({ status: 500, contentType: "application/json", body: '{"error":"probe"}' }).catch(() => {});
    if (m.delay) await sleep(m.delay);
    if (m.empty) {
      try {
        const resp = await route.fetch();
        const body = await resp.text();
        const j = JSON.parse(body);
        if (Array.isArray(j)) return route.fulfill({ response: resp, body: "[]" }).catch(() => {});
        return route.fulfill({ response: resp, body }).catch(() => {});
      } catch { return route.continue().catch(() => {}); }
    }
    return route.continue().catch(() => {});
  });
  await context.routeWebSocket(() => true, (ws) => { state.blocked.push(`WebSocket ${ws.url()}`); ws.close(); });
  context.on("page", (p) => { if (context.pages()[0] !== p) p.close().catch(() => {}); });
  return { context, state, storage };
}

// A fresh page on url, settled. Returns { page, ev, close }.
export async function load(ctx, url, { mode = {}, settle = true, waitUntil = "load" } = {}) {
  ctx.state.mode = mode;
  const page = await ctx.context.newPage();
  page.on("dialog", (d) => { (page._dialogs ||= []).push(d.type()); d.dismiss().catch(() => {}); });
  const network = watchNetwork(page);
  const { ev, close } = await evaluator(page);
  await page.goto(url, { waitUntil, timeout: 20000 });
  if (settle) await quiet(page, ev, { quietMs: 300, maxMs: 4000, network });
  // A form the page does not handle in script submits natively; with method GET that is a real request
  // carrying the probe's values. Window sees the event last, after the app's own handlers.
  await ev(`window.addEventListener("submit", (e) => { if (!e.defaultPrevented && (e.submitter?.getAttribute("formmethod") || HTMLFormElement.prototype.getAttribute.call(e.target, "method") || "get").toLowerCase() !== "post") e.preventDefault(); })`).catch(() => {});
  return { page, ev, network, close: async () => { await close(); await page.close().catch(() => {}); ctx.state.mode = {}; } };
}

// In-page helpers, passed as source so they run in the isolated world.
const VISIBLE = `const vis = (el) => { if (!el) return false; const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none"; };`;

async function click(page, sel) {
  const el = page.locator(sel).first();
  // Every name the control goes by, and where its form posts: a submit input is named by value, an icon by title or alt.
  const name = await el.evaluate((e) => [e.getAttribute("aria-label"), e.innerText, e.value, e.title, ...[...e.querySelectorAll("img[alt], svg title")].map((i) => i.alt || i.textContent),
    e.getAttribute("formaction"), (e.form || e.closest("form"))?.getAttribute("action"), e.closest("a[href]")?.getAttribute("href")].filter(Boolean).join(" "), null, { timeout: 2000 }).catch(() => null);
  if (name === null || NEVER.test(words(name))) return false;
  await el.click({ timeout: 2000, noWaitAfter: true }).catch(() => null);
  return true;
}

// Runs every probe that applies to the instances of one screen and writes facts onto them.
// Returns { added: instances made by probes (async, message.error), log }.
export async function probeScreen(ctx, url, inv) {
  const log = [], added = [];
  const of = (kind, q) => inv.instances.filter((i) => i.kind === kind && (!q || i.qualifiers.includes(q)));
  const step = async (name, fn) => { const t = Date.now(); try { await fn(); log.push(`${name}: ${Date.now() - t} ms`); } catch (e) { log.push(`${name}: failed (${String(e.message).split("\n")[0].slice(0, 120)})`); } };

  // load: what shows while data is slow, on a first visit: a fresh context, so storage the crawl
  // filled (a cached list shown on return) does not hide the first-visit loading state
  await step("load", async () => {
    const fx = await openContext(ctx.context.browser(), url, { storage: ctx.storage });
    try {
    const p = await load(fx, url, { mode: { delay: 1500 }, settle: false, waitUntil: "domcontentloaded" });
    await sleep(500);
    const during = await p.ev(`(() => { ${VISIBLE}
      const sk = [...document.querySelectorAll("[aria-busy=true], [class*=skeleton], [class*=shimmer], [class*=placeholder]")].filter((el) => vis(el) && !/INPUT|TEXTAREA|SELECT/.test(el.tagName));
      const spin = [...document.querySelectorAll("progress, [role=progressbar], [class*=spin], [class*=loader], [class*=loading]")].filter(vis);
      const sel = (el) => el.id ? "#" + el.id : null;
      return { sk: sk.map((el) => ({ sel: sel(el), h: el.getBoundingClientRect().height, kids: [...el.children].map((c) => c.getBoundingClientRect().height) })), spin: spin.length };
    })()`);
    await quiet(p.page, p.ev, { quietMs: 300, maxMs: 5000, network: p.network });
    const gets = [...fx.state.dataGets];
    if (gets.length) {
      let skeleton = during.spin ? "spinner" : "none";
      for (const s of during.sk) {
        skeleton = "skeleton";
        if (!s.sel) continue;
        const after = await p.ev(`(() => { const el = document.querySelector(${JSON.stringify(s.sel)}); return el && { h: el.getBoundingClientRect().height, kids: [...el.children].map((c) => c.getBoundingClientRect().height) }; })()`);
        const avg = (a) => a.reduce((x, y) => x + y, 0) / Math.max(1, a.length);
        if (after && after.kids.length && s.kids.length && Math.abs(avg(s.kids) - avg(after.kids)) <= 0.35 * avg(after.kids)) { skeleton = "skeleton-matched"; break; }
      }
      added.push({ kind: "async", qualifiers: ["load"], sel: during.sk[0]?.sel || "body", name: gets[0], facts: { skeleton, load_ms: 1500 }, probe: true });
    }
    await p.close();
    } finally { ctx.state.blocked.push(...fx.state.blocked); ctx.state.nonGet.push(...fx.state.nonGet); await fx.context.close(); }
  });

  // errors: what shows when data requests fail
  await step("error", async () => {
    const p = await load(ctx, url, { mode: { fail: true } });
    const err = await p.ev(`(() => { ${VISIBLE}
      const cand = [...document.querySelectorAll("[role=alert], [role=status], [aria-live], .error, [class*=error], [class*=alert]")].filter((el) => vis(el) && /error|couldn.t|could not|failed|wrong|unable|try again/i.test(el.innerText));
      const el = cand.sort((a, b) => a.innerText.length - b.innerText.length)[0];
      if (!el) return null;
      const scope = el.closest("[role=alert], [role=status], [aria-live]") || el.parentElement;
      const retry = [...scope.querySelectorAll("button, a")].some((b) => /retry|try again|reload|refresh/i.test(b.innerText));
      const fixed = /fixed/.test(getComputedStyle(scope).position) || /toast|snack/i.test(scope.className);
      return { sel: scope.id ? "#" + scope.id : null, text: el.innerText.slice(0, 160), retry, fixed };
    })()`);
    if (err) {
      added.push({ kind: "message", qualifiers: ["error", err.fixed ? "toast" : "inline"], sel: err.sel || "body", name: err.text,
        facts: { error_generic: /^(something went wrong|an error occurred|error|unknown error|oops)[.!]?$/i.test(err.text.trim()) || /something went wrong|an (unknown )?error (has )?occurred/i.test(err.text), error_retry: err.retry }, probe: true });
      inv.product.toast_errors = err.fixed ? 1 : 0;
    } else if (ctx.state.dataGets.length) {
      // Data requests failed and nothing said so: a silent failure counts as generic, with no retry.
      added.push({ kind: "message", qualifiers: ["error", "inline"], sel: "body", name: "(nothing shown when data requests fail)", facts: { error_generic: true, error_retry: false, error_silent: true }, probe: true });
    }
    await p.close();
  });

  // empty: what a data list shows with no rows
  const lists = of("list");
  // An empty state is what appears beside the list only when the data is empty: text or a call to
  // action in the list's parent that the full page does not show.
  if (lists.length) await step("empty", async () => {
    const read = (sel) => `(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (!el) return { gone: true };
      const rows = [...el.children].filter((c) => c.tagName === "LI" || c.getAttribute("role") === "listitem"), items = rows.length;
      const zone = el.parentElement || el;
      // A list already empty at load shows one placeholder row ("No data", "Nothing scheduled yet").
      const placeholder = items === 1 && /^(no|nothing|none|empty)\\b|\\b(yet|empty)\\b/i.test(rows[0].innerText.trim());
      return { items, placeholder, placeholderCta: placeholder && !!rows[0].querySelector("a[href], button"), lines: zone.innerText.split("\\n").map((x) => x.trim()).filter(Boolean), ctas: [...zone.querySelectorAll("button, a[href]")].map((b) => b.innerText.trim()) };
    })()`;
    const full = await load(ctx, url);
    const before = Object.fromEntries(await Promise.all(lists.map(async (l) => [l.sel, await full.ev(read(l.sel))])));
    await full.close();
    const p = await load(ctx, url, { mode: { empty: true } });
    for (const l of lists) {
      const r = await p.ev(read(l.sel)), b = before[l.sel] || { lines: [], ctas: [] };
      if (b.placeholder) {
        // Empty when the page loaded, so emptying the data changes nothing: what shows now is its empty state.
        l.qualifiers.push("emptyable");
        l.facts.empty_state = b.placeholderCta ? "teaching" : "text";
      } else if (r.gone || r.items < l.facts.count_in_container) {
        l.qualifiers.push("emptyable");
        const text = (r.lines || []).some((x) => !b.lines?.includes(x));
        const cta = (r.ctas || []).some((x) => !b.ctas?.includes(x));
        l.facts.empty_state = r.gone ? "none" : text && cta ? "teaching" : text ? "text" : "none";
      }
    }
    await p.close();
  });

  // header: does an edge appear once content scrolls under it
  for (const h of of("header", "sticky")) await step("scroll", async () => {
    const p = await load(ctx, url);
    const read = `(() => { const el = document.querySelector(${JSON.stringify(h.sel)}); const s = getComputedStyle(el); return [s.boxShadow, s.borderBottomWidth + s.borderBottomColor, s.backgroundColor, s.backdropFilter].join("|"); })()`;
    await p.ev(`(() => { const d = document.createElement("div"); d.style.height = "3000px"; d.dataset.burnishSpacer = ""; document.body.append(d); scrollTo(0, 0); })()`);
    await sleep(150);
    const top = await p.ev(read);
    await p.ev("scrollTo(0, 400)");
    await sleep(250);
    h.facts.edge_shade = (await p.ev(read)) !== top;
    await p.close();
  });

  // tabs: does the indicator glide, does the URL follow
  for (const t of of("tabs")) await step("tabs", async () => {
    const p = await load(ctx, url);
    const target = await p.ev(`(() => { const tabs = [...document.querySelector(${JSON.stringify(t.sel)}).querySelectorAll("[role=tab]")];
      const i = tabs.findIndex((x) => x.getAttribute("aria-selected") !== "true"); if (i < 0) return null; tabs[i].dataset.burnishTarget = "1"; return true; })()`);
    if (!target) { await p.close(); return; }
    const before = p.page.url();
    const boxes = `[...document.querySelector(${JSON.stringify(t.sel)}).querySelectorAll("*")].map((e) => { const r = e.getBoundingClientRect(); return [r.x, r.width].map(Math.round).join(","); }).join(";")`;
    const b0 = await p.ev(boxes);
    await click(p.page, "[data-burnish-target]");
    await sleep(40);
    const anim = await p.ev(`document.getAnimations().filter((a) => { const t = a.effect && a.effect.target; return t && document.querySelector(${JSON.stringify(t.sel)}).contains(t) && (a.transitionProperty ? /transform|left|width|translate|inset/.test(a.transitionProperty) : true); }).length`);
    await sleep(400);
    const b1 = await p.ev(boxes);
    t.facts.selection_indicator = anim ? "glide" : b0 !== b1 ? "jump" : "jump";
    t.facts.state_in_url = p.page.url() !== before;
    for (const l of of("list", "filtered")) l.facts.state_in_url ??= t.facts.state_in_url;
    await p.close();
  });
  // filters without tabs: change the first filter control and see whether the URL follows
  const unread = [...of("list", "filtered"), ...of("table", "filtered")].filter((l) => l.facts.state_in_url === undefined);
  if (unread.length) await step("filters", async () => {
    const p = await load(ctx, url);
    const before = p.page.url();
    const kind = await p.ev(`(() => { const box = "[id*=filter i], [class*=filter i], [aria-label*=filter i], [id*=facet i], [class*=facet i], [role=toolbar], [role=search]";
      const sel = [...document.querySelectorAll(box)].flatMap((b) => [...b.querySelectorAll("select")]).find((s) => s.options.length > 1) || document.querySelector("select[name*=filter i], select[id*=filter i], select[aria-controls]");
      if (sel) { sel.selectedIndex = (sel.selectedIndex + 1) % sel.options.length; sel.dispatchEvent(new Event("input", { bubbles: true })); sel.dispatchEvent(new Event("change", { bubbles: true })); return "select"; }
      const q = document.querySelector("input[type=search]") || [...document.querySelectorAll(box)].map((b) => b.querySelector("input[type=text], input:not([type])")).find(Boolean);
      if (q) { q.dataset.burnishTarget = "1"; return "search"; } return null; })()`);
    if (kind === "search") await p.page.fill("[data-burnish-target]", "a").catch(() => {});
    if (kind) { await sleep(800); for (const l of unread) l.facts.state_in_url = p.page.url() !== before; }
    await p.close();
  });

  // menus and popovers: where they grow from
  for (const m of [...of("menu"), ...of("popover")].filter((x) => x.facts.trigger)) await step("origin", async () => {
    const p = await load(ctx, url);
    await click(p.page, m.facts.trigger);
    await sleep(30);
    const r = await p.ev(`(() => { const el = document.querySelector(${JSON.stringify(m.sel)}); const s = getComputedStyle(el), b = el.getBoundingClientRect();
      const [x, y] = s.transformOrigin.split(" ").map(parseFloat); const moving = el.getAnimations().length > 0;
      return { moving, center: Math.abs(x - el.offsetWidth / 2) < 2 && Math.abs(y - el.offsetHeight / 2) < 2, shown: b.width > 0 }; })()`);
    m.facts.origin = !r.moving ? "none" : r.center ? "center" : "aware";
    await p.page.keyboard.press("Escape");
    await p.close();
  });

  // disclosures: does opening animate height
  for (const d of of("disclosure")) await step("disclosure", async () => {
    const p = await load(ctx, url);
    const trig = await p.ev(`(() => { const el = document.querySelector(${JSON.stringify(d.sel)}); const t = el.tagName === "DETAILS" ? el.querySelector("summary") : el; t.dataset.burnishTarget = "1"; return true; })()`);
    // Sampled, not read from getAnimations(): Chromium does not list ::details-content transitions there.
    const h = `(() => { const el = document.querySelector(${JSON.stringify(d.sel)}); const c = el.tagName === "DETAILS" ? el : document.getElementById(el.getAttribute("aria-controls")) || el; return c.getBoundingClientRect().height; })()`;
    const h0 = await p.ev(h);
    if (trig) await click(p.page, "[data-burnish-target]");
    await sleep(30);
    const h1 = await p.ev(h);
    await sleep(700);
    const h2 = await p.ev(h);
    d.facts.height_animated = h2 - h0 > 4 && h1 < h2 - 2;
    delete d.facts.height_animated_css;
    await p.close();
  });

  // copy buttons: does the control say it worked
  for (const b of of("button", "copy")) await step("copy", async () => {
    await ctx.context.grantPermissions(["clipboard-read", "clipboard-write"], { origin: new URL(url).origin }).catch(() => {});
    const p = await load(ctx, url);
    const read = `(() => { const el = document.querySelector(${JSON.stringify(b.sel)}); return [el && el.innerText, [...document.querySelectorAll("[role=status], [aria-live]")].map((x) => x.innerText).join("|")].join("#"); })()`;
    const r0 = await p.ev(read);
    await click(p.page, b.sel);
    await sleep(250);
    b.facts.copied_feedback = (await p.ev(read)) !== r0;
    await p.close();
  });

  // destructive controls: confirm, undo, how the row leaves (every request held)
  for (const b of of("button", "destructive")) await step("destructive", async () => {
    const p = await load(ctx, url);
    const row = `document.querySelector(${JSON.stringify(b.sel)})?.closest("li, tr, [role=row], [role=listitem], article")`;
    await p.ev(`(() => { const r = ${row}; if (r) r.dataset.burnishRow = "1"; })()`);
    // Only what appears after the click counts: a "Restore defaults" button or a cookie dialog was there already.
    await p.ev(`(() => { ${VISIBLE} for (const x of document.querySelectorAll("button, a, [role=button], dialog[open], [role=dialog], [role=alertdialog]")) if (vis(x)) x.dataset.burnishBefore = "1"; })()`);
    if (!(await click(p.page, b.sel))) { await p.close(); return; }
    await sleep(80);
    const mid = await p.ev(`(() => { ${VISIBLE}
      const r = document.querySelector("[data-burnish-row]");
      const anim = r ? r.getAnimations({ subtree: false }).length + document.getAnimations().filter((a) => a.effect && a.effect.target === r).length : 0;
      const dlg = [...document.querySelectorAll("dialog[open], [role=dialog], [role=alertdialog]")].some((d) => vis(d) && !d.dataset.burnishBefore);
      return { anim, dlg, rowGone: !r || !vis(r) };
    })()`);
    await sleep(370);
    const late = await p.ev(`(() => { ${VISIBLE} return [...document.querySelectorAll("button, a, [role=button]")].some((x) => vis(x) && !x.dataset.burnishBefore && /\\b(undo|restore)\\b/i.test(x.innerText)); })()`);
    const dialogs = p.page._dialogs || [];
    b.facts.confirm = dialogs.includes("confirm") ? "window.confirm" : mid.dlg ? "dialog" : "none";
    b.facts.restore_path = late || b.facts.restore_path === true;
    const list = inv.instances.find((i) => i.kind === "list" && i.qualifiers.includes("removable") && b.sel.startsWith(i.sel.split(" > ")[0]));
    const target = list || inv.instances.find((i) => i.kind === "list" && i.qualifiers.includes("removable"));
    if (target && b.facts.confirm === "none") target.facts.row_removal = mid.anim ? "animated" : "instant";
    await sleep(HOLD_MS);
    await p.close();
  });

  // mutations: what changes while the request is held
  const cands = [];
  for (const i of of("input", "checkbox")) cands.push({ sel: i.sel, how: "check", kind: i });
  for (const f of of("form", "submit")) cands.push({ sel: f.sel, how: "submit", kind: f });
  for (const b of of("button").filter((b) => !b.qualifiers.some((q) => ["destructive", "copy", "submit"].includes(q)))) cands.push({ sel: b.sel, how: "click", kind: b });
  const numbers = of("number");
  for (const c of cands.slice(0, 8)) await step("mutation", async () => {
    const p = await load(ctx, url);
    ctx.state.nonGet = [];
    const snap = `(() => { const ctl = document.querySelector(${JSON.stringify(c.sel)}); const main = document.querySelector("main") || document.body;
      const btn = ctl && (ctl.tagName === "FORM" ? ctl.querySelector("[type=submit], button:not([type])") : ctl);
      const ctlText = btn ? [btn.innerText, btn.value, btn.disabled, btn.getAttribute("aria-busy"), btn.querySelector("[role=progressbar], progress, [class*=spin]") ? 1 : 0].join("|") : "";
      const rows = [...main.querySelectorAll("li, tr, [role=row], [role=listitem]")];
      const outside = main.cloneNode(true); outside.querySelectorAll("li, tr, [role=row], [role=listitem], button, input, select, textarea").forEach((x) => x.remove());
      const rest = [outside.textContent.replace(/\\s+/g, " "), ...rows.map((x) => x.innerText), ...rows.map((x) => [x.className, x.getAttribute("style"), x.getAttribute("aria-checked"), x.getAttribute("aria-selected")].join("~"))];
      return { ctlText, rest, nums: ${JSON.stringify(numbers.map((n) => n.sel))}.map((s) => document.querySelector(s)?.textContent) }; })()`;
    if (c.how === "submit") {
      await p.ev(`(() => { const f = document.querySelector(${JSON.stringify(c.sel)}); for (const el of f.elements) { if (!/INPUT|TEXTAREA/.test(el.tagName) || ["hidden","submit","button","checkbox","radio"].includes(el.type) || el.value) continue;
        el.value = el.type === "email" ? ${JSON.stringify(FILL.email)} : el.type === "tel" ? ${JSON.stringify(FILL.tel)} : el.inputMode === "numeric" ? ${JSON.stringify(FILL.numeric)} : ${JSON.stringify(FILL.text)}; el.dispatchEvent(new Event("input", { bubbles: true })); } })()`);
    }
    // Two snapshots before the click find what changes on its own (a ticker, a clock); those parts
    // cannot show an optimistic update. A page whose row count changes on its own leaves it unknown.
    const sb = await p.ev(snap);
    await sleep(250);
    const s0 = await p.ev(snap);
    const live = sb.rest.length !== s0.rest.length;
    const volatile = new Set(s0.rest.map((x, k) => (x !== sb.rest[k] ? k : -1)).filter((k) => k >= 0));
    if (!(await click(p.page, c.how === "submit" ? `${c.sel} [type=submit], ${c.sel} button:not([type])` : c.sel))) { await p.close(); return; }
    const t0 = Date.now();
    while (!ctx.state.nonGet.length && Date.now() - t0 < 400) await sleep(25);
    if (!ctx.state.nonGet.length) { await p.close(); return; }
    await sleep(Math.max(0, 200 - (Date.now() - ctx.state.nonGet[0].at)));
    const s1 = await p.ev(snap);
    await sleep(HOLD_MS + 250);
    const s2 = await p.ev(snap);
    // A full-page form post unloads the document: the page itself shows nothing while it waits.
    const nav = ctx.state.nonGet[0].nav;
    const pending = nav ? "none" : s1.ctlText !== s0.ctlText ? "on-click" : s2.ctlText !== s0.ctlText ? "on-response" : "none";
    added.push({ kind: "async", qualifiers: ["mutation", ...(nav ? ["navigation"] : [])], sel: c.sel, name: `${ctx.state.nonGet[0].method} ${ctx.state.nonGet[0].path}`, facts: { pending_state: pending, ...(live && !nav ? {} : { optimistic: !nav && (s1.rest.length !== s0.rest.length || s1.rest.some((x, k) => !volatile.has(k) && x !== s0.rest[k])) }) }, probe: true });
    numbers.forEach((n, k) => { if (s1.nums[k] != null && s1.nums[k] !== s0.nums[k]) { n.facts.live = true; if (!n.qualifiers.includes("live")) n.qualifiers.push("live"); } });
    await p.close();
  });

  // forms: when the first error appears
  for (const f of of("form").filter((f) => f.facts.required)) await step("validation", async () => {
    const p = await load(ctx, url);
    const errShown = `(() => { ${VISIBLE} const f = document.querySelector(${JSON.stringify(f.sel)});
      return [...f.querySelectorAll("[aria-invalid=true]")].length > 0 || [...f.querySelectorAll("[class*=err], [role=alert], .invalid-feedback")].some((e) => vis(e) && e.innerText.trim()); })()`;
    // Only a field whose value can be wrong in a checkable way (form.validation-timing's Fit): a
    // format type, a pattern or a length rule. A bare required text field has no timing to test.
    const first = await p.ev(`(() => { const f = document.querySelector(${JSON.stringify(f.sel)});
      const el = [...f.elements].find((x) => x.tagName === "INPUT" && (["email", "tel", "url", "number"].includes(x.type) || x.pattern || x.minLength > 0 || x.inputMode === "numeric"));
      if (!el) return false; el.dataset.burnishTarget = "1"; return true; })()`);
    if (!first) { await p.close(); return; }
    let when = "none";
    const target = p.page.locator("[data-burnish-target]");
    await target.focus();
    await target.pressSequentially((await target.getAttribute("type")) === "number" ? "-" : "@", { delay: 10 });
    await sleep(150);
    if (await p.ev(errShown)) when = "input";
    else {
      await p.page.keyboard.press("Tab");
      await sleep(150);
      if (await p.ev(errShown)) when = "blur";
      else {
        await click(p.page, `${f.sel} [type=submit], ${f.sel} button:not([type])`);
        await sleep(200);
        if (await p.ev(errShown)) when = "submit";
      }
    }
    f.facts.validates_on = when;
    await p.close();
  });

  // shortcut help: does ? open a list
  if (inv.product.shortcuts > 0 && !inv.product.shortcut_help) await step("shortcut-help", async () => {
    const p = await load(ctx, url);
    await p.page.locator("body").click({ position: { x: 2, y: 2 }, timeout: 1000 }).catch(() => {});
    await p.page.keyboard.press("Shift+Slash");
    await sleep(200);
    inv.product.shortcut_help = await p.ev(`(() => { ${VISIBLE} return [...document.querySelectorAll("dialog[open], [role=dialog], [popover]")].some((d) => vis(d) && /shortcut|keyboard|keys/i.test(d.innerText)); })()`);
    await p.close();
  });

  // assistant output: is there a stop control while it streams
  for (const a of of("ai")) await step("ai", async () => {
    const p = await load(ctx, url);
    ctx.state.streams = [];
    const form = await p.ev(`(() => { const el = document.querySelector(${JSON.stringify(a.sel)}); const f = el.closest("form") || el.querySelector("form") || el; const i = f.querySelector("input, textarea"); if (i && !i.value) i.value = ${JSON.stringify(FILL.ask)}; const b = f.querySelector("[type=submit], button:not([type])"); if (b) b.dataset.burnishTarget = "1"; return !!b; })()`);
    if (form) await click(p.page, "[data-burnish-target]");
    await sleep(500);
    const stop = await p.ev(`(() => { ${VISIBLE} return [...document.querySelectorAll("button, [role=button]")].some((b) => vis(b) && /\\b(stop|cancel)\\b/i.test(b.innerText + (b.getAttribute("aria-label") || ""))); })()`);
    if (ctx.state.streams.length || stop) { a.qualifiers.push("stream"); a.facts.stream_stop = stop; }
    await p.close();
  });

  return { added, log };
}
