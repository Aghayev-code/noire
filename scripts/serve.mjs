// Serves build/client the way a static host does, including the 404 page.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../build/client/", import.meta.url));
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".avif": "image/avif", ".webp": "image/webp", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".txt": "text/plain", ".xml": "application/xml" };
const base = process.env.SITE_BASE ?? "/";
const port = Number(process.env.PORT ?? 4173);

createServer(async (req, res) => {
  const { pathname } = new URL(req.url, "http://x");
  let path = join(root, normalize(decodeURIComponent(pathname.slice(base.length - 1))));
  try {
    if (!`${pathname}/`.startsWith(base)) throw new Error("outside the site");
    if ((await stat(path)).isDirectory()) path = join(path, "index.html");
    const body = await readFile(path);
    res.writeHead(200, { "content-type": types[extname(path)] ?? "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(404, { "content-type": types[".html"] }).end(await readFile(join(root, "404.html")));
  }
}).listen(port, () => console.log(`http://localhost:${port}`));
