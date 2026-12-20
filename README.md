# Tıbbın Hafızası / Memory of Medicine (`v2.8.0`)

**Canlı Adresler:** `https://hafiza.saglikhakki.net/tr` · `https://hafiza.saglikhakki.net/en`  
**Yürütücü:** Sağlık Hakkı Derneği (`https://saglikhakki.net` · `bilgi@saglikhakki.net`)  
**Program Bağlamı:** Hafıza Merkezi – Hafıza ve Gençlik Programı (`https://hafizavegenclik.org/`)  
**Kalıcı Akademik Atıf (Tek Kavram DOI):** `https://doi.org/10.5281/zenodo.25111010`

## Mimari ve İçerik Yapısı (Next.js App Router + TypeScript + Tailwind CSS)

- **Tek Gerçeklik Kaynağı (`data/`):**
  - `data/site-config.json` — Kurumsal kimlik, `#13294B` SH Mavisi, logolar, SEO, künye, çerezsiz gizlilik ve canlı sürüm/güncelleme bilgisi
  - `data/i18n-ui.json` — Tüm TR & EN arayüz metinleri, sekmeler, filtreler ve İçerik Notu
  - `data/archive-media.json` — vaka görselleri (77/77 dosya için açık lisanslı arşiv/belge görseli ya da veri grafiği; görseli henüz seçilmemiş bir dosya açık etiketli tipografik çerçeveyle gösterilir; duyarlı WebP varyantlı), nesne, Gölge Arşiv ve etik eşik görselleri (lisans ve telif kredileriyle)
  - `data/citation-verification.json` — Tüm 460 kaynak kaydı için doğrulanmış provenans bilgisi (`verified_by`, `verified_at`, `method`)
  - `data/tr/` & `data/en/` — `%100` ID eşli 77 vaka (`411` vaka kaynağı), `17` nesne, `33+31` Gölge Arşiv kaydı, `49` biyoetik dönüm noktası, `16` birincil belge (`15`'i tıpkıbasımlı, DSÖ bildirgesi editoryal belge kartıyla; bunların `4`'ü BOA belgesi), `20` slaytlık sunum ve 4 atölye modülü verisi (`sunum.json`), Adil Tıp rehberi ve editoryal metinler
  - `public/open-data/` — `scripts/generate-open-data.mjs` ile üretilen TR & EN açık veri paketleri (`CSV` & `JSON`, `CC BY-NC-SA 4.0`)
- **Şema & SEO (`types/`, `config/`):**
  - `types/archive.ts`, `config/seo-next-metadata.ts`, `config/sitemap.ts`
- **Otomasyon & Kalite Denetimi (`scripts/`, `.github/workflows/`):**
  - `scripts/verify-parity.mjs` — 77 vaka, `8` ana eksen, K1–K5/E-a..E-d kapsam kilidi, çapraz iç-bağlantı CI kilidi (etik eşik ↔ birincil belge, Adil Tıp kartları ↔ dosyalar dahil), per-case TR/EN kaynak katmanı eşitliği, `Y1/Y2/Y4/Y5/Y8`, etik eşik paritesi, G45 kimlik doğrulama (PMID/DOI/BOA), G56 belge/README sayaç kilidi, HTML/PDF sızıntı ve Concept DOI koruması
  - `scripts/generate-image-variants.mjs` (`npm run images`) — `public/archive-media/w/` altında 320/640/960 px ve tam boyutlu WebP varyantları ile `data/image-variants.json` manifesti (G60 CI kilidi; büyütme ekranları orijinali kullanır)
  - `scripts/build-client-data.mjs` — Çekmece ve arama için tembel yüklenen (`/data/drawer-{tr,en}.json`) temizlenmiş paketler
  - `scripts/generate-presentation-pdfs.mjs` & `scripts/generate-facilitator-guide-pdfs.mjs` — `< 3 MB` TR/EN sunum ve 4 sayfalık Eğitmen Kılavuzu PDF üreteçleri

## Geliştirme ve Yayın Komutları

```bash
npm install
npm run dev      # Yerel geliştirme sunucusu (http://localhost:3000)
npm run build    # Üretim derlemesi (prebuild otomatik çalışır)
npm run start    # Üretim sunucusu
```
