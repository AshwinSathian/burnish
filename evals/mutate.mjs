// Applies one operator (evals/operators/<pattern>.json) to a copy of its fixture. Each edit's find
// must occur exactly once unless the edit says all: true, so an operator that no longer fits its
// fixture fails loudly instead of silently changing nothing.
import { cpSync, readFileSync, writeFileSync, mkdtempSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";

export const EVALS = fileURLToPath(new URL(".", import.meta.url));
export const FIXTURES = join(EVALS, "..", "test", "fixtures");

export function readOperator(pattern) { return JSON.parse(readFileSync(join(EVALS, "operators", `${pattern}.json`), "utf8")); }

export function applyOperator(op, dest = mkdtempSync(join(tmpdir(), `burnish-${op.fixture}-`))) {
  cpSync(join(FIXTURES, op.fixture), dest, { recursive: true });
  for (const e of op.edits) {
    const file = join(dest, e.file);
    if (!existsSync(file)) throw new Error(`${op.pattern}: ${e.file} does not exist`);
    const text = readFileSync(file, "utf8");
    const n = text.split(e.find).length - 1;
    if (n === 0 || (n > 1 && !e.all)) throw new Error(`${op.pattern}: "${e.find.slice(0, 60)}" occurs ${n} times in ${e.file}`);
    writeFileSync(file, e.all ? text.split(e.find).join(e.replace) : text.replace(e.find, () => e.replace));
  }
  return dest;
}

export const sha256 = (s) => createHash("sha256").update(s).digest("hex");
