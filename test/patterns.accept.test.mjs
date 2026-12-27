// C1: the block contract (references/block-format.md, RESEARCH.md §6.1) is parsed and enforced.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseBlocks, evalExpr, parseExpr, failedRequire, matches, lookup, brief, loadCatalogue, layerDirs } from "../lib/patterns.mjs";

const GOOD = `### undo.example · Example
Tier: flow · Grade: V · P1
Surfaces: button.destructive
Platforms: web
Is: Deletes at once and offers undo.
Fit: Deletes that can be reversed.
Avoid: Irreversible deletes such as closing an account.
Fit-facts: confirm, restore_path
Forms:
- inline [none]: Undo in the row's slot.
- collapse [micro]: The row collapses, then Undo shows.
Costs: WCAG 2.2.1 for the undo window; effort M
Present-when: confirm=none and restore_path=true
Absent-when: confirm=window.confirm or restore_path=false
Build: Soft delete, then restore.
Verify: Delete, then Undo: the row is back.
Sources: https://www.nngroup.com/articles/confirmation-dialog/
Verified: 2026-12-20
`;
const errs = (t) => parseBlocks(t, "x.md").errors;

test("a well-formed block parses with tier, grade, forms and P1", () => {
  const { blocks, errors } = parseBlocks(GOOD, "x.md");
  assert.deepEqual(errors, []);
  assert.equal(blocks[0].tier, "flow");
  assert.equal(blocks[0].grade, "V");
  assert.equal(blocks[0].p1, true);
  assert.deepEqual(blocks[0].forms.map((f) => f.motion), ["none", "micro"]);
});

test("the documented example in block-format.md parses", () => {
  const text = readFileSync(new URL("../references/block-format.md", import.meta.url), "utf8");
  const ex = text.slice(text.indexOf("### "));
  assert.equal(parseBlocks(ex.split("\n```")[0], "doc").errors.length, 0);
});

test("refuses a missing field, an empty Avoid, an unknown fact key and an untagged form", () => {
  assert.match(errs(GOOD.replace(/^Verify:.*\n/m, "")).join(), /missing Verify/);
  assert.match(errs(GOOD.replace(/^Avoid:.*$/m, "Avoid: -")).join(), /Avoid is empty/);
  assert.match(errs(GOOD.replace("Fit-facts: confirm", "Fit-facts: nonsense_key")).join(), /not a key in rules\/facts.json/);
  assert.match(errs(GOOD.replace("Present-when: confirm=none", "Present-when: bogus=none")).join(), /unknown fact "bogus"/);
  assert.match(errs(GOOD.replace("- inline [none]:", "- inline:")).join(), /form line/);
  assert.match(errs(GOOD.replace("- inline [none]: Undo in the row's slot.\n", "")).join(), /needs a \[none\] form/);
  assert.match(errs(GOOD.replace("WCAG 2.2.1 for the undo window; ", "")).join(), /WCAG criterion/);
  assert.match(errs(GOOD.replace(/^Present-when:.*\n/m, "")).join(), /P1 needs Present-when/);
});

test("expressions: or of ands, unknown facts give null", () => {
  const e = parseExpr("confirm=none and restore_path=true or optimistic=true");
  assert.equal(e.length, 2);
  assert.equal(evalExpr(e, { confirm: "none", restore_path: true }), true);
  assert.equal(evalExpr(e, { confirm: "dialog", restore_path: true, optimistic: false }), false);
  assert.equal(evalExpr(e, { confirm: "dialog" }), null);
  assert.equal(evalExpr("toast_errors!=0", { toast_errors: 2 }), true);
});

test("Requires terms and surface matching", () => {
  const b = { requires: ["trait:multi-user", "frequency>=daily", "register!=utilitarian"] };
  assert.equal(failedRequire(b, { traits: ["multi-user"], frequency: "all-day", register: "balanced" }), null);
  assert.equal(failedRequire(b, { traits: [], frequency: "all-day", register: "balanced" }), "trait:multi-user");
  assert.equal(failedRequire(b, { traits: ["multi-user"], frequency: "weekly", register: "balanced" }), "frequency>=daily");
  assert.equal(matches("button", { kind: "button", qualifiers: [] }), true);
  assert.equal(matches("button.destructive", { kind: "button", qualifiers: [] }), false);
});

test("laws and tells name blocks that exist, and a law is found by name", async () => {
  const { LAWS, lawsOf, lawsNamed, lawText } = await import("../lib/patterns.mjs");
  const { TRENDS } = await import("../lib/redteam.mjs");
  const { byId } = loadCatalogue({ dirs: layerDirs().slice(0, 1) });
  assert.equal(LAWS.length, 20);
  for (const l of LAWS) {
    for (const k of ["id", "name", "match", "origin", "says", "limit"]) assert.ok(l[k] && l[k].length > 3, `${l.id}.${k}`);
    assert.match(l.url, /^https:\/\//, l.id);
    assert.deepEqual(l.blocks.filter((b) => !byId.has(b)), [], `${l.id} names blocks that exist`);
    assert.deepEqual(lawsNamed(l.name).map((x) => x.id).filter((x) => x === l.id), [l.id], `${l.name} is found by its own name`);
  }
  assert.deepEqual(TRENDS.flatMap((t) => (t.blocks || []).filter((b) => !byId.has(b))), [], "trend entries name blocks that exist");
  assert.deepEqual(lawsOf("choice.few-then-more").map((l) => l.id), ["hick", "progressive-disclosure"]);
  assert.deepEqual(lawsNamed("The save takes 400 ms and the upload is chunked; recent items sit in close proximity.").map((l) => l.id), [], "ordinary words are not law names");
  assert.match(lawText(LAWS.find((l) => l.id === "miller")), /Limit: .*menu items to seven/);
});

test("the shipped catalogue: 37 P1 blocks, lookup and brief find them", () => {
  const { byId, errors } = loadCatalogue({ dirs: layerDirs().slice(0, 1) });
  assert.deepEqual(errors, []);
  assert.equal([...byId.values()].filter((b) => b.p1).length, 37);
  assert.equal(lookup("undo.instead-of-confirm")[0].id, "undo.instead-of-confirm");
  assert.ok(brief("form").some((b) => b.id === "form.validation-timing"));
  for (const b of byId.values()) if (b.id.startsWith("fl.")) { assert.equal(b.tier, "signature", b.id); assert.ok(b.forms.some((f) => f.motion === "none"), `${b.id} has a [none] form`); }
});
