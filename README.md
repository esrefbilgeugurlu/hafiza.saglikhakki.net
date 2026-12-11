# Tıbbın Hafızası / Memory of Medicine

**Hedef Alan Adı:** `https://hafiza.saglikhakki.net` (`/tr` ve `/en`)
**Yürütücü:** Sağlık Hakkı Derneği (`https://saglikhakki.net` · `bilgi@saglikhakki.net`)
**Program Bağlamı:** Hafıza ve Gençlik Programı (`https://hafizavegenclik.org/projeler`)

## Mimari ve İçerik Yapısı (Next.js App Router + TypeScript + Tailwind CSS)

- **Tek Gerçeklik Kaynağı (`data/`):**
  - `data/site-config.json` — Kurumsal kimlik, `#13294B` SH Mavisi (Pantone 2767), logolar, SEO, künye, çerezsiz gizlilik
  - `data/i18n-ui.json` — Tüm TR & EN arayüz metinleri, sekmeler, filtreler ve İçerik Notu
  - `data/tr/` & `data/en/` — %100 ID eşli 31 doğrulanmış vaka, 7 nesne, 12+9 Gölge Arşiv kaydı, 18 biyoetik dönüm noktası, Adil Tıp rehberi ve editoryal metinler
- **Şema & SEO (`types/`, `config/`):**
  - `types/archive.ts`, `config/seo-next-metadata.ts`, `config/sitemap.ts`
- **Logolar & Statik Dosyalar (`public/`):**
  - `saglik-hakki-dernegi-light.png`, `saglik-hakki-dernegi-dark.png`, `hafiza-ve-genclik.png`, `og-cover-tr-1200x630.png`, `og-cover-en-1200x630.png`, `favicon-512.png`, `robots.txt`
- **Belgeler (`docs/`):**
  - `ANTIGRAVITY-SYSTEM-PROMPT.md`, `PROJE-BASVURU-METNI.md`, `PROJECT-BRIEF-EN.md`, `GENCLIK-ATOLYESI-REHBERI.md`, `OSMANLI-TURKIYE-ARSIV-REHBERI.md`

## Geliştirme ve Yayın Komutları

```bash
npm install
npm run dev      # Yerel geliştirme sunucusu (http://localhost:3000)
npm run build    # Üretim derlemesi
npm run start    # Üretim sunucusu
```

## Yayına Alma
Künye, logolar ve iki dilli içerik tamamlanmıştır. `hafiza.saglikhakki.net` için barındırma platformu (Netlify / Firebase App Hosting / Vercel / Railway) üzerinde DNS (CNAME/A) ve SSL tanımlanarak yayına alınabilir.
