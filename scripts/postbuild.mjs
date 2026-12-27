// Static hosts serve /404.html for unknown addresses.
import { copyFile, cp, readdir, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const dir = fileURLToPath(new URL("../build/client/", import.meta.url));

// With SITE_BASE the pages are written into a folder of that name; a host adds that folder itself.
const base = (process.env.SITE_BASE ?? "/").replace(/^\/|\/$/g, "");
if (base) {
  await cp(`${dir}${base}`, dir, { recursive: true, force: true });
  await rm(`${dir}${base}`, { recursive: true });
}
await copyFile(`${dir}404/index.html`, `${dir}404.html`);

// GitHub Pages: serve the files as they are.
await writeFile(`${dir}.nojekyll`, "");

// A sitemap needs absolute addresses, so it is written only when the domain is known.
const site = process.env.VITE_SITE_URL?.replace(/\/$/, "");
if (site) {
  const menu = (await readdir(`${dir}menu`, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => `/menu/${d.name}`);
  const urls = ["/", "/menu", ...menu, "/our-story", "/contact"].map((p) => `<url><loc>${site}${p}</loc></url>`).join("");
  await writeFile(`${dir}sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
  await writeFile(`${dir}robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
}
