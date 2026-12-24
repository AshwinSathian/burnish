// Code evidence: stack (rules/stack.json), traits and product facts read from source text, a
// code-only inventory for runs with no URL, and the join from a browser instance to file:line.
// Line patterns, not parsers: each fact they set is marked with the line that set it.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, extname, basename } from "node:path";
import { ROOT } from "./patterns.mjs";

export const STACK = JSON.parse(readFileSync(join(ROOT, "rules", "stack.json"), "utf8"));
const SKIP = new Set(["node_modules", ".git", "dist", "build", ".next", ".nuxt", "out", "coverage", ".svelte-kit", "vendor", ".turbo", ".cache", "Pods", "DerivedData"]);
const EXT = new Set([".html", ".htm", ".js", ".mjs", ".cjs", ".jsx", ".ts", ".tsx", ".vue", ".svelte", ".astro", ".css", ".scss", ".sass", ".less", ".swift", ".dart", ".json"]);

export function sourceFiles(dir, { max = 4000, maxBytes = 1e6 } = {}) {
  const out = [];
  const walk = (d) => {
    let ents; try { ents = readdirSync(d, { withFileTypes: true }); } catch { return; }
    for (const e of ents) {
      if (out.length >= max) return;
      if (e.name.startsWith(".") && e.name !== ".burnish") continue;
      const p = join(d, e.name);
      if (e.isDirectory()) { if (!SKIP.has(e.name)) walk(p); continue; }
      if (!EXT.has(extname(e.name)) || /\.min\.|lock\.json$|package-lock/.test(e.name)) continue;
      try { if (statSync(p).size > maxBytes) continue; } catch { continue; }
      out.push({ path: p, rel: relative(dir, p), text: readFileSync(p, "utf8") });
    }
  };
  walk(dir);
  return out;
}

