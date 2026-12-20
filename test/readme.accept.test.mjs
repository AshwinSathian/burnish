// C34: every command the README documents parses (runs with --help and exits 0), and every command
// the CLI's help lists appears in the README.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const BIN = `${ROOT}bin/burnish.mjs`;
const readme = readFileSync(`${ROOT}README.md`, "utf8");
const run = (args) => execFileSync(process.execPath, [BIN, ...args], { encoding: "utf8" });

const documented = [...readme.matchAll(/(?:^|`)(?:npx -y burnish-ui|burnish) ((?:review \w+|corpus \w+|\w+))/gm)].map((m) => m[1]);

test("README commands parse", () => {
  assert.ok(documented.length >= 8, `found ${documented.length} commands`);
  for (const c of new Set(documented)) assert.doesNotThrow(() => run([...c.split(" "), "--help"]), c);
});

test("every CLI command is documented", () => {
  const help = run(["--help"]);
  for (const [, c] of help.matchAll(/^ {2}burnish ((?:review \w+|corpus \w+|\w+))/gm)) assert.ok(documented.includes(c), `${c} is in the README`);
});
