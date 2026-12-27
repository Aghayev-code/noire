// Compares assets/source/ with assets/manifest.json. No dependencies.
// Usage: node scripts/check-images.mjs   Exit code 1 if anything is missing or unusable.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../assets/', import.meta.url);
const { project, assets } = JSON.parse(readFileSync(new URL('manifest.json', root), 'utf8'));
const expected = new Set(assets.map((a) => a.file));
let bad = 0;

for (const { file, ratio } of assets) {
  const url = new URL(`source/${file}`, root);
  let note;
  if (!existsSync(url)) note = 'MISSING';
  else {
    const buf = readFileSync(url);
    if (buf.length < 24 || buf.toString('latin1', 1, 4) !== 'PNG') note = 'NOT A PNG';
    else {
      const w = buf.readUInt32BE(16);
      const h = buf.readUInt32BE(20);
      const [rw, rh] = ratio.split(':').map(Number);
      const crop = 1 - Math.min(w / h / (rw / rh), rw / rh / (w / h));
      const warnings = [];
      if (crop > 0.01) warnings.push(`needs ${Math.round(crop * 100)}% crop to ${ratio}`);
      const min = ratio === '16:9' ? 2400 : 1200;
      if (w < min && !(ratio === '2:3' && w >= 1000)) warnings.push(`only ${w}px wide, may look soft`);
      console.log(`${warnings.length ? 'WARN' : 'OK  '}  ${file}  ${w}x${h}  ${warnings.join('; ')}`);
      continue;
    }
  }
  bad++;
  console.log(`FAIL  ${file}  ${note}`);
}
for (const f of readdirSync(fileURLToPath(new URL('source/', root))))
  if (!f.startsWith('.') && !expected.has(f)) console.log(`WARN  ${f}  not in the manifest, check the filename`);

console.log(`\n${project}: ${assets.length - bad} of ${assets.length} images ready.`);
process.exitCode = bad ? 1 : 0;
