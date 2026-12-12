import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const CHECK_SITEMAP = process.argv.includes("--check-sitemap");

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, relPath), "utf8"));
}

function main() {
  const tr = {
    vakalar: readJson("data/tr/vakalar.json"),
    nesneler: readJson("data/tr/nesneler.json"),
    golge: readJson("data/tr/golge-arsiv.json"),
    etik: readJson("data/tr/etik-cizelge.json"),
    belgeler: readJson("data/tr/birincil-belgeler.json"),
    sunum: readJson("data/tr/sunum.json"),
  };
  const en = {
    vakalar: readJson("data/en/vakalar.json"),
    nesneler: readJson("data/en/nesneler.json"),
    golge: readJson("data/en/golge-arsiv.json"),
    etik: readJson("data/en/etik-cizelge.json"),
    belgeler: readJson("data/en/birincil-belgeler.json"),
    sunum: readJson("data/en/sunum.json"),
  };

  assert.equal(tr.vakalar.length, 47, "TR cases count must be 47");
  assert.equal(en.vakalar.length, 47, "EN cases count must be 47");
  assert.deepEqual(
    tr.vakalar.map((v) => v.id),
    en.vakalar.map((v) => v.id),
    "TR and EN case IDs and ordering must match"
  );

  assert.equal(tr.nesneler.length, 9, "TR objects count must be 9");
  assert.equal(en.nesneler.length, 9, "EN objects count must be 9");

  assert.equal(tr.golge.ismi_geri_verilenler.length, 17, "TR reclaimed names must be 17");
  assert.equal(en.golge.ismi_geri_verilenler.length, 17, "EN reclaimed names must be 17");
  assert.equal(tr.golge.arsivsel_sessizlik.length, 11, "TR archival silence frames must be 11");
  assert.equal(en.golge.arsivsel_sessizlik.length, 11, "EN archival silence frames must be 11");

  assert.equal(tr.etik.length, 26, "TR ethics milestones must be 26");
  assert.equal(en.etik.length, 26, "EN ethics milestones must be 26");

  assert.equal(tr.belgeler.length, 12, "TR primary documents must be 12");
  assert.equal(en.belgeler.length, 12, "EN primary documents must be 12");

  const trCitations = tr.vakalar.reduce((sum, v) => sum + v.kaynaklar.length, 0);
  const enCitations = en.vakalar.reduce((sum, v) => sum + v.kaynaklar.length, 0);
  assert.equal(trCitations, enCitations, "TR and EN total case citations must match");
  assert.equal(trCitations, 138, `Expected 138 case citations, got ${trCitations}`);

  const trTiers = new Set(tr.vakalar.map((v) => v.kanit_seviyesi));
  const enTiers = new Set(en.vakalar.map((v) => v.kanit_seviyesi));
  assert.equal(trTiers.size, 5, "TR Atlas evidence tiers must stay strictly at 5");
  assert.equal(enTiers.size, 5, "EN Atlas evidence tiers must stay strictly at 5");

  for (const doc of [...tr.belgeler, ...en.belgeler]) {
    if (doc.faksimile?.src) {
      const abs = path.join(ROOT, "public", doc.faksimile.src.replace(/^\//, ""));
      assert.ok(fs.existsSync(abs), `Missing facsimile file: ${doc.faksimile.src}`);
    }
  }

  const cff = fs.readFileSync(path.join(ROOT, "CITATION.cff"), "utf8");
  assert.ok(
    cff.includes('doi: "10.5281/zenodo.25111011"'),
    "CITATION.cff must contain active Zenodo DOI 10.5281/zenodo.25111011"
  );

  assert.equal(tr.sunum.slaytlar.length, 20, "TR deck must contain 20 slides");
  assert.equal(en.sunum.slaytlar.length, 20, "EN deck must contain 20 slides");
  assert.ok(
    tr.sunum.slaytlar[19].vurgulu_metrikler.some((m) => m.includes("138")),
    "TR Slide 20 must reflect 138 sources"
  );
  assert.ok(
    en.sunum.slaytlar[19].vurgulu_metrikler.some((m) => m.includes("138")),
    "EN Slide 20 must reflect 138 sources"
  );

  if (CHECK_SITEMAP) {
    const sitemapCandidates = [
      path.join(ROOT, ".next/server/app/sitemap.xml.body"),
      path.join(ROOT, ".next/server/app/sitemap.xml/route.js"),
    ];
    const bodyPath = sitemapCandidates[0];
    if (fs.existsSync(bodyPath)) {
      const xml = fs.readFileSync(bodyPath, "utf8");
      const trLocs = (xml.match(/\/tr\/atlas\//g) || []).length;
      const enLocs = (xml.match(/\/en\/atlas\//g) || []).length;
      assert.ok(trLocs >= 47, `Expected >= 47 TR case URLs in sitemap, got ${trLocs}`);
      assert.ok(enLocs >= 47, `Expected >= 47 EN case URLs in sitemap, got ${enLocs}`);
    } else {
      assert.ok(
        fs.existsSync(sitemapCandidates[1]),
        "Expected compiled sitemap route in .next/server/app/sitemap.xml"
      );
    }
  }

  console.log(
    `Parity OK: ${tr.vakalar.length} cases, ${trCitations} citations (TR/EN), ${trTiers.size} evidence tiers, ${tr.nesneler.length} objects, ${tr.golge.ismi_geri_verilenler.length}+${tr.golge.arsivsel_sessizlik.length} shadows, ${tr.etik.length} milestones.`
  );
}

main();
