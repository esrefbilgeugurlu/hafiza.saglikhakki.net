import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public", "data");

function stripReviewNote(value) {
  if (Array.isArray(value)) {
    return value.map(stripReviewNote);
  }
  if (value && typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if (k === "review_note") continue;
      out[k] = stripReviewNote(v);
    }
    return out;
  }
  return value;
}

fs.mkdirSync(OUT_DIR, { recursive: true });

for (const locale of ["tr", "en"]) {
  const read = (file) =>
    stripReviewNote(
      JSON.parse(fs.readFileSync(path.join(ROOT, "data", locale, file), "utf8"))
    );

  const bundle = {
    vakalar: read("vakalar.json"),
    nesneler: read("nesneler.json"),
    golgeArsiv: read("golge-arsiv.json"),
    etikCizelge: read("etik-cizelge.json"),
  };

  const outPath = path.join(OUT_DIR, `drawer-${locale}.json`);
  const json = JSON.stringify(bundle);
  fs.writeFileSync(outPath, json, "utf8");
  console.log(`Generated ${path.relative(ROOT, outPath)} (${json.length} bytes).`);
}
