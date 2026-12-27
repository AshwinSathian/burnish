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

  // Qualifier helpers. A colour is see-through when it is transparent or has zero alpha.
  const clear = (c) => !c || c === "transparent" || /rgba?\([^)]*[,/]\s*0(\.0+)?\s*\)$/.test(c);
  const bgBehind = (el) => { for (let n = el; n; n = n.parentElement) { const c = cs(n).backgroundColor; if (!clear(c)) return c; } return "rgb(255, 255, 255)"; };
  // Relative luminance (WCAG) of an rgb() colour; two fills are distinct when their contrast is 1.5:1 or more.
  const lum = (c) => { const [r, g, b] = (String(c).match(/[\d.]+/g) || [255, 255, 255]).slice(0, 3).map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const distinct = (a, b) => { if (!/^rgb/.test(a) || !/^rgb/.test(b)) return a !== b;
    const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05) >= 1.5; };
  const bodyPx = parseFloat(cs(document.body).fontSize) || 16;
  const textOf = (el) => flat(el.innerText ?? el.textContent ?? "", 200);
  const sameOriginPage = (a) => { try { const u = new URL(a.href); return u.origin === location.origin && (u.pathname !== location.pathname || u.search !== location.search); } catch { return false; } };
  const surfaceQ = (el) => {
    const s = cs(el), q = [];
    if (parseFloat(s.borderTopWidth) > 0 && s.borderTopStyle !== "none" && !clear(s.borderTopColor)) q.push("bordered");
    if (s.boxShadow !== "none") q.push("elevated");
    if (/gradient\(/.test(s.backgroundImage)) q.push("gradient");
    return q;
  };
  const ICON = "svg, img, i[class], [class*=icon i], [data-icon]";

  // ---- CSS census, from the CSSOM (same-origin sheets) ----
  const rules = [];
  let crossOrigin = 0;
  // parent: the selector a nested rule sits in, so `&:active` reads as the rule it is, not as "any element".
  const walk = (list, media, parent) => { for (const r of list) {
    if (r.styleSheet) { try { walk(r.styleSheet.cssRules, r.media?.mediaText ? [...media, r.media.mediaText] : media); } catch { crossOrigin++; } }
    else if (r.media && r.cssRules) walk(r.cssRules, [...media, r.conditionText || r.media.mediaText], parent);
    else if (r.cssRules && !r.selectorText && r.type !== 7) walk(r.cssRules, [...media, r.conditionText || ""], parent);
    if (r.selectorText) {
      const sel = !parent ? r.selectorText : r.selectorText.includes("&") ? r.selectorText.replaceAll("&", `:is(${parent})`) : `:is(${parent}) ${r.selectorText}`;
      rules.push({ sel, style: r.style, text: r.cssText, media }); if (r.cssRules?.length) walk(r.cssRules, media, sel);
    }
    if (r.type === 7) rules.push({ keyframes: r.name, media });
  } };
  for (const s of [...document.styleSheets, ...(document.adoptedStyleSheets || [])]) { try { walk(s.cssRules, s.media?.mediaText ? [s.media.mediaText] : []); } catch { crossOrigin++; } }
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
  // One light: every offset drop shadow falls the same way. Insets, rings, hairlines and centred glows
  // carry no direction, and a bar pinned to the bottom edge may cast upward by convention.
  const lights = new Set(); let shadowed = 0;
  for (const el of els) {
    const s = cs(el); if (s.boxShadow === "none") continue;
    shadowed++;
    const pinnedLow = /fixed|sticky/.test(s.position) && parseFloat(s.bottom) <= 1;
    // A full-height panel (a sidebar, a drawer) casts sideways onto the page beside it, by the same convention.
    const sidePanel = el.getBoundingClientRect().height >= innerHeight * 0.6;
    for (const layer of s.boxShadow.split(/,(?![^(]*\))/)) {
      if (/\binset\b/.test(layer) || /rgba\([^)]*,\s*0\)|\/\s*0\)|transparent/.test(layer)) continue;
      const [x = 0, y = 0, blur = 0] = (layer.replace(/[a-z-]+\([^)]*\)|#[0-9a-f]+/gi, "").match(/-?[\d.]+px/g) || []).map(parseFloat);
      if (Math.max(Math.abs(x), Math.abs(y)) < 1 || (blur === 0 && Math.max(Math.abs(x), Math.abs(y)) <= 1) || (pinnedLow && y < 0) || (sidePanel && Math.abs(y) < 1)) continue;
      lights.add(`${Math.abs(x) < 1 ? 0 : Math.sign(x)},${Math.abs(y) < 1 ? 0 : Math.sign(y)}`);
    }
  }
  // Authored spacing: px and rem lengths written for padding, margin and gap. On the scale: a multiple of 4, or 2.
  const rootPx = parseFloat(cs(document.documentElement).fontSize) || 16;
  const SPACE = ["padding-top", "padding-right", "padding-bottom", "padding-left", "margin-top", "margin-right", "margin-bottom", "margin-left", "row-gap", "column-gap",
    "padding-block-start", "padding-block-end", "padding-inline-start", "padding-inline-end", "margin-block-start", "margin-block-end", "margin-inline-start", "margin-inline-end"];
  let spaceUses = 0, spaceOff = 0; const offValues = new Set();
  // Full-height boxes: 100vh overflows under mobile browser chrome; dvh, svh and lvh track it. A selector
  // that sets both (a fallback pair, or an @supports override) counts as dynamic.
  const vhStatic = new Set(), vhDynamic = new Set();
  for (const r of rules) {
    if (!r.style) continue;
    for (const p of SPACE) {
      const v = r.style.getPropertyValue(p);
      if (!v || /var\(|calc\(|clamp\(|min\(|max\(|%|auto|em\b(?<!rem)/.test(v)) continue;
      for (const m of v.matchAll(/(-?[\d.]+)(px|rem)\b/g)) {
        const px = Math.abs(parseFloat(m[1]) * (m[2] === "rem" ? rootPx : 1));
        if (px < 2) continue;
        spaceUses++;
        if (Math.abs(px - 2) > 0.01 && Math.abs(px / 4 - Math.round(px / 4)) > 0.01) { spaceOff++; offValues.add(Math.round(px * 10) / 10); }
      }
    }
    for (const p of ["height", "min-height", "max-height", "block-size", "min-block-size"]) {
      const v = r.style.getPropertyValue(p);
      if (!/(^|[^\w.])100[ds]?vh\b/.test(v)) continue;
      let used = false; try { used = !!document.querySelector(r.sel); } catch { /* a selector the engine will not match */ }
      if (!used) continue;
      if (/(^|[^\w.])100vh\b/.test(v)) vhStatic.add(r.sel);
      if (/(^|[^\w.])100[ds]vh\b/.test(v)) vhDynamic.add(r.sel);
    }
  }
  for (const el of document.querySelectorAll('[style*="100vh"]')) if (/height:\s*100vh/.test(el.getAttribute("style"))) vhStatic.add(el);
  // Web fonts: a face with metric overrides is a matched fallback; display: optional never swaps. Icon fonts do not shift text.
  const faces = [...document.fonts].filter((f) => !/icon|awesome|symbol|glyph/i.test(f.family));
  const adjusted = (f) => (f.sizeAdjust && f.sizeAdjust !== "100%") || (f.ascentOverride && f.ascentOverride !== "normal");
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
    // With a stylesheet the page could not read, a missing rule is unknown, not absent.
    reduced_motion: /prefers-reduced-motion/.test(allText) || (crossOrigin ? undefined : false),
    motion_count: durations.size,
    motion_tokens: motionTokens.length > 0 && usesVar,
    color_scheme: (rs.colorScheme && rs.colorScheme !== "normal") || !!document.querySelector('meta[name="color-scheme"]'),
    // A dark rule, a dark theme class, or a page that is dark already (a dark-only product has no rule to find).
    dark_theme: /prefers-color-scheme:\s*dark/.test(allText) || /\.dark\b|\[data-theme=["']?dark/.test(allText) || lum([document.body, document.documentElement].map((e) => cs(e).backgroundColor).find((c) => !clear(c)) || "rgb(255,255,255)") < 0.05,
    theme_color: !!document.querySelector('meta[name="theme-color"]'),
    anchor_offset: scrollPad(rs.scrollPaddingTop) || rules.some((r) => r.style && (scrollPad(r.style.getPropertyValue("scroll-margin-top")) || scrollPad(r.style.getPropertyValue("scroll-padding-top")))),
    shortcuts: keyshortcuts,
    shortcut_help: kbdShown,
    toast_count: 0,
    shadow_light: lights.size === 0 ? "none" : lights.size === 1 ? "one" : "mixed",
    spacing_scale: spaceUses < 8 ? "none" : spaceOff / spaceUses <= 0.1 ? "on" : spaceOff / spaceUses >= 0.3 ? "off" : "mixed",
    spacing_off: offValues.size,
    vh_units: [...vhStatic].some((s) => !vhDynamic.has(s)) ? "static" : vhDynamic.size ? "dynamic" : "none",
    font_fallback: !faces.length ? "none" : faces.some(adjusted) || faces.every((f) => f.display === "optional") ? "matched" : "unmatched",
  };
  const productQ = [];
  if (hover.length) productQ.push("hover-style");
  if (product.dark_theme || product.color_scheme) productQ.push("theme");
  productQ.push("meta");
  if (durations.size) productQ.push("motion-census", "motion-any");
  if (sticky.length && anchors.length) productQ.push("anchor");
  if (keyshortcuts) productQ.push("shortcut");
  if (shadowed >= 2) productQ.push("shadows");
  if (faces.length) productQ.push("webfont");
  if (spaceUses >= 8) productQ.push("spacing");
  if (vhStatic.size || vhDynamic.size) productQ.push("full-height");
  // A page that marks a finished goal (a booking confirmed, an order placed) is a milestone.
  if ([...document.querySelectorAll("h1, [role=status]")].some((h) => shown(h) && /\b(confirmed|you('|\u2019)re (all )?set|booked|order placed|all done|thank you)\b/i.test(h.innerText))) productQ.push("milestone");
  // viewport-mobile: a device-width viewport and a width media query that adapts the layout
  if (/width\s*=\s*device-width/.test(document.querySelector('meta[name="viewport"]')?.content || "") && rules.some((r) => r.media.some((m) => /(max|min)-width/.test(m)))) productQ.push("viewport-mobile");
  // dynamic-background: three or more distinct background colours set in inline styles (label colours)
  if (new Set([...document.querySelectorAll("[style]")].map((e) => e.style.backgroundColor).filter(Boolean)).size > 2) productQ.push("dynamic-background");
  // page-header: the h1 shares a compact header region with a page action
  const h1 = [...document.querySelectorAll("h1")].find(shown);
  for (let n = h1?.parentElement, up = 0; n && up < 3 && !n.matches("body, main"); n = n.parentElement, up++) {
    if (n.getBoundingClientRect().height <= 240 && n.querySelector("button, [role=button], a[class*=btn i], a[class*=button i]")) { productQ.push("page-header"); break; }
  }
  // route-mpa: links to other same-origin pages and no client router's root in the DOM
  const SPA = "#__next, #__nuxt, #___gatsby, [ng-version], [data-v-app], [data-reactroot], [data-sveltekit-preload-data], [data-turbo], #root:not(:empty), #app:not(:empty)";
  if ([...document.querySelectorAll("a[href]")].some(sameOriginPage) && !document.querySelector(SPA)) productQ.push("route-mpa");
  if (/\b(settings|preferences)\b/i.test(document.title) || [...document.querySelectorAll("a[href], h1")].some((a) => /^\s*(settings|preferences)\s*$/i.test(a.innerText) || /\/(settings|preferences)\b/i.test(a.getAttribute("href") || ""))) productQ.push("settings");
  const census = {
    durations: Object.fromEntries([...durations].sort((a, b) => b[1] - a[1]).slice(0, 12)),
    easings: Object.fromEntries([...easings].sort((a, b) => b[1] - a[1]).slice(0, 8)),
    radii: Object.fromEntries([...radii].sort((a, b) => b[1] - a[1]).slice(0, 8)),
    shadows: shadows.size, font_sizes: Object.fromEntries([...sizes].sort((a, b) => b[1] - a[1]).slice(0, 10)),
    tokens: Object.keys(tokens).slice(0, 60), motion_tokens: motionTokens,
    rules: { reduced_motion: product.reduced_motion, color_scheme: product.color_scheme, view_transition: /@view-transition|view-transition-name/.test(allText), scroll_timeline: /animation-timeline|scroll-timeline|view-timeline/.test(allText), overscroll_behavior: /overscroll-behavior/.test(allText), starting_style: /@starting-style/.test(allText), keyframes: rules.filter((r) => r.keyframes).length },
    cross_origin_sheets: crossOrigin,
    shadow_dirs: [...lights],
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
    // filled: an opaque face that differs from what sits behind it; a link-styled button has none.
    const bs = cs(el);
    if (!clear(bs.backgroundColor) && distinct(bs.backgroundColor, bgBehind(el.parentElement)) && !/underline/.test(bs.textDecorationLine)) q.push("filled");
    const visible = (el.tagName === "INPUT" ? el.value : el.innerText || "").trim(), icon = el.querySelector(ICON);
    if (icon && !visible && name) q.push("icon-only");
    else if (icon && visible) q.push("icon-label");
    if (el.disabled || el.getAttribute("aria-disabled") === "true") q.push("disabled");
    if (/^(\+|add|new|create)\b/i.test(name.trim()) || name.trim() === "+") q.push("add");
    if (/\btheme\b|\b(dark|light)\s*(mode|theme)\b/i.test(`${name} ${el.getAttribute("title") || ""} ${el.id}`)) q.push("theme-toggle");
    if (/^(menu|true)$/.test(el.getAttribute("aria-haspopup") || "")) q.push("menu");
    add("button", el, q, { press_feedback: pressFeedback(el), transition: transition(el), shortcut: el.hasAttribute("aria-keyshortcuts") || el.hasAttribute("accesskey"), count_in_container: 1 });
    if (list) seenRow.set(`${selOf(list)}|${first}`, out[out.length - 1]);
  }
  let links = 0;
  for (const el of document.querySelectorAll("a[href]")) if (!el.closest("nav, [role=navigation], [role=tablist]") && shown(el) && links++ < 12) add("link", el, [], { transition: transition(el) });

  const PURPOSE = [[/e-?mail/i, "email"], [/\b(full|first|last|given|family|your)[\s_-]*name\b|^name\b/i, "name"], [/phone|tel\b|mobile/i, "tel"], [/password/i, "current-password"], [/address|street/i, "street-address"], [/postal|zip/i, "postal-code"], [/^(?!.*(promo|coupon|discount|voucher|gift|referr|invit|post|zip|country|area|colou?r|product|sku|bar-?code|qr)).*(\b(one.?time|otp|verification|2fa|auth).*code|\bcode\b)/i, "one-time-code"], [/card number|cc-?num/i, "cc-number"]];
  const labelOf = (el) => flat([el.labels?.[0]?.innerText, el.getAttribute("aria-label"), el.name, el.id, el.placeholder, el.type].filter(Boolean).join(" "), 120);
  for (const el of document.querySelectorAll("input, select, textarea, [role=slider]")) {
    // Split code boxes (one character each) are one field to the reader: the first box stands for the group.
    // They are kept when hidden at load, since they usually sit in a step, tray or dialog not yet open.
    const boxes = el.maxLength === 1 && el.parentElement ? [...el.parentElement.querySelectorAll("input")].filter((x) => x.maxLength === 1) : [];
    if (["hidden", "button", "submit", "reset", "image"].includes(el.type) || (!shown(el) && boxes.length < 4 && el.type !== "file")) continue;
    if (el.type === "search" || el.closest("[role=search]")) { add("search", el, [], {}); continue; }
    const label = labelOf(el), purpose = PURPOSE.find(([re]) => re.test(label));
    const q = [];
    if (["checkbox", "radio"].includes(el.type)) { if (el.getAttribute("role") === "switch" || el.hasAttribute("switch")) q.push("switch"); else q.push(el.type); if (container(el) && listOf(el) && [...document.querySelectorAll(`input[type=${el.type}]`)].filter((x) => listOf(x) === listOf(el)).indexOf(el) > 0) continue; }
    const ac = (el.getAttribute("autocomplete") || "").trim();
    if (boxes.length >= 4 && boxes[0] !== el) continue;
    const isCode = purpose?.[1] === "one-time-code" || /one-time-code/.test(ac) || boxes.length >= 4;
    if (isCode) q.push("code");
    if (el.type === "password") q.push("password");
    // file: kept when hidden, since a styled button or drop zone usually stands in for the native control.
    if (el.type === "file") q.push("file");
    if (["date", "datetime-local", "month", "time", "week"].includes(el.type)) q.push("date");
    if (el.tagName === "TEXTAREA") q.push("textarea");
    if (el.tagName === "SELECT") q.push("select");
    if (/^(name|given-name|family-name|additional-name)$/.test(ac) || /\b(full|first|last|given|family|middle|your)\s*name\b|^name\b/i.test(label)) q.push("name");
    if (el.type === "range" || el.getAttribute("role") === "slider") q.push("slider");
    // "Email address" and "web address" are not postal addresses.
    if (/street-address|address-line|postal-code/.test(ac) || (/address|post\s?code|\bzip\b/i.test(label) && !/e-?mail|web|url|ip\b/i.test(label) && el.type !== "email")) q.push("address");
    // label_shown: a label a sighted person can read while the field holds text. A label clipped to a
    // pixel for screen readers is not one; a placeholder is gone at the first character.
    const texty = !["checkbox", "radio", "file", "range", "color"].includes(el.type) && el.getAttribute("role") !== "slider" && boxes.length < 4;
    const labelEls = [...(el.labels || []), ...(el.getAttribute("aria-labelledby") || "").split(/\s+/).filter(Boolean).map((id) => document.getElementById(id))].filter(Boolean);
    const readable = (l) => { const r = l.getBoundingClientRect(), s = cs(l); return r.width > 2 && r.height > 2 && s.visibility !== "hidden" && s.display !== "none" && s.opacity !== "0" && flat(l.innerText).length > 0; };
    const facts = { autocomplete_missing: purpose && !["checkbox", "radio"].includes(el.type) && (!ac || ac === "on") && !(purpose[1] === "name" && /search|task|title|project/i.test(label)) ? 1 : 0 };
    if (texty && (labelEls.some(readable) || el.placeholder)) facts.label_shown = labelEls.some(readable) ? "visible" : "placeholder";
    if (isCode) facts.otp_ready = /one-time-code/.test(ac) && el.inputMode === "numeric";
    if (el.type === "file") { facts.file_accept = el.hasAttribute("accept"); // A drop listener bound in script leaves no mark in the DOM, so only a positive reading is recorded.
      if (el.closest("[ondrop], [data-dropzone], [class*=dropzone i], [class*=drop-zone i], [class*=droparea i], [class*=drop-area i]")) facts.file_drop = true; }
    add("input", el, q, facts);
  }
  for (const el of document.querySelectorAll("form")) {
    const fields = [...el.elements].filter((x) => /INPUT|SELECT|TEXTAREA/.test(x.tagName) && !["hidden", "submit", "button"].includes(x.type));
    if (!fields.length || !shown(el) || el.getAttribute("role") === "search" || fields.every((f) => f.type === "search")) continue;
    const submit = [...el.elements].find((x) => x.type === "submit");
    const required = fields.filter((f) => f.required || f.getAttribute("aria-required") === "true");
    const q = submit ? ["submit"] : [], vis = fields.filter(shown), pw = vis.filter((f) => f.type === "password");
    if (vis.length >= 6) q.push("long");
    const signIn = pw.length === 1 && vis.length <= 3 && !/new-password/.test(pw[0].getAttribute("autocomplete") || "");
    if (signIn) q.push("sign-in");
    // settings: the form, its region or the page is named Settings, Preferences or (My) Account.
    const region = el.closest("section, [role=region], article, main");
    const names = [document.title, document.querySelector("h1")?.innerText, el.getAttribute("aria-label"), el.querySelector("legend, h2, h3")?.innerText, region?.querySelector("h1, h2, h3")?.innerText];
    if (!signIn && names.some((t) => /\b(settings|preferences)\b|^\s*(my |your )?account( settings| details)?\s*$/i.test(t || ""))) q.push("settings");
    // multi-step: a stepper, "Step n of m", or fieldsets shown one at a time with a Next control.
    const sets = [...el.querySelectorAll("fieldset")];
    if (el.querySelector("[aria-current=step], .stepper, [class*=stepper i]") || /\bstep \d+ (of|\/) \d+\b/i.test(`${textOf(el)} ${el.previousElementSibling ? textOf(el.previousElementSibling) : ""}`)
      || (sets.length >= 2 && sets.some((f) => !shown(f)) && [...el.querySelectorAll("button, [role=button]")].some((b) => /^(next|continue)\b/i.test(nameOf(b))))) q.push("multi-step");
    add("form", el, q, { disabled_until_valid: !!submit && submit.disabled && required.some((f) => !f.value), required: required.length });
  }
  for (const el of document.querySelectorAll('[role=tablist]')) {
    const tabs = el.querySelectorAll("[role=tab]");
    add("tabs", el, tabs.length <= 4 && /segment/i.test(el.className + el.getAttribute("aria-label")) ? ["segmented"] : [], { count_in_container: tabs.length, shortcut: !!el.querySelector("[aria-keyshortcuts], [accesskey]") });
  }
  for (const el of document.querySelectorAll("nav, [role=navigation]")) {
    const items = [...el.querySelectorAll("a, button, [role=link], [role=menuitem], [role=tab]")].filter(shown);
    if (!items.length) continue;
    const q = items.length >= 3 ? ["list", "item"] : ["item"];
    // breadcrumbs: named so, or an ordered trail of links ending at the current page.
    const trail = el.querySelector("ol"), lastLi = trail && [...trail.children].pop();
    if (/breadcrumb/i.test(`${el.getAttribute("aria-label") || ""} ${el.className} ${el.id}`)
      || (trail && trail.children.length >= 2 && lastLi?.matches("[aria-current=page], :has(> [aria-current=page])") && trail.querySelector("li:not(:last-child) a[href]"))) q.push("breadcrumbs");
    add("nav", el, q, { is_anchor: items.every((a) => a.tagName === "A" && a.hasAttribute("href")), count_in_container: items.length });
  }
  const header = document.querySelector("header, [role=banner]") || sticky[0];
  if (header && shown(header)) { const st = /sticky|fixed/.test(cs(header).position); add("header", header, st ? ["sticky"] : [], { sticky: st }); }
  // A page's own sticky bar below the site header (a record's title bar) is a sticky header too.
  const bar = els.find((el) => el !== header && !header?.contains(el) && cs(el).position === "sticky" && cs(el).top !== "auto" && !el.matches("th, td, tr, thead") && shown(el) && el.getBoundingClientRect().width >= innerWidth * 0.6);
  if (bar) add("header", bar, ["sticky"], { sticky: true });
  let heads = 0;
  for (const el of document.querySelectorAll("h1, h2, h3, [role=heading]")) if (shown(el) && heads++ < 8) add("heading", el, [], { balanced: /balance|pretty/.test(cs(el).textWrap || cs(el).textWrapStyle || "") });
  const paras = [...document.querySelectorAll("p")].filter((p) => shown(p) && p.innerText.length >= 80);
  if (paras.length) add("text", paras[0], [], { balanced: /pretty|balance/.test(cs(paras[0]).textWrap || cs(paras[0]).textWrapStyle || ""), count_in_container: paras.length });
  // badge: a short pill with its own fill, set inline among other content. caps-label: small
  // uppercase text with opened tracking. Controls are left to their own kinds; one per class.
  const textQ = new Map(), textSeen = new Set();
  for (const el of els) {
    if (textQ.size >= 6 || el.closest("button, a, [role=button], label, select, option, th") || el.matches("svg, svg *, img, input, textarea") || !shown(el)) continue;
    const t = el.textContent.trim();
    if (!t || t.length > 40 || [...el.children].some((c) => !c.matches(ICON)) || ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    const s = cs(el), r = el.getBoundingClientRect(), q = [];
    const rad = /%/.test(s.borderTopLeftRadius) ? parseFloat(s.borderTopLeftRadius) / 100 * r.width : parseFloat(s.borderTopLeftRadius);
    const inline = el.parentElement && textOf(el.parentElement).length > t.length;
    if (t.length <= 24 && r.height <= 32 && rad >= r.height / 3 && !clear(s.backgroundColor) && s.backgroundColor !== bgBehind(el.parentElement) && inline) q.push("badge");
    if ((s.textTransform === "uppercase" || (t === t.toUpperCase() && (t.match(/[A-Z]/g) || []).length >= 3)) && parseFloat(s.letterSpacing) > 0 && parseFloat(s.fontSize) <= bodyPx) q.push("caps-label");
    const k = `${el.tagName}.${el.className}|${q.join(".")}`;
    if (q.length && !textSeen.has(k)) { textSeen.add(k); textQ.set(el, q); }
  }
  for (const [el, q] of textQ) add("text", el, q, {});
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
    // kpi: a figure at least 1.5 times body size with a short label beside it.
    const label = el.parentElement ? textOf(el.parentElement).replace(el.textContent.trim(), "").trim() : "";
    const kpi = parseFloat(cs(el).fontSize) >= bodyPx * 1.5 && label.length >= 2 && label.length <= 60;
    add("number", el, [...(live ? ["live"] : []), ...(kpi ? ["kpi"] : [])], { tabular: tnum(el), live });
  }
  let icons = 0;
  for (const el of document.querySelectorAll("svg, img, [class*=icon]")) { const r = el.getBoundingClientRect(); if (r.width >= 8 && r.height >= 8 && r.width <= 32 && r.height <= 32 && icons++ < 1) add("icon", el, [], { count_in_container: 1 }); }
  for (const el of document.querySelectorAll("img, picture > img, video, iframe")) {
    const r = el.getBoundingClientRect(); if (r.width < 48 && el.complete !== false) continue;
    const ar = cs(el).aspectRatio;
    add("image", el, /VIDEO|IFRAME/.test(el.tagName) ? ["embed"] : [], { reserved_space: (el.hasAttribute("width") && el.hasAttribute("height")) || (ar && ar !== "auto") });
  }
  const cards = new Map();
  const flatSeen = new Set();
  for (const el of els) {
    const s = cs(el); if (s.borderTopLeftRadius === "0px" || (s.boxShadow === "none" && s.borderTopWidth === "0px") || !el.parentElement || !shown(el)) continue;
    if (el.matches("button, input, a, li, ul, ol, table, dialog, [role=menu], [popover], header, nav, form, details, .tabs, [role=tablist]") || el.querySelectorAll("*").length < 3) continue;
    const sibs = [...el.parentElement.children].filter((c) => c.className === el.className);
    // A card repeats; a panel holding a table is a section. The first card of a group stands for it.
    if (sibs.length >= 2 && el.querySelector("h2, h3, h4, strong") && !el.querySelector("table")) { if (!cards.has(el.parentElement)) cards.set(el.parentElement, el); } else if (!cards.has(el)) {
      // A raised panel is a surface; of flat bordered panels, one per class stands for the rest.
      const q = surfaceQ(el);
      if (q.includes("elevated") || (q.includes("bordered") && !flatSeen.has(el.className) && flatSeen.add(el.className))) add("surface", el, q, {});
    }
  }
  for (const el of cards.values()) {
    const q = [], r = el.getBoundingClientRect(), s = cs(el);
    // interactive: the card is one click target (wrapped in a link, a button role, a handler, a pointer
    // cursor, or a link stretched over its whole area); a button inside it does not count.
    if (el.closest("a[href]") || el.matches("[role=button], [role=link], [onclick]") || typeof el.onclick === "function" || s.cursor === "pointer"
      || [...el.querySelectorAll("a[href]")].some((a) => { const b = a.getBoundingClientRect(); return b.width * b.height >= r.width * r.height * 0.9; })) q.push("interactive");
    if ([el.closest("a[href]"), ...el.querySelectorAll("a[href]")].some((a) => a && sameOriginPage(a))) q.push("to-detail");
    // nested: a rounded card holds a rounded element near its edge, so the two curves can share a centre.
    const rad = (x) => parseFloat(cs(x).borderTopLeftRadius) || 0;
    if (rad(el) >= 4 && [...el.querySelectorAll("img, button, input, a, div, span")].slice(0, 40).some((c) => { const b = c.getBoundingClientRect(); return rad(c) > 0 && rad(c) < b.height / 2 && b.width > 0 && Math.min(b.left - r.left, b.top - r.top, r.right - b.right) <= 24; })) q.push("nested");
    add("card", el, q, { count_in_container: el.parentElement.children.length });
  }
  // gradient fills large enough to be a background (heroes, glows), when no surface above holds them
  let grads = 0;
  for (const el of els) {
    if (grads >= 3 || !/gradient\(/.test(cs(el).backgroundImage) || out.some((i) => i.sel === selOf(el))) continue;
    const r = el.getBoundingClientRect();
    if (r.width >= 200 && r.height >= 100 && shown(el)) { grads++; add("surface", el, surfaceQ(el), {}); }
  }
  for (const el of document.querySelectorAll("ul, ol, [role=list], [role=feed]")) {
    if (el.closest("nav, [role=menu], [role=tablist]") || el.parentElement?.closest("ul, ol, [role=feed]")) continue;
    const items = [...el.children].filter((c) => /LI|ARTICLE/.test(c.tagName) || /listitem|article/.test(c.getAttribute("role")));
    if (items.length < 2 && !el.id) continue;
    const q = [];
    if (items.some((i) => [...i.querySelectorAll("button, [role=button]")].some(destructive))) q.push("removable");
    const scope = el.closest("main") || document.body;
    if (filtered(scope)) q.push("filtered");
    if ([...scope.querySelectorAll("a, button")].some((b) => /^(next|older|previous|load more|page \d+)$/i.test(nameOf(b)))) q.push("paged");
    // reorderable: draggable rows or drag handles; a link's default draggability does not count.
    if (items.some((i) => i.getAttribute("draggable") === "true" || i.querySelector("[draggable=true], [aria-roledescription*=drag i], [aria-roledescription*=sortable i], [aria-label*=drag i], [aria-label*=reorder i], [class*=drag-handle i], [data-drag-handle]"))) q.push("reorderable");
    // selectable: a multi-select list, or a checkbox per row with a select-all beside it. Checkboxes
    // alone mark done-state in a to-do list and are not a selection.
    const boxed = items.filter((i) => i.querySelector("input[type=checkbox], [role=checkbox]")).length;
    const selectAll = [...(el.parentElement || el).querySelectorAll("input[type=checkbox], [role=checkbox]")].some((c) => !items.some((i) => i.contains(c)) && /select all|all rows|all items/i.test(labelOf(c) + " " + (c.getAttribute("aria-label") || "")));
    if (el.getAttribute("aria-multiselectable") === "true" || items.some((i) => i.hasAttribute("aria-selected")) || (boxed >= 2 && selectAll)) q.push("selectable");
    if (el.getAttribute("role") === "feed" || (items.length >= 10 && items.filter((i) => i.matches("article, [role=article]") || i.querySelector("article, time")).length >= items.length * 0.8)) q.push("feed");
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
    const q = filtered(el.closest("main") || document.body) ? ["filtered"] : [];
    if (el.querySelector("th[aria-sort], th button, th [role=button]")) q.push("sortable");
    const bodyRows = [...el.tBodies].reduce((n, b) => n + b.rows.length, 0);
    if (bodyRows >= 25) q.push("long");
    // grouped: row-group headers, or two or more body rows with one cell spanning every column
    const cols = Math.max(...[...el.rows].map((r) => [...r.cells].reduce((n, c) => n + c.colSpan, 0)));
    if (el.querySelector("th[scope=rowgroup]") || [...el.tBodies].flatMap((b) => [...b.rows]).filter((r) => r.cells.length === 1 && cols >= 2 && r.cells[0].colSpan >= cols).length >= 2) q.push("grouped");
    add("table", el, q, f);
  }
  for (const el of document.querySelectorAll("canvas, svg[role=img], [class*=chart]")) { const r = el.getBoundingClientRect(); if (r.width > 120 && r.height > 80) { add("chart", el, [], {}); break; } }
  for (const el of els) {
    if (el === document.body) continue;
    const s = cs(el);
    if (el.matches("textarea, select")) continue;
    // carousel: a horizontal scroller that snaps, or that holds three or more same-width items
    if (/auto|scroll/.test(s.overflowX) && el.scrollWidth > el.clientWidth + 4) {
      const kids = [...el.children].filter(shown), w = kids.map((k) => Math.round(k.getBoundingClientRect().width));
      if (/x|both|inline/.test(s.scrollSnapType) || (kids.length >= 3 && w.every((x) => Math.abs(x - w[0]) <= 1))) { add("scroller", el, ["carousel"], { contained: /contain|none/.test(s.overscrollBehaviorX) }); continue; }
    }
    if (!/auto|scroll/.test(s.overflowY)) continue;
    if (el.scrollHeight <= el.clientHeight + 4 && s.maxHeight === "none") continue;
    add("scroller", el, ["inner"], { contained: /contain|none/.test(s.overscrollBehaviorY) });
  }
  const heightCss = /::details-content|interpolate-size|calc-size|grid-template-rows[^;]*transition|transition[^;]*grid-template-rows|transition[^;]*\bheight\b/.test(allText);
  for (const el of document.querySelectorAll("details, [aria-expanded][aria-controls]:not([aria-haspopup])")) if (shown(el)) add("disclosure", el, [], { height_animated_css: heightCss });
  for (const el of document.querySelectorAll('[aria-current=step], .stepper, [class*=steps]')) { add("stepper", el, [], {}); break; }
  for (const el of document.querySelectorAll("progress, meter, [role=progressbar], [role=meter]")) if (shown(el)) add("progress", el, [], {});
  for (const el of document.querySelectorAll("[role=menu], [popover][role=menu]")) add("menu", el, el.querySelector("[aria-haspopup]:not([aria-haspopup=false]), [role=menu]") ? ["nested"] : [], { trigger: (document.querySelector(`[popovertarget="${el.id}"], [aria-controls="${el.id}"]`) && selOf(document.querySelector(`[popovertarget="${el.id}"], [aria-controls="${el.id}"]`))) || null });
  for (const el of document.querySelectorAll("[popover]:not([role=menu]):not([role=tooltip]):not([popover=hint])")) add("popover", el, [], { trigger: document.querySelector(`[popovertarget="${el.id}"]`) ? selOf(document.querySelector(`[popovertarget="${el.id}"]`)) : null });
  for (const el of document.querySelectorAll("[role=tooltip], [popover=hint]")) { add("tooltip", el, [], {}); break; }
  for (const el of document.querySelectorAll("dialog, [role=dialog], [role=alertdialog]")) {
    const s = cs(el), r = el.getBoundingClientRect();
    // drawer: pinned to the left or right edge and the full viewport height
    const drawer = /drawer/i.test(el.className) || (shown(el) && /fixed/.test(s.position) && r.height >= innerHeight * 0.95 && (r.left <= 1 || r.right >= innerWidth - 1) && r.width <= innerWidth * 0.8);
    const sheet = drawer || /sheet/i.test(el.className) || (s.position === "fixed" && (s.bottom === "0px" || s.right === "0px") && s.top !== "0px");
    add(sheet ? "sheet" : "dialog", el, drawer ? ["drawer"] : [], {});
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
  // ai: an assistant, chat or generator. "answers" when it answers questions rather than producing a draft.
  for (const el of document.querySelectorAll("form, textarea")) {
    const f = el.closest("form") || el, h1 = el.closest("main")?.querySelector("h1")?.innerText || "";
    const submit = f.querySelector?.("[type=submit], button:not([type])")?.innerText || "";
    const words = `${labelOf(el.matches("form") ? el.querySelector("input, textarea") || el : el)} ${submit} ${document.title} ${h1}`;
    // A generate verb counts only beside free text: "Generate report" over a date range is not a model.
    const gen = f.querySelector?.("textarea") && /\b(generate|regenerate|summari[sz]e|rewrite|rephrase|paraphrase)\b/i.test(`${submit} ${h1}`);
    if (gen || /\b(ask|assistant|prompt|chat|copilot|ai)\b/i.test(words)) { add("ai", el, /\b(ask|question|answer|chat|assistant|copilot)/i.test(words) ? ["answers"] : [], {}); break; }
  }
  // Template looks (ids of rules/trends.json) that can be read from the page. Each rule is narrow and
  // reports one element per look: a lead for the reviewer to confirm on the screenshot, not a verdict.
  // Not read here: scramble (timed), spring-everything (easing), cream-serif-sage and squeezed-type (judged by eye).
  const tells = [], tell = (id, el, note) => { if (!tells.some((t) => t.id === id)) tells.push({ id, sel: selOf(el), note: flat(note, 80) }); };
  const px = (v) => parseFloat(v) || 0;
  const cardish = (el) => { const s = cs(el); return px(s.borderTopLeftRadius) >= 4 && (s.boxShadow !== "none" || (px(s.borderTopWidth) > 0 && !clear(s.borderTopColor))); };
  // chroma: the spread between the colour's channels; greys and soft black shadows read near zero.
  const chroma = (c) => { const v = (String(c).match(/[\d.]+/g) || []).slice(0, 3).map(Number); return v.length === 3 ? Math.max(...v) - Math.min(...v) : 0; };
  const MONO = /mono|courier|consolas|menlo|monaco/i, bodyMono = MONO.test(cs(document.body).fontFamily.split(",")[0]);
  const FIGURE = /^[$€£]?\d[\d,.]*\s?[kmb]?\+$|^\d{2,3}(\.\d+)?%$|^\d+x$/i;
  const btns = [...document.querySelectorAll("button, [role=button], a[class*=btn i], a[class*=button i]")].filter(shown);
  const arrowed = btns.filter((b) => /[→↗➔➜⟶›»]\s*$/.test(textOf(b)) || /arrow|chevron-right/i.test(b.lastElementChild?.getAttribute("class") || ""));
  if (arrowed.length >= 3 && arrowed.length >= btns.length / 2) tell("arrow-buttons", arrowed[0], `${arrowed.length} of ${btns.length} buttons`);
  const spark = [...document.querySelectorAll("[class*=sparkle i], [data-lucide*=sparkle i]")].find(shown) || els.find((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.includes("✨")));
  if (spark) tell("sparkles", spark, textOf(spark));
  const tellHeads = [...document.querySelectorAll("h1, h2, h3")].filter(shown);
  let eyebrows = 0, firstEyebrow;
  for (const h of tellHeads) {
    const hs = cs(h), t = textOf(h);
    const odd = [...h.querySelectorAll("em, i, span")].find((c) => { const c2 = cs(c), w = textOf(c).split(" ").filter(Boolean).length; return w >= 1 && w <= 2 && textOf(c).length < t.length && (c2.fontStyle !== hs.fontStyle || c2.fontFamily !== hs.fontFamily); });
    if (odd) tell("one-italic-word", odd, t);
    if ((t.match(/\s[·•]\s/g) || []).length >= 2) tell("dot-separators", h, t);
    const prev = h.previousElementSibling;
    if (!prev || !shown(prev) || /^H[1-6]$/.test(prev.tagName)) continue;
    const ps = cs(prev), pt = textOf(prev);
    if (pt && pt.length <= 40 && px(ps.fontSize) < px(hs.fontSize) && px(ps.letterSpacing) > 0 && (ps.textTransform === "uppercase" || (pt === pt.toUpperCase() && /[A-Z]{3}/.test(pt)))) { eyebrows++; firstEyebrow ||= prev; }
    const pill = [prev, prev.firstElementChild].find((x) => { if (!x) return false; const xs = cs(x), xr = x.getBoundingClientRect(); return xr.height > 0 && xr.height <= 36 && px(xs.borderTopLeftRadius) >= xr.height / 2 - 1 && (!clear(xs.backgroundColor) || px(xs.borderTopWidth) > 0); });
    if (h.tagName === "H1" && pill && pt.length <= 48 && /\b(new|beta|now|introducing|announcing|launch)/i.test(pt)) tell("status-pill", pill, pt);
  }
  if (eyebrows >= 2) tell("eyebrow-label", firstEyebrow, `above ${eyebrows} headings`);
  const copy = [...document.querySelectorAll("h1, h2, h3, p")].filter((e) => shown(e) && /\b(seamless(ly)?|effortless(ly)?|powerful)\b/i.test(textOf(e)));
  if (copy.length >= 2) tell("stock-copy", copy[0], textOf(copy[0]));
  let faded = 0, firstFaded, monos = 0, firstMono;
  const numerals = new Map(), figures = [];
  for (const el of els) {
    if (!shown(el)) continue;
    const s = cs(el), r = el.getBoundingClientRect(), t = el.children.length ? "" : textOf(el);
    const bf = s.backdropFilter || s.webkitBackdropFilter || "";
    if (/blur\(/.test(bf) && r.width >= 120 && r.height >= 60 && !/fixed|sticky/.test(s.position) && !el.closest("header, nav, footer, dialog, [role=dialog], [popover]")) tell("glass-content", el, bf);
    if (/gradient\(/.test(s.backgroundImage) && /text/.test(s.backgroundClip || s.webkitBackgroundClip || "") && textOf(el)) tell("gradient-text", el, textOf(el));
    // aurora: a blob blurred by 40px or more, or two or more radial gradients layered on one element
    if ((px((s.filter.match(/blur\(([\d.]+)px/) || [])[1]) >= 40 && r.width >= 100 && (!clear(s.backgroundColor) || /gradient\(/.test(s.backgroundImage))) || (s.backgroundImage.match(/radial-gradient\(/g) || []).length >= 2) tell("aurora", el, s.filter !== "none" ? s.filter : "layered radial gradients");
    // glow: an outer shadow with no offset, 12px or more of blur and a colour that is not grey
    for (const sh of s.boxShadow === "none" ? [] : s.boxShadow.split(/,(?![^(]*\))/)) {
      const col = (sh.match(/rgba?\([^)]*\)/) || [""])[0], n = (sh.replace(col, "").match(/-?[\d.]+px/g) || []).map(px);
      if (!/inset/.test(sh) && Math.abs(n[0]) <= 2 && Math.abs(n[1]) <= 2 && n[2] >= 12 && chroma(col) >= 60 && !clear(col)) tell("glow", el, sh.trim());
    }
    const bl = px(s.borderLeftWidth);
    if (bl >= 3 && s.borderLeftStyle !== "none" && chroma(s.borderLeftColor) >= 40 && [s.borderTopWidth, s.borderRightWidth, s.borderBottomWidth].every((w) => px(w) < bl) && r.width >= 160 && !el.matches("blockquote, input, textarea, a, button, li, [role=tab]") && !el.closest("nav")) tell("side-stripe", el, textOf(el));
    // live-dot: one small round filled element that animates forever; a row of them is a loading indicator
    if (r.width >= 4 && r.width <= 14 && r.height <= 14 && px(s.borderTopLeftRadius) >= r.width / 2 - 0.5 && !clear(s.backgroundColor) && s.animationName !== "none" && s.animationIterationCount === "infinite"
      && !el.closest("[role=status], [role=progressbar], [aria-busy=true]") && [...el.parentElement.children].filter((c) => c.className === el.className).length === 1) tell("live-dot", el, textOf(el.parentElement));
    if (/^all systems (online|operational|normal)/i.test(t)) tell("live-dot", el, t);
    if (/^0[1-9]\.?$/.test(t) && !el.closest("ol, table, [class*=step i], [aria-current=step]")) numerals.set(t.slice(0, 2), el);
    if (FIGURE.test(t) && px(s.fontSize) >= bodyPx * 1.5) figures.push(el);
    if (!bodyMono && t && t.length <= 40 && !NUM.test(t) && MONO.test(s.fontFamily.split(",")[0]) && !el.closest("pre, code, kbd, samp, input, textarea, [contenteditable], table")) { monos++; firstMono ||= el; }
    if (r.top > innerHeight && px(s.opacity) <= 0.05 && r.width >= 100 && r.height >= 40 && (ms(s.transitionDuration) > 0 || s.animationName !== "none")) { faded++; firstFaded ||= el; }
    const kids = [...el.children].filter(shown);
    if (kids.length === 3 && kids.every((k) => k.className === kids[0].className && Math.abs(k.getBoundingClientRect().top - kids[0].getBoundingClientRect().top) <= 2 && k.querySelector("h2, h3, h4, strong") && k.querySelector("p")
      && [...k.querySelectorAll("svg, img, [class*=icon i]")].some((i) => { const b = i.getBoundingClientRect(); return b.width >= 12 && b.width <= 64; }))) tell("three-cards", el, kids.map((k) => textOf(k.querySelector("h2, h3, h4, strong"))).join(", "));
    // bento: a grid of four or more cards where at least one spans two tracks or more
    if (/grid/.test(s.display) && kids.length >= 4 && kids.filter(cardish).length >= 4 && kids.some((k) => { const k2 = cs(k); return /span [2-9]/.test(`${k2.gridColumnStart} ${k2.gridColumnEnd} ${k2.gridRowStart} ${k2.gridRowEnd}`); })) tell("bento", el, `${kids.length} cards`);
    if (el.matches("div, section, article, li") && r.width >= 120 && r.height >= 60 && cardish(el)) for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) if (cardish(n) && !n.matches("dialog, [role=dialog]")) { tell("nested-cards", el, textOf(el)); break; }
  }
  if (["01", "02", "03"].every((k) => numerals.has(k))) tell("step-numerals", numerals.get("01"), "01, 02, 03");
  if (figures.length >= 3 && figures.some((f) => /\+$/.test(textOf(f)))) tell("invented-stats", figures[0], figures.slice(0, 4).map(textOf).join(", "));
  if (monos >= 3) tell("mono-accents", firstMono, `${monos} short strings outside code`);
  if (faded >= 3) tell("scroll-fade", firstFaded, `${faded} blocks below the fold at opacity 0`);
  return { product, productQualifiers: productQ, census, instances: out, tells, url: location.href, title: document.title, stickyHeader: !!sticky.length, hasAnchors: anchors.length };
}
