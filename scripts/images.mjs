// Turns assets/source/* into responsive AVIF and WebP in public/img,
// and writes app/data/images.json, which the Photo component reads.
// Images that have not been supplied yet are recorded with no widths.
import { existsSync } from "node:fs";
import { mkdir, readFile, readdir, rename, rm, stat, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = fileURLToPath(new URL("..", import.meta.url));
const { assets } = JSON.parse(await readFile(`${root}assets/manifest.json`, "utf8"));
const out = `${root}public/img`;
await mkdir(out, { recursive: true });
const wanted = new Set();

/** Encodes only when the original is newer. Written under a temporary name, so a stopped run leaves nothing half done. */
async function encode(file, source, make) {
  wanted.add(file);
  const target = `${out}/${file}`;
  if (existsSync(target) && (await stat(target)).mtimeMs > (await stat(source)).mtimeMs) return;
  await make().toFile(`${target}.part`);
  await rename(`${target}.part`, target);
}

const result = {};
for (const { file, ratio, title, alt } of assets) {
  const name = file.replace(/\.png$/, "");
  const [rw, rh] = ratio.split(":").map(Number);
  const source = `${root}assets/source/${file}`;
  const entry = { title, alt, ratio: `${rw} / ${rh}`, height: 0, widths: [] };
  if (existsSync(source)) {
    const meta = await sharp(source).metadata();
    const full = Math.floor(Math.min(meta.width, (meta.height * rw) / rh));
    const widths = [...new Set([480, 800, 1200, 1800, 2400].filter((w) => w < full).concat(Math.min(full, 2800)))];
    for (const w of widths) {
      const img = () => sharp(source).resize(w, Math.round((w * rh) / rw), { fit: "cover" });
      await encode(`${name}-${w}.avif`, source, () => img().avif({ quality: 58, effort: 2 }));
      await encode(`${name}-${w}.webp`, source, () => img().webp({ quality: 80 }));
    }
    entry.widths = widths;
    entry.height = Math.round((widths.at(-1) * rh) / rw);
  }
  result[name] = entry;
}
for (const f of await readdir(out)) if (!wanted.has(f)) await rm(`${out}/${f}`);

// Social card, cut from the hero.
const hero = `${root}assets/source/noire-hero-espresso-bar-morning-16x9.png`;
if (existsSync(hero)) await sharp(hero).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 82 }).toFile(`${root}public/social-card.jpg`);

await writeFile(`${root}app/data/images.json`, JSON.stringify(result, null, 2) + "\n");
const ready = Object.values(result).filter((r) => r.widths.length).length;
console.log(`${ready} of ${assets.length} images processed.`);
