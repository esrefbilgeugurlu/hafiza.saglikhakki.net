import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data/sitemap-lastmod.json");
const FALLBACK_LASTMOD = "2026-12-12T18:17:00.000Z";

if (!fs.existsSync(path.join(ROOT, ".git"))) {
  console.log("No .git directory detected; preserving committed data/sitemap-lastmod.json.");
  process.exit(0);
}

try {
  const shallow = execFileSync("git", ["rev-parse", "--is-shallow-repository"], {
    cwd: ROOT,
    encoding: "utf8",
  }).trim();
  if (shallow === "true") {
    console.log("Shallow git repository detected; preserving committed data/sitemap-lastmod.json.");
    process.exit(0);
  }
} catch {
  // Ignore and continue if git check fails
}

const ROUTE_FILES = {
  "": [
    "app/[locale]/page.tsx",
    "components/HomeHeroMedia.tsx",
    "components/HomeScrollytelling.tsx",
    "components/MainMessageManifesto.tsx",
    "data/tr/editoryal-metinler.json",
    "data/en/editoryal-metinler.json",
  ],
  "/nesneler": [
    "app/[locale]/nesneler/page.tsx",
    "components/ObjectsGallery.tsx",
    "components/ObjectIllustration.tsx",
    "data/tr/nesneler.json",
    "data/en/nesneler.json",
  ],
  "/golge-arsiv": [
    "app/[locale]/golge-arsiv/page.tsx",
    "components/ShadowArchiveView.tsx",
    "data/tr/golge-arsiv.json",
    "data/en/golge-arsiv.json",
  ],
  "/atlas": [
    "app/[locale]/atlas/page.tsx",
    "components/AtlasArchive.tsx",
    "components/AtlasGeoMap.tsx",
    "data/tr/vakalar.json",
    "data/en/vakalar.json",
  ],
  "/direnis": [
    "app/[locale]/direnis/page.tsx",
    "components/EthicsTimeline.tsx",
    "data/tr/etik-cizelge.json",
    "data/en/etik-cizelge.json",
  ],
  "/gelecek": [
    "app/[locale]/gelecek/page.tsx",
    "components/FutureGuideView.tsx",
    "data/tr/gelecek-rehber.json",
    "data/en/gelecek-rehber.json",
  ],
  "/metodoloji": [
    "app/[locale]/metodoloji/page.tsx",
    "components/MethodologyView.tsx",
    "data/tr/birincil-belgeler.json",
    "data/en/birincil-belgeler.json",
    "data/tr/editoryal-metinler.json",
    "data/en/editoryal-metinler.json",
    "data/tr/etik-cizelge.json",
    "data/en/etik-cizelge.json",
    "data/tr/vakalar.json",
    "data/en/vakalar.json",
  ],
  "/sunum": [
    "app/[locale]/sunum/page.tsx",
    "components/PresentationDeckView.tsx",
    "data/tr/sunum.json",
    "data/en/sunum.json",
  ],
  "/gizlilik": [
    "app/[locale]/gizlilik/page.tsx",
    "data/site-config.json",
  ],
};

function latestIsoForFiles(files) {
  let latestMs = 0;

  try {
    const dirtyOut = execFileSync("git", ["status", "--porcelain", "--", ...files], {
      cwd: ROOT,
      encoding: "utf8",
    }).trim();
    if (dirtyOut) {
      for (const rel of files) {
        const abs = path.join(ROOT, rel);
        if (fs.existsSync(abs)) {
          const mtime = fs.statSync(abs).mtimeMs;
          if (mtime > latestMs) latestMs = mtime;
        }
      }
    }
  } catch {
    // ignore git status errors and fall back to git log
  }

  try {
    const iso = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...files], {
      cwd: ROOT,
      encoding: "utf8",
    }).trim();
    if (iso) {
      const parsed = Date.parse(iso);
      if (!Number.isNaN(parsed) && parsed > latestMs) {
        latestMs = parsed;
      }
    }
  } catch {
    // fallback handled below
  }

  if (latestMs > 0) {
    return new Date(latestMs).toISOString();
  }
  return FALLBACK_LASTMOD;
}

const routes = {};
for (const [route, files] of Object.entries(ROUTE_FILES)) {
  routes[route] = latestIsoForFiles(files);
}

const caseDefault = latestIsoForFiles([
  "app/[locale]/atlas/[id]/page.tsx",
  "components/CaseDrawer.tsx",
  "data/tr/vakalar.json",
  "data/en/vakalar.json",
  "data/tr/birincil-belgeler.json",
  "data/en/birincil-belgeler.json",
]);

const trVakalar = JSON.parse(fs.readFileSync(path.join(ROOT, "data/tr/vakalar.json"), "utf8"));
const trDocs = JSON.parse(fs.readFileSync(path.join(ROOT, "data/tr/birincil-belgeler.json"), "utf8"));
const docsByCase = new Map();
for (const doc of trDocs) {
  if (!doc.bagli_vaka_id) continue;
  const arr = docsByCase.get(doc.bagli_vaka_id) ?? [];
  if (doc.faksimile?.src) {
    arr.push(path.join("public", doc.faksimile.src.replace(/^\//, "")));
  }
  docsByCase.set(doc.bagli_vaka_id, arr);
}

const cases = {};
for (const vaka of trVakalar) {
  const extraFiles = docsByCase.get(vaka.id) ?? [];
  if (extraFiles.length > 0) {
    const extraTs = latestIsoForFiles(extraFiles);
    cases[vaka.id] = Date.parse(extraTs) > Date.parse(caseDefault) ? extraTs : caseDefault;
  } else {
    cases[vaka.id] = caseDefault;
  }
}

const output = {
  fallback: FALLBACK_LASTMOD,
  caseDefault,
  routes,
  cases,
};

fs.writeFileSync(OUT_PATH, `${JSON.stringify(output, null, 2)}\n`, "utf8");
console.log(
  `Generated data/sitemap-lastmod.json (${Object.keys(routes).length} routes, ${Object.keys(cases).length} cases).`
);
