// Qualifier detectors: each qualifier the inventory emits is found on its fixture instance and not on
// a decoy that looks like it; rules/facts.json "qualifiers" names only qualifiers some code emits.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { scan } from "../lib/scan.mjs";
import { serve } from "./helpers.mjs";
import { FIELDS } from "../lib/profile.mjs";

// [kind, qualifier, positives, decoys]
const CASES = [
  ["button", "filled", ["#btn-filled"], ["#decoy-filled"]],
  ["button", "icon-only", ["#btn-icon-only", "#btn-theme"], ["#btn-icon-label", "#btn-filled"]],
  ["button", "icon-label", ["#btn-icon-label"], ["#btn-icon-only", "#btn-filled"]],
  ["button", "disabled", ["#btn-disabled", "#btn-aria-disabled"], ["#btn-filled"]],
  ["button", "add", ["#btn-add"], ["#decoy-add"]],
  ["button", "theme-toggle", ["#btn-theme"], ["#decoy-darken"]],
  ["card", "interactive", ["#card-link"], ["#card-plain"]],
  ["card", "to-detail", ["#card-link"], ["#card-plain"]],
  ["card", "nested", ["#card-nested"], ["#card-link"]],
  ["button", "menu", ["#btn-menu"], ["#btn-filled"]],
  ["input", "name", ["#in-name"], ["#decoy-name", "#in-address"]],
  ["input", "select", ["#in-select"], ["#in-date"]],
  ["input", "code", ["#in-code", "#in-code-shut"], ["#decoy-grade"]],
  ["header", "sticky", ["#head-record"], ["#page-head"]],
  ["message", "banner", ["#msg-banner"], ["#decoy-banner"]],
  ["surface", "elevated", ["#surface-raised"], ["#surface-line"]],
  ["surface", "bordered", ["#surface-line"], ["#decoy-bordered"]],
  ["surface", "gradient", ["#surface-gradient"], ["#surface-raised"]],
  ["input", "password", ["#in-password"], ["#decoy-password"]],
  ["input", "date", ["#in-date"], ["#decoy-password"]],
  ["input", "file", ["#in-file"], ["#decoy-file"]],
  ["input", "textarea", ["#in-textarea"], ["#decoy-password"]],
  ["input", "slider", ["#in-slider", "#in-aria-slider"], ["#in-date"]],
  ["input", "address", ["#in-address", "#in-postcode"], ["#decoy-address"]],
  ["form", "long", ["#form-long", "#form-fields"], ["#decoy-long"]],
  ["form", "sign-in", ["#form-signin"], ["#decoy-signin", "#form-fields"]],
  ["form", "settings", ["#form-settings"], ["#decoy-settings"]],
  ["form", "multi-step", ["#form-steps", "#form-fieldsets"], ["#decoy-steps"]],
  ["list", "reorderable", ["#list-reorder", "#list-handles"], ["#decoy-reorder"]],
  ["list", "selectable", ["#list-select", "#list-aria-select"], ["#decoy-select"]],
  ["list", "feed", ["#list-feed", "#list-feed-long"], ["#decoy-feed"]],
  ["table", "sortable", ["#table-sort", "#table-sort-btn"], ["#table-group"]],
  ["table", "long", ["#table-long"], ["#table-sort"]],
  ["table", "grouped", ["#table-group", "#table-group-span"], ["#decoy-table"]],
  ["nav", "breadcrumbs", ["#nav-crumbs", "#nav-trail"], ["#decoy-crumbs"]],
  ["scroller", "carousel", ["#scroller-carousel"], ["#decoy-carousel"]],
  ["sheet", "drawer", ["#sheet-drawer"], ["#decoy-drawer"]],
  ["menu", "nested", ["#menu-nested"], ["#decoy-menu"]],
  ["text", "badge", ["#text-badge"], ["#decoy-badge"]],
  ["text", "caps-label", ["#text-caps"], ["#decoy-caps"]],
  ["number", "kpi", ["#num-kpi"], ["#decoy-kpi"]],
];
const PRODUCT = ["viewport-mobile", "dynamic-background", "page-header", "route-mpa", "settings", "shadows", "webfont", "spacing", "full-height"];

test("each qualifier is found on its instance and not on its decoy", { timeout: 60000 }, async () => {
  const srv = await serve("kinds");
  try {
    const ev = await scan({ urls: [`${srv.url}/qualifiers.html`], states: false });
    assert.equal(ev.screens.length, 1, `page scanned: ${ev.log.join("; ")}`);
    const got = ev.instances.map((i) => `${[i.kind, ...i.qualifiers].join(".")} ${i.sel}`).join("\n");
    const has = (kind, q, sel) => ev.instances.some((i) => i.kind === kind && i.sel === sel && i.qualifiers.includes(q));
    const missing = [], misread = [];
    for (const [kind, q, pos, dec] of CASES) {
      for (const sel of pos) if (!has(kind, q, sel)) missing.push(`${kind}.${q} ${sel}`);
      for (const sel of dec) if (has(kind, q, sel)) misread.push(`${kind}.${q} ${sel}`);
    }
    assert.deepEqual(missing, [], `qualifiers not found; inventory gave:\n${got}`);
    assert.deepEqual(misread, [], `decoys given the qualifier; inventory gave:\n${got}`);
    assert.deepEqual(PRODUCT.filter((q) => !ev.s0.qualifiers.includes(q)), [], `product qualifiers: ${ev.s0.qualifiers.join(", ")}`);

    const plain = await scan({ urls: [`${srv.url}/qualifiers-plain.html`], states: false });
    assert.deepEqual(PRODUCT.filter((q) => plain.s0.qualifiers.includes(q)), [], "the plain page earns none of the product qualifiers");
  } finally { await srv.close(); }
});

