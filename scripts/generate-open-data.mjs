import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public", "open-data");
const BASE_URL = "https://hafiza.saglikhakki.net";

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, relPath), "utf8"));
}

function csvCell(val) {
  const s = String(val ?? "").replace(/\r?\n/g, " ");
  return `"${s.replace(/"/g, '""')}"`;
}

function toCsv(headers, rows) {
  const lines = [headers.map(csvCell).join(",")];
  for (const row of rows) {
    lines.push(headers.map((h) => csvCell(row[h])).join(","));
  }
  return `\uFEFF${lines.join("\n")}\n`;
}

fs.mkdirSync(OUT_DIR, { recursive: true });

const verification = readJson("data/citation-verification.json");
const trCases = readJson("data/tr/vakalar.json");
const enCases = readJson("data/en/vakalar.json");
const trMilestones = readJson("data/tr/etik-cizelge.json");
const enMilestones = readJson("data/en/etik-cizelge.json");

function writeLocalePackages(locale, cases, milestones, caseBaseName, sourceBaseName) {
  const caseRows = cases.map((v) => ({
    id: v.id,
    yil_siralama: v.yil_siralama,
    donem: v.donem,
    baslik: v.baslik,
    cografya: v.cografya,
    kapsam: v.kapsam,
    kanit_seviyesi: v.kanit_seviyesi,
    sensitivity: v.sensitivity,
    kaynak_sayisi: v.kaynaklar.length,
    ozet: v.ozet,
    url: `${BASE_URL}/${locale}/atlas/${v.id}`,
  }));

  fs.writeFileSync(
    path.join(OUT_DIR, `${caseBaseName}.json`),
    `${JSON.stringify(caseRows, null, 2)}\n`,
    "utf8"
  );
  fs.writeFileSync(
    path.join(OUT_DIR, `${caseBaseName}.csv`),
    toCsv(
      [
        "id",
        "yil_siralama",
        "donem",
        "baslik",
        "cografya",
        "kapsam",
        "kanit_seviyesi",
        "sensitivity",
        "kaynak_sayisi",
        "ozet",
        "url",
      ],
      caseRows
    ),
    "utf8"
  );

  const sourceRows = [];
  for (const v of cases) {
    v.kaynaklar.forEach((k, idx) => {
      const key = `case-${v.id}-${idx}`;
      const ver = verification[key] || {};
      sourceRows.push({
        key,
        kind: "case",
        linked_id: v.id,
        period: v.donem,
        tier_label: k.tur,
        referans: k.referans,
        url: k.url || "",
        verified_by: ver.verified_by || "",
        verified_at: ver.verified_at || "",
        method: ver.method || "",
      });
    });
  }
  for (const m of milestones) {
    const key = `milestone-${m.id}`;
    const ver = verification[key] || {};
    sourceRows.push({
      key,
      kind: "milestone",
      linked_id: m.id,
      period: m.donem_etiketi,
      tier_label: m.kategori,
      referans: m.referans,
      url: m.url || "",
      verified_by: ver.verified_by || "",
      verified_at: ver.verified_at || "",
      method: ver.method || "",
    });
  }

  fs.writeFileSync(
    path.join(OUT_DIR, `${sourceBaseName}.json`),
    `${JSON.stringify(sourceRows, null, 2)}\n`,
    "utf8"
  );
  fs.writeFileSync(
    path.join(OUT_DIR, `${sourceBaseName}.csv`),
    toCsv(
      [
        "key",
        "kind",
        "linked_id",
        "period",
        "tier_label",
        "referans",
        "url",
        "verified_by",
        "verified_at",
        "method",
      ],
      sourceRows
    ),
    "utf8"
  );

  return { cases: caseRows.length, sources: sourceRows.length };
}

const trStats = writeLocalePackages(
  "tr",
  trCases,
  trMilestones,
  "tibbin-hafizasi-vakalar-tr",
  "tibbin-hafizasi-kaynaklar-tr"
);
const enStats = writeLocalePackages(
  "en",
  enCases,
  enMilestones,
  "memory-of-medicine-dossiers-en",
  "memory-of-medicine-sources-en"
);

console.log(
  `Generated open-data CSV/JSON packages (TR: ${trStats.cases} cases / ${trStats.sources} sources; EN: ${enStats.cases} cases / ${enStats.sources} sources).`
);
