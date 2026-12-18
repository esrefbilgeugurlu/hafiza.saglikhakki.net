> **Not:** Tarihsel v1 kurulum istemidir; güncel sayılar ve kurallar için [README.md](../README.md) ve Bakım Rehberi geçerlidir.

# Google Antigravity Final Sistem İstemi — İki Dilli Sürüm (TR / EN)

Bu paketteki `data/`, `types/`, `config/` ve `public/` klasörleriyle birlikte Google Antigravity'ye aşağıdaki istemi verin:

---

**"Tıbbın Hafızası / Memory of Medicine"** (`https://hafiza.saglikhakki.net`) adlı iki dilli (Türkçe & İngilizce), açık erişimli dijital hafıza mekânını Next.js (App Router) + TypeScript + Tailwind CSS ile inşa ediyoruz.

### 1. İKİ DİLLİ MİMARİ (TR / EN) VE TEK GERÇEKLİK KAYNAĞI
- **Rota Yapısı:** Tüm sayfalar `/[locale]/...` (`tr` ve `en`) altında çalışsın; kök `/` adresi otomatik olarak `/tr`'ye yönlendirsin (veya varsayılan `tr` olarak açılsın). Header'da tek tıkla çalışan **`TR | EN`** dil değiştirici bulunsun; dil değiştiğinde kullanıcı aynı sayfada ve (açıksa) aynı vaka ID'sinde kalsın.
- **Tek Gerçeklik Kaynağı (Single Source of Truth):**
  - Türkçe veriler: `data/tr/vakalar.json` (34 vaka), `nesneler.json` (9), `golge-arsiv.json` (14+11), `etik-cizelge.json` (20), `gelecek-rehber.json`, `editoryal-metinler.json`.
  - İngilizce veriler: `data/en/` altındaki birebir aynı ID'li 6 dosya.
  - Görsel kayıt haritası: `data/archive-media.json` (34 vakanın tamamı için kamu malı belge veya özel müze gravürü).
  - Arayüz metinleri ve yapılandırma: `data/i18n-ui.json` ve `data/site-config.json`.
- **Halüsinasyon Yasağı:** Kesinlikle yeni veya uydurma tarihsel vaka, isim, istatistik ya da kaynak ekleme. Tüm arayüz etiketlerini `data/i18n-ui.json`'dan oku.

### 2. GÖRSEL ETİK, MARKA UYUMU VE TASARIM SİSTEMİ
- **Renk Paleti (`data/site-config.json`):**
  - Zemin: Arşiv Kâğıdı `#F5F2EB` (açık) / Koyu Taş `#141311` (koyu)
  - Metin: Mürekkep `#1C1B18` (açık) / `#EAE6DD` (koyu)
  - **Sağlık Hakkı Kurumsal Laciverti:** `#13294B` (ana bağlantılar, kurumsal vurgular ve başlık şeritleri)
  - Arşiv Mavisi (Kanıt Rozeti): `#2B4C6F`
  - Oksit Bordo (İktidar / İhlal): `#8C2D2D`
  - Direniş Yeşili (Karşı-Bellek / Kazanım): `#3A5A40`
- **Tipografi:** Google Fonts `Newsreader` (serif başlıklar), `Inter` (gövde metni), `JetBrains Mono` (tarih, arşiv kodu ve kanıt rozetleri).
- **Travma Pornosuna Hayır:** Tıbbi şiddet veya şok edici fotoğraf kullanma. Minimalist SVG nesne çizimleri, tipografik boş çerçeveler ve editoryal müze düzeni kur.
- **İçerik Notu (Content Advisory):** `i18n-ui.json -> content_advisory` içeriğiyle tek tıkla kapatılabilen, dingin bir üst bilgi şeridi ekle.

### 3. VAKA ÇEKMECESİ (`CaseDrawer`) VE ŞEFFAFLIK
- Her vaka 4 sekmeli erişilebilir bir çekmecede açılsın: (1) İktidar İlişkisi, (2) Silinen İsimler, (3) Direniş & Karşı-Bellek, (4) Bugünkü İzler & Kaynaklar.
- Her vakada `kanit_seviyesi` rozeti ve `belirsizlik_ve_sinir` şeffaflık kutusu zorunlu olsun. `Söylenti vs. Arşiv İncelemesi` / `Myth vs. Archive Investigation` ve `İkincil Antik Aktarım` / `Secondary Classical Transmission` vakalarında bu kutu özel vurguyla gösterilsin.

### 4. KURUMSAL FOOTER, SEO VE GİZLİLİK
- `config/seo-next-metadata.ts` (`hreflang` + OG + JSON-LD), `config/sitemap.ts` ve `public/robots.txt` dosyalarını bağla.
- Footer'da **Sağlık Hakkı Derneği** (`/logos/saglik-hakki-dernegi-light.png`; koyu modda `saglik-hakki-dernegi-dark.png` veya `brightness-0 invert opacity-90` fallback) ve **Hafıza ve Gençlik** (`/logos/hafiza-ve-genclik.png` veya `site-config.json`'daki kaynak URL fallback) logoları, iki dilli sorumluluk reddi metni, `saglikhakki.net` ve `hafizavegenclik.org/projeler` bağlantıları, `CC BY-NC-SA 4.0` lisansı ve "Kaynak Öner / Düzeltme Bildir" (`mailto:bilgi@saglikhakki.net`) bağlantısı yer alsın.
- `/[locale]/gizlilik` sayfasında `site-config.json`'daki çerezsiz gizlilik bildirimi ve künye (`kunye_taslak`) alanını sun.

### 5. SAYFA ROTALARI (8 ROTA × 2 DİL)
1. `/[locale]` — Ana mesaj manifestosu, 4 temel soru, etkileşimli kronolojik zaman tüneli + 5 sahneli kaydırmalı (scrollytelling) giriş + 4 temel sütun
2. `/[locale]/nesneler` — 9 gündelik nesnenin gizli faturası
3. `/[locale]/golge-arsiv` — 2 sekmeli anıt: İsmi Geri Verilenler (14) + Arşivsel Sessizlik (11 boş çerçeve)
4. `/[locale]/atlas` — 34 vakanın kronolojik, kapsam, eksen ve canlı arama filtreli arşivi
5. `/[locale]/direnis` — 20 etik/hukuki dönüm noktası çizelgesi (`bagli_vaka_idler` ile tek tık vaka bağlantılı)
6. `/[locale]/gelecek` — "Sömürü mü, Dışlanma mı?" köprüsü + 4 paydaşlı çözüm gündemi + Yazdırılabilir 5 Onam Sorusu kartı
7. `/[locale]/metodoloji` — 4 metodoloji ilkesi, "Söylenti vs. Arşiv" örnekleri ve 34 vaka ile 20 etik dönüm noktasının tüm kaynaklarını toplayan aranabilir akademik kaynakça
8. `/[locale]/gizlilik` — Çalışmanın amacı, çerezsiz gizlilik/KVKK bildirimi, açık lisans ve künye
