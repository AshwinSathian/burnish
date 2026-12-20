// Browser helpers copied from loupe's lib/runner.mjs (evaluator, watchNetwork, quiet). Divergence:
// none in behaviour; the measuring runners loupe also holds here are not needed.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const SKILL_DIR = fileURLToPath(new URL("..", import.meta.url));
export const source = (name) => readFileSync(`${SKILL_DIR}scripts/${name}`, "utf8");

// Chromium: evaluate in an isolated world, so a page that wraps getComputedStyle cannot change a
// measurement. Elsewhere: page.evaluate.
export async function evaluator(page) {
  let cdp = null;
  try { cdp = await page.context().newCDPSession(page); } catch { /* not Chromium */ }
  if (!cdp) return { ev: (fn, arg) => page.evaluate(fn, arg), close: async () => {}, isolated: false };
  const ev = async (fn, arg) => {
    const expression = typeof fn === "function" ? `(${fn})(${arg === undefined ? "" : JSON.stringify(arg)})` : fn;
    const { frameTree } = await cdp.send("Page.getFrameTree");
    const { executionContextId } = await cdp.send("Page.createIsolatedWorld", { frameId: frameTree.frame.id, worldName: "burnish" });
    const r = await cdp.send("Runtime.evaluate", { expression, contextId: executionContextId, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception?.description || r.exceptionDetails.text).split("\n")[0]);
    return r.result.value;
  };
  return { ev, close: () => cdp.detach().catch(() => {}), isolated: true };
}

// Requests of one page, for quiet(). A request open for more than 2 s no longer counts as pending.
export function watchNetwork(page) {
  const open = new Map();
  let last = Date.now();
  page.on("request", (r) => { open.set(r, Date.now()); last = Date.now(); });
  const done = (r) => { open.delete(r); last = Date.now(); };
  page.on("requestfinished", done);
  page.on("requestfailed", done);
  return { busy: (ms) => Date.now() - last < ms || [...open.values()].some((t) => Date.now() - t < 2000) };
}

// Wait until the DOM has had no mutation for quietMs and the network is idle the same way; at most maxMs.
export async function quiet(page, ev, { quietMs = 400, maxMs = 5000, network } = {}) {
  const end = Date.now() + maxMs;
  for (;;) {
    const left = end - Date.now();
    if (left <= 0) break;
    await ev(({ q, left }) => new Promise((done) => {
      let t;
      const finish = () => { mo.disconnect(); clearTimeout(t); clearTimeout(cap); done(); };
      const mo = new MutationObserver(() => { clearTimeout(t); t = setTimeout(finish, q); });
      const cap = setTimeout(finish, left);
      mo.observe(document, { subtree: true, childList: true, attributes: true, characterData: true });
      t = setTimeout(finish, q);
    }), { q: quietMs, left });
    if (!network || !network.busy(quietMs)) break;
    await new Promise((d) => setTimeout(d, 100));
  }
  await ev(() => document.fonts && document.fonts.ready.then(() => true));
}
