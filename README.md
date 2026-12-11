# Tıbbın Hafızası / Memory of Medicine

**Hedef Alan Adı:** `https://hafiza.saglikhakki.net` (`/tr` ve `/en`)
**Yürütücü:** Sağlık Hakkı Derneği (`https://saglikhakki.net` · `bilgi@saglikhakki.net`)
**Program Bağlamı:** Hafıza ve Gençlik Programı (`https://hafizavegenclik.org/projeler`)

## Mimari ve İçerik Yapısı (Next.js App Router + TypeScript + Tailwind CSS)

- **Tek Gerçeklik Kaynağı (`data/`):**
  - `data/site-config.json` — Kurumsal kimlik, `#13294B` SH Mavisi (Pantone 2767), logolar, SEO, künye, çerezsiz gizlilik
  - `data/i18n-ui.json` — Tüm TR & EN arayüz metinleri, sekmeler, filtreler ve İçerik Notu
  - `data/archive-media.json` — Tüm 34 vakanın (%100 görsel kapsayıcılık) doğrulanan kamu malı arşiv görselleri ve müze gravürleri
  - `data/tr/` & `data/en/` — %100 ID eşli 34 doğrulanmış vaka, 9 nesne, 14+11 Gölge Arşiv kaydı, 20 biyoetik dönüm noktası, 16 slaytlık sunum verisi (`sunum.json`), Adil Tıp rehberi ve editoryal metinler
- **Şema & SEO (`types/`, `config/`):**
  - `types/archive.ts`, `config/seo-next-metadata.ts`, `config/sitemap.ts`
- **Logolar, Arşiv Medyası & Statik Dosyalar (`public/`):**
  - `public/logos/` (`project-emblem.svg`, `saglik-hakki-dernegi-light.png`, `saglik-hakki-dernegi-dark.png`, `hafiza-ve-genclik.png`, `og-cover-tr-1200x630.png`, `og-cover-en-1200x630.png`, `favicon-512.png`)
  - `public/archive-media/` (Doğrulanmış tarihî belgeler + özel müze gravürleri)
  - `public/sunum/` (`tibbin-hafizasi-sunum-tr.pdf`, `memory-of-medicine-deck-en.pdf` — 16 slaytlık TR & EN PDF sunumları; etkileşimli sunum rotası `/tr/sunum` ve `/en/sunum`)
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
Künye, logolar, 34 vaka veri seti, %100 görsel kapsama ve iki dilli içerik tamamlanmıştır. `hafiza.saglikhakki.net` GitHub + Firebase App Hosting üzerinde aktif ve yayındadır.
