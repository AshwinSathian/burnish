// C9: proposal validation (RESEARCH.md §5.4). Each refusal names what to change.
import { test } from "node:test";
import assert from "node:assert/strict";
import { validateVerdicts, outcomeClaim, resolveFact } from "../lib/proposals.mjs";
import { ctx, undo, byId } from "./verdicts.fixture.mjs";

const run = (v, over) => validateVerdicts({ verdicts: Array.isArray(v) ? v : [v] }, ctx(over));
const refused = (v, re, over) => { const r = run(v, over); assert.ok(r.errors.some((e) => re.test(e)), `expected ${re} in:\n${r.errors.join("\n")}`); };

test("a well-formed adapt is accepted; the engine fills tier and grade", () => {
  const r = run(undo());
  assert.deepEqual(r.errors, []);
  assert.equal(r.accepted[0].tier, "flow");
  assert.equal(r.accepted[0].grade, byId.get("undo.instead-of-confirm").grade);
});

test("refusals: surface, form, adapted, evidence, verify, effort", () => {
  refused(undo({ surface: "s99" }), /surface/);
  refused(undo({ surface: "s3" }), /applies to button.destructive/);
  refused(undo({ form: "nope" }), /"form" is one of/);
  refused(undo({ adapted: undefined }), /adapt needs "adapted"/);
  refused(undo({ why_here: [] }), /why_here/);
  refused(undo({ why_here: ["s1.nonexistent"] }), /s1 has no fact nonexistent/);
  refused(undo({ why_here: ["p.purpose"] }), /profile field purpose is not set/);
  refused(undo({ why_here: ["s1.press_feedback"] }), /fit rests on/);
  refused(undo({ verify: "" }), /verify/);
  refused(undo({ cost: { a11y: "x" } }), /effort/);
  refused(undo({ because: "short" }), /because/);
});

test("every candidate needs a verdict, and reject and defer need their fields", () => {
  refused([], /missing: undo.instead-of-confirm/);
  refused({ pattern: "undo.instead-of-confirm", verdict: "reject", because: "Not here at all, truly." }, /reason/);
  refused({ pattern: "undo.instead-of-confirm", verdict: "defer", because: "After the API change lands." }, /depends_on/);
  refused({ pattern: "undo.instead-of-confirm", verdict: "present" }, /evidence/);
  refused({ pattern: "type.tabular-nums", verdict: "present", evidence: ["s1.x"] }, /not a candidate/);
  assert.deepEqual(run({ pattern: "undo.instead-of-confirm", verdict: "reject", reason: "better-removed", because: "The delete control should not exist here." }).errors, []);
});

test("asserted facts are accepted and marked", () => {
  const c = ctx({ candidates: ["feedback.press-scale"], step: "feel" });
  const form = byId.get("feedback.press-scale").forms.find((f) => f.motion === "micro");
  const r = validateVerdicts({ verdicts: [{ pattern: "feedback.press-scale", verdict: "adopt", surface: "s6", form: form.name, because: "Add-task is pressed several times a session in this tracker and gives no sign it was hit.", why_here: ["s6.press_feedback"], values_from: ["--dur-1"], cost: { a11y: "WCAG 2.3.3: reduced motion keeps the colour change only", effort: "S" }, depends_on: [], verify: "Press Add: it scales down while held." }] }, c);
  assert.deepEqual(r.errors, []);
  assert.equal(r.accepted[0].asserted, true);
});

test("values_from must name census tokens, or new with motion.tokens", () => {
  const c = { candidates: ["feedback.press-scale"], step: "feel" };
  const form = byId.get("feedback.press-scale").forms.find((f) => f.motion === "micro");
  const v = (vf, dep = []) => ({ pattern: "feedback.press-scale", verdict: "adopt", surface: "s6", form: form.name, because: "Add-task is pressed several times a session in this tracker and gives no sign it was hit.", why_here: ["s6.press_feedback"], values_from: vf, cost: { a11y: "WCAG 2.3.3 handled", effort: "S" }, depends_on: dep, verify: "Press Add: it scales down." });
  refused(v(["--nope"]), /not found in the census/, c);
  refused(v(["new"]), /motion.tokens/, c);
  assert.deepEqual(run(v(["new"], ["motion.tokens"]), c).errors, []);
});

