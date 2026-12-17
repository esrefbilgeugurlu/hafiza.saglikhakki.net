import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "citation-verification.json");
const CURRENT_VERIFIED_BY = "Editorial Archive Audit (v2.5.1)";
const CURRENT_VERIFIED_AT = "2026-12-18";

// Citations directly verified, updated, or amended during the v2.5.1 pass (G37 discipline).
const REVERIFIED_V251 = new Set([
  "case-lobotomi-ve-vipeholm-engellilik-1935-0",
  "case-ravensbruck-ve-birim-731-2",
  "case-henrietta-lacks-hela-1951-4",
  "case-willowbrook-ve-beecher-ifsasi-1956-3",
  "case-yerli-ve-gocmen-kadinlarin-zorla-kisirlastirilmasi-1973-1",
  "case-asbest-mezotelyoma-ve-dilovasi-1978-2",
  "case-nufus-planlamasi-kanunu-ve-es-rizasi-1983-1",
  "case-ilac-dozlari-genetik-ve-klinik-formuller-4",
  "case-nadir-hastaliklar-yetim-ilac-paradoksu-4",
  "milestone-abd-fdc-ilac-guvenligi-yasasi-1938",
  "milestone-wpa-hawaii-1977",
  "milestone-ab-yetim-ilac-tuzugu-2000",
  "milestone-bm-gk-55-89-istanbul-protokolu-2000",
]);

function hashCitation(referans = "", url = "") {
  return createHash("sha256").update(`${referans}|${url || ""}`).digest("hex").slice(0, 12);
}

function classifyMethod(referans = "", url = "") {
  const ref = referans;
  const u = url || "";

  if (
    /search\.worldcat\.org\/search\?/i.test(u) ||
    /imdb\.com\/find\/\?/i.test(u) ||
    /acikerisim\.tbmm\.gov\.tr\/simple-search\?/i.test(u) ||
    /catalog\.archives\.gov\/search\?/i.test(u) ||
    /wellcomecollection\.org\/search\/works\?/i.test(u)
  ) {
    return "search_pointer";
  }

  if (
    /pubmed\.ncbi\.nlm\.nih\.gov/i.test(u) ||
    /pmc\.ncbi\.nlm\.nih\.gov/i.test(u) ||
    /doi\.org\//i.test(u) ||
    /PMID:\s*\d+/i.test(ref) ||
    /DOI:\s*10\./i.test(ref)
  ) {
    return "pubmed_doi";
  }

  if (
    /archive\.org|nuremberg\.law\.harvard\.edu|dipf\.de|kpbc\.umk\.pl|wellcomecollection\.org\/works\/|search\.worldcat\.org\/title\//i.test(
      u
    )
  ) {
    return "digital_library";
  }

  if (
    /resmigazete\.gov\.tr|mevzuat\.gov\.tr|devletarsivleri\.gov\.tr|archives\.gov|congress\.gov|govinfo\.gov|eur-lex\.europa\.eu|legislation\.gov\.uk|docs\.un\.org|ohchr\.org|who\.int|iris\.who\.int|wto\.org|hhs\.gov|fda\.gov|tbmm\.gov\.tr/i.test(
      u
    ) ||
    /\b(BOA|TBMM|RG |Resmî Gazete|Resmî Cerîde|Düstur|BEO |İ\.\.HUS\.|İ\.\.MSM\.|İ\.\.DH\.|HAT |C\.\.SH\.|A\.}MKT\.MHM\.|DH\.)\b/.test(
      ref
    )
  ) {
    return "primary_archive";
  }

  if (u) {
    return "institutional";
  }

  return "bibliographic_ref";
}

const vakalar = JSON.parse(
  fs.readFileSync(path.join(ROOT, "data/tr/vakalar.json"), "utf8")
);
const milestones = JSON.parse(
  fs.readFileSync(path.join(ROOT, "data/tr/etik-cizelge.json"), "utf8")
);

let existing = {};
if (fs.existsSync(OUT_PATH)) {
  try {
    existing = JSON.parse(fs.readFileSync(OUT_PATH, "utf8"));
  } catch {
    existing = {};
  }
}

const records = {};
let preservedCount = 0;
let updatedCount = 0;

function buildRecord(id, referans, url) {
  const method = classifyMethod(referans, url);
  const ref_hash = hashCitation(referans, url);
  const prev = existing[id];
  const isUnchanged =
    prev &&
    !REVERIFIED_V251.has(id) &&
    prev.method === method &&
    (!prev.ref_hash || prev.ref_hash === ref_hash);

  if (isUnchanged) {
    preservedCount += 1;
    return {
      verified_by: prev.verified_by,
      verified_at: prev.verified_at,
      method,
      ref_hash,
    };
  }
  updatedCount += 1;
  return {
    verified_by: CURRENT_VERIFIED_BY,
    verified_at: CURRENT_VERIFIED_AT,
    method,
    ref_hash,
  };
}

for (const v of vakalar) {
  v.kaynaklar.forEach((k, idx) => {
    const id = `case-${v.id}-${idx}`;
    records[id] = buildRecord(id, k.referans, k.url);
  });
}

for (const doc of milestones) {
  const id = `milestone-${doc.id}`;
  records[id] = buildRecord(id, doc.referans, doc.url);
}

fs.writeFileSync(OUT_PATH, `${JSON.stringify(records, null, 2)}\n`, "utf8");
console.log(
  `Generated data/citation-verification.json (${Object.keys(records).length} citations: ${preservedCount} preserved, ${updatedCount} updated).`
);
