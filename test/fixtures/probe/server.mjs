// probe: a page whose controls would cause harm if a probe let them through. The server records
// every request and every WebSocket upgrade, so a test can assert that no non-GET request, no
// sign-out and no payment ever reached it.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export function makeServer(root = fileURLToPath(new URL(".", import.meta.url))) {
  const requests = [];
  const srv = createServer(async (req, res) => {
    const path = new URL(req.url, "http://x").pathname;
    requests.push({ method: req.method, path });
    if (path === "/api/later") { res.writeHead(200, { "content-type": "application/json" }); return res.end("[]"); }
    if (path === "/api/items") { res.writeHead(200, { "content-type": "application/json" }); return res.end('["One","Two"]'); }
    const file = path === "/" ? "index.html" : path.slice(1);
    if (!/^[\w.-]+$/.test(file)) { res.writeHead(404); return res.end(); }
    try {
      const body = await readFile(join(root, "public", file));
      res.writeHead(200, { "content-type": file.endsWith(".js") ? "text/javascript" : "text/html; charset=utf-8" });
      res.end(body);
    } catch { res.writeHead(404); res.end(); }
  });
  srv.on("upgrade", (req, socket) => { requests.push({ method: "UPGRADE", path: req.url }); socket.destroy(); });
  srv.requests = requests;
  return srv;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) makeServer().listen(+(process.argv[2] || 4811), "127.0.0.1");
