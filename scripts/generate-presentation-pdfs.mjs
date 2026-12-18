import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const IMG_OPT_DIR = "/tmp/tibbin-hafizasi-pdf-imgs";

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

function optimizedSlideImgDataUri(relPath) {
  const abs = path.join(ROOT, "public", relPath.replace(/^\//, ""));
  const ext = path.extname(abs).toLowerCase();
  if (ext === ".svg") return imgDataUri(relPath);
  fs.mkdirSync(IMG_OPT_DIR, { recursive: true });
  const key = relPath.replace(/[^a-zA-Z0-9._-]/g, "_");
  const outJpg = path.join(IMG_OPT_DIR, `${key}.jpg`);
  execFileSync("python3", [
    "-c",
    `
from PIL import Image, ImageOps
import sys
src, dst = sys.argv[1], sys.argv[2]
im = ImageOps.exif_transpose(Image.open(src))
if im.mode in ("RGBA", "LA", "P"):
    bg = Image.new("RGB", im.size, (245, 242, 235))
    if im.mode == "P":
        im = im.convert("RGBA")
    bg.paste(im, mask=im.split()[-1] if im.mode in ("RGBA", "LA") else None)
    im = bg
else:
    im = im.convert("RGB")
im.thumbnail((920, 920), Image.Resampling.LANCZOS)
im.save(dst, "JPEG", quality=62, optimize=True, progressive=True)
`,
    abs,
    outJpg,
  ]);
  const buf = fs.readFileSync(outJpg);
  return `data:image/jpeg;base64,${buf.toString("base64")}`;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildHtml(locale) {
  const sunum = JSON.parse(
    fs.readFileSync(path.join(ROOT, `data/${locale}/sunum.json`), "utf8")
  );

  const logoShLight = imgDataUri("/logos/saglik-hakki-dernegi-light.png");
  const logoShDark = imgDataUri("/logos/saglik-hakki-dernegi-dark.png");
  const logoHg = imgDataUri("/logos/hafiza-ve-genclik.png");
  const projectEmblem = imgDataUri("/logos/project-emblem.svg");

  const totalSlides = sunum.slaytlar.length;

  const slideHtml = sunum.slaytlar
    .map((s) => {
      const isDark = s.tema === "koyu";
      const hasImage = Boolean(s.gorsel?.src);
      const imageUri = hasImage ? optimizedSlideImgDataUri(s.gorsel.src) : "";
      const slideNum = String(s.sira).padStart(2, "0");

      const metricsHtml =
        s.vurgulu_metrikler && s.vurgulu_metrikler.length > 0
          ? `<div class="metrics">${s.vurgulu_metrikler
              .map((m) => `<span class="chip">${escapeHtml(m)}</span>`)
              .join("")}</div>`
          : "";

      const bulletsHtml = s.maddeler
        .map(
          (m) => `
          <div class="card">
            <div class="card-title">${escapeHtml(m.baslik)}</div>
            <div class="card-desc">${escapeHtml(m.aciklama)}</div>
          </div>`
        )
        .join("");

      const logosHtml =
        s.sira === 1 || s.sira === totalSlides
          ? `<div class="cover-logos">
               <img src="${logoShDark}" alt="Sağlık Hakkı Derneği" class="logo-sh" />
               <span class="logo-sep"></span>
               <img src="${logoHg}" alt="Hafıza ve Gençlik" class="logo-hg-invert" />
             </div>`
          : `<div class="mini-brand">
               <img src="${projectEmblem}" alt="" class="mini-emblem" />
               <span>${
                 locale === "tr" ? "Tıbbın Hafızası" : "Memory of Medicine"
               } · hafiza.saglikhakki.net</span>
             </div>`;

      return `
      <section class="slide ${isDark ? "theme-dark" : "theme-light"}">
        <div class="top-stripe">
          <div style="background:#13294B"></div>
          <div style="background:#8C2D2D"></div>
          <div style="background:#3A5A40"></div>
        </div>

        <div class="slide-inner">
          <div class="header-row">
            <div class="kicker">${escapeHtml(s.bolum_etiketi)}</div>
            <div class="counter">${slideNum} / ${totalSlides}</div>
          </div>

          <div class="title-block ${hasImage ? "title-tight" : ""}">
            <h1>${escapeHtml(s.baslik)}</h1>
            <p class="subtitle">${escapeHtml(s.alt_baslik)}</p>
            ${metricsHtml}
          </div>

          <div class="body-grid ${hasImage ? "two-col" : "one-col"}">
            <div class="cards ${
              !hasImage && s.maddeler.length >= 4
                ? "cards-grid-2col"
                : !hasImage && s.maddeler.length >= 3
                  ? "cards-multi"
                  : ""
            }">
              ${bulletsHtml}
            </div>
            ${
              hasImage
                ? `<figure class="visual-box">
                     <div class="visual-frame">
                       <img src="${imageUri}" alt="${escapeHtml(s.gorsel.alt)}" />
                     </div>
                     <figcaption>${escapeHtml(s.gorsel.alt)}</figcaption>
                   </figure>`
                : ""
            }
          </div>

          <footer class="slide-footer">
            <div class="footer-note">${escapeHtml(s.alt_not)}</div>
            ${logosHtml}
          </footer>
        </div>
      </section>`;
    })
    .join("\n");

  return `<!DOCTYPE html>
<html lang="${locale}">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(locale === "tr" ? "Tıbbın Hafızası — Beden, İktidar ve Adil Tıp İçin Dijital Arşiv" : "Memory of Medicine — Digital Archive on Bodies, Power, and Equitable Healthcare")}</title>
<style>
  @page {
    size: 1280px 720px;
    margin: 0;
  }
  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  html, body {
    margin: 0;
    padding: 0;
    background: #141311;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, sans-serif;
  }
  .slide {
    width: 1280px;
    height: 720px;
    position: relative;
    overflow: hidden;
    page-break-after: always;
    break-after: page;
    display: flex;
    flex-direction: column;
  }
  .slide:last-child {
    page-break-after: auto;
    break-after: auto;
  }
  .theme-light {
    background: #F5F2EB;
    color: #1C1B18;
  }
  .theme-dark {
    background: #141311;
    color: #EAE6DD;
  }
  .top-stripe {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    height: 8px;
    width: 100%;
    flex-shrink: 0;
  }
  .slide-inner {
    flex: 1;
    padding: 28px 48px 24px 48px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 0;
  }
  .header-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid rgba(19, 41, 75, 0.18);
    padding-bottom: 10px;
  }
  .theme-dark .header-row {
    border-bottom-color: rgba(234, 230, 221, 0.22);
  }
  .kicker {
    font-family: ui-monospace, "SF Mono", Menlo, Monaco, monospace;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    color: #8C2D2D;
  }
  .theme-dark .kicker {
    color: #E28B7B;
  }
  .counter {
    font-family: ui-monospace, "SF Mono", Menlo, Monaco, monospace;
    font-size: 13px;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 4px;
    background: #13294B;
    color: #F5F2EB;
  }
  .theme-dark .counter {
    background: rgba(245, 242, 235, 0.14);
    color: #EAE6DD;
  }
  .title-block {
    margin-top: 14px;
  }
  h1 {
    margin: 0;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 38px;
    line-height: 1.14;
    font-weight: 700;
    letter-spacing: -0.01em;
    color: #13294B;
  }
  .theme-dark h1 {
    font-size: 46px;
    color: #F5F2EB;
  }
  .title-tight h1 {
    font-size: 34px;
  }
  .theme-dark .title-tight h1 {
    font-size: 44px;
  }
  .subtitle {
    margin: 8px 0 0 0;
    font-size: 17px;
    line-height: 1.38;
    color: #4E4A42;
    max-width: 1060px;
  }
  .theme-dark .subtitle {
    font-size: 19px;
    color: #C7C1B5;
  }
  .metrics {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
  }
  .chip {
    font-family: ui-monospace, "SF Mono", Menlo, Monaco, monospace;
    font-size: 12px;
    font-weight: 600;
    padding: 5px 14px;
    border-radius: 999px;
    border: 1px solid rgba(19, 41, 75, 0.28);
    background: #FAF8F4;
    color: #13294B;
  }
  .theme-dark .chip {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(234, 230, 221, 0.25);
    color: #EAE6DD;
  }
  .body-grid {
    flex: 1;
    margin-top: 16px;
    display: grid;
    gap: 24px;
    min-height: 0;
    align-items: stretch;
  }
  .two-col {
    grid-template-columns: 1.25fr 0.95fr;
  }
  .one-col {
    grid-template-columns: 1fr;
  }
  .cards {
    display: flex;
    flex-direction: column;
    gap: 12px;
    justify-content: center;
  }
  .cards-multi {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
    align-content: center;
  }
  .cards-grid-2col {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    align-content: center;
  }
  .card {
    border: 1px solid #D6D0C4;
    border-left: 4px solid #13294B;
    border-radius: 6px;
    background: #FAF8F4;
    padding: 13px 16px;
  }
  .theme-dark .card {
    background: #1D1B18;
    border-color: rgba(234, 230, 221, 0.18);
    border-left-color: #3A5A40;
  }
  .card-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 18px;
    font-weight: 700;
    line-height: 1.25;
    color: #13294B;
    margin-bottom: 5px;
  }
  .theme-dark .card-title {
    color: #F5F2EB;
    font-size: 19px;
  }
  .card-desc {
    font-size: 14.5px;
    line-height: 1.44;
    color: #2A2823;
  }
  .theme-dark .card-desc {
    color: #D7D2C7;
    font-size: 15px;
  }
  .visual-box {
    margin: 0;
    border: 1px solid #D6D0C4;
    border-radius: 6px;
    background: #FAF8F4;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    max-height: 390px;
  }
  .theme-dark .visual-box {
    background: #1D1B18;
    border-color: rgba(234, 230, 221, 0.2);
  }
  .visual-frame {
    flex: 1;
    overflow: hidden;
    background: #EFECE3;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 0;
  }
  .visual-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 22%;
    display: block;
  }
  figcaption {
    padding: 8px 12px;
    border-top: 1px solid #D6D0C4;
    font-family: ui-monospace, "SF Mono", Menlo, Monaco, monospace;
    font-size: 11px;
    line-height: 1.35;
    color: #5A564C;
    background: #F5F2EB;
  }
  .theme-dark figcaption {
    background: #141311;
    border-top-color: rgba(234, 230, 221, 0.16);
    color: #B4AEA0;
  }
  .slide-footer {
    margin-top: 14px;
    padding-top: 10px;
    border-top: 1px solid rgba(19, 41, 75, 0.18);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    flex-shrink: 0;
  }
  .theme-dark .slide-footer {
    border-top-color: rgba(234, 230, 221, 0.22);
  }
  .footer-note {
    font-size: 11.5px;
    line-height: 1.35;
    color: #5A564C;
    max-width: 790px;
  }
  .theme-dark .footer-note {
    color: #B4AEA0;
  }
  .mini-brand {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: ui-monospace, "SF Mono", Menlo, Monaco, monospace;
    font-size: 11.5px;
    font-weight: 600;
    color: #13294B;
    white-space: nowrap;
  }
  .mini-emblem {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
  }
  .cover-logos {
    display: flex;
    align-items: center;
    gap: 16px;
    flex-shrink: 0;
  }
  .logo-sh {
    height: 30px;
    width: auto;
  }
  .logo-sep {
    width: 1px;
    height: 26px;
    background: rgba(234, 230, 221, 0.3);
  }
  .logo-hg-invert {
    height: 44px;
    width: auto;
    filter: invert(1) brightness(1.05);
  }
</style>
</head>
<body>
${slideHtml}
</body>
</html>`;
}

function generatePdf(locale, outFileName) {
  const outDir = path.join(ROOT, "public/sunum");
  fs.mkdirSync(outDir, { recursive: true });
  const tmpHtml = `/tmp/tibbin-hafizasi-${locale}.html`;
  const outPdf = path.join(outDir, outFileName);
  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "chrome-pdf-"));

  fs.writeFileSync(tmpHtml, buildHtml(locale), "utf8");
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

  const sunum = JSON.parse(
    fs.readFileSync(path.join(ROOT, `data/${locale}/sunum.json`), "utf8")
  );
  const expectedPages = sunum.slaytlar.length;
  const raw = fs.readFileSync(outPdf).toString("latin1");
  const pages = (raw.match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
  const bytes = fs.statSync(outPdf).size;
  console.log(`Generated ${outPdf}: ${bytes} bytes, detected pages=${pages}`);
  if (pages !== expectedPages) {
    throw new Error(`Expected exactly ${expectedPages} pages in ${outPdf}, got ${pages}`);
  }
}

generatePdf("tr", "tibbin-hafizasi-sunum-tr.pdf");
generatePdf("en", "memory-of-medicine-deck-en.pdf");
