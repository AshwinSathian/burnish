// Runs in the page (an isolated world in Chromium). Returns { product, instances, census }: the
// surface instances of rules/facts.json's base kinds with the facts that can be read without
// driving anything, and the CSS census of RESEARCH.md §5.1. lib/states.mjs adds the facts that need
// a probe. Page strings come back raw; lib/scan.mjs clips them.
() => {
  const MAX_EL = 4000;
  const flat = (s, n = 80) => String(s || "").replace(/\s+/g, " ").trim().slice(0, n);
  const nameOf = (el) => flat(el.getAttribute("aria-label") || el.innerText || el.textContent || el.getAttribute("title") || el.value || el.getAttribute("alt") || "");
  const selOf = (el) => {
    const parts = [];
    for (let n = el; n && n.nodeType === 1 && parts.length < 12; n = n.parentElement) {
      if (n.id && document.querySelectorAll(`#${CSS.escape(n.id)}`).length === 1) { parts.unshift(`#${CSS.escape(n.id)}`); break; }
      const tag = n.tagName.toLowerCase(), same = n.parentElement ? [...n.parentElement.children].filter((c) => c.tagName === n.tagName) : [n];
      parts.unshift(same.length > 1 ? `${tag}:nth-of-type(${same.indexOf(n) + 1})` : tag);
      try { if (document.querySelectorAll(parts.join(" > ")).length === 1) break; } catch { break; }
    }
    return parts.join(" > ");
  };
  const cs = (el) => getComputedStyle(el);
  const shown = (el) => { const r = el.getBoundingClientRect(), s = cs(el); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none"; };
  const ms = (v) => Math.max(0, ...String(v).split(",").map((x) => (/ms$/.test(x.trim()) ? parseFloat(x) : parseFloat(x) * 1000) || 0));
  const out = [];
  const add = (kind, el, qualifiers = [], facts = {}) => {
    const r = el.getBoundingClientRect();
    out.push({ kind, qualifiers, sel: selOf(el), name: nameOf(el), box: [r.x, r.y + scrollY, r.width, r.height].map(Math.round), facts });
  };

  // ---- CSS census, from the CSSOM (same-origin sheets) ----
  const rules = [];
  const walk = (list, media) => { for (const r of list) {
    if (r.media && r.cssRules) walk(r.cssRules, [...media, r.conditionText || r.media.mediaText]);
    else if (r.cssRules && !r.selectorText && r.type !== 7) walk(r.cssRules, [...media, r.conditionText || ""]);
    if (r.selectorText) { rules.push({ sel: r.selectorText, style: r.style, text: r.cssText, media }); if (r.cssRules?.length) walk(r.cssRules, media); }
    if (r.type === 7) rules.push({ keyframes: r.name, media });
  } };
  let crossOrigin = 0;
  for (const s of document.styleSheets) { try { walk(s.cssRules, s.media?.mediaText ? [s.media.mediaText] : []); } catch { crossOrigin++; } }
  const allText = rules.map((r) => `${r.media.join(" ")} ${r.text || ""}`).join("\n");
  const hover = rules.filter((r) => r.sel && /:hover/.test(r.sel));
  const gated = hover.filter((r) => r.media.some((m) => /\((any-)?hover:\s*hover\)|\(pointer:\s*fine\)/.test(m)));
  const tokens = {};
  for (const r of rules) if (r.sel && /^(:root|html)\b/.test(r.sel.trim())) for (let i = 0; i < r.style.length; i++) { const p = r.style[i]; if (p.startsWith("--")) tokens[p] = r.style.getPropertyValue(p).trim(); }
  const motionTokens = Object.entries(tokens).filter(([, v]) => /^\d*\.?\d+m?s$|cubic-bezier|linear\(|^ease/.test(v)).map(([k, v]) => ({ name: k, value: v }));
  const durations = new Map(), easings = new Map(), radii = new Map(), shadows = new Map(), sizes = new Map();
  const bump = (m, k) => k && m.set(k, (m.get(k) || 0) + 1);
  const els = [...document.querySelectorAll("body *")].slice(0, MAX_EL);
  for (const el of els) {
    const s = cs(el);
    for (const d of s.transitionDuration.split(",").concat(s.animationName !== "none" ? s.animationDuration.split(",") : [])) { const v = ms(d); if (v > 0) bump(durations, `${Math.round(v)}ms`); }
    if (ms(s.transitionDuration) > 0) for (const e of s.transitionTimingFunction.split(/,(?![^(]*\))/)) bump(easings, e.trim());
    if (s.borderTopLeftRadius !== "0px") bump(radii, s.borderTopLeftRadius);
    if (s.boxShadow !== "none") bump(shadows, s.boxShadow.slice(0, 60));
    if (el.childNodes[0]?.nodeType === 3 && el.textContent.trim()) bump(sizes, s.fontSize);
  }
  // durations written in rules that no element currently shows (:active, :hover, pseudo-elements)
  for (const r of rules) if (r.style) for (const p of ["transition-duration", "animation-duration"]) { const v = r.style.getPropertyValue(p); if (v && !/var\(/.test(v)) for (const d of v.split(",")) { const x = ms(d); if (x > 0) bump(durations, `${Math.round(x)}ms`); } }
  const usesVar = rules.some((r) => r.style && /var\(--/.test(`${r.style.getPropertyValue("transition")}${r.style.getPropertyValue("transition-duration")}${r.style.getPropertyValue("animation")}${r.style.getPropertyValue("animation-duration")}`));
  const root = document.documentElement, rs = cs(root);
  const sticky = [...document.querySelectorAll("body *")].slice(0, MAX_EL).filter((el) => /sticky|fixed/.test(cs(el).position) && el.getBoundingClientRect().top <= 4 && el.getBoundingClientRect().width >= innerWidth * 0.6);
  const anchors = [...document.querySelectorAll('a[href^="#"]')].filter((a) => a.getAttribute("href").length > 1 && document.getElementById(decodeURIComponent(a.getAttribute("href").slice(1))));
  const keyshortcuts = document.querySelectorAll("[aria-keyshortcuts], [accesskey]").length;
  const kbdShown = [...document.querySelectorAll("kbd")].some(shown);
  const scrollPad = (v) => v && v !== "auto" && v !== "0px";
  const product = {
    hover_rules: hover.length,
    hover_gated: hover.length > 0 && gated.length === hover.length,
    reduced_motion: /prefers-reduced-motion/.test(allText),
    motion_count: durations.size,
    motion_tokens: motionTokens.length > 0 && usesVar,
    color_scheme: (rs.colorScheme && rs.colorScheme !== "normal") || !!document.querySelector('meta[name="color-scheme"]'),
    dark_theme: /prefers-color-scheme:\s*dark/.test(allText) || /\.dark\b|\[data-theme=["']?dark/.test(allText),
    theme_color: !!document.querySelector('meta[name="theme-color"]'),
    anchor_offset: scrollPad(rs.scrollPaddingTop) || rules.some((r) => r.style && (scrollPad(r.style.getPropertyValue("scroll-margin-top")) || scrollPad(r.style.getPropertyValue("scroll-padding-top")))),
    shortcuts: keyshortcuts,
    shortcut_help: kbdShown,
    toast_count: 0,
  };
  const productQ = [];
  if (hover.length) productQ.push("hover-style");
  if (product.dark_theme || product.color_scheme) productQ.push("theme");
  productQ.push("meta");
  if (durations.size) productQ.push("motion-census", "motion-any");
  if (sticky.length && anchors.length) productQ.push("anchor");
  if (keyshortcuts) productQ.push("shortcut");
  // A page that marks a finished goal (a booking confirmed, an order placed) is a milestone.
  if ([...document.querySelectorAll("h1, [role=status]")].some((h) => shown(h) && /\b(confirmed|you('|\u2019)re (all )?set|booked|order placed|all done|thank you)\b/i.test(h.innerText))) productQ.push("milestone");
  const census = {
    durations: Object.fromEntries([...durations].sort((a, b) => b[1] - a[1]).slice(0, 12)),
    easings: Object.fromEntries([...easings].sort((a, b) => b[1] - a[1]).slice(0, 8)),
    radii: Object.fromEntries([...radii].sort((a, b) => b[1] - a[1]).slice(0, 8)),
    shadows: shadows.size, font_sizes: Object.fromEntries([...sizes].sort((a, b) => b[1] - a[1]).slice(0, 10)),
    tokens: Object.keys(tokens).slice(0, 60), motion_tokens: motionTokens,
    rules: { reduced_motion: product.reduced_motion, color_scheme: product.color_scheme, view_transition: /@view-transition|view-transition-name/.test(allText), scroll_timeline: /animation-timeline|scroll-timeline|view-timeline/.test(allText), overscroll_behavior: /overscroll-behavior/.test(allText), starting_style: /@starting-style/.test(allText), keyframes: rules.filter((r) => r.keyframes).length },
    cross_origin_sheets: crossOrigin,
  };

  // ---- surface instances ----
  // "Cancel" alone dismisses; "Cancel order" undoes something that happened.
  const DESTRUCTIVE = /\b(delete|remove|trash|discard|archive|clear)\b|\bcancel\s+\w/i;
  // A bare "Cancel" inside a list or table row cancels that row's thing (a hold, a booking); in a
  // dialog or form footer it only dismisses.
  // A list is filtered when its region holds tabs, a search, or filter controls: selects, checkboxes or
  // radios in a container named for filtering. A bare select is not enough (it may be a form field).
  const FILTER_BOX = "[id*=filter i], [class*=filter i], [aria-label*=filter i], [id*=facet i], [class*=facet i], [role=toolbar]";
  const filtered = (scope) => !!scope.querySelector("[role=tablist], input[type=search], [role=search], select[aria-controls], select[name*=filter i], select[name*=sort i], select[id*=filter i], select[id*=sort i]")
    || [...scope.querySelectorAll(FILTER_BOX)].some((f) => f.querySelector("select, input[type=checkbox], input[type=radio], input[type=search], input[type=text]"));
  const destructive = (el) => DESTRUCTIVE.test(nameOf(el)) || (/^cancel$/i.test(nameOf(el).trim()) && !!el.closest("li, tr, [role=row], [role=listitem]") && !el.closest("dialog, [role=dialog], form"));
  const activeRules = rules.filter((r) => r.sel && /:active/.test(r.sel) && /transform|scale/.test(r.text || ""));
  const pressFeedback = (el) => activeRules.some((r) => r.sel.split(",").some((s) => { try { return el.matches(s.replace(/:active/g, "").trim() || "*"); } catch { return false; } }));
  const container = (el) => el.closest("li, tr, [role=row], [role=listitem], article");
  const listOf = (el) => el.closest("ul, ol, tbody, table, [role=list], [role=grid]");
  const transition = (el) => { const s = cs(el), v = ms(s.transitionDuration); return v > 0 ? `${Math.round(v)}ms` : "none"; };

  // buttons: one instance per distinct control; repeated row controls collapse to one with a count
  const seenRow = new Map();
  for (const el of document.querySelectorAll("button, [role=button], input[type=button], input[type=submit]")) {
    if (!shown(el) || el.closest("[role=tablist], [role=menu], nav")) continue;
    const name = nameOf(el), first = name.split(" ")[0].toLowerCase(), list = container(el) && listOf(el);
    if (list) { const k = `${selOf(list)}|${first}`; if (seenRow.has(k)) { seenRow.get(k).facts.count_in_container++; continue; } }
    const q = [];
    if (destructive(el)) q.push("destructive");
    if (/\bcopy\b/i.test(name) || el.hasAttribute("data-copy")) q.push("copy");
    if (el.form && (el.type === "submit" || el.getAttribute("type") === null && el.tagName === "BUTTON")) q.push("submit");
    if (/\b(primary|cta)\b/i.test(el.className) || /^(book|reserve|get started|sign up|start|subscribe|join|try)\b/i.test(name)) q.push("cta");
    if ((el.hasAttribute("aria-pressed") || /heart|like|fav/i.test(el.className)) && /\b(like|favou?rite|heart|save|star)\b/i.test(name + " " + el.className)) q.push("like");
    add("button", el, q, { press_feedback: pressFeedback(el), transition: transition(el), shortcut: el.hasAttribute("aria-keyshortcuts") || el.hasAttribute("accesskey"), count_in_container: 1 });
    if (list) seenRow.set(`${selOf(list)}|${first}`, out[out.length - 1]);
  }
  let links = 0;
  for (const el of document.querySelectorAll("a[href]")) if (!el.closest("nav, [role=navigation], [role=tablist]") && shown(el) && links++ < 12) add("link", el, [], { transition: transition(el) });

  const PURPOSE = [[/e-?mail/i, "email"], [/(full|first|last|given|family)?\s*name\b/i, "name"], [/phone|tel\b|mobile/i, "tel"], [/password/i, "current-password"], [/address|street/i, "street-address"], [/postal|zip/i, "postal-code"], [/\b(one.?time|otp|verification|2fa|auth).*code|\bcode\b/i, "one-time-code"], [/card number|cc-?num/i, "cc-number"]];
  const labelOf = (el) => flat([el.labels?.[0]?.innerText, el.getAttribute("aria-label"), el.name, el.id, el.placeholder, el.type].filter(Boolean).join(" "), 120);
  for (const el of document.querySelectorAll("input, select, textarea")) {
    if (["hidden", "button", "submit", "reset", "image"].includes(el.type) || !shown(el)) continue;
    if (el.type === "search" || el.closest("[role=search]")) { add("search", el, [], {}); continue; }
    const label = labelOf(el), purpose = PURPOSE.find(([re]) => re.test(label));
    const q = [];
    if (["checkbox", "radio"].includes(el.type)) { if (el.getAttribute("role") === "switch" || el.hasAttribute("switch")) q.push("switch"); else q.push(el.type); if (container(el) && listOf(el) && [...document.querySelectorAll(`input[type=${el.type}]`)].filter((x) => listOf(x) === listOf(el)).indexOf(el) > 0) continue; }
    const ac = (el.getAttribute("autocomplete") || "").trim();
    const isCode = purpose?.[1] === "one-time-code" || /one-time-code/.test(ac);
    if (isCode) q.push("code");
    const facts = { autocomplete_missing: purpose && !["checkbox", "radio"].includes(el.type) && (!ac || ac === "on") && !(purpose[1] === "name" && /search|task|title|project/i.test(label)) ? 1 : 0 };
    if (isCode) facts.otp_ready = /one-time-code/.test(ac) && el.inputMode === "numeric";
    add("input", el, q, facts);
  }
  for (const el of document.querySelectorAll("form")) {
    const fields = [...el.elements].filter((x) => /INPUT|SELECT|TEXTAREA/.test(x.tagName) && !["hidden", "submit", "button"].includes(x.type));
    if (!fields.length || !shown(el) || el.getAttribute("role") === "search" || fields.every((f) => f.type === "search")) continue;
    const submit = [...el.elements].find((x) => x.type === "submit");
    const required = fields.filter((f) => f.required || f.getAttribute("aria-required") === "true");
    add("form", el, submit ? ["submit"] : [], { disabled_until_valid: !!submit && submit.disabled && required.some((f) => !f.value), required: required.length });
  }
  for (const el of document.querySelectorAll('[role=tablist]')) {
    const tabs = el.querySelectorAll("[role=tab]");
    add("tabs", el, tabs.length <= 4 && /segment/i.test(el.className + el.getAttribute("aria-label")) ? ["segmented"] : [], { count_in_container: tabs.length, shortcut: !!el.querySelector("[aria-keyshortcuts], [accesskey]") });
  }
  for (const el of document.querySelectorAll("nav, [role=navigation]")) {
    const items = [...el.querySelectorAll("a, button, [role=link], [role=menuitem], [role=tab]")].filter(shown);
    if (!items.length) continue;
    add("nav", el, items.length >= 3 ? ["list", "item"] : ["item"], { is_anchor: items.every((a) => a.tagName === "A" && a.hasAttribute("href")), count_in_container: items.length });
  }
  const header = document.querySelector("header, [role=banner]") || sticky[0];
  if (header && shown(header)) { const st = /sticky|fixed/.test(cs(header).position); add("header", header, st ? ["sticky"] : [], { sticky: st }); }
  let heads = 0;
  for (const el of document.querySelectorAll("h1, h2, h3, [role=heading]")) if (shown(el) && heads++ < 8) add("heading", el, [], { balanced: /balance|pretty/.test(cs(el).textWrap || cs(el).textWrapStyle || "") });
  const paras = [...document.querySelectorAll("p")].filter((p) => shown(p) && p.innerText.length >= 80);
  if (paras.length) add("text", paras[0], [], { balanced: /pretty|balance/.test(cs(paras[0]).textWrap || cs(paras[0]).textWrapStyle || ""), count_in_container: paras.length });
  const tnum = (el) => /tabular-nums/.test(cs(el).fontVariantNumeric) || /["']tnum["'](?!\s+(0|off))/.test(cs(el).fontFeatureSettings);
  const NUM = /^[-+]?[$€£¥]?\s?\d[\d,.:]*\s?(%|h|ms|s|k|m)?$/i;
  let nums = 0;
  const numLists = new Set();
  for (const el of document.querySelectorAll("span, strong, b, output, data, div, dd")) {
    if (nums >= 10 || el.children.length || !shown(el) || !NUM.test(el.textContent.trim()) || el.closest("table")) continue;
    const l = container(el) && listOf(el);
    if (l) { if (numLists.has(l)) continue; numLists.add(l); }
    const live = !!el.closest("[aria-live]:not([aria-live=off]), [role=status], output");
    nums++;
    add("number", el, live ? ["live"] : [], { tabular: tnum(el), live });
  }
  let icons = 0;
  for (const el of document.querySelectorAll("svg, img, [class*=icon]")) { const r = el.getBoundingClientRect(); if (r.width >= 8 && r.height >= 8 && r.width <= 32 && r.height <= 32 && icons++ < 1) add("icon", el, [], { count_in_container: 1 }); }
  for (const el of document.querySelectorAll("img, picture > img, video, iframe")) {
    const r = el.getBoundingClientRect(); if (r.width < 48 && el.complete !== false) continue;
    const ar = cs(el).aspectRatio;
    add("image", el, /VIDEO|IFRAME/.test(el.tagName) ? ["embed"] : [], { reserved_space: (el.hasAttribute("width") && el.hasAttribute("height")) || (ar && ar !== "auto") });
  }
  const cards = new Map();
  for (const el of els) {
    const s = cs(el); if (s.borderTopLeftRadius === "0px" || (s.boxShadow === "none" && s.borderTopWidth === "0px") || !el.parentElement || !shown(el)) continue;
    if (el.matches("button, input, a, li, ul, ol, table, dialog, [role=menu], [popover], header, nav, form, details, .tabs, [role=tablist]") || el.querySelectorAll("*").length < 3) continue;
    const sibs = [...el.parentElement.children].filter((c) => c.className === el.className);
    // A card repeats; a panel holding a table is a section. The first card of a group stands for it.
    if (sibs.length >= 2 && el.querySelector("h2, h3, h4, strong") && !el.querySelector("table")) { if (!cards.has(el.parentElement)) cards.set(el.parentElement, el); } else if (s.boxShadow !== "none" && !cards.has(el)) add("surface", el, [], {});
  }
  for (const el of cards.values()) add("card", el, [], { count_in_container: el.parentElement.children.length });
  for (const el of document.querySelectorAll("ul, ol, [role=list]")) {
    if (el.closest("nav, [role=menu], [role=tablist]") || el.parentElement?.closest("ul, ol")) continue;
    const items = [...el.children].filter((c) => /LI/.test(c.tagName) || c.getAttribute("role") === "listitem");
    if (items.length < 2 && !el.id) continue;
    const q = [];
    if (items.some((i) => [...i.querySelectorAll("button, [role=button]")].some(destructive))) q.push("removable");
    const scope = el.closest("main") || document.body;
    if (filtered(scope)) q.push("filtered");
    if ([...scope.querySelectorAll("a, button")].some((b) => /^(next|older|previous|load more|page \d+)$/i.test(nameOf(b)))) q.push("paged");
    add("list", el, q, { count_in_container: items.length });
  }
  for (const el of document.querySelectorAll("table")) {
    if (el.getAttribute("role") === "presentation" || !el.querySelector("th")) continue;
    const rows = el.tBodies[0]?.rows.length ?? el.rows.length - 1;
    // The last header cell: the first is often sticky to the left for a frozen id column, not to the top.
    const ths = el.querySelectorAll("thead th"), th = ths[ths.length - 1];
    const f = { rows };
    if (rows >= 15) f.frozen_header = !!th && [th, th.parentElement, th.closest("thead")].some((x) => x && /sticky|fixed/.test(cs(x).position) && cs(x).top !== "auto");
    const n = el.querySelector("tbody td.num, tbody td[data-type=number]") || [...el.querySelectorAll("tbody td")].find((td) => NUM.test(td.textContent.trim()));
    if (n) f.tabular = tnum(n);
    add("table", el, filtered(el.closest("main") || document.body) ? ["filtered"] : [], f);
  }
  for (const el of document.querySelectorAll("canvas, svg[role=img], [class*=chart]")) { const r = el.getBoundingClientRect(); if (r.width > 120 && r.height > 80) { add("chart", el, [], {}); break; } }
  for (const el of els) {
    if (el === document.body) continue;
    const s = cs(el);
    if (!/auto|scroll/.test(s.overflowY) || el.matches("textarea, select")) continue;
    if (el.scrollHeight <= el.clientHeight + 4 && s.maxHeight === "none") continue;
    add("scroller", el, ["inner"], { contained: /contain|none/.test(s.overscrollBehaviorY) });
  }
  const heightCss = /::details-content|interpolate-size|calc-size|grid-template-rows[^;]*transition|transition[^;]*grid-template-rows|transition[^;]*\bheight\b/.test(allText);
  for (const el of document.querySelectorAll("details, [aria-expanded][aria-controls]:not([aria-haspopup])")) if (shown(el)) add("disclosure", el, [], { height_animated_css: heightCss });
  for (const el of document.querySelectorAll('[aria-current=step], .stepper, [class*=steps]')) { add("stepper", el, [], {}); break; }
  for (const el of document.querySelectorAll("progress, meter, [role=progressbar], [role=meter]")) if (shown(el)) add("progress", el, [], {});
  for (const el of document.querySelectorAll("[role=menu], [popover][role=menu]")) add("menu", el, [], { trigger: (document.querySelector(`[popovertarget="${el.id}"], [aria-controls="${el.id}"]`) && selOf(document.querySelector(`[popovertarget="${el.id}"], [aria-controls="${el.id}"]`))) || null });
  for (const el of document.querySelectorAll("[popover]:not([role=menu]):not([role=tooltip]):not([popover=hint])")) add("popover", el, [], { trigger: document.querySelector(`[popovertarget="${el.id}"]`) ? selOf(document.querySelector(`[popovertarget="${el.id}"]`)) : null });
  for (const el of document.querySelectorAll("[role=tooltip], [popover=hint]")) { add("tooltip", el, [], {}); break; }
  for (const el of document.querySelectorAll("dialog, [role=dialog], [role=alertdialog]")) {
    const s = cs(el), sheet = /drawer|sheet/i.test(el.className) || (s.position === "fixed" && (s.bottom === "0px" || s.right === "0px") && s.top !== "0px");
    add(sheet ? "sheet" : "dialog", el, [], {});
  }
  let toasts = 0;
  for (const el of document.querySelectorAll("[role=status], [role=alert], [aria-live]:not([aria-live=off]), output")) {
    if (el.parentElement?.closest("[role=status], [role=alert], [aria-live]:not([aria-live=off])")) continue;
    if (NUM.test(el.textContent.trim()) && !el.children.length) continue;
    const s = cs(el), fixed = /fixed/.test(s.position) || /toast|snack/i.test(el.className), r = el.getBoundingClientRect();
    if (fixed) toasts++;
    const q = [fixed ? "toast" : r.top + scrollY < 120 && r.width >= innerWidth * 0.8 ? "banner" : "inline"];
    if (el.getAttribute("role") === "alert" || /error/i.test(el.className + el.id)) q.push("error");
    add("message", el, q, {});
  }
  product.toast_count = toasts;
  for (const el of document.querySelectorAll("[draggable=true]")) { add("gesture", el, [], {}); break; }
  for (const el of els) { if (/^(none|pan-[xy]|pinch-zoom)/.test(cs(el).touchAction) && !el.matches("input, button")) { add("gesture", el, [], {}); break; } }
  for (const el of document.querySelectorAll("form, textarea")) {
    if (/\b(ask|assistant|prompt|chat|copilot|ai)\b/i.test(`${labelOf(el.matches("form") ? el.querySelector("input, textarea") || el : el)} ${document.title} ${el.closest("main")?.querySelector("h1")?.innerText || ""}`)) { add("ai", el, [], {}); break; }
  }
  return { product, productQualifiers: productQ, census, instances: out, url: location.href, title: document.title, stickyHeader: !!sticky.length, hasAnchors: anchors.length };
}
