import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const SITE_CONFIG = JSON.parse(
  fs.readFileSync(path.join(ROOT, "data/site-config.json"), "utf8")
);
const VERSION = SITE_CONFIG.proje.surum;

function imgDataUri(relPath) {
  const abs = path.join(ROOT, "public", relPath.replace(/^\//, ""));
  const buf = fs.readFileSync(abs);
  const ext = path.extname(abs).toLowerCase();
  const mime =
    ext === ".svg"
      ? "image/svg+xml"
      : ext === ".png"
        ? "image/png"
        : "image/jpeg";
  return `data:${mime};base64,${buf.toString("base64")}`;
}

function escapeHtml(s) {
  return String(s)
    .replace(/`/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const CONTENT = {
  tr: {
    docTitle: `Tıbbın Hafızası — Eğitmen ve Atölye Kolaylaştırıcı Kılavuzu (${VERSION})`,
    topLabel: "SAĞLIK HAKKI DERNEĞİ · HAFIZA MERKEZİ – HAFIZA VE GENÇLİK PROGRAMI",
    title: "Tıbbın Hafızası — Eğitmen ve Atölye Kolaylaştırıcı Kılavuzu",
    subtitle:
      "Tıp ve Sağlık Bilimleri Dersleri, Gençlik Atölyeleri ve Sivil Toplum Buluşmaları İçin Uygulamalı Kullanım Rehberi",
    summaryStrip:
      "54 Belgeli Vaka · 14 Tıbbi Nesne · 41 Gölge Arşiv Kaydı (22+19) · 35 Etik Dönüm Noktası · 20 Slaytlık Sunum · CC BY-NC-SA 4.0 · hafiza.saglikhakki.net",
    footerLeft: `Tıbbın Hafızası · Eğitmen & Atölye Kılavuzu (${VERSION} · CC BY-NC-SA 4.0)`,
    footerRight: "hafiza.saglikhakki.net · bilgi@saglikhakki.net",
    sec1Title: "1. Amaç, Bilim Yanlısı Çerçeve ve Kolaylaştırıcı İlkeleri",
    whoLabel: "Bu Kılavuz Kimin İçin?",
    whoText:
      "Tıp, hemşirelik, ebelik, eczacılık, halk sağlığı, hukuk ve sosyoloji akademisyenleri; öğrenci toplulukları ve gençlik/STK atölye kolaylaştırıcıları.",
    stanceLabel: "Temel Yaklaşım",
    stanceText:
      "Tıbbın Hafızası modern tıbba, aşılara veya klinik araştırmalara karşı değil; bilimin kimseyi dışlamadan, kimsenin kırılganlığını istismar etmeden, şeffaflık ve rıza güvencesiyle ilerlemesi için oluşturulmuş açık eğitim kaynağıdır. Arşive giren her dosya beş zorunlu koşulu (tıp öznesi K1, beden-rıza-iktidar bağı K2, en az iki bağımsız kanıt K3, bugüne uzanan iz K4 ve yaşayan kişiler ilkesi K5) ile tek konu ve hassasiyet kurallarını karşılamak zorundadır.",
    principlesHeading: "4 Kolaylaştırıcı İlkesi",
    principles: [
      {
        title: "1. Travma-Duyarlı Anlatım",
        body: "Sergide grafik şiddet görüntüsü kullanılmaz; oturum başında içerik notunu paylaşın ve katılımcılara diledikleri an kısa mola verme özgürlüğü tanıyın.",
      },
      {
        title: "2. Kanıt ve Sınır Şeffaflığı",
        body: 'Her dosyadaki "Belirsizlik ve Arşiv Sınırı" kutusunu mutlaka okutun; popüler söylentilerle birincil arşiv kayıtlarını ayırın.',
      },
      {
        title: "3. Aktör Karalaması Değil Yapısal Analiz",
        body: 'Tartışmayı "kötü hekim / kötü kurum" ikiliğinden çıkarıp tarihsel düzenleme boşluklarına, iktidar mekanizmalarına ve ortak etik standartların nasıl kazanıldığına yönlendirin.',
      },
      {
        title: "4. Hukuki ve Klinik Kesinlik",
        body: "Yoksulluk, dil engeli veya bilgi asimetrisi altında onamın gönüllülüğünün kendiliğinden varsayılamayacağını; geçerli aydınlatılmış onamın anlaşılır bilgi, soru sorma olanağı ve kayıpsız çekilme hakkı gerektirdiğini vurgulayın.",
      },
    ],
    sec2Title: "2. Üç Hazır Oturum Akışı (Süreye Göre)",
    tableHeaders: ["Oturum Formatı", "Süre", "Zaman Planı ve Uygulama Akışı"],
    sessions: [
      {
        format: "Seçenek 1: Fakülte Dersi (Biyoetik / Halk Sağlığı)",
        duration: "45 dk",
        steps: [
          "0–10 dk: 20 Slaytlık Sunum'dan Slayt 01–04 ile kavramsal çerçeve (İstismar ve Dışlanma eksenleri).",
          '10–25 dk: `/tr/nesneler` "Atölye Modu"nda 3 nesnenin (Spekulum, Nabız Oksimetresi, Aydınlatılmış Onam Süreci) gizli faturasını açma.',
          "25–40 dk: Seçilen 1 vaka çifti üzerinden sınıf tartışması (örn. 1527 Osmanlı Rıza Senetleri vs. 1947 Nürnberg Kodu).",
          "40–45 dk: 5 Onam Sorusu Cep Kartı'nın dağıtımı/paylaşımı.",
        ],
      },
      {
        format: "Seçenek 2: Üniversite Semineri",
        duration: "90 dk",
        steps: [
          "0–20 dk: 20 Slaytlık Sunum (özet geçiş).",
          "20–50 dk: 4 küçük grup çalışması — her gruba aşağıdaki 4 Tematik Modül'den biri verilir; gruplar `hafiza.saglikhakki.net/tr/atlas` üzerinden vaka dosyalarını ve birincil belge tıpkıbasımlarını inceler.",
          '50–75 dk: Grup sunumları ve 4 temel soru ("İktidar kimdeydi? Kimin adı silindi? Nasıl direnildi? Bugün ne değişmeli?") sentezi.',
          "75–90 dk: Çok paydaşlı çözüm masası (Kamu, Akademi, İlaç/Sağlık Teknolojisi, STK) ve kapanış.",
        ],
      },
      {
        format: "Seçenek 3: Gençlik / STK Atölyesi",
        duration: "180 dk",
        steps: [
          "0–30 dk: Tanışma, İçerik Notu, 20 Slaytlık Sunum ve `/tr/nesneler` Atölye Modu ısınması.",
          "30–75 dk: Zaman & Mekân Atlası Harita keşfi ve 4 Tematik Grup Çalışması.",
          "75–90 dk: Ara.",
          '90–130 dk: Gölge Arşiv (22 İsim + 19 Boş Çerçeve) okuması ve "Hekim–Hasta 5 Onam Sorusu Rol Oyunu".',
          "130–165 dk: Çok paydaşlı Adil Tıp Gündemi (FDORA 2022, Hasta Danışma Kurulları, MPP, DNDi, Mind the Gap) üzerine aksiyon fikirleri.",
          "165–180 dk: Yansıtma, geri bildirim ve açık arşiv katkı çağrısı.",
        ],
      },
    ],
    sec3Title: "3. Dört Tematik Vaka Tartışma Modülü (Hazır Grup Kartları)",
    casesLabel: "Vakalar:",
    promptsLabel: "Tartışma Soruları:",
    modules: [
      {
        title: "Modül A — Rıza Bir İmza Kâğıdı Değildir (Araştırma Etiği & Beden)",
        cases:
          "#02 Osmanlı Şer'iyye Sicilleri Cerrahi Rıza Senetleri (1527–1677), #11 Walter Reed Sarı Humma Sözleşmeleri (1900), #21 Tuskegee (1932–1972) & 1979 Belmont Raporu, #28 Henrietta Lacks (1951–2026), #38 Birleşik Krallık Kontamine Kan Soruşturması (1970–2024), #44 Alder Hey & 2004 İnsan Dokusu Yasası (1988–2006), #45 Havasupai (1990–2010).",
        prompts:
          '1527 kadı sicili ibra belgesi ile 1900 Walter Reed sözleşmesi ve modern aydınlatılmış onam arasındaki temel fark nedir? Alder Hey (2004) ve Kontamine Kan (2024) soruşturmaları kurumsal güvensizlik ve "uygun onam" ilkesi hakkında ne öğretir?',
      },
      {
        title: "Modül B — Söylenti vs. Arşiv ve Bilimsel Dürüstlük",
        cases:
          "#13 Seydibeşir Belge Sınavı (1914–1921, 1921 TBMM Zabıt Ceridesi s. 328–329 tıpkıbasımı), #10 Britanya Hindistanı & Mulkowal Olayı (1896–1907, Haffkine'in aklanması), #20 Lübeck BCG (1930) & Elixir Sulfanilamide (1937).",
        prompts:
          "Popüler söylentiyi birincil arşivle test etmek sağlık okuryazarlığını nasıl güçlendirir? Üretim/sterilite kazalarını tartışırken aşı ve bilim karşıtlığına düşmeden kalite kontrolü (GMP) ve şeffaf soruşturmanın önemi nasıl anlatılır?",
      },
      {
        title: "Modül C — İçeriden Etik İtiraz, Damga & Beden Özerkliği",
        cases:
          "#15 Öncü Kadın Hekimler (İrini Ana Piliyoti, Dr. Zaruhi Kavalcıyan & Dr. Safiye Ali), #16 Heybeliada Sanatoryumu ve Verem Damgası (1924–2005), #33 Talidomid (Dr. Frances Kelsey), #32 Willowbrook & Dr. Henry Beecher (1966), #34 Sovyet Cezalandırıcı Psikiyatrisi (Dr. Semyon Gluzman), #40 Prof. Dr. Türkan Saylan (Cüzzam), #41 Asbest/Dilovası & Bilim Özgürlüğü, #42 Nüfus Planlaması Kanunu ve Eş Rızası (1983), #46 Bekâret Muayeneleri & TCK 287 (1994–2004), #47 İstanbul Protokolü (1999–2022), #48 Kot Taşlama İşçileri ve Hekim Dayanışması.",
        prompts:
          'Hangi koşullarda hekimler ve sağlık emekçileri kendi kurumsal/hukuki sistemlerinin içinden etik itiraz üretebilmiştir? Sanatoryum tecridi, 2827 s. Kanun md. 6 eş rızası hükmü, TCK m. 287, İstanbul Protokolü ve Dilovası bulguları üzerinden "beden özerkliği, hekim bağımsızlığı ve kamunun bilme hakkı" gerilimi nasıl tartışılır?',
      },
      {
        title: "Modül D — 21. Yüzyılda Veri, Algoritma ve Çok Paydaşlı Adil Erişim",
        cases:
          "#50 Varsayılan İnsan Normu (%78 GWAS — Sirugo et al. 2019, eGFR/spirometri reformları), #51 Nabız Oksimetresi & Algoritma Önyargısı (2019–2020), #52 Güncel Klinik Araştırma Ekolojisi (ICH-GCP, TRUST Kodu), #53 10/90 Açığı, #54 Nadir Hastalıklar ve Pazar Münhasırlığı.",
        prompts:
          "Kötü niyet olmaksızın da klinik cihazlar ve yapay zekâ neden eşitsizlik üretebilir? Kamu, akademi, ilaç/sağlık teknolojisi ekosistemi ve hasta örgütleri (FDORA 2022 — Haziran 2024 taslağı Şubat 2025'te mahkeme kararıyla geri yüklendi, Aralık 2026 itibarıyla nihai kılavuz yok; hasta danışma kurulları, MPP, DNDi) bu açığı kapatmak için hangi somut rolleri üstlenebilir?",
      },
    ],
    sec4Title: "4. Uygulamalı Egzersizler ve Zor Sorular Rehberi",
    exercises: [
      {
        title: 'Egzersiz 1 — "Nesnelerin Faturası" Atölye Modu (15 dk)',
        body: '`/tr/nesneler` sayfasını yansıtın ve üstteki "Gizli Faturaları Gizle (Atölye Modu)" düğmesini açın. Katılımcılara yalnızca nesnenin "Görünür Yüzü"nü okuyup şu soruyu sorun: "Bu gündelik nesnenin geliştirilmesinde veya standartlaşmasında kimlerin görünmeyen payı olabilir?" Yanıtları aldıktan sonra kartı açıp belgeli tarihi birlikte okuyun.',
      },
      {
        title: "Egzersiz 2 — 5 Onam Sorusu Rol Oyunu (15 dk)",
        body: "İkili gruplarda biri hekim/araştırmacı, diğeri hasta/katılımcı rolüne girsin. `/tr/gelecek` sayfasındaki yazdırılabilir 5 Onam Sorusu kartını kullanarak (1. Standart tedavi mi araştırma mı? 2. Riskler ve alternatifler neler? 3. Veri ve biyolojik örnekler başka amaçla kullanılacak mı? 4. Reddedersem veya çekilirsem mevcut bakımım etkilenir mi? 5. Bu bir araştırmaysa bağımsız etik kurul onayı var mı ve araştırmaya bağlı zararlar için hangi güvence veya tazmin mekanizması bulunuyor?) 5 dakikalık bir bilgilendirme görüşmesi canlandırın ve iletişimdeki güç asimetrisini tartışın.",
      },
    ],
    faqTitle: "Atölyelerde Sık Gelen 3 Zor Soruya Kısa Yanıt Çerçevesi",
    faqs: [
      {
        q: '"Bu çalışma aşıya veya modern tıbba karşı mı?"',
        a: "Hayır. Arşiv aşıların ve modern tıbbın hayat kurtarıcı değerini açıkça teslim eder (ör. Osmanlı–Cumhuriyet aşı hafızası, 224 Sayılı Kanun, Haffkine ve BCG bağlamları); eleştirilen şey bilim değil, rızasızlık, denetimsizlik ve dışlanmadır.",
      },
      {
        q: '"Hekimleri tek taraflı suçlu mu gösteriyorsunuz?"',
        a: "Hayır. Sergi her ihlalin yanında içeriden etik itiraz üreten hekimleri (Frances Kelsey, Henry Beecher, Semyon Gluzman, Nusret Fişek, Türkan Saylan, Türk göğüs hastalıkları hekimleri) aynı görünürlükle belgeler.",
      },
      {
        q: '"İlaç endüstrisini veya kamu kurumlarını toptan hedef mi alıyorsunuz?"',
        a: "Hayır. Arşiv aktör karalaması yerine yapısal gerilimleri ve ortak standartları (ICH-GCP, FDORA 2022, TRUST Kodu, MPP, DNDi, şeffaf erişim sözleşmeleri) merkeze alır; tüm paydaşları ortak çıta yükseltmeye davet eder.",
      },
    ],
    sec5Title: "5. Kapanış, Açık Lisans, Atıf ve Katkı",
    reflectionLabel: "Yansıtma Soruları (5 dk)",
    reflectionText:
      "Bugün ilk kez öğrendiğiniz tarihsel bir kazanım hangisiydi? Kendi mesleki/gündelik pratiğinizde hangi 1 soruyu ya da standardı yanınızda götürüyorsunuz?",
    licenseLabel: "Açık Lisans",
    licenseText:
      "Tüm materyaller CC BY-NC-SA 4.0 lisansıyla ticari olmayan eğitim ve araştırma amaçlı serbestçe kullanılabilir ve çoğaltılabilir.",
    citationLabel: "Önerilen Atıf (APA 7)",
    citationText:
      "Uğurlu, E. B., & Sağlık Hakkı Derneği. (2026). Tıbbın Hafızası / Memory of Medicine: Digital Archive on Bodies, Power, and Equitable Healthcare [Dijital arşiv]. Zenodo. https://doi.org/10.5281/zenodo.25111010",
    contactLabel: "İletişim ve Açık Katkı",
    contactText:
      "Yeni birincil belge, düzeltme önerisi veya atölye geri bildirimleri için: bilgi@saglikhakki.net · hafiza.saglikhakki.net",
  },
  en: {
    docTitle: `Memory of Medicine — Educator & Workshop Facilitator Guide (${VERSION})`,
    topLabel:
      "HEALTH RIGHT ASSOCIATION · TRUTH JUSTICE MEMORY CENTER – MEMORY AND YOUTH PROGRAM",
    title: "Memory of Medicine — Educator & Workshop Facilitator Guide",
    subtitle:
      "Practical Teaching & Discussion Handbook for Medical Humanities Seminars, Health-Science Classrooms, and Civil-Society Workshops",
    summaryStrip:
      "54 Documented Dossiers · 14 Medical Objects · 41 Shadow Archive Records (22+19) · 35 Ethics Milestones · 20-Slide Deck · CC BY-NC-SA 4.0 · hafiza.saglikhakki.net",
    footerLeft: `Memory of Medicine · Educator & Workshop Guide (${VERSION} · CC BY-NC-SA 4.0)`,
    footerRight: "hafiza.saglikhakki.net · bilgi@saglikhakki.net",
    sec1Title: "1. Purpose, Pro-Science Framework & Facilitation Principles",
    whoLabel: "Who Is This Guide For?",
    whoText:
      "Faculty in medicine, nursing, midwifery, pharmacy, public health, bioethics, law, and sociology; student societies; and youth/civil-society facilitators.",
    stanceLabel: "Core Stance",
    stanceText:
      "Memory of Medicine is not against science, vaccines, or clinical research. It is an open educational archive built to strengthen trustworthy, transparent, and inclusive healthcare grounded in informed consent and shared accountability. Every published dossier passes five mandatory inclusion conditions (medicine as actor C1, body/consent/power link C2, >=2 independent sources C3, present-day trace C4, living-persons discipline C5) plus single-subject and sensitivity checks.",
    principlesHeading: "4 Facilitation Principles",
    principles: [
      {
        title: "1. Trauma-Informed Delivery",
        body: "No graphic photographs of violence or suffering are used; share the Content Advisory at the start and allow participants to step back whenever needed.",
      },
      {
        title: "2. Epistemological Transparency",
        body: 'Always read each dossier\'s "Uncertainty & Archival Limits" box aloud, separating verified primary records from popular myths and missing archives.',
      },
      {
        title: "3. Structural Analysis Over Villain Framing",
        body: "Guide discussion away from simplistic blame toward institutional governance gaps, historical power dynamics, and how enforceable ethical standards were won.",
      },
      {
        title: "4. Legal & Bioethical Precision",
        body: "Emphasize that consent obtained under poverty, language barriers, or institutional dependency cannot be presumed voluntary; valid informed consent requires understandable information, space for questions, and cost-free withdrawal.",
      },
    ],
    sec2Title: "2. Three Ready-to-Use Session Blueprints",
    tableHeaders: ["Session Format", "Duration", "Timing & Facilitation Flow"],
    sessions: [
      {
        format: "Option 1: Classroom Lecture (Bioethics / Public Health)",
        duration: "45 min",
        steps: [
          "0–10 min: Conceptual overview using Slides 01–04 of the 20-Slide Deck (Axes of Exploitation & Exclusion).",
          "10–25 min: Interactive reveal of 3 objects in `/en/nesneler` Workshop Mode (Vaginal Speculum, Pulse Oximeter, Informed Consent Process & Form).",
          "25–40 min: Focused comparison of 1 case pair (e.g., 1527 Ottoman Surgical Consent Deeds vs. 1947 Nuremberg Code).",
          "40–45 min: Distribute/display the printable 5 Informed Consent Questions pocket card (`/en/gelecek`).",
        ],
      },
      {
        format: "Option 2: University Seminar",
        duration: "90 min",
        steps: [
          "0–20 min: Guided walkthrough of the 20-Slide Deck.",
          "20–50 min: 4 small working groups assigned one Thematic Module each, inspecting full dossiers and zoomable primary facsimiles via `hafiza.saglikhakki.net/en/atlas`.",
          "50–75 min: Group briefings structured around the archive's 4 guiding questions (Who held power? Whose name was erased? How was it resisted? What must change today?).",
          "75–90 min: Multi-stakeholder equity synthesis (Regulators, Academia, Pharma/Health-Tech, Civil Society).",
        ],
      },
      {
        format: "Option 3: Youth / Civil-Society Workshop",
        duration: "180 min",
        steps: [
          "0–30 min: Welcome, Content Advisory, 20-Slide Deck overview, and `/en/nesneler` Workshop Mode icebreaker.",
          "30–75 min: Interactive Time & Space Atlas map exploration + 4 Thematic Group Case Labs.",
          "75–90 min: Break.",
          "90–130 min: Shadow Archive reading (22 Reclaimed Names + 19 Archival Silence Frames) and the 5-Question Informed Consent Role-Play.",
          "130–165 min: Co-designing practical takeaways around modern benchmarks (FDORA 2022, Patient Advisory Boards, MPP, DNDi, Mind the Gap).",
          "165–180 min: Reflection, wrap-up, and invitation to submit archival feedback.",
        ],
      },
    ],
    sec3Title: "3. Four Thematic Case Discussion Modules (Group Cards)",
    casesLabel: "Dossiers:",
    promptsLabel: "Discussion Prompts:",
    modules: [
      {
        title: "Module A — Consent Is an Active Process, Not a Signature",
        cases:
          "#02 Ottoman Sharia Court Surgical Consent Deeds (1527–1677), #11 Walter Reed Yellow Fever Contracts (1900), #21 Tuskegee (1932–1972) & 1979 Belmont Report, #28 Henrietta Lacks (1951–2026), #38 UK Infected Blood Inquiry (1970–2024), #44 Alder Hey & Human Tissue Act 2004 (1988–2006), #45 Havasupai (1990–2010).",
        prompts:
          'How do a 1527 Ottoman liability waiver (rıza-nâme) and a 1900 Walter Reed volunteer contract differ from modern informed consent? What do Alder Hey (2004) and the UK Infected Blood Inquiry (2024) teach about institutional accountability and "appropriate consent"?',
      },
      {
        title: "Module B — Myth vs. Archive & Scientific Rigor",
        cases:
          "#13 Ottoman WWI POWs & Seydibeşir (1914–1921, featuring the May 28, 1921 TBMM Proceedings pp. 328–329 facsimile), #10 British India & the Mulkowal Incident (1896–1907, Haffkine's 1907 exoneration), #20 Lübeck BCG (1930) & Elixir Sulfanilamide (1937).",
        prompts:
          "How does checking popular rumors against primary parliamentary or scientific records strengthen public health literacy? How can we examine historical contamination or safety tragedies transparently to reinforce GMP and regulatory oversight without feeding anti-vaccine misinformation?",
      },
      {
        title: "Module C — Internal Dissent, Stigma & Bodily Autonomy",
        cases:
          "#15 Pioneer Women Physicians (İrini Ana Piliyoti, Dr. Zaruhi Kavalcıyan & Dr. Safiye Ali), #16 Heybeliada Sanatorium & Tuberculosis Stigma (1924–2005), #33 Thalidomide (Dr. Frances Kelsey), #32 Willowbrook & Dr. Henry Beecher (1966), #34 Soviet Punitive Psychiatry (Dr. Semyon Gluzman), #40 Prof. Dr. Türkan Saylan (Leprosy), #41 Asbestos, Mesothelioma & Dilovası Right-to-Know (1978–2014), #42 Population Planning Law & Spousal Consent (1983), #46 Virginity Examinations & Penal Code Art. 287 (1994–2004), #47 Istanbul Protocol (1999–2022), #48 Denim Sandblasters & Physician Solidarity.",
        prompts:
          "What enabled clinicians and health workers to challenge unethical practices from within their own institutions? Using Heybeliada, Law No. 2827 Art. 6, Art. 287, the Istanbul Protocol, and Dilovası, how should classes discuss the tension between bodily autonomy, clinician independence, and the public's right to know?",
      },
      {
        title: "Module D — 21st-Century Data, Algorithms & Multi-Stakeholder Access",
        cases:
          "#50 Default Human Norm (~78% European GWAS — Sirugo et al., Cell 2019; eGFR & spirometry reforms), #51 Pulse Oximetry & Algorithmic Bias (2019–2020), #52 Contemporary Clinical Trial Ecology (ICH-GCP, TRUST Code), #53 The 10/90 Gap, #54 Rare Diseases & Market Exclusivity.",
        prompts:
          "How can clinical hardware and AI reproduce exclusion even without malicious intent? How can regulators, academia, health-tech/pharma ecosystems, and patient coalitions collaborate through concrete benchmarks (FDORA 2022 June 2024 draft restored by court order in Feb 2025 with no final guidance as of Dec 2026, patient advisory boards, MPP, DNDi) to narrow access and representation gaps?",
      },
    ],
    sec4Title: "4. Hands-On Exercises & Handling Tough Questions",
    exercises: [
      {
        title: 'Exercise 1 — "Hidden Cost of Objects" Workshop Mode (15 min)',
        body: 'Project `/en/nesneler` and toggle "Hide Historical Costs (Workshop Mode)." Read only the "Visible Surface" of 3–4 everyday clinical tools and ask participants whose unseen labor, risk, or ethical struggle may sit behind them; then reveal each card\'s documented history.',
      },
      {
        title: "Exercise 2 — 5 Consent Questions Role-Play (15 min)",
        body: "Pair participants as clinician/researcher and patient/participant using the printable 5 Essential Questions for Informed Consent card (`/en/gelecek`): (1) Standard clinical care or investigational research? (2) Known risks, side effects, and alternatives? (3) Storage or reuse of health data/biological samples? (4) Effect on regular care if I decline or withdraw? (5) If this is research, has it been approved by an independent ethics committee, and what compensation or coverage applies in case of research-related injury? Debrief power dynamics and plain-language communication.",
      },
    ],
    faqTitle: "Facilitator Responses to 3 Common Tough Questions",
    faqs: [
      {
        q: '"Is this archive anti-vaccine or anti-medicine?"',
        a: "No. It explicitly documents the lifesaving value of public vaccination and evidence-based care (e.g., Ottoman–Republican vaccine memory, Law No. 224, Haffkine and BCG context); its critique targets non-consensual coercion, weak oversight, and exclusion.",
      },
      {
        q: '"Does this portray physicians as villains?"',
        a: "No. Alongside abuses, the archive highlights clinicians who risked their careers to defend research ethics and patient dignity (Kelsey, Beecher, Gluzman, Fişek, Saylan, and Turkish pulmonologists).",
      },
      {
        q: '"Is this a one-sided attack on industry or governments?"',
        a: "No. Rather than villainizing actors, the exhibition analyzes structural tensions and elevates shared multi-stakeholder standards (ICH-GCP, FDORA 2022, TRUST Code, MPP, DNDi, transparent access frameworks).",
      },
    ],
    sec5Title: "5. Reflection, Open License, Citation & Contributions",
    reflectionLabel: "Closing Reflection (5 min)",
    reflectionText:
      "Which hard-won historical safeguard surprised you most today? Which single question or standard will you carry into your clinical, research, or civic practice?",
    licenseLabel: "Open License",
    licenseText:
      "Freely usable and adaptable for non-commercial teaching and research under CC BY-NC-SA 4.0.",
    citationLabel: "Suggested Citation (APA 7)",
    citationText:
      "Uğurlu, E. B., & Health Right Association. (2026). Tıbbın Hafızası / Memory of Medicine: Digital Archive on Bodies, Power, and Equitable Healthcare [Digital archive]. Zenodo. https://doi.org/10.5281/zenodo.25111010",
    contactLabel: "Contact & Open Contributions",
    contactText:
      "Submit primary sources, corrections, or classroom feedback via bilgi@saglikhakki.net · hafiza.saglikhakki.net.",
  },
};

function buildGuideHtml(locale) {
  const c = CONTENT[locale];
  const logoShDark = imgDataUri("/logos/saglik-hakki-dernegi-dark.png");
  const logoHg = imgDataUri("/logos/hafiza-ve-genclik.png");
  const projectEmblem = imgDataUri("/logos/project-emblem.svg");

  const principlesHtml = c.principles
    .map(
      (p) => `
      <div class="principle-card">
        <div class="card-heading">${escapeHtml(p.title)}</div>
        <p>${escapeHtml(p.body)}</p>
      </div>`
    )
    .join("");

  const sessionsRowsHtml = c.sessions
    .map(
      (s) => `
      <tr>
        <td class="col-format"><strong>${escapeHtml(s.format)}</strong></td>
        <td class="col-dur"><span class="dur-pill">${escapeHtml(s.duration)}</span></td>
        <td class="col-steps">
          <ul>
            ${s.steps.map((st) => `<li>${escapeHtml(st)}</li>`).join("")}
          </ul>
        </td>
      </tr>`
    )
    .join("");

  const modulesHtml = c.modules
    .map(
      (m) => `
      <article class="module-card">
        <h3>${escapeHtml(m.title)}</h3>
        <p class="module-cases"><strong>${escapeHtml(c.casesLabel)}</strong> ${escapeHtml(m.cases)}</p>
        <p class="module-prompts"><strong>${escapeHtml(c.promptsLabel)}</strong> ${escapeHtml(m.prompts)}</p>
      </article>`
    )
    .join("");

  const exercisesHtml = c.exercises
    .map(
      (ex) => `
      <div class="exercise-box">
        <div class="card-heading">${escapeHtml(ex.title)}</div>
        <p>${escapeHtml(ex.body)}</p>
      </div>`
    )
    .join("");

  const faqsHtml = c.faqs
    .map(
      (f) => `
      <div class="faq-item">
        <div class="faq-q">${escapeHtml(f.q)}</div>
        <div class="faq-a">${escapeHtml(f.a)}</div>
      </div>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="${locale}">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(c.docTitle)}</title>
<style>
  @page {
    size: A4 portrait;
    margin: 14mm 15mm 15mm 15mm;
  }
  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  html, body {
    margin: 0;
    padding: 0;
    background: #FFFFFF;
    color: #1C1B18;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, sans-serif;
    font-size: 9.8pt;
    line-height: 1.48;
  }
  .cover-banner {
    background: #13294B;
    color: #F5F2EB;
    border-radius: 6px;
    padding: 18px 22px 16px 22px;
    border-bottom: 4px solid #8C2D2D;
    margin-bottom: 16px;
  }
  .cover-top-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    padding-bottom: 10px;
    border-bottom: 1px solid rgba(245, 242, 235, 0.22);
    margin-bottom: 10px;
  }
  .cover-logos {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .logo-sh {
    height: 22px;
    width: auto;
  }
  .logo-sep {
    width: 1px;
    height: 20px;
    background: rgba(245, 242, 235, 0.3);
  }
  .logo-hg {
    height: 30px;
    width: auto;
    filter: invert(1) brightness(1.06);
  }
  .doc-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: ui-monospace, "SF Mono", Menlo, monospace;
    font-size: 7.8pt;
    letter-spacing: 0.04em;
    color: #EAE6DD;
    background: rgba(255, 255, 255, 0.1);
    padding: 4px 8px;
    border-radius: 4px;
  }
  .doc-badge img {
    width: 14px;
    height: 14px;
  }
  .top-kicker {
    font-family: ui-monospace, "SF Mono", Menlo, monospace;
    font-size: 7.6pt;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #E2B8B8;
    font-weight: 700;
    margin-bottom: 4px;
  }
  h1 {
    margin: 0;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 18pt;
    line-height: 1.18;
    font-weight: 700;
    color: #F5F2EB;
  }
  .cover-subtitle {
    margin: 5px 0 10px 0;
    font-size: 9.5pt;
    line-height: 1.35;
    color: #D8D3C8;
  }
  .summary-strip {
    font-family: ui-monospace, "SF Mono", Menlo, monospace;
    font-size: 7.4pt;
    color: #F5F2EB;
    background: rgba(140, 45, 45, 0.45);
    border: 1px solid rgba(245, 242, 235, 0.25);
    border-radius: 4px;
    padding: 5px 9px;
  }
  section {
    margin-bottom: 14px;
  }
  .page-break-sec {
    break-before: page;
    page-break-before: always;
  }
  .sec-title {
    margin: 0 0 10px 0;
    padding-bottom: 5px;
    border-bottom: 1.5px solid #13294B;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 13pt;
    font-weight: 700;
    color: #13294B;
    break-after: avoid;
    page-break-after: avoid;
  }
  .intro-grid {
    display: grid;
    grid-template-columns: 1fr 1.35fr;
    gap: 8px;
    margin-bottom: 8px;
    break-inside: avoid;
  }
  .info-panel {
    background: #FAF8F4;
    border: 1px solid #DED8CA;
    border-left: 3px solid #8C2D2D;
    border-radius: 4px;
    padding: 7px 10px;
  }
  .info-panel strong {
    display: block;
    font-size: 8.8pt;
    color: #13294B;
    margin-bottom: 2px;
  }
  .info-panel p {
    margin: 0;
    font-size: 8.6pt;
    color: #36332D;
  }
  .sub-heading {
    font-family: ui-monospace, "SF Mono", Menlo, monospace;
    font-size: 8pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #8C2D2D;
    margin: 6px 0 5px 0;
    break-after: avoid;
  }
  .principles-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 7px;
  }
  .principle-card {
    background: #FAF8F4;
    border: 1px solid #DED8CA;
    border-radius: 4px;
    padding: 7px 9px;
    break-inside: avoid;
  }
  .card-heading {
    font-weight: 700;
    font-size: 8.9pt;
    color: #13294B;
    margin-bottom: 2px;
  }
  .principle-card p, .exercise-box p {
    margin: 0;
    font-size: 8.4pt;
    color: #36332D;
    line-height: 1.38;
  }
  table.sessions-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 8.3pt;
    background: #FFFFFF;
  }
  table.sessions-table thead th {
    background: #13294B;
    color: #F5F2EB;
    text-align: left;
    padding: 6px 8px;
    font-size: 8.2pt;
    font-weight: 700;
  }
  table.sessions-table tbody td {
    border: 1px solid #D8D2C5;
    padding: 6px 8px;
    vertical-align: top;
  }
  table.sessions-table tbody tr {
    break-inside: avoid;
  }
  table.sessions-table tbody tr:nth-child(even) {
    background: #FAF8F4;
  }
  .col-format {
    width: 24%;
    color: #13294B;
  }
  .col-dur {
    width: 10%;
    text-align: center;
    white-space: nowrap;
  }
  .dur-pill {
    display: inline-block;
    background: #8C2D2D;
    color: #FFFFFF;
    font-family: ui-monospace, "SF Mono", Menlo, monospace;
    font-size: 7.8pt;
    font-weight: 700;
    padding: 2px 6px;
    border-radius: 999px;
  }
  .col-steps ul {
    margin: 0;
    padding-left: 14px;
  }
  .col-steps li {
    margin-bottom: 2px;
    line-height: 1.35;
  }
  .col-steps li:last-child {
    margin-bottom: 0;
  }
  .modules-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 7px;
  }
  .module-card {
    background: #FAF8F4;
    border: 1px solid #DED8CA;
    border-left: 3.5px solid #13294B;
    border-radius: 4px;
    padding: 7px 10px;
    break-inside: avoid;
  }
  .module-card h3 {
    margin: 0 0 3px 0;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 9.8pt;
    color: #13294B;
  }
  .module-cases, .module-prompts {
    margin: 0 0 2.5px 0;
    font-size: 8.3pt;
    line-height: 1.36;
    color: #36332D;
  }
  .module-prompts {
    margin-bottom: 0;
  }
  .module-cases strong, .module-prompts strong {
    color: #8C2D2D;
  }
  .exercises-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin-bottom: 8px;
  }
  .exercise-box {
    background: #FAF8F4;
    border: 1px solid #DED8CA;
    border-top: 3px solid #13294B;
    border-radius: 4px;
    padding: 8px 10px;
    break-inside: avoid;
  }
  .faq-list {
    display: grid;
    grid-template-columns: 1fr;
    gap: 6px;
  }
  .faq-item {
    background: #FFFFFF;
    border: 1px solid #DED8CA;
    border-left: 3px solid #8C2D2D;
    border-radius: 4px;
    padding: 6px 10px;
    break-inside: avoid;
  }
  .faq-q {
    font-weight: 700;
    font-size: 8.6pt;
    color: #8C2D2D;
    margin-bottom: 2px;
  }
  .faq-a {
    font-size: 8.3pt;
    color: #2D2A24;
    line-height: 1.36;
  }
  .closing-box {
    background: #FAF8F4;
    border: 1px solid #DED8CA;
    border-radius: 5px;
    padding: 9px 11px;
    break-inside: avoid;
  }
  .closing-row {
    margin-bottom: 5px;
    font-size: 8.4pt;
    line-height: 1.38;
  }
  .closing-row:last-child {
    margin-bottom: 0;
  }
  .closing-row strong {
    color: #13294B;
  }
  .footer-bar {
    margin-top: 10px;
    padding-top: 6px;
    border-top: 1px solid #DED8CA;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-family: ui-monospace, "SF Mono", Menlo, monospace;
    font-size: 7.4pt;
    color: #5E594F;
  }
