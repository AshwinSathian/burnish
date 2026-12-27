#!/usr/bin/env node
// burnish CLI. Commands that need a browser import it lazily, so lookup, brief and corpus work without one.
import { parseArgs } from "node:util";
import { readFileSync } from "node:fs";
import { lookup, brief, blockText, LAWS, lawsNamed, lawText } from "../lib/patterns.mjs";
import { TRENDS } from "../lib/redteam.mjs";
import { corpusCheck, corpusAdd } from "../lib/corpus.mjs";

const VERSION = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version;
const HELP = `burnish ${VERSION}: find the UI upgrades that fit this product, judged one by one.

Usage:
  burnish review start <url>... [--source <repo>] [--crawl <n>] [--out <dir>] [--no-states] [--offline] [--storage <state.json>]
  burnish review start --source <repo>
  burnish review step <dir> --findings <file.json>
  burnish review refute <dir> [--verdicts <file.json>]
  burnish review report <dir>
  burnish lookup <id or words>
  burnish brief <surface kinds or words>
  burnish laws        the named laws, what each says and where it stops
  burnish tells       looks that read as a template when nothing in the product asks for them
  burnish scan <url or repo> [--json] [--storage <state.json>]
  burnish corpus check [--files a,b] [--require-seed <index.md>] [--max-unverified <pct>] [--max-packet <n>] [--offline]
  burnish corpus add <file.md> [--project]
  burnish mcp

Exit codes: 0 ok, 1 refused or failed, 2 usage error.`;

const die = (msg, code = 2) => { process.stderr.write(msg + "\n"); process.exit(code); };
const argv = process.argv.slice(2);
const { values: o, positionals: pos } = parseArgs({ args: argv, allowPositionals: true, strict: false, options: {
  help: { type: "boolean", short: "h" }, version: { type: "boolean" }, json: { type: "boolean" },
  source: { type: "string" }, crawl: { type: "string" }, out: { type: "string" }, "no-states": { type: "boolean" },
  offline: { type: "boolean" }, storage: { type: "string" }, findings: { type: "string" }, verdicts: { type: "string" },
  files: { type: "string" }, "require-seed": { type: "string" }, "max-unverified": { type: "string" }, "max-packet": { type: "string" },
  project: { type: "boolean" },
} });
if (o.version) { console.log(VERSION); process.exit(0); }
const [cmd, sub, ...rest] = pos;
if (o.help || !cmd) { console.log(HELP); process.exit(cmd || o.help ? 0 : 2); }

const out = (r) => console.log(typeof r === "string" ? r : JSON.stringify(r, null, 2));
try {
  if (cmd === "lookup") {
    const q = [sub, ...rest].filter(Boolean).join(" ");
    if (!q) die("lookup needs an id or words");
    const hits = lookup(q, { repo: process.cwd() }), laws = lawsNamed(q);
    if (!hits.length && !laws.length) die(`No pattern or law matches "${q}".`, 1);
    out([...laws.map(lawText), ...(hits.length === 1 ? [blockText(hits[0])] : hits.map((b) => `${b.id} · ${b.name} (${b.tier}, ${b.grade})`))].join(laws.length ? "\n\n" : "\n"));
  } else if (cmd === "laws") {
    out(LAWS.map(lawText).join("\n\n"));
  } else if (cmd === "tells") {
    out(TRENDS.map((t) => `- ${t.look}: ${t.why}`).join("\n"));
  } else if (cmd === "brief") {
    const q = [sub, ...rest].filter(Boolean).join(" ");
    if (!q) die("brief needs surface kinds or words");
    const hits = brief(q, { repo: process.cwd() });
    if (o.json) out(hits.map((b) => ({ id: b.id, name: b.name, tier: b.tier, grade: b.grade, is: b.fields.Is, avoid: b.fields.Avoid })));
    else out(hits.length ? hits.map((b) => `${b.id} · ${b.name} [${b.tier}, ${b.grade}]\n  ${b.fields.Is}\n  Avoid: ${b.fields.Avoid}`).join("\n") + `\n\nLooks to keep out unless something in this product asks for them (burnish tells prints why):\n${TRENDS.map((t) => `- ${t.look}`).join("\n")}` : `No pattern for "${q}".`);
  } else if (cmd === "corpus" && sub === "check") {
    const r = await corpusCheck({ files: o.files?.split(","), requireSeed: o["require-seed"], offline: o.offline || undefined,
      maxUnverified: o["max-unverified"] !== undefined ? Number(o["max-unverified"]) : undefined, maxPacket: o["max-packet"] && Number(o["max-packet"]) });
    for (const e of r.errors) console.log(`error: ${e}`);
    if (r.notes.length) console.log(`${r.notes.length} source(s) refused an automated fetch; they exist and were not re-read.`);
    console.log(`${r.count} blocks, ${r.unverified} unverified, ${r.errors.length} error(s).`);
    process.exit(r.ok ? 0 : 1);
  } else if (cmd === "corpus" && sub === "add") {
    if (!rest[0]) die("corpus add needs a file");
    const r = corpusAdd(rest[0], { project: o.project });
    if (!r.ok) { r.errors.forEach((e) => console.log(`error: ${e}`)); process.exit(1); }
    out(`Added ${r.ids.join(", ")} to ${r.dest}`);
  } else if (cmd === "scan") {
    const { scan } = await import("../lib/scan.mjs");
    const target = sub || o.source;
    if (!target) die("scan needs a url or a repo folder");
    const r = await scan(/^https?:/.test(target) ? { urls: [target], source: o.source, crawl: Number(o.crawl ?? 0), storage: o.storage } : { source: target });
    out(o.json ? r : (await import("../lib/review.mjs")).scanSummary(r));
  } else if (cmd === "review") {
    const rv = await import("../lib/review.mjs");
    if (sub === "start") {
      const urls = rest.filter((x) => /^(https?|file):/.test(x));
      if (!urls.length && !o.source) die("review start needs a url or --source <repo>");
      out((await rv.start({ urls, source: o.source, crawl: o.crawl !== undefined ? Number(o.crawl) : undefined, out: o.out, states: !o["no-states"], offline: o.offline, storage: o.storage })).text);
    } else if (sub === "step") {
      if (!rest[0] || !o.findings) die("review step needs <dir> --findings <file.json>");
      const r = await rv.step(rest[0], readFileSync(o.findings, "utf8"));
      out(r.text); process.exit(r.ok ? 0 : 1);
    } else if (sub === "refute") {
      if (!rest[0]) die("review refute needs <dir>");
      const r = rv.refute(rest[0], o.verdicts && readFileSync(o.verdicts, "utf8"));
      out(r.text); process.exit(r.ok ? 0 : 1);
    } else if (sub === "report") {
      if (!rest[0]) die("review report needs <dir>");
      const r = rv.report(rest[0]);
      out(r.text); process.exit(r.ok === false ? 1 : 0);
    } else die(HELP);
  } else if (cmd === "mcp") {
    (await import("../lib/mcp.mjs")).serve();
  } else die(HELP);
} catch (e) {
  if (e.code === "USAGE") die(e.message);
  die(`burnish: ${e.message}`, 1);
}