const firstLine = (files, re) => {
  for (const f of files) { const lines = f.text.split("\n"); for (let i = 0; i < lines.length; i++) if (re.test(lines[i])) return `${f.rel}:${i + 1}`; }
  return null;
};
const countAll = (files, re) => files.reduce((n, f) => n + (f.text.match(new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g")) || []).length, 0);

export function stackOf(dir, files) {
  const pkgs = {};
  for (const f of files.filter((x) => basename(x.path) === "package.json")) {
    try { const j = JSON.parse(f.text); Object.assign(pkgs, j.dependencies, j.devDependencies, j.peerDependencies); } catch { /* not JSON */ }
  }
  const names = Object.keys(pkgs);
  const pick = (table) => [...new Set(Object.entries(table).filter(([k]) => names.some((n) => (k.endsWith("/") ? n.startsWith(k) : n === k))).map(([, v]) => v))];
  const stack = { frameworks: pick(STACK.frameworks), ui: pick(STACK.ui), motion: pick(STACK.motion), css: pick(STACK.css), toast: pick(STACK.toast), files: [] };
  for (const [file, what] of Object.entries(STACK.files)) if (existsSync(join(dir, file))) stack.files.push(what);
  if (files.some((f) => f.path.endsWith(".swift") && /import SwiftUI/.test(f.text))) stack.frameworks.push("SwiftUI");
  if (files.some((f) => f.path.endsWith(".module.css"))) stack.css.push("CSS Modules");
  if (!stack.frameworks.length && files.some((f) => /\.html?$/.test(f.path))) stack.frameworks.push("plain HTML");
  stack.native = [...stack.frameworks, ...stack.files].some((x) => STACK.native.includes(x));
  return stack;
}

// Traits and product facts from code, each with the line that set it.
export function codeFacts(files) {
  const code = files.filter((f) => !/\.(css|scss|sass|less|json)$/.test(f.path));
  const css = files.filter((f) => /\.(css|scss|sass|less)$/.test(f.path) || /\.(vue|svelte|astro|html?)$/.test(f.path));
  const traits = {};
  const trait = (name, re, from = code) => { const at = firstLine(from, re); if (at) traits[name] = at; };
  trait("mutations", /method:\s*["'`](POST|PUT|PATCH|DELETE)|\.(post|put|patch|delete)\(\s*["'`/]|useMutation|<form[^>]+method=["']post/i);
  // Authorship lines ("Last edited by", "Run by", editedBy) mean records carry more than one person's work.
  trait("multi-user", /\b(workspace|members|teammates?|invite(s|d)?|collaborators?|assignees?)\b|\b(edited|updated|modified|changed|created|added|run|assigned|dispatched|approved) by\b|\b(edited|updated|modified|created|assigned)By\b/i);
  trait("ai", /EventSource\(|\.getReader\(|@ai-sdk|from ["']ai["']|openai|anthropic|\/api\/(ask|chat|complete)/i);
  trait("sign-up", /sign.?up|\/register\b|createAccount/i);
  trait("subscription", /stripe|subscription|billing|pricing plan/i);
  trait("multi-locale", /i18next|react-intl|vue-i18n|next-intl|\blocales?\/|Intl\.(NumberFormat|DateTimeFormat)/);
  trait("pwa", /manifest\.webmanifest|serviceWorker\.register|"display":\s*"standalone"/);
  trait("records", /<table|DataGrid|useTable|TanStack|ag-grid/i);
  trait("long-content", /<article|prose\b|markdown|mdx/i);
  const facts = {
    toast_count: countAll(code, /\btoast(\.\w+)?\(|enqueueSnackbar\(|showToast\(/),
    toast_errors_code: countAll(code, /toast\.error\(|toast\([^)]*\berror\b|enqueueSnackbar\([^)]*variant:\s*["']error/),
    confirm_calls: countAll(code, /\bwindow\.confirm\(|(^|[^.\w])confirm\(/m),
    restore_code: firstLine(code, /\b(undo|restore|deleted_?at|deletedAt|soft.?delete|trash)\b/i),
    url_state_code: firstLine(code, /history\.(push|replace)State|useSearchParams|URLSearchParams|searchParams\.set|router\.(push|replace)\([^)]*\?/),
    shortcut_keys: countAll(code, /e(vent)?\.key\s*===?\s*["'`][^"'`]{1,9}["'`]|useHotkeys\(|hotkeys\(|tinykeys|Mousetrap\.bind/),
    reduced_motion_code: firstLine([...css, ...code], /prefers-reduced-motion|useReducedMotion|MotionConfig[^>]*reducedMotion/),
  };
  const cssText = css.map((f) => f.text).join("\n");
  const hover = (cssText.match(/:hover/g) || []).length;
  // Class names carry the same facts in utility CSS (Tailwind's h-screen is 100vh, h-dvh is 100dvh).
  const allText = `${cssText}\n${code.map((f) => f.text).join("\n")}`;
  // Counted per use, worst reading first like the browser path: any bare 100vh without a dvh or svh
  // beside it (the same rule, or the same class list) reads static. lvh equals vh on a phone and counts as neither.
  const vhUses = [...cssText.matchAll(/[^{}]*\{[^{}]*\}/g)].map((m) => m[0]).filter((r) => /height:[^;{}]*\b100[ds]?vh\b/.test(r) || /block-size:[^;{}]*\b100[ds]?vh\b/.test(r))
    .concat(allText.match(/[^\n]*(?<![\w-])(min-)?h-(screen|[ds]vh|\[100[ds]?vh\])[^\n]*/g) || [], allText.match(/[^\n]*[hH]eight["']?\s*:\s*["'`]100[ds]?vh[^\n]*/g) || []);
  const dyn = (u) => /\b100[ds]vh\b|(?<![\w-])(min-)?h-[ds]vh\b/.test(u);
  const vhStatic = vhUses.some((u) => !dyn(u)), vhDynamic = vhUses.some(dyn);
  const faces = (cssText.match(/@font-face\s*\{[^}]*\}/g) || []).filter((f) => /url\(/.test(f) && !/icon|awesome|symbol|glyph/i.test(f));
  const webFont = faces.length > 0 || /fonts\.googleapis\.com|use\.typekit\.net|next\/font|@fontsource/.test(allText);
  const code_census = {
    reduced_motion: /prefers-reduced-motion/.test(cssText) || !!facts.reduced_motion_code,
    color_scheme: /color-scheme\s*:/.test(cssText) || /name=["']color-scheme/.test(cssText),
    dark_theme: /prefers-color-scheme:\s*dark|\.dark\b|data-theme=["']?dark/.test(cssText),
    theme_color: /name=["']theme-color/.test(cssText),
    hover_rules: hover,
    hover_gated: hover > 0 && (cssText.match(/@media[^{]*\(hover:\s*hover\)/g) || []).length > 0,
    motion_tokens: /--[\w-]*(dur|duration|ease|easing|motion)[\w-]*\s*:/.test(cssText) && /transition[^;]*var\(--/.test(cssText),
    anchor_offset: /scroll-(padding|margin)-top/.test(cssText),
    vh_units: vhStatic ? "static" : vhDynamic ? "dynamic" : "none",
    // next/font and Fontaine generate a metric-matched fallback at build time.
    font_fallback: !webFont ? "none" : /(?<![\w-])size-adjust\s*:|ascent-override|font-display:\s*optional|next\/font|fontaine/.test(allText) ? "matched" : "unmatched",
    durations: [...new Set((cssText.match(/\b\d*\.?\d+m?s\b(?=[^;{}]*;)/g) || []).filter((d) => !/^0m?s$/.test(d)))].slice(0, 20),
  };
  return { traits, facts, code_census };
}

// file:line for a browser instance: the element's id, else its label text, in markup or component files.
export function locate(files, inst) {
  const markup = files.filter((f) => /\.(html?|jsx|tsx|vue|svelte|astro|js|mjs|ts)$/.test(f.path));
  const id = /^#([\w-]+)/.exec(inst.sel.split(" > ").pop() || "")?.[1] || /#([\w-]+)/.exec(inst.sel)?.[1];
  const tries = [];
  if (id) tries.push(new RegExp(`id=["'{]?${id}\\b|#${id}\\b`));
  if (inst.name && inst.name.length >= 4 && inst.name.length <= 60) tries.push(new RegExp(inst.name.slice(0, 40).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  for (const re of tries) { const at = firstLine(markup, re); if (at) return at; }
  return null;
}

// With no URL: instances read from markup by line, facts only where an attribute says them.
export function codeInventory(files) {
  const out = [];
  const TAGS = [
    [/<button\b|<Button\b|role=["']button/, "button"], [/<form\b|<Form\b/, "form"], [/<input\b|<Input\b|<textarea\b|<select\b/, "input"],
    [/<img\b|<Image\b|<video\b|<iframe\b/, "image"], [/<table\b|<Table\b|DataGrid/, "table"], [/<nav\b|role=["']navigation/, "nav"],
    [/<dialog\b|role=["'](alert)?dialog|<Dialog\b|<Modal\b/, "dialog"], [/<details\b|<Accordion\b|<Collapsible\b/, "disclosure"],
    [/role=["']tablist|<Tabs\b/, "tabs"], [/<h1\b|<h2\b/, "heading"], [/<ul\b|<ol\b|role=["']list["']/, "list"], [/<header\b/, "header"],
    [/role=["']menu["']|<DropdownMenu\b|<Menu\b/, "menu"], [/popover\b|<Popover\b/, "popover"], [/role=["']tooltip|<Tooltip\b/, "tooltip"],
    [/role=["'](status|alert)|aria-live=|<Toaster\b|toast\(/, "message"], [/<progress\b|role=["']progressbar|<Progress\b/, "progress"],
    [/<canvas\b|<Chart\b|recharts|chart\.js/, "chart"], [/<Sheet\b|<Drawer\b/, "sheet"], [/overflow(-y)?:\s*(auto|scroll)|overflow-y-auto/, "scroller"],
  ];
  const seen = new Map();
  for (const f of files.filter((x) => /\.(html?|jsx|tsx|vue|svelte|astro|swift|dart)$/.test(x.path))) {
    const lines = f.text.split("\n");
    lines.forEach((line, i) => {
      for (const [re, kind] of TAGS) {
        if (!re.test(line)) continue;
        // Six of a kind is enough to judge it, but a file input is its own surface and must not fall past the cap.
        const file = kind === "input" && /type=["']?file\b/.test(lines.slice(i, i + 20).join("\n").split(/\/?>/)[0]);
        const n = (seen.get(kind + (file ? ".file" : "")) || 0) + 1; seen.set(kind + (file ? ".file" : ""), n);
        if (n > 6) continue;
        const facts = {}, q = [];
        // A tag's attributes often run over several lines: read from here to the tag's end.
        const tag = (() => { let t = ""; for (let k = i; k < Math.min(lines.length, i + 20); k++) { t += lines[k] + "\n"; if (/\/?>/.test(lines[k].slice(k === i ? lines[k].search(re) : 0).replace(/=>/g, ""))) break; } return t; })();
        // Framework image components (Astro, Next, Angular's ngSrc) can size themselves at build time:
        // without explicit sizes, reserved space is unknown, not absent.
        if (kind === "image") facts.reserved_space = /\bwidth=/.test(tag) && /\bheight=/.test(tag) || /aspect-ratio|aspect-|\bfill\b/.test(tag) ? true : /<(Image|Picture)\b|ngSrc/.test(tag) ? undefined : false;
        if (kind === "input" && /type=["'](email|tel|password)|name=["'](email|name|phone|tel)/.test(tag)) facts.autocomplete_missing = /autocomplete=|autoComplete=/.test(tag) ? 0 : 1;
        if (kind === "input" && /type=["']?file\b/.test(tag)) { q.push("file"); facts.file_accept = /\baccept=/.test(tag); }
        if (kind === "input" && /one-time-code|otp|verification/i.test(line)) { q.push("code"); facts.otp_ready = /one-time-code/.test(line) && /inputmode=["']numeric|inputMode=["']numeric/.test(line); }
        if (kind === "button" && /\b(delete|remove|trash)\b/i.test(line)) q.push("destructive");
        if (kind === "button" && /\bcopy\b/i.test(line)) q.push("copy");
        if (kind === "header" && /sticky|fixed/.test(line)) { q.push("sticky"); facts.sticky = true; }
        if (kind === "scroller") q.push("inner"), (facts.contained = /overscroll-behavior|overscroll-contain/.test(line) || undefined);
        out.push({ kind, qualifiers: q, sel: "", where: `${f.rel}:${i + 1}`, name: line.trim().slice(0, 80), facts, asserted: false, code: true });
        break;
      }
    });
  }
  return out;
}
