// C20: SKILL.md stays thin and its description cannot be mistaken for loupe's.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";

const skill = readFileSync(new URL("../SKILL.md", import.meta.url), "utf8");
const desc = /^description: (.*)$/m.exec(skill)[1];

test("under 8,000 bytes", () => assert.ok(statSync(new URL("../SKILL.md", import.meta.url)).size < 8000));
test("description names upgrades and roadmap, and says it is not for defects", () => {
  assert.match(desc, /upgrades/i);
  assert.match(desc, /roadmap/i);
  assert.match(desc, /Not for finding defects/);
  assert.match(desc, /loupe/);
  assert.ok(desc.length <= 1024, `description is ${desc.length} chars`);
});
test("names every MCP tool and CLI command it tells the model to use", async () => {
  const { serve } = await import("../lib/mcp.mjs");
  for (const t of ["review_start", "review_step", "review_refute", "review_report", "view_image", "lookup", "brief"]) assert.match(skill, new RegExp(t));
  assert.equal(typeof serve, "function");
});
test("plugin manifests carry the package version", () => {
  const v = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version;
  assert.equal(JSON.parse(readFileSync(new URL("../.claude-plugin/plugin.json", import.meta.url), "utf8")).version, v);
  assert.equal(JSON.parse(readFileSync(new URL("../.claude-plugin/marketplace.json", import.meta.url), "utf8")).plugins[0].version, v);
});
