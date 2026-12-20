import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

function imgDataUri(relPath) {
  const abs = path.join(ROOT, "public", relPath.replace(/^\//, ""));
  const buf = fs.readFileSync(abs);
  const ext = path.extname(abs).toLowerCase();
  const mime =
    ext === ".svg"
      ? "image/svg+xml"
      : ext === ".png"
        ? "image/png"
        : ext === ".webp"
          ? "image/webp"
          : "image/jpeg";
  return `data:${mime};base64,${buf.toString("base64")}`;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const CONTENT = {
  tr: {
    docTitle: "Tıbbın Hafızası — Bir Sayfalık Görsel Tanıtım",
    kicker: "SAĞLIK HAKKI DERNEĞİ · HAFIZA MERKEZİ – HAFIZA VE GENÇLİK PROGRAMI",
    title: "Tıbbın Hafızası",
    subtitle: "Beden, İktidar ve Adil Tıp İçin İki Dilli Açık Erişimli Arşiv",
    metaRight: "CC BY-NC-SA 4.0 · Sıfır Çerez\nDOI: 10.5281/zenodo.25111010",
    missionLabel: "AMAÇ VE BİLİM YANLISI ÇERÇEVE",
    missionText:
      "Tıbbın Hafızası bilime, aşıya ya da klinik araştırmalara karşı çıkmaz; Antik Çağ'dan 21. yüzyıla küresel tıp tarihi ile Osmanlı–Türkiye arşivlerini birlikte okuyarak aydınlatılmış onamın, hasta haklarının ve herkes için adil sağlık erişiminin kamusal hafızasını birincil belgelerle güçlendirir.",
    stats: [
      { value: "77", label: "Belgeli Vaka" },
      { value: "470", label: "Kaynak (421+49)" },
      { value: "64", label: "Gölge Arşiv (33+31)" },
      { value: "17", label: "Tıbbi Nesne" },
      { value: "16", label: "Birincil Belge" },
      { value: "4", label: "Atölye Modülü" },
    ],
    visualsHeading: "ARŞİV GÖRSEL SEÇKİSİ",
    visuals: [
      {
        src: "archive-media/w/ankara-hifzissihha-1930s-320.webp",
        caption: "Hıfzıssıhha (1930'lar)",
        sub: "Kamu sağlığı hafızası",
      },
      {
        src: "archive-media/w/frances-kelsey-fda-1962-320.webp",
        caption: "Dr. Frances Kelsey (1962)",
        sub: "Kurumsal etik cesaret",
      },
      {
        src: "archive-media/w/hela-cells-fluorescence-320.webp",
        caption: "HeLa Hücreleri (1951)",
        sub: "Onam ve biyotıp",
      },
      {
        src: "archive-media/w/act-up-fda-1988-320.webp",
        caption: "ACT UP (1988)",
        sub: "Hasta dayanışması",
      },
    ],
    archHeading: "ARŞİVİN ALTI ANA BİLEŞENİ",
    modules: [
      {
        code: "/tr/atlas",
        color: "navy",
        title: "Zaman & Mekân Atlası ve Harita",
        body: "Etkileşimli dünya haritası, dönem çizelgesi ve 5 standart kanıt katmanı filtresiyle 77 vaka dosyasını coğrafya ve tema ekseninde keşfetme olanağı.",
      },
      {
        code: "/tr/golge-arsiv",
        color: "burgundy",
        title: "Gölge Arşiv (33 İsim + 31 Çerçeve)",
        body: "Adı arşivlerden geri verilen 33 özne ile kaydı tutulmamış ya da silinmiş bedenler için bırakılan 31 boş anıt çerçevesi (tamamı görselli veya anıt tipografisiyle).",
      },
      {
        code: "/tr/nesneler",
        color: "green",
        title: "Tıbbi Nesneler & Atölye Modu",
        body: "Spekulumdan nabız oksimetresine, onam formundan aşı şişesine 17 gündelik tıbbi nesnenin görünmeyen etik, sınıfsal ve toplumsal tarihi.",
      },
      {
        code: "/tr/direnis",
        color: "navy",
        title: "Direniş & Etik Çizelgesi",
        body: "1524 Osmanlı cerrahi rıza senetlerinden 1947 Nürnberg Kodu'na ve 2022 İstanbul Protokolü Rev.2'ye uzanan 49 etik-hukuki dönüm noktası.",
      },
      {
        code: "/tr/metodoloji",
        color: "burgundy",
        title: "Birincil Belgeler & Kavram Sözlüğü",
        body: "Büyütülebilir 16 birincil belge ve tıpkıbasım seçkisi, 17 maddelik Kavram Sözlüğü, açık veri dışa aktarım dosyaları ve sürüm geçmişi.",
      },
      {
        code: "/tr/gelecek · /tr/sunum",
        color: "green",
        title: "Adil Tıp, Sunum & Eğitmen Kılavuzu",
        body: "20 slaytlık TR/EN sunum PDF'leri, 4 sayfalık Eğitmen & Atölye Kılavuzu, 5 Onam Sorusu Cep Kartı ve güncel veri/algoritma eşitliği rehberi.",
      },
    ],
    govLeftTitle: "EDİTORYAL VE BİLİMSEL GÜVENCELER",
    govLeftItems: [
      "5 zorunlu dahil etme ölçütü (K1–K5), 8 ana eksen ve 5 standart kanıt katmanı.",
      "Her dosyada Belirsizlik ve Arşiv Sınırı kutusu; kayıp kayıtlar söylentilerden ayrılır.",
      "Şiddet veya vahşet görüntüsü kullanılmaz; açık lisanslı belgeler ve anıt çerçeveleri tercih edilir.",
      "Uygulama düzeyinde sıfır çerez, sıfır izleyici; KVKK uyumlu ve WCAG 2.2 AA hedefli tasarım.",
    ],
    govRightTitle: "AKADEMİK DANIŞMA KURULU ROLÜ",
    govRightItems: [
      "Gönüllü, bağımsız ve herhangi bir ticari/ilaç sponsorluğu bulunmayan danışma yapısı.",
      "Düzenli toplantı, idari görev veya sabit zaman taahhüdü beklenmez.",
      "Yılda bir kez genel değerlendirme ve uzmanlık alanındaki dosyalarda isteğe bağlı kısa görüş.",
      "Kabul edildiğinde proje künyesinde ad ve kurum atfı; sürüm notlarında açık düzeltme kaydı.",
    ],
    footerLeft: "https://hafiza.saglikhakki.net · DOI: 10.5281/zenodo.25111010",
    footerRight: "bilgi@saglikhakki.net · esref@saglikhakki.net",
  },
  en: {
    docTitle: "Memory of Medicine — One-Page Visual Overview",
    kicker: "HEALTH RIGHT ASSOCIATION · HAFIZA MERKEZİ – MEMORY & YOUTH PROGRAM",
    title: "Memory of Medicine",
    subtitle: "A Bilingual Open-Access Digital Archive on Bodies, Power, and Equitable Healthcare",
    metaRight: "CC BY-NC-SA 4.0 · Zero Cookies\nDOI: 10.5281/zenodo.25111010",
    missionLabel: "PURPOSE & PRO-SCIENCE FRAMING",
    missionText:
      "Rather than opposing science, vaccines, or clinical research, Memory of Medicine bridges global medical history with Ottoman and Turkish archives from Antiquity to the 21st century—strengthening public memory around informed consent, patient rights, and equitable access through primary evidence.",
    stats: [
      { value: "77", label: "Case Dossiers" },
      { value: "470", label: "Sources (421+49)" },
      { value: "64", label: "Shadow Archive (33+31)" },
      { value: "17", label: "Medical Objects" },
      { value: "16", label: "Primary Docs" },
      { value: "4", label: "Workshop Modules" },
    ],
    visualsHeading: "SELECTED ARCHIVAL PLATES",
    visuals: [
      {
        src: "archive-media/w/ankara-hifzissihha-1930s-320.webp",
        caption: "Hıfzıssıhha Institute (1930s)",
        sub: "Public health memory",
      },
      {
        src: "archive-media/w/frances-kelsey-fda-1962-320.webp",
        caption: "Dr. Frances Kelsey (1962)",
        sub: "Institutional courage",
      },
      {
        src: "archive-media/w/hela-cells-fluorescence-320.webp",
        caption: "HeLa Cells (1951)",
        sub: "Consent & biomedicine",
      },
      {
        src: "archive-media/w/act-up-fda-1988-320.webp",
        caption: "ACT UP at FDA (1988)",
        sub: "Patient solidarity",
      },
    ],
    archHeading: "SIX CORE ARCHIVE COMPONENTS",
    modules: [
      {
        code: "/en/atlas",
        color: "navy",
        title: "Time & Space Atlas & World Map",
        body: "Explore 77 documented case dossiers across geography, chronology, and eight core axes using an interactive world map and five standardized evidence filters.",
      },
      {
        code: "/en/golge-arsiv",
        color: "burgundy",
        title: "Shadow Archive (33 + 31)",
        body: "Pairs 33 reclaimed names with 31 empty memorial frames honoring unnamed, unrecorded, or erased subjects—visualized through museum-style archival restraint.",
      },
      {
        code: "/en/nesneler",
        color: "green",
        title: "Medical Objects & Workshop Mode",
        body: "Examines the hidden ethical, social, and structural histories behind 17 everyday instruments—from the speculum and pulse oximeter to the consent form.",
      },
      {
        code: "/en/direnis",
        color: "navy",
        title: "Resistance & Ethics Timeline",
        body: "49 ethical and legal milestones spanning 16th-century Ottoman surgical consent deeds through the 1947 Nuremberg Code and the 2022 Istanbul Protocol Rev.2.",
      },
      {
        code: "/en/metodoloji",
        color: "burgundy",
        title: "Primary Documents & Glossary",
        body: "Zoomable selections of 16 primary documents and facsimiles, a 17-term Concept Glossary, downloadable open-data files, and a transparent version history.",
      },
      {
        code: "/en/gelecek · /en/sunum",
        color: "green",
        title: "Equitable Care, Deck & Guide",
        body: "20-slide TR/EN briefing decks, 4-page Facilitator & Workshop Guides, a printable 5 Consent Questions pocket card, and contemporary algorithmic equity resources.",
      },
    ],
    govLeftTitle: "EDITORIAL & SCHOLARLY SAFEGUARDS",
    govLeftItems: [
      "Five mandatory inclusion criteria (K1–K5), eight axes, and five evidence-tier tags.",
      "Every dossier includes an Uncertainty & Archival Limits box separating gaps from rumor.",
      "Zero graphic violence; relies on licensed historical records, objects, and silence frames.",
      "Zero cookies and zero tracking at application level; built toward WCAG 2.2 AA.",
    ],
    govRightTitle: "ACADEMIC ADVISORY BOARD ROLE",
    govRightItems: [
      "Voluntary, independent, non-commercial board with no pharmaceutical or device sponsorship.",
      "No regular meetings, administrative duties, or fixed time commitments.",
      "Optional annual check-in and brief feedback on dossiers within your expertise.",
      "Name and affiliation credited in the colophon; accepted edits logged in Release Notes.",
    ],
    footerLeft: "https://hafiza.saglikhakki.net/en · DOI: 10.5281/zenodo.25111010",
    footerRight: "bilgi@saglikhakki.net · esref@saglikhakki.net",
  },
};

function buildBriefHtml(locale) {
  const c = CONTENT[locale];
  const emblemUri = imgDataUri("logos/project-emblem.svg");

  const statsHtml = c.stats
    .map(
      (s) => `
      <div class="stat-cell">
        <div class="stat-val">${escapeHtml(s.value)}</div>
        <div class="stat-lbl">${escapeHtml(s.label)}</div>
      </div>`
    )
    .join("");

  const visualsHtml = c.visuals
    .map((v) => {
      const uri = imgDataUri(v.src);
      return `
      <figure class="vis-card">
        <div class="vis-frame">
          <img src="${uri}" alt="${escapeHtml(v.caption)}" />
        </div>
        <figcaption>
          <strong>${escapeHtml(v.caption)}</strong>
          <span>${escapeHtml(v.sub)}</span>
        </figcaption>
      </figure>`;
    })
    .join("");

  const modulesHtml = c.modules
    .map(
      (m) => `
      <article class="mod-card mod-${m.color}">
        <div class="mod-code">${escapeHtml(m.code)}</div>
        <h3>${escapeHtml(m.title)}</h3>
        <p>${escapeHtml(m.body)}</p>
      </article>`
    )
    .join("");

  const leftListHtml = c.govLeftItems
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");
  const rightListHtml = c.govRightItems
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  return `<!DOCTYPE html>
<html lang="${locale}">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(c.docTitle)}</title>
<style>
  @page {
    size: A4 portrait;
    margin: 0;
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  html, body {
    width: 210mm;
    height: 297mm;
    overflow: hidden;
    background: #F5F2EB;
    color: #1C1B18;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, sans-serif;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .page {
    width: 210mm;
    height: 297mm;
    display: flex;
    flex-direction: column;
    background: #F5F2EB;
  }
  .stripe {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    height: 2.2mm;
    flex-shrink: 0;
  }
  .stripe-navy { background: #13294B; }
  .stripe-burgundy { background: #8C2D2D; }
  .stripe-green { background: #3A5A40; }

  .masthead {
    background: #13294B;
    color: #F5F2EB;
    padding: 6.5mm 13mm 6mm;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6mm;
    flex-shrink: 0;
  }
  .brand-row {
    display: flex;
    align-items: center;
    gap: 5mm;
    min-width: 0;
  }
  .emblem {
    width: 15.5mm;
    height: 15.5mm;
    flex-shrink: 0;
  }
  .kicker {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 6pt;
    letter-spacing: 0.07em;
    color: #D6D0C4;
    margin-bottom: 1.5mm;
    white-space: nowrap;
  }
  .masthead h1 {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 22pt;
    line-height: 1.05;
    font-weight: 700;
    letter-spacing: -0.015em;
    margin-bottom: 1.4mm;
  }
  .subtitle {
    font-size: 8.8pt;
    line-height: 1.28;
    color: #EAE6DD;
    max-width: 120mm;
  }
  .meta-pill {
    flex-shrink: 0;
    border: 0.7pt solid rgba(245, 242, 235, 0.3);
    background: rgba(255, 255, 255, 0.06);
    border-radius: 1.5mm;
    padding: 2.5mm 3.4mm;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 6.6pt;
    line-height: 1.55;
    color: #EAE6DD;
    white-space: pre-line;
    text-align: right;
  }

  .body-wrap {
    flex: 1;
    padding: 5.5mm 13mm 4mm;
    display: flex;
    flex-direction: column;
    gap: 4.5mm;
  }

  .mission {
    background: #FAF8F3;
    border: 0.7pt solid #D6D0C4;
    border-left: 3pt solid #8C2D2D;
    border-radius: 1.4mm;
    padding: 3.4mm 4.8mm;
  }
  .section-kicker {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 6.4pt;
    font-weight: 700;
    letter-spacing: 0.09em;
    color: #13294B;
    margin-bottom: 1.4mm;
  }
  .mission .section-kicker {
    color: #8C2D2D;
  }
  .mission p {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 9.4pt;
    line-height: 1.42;
    color: #1C1B18;
  }

  .stats-bar {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    border: 0.7pt solid #D6D0C4;
    border-radius: 1.4mm;
    background: #FAF8F3;
    overflow: hidden;
  }
  .stat-cell {
    padding: 2.8mm 1.5mm;
    text-align: center;
    border-right: 0.6pt solid #D6D0C4;
  }
  .stat-cell:last-child {
    border-right: none;
  }
  .stat-val {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 14.5pt;
    font-weight: 700;
    color: #13294B;
    line-height: 1.05;
  }
  .stat-lbl {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 5.7pt;
    color: #524E46;
    margin-top: 1mm;
    line-height: 1.18;
  }

  .visuals-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 3.2mm;
  }
  .vis-card {
    background: #FAF8F3;
    border: 0.7pt solid #D6D0C4;
    border-radius: 1.2mm;
    padding: 1.5mm;
  }
  .vis-frame {
    width: 100%;
    height: 25mm;
    overflow: hidden;
    border-radius: 0.8mm;
    background: #ECE8DE;
  }
  .vis-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 22%;
    display: block;
    filter: contrast(1.03) saturate(0.88);
  }
  .vis-card figcaption {
    margin-top: 1.4mm;
    padding: 0 0.4mm;
  }
  .vis-card figcaption strong {
    display: block;
    font-size: 6.9pt;
    color: #1C1B18;
    line-height: 1.22;
  }
  .vis-card figcaption span {
    display: block;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 5.8pt;
    color: #524E46;
    margin-top: 0.4mm;
  }

  .modules-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 2.8mm;
  }
  .mod-card {
    background: #FAF8F3;
    border: 0.7pt solid #D6D0C4;
    border-radius: 1.2mm;
    padding: 3.1mm 3.8mm;
    border-top-width: 2pt;
  }
  .mod-navy { border-top-color: #13294B; }
  .mod-burgundy { border-top-color: #8C2D2D; }
  .mod-green { border-top-color: #3A5A40; }
  .mod-code {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 5.9pt;
    color: #524E46;
    margin-bottom: 0.9mm;
  }
  .mod-card h3 {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 9.4pt;
    font-weight: 700;
    color: #1C1B18;
    margin-bottom: 1mm;
    line-height: 1.2;
  }
  .mod-card p {
    font-size: 7.4pt;
    line-height: 1.36;
    color: #46423B;
  }

  .gov-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3.2mm;
  }
  .gov-box {
    background: #ECE8DE;
    border: 0.7pt solid #CFC8B9;
    border-radius: 1.2mm;
    padding: 3.2mm 4mm;
  }
  .gov-box ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 1.3mm;
    margin-top: 0.6mm;
  }
  .gov-box li {
    position: relative;
    padding-left: 3.2mm;
    font-size: 7pt;
    line-height: 1.33;
    color: #2B2823;
  }
  .gov-box li::before {
    content: "";
    position: absolute;
    left: 0;
    top: 1.45mm;
    width: 1.5mm;
    height: 1.5mm;
    border-radius: 50%;
    background: #13294B;
  }
  .gov-right li::before {
    background: #3A5A40;
  }

  .footer {
    margin-top: auto;
    border-top: 0.8pt solid #D6D0C4;
    background: #FAF8F3;
    padding: 2.9mm 13mm;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 6.5pt;
    color: #524E46;
    flex-shrink: 0;
  }
  .footer strong {
    color: #13294B;
  }
</style>
</head>
<body>
  <div class="page">
    <div class="stripe">
      <div class="stripe-navy"></div>
      <div class="stripe-burgundy"></div>
      <div class="stripe-green"></div>
    </div>

    <header class="masthead">
      <div class="brand-row">
        <img class="emblem" src="${emblemUri}" alt="" />
        <div>
          <div class="kicker">${escapeHtml(c.kicker)}</div>
          <h1>${escapeHtml(c.title)}</h1>
          <div class="subtitle">${escapeHtml(c.subtitle)}</div>
        </div>
      </div>
      <div class="meta-pill">${escapeHtml(c.metaRight)}</div>
    </header>

    <main class="body-wrap">
      <section class="mission">
        <div class="section-kicker">${escapeHtml(c.missionLabel)}</div>
        <p>${escapeHtml(c.missionText)}</p>
      </section>

      <section class="stats-bar">
        ${statsHtml}
      </section>

      <section>
        <div class="section-kicker">${escapeHtml(c.visualsHeading)}</div>
        <div class="visuals-grid">
          ${visualsHtml}
        </div>
      </section>

      <section>
        <div class="section-kicker">${escapeHtml(c.archHeading)}</div>
        <div class="modules-grid">
          ${modulesHtml}
        </div>
      </section>

      <section class="gov-grid">
        <div class="gov-box">
          <div class="section-kicker">${escapeHtml(c.govLeftTitle)}</div>
          <ul>${leftListHtml}</ul>
        </div>
        <div class="gov-box gov-right">
          <div class="section-kicker" style="color:#3A5A40;">${escapeHtml(c.govRightTitle)}</div>
          <ul>${rightListHtml}</ul>
        </div>
      </section>
    </main>

    <footer class="footer">
      <span><strong>${escapeHtml(c.footerLeft)}</strong></span>
      <span>${escapeHtml(c.footerRight)}</span>
    </footer>
  </div>
</body>
</html>`;
}

function generateBrief(locale, outFileName) {
  const outDir = path.join(ROOT, "public/sunum");
  fs.mkdirSync(outDir, { recursive: true });
  const tmpHtml = `/tmp/tibbin-hafizasi-brief-${locale}.html`;
  const outPdf = path.join(outDir, outFileName);
  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "chrome-brief-"));

  fs.writeFileSync(tmpHtml, buildBriefHtml(locale), "utf8");
  if (fs.existsSync(outPdf)) fs.unlinkSync(outPdf);

  try {
    execFileSync(
      CHROME,
      [
        "--headless=new",
        `--user-data-dir=${profileDir}`,
        "--disable-gpu",
        "--no-sandbox",
        "--disable-extensions",
        "--disable-background-networking",
        "--disable-crash-reporter",
        "--no-pdf-header-footer",
        `--print-to-pdf=${outPdf}`,
        `file://${tmpHtml}`,
      ],
      { stdio: "inherit" }
    );
  } catch (err) {
    if (!fs.existsSync(outPdf) || fs.statSync(outPdf).size < 10000) {
      throw err;
    }
    console.warn("Chrome exited non-zero after writing PDF; continuing to validate output.");
  } finally {
    fs.rmSync(profileDir, { recursive: true, force: true });
  }

  const raw = fs.readFileSync(outPdf).toString("latin1");
  const pages = (raw.match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
  const bytes = fs.statSync(outPdf).size;
  console.log(`Generated ${outPdf}: ${bytes} bytes, detected pages=${pages}`);
  if (pages !== 1) {
    throw new Error(`Expected strictly 1 page in ${outPdf}, got ${pages}`);
  }
  if (bytes >= 1.5 * 1024 * 1024) {
    throw new Error(`Expected < 1.5 MB for ${outPdf}, got ${bytes} bytes`);
  }
}

generateBrief("tr", "tibbin-hafizasi-tanitim-tr.pdf");
generateBrief("en", "memory-of-medicine-overview-en.pdf");
