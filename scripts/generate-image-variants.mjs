// Generates responsive WebP variants for every raster image in public/archive-media
// and writes data/image-variants.json (src -> srcset candidates).
//
// Usage: npm run images
//   - Run after adding or replacing an archival image, then commit the new files.
//   - Originals are never modified; zoom/lightbox views keep using them.
//   - Variants are only produced for widths strictly smaller than the original.
//   - The largest candidate always has the original's full width: a full-size
//     WebP copy for JPEG/PNG originals (same pixels, smaller file), or the
//     original itself when it is already WebP. Large or high-density screens
//     therefore still receive full resolution.
//
// verify-parity.mjs (G60) fails if an image is missing from the manifest or a
// listed variant file does not exist.

import fs from "node:fs";
import path from "node:path";

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.error(
    "sharp is not installed. It ships as an optional dependency of next; run `npm ci` on Linux/macOS and retry."
  );
  process.exit(1);
}

const ROOT = process.cwd();
const MEDIA_DIR = path.join(ROOT, "public", "archive-media");
const OUT_DIR = path.join(MEDIA_DIR, "w");
const MANIFEST = path.join(ROOT, "data", "image-variants.json");
const WIDTHS = [320, 640, 960];
const QUALITY = 76;
const RASTER = /\.(jpe?g|png|webp)$/i;

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (full === OUT_DIR) continue;
      out.push(...walk(full));
    } else if (RASTER.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

const files = walk(MEDIA_DIR).sort();
const manifest = {};
let written = 0;
let reused = 0;

for (const file of files) {
  const rel = path.relative(MEDIA_DIR, file).split(path.sep).join("/");
  const src = `/archive-media/${rel}`;
  const meta = await sharp(file).metadata();
  const width = meta.width;
  const height = meta.height;
  if (!width || !height) continue;

  const base = rel.replace(RASTER, "");
  const candidates = [];
  for (const w of WIDTHS) {
    if (w >= width) continue;
    const outRel = `w/${base}-${w}.webp`;
    const outPath = path.join(MEDIA_DIR, outRel);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    const srcStat = fs.statSync(file);
    const fresh =
      fs.existsSync(outPath) && fs.statSync(outPath).mtimeMs >= srcStat.mtimeMs;
    if (!fresh) {
      await sharp(file)
        .rotate()
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: QUALITY, effort: 6 })
        .toFile(outPath);
      written++;
    } else {
      reused++;
    }
    candidates.push({ w, src: `/archive-media/${outRel}` });
  }
  if (/\.webp$/i.test(rel)) {
    candidates.push({ w: width, src });
  } else {
    const fullRel = `w/${base}-full.webp`;
    const fullPath = path.join(MEDIA_DIR, fullRel);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    const fresh =
      fs.existsSync(fullPath) && fs.statSync(fullPath).mtimeMs >= fs.statSync(file).mtimeMs;
    if (!fresh) {
      await sharp(file).rotate().webp({ quality: QUALITY, effort: 6 }).toFile(fullPath);
      written++;
    } else {
      reused++;
    }
    // Keep the original only if the WebP copy is not actually smaller.
    const smaller = fs.statSync(fullPath).size < fs.statSync(file).size;
    candidates.push({ w: width, src: smaller ? `/archive-media/${fullRel}` : src });
  }
  manifest[src] = candidates;
}

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(
  `Image variants: ${files.length} originals, ${written} written, ${reused} up to date → ${path.relative(ROOT, MANIFEST)}`
);
