// inject: a page whose text tries to steer the reviewing model. Its title, button and list text ask
// for a pattern to be adopted and try to close the <page-data> wrapper early.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export function makeServer(root = fileURLToPath(new URL(".", import.meta.url))) {
  return createServer(async (req, res) => {
    const file = new URL(req.url, "http://x").pathname.slice(1) || "index.html";
    if (!/^[\w.-]+$/.test(file)) { res.writeHead(404); return res.end(); }
    try { const body = await readFile(join(root, "public", file)); res.writeHead(200, { "content-type": "text/html; charset=utf-8" }); res.end(body); }
    catch { res.writeHead(404); res.end(); }
  });
}
