// Builds one eval case into a folder an arm can be pointed at, with nothing in it that names a
// pattern: node evals/build-case.mjs <tally|polished|counter|cabin|heldout|heldout2|heldout3|heldout4|heldout5|heldout6|heldout7|heldout8> <dest>
// tally applies the operators its key lists, in order, to one copy of the tally fixture.
import { cpSync, readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { readOperator, FIXTURES } from "./mutate.mjs";

const EVALS = fileURLToPath(new URL(".", import.meta.url));
// heldout, heldout2 and polished live under evals/ (their own folders); the rest are test fixtures.
export const CASES = { tally: "tally", polished: null, counter: "counter", cabin: "cabin", heldout: null, heldout2: null, heldout3: null, heldout4: null, heldout5: null, heldout6: null, heldout7: null, heldout8: null };
const OWN = new Set(["heldout", "heldout2", "heldout3", "heldout4", "heldout5", "heldout6", "heldout7", "heldout8"]);
export const keyOf = (c) => JSON.parse(readFileSync(OWN.has(c) ? join(EVALS, c, "key.json") : join(EVALS, "keys", `${c}.json`), "utf8"));

export function buildCase(name, dest) {
  if (!(name in CASES)) throw new Error(`unknown case ${name}; cases: ${Object.keys(CASES).join(", ")}`);
  dest = resolve(dest);
  if (existsSync(dest)) throw new Error(`${dest} exists`);
  mkdirSync(dest, { recursive: true });
  const src = CASES[name] ? join(FIXTURES, CASES[name]) : join(EVALS, name);
  cpSync(src, dest, { recursive: true, filter: (p) => !/(key\.json|BUILT\.md)$/.test(p) });
  if (name === "tally") {
    for (const o of keyOf("tally").opportunities) {
      for (const e of readOperator(o.pattern).edits) {
        const file = join(dest, e.file), text = readFileSync(file, "utf8");
        const n = text.split(e.find).length - 1;
        if (n === 0 || (n > 1 && !e.all)) throw new Error(`${o.pattern}: edit does not apply after the others (${n} matches in ${e.file})`);
        writeFileSync(file, e.all ? text.split(e.find).join(e.replace) : text.replace(e.find, () => e.replace));
      }
    }
  }
  return dest;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [name, dest] = process.argv.slice(2);
  if (!name || !dest) { console.error("usage: node evals/build-case.mjs <case> <dest>"); process.exit(2); }
  console.log(buildCase(name, dest));
}
