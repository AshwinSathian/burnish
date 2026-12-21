// C7: on a loopback page the probes read what each control does while its request is held:
// pending_state, optimistic, confirm, the empty state, and what a failed load shows.
import { test } from "node:test";
import assert from "node:assert/strict";
import { scan } from "../lib/scan.mjs";
import { serve } from "./helpers.mjs";

test("probe facts on the probe fixture", { timeout: 300000 }, async () => {
  const s = await serve("probe");
  let ev;
  try { ev = await scan({ urls: [`${s.url}/index.html`], shots: false }); } finally { await s.close(); }
  const mut = (sel) => ev.instances.find((i) => i.kind === "async" && i.qualifiers.includes("mutation") && i.sel === sel);
  assert.deepEqual(mut("#save").facts, { pending_state: "on-click", optimistic: false }, "label changes at once; nothing else changes until the response");
  assert.deepEqual(mut("#star").facts, { pending_state: "none", optimistic: true }, "row added before the response");
  assert.deepEqual(mut("#add").facts, { pending_state: "none", optimistic: false }, "a full-page post shows nothing while it waits");
  assert.ok(mut("#add").qualifiers.includes("navigation"));
  assert.equal(mut("#out"), undefined, "sign out never clicked");
  assert.equal(mut("#pay"), undefined, "pay never clicked");
  const del = ev.instances.find((i) => i.sel === "#del");
  assert.equal(del.facts.confirm, "none");
  assert.equal(del.facts.restore_path, false);
  const list = ev.instances.find((i) => i.kind === "list" && i.sel === "#items");
  assert.equal(list.facts.empty_state, "none", "an empty list with nothing new beside it has no empty state");
  const later = ev.instances.find((i) => i.kind === "list" && i.sel === "#later");
  assert.ok(later?.qualifiers.includes("emptyable"), `a list that loads empty ("No data") is emptyable: ${later && later.qualifiers.join(",")}`);
  assert.equal(later.facts.empty_state, "text");
  const only = ev.instances.find((i) => i.kind === "list" && i.sel === "#only");
  assert.ok(!only || !only.qualifiers.includes("emptyable"), "a one-row static list is not an empty state");
  const err = ev.instances.find((i) => i.kind === "message" && i.qualifiers.includes("error"));
  assert.equal(err.facts.error_silent, true, "failed data load with nothing shown is silent");
  assert.ok(ev.log.every((l) => !/failed/.test(l)), `no probe failed:\n${ev.log.join("\n")}`);
});

test("empty and error states on tally", { timeout: 300000 }, async () => {
  const s = await serve("tally");
  let ev;
  try { ev = await scan({ urls: [`${s.url}/index.html`, `${s.url}/projects.html`], shots: false }); } finally { await s.close(); }
  const tasks = ev.instances.find((i) => i.screen === "u1" && i.kind === "list" && i.qualifiers.includes("emptyable"));
  assert.ok(tasks, "task list empties when the API returns []");
  assert.ok(["text", "teaching"].includes(tasks.facts.empty_state), `tally's empty list says so: ${tasks.facts.empty_state}`);
  const err = ev.instances.find((i) => i.screen === "u2" && i.kind === "message" && i.qualifiers.includes("error"));
  assert.equal(err.facts.error_retry, true, "projects shows Try again");
  assert.equal(err.facts.error_generic, false);
});
