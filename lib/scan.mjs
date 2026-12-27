// burnish scan: stack, census, inventory, probes and P1 presence, from code, from served pages, or both.
// No model. review start writes this as evidence.json; mutation evals call it directly.
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { source as script } from "./runner.mjs";
import { openContext, load, probeScreen, isLoopback, UNSAFE, words } from "./states.mjs";
import { sourceFiles, stackOf, codeFacts, codeInventory, locate } from "./census.mjs";
import { loadCatalogue, matches, evalExpr, parseExpr } from "./patterns.mjs";

// A crawl is a GET to whatever the link names: never one that signs out, pays or removes.
const safeToCrawl = (u, text = "") => !UNSAFE.test(`${text} ${words(u.pathname + u.search)}`);
const clip = (s, n = 120) => String(s ?? "").replace(/[\u0000-\u001f]/g, " ").slice(0, n);

export async function scan({ urls = [], source, crawl = 0, states = true, out, shots = Boolean(out), catalogue, storage } = {}) {
  const files = source ? sourceFiles(source) : [];
  const stack = source ? stackOf(source, files) : null;
  const code = source ? codeFacts(files) : null;
  urls = urls.map((u) => new URL(u).href);
  const screens = [], instances = [], tells = [], log = [], blocked = [], failed = [], lights = new Set();
  let product = {}, productQ = new Set(["product"]);
  if (urls.length) {
    const { chromium } = await import("playwright");
    const browser = await chromium.launch();
    try {
      const queue = [...urls], seen = new Set(), cap = Math.max(urls.length, crawl || 0);
      // Pages the source names but no link reaches (built in script: location.href = `/booking.html?id=…`)
      // are crawled after the linked ones, without the query the script would have filled in.
      const named = crawl ? [...new Set(files.flatMap((f) => [...f.text.matchAll(/["'`](\/?[\w-][\w./-]*\.html)\b/g)].map((m) => m[1])))].map((pth) => new URL(pth, urls[0])).filter((u) => safeToCrawl(u)).map((u) => u.href) : [];
      while ((queue.length || named.length) && screens.length < cap) {
        const url = queue.length ? queue.shift() : named.shift();
        if (new URL(url).origin !== new URL(urls[0]).origin) continue;
        const key = url.split("#")[0];
        if (seen.has(key)) continue;
        seen.add(key);
        const id = `u${screens.length + 1}`;
        const ctx = await openContext(browser, url, { storage });
        try {
          const p = await load(ctx, url);
          // a page that sends the browser elsewhere (a setup or sign-in gate) is recorded with where it landed
          const landed = p.page.url().split("#")[0];
          const inv = await p.ev(`(${script("inventory.js")})()`);
          if (crawl && screens.length + queue.length < cap) {
            const links = await p.ev(`[...document.querySelectorAll("a[href]")].map((a) => [a.href, [a.innerText, a.getAttribute("aria-label"), a.title].join(" ")]).slice(0, 200)`);
            const origin = new URL(url).origin;
            for (const [href, text] of links) {
              try { const u = new URL(href); if (u.origin === origin && safeToCrawl(u, text) && !/\.(pdf|zip|png|jpe?g|svg|mp4)$/i.test(u.pathname) && !seen.has(u.href.split("#")[0])) queue.push(u.href.split("#")[0]); } catch { /* bad href */ }
            }
          }
          const shot = {};
          if (shots && out) {
            mkdirSync(out, { recursive: true });
            shot.desktop = join(out, `${id}-desktop.png`);
            await p.page.screenshot({ path: shot.desktop, fullPage: true }).catch(() => delete shot.desktop);
            await p.page.setViewportSize({ width: 390, height: 844 });
            await new Promise((d) => setTimeout(d, 200));
            shot.mobile = join(out, `${id}-mobile.png`);
            await p.page.screenshot({ path: shot.mobile, fullPage: true }).catch(() => delete shot.mobile);
          }
          await p.close();
          const drive = states && isLoopback(url);
          let probed = { added: [], log: ["not driven: " + (states ? "not a loopback host" : "--no-states")] };
          if (drive) probed = await probeScreen(ctx, url, inv);
          log.push(...probed.log.map((l) => `${id} ${l}`));
          screens.push({ id, url, ...(landed !== key ? { landed } : {}), title: clip(inv.title), shots: shot, driven: drive, census: inv.census });
          // A probe that finds a surface the inventory already holds (the same error region) adds to it.
          for (const a of probed.added) {
            const same = inv.instances.find((i) => i.kind === a.kind && i.sel === a.sel);
            if (same) { same.qualifiers = [...new Set([...same.qualifiers, ...a.qualifiers])].filter((q) => !(q === "banner" && a.qualifiers.includes("inline"))); Object.assign(same.facts, a.facts); }
            else inv.instances.push(a);
          }
          for (const i of inv.instances) instances.push({ ...i, name: clip(i.name, 80), screen: id, path: new URL(url).pathname });
          for (const t of inv.tells || []) tells.push({ ...t, sel: clip(t.sel, 160), note: clip(t.note, 80), screen: id, path: new URL(url).pathname });
          mergeProduct(product, inv.product);
          for (const d of inv.census.shadow_dirs || []) lights.add(d);
          for (const q of inv.productQualifiers) productQ.add(`product.${q}`);
        } catch (e) {
          log.push(`${id} ${url}: failed (${clip(e.message)})`);
          failed.push(`${url}: ${clip(e.message)}`);
        } finally { blocked.push(...ctx.state.blocked.map((b) => `${id} ${b}`)); await ctx.context.close().catch(() => {}); }
      }
    } finally { await browser.close(); }
    // No page answered: a review of nothing would read as a product with no surfaces.
    if (!screens.length) throw new Error(`no page loaded. ${failed.join("; ") || "every URL was skipped"}. Is the app running?`);
    // Each page consistent, pages disagreeing: still two lights.
    if (lights.size > 1) product.shadow_light = "mixed";
  }
  if (code && !urls.length) {
    instances.push(...codeInventory(files));
    const c = code.code_census;
    Object.assign(product, { reduced_motion: c.reduced_motion, color_scheme: c.color_scheme, dark_theme: c.dark_theme, theme_color: c.theme_color, hover_rules: c.hover_rules, hover_gated: c.hover_gated, motion_tokens: c.motion_tokens, anchor_offset: c.anchor_offset, vh_units: c.vh_units, font_fallback: c.font_fallback, motion_count: c.durations.length, toast_count: code.facts.toast_count, shortcuts: code.facts.shortcut_keys });
    if (c.hover_rules) productQ.add("product.hover-style");
    if (c.dark_theme || c.color_scheme) productQ.add("product.theme");
    productQ.add("product.meta");
    if (c.durations.length) productQ.add("product.motion-census").add("product.motion-any");
    if (code.facts.shortcut_keys) productQ.add("product.shortcut");
    if (c.vh_units !== "none") productQ.add("product.full-height");
    if (c.font_fallback !== "none") productQ.add("product.webfont");
    for (const i of instances) if (i.kind === "button" && i.qualifiers.includes("destructive")) { i.facts.restore_path = Boolean(code.facts.restore_code); if (code.facts.confirm_calls === 0) i.facts.confirm = "none"; }
  }
  if (stack?.native) productQ.add("product.native");
  if (code) {
    product.toast_count = Math.max(product.toast_count || 0, code.facts.toast_count);
    if (code.facts.toast_errors_code) product.toast_errors = Math.max(product.toast_errors || 0, code.facts.toast_errors_code);
    if (!urls.length) product.shortcuts = Math.max(product.shortcuts || 0, code.facts.shortcut_keys);
  }
  // ids, where, frequency and trigger (RESEARCH.md §4.4)
  instances.forEach((i, n) => {
    i.id = `s${n + 1}`;
    const at = i.where || (files.length && i.sel ? locate(files, i) : null);
    i.where = [i.screen && i.sel ? `${i.screen} ${i.sel}` : null, at].filter(Boolean).join(" · ") || i.where;
    i.file = at || null;
    i.asserted = false;
    const shortcut = i.facts.shortcut === true;
    i.trigger = shortcut ? "keyboard" : "pointer";
    i.frequency = (i.facts.count_in_container || 0) >= 10 ? "constant" : i.qualifiers.includes("destructive") && /account|workspace/i.test(i.name) ? "rare" : "occasional";
  });
  // dark: a floating pane in a product with a dark theme. The scan reads the light scheme, so the pane's
  // dark look is not measured; the product having one is what makes dark-pane patterns apply.
  if (product.dark_theme) for (const i of instances) if (["popover", "dialog", "menu", "sheet"].includes(i.kind) || (i.kind === "surface" && i.qualifiers.includes("elevated"))) i.qualifiers.push("dark");
  const s0 = { id: "s0", kind: "product", qualifiers: [...productQ].map((q) => q.split(".")[1]).filter(Boolean), facts: product, where: "product", frequency: "constant", trigger: "pointer" };
  const ev = { version: 1, at: new Date().toISOString(), urls, source: source || null, codeOnly: !urls.length, stack, traits: code?.traits || {}, code: code ? { ...code.facts, census: code.code_census } : null, screens, s0, instances, tells, log, blocked, failed };
  ev.presence = presence(ev, catalogue || loadCatalogue({ repo: source }).byId);
  return ev;
}

// Enum product facts across screens: the worst reading wins, so one page off the rule shows.
const WORST = { shadow_light: ["none", "one", "mixed"], spacing_scale: ["none", "on", "mixed", "off"], vh_units: ["none", "dynamic", "static"], font_fallback: ["none", "matched", "unmatched"] };
function mergeProduct(p, x) {
  for (const [k, v] of Object.entries(x)) {
    if (WORST[k]) p[k] = WORST[k][Math.max(WORST[k].indexOf(p[k] ?? "none"), WORST[k].indexOf(v))];
    else if (typeof v === "number") p[k] = Math.max(p[k] ?? 0, v);
    else if (k === "hover_gated") { if (x.hover_rules) p[k] = p[k] === undefined ? v : p[k] && v; else p[k] ??= false; }
    else if (k === "theme_color") p[k] = p[k] === undefined ? v : p[k] && v;
    else p[k] = Boolean(p[k]) || v;
  }
}

// For each P1 block and each instance it matches: present, absent or unknown, with the facts read.
export function presence(ev, byId) {
  const out = [];
  const all = [ev.s0, ...ev.instances];
  for (const b of byId.values()) {
    if (!b.p1) continue;
    const pw = b.fields["Present-when"], aw = b.fields["Absent-when"];
    const keys = [...new Set([...(parseExpr(pw) || []).flat(), ...(parseExpr(aw) || []).flat()].map((t) => t.key))];
    for (const inst of all) {
      if (!b.surfaces.some((s) => matches(s, inst))) continue;
      const facts = { ...ev.s0.facts, ...inst.facts };
      const state = evalExpr(pw, facts) ? "present" : evalExpr(aw, facts) ? "absent" : "unknown";
      out.push({ pattern: b.id, instance: inst.id, state, facts: Object.fromEntries(keys.map((k) => [k, facts[k] ?? "unknown"])) });
    }
  }
  return out;
}