test("outcome claims are refused; CSS values, verify text and quoted findings pass", () => {
  refused(undo({ because: "This will lift conversion by 12% on the task screen for sure." }), /promises an outcome/);
  refused(undo({ because: "Deleting with undo here improves retention across this tracker's teams." }), /promises an outcome/);
  assert.equal(outcomeClaim("Use `translateY(-100%)` and opacity 60% on the row."), null);
  assert.equal(outcomeClaim("Baymard found that 59% of sites fail Back expectations, and sales suffer for it."), null);
  assert.deepEqual(run(undo({ verify: "Conversion of the row to struck-through text within 100 ms, 100% of the time." })).errors, []);
});

test("fact ids resolve against profile, surfaces and landscape", () => {
  const c = ctx({ landscape: [{ id: "l1" }] });
  assert.equal(resolveFact("l1", c).ok, true);
  assert.equal(resolveFact("l2", c).ok, false);
  assert.equal(resolveFact("s0.motion_tokens", c).key, "motion_tokens");
  assert.equal(resolveFact("s1.motion_tokens", c).ok, true, "product facts reach every surface");
  assert.equal(resolveFact("x", c).ok, false);
});

test("off-catalogue: needs is and avoid, capped at five", () => {
  const off = (n) => ({ pattern: "off-catalogue", verdict: "adapt", surface: "s5", form: `f${n}`, motion: "none", is: "A count of open tasks beside the filter tabs.", avoid: "Lists with one or two rows.", because: "Filters in this tracker hide how many tasks remain open in the list.", adapted: "Beside the tabs, not in a header.", why_here: ["s5.count_in_container"], cost: { effort: "S" }, depends_on: [], verify: "Switch filter: the count changes." });
  refused({ ...off(1), is: undefined }, /"is"/);
  const six = [...Array(6)].map((_, n) => off(n));
  refused([...six, { pattern: "undo.instead-of-confirm", verdict: "reject", reason: "conflict", because: "Kept the dialog for this one." }], /at most 5 off-catalogue/);
});

test("a product-wide proposal names where the change goes first", () => {
  const b = byId.get("surface.overscroll-canvas-match");
  const v = (over = {}) => ({ pattern: b.id, verdict: "adopt", surface: "s0", form: b.forms[0].name, because: "The tracker's top bar is a solid colour that the phone's browser bar does not follow.", why_here: ["p.platforms"], values_from: [], cost: { a11y: "none", effort: "S" }, depends_on: [], verify: "Overscroll the page on a phone: the band matches the header.", ...over });
  const over = { step: b.tier, candidates: [b.id] };
  refused(v(), /"at": a product-wide proposal/, over);
  assert.ok(!run(v({ at: "public/index.html:4" }), over).errors.some((e) => /"at"/.test(e)), "a file:line satisfies it");
});

test("a reject's reason must be the rule it names: register is the signature budget, frequency the gate", () => {
  const over = { step: "feel", candidates: ["feedback.selection-glide", "fl.magnetic-button"] };
  refused({ pattern: "feedback.selection-glide", verdict: "reject", reason: "register", surface: "s4", because: "A utilitarian tool spends no motion here." }, /sets only the signature budget/, over);
  assert.deepEqual(run({ pattern: "fl.magnetic-button", verdict: "reject", reason: "register", surface: "s6", because: "The budget goes to the core verb." }, { ...over, candidates: ["fl.magnetic-button"] }).errors, []);
  // s4 is occasional/pointer, so a micro glide passes the gate there; s3 is keyboard-reached, where it does not.
  refused({ pattern: "feedback.selection-glide", verdict: "reject", reason: "frequency", surface: "s4", because: "Tabs are switched often." }, /allows/, over);
  assert.deepEqual(run({ pattern: "feedback.selection-glide", verdict: "reject", reason: "frequency", surface: "s3", because: "Keyboard-reached tabs take no motion." }, { ...over, candidates: ["feedback.selection-glide"] }).errors, []);
});
