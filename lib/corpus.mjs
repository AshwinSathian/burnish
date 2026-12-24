// burnish corpus check / add. check validates every block, fetches each source URL (cached for a
// week in ~/.config/burnish/sources.json), and can hold the catalogue to the seed index.
import { readFileSync, writeFileSync, existsSync, mkdirSync, appendFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { homedir } from "node:os";
import { loadCatalogue, parseBlocks, layerDirs, ROOT } from "./patterns.mjs";

const UA = "burnish-corpus-check (+https://github.com/AshwinSathian/burnish)";
const cacheFile = () => join(process.env.BURNISH_HOME || join(homedir(), ".config", "burnish"), "sources.json");
const WEEK = 7 * 864e5;

// ok: reachable. refused: the server answered but turned a robot away (401, 403, 429, 5xx) — the URL
// exists. dead: DNS failure, 404 or 410.
export async function probeUrl(url, timeout = 12000) {
  for (const method of ["HEAD", "GET"]) {
    try {
      const r = await fetch(url, { method, redirect: "follow", headers: { "user-agent": UA }, signal: AbortSignal.timeout(timeout) });
      if (r.ok) return "ok";
      if (r.status === 404 || r.status === 410) { if (method === "GET") return "dead"; continue; }
      if (method === "HEAD") continue;
      return "refused";
    } catch (e) { if (method === "GET") return /abort|timeout/i.test(String(e)) ? "refused" : "dead"; }
  }
  return "dead";
}

export async function checkUrls(urls, { concurrency = 8 } = {}) {
  const cache = existsSync(cacheFile()) ? JSON.parse(readFileSync(cacheFile(), "utf8")) : {};
  const out = {}, todo = [...new Set(urls)].filter((u) => {
    const c = cache[u];
    if (c && Date.now() - c.at < WEEK && c.status !== "dead") { out[u] = c.status; return false; }
    return true;
  });
  await Promise.all(Array.from({ length: concurrency }, async () => {
    while (todo.length) { const u = todo.shift(); out[u] = await probeUrl(u); cache[u] = { status: out[u], at: Date.now() }; }
  }));
  mkdirSync(dirname(cacheFile()), { recursive: true });
  writeFileSync(cacheFile(), JSON.stringify(cache, null, 1));
  return out;
}

// Rows of the seed index: [{id, file, rel, tier, p}].
export function seedRows(path) {
  const rows = []; let file = null;
  for (const l of readFileSync(path, "utf8").split("\n")) {
    const h = /^## (\S+?)(\.md)? /.exec(l);
    if (h) file = h[1].replace(/\.md$/, "") === "typography" ? "typography" : h[1].replace(/\.md$/, "");
    const m = /^\| `([^`]+)` \|/.exec(l);
    if (m) { const c = l.split("|").map((x) => x.trim()); rows.push({ id: m[1], file, rel: c[c.length - 2], p: c.includes("P1") ? "P1" : "P2" }); }
  }
  return rows;
}

export async function corpusCheck({ files, requireSeed, maxUnverified, maxPacket, offline = !!process.env.BURNISH_OFFLINE, dirs } = {}) {
  const { byId, errors } = loadCatalogue({ dirs: dirs || layerDirs().slice(0, 1) });
  const want = files ? new Set(files) : null;
  const blocks = [...byId.values()].filter((b) => !want || want.has(b.file.replace(/^patterns\//, "").replace(/\.md$/, "")));
  const errs = errors.filter((e) => !want || [...want].some((f) => e.startsWith(`patterns/${f}.md`)));
  const notes = [];
  if (requireSeed) {
    for (const r of seedRows(requireSeed)) {
      if (r.rel !== "1.0" || (want && !want.has(r.file))) continue;
      const b = byId.get(r.id);
      if (!b) errs.push(`seed: ${r.id} (${r.file}) has no block`);
      else if (r.p === "P1" && !b.p1) errs.push(`seed: ${r.id} is P1 in the seed index but its block says P2`);
    }
  }
  if (!offline) {
    const status = await checkUrls(blocks.flatMap((b) => b.urls));
    for (const b of blocks) for (const u of b.urls) {
      if (status[u] === "dead") errs.push(`${b.file}:${b.line}: ${b.id}: source does not resolve: ${u}`);
      if (status[u] === "refused") notes.push(`${b.id}: ${u} refused an automated fetch (exists, not re-read)`);
    }
  }
  const unv = blocks.filter((b) => b.unverified).length;
  if (maxUnverified !== undefined && blocks.length && (100 * unv) / blocks.length > maxUnverified)
    errs.push(`${unv} of ${blocks.length} blocks are Unverified (over ${maxUnverified}%)`);
  if (maxPacket) {
    const { packetSizes } = await import("./retrieve.mjs");
    for (const [where, n] of await packetSizes()) if (n > maxPacket) errs.push(`packet ${where} holds ${n} candidates (cap ${maxPacket})`);
  }
  return { ok: errs.length === 0, errors: errs, notes, count: blocks.length, unverified: unv };
}

// Validate a block file and append it to the user layer, or the project layer with project.
export function corpusAdd(file, { project, repo = process.cwd() } = {}) {
  const text = readFileSync(file, "utf8");
  const { blocks, errors } = parseBlocks(text, file);
  if (errors.length) return { ok: false, errors };
  if (!blocks.length) return { ok: false, errors: ["no ### block in the file"] };
  const dest = project ? join(repo, ".burnish", "patterns.md") : join(process.env.BURNISH_HOME || join(homedir(), ".config", "burnish"), "patterns", "mine.md");
  mkdirSync(dirname(dest), { recursive: true });
  const existing = existsSync(dest) ? parseBlocks(readFileSync(dest, "utf8"), dest).blocks.map((b) => b.id) : [];
  const dup = blocks.filter((b) => existing.includes(b.id)).map((b) => b.id);
  if (dup.length) return { ok: false, errors: [`already in ${dest}: ${dup.join(", ")}`] };
  appendFileSync(dest, (existing.length ? "\n" : "# My patterns\n\n") + text.trim() + "\n");
  return { ok: true, dest, ids: blocks.map((b) => b.id) };
}

export const SEED = join(ROOT, "docs", "plans", "burnish-1", "research", "04-seed-index.md");
