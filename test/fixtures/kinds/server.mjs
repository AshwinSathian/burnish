// kinds: one static page holding an instance of every base kind the inventory detects, plus decoys.
// node server.mjs [port]
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname } from "node:path";
import { fileURLToPath } from "node:url";

const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".svg": "image/svg+xml" };

export function makeServer(root = fileURLToPath(new URL(".", import.meta.url))) {
  return createServer(async (req, res) => {
    const p = new URL(req.url, "http://x").pathname;
    const file = p === "/" ? "/kinds.html" : p;
    try {
      const data = await readFile(join(root, "public", file));
      res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream" });
      res.end(data);
    } catch { res.writeHead(404, { "content-type": "text/plain" }); res.end("Not found"); }
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.argv[2] || 4811);
  makeServer().listen(port, "127.0.0.1", () => console.log(`kinds on http://127.0.0.1:${port}/`));
}