</style>
</head>
<body>
  <header class="cover-banner">
    <div class="cover-top-row">
      <div class="cover-logos">
        <img src="${logoShDark}" alt="Sağlık Hakkı Derneği" class="logo-sh" />
        <span class="logo-sep"></span>
        <img src="${logoHg}" alt="Hafıza ve Gençlik" class="logo-hg" />
      </div>
      <div class="doc-badge">
        <img src="${projectEmblem}" alt="" />
        <span>${locale === "tr" ? `${VERSION} · A4 EĞİTMEN KILAVUZU` : `${VERSION} · A4 FACILITATOR GUIDE`}</span>
      </div>
    </div>
    <div class="top-kicker">${escapeHtml(c.topLabel)}</div>
    <h1>${escapeHtml(c.title)}</h1>
    <p class="cover-subtitle">${escapeHtml(c.subtitle)}</p>
    <div class="summary-strip">${escapeHtml(c.summaryStrip)}</div>
  </header>

  <section>
    <h2 class="sec-title">${escapeHtml(c.sec1Title)}</h2>
    <div class="intro-grid">
      <div class="info-panel">
        <strong>${escapeHtml(c.whoLabel)}</strong>
        <p>${escapeHtml(c.whoText)}</p>
      </div>
      <div class="info-panel">
        <strong>${escapeHtml(c.stanceLabel)}</strong>
        <p>${escapeHtml(c.stanceText)}</p>
      </div>
    </div>
    <div class="sub-heading">${escapeHtml(c.principlesHeading)}</div>
    <div class="principles-grid">
      ${principlesHtml}
    </div>
  </section>

  <section class="page-break-sec">
    <h2 class="sec-title">${escapeHtml(c.sec2Title)}</h2>
    <table class="sessions-table">
      <thead>
        <tr>
          <th>${escapeHtml(c.tableHeaders[0])}</th>
          <th>${escapeHtml(c.tableHeaders[1])}</th>
          <th>${escapeHtml(c.tableHeaders[2])}</th>
        </tr>
      </thead>
      <tbody>
        ${sessionsRowsHtml}
      </tbody>
    </table>
  </section>

  <section class="page-break-sec">
    <h2 class="sec-title">${escapeHtml(c.sec3Title)}</h2>
    <div class="modules-grid">
      ${modulesHtml}
    </div>
  </section>

  <section class="page-break-sec">
    <h2 class="sec-title">${escapeHtml(c.sec4Title)}</h2>
    <div class="exercises-grid">
      ${exercisesHtml}
    </div>
    <div class="sub-heading">${escapeHtml(c.faqTitle)}</div>
    <div class="faq-list">
      ${faqsHtml}
    </div>
  </section>

  <section>
    <h2 class="sec-title">${escapeHtml(c.sec5Title)}</h2>
    <div class="closing-box">
      <div class="closing-row">
        <strong>${escapeHtml(c.reflectionLabel)}:</strong>
        <em>${escapeHtml(c.reflectionText)}</em>
      </div>
      <div class="closing-row">
        <strong>${escapeHtml(c.licenseLabel)}:</strong>
        ${escapeHtml(c.licenseText)}
      </div>
      <div class="closing-row">
        <strong>${escapeHtml(c.citationLabel)}:</strong>
        ${escapeHtml(c.citationText)}
      </div>
      <div class="closing-row">
        <strong>${escapeHtml(c.contactLabel)}:</strong>
        ${escapeHtml(c.contactText)}
      </div>
    </div>
  </section>

  <footer class="footer-bar">
    <span>${escapeHtml(c.footerLeft)}</span>
    <span>${escapeHtml(c.footerRight)}</span>
  </footer>
</body>
</html>`;
}

function generateGuide(locale, outFileName) {
  const outDir = path.join(ROOT, "public/sunum");
  fs.mkdirSync(outDir, { recursive: true });
  const tmpHtml = `/tmp/tibbin-hafizasi-guide-${locale}.html`;
  const outPdf = path.join(outDir, outFileName);
  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "chrome-pdf-"));

  fs.writeFileSync(tmpHtml, buildGuideHtml(locale), "utf8");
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
  if (pages < 4 || pages > 5) {
    throw new Error(`Expected 4-5 pages in ${outPdf}, got ${pages}`);
  }
  if (bytes >= 2 * 1024 * 1024) {
    throw new Error(`Expected < 2 MB for ${outPdf}, got ${bytes} bytes`);
  }
}

generateGuide("tr", "tibbin-hafizasi-egitmen-kilavuzu-tr.pdf");
generateGuide("en", "memory-of-medicine-facilitator-guide-en.pdf");
