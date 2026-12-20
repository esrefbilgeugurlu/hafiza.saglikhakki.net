# Bakım ve Uzun Vadeli Arşivleme Rehberi / Maintenance Guide

Bu rehber **Tıbbın Hafızası / Memory of Medicine** (`https://hafiza.saglikhakki.net`) projesinin teknik tutarlılığını, dış kaynak link sağlığını ve Zenodo akademik sürüm arşivlemesini uzun vadede korumak için hazırlanmıştır.

---

## 1. Aylık Otomatik Bağlantı Çürümesi (Link-Rot) Kontrolü

- **İş Akışı:** `.github/workflows/link-health.yml` her ayın 1'inde (`06:00 UTC`) otomatik çalışır (veya GitHub Actions → *Monthly External Link Health Check* → *Run workflow* üzerinden istenen anda manuel başlatılabilir).
- **Komut:** `node scripts/check-external-links.mjs --report link-health-report.md --no-fail`
- **Sınıflandırma:**
  - **Hard Broken (`404`, `410`, `5xx`, ağ/zaman aşımı):** Gerçek kırık veya taşınmış bağlantı. İş akışı bu durumda otomatik bir **GitHub Issue** açar ve her kırık bağlantı için **Wayback Machine** kurtarma bağlantısı (`https://web.archive.org/web/*/<url>`) üretir.
  - **Bot-Gated / Soft Warning (`401`, `403`, `429`):** Akademik yayıncıların (`NEJM`, `Science`, `JAMA`, `SALT` vb.) otomatik bot korumalarıdır; raporda uyarı olarak listelenir ancak sahte hata sayılmaz. Gerektiğinde tarayıcıdan manuel kontrol edilip bırakılır.

### Kırık Link Kurtarma Adımları
1. Otomatik açılan GitHub Issue içindeki Wayback Machine bağlantısına giderek ilgili kaynağın en yakın tarihli tam arşiv görüntüsünü doğrulayın.
2. Mümkünse önce resmi kurumun/derginin yeni kalıcı DOI veya güncel arşiv URL'siyle, bulunamıyorsa doğrulanmış Wayback Machine kalıcı snapshot URL'siyle ilgili `data/tr/*.json` ve `data/en/*.json` kayıtlarını güncelleyin.
3. Düzeltme sonrası Issue'yu kapatın.

---

## 2. İçerik Güncelleme & Her Değişiklikte Otomatik CI Kontrolü

- `.github/workflows/ci-parity.yml`, `main` dalına yapılan her `push` ve `pull_request` işleminde otomatik çalışır:
  1. `node scripts/verify-parity.mjs` — TR & EN vaka (`75`), nesne (`14`), Gölge Arşiv (`24+20`), etik eşik (`43`), toplam kaynak sayısı eşitliği (`>= 373` vaka kaynağı, `>= 416` toplam kayıt), `8` ana eksen sınırı, Atlas kanıt katmanı sınırı (`5` standart etiket), tıpkıbasım dosyalarının varlığı ve `CITATION.cff` DOI kontrolü.
  2. `npx tsc --noEmit && npm run build` — Tip güvenliği ve statik sayfa üretimi.
  3. `node scripts/verify-parity.mjs --check-sitemap` — `sitemap.xml` üretim bütünlüğü.
- Yerel bir içerik veya PDF değişikliği yaptığınızda commit öncesi sırayla çalıştırın:
  ```bash
  node scripts/generate-presentation-pdfs.mjs
  node scripts/generate-facilitator-guide-pdfs.mjs
  node scripts/verify-parity.mjs && npx tsc --noEmit && npm run build
  ```

---

## 2a. Arşiv Görseli Ekleme / Değiştirme (Duyarlı Görsel Varyantları · G60)

- Kartlar, küçük önizlemeler ve satır içi figürler `data/image-variants.json` içindeki WebP varyantlarını (`public/archive-media/w/`) `srcset` ile kullanır; büyütme/lightbox ekranları her zaman orijinal dosyayı gösterir.
- `public/archive-media/` altına yeni bir görsel eklediğinizde veya bir görseli değiştirdiğinizde commit öncesi çalıştırın:
  ```bash
  npm run images
  ```
  Bu komut 320/640/960 piksellik ve tam boyutlu WebP kopyalarını üretir ve manifesti günceller. Varyantı eksik görsel olduğunda `verify-parity.mjs` (G60) CI'da hata verir.
- Komut `sharp` kütüphanesini kullanır (`next` paketinin isteğe bağlı bağımlılığı olarak `npm ci` ile kurulur).

---

## 3. Yıllık Bakım & Yeni Sürüm (Zenodo DOI) Arşivleme Kontrol Listesi

Proje yeni birincil belgeler, yeni vakalar veya yıllık editoryal revizyonlarla güncellendiğinde:

1. **Veri & Künye Güncellemesi:**
   - Yeni vaka veya birincil belge eklendiğinde hem `data/tr/*.json` hem `data/en/*.json` dosyalarını paralel güncelleyin; [CITATION.cff](CITATION.cff) içindeki `version` ve `date-released` alanlarını yükseltin (ör. `2.2.0` veya `3.0.0`).
   - Dış danışma kurulu oluştuğunda `data/site-config.json` içindeki `akademik_danisma` alanını doldurun.
2. **PDF Yeniden Derleme:**
   - Eğitmen Kılavuzu PDF'leri sabit sürüm etiketi taşımaz; `20` slaytlık sunumları veya A4 Eğitmen Kılavuzlarını yalnızca **içerik değiştiğinde** macOS üzerinden yeniden üretip sayfa sayısı ve metin seçilebilirliğini kontrol edin.
3. **Yeni GitHub Release → Yeni Sürüm Anlık Görüntüsü (Aynı Kavram DOI Altında):**
   - Yalnızca bilinçli sürüm kararıyla yeni etiketle Release yayınlayın (ör. `gh release create v2.6.1 ...`).
   - Zenodo, sabit **Concept DOI (`10.5281/zenodo.25111010`)** altında otomatik olarak o sürüme özel yeni bir sürüm anlık görüntüsü üretir.
4. **Canlı Yayın (Otomatik Rollout):**
   - Firebase App Hosting üzerinde `main` dalına otomatik rollout açıktır; `origin/main`'e yapılan her push otomatik olarak canlıya dağıtılır.
   - Elle dağıtım yalnızca yedek yöntemdir: `npx -y firebase-tools@latest deploy --only apphosting --project hafiza-saglikhakki --non-interactive`
5. **6 Aylık Güncellik Turu:**
   - `node scripts/verify-parity.mjs` çıktısında raporlanan zaman-duyarlı ifadeleri (`"itibarıyla 20XX"` / `"as of ... 20XX"`), devam eden davaları (`Lacks v. Ultragenyx`; Montreal toplu davası `Tanny c. Royal Victoria Hospital, 2025 QCCS 3590`) ve meslek örgütü süreçlerini (Basson hakkındaki disiplin süreci), FDA FDORA kılavuz durumunu ve mevzuat izlemelerini (`AB 2026/2648`, `H5`) altı ayda bir gözden geçirin.