test("ai surfaces, answers and dark-only pages are read from the page, not from one product's words", { timeout: 60000 }, async () => {
  const srv = await serve("kinds");
  try {
    const page = async (f) => (await scan({ urls: [`${srv.url}/${f}`], states: false }));
    const ai = (ev) => ev.instances.filter((i) => i.kind === "ai").map((i) => [i.kind, ...i.qualifiers].join("."));
    assert.deepEqual(ai(await page("ai-writer.html")), ["ai"], "a generate verb beside free text is a generator, and it does not answer questions");
    assert.deepEqual(ai(await page("ai-ask.html")), ["ai.answers"], "a field that takes a question is an assistant that answers");
    assert.deepEqual(ai(await page("decoy-report.html")), [], "\"Generate report\" over dates and a human review box are not models");
    const dark = await page("dark.html"), plain = await page("qualifiers-plain.html");
    assert.equal(dark.s0.facts.dark_theme, true, "a page that is dark already has a dark theme");
    assert.ok(dark.s0.qualifiers.includes("theme"));
    assert.equal(plain.s0.facts.dark_theme, false, "a light page with no dark rule has none");
    const pop = (ev, sel) => ev.instances.find((i) => i.kind === "popover" && i.sel === sel);
    assert.ok(pop(dark, "#shift-menu")?.qualifiers.includes("dark"), "a floating pane in a dark product is dark");
    assert.ok(pop(plain, "#plain-pop") && !pop(plain, "#plain-pop").qualifiers.includes("dark"), "and not in a light-only one");
  } finally { await srv.close(); }
});

test("every listed qualifier is emitted somewhere in code", () => {
  const listed = JSON.parse(readFileSync(new URL("../rules/facts.json", import.meta.url), "utf8")).qualifiers;
  const lib = new URL("../lib/", import.meta.url);
  // Only the detectors count (inventory, states, scan, census): "refused" in a link checker or "native"
  // in a red-team field once passed this check while no surface could ever carry them.
  const code = [readFileSync(new URL("../scripts/inventory.js", import.meta.url), "utf8"), ...["states.mjs", "scan.mjs", "census.mjs"].map((f) => readFileSync(new URL(f, lib), "utf8"))].join("\n");
  // Trait names are set on the product from the confirmed profile (lib/review.mjs), not by a detector:
  // census.mjs holds them only as trait names, so they must not count as emitted here.
  const traitOnly = code.replace(/trait\("[\w-]+"/g, "");
  assert.deepEqual(listed.filter((q) => !FIELDS.traits.includes(q) && !traitOnly.includes(`"${q}"`) && !traitOnly.includes(`"product.${q}"`)), [], "qualifiers in rules/facts.json that no detector emits");
  assert.deepEqual(listed, [...listed].sort(), "the list is sorted");
  // A product qualifier is set only through productQ, so "page" in an unrelated line is no emitter.
  const pats = new URL("../patterns/", import.meta.url);
  const onProduct = new Set(readdirSync(pats).flatMap((f) => [...readFileSync(new URL(f, pats), "utf8").matchAll(/^Surfaces: (.*)$/gm)].flatMap((m) => m[1].split(/,\s*/))).filter((x) => x.startsWith("product.")).map((x) => x.slice(8)));
  const setsProduct = (q) => code.includes(`productQ.push("${q}")`) || code.includes(`"product.${q}"`);
  assert.deepEqual([...onProduct].filter((q) => listed.includes(q) && !FIELDS.traits.includes(q) && !setsProduct(q)), [], "product qualifiers the catalogue names that only a stray word emits");
});

// A pattern whose surface names a checked qualifier that no instance ever carries can never be
// retrieved (gate6: input.name and gesture.surface). Product qualifiers have their own check above.
test("every kind.qualifier a pattern names is carried by an instance in some fixture", { timeout: 300000 }, async () => {
  const listed = JSON.parse(readFileSync(new URL("../rules/facts.json", import.meta.url), "utf8")).qualifiers;
  const got = new Set();
  for (const name of ["kinds", "probe", "tally", "counter", "cabin"]) {
    const srv = await serve(name);
    try {
      const pages = readdirSync(`${srv.root}/public`).filter((f) => f.endsWith(".html"));
      const ev = await scan({ urls: pages.map((p) => `${srv.url}/${p}`), source: name === "kinds" ? undefined : srv.root });
      for (const i of ev.instances) for (const q of i.qualifiers) got.add(`${i.kind}.${q}`);
    } finally { await srv.close(); }
  }
  const dir = new URL("../patterns/", import.meta.url), unreached = [];
  for (const f of readdirSync(dir)) for (const b of readFileSync(new URL(f, dir), "utf8").split(/^### /m).slice(1)) {
    for (const s of (b.match(/^Surfaces: (.*)$/m)?.[1] || "").split(/,\s*/)) {
      const [kind, ...qs] = s.split(".");
      if (kind !== "product") for (const q of qs) if (listed.includes(q) && !got.has(`${kind}.${q}`)) unreached.push(`${b.split(" ")[0]}: ${kind}.${q}`);
    }
  }
  assert.deepEqual(unreached, [], "pattern surfaces no fixture instance carries");
});
