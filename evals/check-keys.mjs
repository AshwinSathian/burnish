import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { buildCase, keyOf } from "./build-case.mjs";
// Checks every entry of an answer key against a fresh scan: the pattern exists, its form exists,
// `at` names a scanned instance, and a P1 opportunity reads absent. node evals/check-keys.mjs counter cabin
const R = fileURLToPath(new URL("..", import.meta.url));
let failed = 0;
const { loadCatalogue } = await import(join(R, "lib/patterns.mjs"));
const { scan } = await import(join(R, "lib/scan.mjs"));
const { byId } = loadCatalogue({});
for (const fx of process.argv.slice(2)) {
  const key = keyOf(fx);
  const dir = buildCase(fx, join(mkdtempSync(join(tmpdir(), "burnish-key-")), fx));
  const { makeServer } = await import(join(dir, "server.mjs"));
  const srv = makeServer(dir); await new Promise((d) => srv.listen(0, "127.0.0.1", d));
  const base = `http://127.0.0.1:${srv.address().port}`;
  const evs = new Map();
  const scanOf = (screen) => scan({ urls: [base + screen], catalogue: byId, shots: false });
  const rows = [...key.opportunities.map((x) => ({ ...x, t: "opp" })), ...key.decoys.map((x) => ({ ...x, t: "decoy" }))];
  for (const x of rows) {
    const b = byId.get(x.pattern);
    const lk = b ? "ok" : "MISSING";
    const formOk = !x.form || (b?.forms || []).some((f) => (f.name || f) === x.form);
    if (!evs.has(x.screen)) evs.set(x.screen, await scanOf(x.screen));
    const ev = evs.get(x.screen);
    const inst = [ev.s0, ...ev.instances].find((i) => i.kind === x.at.kind && (!x.at.q || i.qualifiers.includes(x.at.q)) && (!x.at.sel || i.sel === x.at.sel));
    const pres = inst && ev.presence.find((p) => p.pattern === x.pattern && p.instance === inst.id);
    const retrieved = inst && b.surfaces.some((s) => { const [k, q] = s.split("."); return k === inst.kind && (!q || inst.qualifiers.includes(q)); });
    const ok = lk === "ok" && formOk && inst && (x.t === "decoy" || !b.p1 || pres?.state === "absent");
    if (!ok) failed++;
    console.log(`${ok ? "ok  " : "FAIL"} ${fx} ${x.t.padEnd(5)} ${x.pattern.padEnd(32)} ${x.screen.padEnd(18)} inst=${inst ? `${inst.id} ${inst.kind}${inst.qualifiers.length ? "." + inst.qualifiers.join(".") : ""} ${inst.frequency}/${inst.trigger}` : "NONE"} P1=${b?.p1 ? "y" : "n"} presence=${pres?.state || "-"} surface-match=${retrieved ? "y" : "NO"}${x.form ? ` form=${formOk ? "ok" : "MISSING"}` : ""} lookup=${lk}`);
  }
  await new Promise((d) => srv.close(d));
}
process.exit(failed ? 1 : 0);
