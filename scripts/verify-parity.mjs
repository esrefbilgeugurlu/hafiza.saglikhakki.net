import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const CHECK_SITEMAP = process.argv.includes("--check-sitemap");

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, relPath), "utf8"));
}

function classifySourceTier(tur) {
  const normalized = tur.toLocaleLowerCase("en-US");
  if (
    normalized.includes("yönlendirme") ||
    normalized.includes("pointer") ||
    normalized.includes("otobiyografi") ||
    normalized.includes("autobiography") ||
    normalized.includes("anma") ||
    normalized.includes("obituary") ||
    normalized.includes("görüş yazısı") ||
    normalized.includes("commentary")
  ) {
    return "other";
  }
  if (
    normalized.includes("birincil") ||
    normalized.includes("primary") ||
    normalized.includes("mevzuat") ||
    normalized.includes("legislation") ||
    normalized.includes("national law") ||
    normalized.includes("tutanak") ||
    normalized.includes("transcript") ||
    normalized.includes("mahkeme") ||
    normalized.includes("court") ||
    normalized.includes("komisyon") ||
    normalized.includes("commission") ||
    normalized.includes("kurum") ||
    normalized.includes("agency") ||
    normalized.includes("institutional") ||
    normalized.includes("statute") ||
    normalized.includes("declaration") ||
    normalized.includes("bildirge") ||
    normalized.includes("etik kod") ||
    normalized.includes("ethics code") ||
    normalized.includes("araştırma etiği") ||
    normalized.includes("research ethics") ||
    normalized.includes("biyoetik raporu") ||
    normalized.includes("bioethics report") ||
    normalized.includes("klinik standart") ||
    normalized.includes("clinical standard")
  ) {
    return "primary";
  }
  if (
    normalized.includes("hakemli") ||
    normalized.includes("peer") ||
    normalized.includes("akademik") ||
    normalized.includes("academic") ||
    normalized.includes("dergi yorumu") ||
    normalized.includes("journal comment") ||
    normalized.includes("nature comment")
  ) {
    return "academic";
  }
  return "other";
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

  assert.equal(tr.vakalar.length, 77, "TR cases count must be 77");
  assert.equal(en.vakalar.length, 77, "EN cases count must be 77");
  assert.deepEqual(
    tr.vakalar.map((v) => v.id),
    en.vakalar.map((v) => v.id),
    "TR and EN case IDs and ordering must match"
  );

  // Enforce exact 8-axis filter taxonomy parity (TR & EN)
  const trAxes = new Set(tr.vakalar.flatMap((v) => v.eksenler));
  const enAxes = new Set(en.vakalar.flatMap((v) => v.eksenler));
  assert.equal(trAxes.size, 8, `TR unique axes must be 8, got ${trAxes.size}: ${[...trAxes].join(", ")}`);
  assert.equal(enAxes.size, 8, `EN unique axes must be 8, got ${enAxes.size}: ${[...enAxes].join(", ")}`);

  const sortedTr = [...tr.vakalar].sort((a, b) => a.yil_siralama - b.yil_siralama);
  const sortedEn = [...en.vakalar].sort((a, b) => a.yil_siralama - b.yil_siralama);
  assert.deepEqual(
    sortedTr.map((v) => v.id),
    sortedEn.map((v) => v.id),
    "Sorted TR and EN case numbering sequence (#01/77..#77/77) must match identically"
  );

  // Permanent internal cross-link CI guard (zero broken bagli_vaka_id / bagli_vaka_idler 404s)
  const validCaseIds = new Set(tr.vakalar.map((v) => v.id));
  for (const [locLabel, gData, nData, bData, eData] of [
    ["TR", tr.golge, tr.nesneler, tr.belgeler, tr.etik],
    ["EN", en.golge, en.nesneler, en.belgeler, en.etik],
  ]) {
    for (const item of [...gData.ismi_geri_verilenler, ...gData.arsivsel_sessizlik]) {
      assert.ok(validCaseIds.has(item.bagli_vaka_id), `Broken cross-link in ${locLabel} golge-arsiv: ${item.id} -> ${item.bagli_vaka_id}`);
    }
    for (const item of nData) {
      assert.ok(validCaseIds.has(item.bagli_vaka_id), `Broken cross-link in ${locLabel} nesneler: ${item.id} -> ${item.bagli_vaka_id}`);
    }
    for (const item of bData) {
      assert.ok(validCaseIds.has(item.bagli_vaka_id), `Broken cross-link in ${locLabel} birincil-belgeler: ${item.id} -> ${item.bagli_vaka_id}`);
    }
    const validDocIds = new Set(bData.map((d) => d.id));
    for (const item of eData) {
      for (const cid of item.bagli_vaka_idler || []) {
        assert.ok(validCaseIds.has(cid), `Broken cross-link in ${locLabel} etik-cizelge: ${item.id} -> ${cid}`);
      }
      if (item.birincil_belge_id) {
        assert.ok(validDocIds.has(item.birincil_belge_id), `Broken primary-document link in ${locLabel} etik-cizelge: ${item.id} -> ${item.birincil_belge_id}`);
      }
    }
  }
  // Adil Tıp & Haklar (gelecek-rehber) example/consent cards -> dossier links, TR/EN identical
  {
    const trG = readJson("data/tr/gelecek-rehber.json");
    const enG = readJson("data/en/gelecek-rehber.json");
    for (const key of ["dislanma_vs_somuru_koprusu", "gencler_icin_onam_rehberi"]) {
      assert.equal(trG[key].length, enG[key].length, `gelecek-rehber ${key} TR/EN length mismatch`);
      trG[key].forEach((item, i) => {
        const trIds = item.bagli_vaka_idler || [];
        const enIds = enG[key][i].bagli_vaka_idler || [];
        assert.ok(trIds.length > 0, `gelecek-rehber ${key}[${i}] must link at least one dossier`);
        assert.deepEqual(trIds, enIds, `gelecek-rehber ${key}[${i}] TR/EN dossier links must match`);
        for (const cid of trIds) assert.ok(validCaseIds.has(cid), `Broken cross-link in gelecek-rehber ${key}[${i}] -> ${cid}`);
      });
    }
  }

  // 4.2 Scope & Inclusion Rule + Sensitivity + Comparative-Pair Mechanism CI Gate
  const COMPARATIVE_PAIR_IDS = new Set([
    "jacoba-felicie-ve-ebe-cadi-efsanesi-1322",
    "cicek-asisinin-bedenleri-1721",
    "gluck-forssmann-yenilik-ve-hiyerarsi-1890",
    "somurge-afrikasi-uyku-hastaligi-ve-lomidine-1906",
    "kuresel-ojeni-ve-aktion-t4-1927",
    "lubeck-bcg-ve-elixir-sulfanilamide-1930",
    "lobotomi-ve-vipeholm-engellilik-1935",
    "ravensbruck-ve-birim-731",
    "des-ve-dalkon-shield-kadin-sagligi-1953",
    "minamata-ve-kursun-susturulan-bulgu-1956",
    "yerli-ve-gocmen-kadinlarin-zorla-kisirlastirilmasi-1973",
    "porton-down-ve-montreal-guvenlik-deneyleri-1953",
    "hwang-ve-he-embriyo-arastirmasi-2004",
    "osmanli-ebelik-ve-frengi-denetimi",
    "osmanli-cumhuriyet-asi-hafizasi-telkihhane-1892",
    "erken-cumhuriyet-sitma-ve-trahom-mucadelesi-1926",
    "asbest-mezotelyoma-ve-dilovasi-1978",
  ]);
  for (const [locLabel, arr] of [["TR", tr.vakalar], ["EN", en.vakalar]]) {
    for (const c of arr) {
      assert.ok(Array.isArray(c.silinen_isimler) && c.silinen_isimler.length >= 1, `${locLabel} ${c.id} silinen_isimler must be a non-empty array`);
      assert.ok(Array.isArray(c.eksenler) && c.eksenler.length >= 1, `${locLabel} ${c.id} eksenler must be a non-empty array`);
      assert.ok(c.inclusion, `4.2 missing inclusion block on ${locLabel} ${c.id}`);
      for (const k of ["k1", "k2", "k3", "k4", "k5"]) {
        assert.equal(c.inclusion[k], true, `4.2 inclusion.${k} must be true on ${locLabel} ${c.id}`);
      }
      assert.ok(
        ["low", "medium", "high"].includes(c.sensitivity),
        `4.2 invalid sensitivity '${c.sensitivity}' on ${locLabel} ${c.id}`
      );
      if (c.sensitivity === "high") {
        assert.ok(
          c.boardApproval && String(c.boardApproval).trim().length > 0,
          `4.2 E-b block: High-sensitivity dossier ${locLabel} ${c.id} requires boardApproval date`
        );
      }
      if (COMPARATIVE_PAIR_IDS.has(c.id)) {
        assert.ok(
          c.pairMechanism && c.pairMechanism.trim().length > 15,
          `4.2 E-a block: Comparative dossier ${locLabel} ${c.id} missing pairMechanism`
        );
      }
    }
  }

  // Verify zero missing local asset paths across all data files
  const dataDirs = ["data", "data/tr", "data/en"];
  for (const dirRel of dataDirs) {
    const dirAbs = path.join(ROOT, dirRel);
    for (const ent of fs.readdirSync(dirAbs)) {
      if (!ent.endsWith(".json") || ent === "geo-paths.json") continue;
      const raw = fs.readFileSync(path.join(dirAbs, ent), "utf8");
      for (const m of raw.matchAll(/"(\/(?:sunum|archive-media|logos)\/[^"#?]+)"/g)) {
        const assetAbs = path.join(ROOT, "public", m[1].replace(/^\//, ""));
        assert.ok(fs.existsSync(assetAbs), `Missing local asset referenced in ${dirRel}/${ent}: ${m[1]}`);
      }
    }
  }

  // Verify zero hardcoded old dossier denominators in app/ and components/
  for (const codeDir of ["app", "components"]) {
    const walkCode = (dir) => {
      for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, ent.name);
        if (ent.isDirectory()) walkCode(p);
        else if (/\.(tsx?|ts)$/.test(ent.name)) {
          const code = fs.readFileSync(p, "utf8");
          assert.ok(
            !/(DOSYA|DOSSIER)\s*#\d+\s*\/\s*(40|45|46|47)/.test(code),
            `Hardcoded dossier denominator found in ${path.relative(ROOT, p)}`
          );
        }
      }
    };
    walkCode(path.join(ROOT, codeDir));
  }

  assert.equal(tr.nesneler.length, 17, "TR objects count must be 17");
  assert.equal(en.nesneler.length, 17, "EN objects count must be 17");

  assert.equal(tr.golge.ismi_geri_verilenler.length, 33, "TR reclaimed names must be 33");
  assert.equal(en.golge.ismi_geri_verilenler.length, 33, "EN reclaimed names must be 33");
  assert.equal(tr.golge.arsivsel_sessizlik.length, 31, "TR archival silence frames must be 31");
  assert.equal(en.golge.arsivsel_sessizlik.length, 31, "EN archival silence frames must be 31");

  assert.equal(tr.etik.length, 49, "TR ethics milestones must be 49");
  assert.equal(en.etik.length, 49, "EN ethics milestones must be 49");

  for (const openFile of [
    "tibbin-hafizasi-vakalar-tr.csv",
    "tibbin-hafizasi-vakalar-tr.json",
    "tibbin-hafizasi-kaynaklar-tr.csv",
    "tibbin-hafizasi-kaynaklar-tr.json",
    "memory-of-medicine-dossiers-en.csv",
    "memory-of-medicine-dossiers-en.json",
    "memory-of-medicine-sources-en.csv",
    "memory-of-medicine-sources-en.json",
  ]) {
    const absOpen = path.join(ROOT, "public", "open-data", openFile);
    assert.ok(fs.existsSync(absOpen) && fs.statSync(absOpen).size > 200, `Missing/empty open-data file: ${openFile}`);
  }

  assert.equal(tr.belgeler.length, 16, "TR primary documents must be 16");
  assert.equal(en.belgeler.length, 16, "EN primary documents must be 16");

  const trCitations = tr.vakalar.reduce((sum, v) => sum + v.kaynaklar.length, 0);
  const enCitations = en.vakalar.reduce((sum, v) => sum + v.kaynaklar.length, 0);
  const expectedMasterBib = trCitations + tr.etik.length;
  assert.equal(trCitations, enCitations, "TR and EN total case citations must match");
  assert.ok(trCitations >= 421, `Expected >= 421 case citations, got ${trCitations}`);

  // Verify Y1 badge-vs-source-tier alignment, Y2 honest search labels, Y4 per-citation URL parity, and TR===EN tier counts
  const searchUrlPattern =
    /search\.worldcat\.org\/search\?(?!q=bn:)|imdb\.com\/find\/\?|acikerisim\.tbmm\.gov\.tr\/simple-search\?|catalog\.archives\.gov\/search\?|wellcomecollection\.org\/search\/works\?/i;
  for (let i = 0; i < tr.vakalar.length; i++) {
    const trCase = tr.vakalar[i];
    const enCase = en.vakalar[i];
    const linkedPrimaryCount = tr.belgeler.filter((d) => d.bagli_vaka_id === trCase.id).length;
    const countTiers = (kaynaklar) => {
      const counts = { primary: 0, academic: 0, other: 0 };
      for (const k of kaynaklar) counts[classifySourceTier(k.tur)] += 1;
      return counts;
    };
    const trCounts = countTiers(trCase.kaynaklar);
    const enCounts = countTiers(enCase.kaynaklar);
    assert.deepEqual(
      trCounts,
      enCounts,
      `TR/EN source-tier counts mismatch on case #${i + 1} (${trCase.id})`
    );
    assert.equal(
      trCounts.primary + trCounts.academic + trCounts.other,
      trCase.kaynaklar.length,
      `G13 source-tier sum mismatch on TR case ${trCase.id}`
    );
    assert.equal(
      enCounts.primary + enCounts.academic + enCounts.other,
      enCase.kaynaklar.length,
      `G13 source-tier sum mismatch on EN case ${enCase.id}`
    );

    if (trCase.kanit_seviyesi.includes("Birincil Arşiv") || trCase.kanit_seviyesi.includes("Mahkeme / Mevzuat")) {
      assert.ok(
        trCounts.primary + linkedPrimaryCount >= 1,
        `Y1 violation: ${trCase.id} claims primary/statutory badge without primary source`
      );
    }
    if (trCase.kanit_seviyesi.includes("Hakemli") || trCase.kanit_seviyesi.includes("Akademik Monografi")) {
      assert.ok(trCounts.academic >= 1, `Y1 violation: ${trCase.id} claims academic/peer badge without academic source`);
    }

    for (let j = 0; j < trCase.kaynaklar.length; j++) {
      const tk = trCase.kaynaklar[j];
      const ek = enCase.kaynaklar[j];
      assert.equal(
        tk.url || "",
        ek.url || "",
        `Y4 TR/EN citation URL mismatch at ${trCase.id}[${j}]`
      );
      if (tk.url && searchUrlPattern.test(tk.url)) {
        assert.ok(
          (tk.url_etiketi || "").includes("Ara"),
          `Y2 violation (TR): search URL lacks 'Ara' label at ${trCase.id}[${j}]: ${tk.url_etiketi}`
        );
        assert.ok(
          (ek.url_etiketi || "").includes("Search"),
          `Y2 violation (EN): search URL lacks 'Search' label at ${enCase.id}[${j}]: ${ek.url_etiketi}`
        );
      }
    }
  }

  // Verify G1 milestone tier symmetry (TR === EN, none falling into "other") & Y2 honest labels on milestones
  for (let i = 0; i < tr.etik.length; i++) {
    const td = tr.etik[i];
    const ed = en.etik[i];
    const trTier = classifySourceTier(td.kategori);
    const enTier = classifySourceTier(ed.kategori);
    assert.equal(trTier, enTier, `G1 milestone tier mismatch on ${td.id}: ${td.kategori} (${trTier}) vs ${ed.kategori} (${enTier})`);
    assert.notEqual(trTier, "other", `G1 violation: milestone ${td.id} fell into 'other' tier (${td.kategori})`);
    assert.equal(td.url || "", ed.url || "", `Milestone URL mismatch at ${td.id}`);
    if (td.url && searchUrlPattern.test(td.url)) {
      assert.ok((td.url_etiketi || "").includes("Ara"), `Y2 violation on TR milestone ${td.id}`);
      assert.ok((ed.url_etiketi || "").includes("Search"), `Y2 violation on EN milestone ${ed.id}`);
    }
  }

  // Verify Y8 structured citation verification coverage across all 212 entries
  const verificationMap = readJson("data/citation-verification.json");
  for (const v of tr.vakalar) {
    v.kaynaklar.forEach((_, idx) => {
      const key = `case-${v.id}-${idx}`;
      const rec = verificationMap[key];
      assert.ok(rec && rec.verified_by && rec.verified_at && rec.method, `Y8 missing verification record for ${key}`);
    });
  }
  for (const doc of tr.etik) {
    const key = `milestone-${doc.id}`;
    const rec = verificationMap[key];
    assert.ok(rec && rec.verified_by && rec.verified_at && rec.method, `Y8 missing verification record for ${key}`);
  }

  // Regression & Single Concept DOI (10.5281/zenodo.25111010) guards
  const DEPRECATED_SNAPSHOT_DOI = ["2511", "1011"].join("");
  for (const dirRel of ["data", "data/tr", "data/en"]) {
    const dirAbs = path.join(ROOT, dirRel);
    for (const ent of fs.readdirSync(dirAbs)) {
      if (!ent.endsWith(".json")) continue;
      const raw = fs.readFileSync(path.join(dirAbs, ent), "utf8");
      assert.ok(
        !raw.includes("leprosyhistory.org"),
        `Deprecated leprosyhistory.org link found in ${dirRel}/${ent}`
      );
      assert.ok(
        !raw.includes("iletisim@saglikhakki.net"),
        `Invalid email iletisim@saglikhakki.net found in ${dirRel}/${ent}`
      );
      assert.ok(
        !raw.includes(DEPRECATED_SNAPSHOT_DOI),
        `Snapshot DOI ${DEPRECATED_SNAPSHOT_DOI} found in ${dirRel}/${ent}; Concept DOI 10.5281/zenodo.25111010 required (G9)`
      );
      assert.ok(
        !raw.includes("/archive-media/") || !/\/archive-media\/[^"]+\.png/.test(raw),
        `Unconverted .png reference under /archive-media/ in ${dirRel}/${ent}`
      );
    }
  }
  for (const singleFile of ["LICENSE", "CITATION.cff", "README.md", "app/[locale]/gizlilik/page.tsx", "scripts/generate-facilitator-guide-pdfs.mjs"]) {
    const content = fs.readFileSync(path.join(ROOT, singleFile), "utf8");
    assert.ok(
      !content.includes(DEPRECATED_SNAPSHOT_DOI),
      `Snapshot DOI ${DEPRECATED_SNAPSHOT_DOI} found in ${singleFile}; Concept DOI 10.5281/zenodo.25111010 required (G9)`
    );
  }

  const trTiers = new Set(tr.vakalar.map((v) => v.kanit_seviyesi));
  const enTiers = new Set(en.vakalar.map((v) => v.kanit_seviyesi));
  assert.equal(trTiers.size, 5, "TR Atlas evidence tiers must stay strictly at 5");
  assert.equal(enTiers.size, 5, "EN Atlas evidence tiers must stay strictly at 5");

  const trDocsWithFac = tr.belgeler.filter((d) => d.faksimile?.src);
  const enDocsWithFac = en.belgeler.filter((d) => d.faksimile?.src);
  // 15 genuine facsimiles + 1 editorial document card (WHO/RHR/14.23: original cover is © WHO, all rights reserved)
  const isCard = (d) => d.faksimile?.tur === "editoryal_kart";
  assert.equal(trDocsWithFac.filter((d) => !isCard(d)).length, 15, "TR primary documents with genuine facsimiles must be 15");
  assert.equal(enDocsWithFac.filter((d) => !isCard(d)).length, 15, "EN primary documents with genuine facsimiles must be 15");
  for (const arr of [tr.belgeler, en.belgeler]) {
    const cards = arr.filter(isCard).map((d) => d.id);
    assert.deepEqual(cards, ["who-saygili-dogum-2014"], "Only the WHO statement may use an editorial document card");
  }
  assert.equal(trDocsWithFac.length, 16, "All 16 TR primary documents must carry a visual (facsimile or editorial card)");
  assert.equal(enDocsWithFac.length, 16, "All 16 EN primary documents must carry a visual (facsimile or editorial card)");
  for (const doc of [...trDocsWithFac, ...enDocsWithFac]) {
    const abs = path.join(ROOT, "public", doc.faksimile.src.replace(/^\//, ""));
    assert.ok(fs.existsSync(abs), `Missing facsimile file: ${doc.faksimile.src}`);
  }

  const cff = fs.readFileSync(path.join(ROOT, "CITATION.cff"), "utf8");
  assert.ok(
    cff.includes('doi: "10.5281/zenodo.25111010"'),
    "CITATION.cff must contain Concept DOI 10.5281/zenodo.25111010"
  );

  // G16 Citation modal alignment guard (+ lang="en" for CHICAGO)
  const citeBar = fs.readFileSync(path.join(ROOT, "components/CaseCitationAndPrintBar.tsx"), "utf8");
  for (const forbiddenCite of ["Hafıza Merkezi", "Truth Justice Memory Center", "Beden, İktidar ve Onam Arşivi"]) {
    assert.ok(!citeBar.includes(forbiddenCite), `G16 forbidden string in CaseCitationAndPrintBar: ${forbiddenCite}`);
  }
  assert.ok(citeBar.includes("10.5281/zenodo.25111010"), "G16 Concept DOI missing from CaseCitationAndPrintBar");
  assert.ok(citeBar.includes('lang="en"'), 'G16 lang="en" missing on citation format label (CHİCAGO fix)');

  // 4.5 Zero-hit scope check across data files, coordinates & facilitator scripts
  const FORBIDDEN_45 = /\b(soma|çernobil|cernobil|chernobyl|zonguldak|pnömokonyoz|pneumoconiosis)\b|soma-mine-2014|turkiye-maden-asbest-ve-cevre-sagligi-1986/i;
  for (const relCheck of [
    "data/tr/vakalar.json",
    "data/en/vakalar.json",
    "data/tr/etik-cizelge.json",
    "data/en/etik-cizelge.json",
    "data/tr/sunum.json",
    "data/en/sunum.json",
    "data/tr/editoryal-metinler.json",
    "data/en/editoryal-metinler.json",
    "data/tr/golge-arsiv.json",
    "data/en/golge-arsiv.json",
    "data/tr/nesneler.json",
    "data/en/nesneler.json",
    "data/archive-media.json",
    "data/case-coordinates.ts",
    "scripts/generate-facilitator-guide-pdfs.mjs",
  ]) {
    const rawCheck = fs.readFileSync(path.join(ROOT, relCheck), "utf8");
    const m = rawCheck.match(FORBIDDEN_45);
    assert.ok(!m, `4.5 forbidden scoped term '${m?.[0]}' found in ${relCheck}`);
  }

  assert.equal(tr.sunum.slaytlar.length, 20, "TR deck must contain 20 slides");
  assert.equal(en.sunum.slaytlar.length, 20, "EN deck must contain 20 slides");
  assert.ok(
    tr.sunum.slaytlar[0].vurgulu_metrikler.some((m) => m.includes(String(tr.etik.length))),
    `TR Slide 01 must reflect ${tr.etik.length} ethics milestones`
  );
  assert.ok(
    en.sunum.slaytlar[0].vurgulu_metrikler.some((m) => m.includes(String(en.etik.length))),
    `EN Slide 01 must reflect ${en.etik.length} ethics milestones`
  );
  assert.ok(
    tr.sunum.slaytlar[0].alt_baslik.includes("77") && en.sunum.slaytlar[0].alt_baslik.includes("77"),
    "TR and EN Slide 01 subtitles must both reflect 77 documented cases"
  );
  assert.ok(
    !en.sunum.slaytlar[0].alt_baslik.includes("47 documented"),
    "EN Slide 01 subtitle must not contain stale '47 documented'"
  );
  assert.ok(
    tr.sunum.slaytlar[19].vurgulu_metrikler.some(
      (m) => m.includes(String(trCitations)) && m.includes(String(expectedMasterBib))
    ),
    `TR Slide 20 must reflect both ${trCitations} case sources and ${expectedMasterBib} total bibliography entries`
  );
  assert.ok(
    en.sunum.slaytlar[19].vurgulu_metrikler.some(
      (m) => m.includes(String(enCitations)) && m.includes(String(expectedMasterBib))
    ),
    `EN Slide 20 must reflect both ${enCitations} case sources and ${expectedMasterBib} total bibliography entries`
  );

  // Kısım F regression guards
  const trRawAll = [
    fs.readFileSync(path.join(ROOT, "data/tr/vakalar.json"), "utf8"),
    fs.readFileSync(path.join(ROOT, "data/tr/etik-cizelge.json"), "utf8"),
    fs.readFileSync(path.join(ROOT, "data/tr/birincil-belgeler.json"), "utf8"),
    fs.readFileSync(path.join(ROOT, "data/tr/sunum.json"), "utf8"),
    fs.readFileSync(path.join(ROOT, "data/archive-media.json"), "utf8"),
  ].join("\n");
  for (const forbidden of [
    "storyofmylife00sims",
    "Sayı: 384, s. 1465",
    "Tıbbiye-i Şahane",
    "Din, Eğitim ve Sağlık İşleri",
    "Osmanlı Arşivi (BOA) · T.C.",
    "15 büyütülebilir tıpkıbasım ve 4 BOA",
    "Fatma Rezan",
    "askerî mahkemeye sevk",
  ]) {
    assert.ok(!trRawAll.includes(forbidden), `Part F/G10/K71 forbidden TR string present: ${forbidden}`);
  }
  const enRawAll = [
    fs.readFileSync(path.join(ROOT, "data/en/vakalar.json"), "utf8"),
    fs.readFileSync(path.join(ROOT, "data/en/birincil-belgeler.json"), "utf8"),
  ].join("\n");
  for (const forbiddenEn of ["storyofmylife00sims", "Ottoman Archives (BOA) · Presidency", "· Sıra 15"]) {
    assert.ok(!enRawAll.includes(forbiddenEn), `Part F forbidden EN string present: ${forbiddenEn}`);
  }
  assert.ok(
    fs.readFileSync(path.join(ROOT, "data/tr/vakalar.json"), "utf8").includes("On the treatment of vesico-vaginal fistula") &&
      fs.readFileSync(path.join(ROOT, "data/en/vakalar.json"), "utf8").includes("On the treatment of vesico-vaginal fistula"),
    "Sims 1852 article must be present in both TR and EN Anarcha dossiers"
  );

  // Guard presentation decks and facilitator guide against stale counters & shifted #NN dossier numbers (G27/G35/G42)
  for (const [label, relPath] of [
    ["TR sunum", "data/tr/sunum.json"],
    ["EN sunum", "data/en/sunum.json"],
    ["Facilitator guide script", "scripts/generate-facilitator-guide-pdfs.mjs"],
  ]) {
    const rawDocLower = fs.readFileSync(path.join(ROOT, relPath), "utf8").toLocaleLowerCase("tr-TR");
    for (const stale of [
      "26 etik", "26 ethics", "(26)", "26 dönüm", "26 milestones",
      "28 etik", "28 ethics", "(28)", "28 dönüm", "28 milestones",
      "34 etik", "34 ethics", "(34)", "34 dönüm", "34 milestones",
      "52 belgeli", "52 case", "52 vaka", "52 dossiers",
      "54 belgeli", "54 case", "54 vaka", "54 dossiers",
      "55 belgeli", "55 case", "55 vaka", "55 dossiers",
      "63 belgeli", "63 case", "63 vaka", "63 dossiers",
      "64 belgeli", "64 case", "64 vaka", "64 dossiers", "64 dosya",
      "70 belgeli", "70 case", "70 vaka", "70 dossiers", "70 dosya",
      "35 etik", "35 ethics", "(35)", "35 dönüm", "35 milestones",
      "41 etik", "41 ethics", "(41)", "41 dönüm", "41 milestones",
      "285 vaka kaynağı", "285 dossier sources", "320 kayıt", "320 entries",
      "344 vaka kaynağı", "344 dossier sources", "385 kayıt", "385 entries",
      "17+11", "18+12", "20+13", "23+20", "33 gölge", "33 shadow", "43 gölge", "43 shadow",
      "20 isim + 13", "20 named figures + 13", "20 reclaimed names + 13",
      "11 nesne", "11 tıbbi", "11 medical", "11 material objects",
      "nesnelerin faturası (11)", "ledger of objects (11)",
      "246 kayıt", "246 entries", "252 kayıt", "252 entries",
      "1900–2023", "12/12",
      "1900–2026", "43 etik", "43 ethics", "(43)", "43 dönüm", "43 milestones",
      "373 vaka kaynağı", "373 dossier sources", "416 kayıt", "416 entries",
      "24+20", "44 gölge", "44 shadow", "14 nesne", "14 tıbbi", "14 medical", "14 material objects",
      "75 belgeli", "75 vaka", "75 dosya", "75 dossiers", "75 case", "75 documented", "385 vaka kaynağı", "385 dossier sources",
      "434 kayıt", "434 entries", "27+27", "54 gölge", "54 shadow",
      "76 belgeli", "76 vaka", "76 dosya", "76 dossiers", "76 case", "76 documented", "393 vaka kaynağı", "393 dossier sources",
      "442 kayıt", "442 entries", "31+29", "60 gölge", "60 shadow",
      "410 vaka kaynağı", "410 dossier sources", "459 kayıt", "459 entries",
      "411 vaka kaynağı", "411 dossier sources", "460 kayıt", "460 entries",
      "419 vaka kaynağı", "419 dossier sources", "468 kayıt", "468 entries",
    ]) {
      assert.ok(!rawDocLower.includes(stale), `Stale counter '${stale}' found in ${label} (${relPath})`);
    }
  }

  // G60 Responsive Image Variant Guard: every raster under public/archive-media
  // must be listed in data/image-variants.json and every listed file must exist
  // (regenerate with `npm run images`).
  {
    const variantManifest = JSON.parse(
      fs.readFileSync(path.join(ROOT, "data", "image-variants.json"), "utf8")
    );
    const mediaRoot = path.join(ROOT, "public", "archive-media");
    const walkMedia = (dir) =>
      fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) return full === path.join(mediaRoot, "w") ? [] : walkMedia(full);
        return /\.(jpe?g|png|webp)$/i.test(entry.name) ? [full] : [];
      });
    for (const file of walkMedia(mediaRoot)) {
      const src = "/archive-media/" + path.relative(mediaRoot, file).split(path.sep).join("/");
      assert.ok(
        Array.isArray(variantManifest[src]) && variantManifest[src].length > 0,
        `G60 image ${src} missing from data/image-variants.json (run npm run images)`
      );
    }
    for (const [src, candidates] of Object.entries(variantManifest)) {
      for (const candidate of candidates) {
        assert.ok(
          fs.existsSync(path.join(ROOT, "public", candidate.src)),
          `G60 variant file missing: ${candidate.src} (for ${src})`
        );
      }
      const largest = candidates[candidates.length - 1].src;
      assert.ok(
        largest === src || largest.endsWith("-full.webp"),
        `G60 largest srcset candidate for ${src} must be the original or its full-size WebP copy`
      );
    }
  }

  // G56 Public Docs & README Stale Counter Guard
  const DOCS_STALE_PATTERNS = [
    "34 vaka", "34 cases", "9 nesne", "9 gündelik nesne", "9 everyday medical",
    "14 portre", "11 çerçeve", "11 boş tipografik", "11 typographic",
    "16 slayt", "16-slide", "20 dönüm", "20 etik/hukuki", "20 bioethical",
    "15 tıpkıbasım + 4 boa", "54 vaka", "54 cases", "54 belgeli", "54 vakalık",
    "55 vaka", "55 cases", "55 belgeli", "55 vakalık",
    "63 vaka", "63 cases", "63 belgeli", "63 vakalık",
    "64 vaka", "64 cases", "64 belgeli", "64 vakalık", "35 etik/hukuki", "35 bioethical",
    "70 vaka", "70 cases", "70 belgeli", "70 vakalık", "41 etik/hukuki", "41 bioethical",
    "vaka (`47`)", "(`17+11`)", "etik eşik (`26`)", "nesne (`9`)",
    "43 etik/hukuki", "43 bioethical", "14 gündelik", "14 everyday", "(`24+20`)", "etik eşik (`43`)", "nesne (`14`)",
    "75 vaka", "75 cases", "75 belgeli", "75 vakalık", "(`75`)", "(`27+27`)", "`385` vaka", ">= 385", "434 kaynak", "75/75",
    "76 vaka", "76 cases", "76 belgeli", "76 vakalık", "(`76`)", "(`31+29`)", "`393` vaka", ">= 393", "442 kaynak", "`410` vaka", ">= 410", "459 kaynak", "`411` vaka", ">= 411", "460 kaynak", "`419` vaka", ">= 419", "468 kaynak",
  ];
  for (const docRel of [
    "README.md",
    "docs/PROJE-BASVURU-METNI.md",
    "docs/PROJECT-BRIEF-EN.md",
    "docs/GENCLIK-ATOLYESI-REHBERI.md",
    "MAINTAINING.md",
  ]) {
    const rawDocLower = fs.readFileSync(path.join(ROOT, docRel), "utf8").toLocaleLowerCase("tr-TR");
    for (const stale of DOCS_STALE_PATTERNS) {
      assert.ok(!rawDocLower.includes(stale), `G56 stale counter '${stale}' found in ${docRel}`);
    }
  }
  const sysPromptRaw = fs.readFileSync(path.join(ROOT, "docs/ANTIGRAVITY-SYSTEM-PROMPT.md"), "utf8");
  assert.ok(
    sysPromptRaw.includes("Tarihsel v1 kurulum istemidir"),
    "G56 missing historical v1 notice in docs/ANTIGRAVITY-SYSTEM-PROMPT.md"
  );

  // G45 Identifier CI Guard: every PMID, DOI, and BOA code in Shadow Archive, Objects, Milestones (non-ref fields), and Presentation must exist in verified bibliographies
  const SITE_CONCEPT_DOI = "10.5281/zenodo.25111010";
  const rxPmid = /PMID:\s*(\d+)/gi;
  const rxDoi = /DOI:\s*(10\.\d{4,9}\/[^\s,;)"']+)/gi;
  const rxBoa = /(?<![A-Za-z0-9ÇĞİÖŞÜçğıöşü.])((?:A\.\}MKT\.MHM\.|İ\.\.DH\.|İ\.\.HUS\.|İ\.\.MSM\.|İ\.\.MMS\.|BEO|HAT|C\.\.SH\.|DH\.MKT\.|DH\.UMVM\.|DH\.HMS\.|MF\.MKT\.)\s*\d+\s*\/\s*\d+)/g;

  for (const [locLabel, dataset] of [["TR", tr], ["EN", en]]) {
    const corpus = [
      ...dataset.vakalar.flatMap((v) => v.kaynaklar.map((k) => `${k.referans} ${k.url || ""}`)),
      ...dataset.belgeler.map(
        (b) =>
          `${b.belge_adi} ${b.arsiv_kodu || ""} ${b.referans || ""} ${b.kaynak_notu || ""} ${b.url || ""} ${JSON.stringify(b.faksimile || "")}`
      ),
      ...dataset.etik.map((e) => `${e.referans} ${e.url || ""}`),
    ]
      .join("\n")
      .replace(/\s+/g, " ");
    const compactCorpus = corpus.replace(/\s+/g, "");

    const auditSections = [
      ["golge-arsiv", dataset.golge],
      ["nesneler", dataset.nesneler],
      ["etik-cizelge (text fields)", dataset.etik.map(({ referans, url, ...rest }) => rest)],
      ["sunum", dataset.sunum],
    ];
    for (const [secName, obj] of auditSections) {
      const rawSec = JSON.stringify(obj);
      for (const [kind, rx] of [["PMID", rxPmid], ["DOI", rxDoi], ["BOA", rxBoa]]) {
        for (const m of rawSec.matchAll(rx)) {
          const val = m[1].replace(/[.,;)]+$/, "").replace(/\s+/g, " ").trim();
          if (kind === "DOI" && val.toLowerCase() === SITE_CONCEPT_DOI) continue;
          const exists = corpus.includes(val) || compactCorpus.includes(val.replace(/\s+/g, ""));
          assert.ok(
            exists,
            `G45 unregistered ${kind} identifier '${val}' in ${locLabel} ${secName} (must be registered in vakalar.json, birincil-belgeler.json, or etik-cizelge referans)`
          );
        }
      }
    }
  }

  // G27 Validate single-source workshop modules (atolye_modulleri in sunum.json)
  for (const [locLabel, sunumData] of [["TR", tr.sunum], ["EN", en.sunum]]) {
    assert.ok(
      Array.isArray(sunumData.atolye_modulleri) && sunumData.atolye_modulleri.length === 4,
      `G27 ${locLabel} sunum.json must contain 4 atolye_modulleri`
    );
    for (const mod of sunumData.atolye_modulleri) {
      for (const cid of mod.vaka_idler || []) {
        assert.ok(
          validCaseIds.has(cid),
          `G27 broken workshop module link in ${locLabel} Module ${mod.kod}: ${cid}`
        );
      }
    }
  }

  // G35 regression check: no 'kanıtlar' or 'Proves ' claims inside kanit_notu
  for (const v of tr.vakalar) {
    for (const k of v.kaynaklar) {
      assert.ok(!/kanıtlar/i.test(k.kanit_notu), `G35 regression: 'kanıtlar' in TR ${v.id} kanit_notu`);
    }
  }
  for (const v of en.vakalar) {
    for (const k of v.kaynaklar) {
      assert.ok(!/\bproves\b/i.test(k.kanit_notu), `G35 regression: 'proves' in EN ${v.id} kanit_notu`);
    }
  }

  if (CHECK_SITEMAP) {
    const sitemapLastmod = readJson("data/sitemap-lastmod.json");
    assert.equal(Object.keys(sitemapLastmod.routes).length, 9, "sitemap-lastmod routes count must be 9");
    assert.equal(Object.keys(sitemapLastmod.cases).length, 77, "sitemap-lastmod cases count must be 77");
    const expectedRouteAndCaseDates = new Set(
      [...Object.values(sitemapLastmod.routes), ...Object.values(sitemapLastmod.cases)].map((d) =>
        new Date(d).toISOString()
      )
    );

    const sitemapCandidates = [
      path.join(ROOT, ".next/server/app/sitemap.xml.body"),
      path.join(ROOT, ".next/server/app/sitemap.xml/route.js"),
    ];
    const bodyPath = sitemapCandidates[0];
    if (fs.existsSync(bodyPath)) {
      const xml = fs.readFileSync(bodyPath, "utf8");
      const trLocs = (xml.match(/\/tr\/atlas\//g) || []).length;
      const enLocs = (xml.match(/\/en\/atlas\//g) || []).length;
      assert.ok(trLocs >= 77, `Expected >= 77 TR case URLs in sitemap, got ${trLocs}`);
      assert.ok(enLocs >= 77, `Expected >= 77 EN case URLs in sitemap, got ${enLocs}`);
      const lastmods = Array.from(xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)).map((m) => m[1]);
      assert.ok(lastmods.length >= 168, `Expected >= 168 <lastmod> entries in sitemap, got ${lastmods.length}`);
      for (const lm of lastmods) {
        assert.ok(!Number.isNaN(Date.parse(lm)), `Invalid ISO <lastmod> timestamp: ${lm}`);
      }
      const distinctLastmods = new Set(lastmods.map((lm) => new Date(lm).toISOString()));
      assert.deepEqual(
        distinctLastmods,
        expectedRouteAndCaseDates,
        "Compiled sitemap <lastmod> set must exactly match data/sitemap-lastmod.json"
      );
    } else {
      assert.ok(
        fs.existsSync(sitemapCandidates[1]),
        "Expected compiled sitemap route in .next/server/app/sitemap.xml"
      );
    }

    for (const loc of ["tr", "en"]) {
      const drawerRaw = fs.readFileSync(path.join(ROOT, "public", "data", `drawer-${loc}.json`), "utf8");
      assert.ok(!drawerRaw.includes("REVIEW-AFTER-EXPERT"), `Y5 draft marker leaked into public/data/drawer-${loc}.json`);
      const metHtmlPath = path.join(ROOT, ".next/server/app", loc, "metodoloji.html");
      if (fs.existsSync(metHtmlPath)) {
        assert.ok(!fs.readFileSync(metHtmlPath, "utf8").includes("REVIEW-AFTER-EXPERT"), `Y5 draft marker leaked into ${loc}/metodoloji.html`);
      }
      const rootHtmlPath = path.join(ROOT, ".next/server/app", `${loc}.html`);
      if (fs.existsSync(rootHtmlPath)) {
        const html = fs.readFileSync(rootHtmlPath, "utf8");
        assert.ok(
          html.includes(`<html lang="${loc}"`),
          `Expected <html lang="${loc}"> in ${loc}.html`
        );
      }
    }

    // Verify all 54 TR + 54 EN static case pages have matching #01/54..#54/54 labels, canonical, and hreflang
    const BASE = "https://hafiza.saglikhakki.net";
    for (let idx = 0; idx < sortedTr.length; idx++) {
      const vaka = sortedTr[idx];
      const num = String(idx + 1).padStart(2, "0");
      for (const loc of ["tr", "en"]) {
        const htmlPath = path.join(ROOT, ".next/server/app", loc, "atlas", `${vaka.id}.html`);
        if (fs.existsSync(htmlPath)) {
          const html = fs.readFileSync(htmlPath, "utf8");
          const expectedTag = loc === "tr" ? `DOSYA #${num} / 77` : `DOSSIER #${num} / 77`;
          assert.ok(
            html.includes(expectedTag),
            `Expected '${expectedTag}' in ${loc}/atlas/${vaka.id}.html`
          );
          assert.ok(
            html.includes(`rel="canonical" href="${BASE}/${loc}/atlas/${vaka.id}"`),
            `Missing self-canonical in ${loc}/atlas/${vaka.id}.html`
          );
          assert.ok(
            !html.includes("REVIEW-AFTER-EXPERT"),
            `Y5 draft marker leaked into rendered HTML: ${loc}/atlas/${vaka.id}.html`
          );
          assert.ok(
            html.includes(`hrefLang="tr" href="${BASE}/tr/atlas/${vaka.id}"`) &&
              html.includes(`hrefLang="en" href="${BASE}/en/atlas/${vaka.id}"`) &&
              html.includes(`hrefLang="x-default" href="${BASE}/tr/atlas/${vaka.id}"`),
            `Missing hreflang tags in ${loc}/atlas/${vaka.id}.html`
          );
        }
      }
    }
  }

  // Non-failing editorial quality reports (§4.2b readability, §4.3 time-sensitive phrases, §4.6 US spelling)
  for (const [locLabel, arr] of [["TR", tr.vakalar], ["EN", en.vakalar]]) {
    let longCount = 0;
    for (const v of arr) {
      const cleaned = v.ozet.replace(/\b(Dr|Prof|Md|Art|Arts|No|St|Rev|vs|et al|U\.S|S\.E|İ\.Ü|D\. Md)\./g, "$1§");
      for (const s of cleaned.split(/(?:[.!?]+|\n+)\s*/).filter(Boolean)) {
        if (s.trim().split(/\s+/).filter(Boolean).length > 40) longCount++;
      }
    }
    if (longCount > 0) {
      console.warn(`[INFO] Readability: ${locLabel} has ${longCount} ozet sentence(s) > 40 words.`);
    }
  }
  const timeHits = [];
  for (const rel of ["data/tr/vakalar.json", "data/en/vakalar.json", "data/tr/etik-cizelge.json", "data/en/etik-cizelge.json", "data/tr/sunum.json", "data/en/sunum.json"]) {
    const raw = fs.readFileSync(path.join(ROOT, rel), "utf8");
    for (const m of raw.matchAll(/(?:[A-ZÇĞİÖŞÜa-zçğıöşü]+\s+20\d\d\s+itibarıyla|as of\s+[A-Za-z]+\s+20\d\d)/gi)) {
      timeHits.push(`${rel}: "${m[0]}"`);
    }
  }
  if (timeHits.length > 0) {
    console.log(`[INFO] Time-sensitive phrases (${timeHits.length}) for 6-month currency check: ${timeHits.join(" | ")}`);
  }
  const britHits = [];
  const enAllow = /Harmonisation|Haemophilia|Open Government Licence|Immunisierungsversuche|National Centre for Truth|National Cervical Screening Programme/i;
  for (const rel of ["data/en/vakalar.json", "data/en/etik-cizelge.json", "data/en/golge-arsiv.json", "data/en/sunum.json", "data/en/editoryal-metinler.json"]) {
    const lines = fs.readFileSync(path.join(ROOT, rel), "utf8").split("\n");
    lines.forEach((ln, idx) => {
      if (enAllow.test(ln) || /"referans"/.test(ln)) return;
      const m = ln.match(/\b(haem\w+|foet\w+|\w+isation|immunised|sterilised|apologised|organised|criticised|criminalised|industrialised|urbanised|utilised|recognised|prioritised|centralised|marginalised|institutionalised|stigmatised|criminalises|programmes?|ageing|anaesthetist|honoured|gynaecological|licences?|travelled|favour|offence|detention centre)\b/i);
      if (m) britHits.push(`${rel}:${idx + 1} (${m[0]})`);
    });
  }
  if (britHits.length > 0) {
    console.warn(`[INFO] Potential UK spellings (${britHits.length}): ${britHits.join(", ")}`);
  }

  // G70 Editorial term guard (§2.1-C): Turkish editorial text uses 'aydınlatılmış onam'.
  for (const rel of ["data/tr/vakalar.json", "data/tr/golge-arsiv.json", "data/tr/nesneler.json", "data/tr/gelecek-rehber.json", "data/tr/etik-cizelge.json", "data/tr/birincil-belgeler.json", "data/tr/editoryal-metinler.json", "data/tr/sunum.json"]) {
    const raw = fs.readFileSync(path.join(ROOT, rel), "utf8");
    assert.ok(!/bilgilendirilmiş onam/i.test(raw), `G70: use 'aydınlatılmış onam' instead of 'bilgilendirilmiş onam' in ${rel}`);
  }

  // G71 Image year guard (§2.1-E): the year field holds a year, range, century or 'Tarihsiz'; context goes to the caption.
  {
    const media = readJson("data/archive-media.json");
    for (const [sec, entries] of Object.entries(media)) {
      for (const [key, e] of Object.entries(entries)) {
        if (!e || typeof e.year !== "object") continue;
        for (const [lang, y] of Object.entries(e.year)) {
          assert.ok(!/[()]/.test(String(y)), `G71: archive-media ${sec}.${key}.year.${lang} has a parenthetical suffix ('${y}'); move it to the caption`);
        }
      }
    }
  }

  // G72 Shadow Archive provenance (§2.1-A): each reclaimed name appears in the text of its linked dossier.
  {
    const GENERIC = new Set(["Aktivistleri", "Activists", "Kabilesi", "Üyeleri", "Members", "Tribe", "Komitesi", "Committee", "İşçileri", "Workers", "İşçi", "Taşlama", "Sandblasters", "Physician", "Solidarity", "Hekim", "Dayanışması", "Denim", "Prof"]);
    for (const [locLabel, ds] of [["TR", tr], ["EN", en]]) {
      const byId = new Map(ds.vakalar.map((c) => [c.id, c]));
      for (const g of ds.golge.ismi_geri_verilenler) {
        const c = byId.get(g.bagli_vaka_id);
        const { kaynaklar, ...rest } = c;
        const body = JSON.stringify(rest);
        const tokens = (g.isim.match(/[\p{L}][\p{L}'’-]*/gu) || [])
          .filter((t) => t[0] === t[0].toUpperCase() && t[0] !== t[0].toLowerCase() && t.length >= 4 && !GENERIC.has(t))
          .map((t) => t.replace(/['’].*$/, ""));
        const missing = tokens.filter((t) => !body.includes(t));
        assert.equal(missing.length, 0, `G72: ${locLabel} Shadow Archive name '${g.isim}' not found in linked dossier ${g.bagli_vaka_id} (missing: ${missing.join(", ")})`);
      }
    }
  }

  // G73 US date format (§2.1-C) in English editorial text; bibliographic titles and calendar conversions are exempt.
  {
    const UK_DATE = /(?<![\d–-])\b\d{1,2} (January|February|March|April|May|June|July|August|September|October|November|December) \d{4}\b/;
    const ukHits = [];
    for (const rel of ["data/en/vakalar.json", "data/en/golge-arsiv.json", "data/en/etik-cizelge.json", "data/en/nesneler.json", "data/en/gelecek-rehber.json", "data/en/editoryal-metinler.json", "data/en/sunum.json", "data/site-config.json"]) {
      fs.readFileSync(path.join(ROOT, rel), "utf8").split("\n").forEach((ln, idx) => {
        if (/"referans"|"arsiv_kunyesi"|Dhu al-|Rumi|Hijri/.test(ln)) return;
        const m = ln.match(UK_DATE);
        if (m) ukHits.push(`${rel}:${idx + 1} (${m[0]})`);
      });
    }
    assert.equal(ukHits.length, 0, `G73: UK-format dates in English editorial text: ${ukHits.join(", ")}`);
  }

  // G74 Image coverage guard (§2.1-C): every case, reclaimed name and ethics milestone has a complete
  // image record whose file exists, and archive-media.json holds no orphan records for these sections.
  {
    const media = readJson("data/archive-media.json");
    for (const [sec, items] of [["cases", tr.vakalar], ["shadows", tr.golge.ismi_geri_verilenler], ["milestones", tr.etik]]) {
      const entries = media[sec] || {};
      const ids = new Set(items.map((x) => x.id));
      for (const id of ids) {
        const e = entries[id];
        assert.ok(e, `G74: ${sec}.${id} has no image record in data/archive-media.json`);
        assert.ok(e.src && fs.existsSync(path.join(ROOT, "public", e.src)), `G74: ${sec}.${id} image file missing (${e.src})`);
        for (const f of ["year", "source", "caption"]) {
          for (const lang of ["tr", "en"]) {
            assert.ok(e[f] && String(e[f][lang] || "").trim(), `G74: ${sec}.${id}.${f}.${lang} is empty`);
          }
        }
        assert.ok(String(e.license || "").trim(), `G74: ${sec}.${id}.license is empty`);
      }
      for (const key of Object.keys(entries)) assert.ok(ids.has(key), `G74: orphan image record ${sec}.${key}`);
    }
  }

  console.log(
    `Parity OK: ${tr.vakalar.length} cases, ${trCitations} citations (TR/EN), ${trTiers.size} evidence tiers, ${trAxes.size} axes, ${tr.nesneler.length} objects, ${tr.golge.ismi_geri_verilenler.length}+${tr.golge.arsivsel_sessizlik.length} shadows, ${tr.etik.length} milestones.`
  );
}

main();
