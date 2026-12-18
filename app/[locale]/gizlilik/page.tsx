import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Compass,
  Download,
  ExternalLink,
  Mail,
  Presentation,
  Scale,
  Shapes,
  ShieldCheck,
  Users,
} from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { buildLocaleMetadata } from "@/config/seo-next-metadata";
import { getSiteConfig, getSunum, getVakalar, isValidLocale } from "@/lib/archive-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const caseCount = getVakalar(locale).length;
  return buildLocaleMetadata(locale, "/gizlilik", {
    title: locale === "tr" ? "Künye & Gizlilik" : "Colophon & Privacy",
    description:
      locale === "tr"
        ? `${caseCount} vakalık dijital tıp hafızası arşivi için çalışmanın amacı, editoryal düzeltme süreci, görsel telif ilkesi, WCAG erişilebilirlik ve çerezsiz gizlilik politikası.`
        : `Purpose, editorial correction policy, visual licensing, WCAG accessibility commitment, and cookieless privacy policy for this ${caseCount}-case digital archive.`,
  });
}

export default async function GizlilikPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const cfg = getSiteConfig();
  const caseCount = getVakalar(locale).length;
  const slideCount = getSunum(locale).slaytlar.length;
  const org = cfg.kurumsal_kimlik.yurutucu_kurum;
  const program = cfg.kurumsal_kimlik.program_ve_destek;
  const kunye = cfg.kurumsal_kimlik.kunye_taslak;
  const gizlilik = cfg.kurumsal_kimlik.gizlilik_ve_cerez_politikasi;

  return (
    <div className="space-y-8">
      <header className="max-w-3xl space-y-3">
        <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--navy)]">
          {locale === "tr" ? "ŞEFFAFLIK & AÇIK ERİŞİM" : "TRANSPARENCY & OPEN ACCESS"}
        </span>
        <h1 className="font-serif-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
          {locale === "tr"
            ? "Çalışmanın Amacı, Künye ve Çerezsiz Gizlilik"
            : "Purpose, Colophon & Cookieless Privacy"}
        </h1>
      </header>

      {/* Purpose of This Study */}
      <section className="rounded-md border-l-4 border-l-[var(--navy)] border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4">
        <div className="flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--navy)]">
          <Compass className="h-4 w-4" aria-hidden="true" />
          <span>
            {locale === "tr"
              ? "Bu Çalışma Neyi Amaçlıyor?"
              : "What Is the Purpose of This Archive?"}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-[var(--ink)] sm:text-[15px]">
          {locale === "tr"
            ? `Tıbbın Hafızası; tıp tarihinin bilimsel ilerlemelerini, etik ihlallerini, adı unutulan öznelerini ve insan hakları mücadelesini birlikte inceleyerek, Antik Çağ'dan 21. yüzyıla küresel arşivlerden Osmanlı ve Cumhuriyet dönemi Türkiye tıp tarihine uzanan ${caseCount} belgeli tarihsel vaka dosyasını bir araya getirir. Amacımız bilime, aşıya ya da klinik araştırmalara karşı çıkmak değil; aydınlatılmış onamın, hasta haklarının ve herkes için adil erişimin kamusal hafızasını güçlendirmektir.`
            : `Memory of Medicine examines scientific advances alongside ethical violations, erased subjects, and human rights struggles across ${caseCount} documented historical case dossiers bridging global medical history and Ottoman-Turkish archives from Antiquity to the 21st century. Rather than opposing science, vaccines, or clinical research, it strengthens public memory around informed consent, patient rights, and equitable access to care.`}
        </p>

        <ul className="grid gap-3 pt-1 text-xs text-[var(--ink-muted)] sm:grid-cols-3">
          <li className="rounded border border-[var(--border)] bg-[var(--bg)] p-3.5 leading-relaxed">
            <strong className="block font-mono-code text-[11px] uppercase tracking-wider text-[var(--burgundy)]">
              {locale === "tr" ? "Kanıt & Şeffaflık" : "Evidence & Limits"}
            </strong>
            {locale === "tr"
              ? "Her vaka; birincil arşiv, mevzuat, hakemli literatür veya doğrulanmış kurumsal raporlara dayanır; kayıp kayıtlar ve doğrulanmamış söylentiler açıkça ayrılır."
              : "Every entry rests on primary archives, statutes, peer-reviewed scholarship, or verified institutional reports, separating lost records and rumors from evidence."}
          </li>
          <li className="rounded border border-[var(--border)] bg-[var(--bg)] p-3.5 leading-relaxed">
            <strong className="block font-mono-code text-[11px] uppercase tracking-wider text-[var(--green)]">
              {locale === "tr" ? "Görsel Etik" : "Visual Ethics"}
            </strong>
            {locale === "tr"
              ? "Şiddet veya vahşet görüntülerine yer verilmez; anlatı müze nesneleri, tarihî belgeler ve boş anıt çerçeveleriyle kurulur."
              : "No graphic violence is displayed; storytelling relies on historical documents, museum objects, and typographic silence frames."}
          </li>
          <li className="rounded border border-[var(--border)] bg-[var(--bg)] p-3.5 leading-relaxed">
            <strong className="block font-mono-code text-[11px] uppercase tracking-wider text-[var(--navy)]">
              {locale === "tr" ? "Açık Eğitim Kaynağı" : "Open Education"}
            </strong>
            {locale === "tr"
              ? "Gençlik atölyeleri, sağlık öğrencileri ve araştırmacılar için CC BY-NC-SA 4.0 lisansıyla ücretsiz ve çerezsiz sunulur."
              : "Published under CC BY-NC-SA 4.0 without cookies or tracking as an open resource for youth workshops, students, and researchers."}
          </li>
        </ul>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Privacy / KVKK */}
        <section className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-6 space-y-3">
          <div className="flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--green)]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>
              {locale === "tr"
                ? "Çerezsiz Gizlilik & KVKK"
                : "Cookieless Privacy Notice"}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-[var(--ink)]">
            {locale === "tr" ? gizlilik.tr_ozet : gizlilik.en_ozet}{" "}
            {locale === "tr"
              ? "Uygulama düzeyinde sıfır çerez ve sıfır izleyici/analitik ilkesi geçerlidir; bununla birlikte barındırma ve CDN altyapısı (Firebase App Hosting), standart güvenlik ve bağlantı günlüğü kapsamında geçici IP kayıtları işleyebilir."
              : "At the application level, zero cookies and zero analytics or personal data tracking are used; however, standard hosting and CDN infrastructure (Firebase App Hosting) may temporarily process IP addresses within routine security and connection logs."}
          </p>
          <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
            {locale === "tr"
              ? "KVKK Md. 10 Aydınlatma Özeti — Veri Sorumlusu: Sağlık Hakkı Derneği (bilgi@saglikhakki.net). Arşiv gezintisi sırasında uygulama düzeyinde hiçbir kişisel veri toplanmaz veya üçüncü taraflara aktarılmaz; düzeltme/katkı amacıyla bilgi@saglikhakki.net adresine gönüllü e-posta iletilmesi hâlinde veriler yalnızca editoryal değerlendirme ve yanıt amacıyla işlenir (KVKK m. 11 kapsamındaki başvuru haklarınız saklıdır)."
              : "KVKK Art. 10 Notice — Data Controller: Health Right Association (bilgi@saglikhakki.net). No personal data is collected or shared by the web application during browsing; voluntary emails sent to bilgi@saglikhakki.net for archival suggestions or corrections are processed solely for editorial review and reply (preserving all statutory data-subject rights)."}
          </p>
          <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-3 font-mono-code text-xs text-[var(--ink-muted)]">
            <div>
              {locale === "tr" ? "Çerez Kullanımı: " : "Cookies Used: "}
              <strong>{gizlilik.cerez_kullanimi ? "Evet" : locale === "tr" ? "Hayır (Sıfır çerez)" : "No (Zero cookies)"}</strong>
            </div>
            <div className="mt-1">
              {locale === "tr" ? "Tercih Saklama: " : "Preference Storage: "}
              {locale === "tr"
                ? "Yalnızca tarayıcı içi tema (localStorage) ve içerik notu onayı (sessionStorage) — sunucuya iletilmez."
                : "Strictly client-side theme (localStorage) and content advisory dismissal (sessionStorage) — never transmitted."}
            </div>
          </div>
        </section>

        {/* License & Disclaimer */}
        <section className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-6 space-y-3">
          <div className="flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--navy)]">
            <Scale className="h-4 w-4" aria-hidden="true" />
            <span>
              {locale === "tr"
                ? `Açık Lisans: ${cfg.kurumsal_kimlik.lisans}`
                : `Open License: ${cfg.kurumsal_kimlik.lisans}`}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-[var(--ink)]">
            {program.footer_destek_notu[locale]}{" "}
            {locale === "tr"
              ? "Metinler CC BY-NC-SA 4.0 lisanslıdır; arşiv fotoğrafları ve tıpkıbasımlar kendi özgün lisanslarına tabidir."
              : "Original texts are licensed under CC BY-NC-SA 4.0; archival photographs and facsimiles remain subject to their respective stated licenses."}
          </p>
          <a
            href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono-code text-xs font-medium text-[var(--navy)] hover:underline"
          >
            <span>Creative Commons Attribution-NonCommercial-ShareAlike 4.0</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </section>
      </div>

      {/* Editorial Verification, Visual Rights & Accessibility Governance */}
      <section className="grid gap-5 md:grid-cols-3">
        <article className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 space-y-2.5">
          <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--navy)]">
            {locale === "tr" ? "EDİTORYAL DOĞRULAMA & DÜZELTME" : "EDITORIAL CORRECTION POLICY"}
          </span>
          <h2 className="font-serif-display text-lg font-semibold text-[var(--ink)]">
            {locale === "tr" ? "Hata Bildirimi ve Revizyon Süreci" : "Corrections & Archival Review"}
          </h2>
          <p className="text-xs leading-relaxed text-[var(--ink)]/90">
            {locale === "tr" ? (
              <>
                Her dosya birincil arşiv, mevzuat, hakemli literatür veya doğrulanmış kurumsal raporlarla doğrulanır. Eksik künye, tarihleme uyarısı veya birincil belge önerisi bilgi@saglikhakki.net adresine iletildiğinde 30 gün içinde değerlendirilir; kabul edilen düzeltmeler Metodoloji sayfasındaki{" "}
                <Link href="/tr/metodoloji#surum-notlari" className="text-[var(--navy)] underline underline-offset-2">
                  Sürüm Notları
                </Link>{" "}
                bölümünde açıkça listelenir.
              </>
            ) : (
              <>
                Every dossier rests on primary records, statutes, peer-reviewed scholarship, or verified institutional reports. Corrections or primary citation updates sent to bilgi@saglikhakki.net are reviewed within 30 days, and accepted changes are openly logged in the{" "}
                <Link href="/en/metodoloji#surum-notlari" className="text-[var(--navy)] underline underline-offset-2">
                  Release Notes
                </Link>{" "}
                on our Methodology page.
              </>
            )}
          </p>
        </article>

        <article className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 space-y-2.5">
          <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--burgundy)]">
            {locale === "tr" ? "GÖRSEL HAKLARI & TARİHLENDİRME" : "VISUAL RIGHTS & DATING"}
          </span>
          <h2 className="font-serif-display text-lg font-semibold text-[var(--ink)]">
            {locale === "tr" ? "Açık Lisans ve Temsil İlkesi" : "Public Domain & Representation"}
          </h2>
          <p className="text-xs leading-relaxed text-[var(--ink)]/90">
            {locale === "tr"
              ? "Şiddet veya vahşet fotoğrafları yerine yalnızca kamu malı / açık lisanslı arşiv belgeleri (Wellcome, LOC, NYPL, USHMM, FDA, Wikimedia) ile açıkça 'temsilî illüstrasyon' olarak işaretlenen editoryal gravürler kullanılır. Metinler CC BY-NC-SA 4.0 lisanslıdır; arşiv fotoğrafları ve tıpkıbasımlar kendi özgün lisanslarına (kamu malı, CC BY 4.0, CC BY-SA veya CC BY-NC-ND 4.0) tabidir ve görsel tarihleri olay döneminden ayrı etiketlenir."
              : "Graphic violence is excluded. Every plate is either an attributed public-domain/open-license record (Wellcome, LOC, NYPL, USHMM, FDA, Wikimedia) or a conceptual editorial engraving labeled transparently as representative illustration. Original texts carry CC BY-NC-SA 4.0, while archival photos and facsimiles remain governed by their individual licenses (Public Domain, CC BY 4.0, CC BY-SA, or CC BY-NC-ND 4.0) with separate visual dating."}
          </p>
        </article>

        <article className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 space-y-2.5">
          <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--green)]">
            {locale === "tr" ? "ERİŞİLEBİLİRLİK BİLDİRİMİ" : "ACCESSIBILITY STATEMENT"}
          </span>
          <h2 className="font-serif-display text-lg font-semibold text-[var(--ink)]">
            {locale === "tr" ? "WCAG 2.2 AA Hedefi ve Açık Tasarım" : "WCAG 2.2 AA Target"}
          </h2>
          <p className="text-xs leading-relaxed text-[var(--ink)]/90">
            {locale === "tr"
              ? "Arayüz klavye gezintisi, yüksek kontrastlı Açık/Koyu Arşiv temaları, ekran okuyucu ARIA etiketleri ve görsel alt metinleriyle WCAG 2.2 AA standartlarına uyum hedeflenerek geliştirilmektedir. Son değerlendirme: 18 Aralık 2026. Bilinen sınırlar: henüz tam metin çevirisi bulunmayan tarihî el yazması tıpkıbasımlar ve etkileşimli haritanın klavye sınırlılıkları. Erişim engeli bildirimleri bilgi@saglikhakki.net üzerinden 30 gün içinde yanıtlanır."
              : "Built toward WCAG 2.2 AA conformance with keyboard navigation, high-contrast Light/Dark Archive themes, ARIA dialog roles, and descriptive image alt text. Last evaluated: December 18, 2026. Known limitations: untranscribed archival facsimile scans and keyboard constraints on the interactive map. Barrier reports sent to bilgi@saglikhakki.net are reviewed within 30 days."}
          </p>
        </article>
      </section>

      {/* Colophon */}
      <section className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-6 space-y-5">
        <div className="flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--archive-blue)]">
          <Users className="h-4 w-4" aria-hidden="true" />
          <span>{locale === "tr" ? "Proje Künyesi" : "Project Colophon"}</span>
        </div>

        <dl className="grid gap-4 sm:grid-cols-2">
          <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-4">
            <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              {locale === "tr" ? "Yürütücü Kurum" : "Lead Organization"}
            </dt>
            <dd className="mt-1 text-sm font-medium text-[var(--ink)]">
              {org.resmi_dernek_notu[locale]}
            </dd>
          </div>

          <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-4">
            <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              {locale === "tr" ? "Program Bağlamı" : "Program Context"}
            </dt>
            <dd className="mt-1 flex flex-wrap items-center gap-1.5 text-sm font-medium text-[var(--ink)]">
              <a
                href={program.kurum_web}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--navy)] hover:underline"
              >
                <span>
                  {program.kurum_adi[locale]} ({program.kurum_resmi_dernek_adi[locale]})
                </span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <span aria-hidden="true">—</span>
              <a
                href={program.program_web}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--navy)] hover:underline"
              >
                <span>{program.program_adi[locale]}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </dd>
          </div>

          <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-4">
            <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              {locale === "tr"
                ? "Proje Koordinasyonu & Editörlük"
                : "Project Coordination & Editorial"}
            </dt>
            <dd className="mt-1 space-y-1.5 text-sm font-medium text-[var(--ink)]">
              <div>
                {locale === "tr"
                  ? kunye.proje_koordinasyonu
                  : "Dr. Eşref Bilge Uğurlu — Health Right Activist"}
              </div>
              <p className="text-xs font-normal leading-relaxed text-[var(--ink-muted)]">
                {locale === "tr"
                  ? "Tek editör koordinasyonunda, herhangi bir ticari, ilaç veya tıbbi cihaz şirketi sponsorluğu olmaksızın bağımsız olarak hazırlanmıştır; haricî akademik danışma kurulu kurulum aşamasındadır."
                  : "Compiled independently under single-editor coordination without commercial, pharmaceutical, or medical-device sponsorship; an external academic advisory board is currently being established."}
              </p>
            </dd>
          </div>

          <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-4">
            <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              {locale === "tr"
                ? "Tasarım & Geliştirme"
                : "Design & Development"}
            </dt>
            <dd className="mt-1 text-sm text-[var(--ink)]">
              {locale === "tr"
                ? kunye.tasarim_ve_gelistirme
                : "Health Right Association (Sağlık Hakkı Derneği)"}
            </dd>
          </div>

          {kunye.akademik_danisma.trim() !== "" && (
            <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-4 sm:col-span-2">
              <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                {locale === "tr" ? "Akademik Danışma" : "Academic Advisory"}
              </dt>
              <dd className="mt-1 text-sm text-[var(--ink)]">
                {kunye.akademik_danisma}
              </dd>
            </div>
          )}

          <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-4 sm:col-span-2">
            <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              {locale === "tr"
                ? "Kalıcı Akademik Atıf (DOI)"
                : "Permanent Academic Citation (DOI)"}
            </dt>
            <dd className="mt-1 space-y-1.5">
              <a
                href="https://doi.org/10.5281/zenodo.25111010"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-wrap items-center gap-1.5 font-mono-code text-xs font-medium text-[var(--navy)] hover:underline"
              >
                <span>10.5281/zenodo.25111010</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
              <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                {locale === "tr"
                  ? "Uğurlu, E. B., & Sağlık Hakkı Derneği. (2026). Tıbbın Hafızası: Beden, İktidar ve Adil Tıp İçin Dijital Arşiv. Zenodo. https://doi.org/10.5281/zenodo.25111010"
                  : "Uğurlu, E. B., & Health Right Association. (2026). Memory of Medicine: Digital Archive on Bodies, Power, and Equitable Healthcare. Zenodo. https://doi.org/10.5281/zenodo.25111010"}
              </p>
            </dd>
          </div>
        </dl>

        {/* Open-Access Presentation Deck Download Card */}
        <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--navy)]">
                {locale === "tr"
                  ? `PROJE SUNUM PAKETİ · ${slideCount} SLAYT`
                  : `PROJECT BRIEFING DECK · ${slideCount} SLIDES`}
              </span>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                {locale === "tr"
                  ? `Projenin kavramsal çerçevesini, tarihsel vaka sentezini ve adil tıp önerilerini bir arada sunan ${slideCount} slaytlık Türkçe ve İngilizce PDF sunumlarını açık erişimle indirebilirsiniz.`
                  : `Browse online or download the open-access ${slideCount}-slide Turkish and English PDF decks covering the project's conceptual framework, historical synthesis, and equitable healthcare recommendations.`}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Link
                href={`/${locale}/sunum`}
                className="inline-flex items-center gap-1.5 rounded bg-[var(--navy-solid)] px-3 py-1.5 text-xs font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
              >
                <Presentation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{locale === "tr" ? "Sunum Sayfası" : "Open Deck"}</span>
              </Link>
              <a
                href="/sunum/tibbin-hafizasi-sunum-tr.pdf"
                download
                className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono-code text-xs text-[var(--ink)] hover:border-[var(--navy)]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>TR PDF</span>
              </a>
              <a
                href="/sunum/memory-of-medicine-deck-en.pdf"
                download
                className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono-code text-xs text-[var(--ink)] hover:border-[var(--navy)]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>EN PDF</span>
              </a>
              <a
                href="/sunum/tibbin-hafizasi-egitmen-kilavuzu-tr.pdf"
                download
                className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono-code text-xs text-[var(--ink)] hover:border-[var(--navy)]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{locale === "tr" ? "Eğitmen Kılavuzu TR" : "Guide TR"}</span>
              </a>
              <a
                href="/sunum/memory-of-medicine-facilitator-guide-en.pdf"
                download
                className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono-code text-xs text-[var(--ink)] hover:border-[var(--navy)]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{locale === "tr" ? "Eğitmen Kılavuzu EN" : "Guide EN"}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
          <div className="text-xs text-[var(--ink-muted)]">
            {locale === "tr"
              ? "Kaynak önerisi, arşiv belgesi katkısı veya düzeltme bildirimi için:"
              : "For source suggestions, archival contributions, or corrections:"}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${kunye.iletisim_ve_duzeltme_bildirimi}`}
              className="inline-flex items-center gap-2 rounded bg-[var(--navy-solid)] px-4 py-2 font-mono-code text-xs font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{kunye.iletisim_ve_duzeltme_bildirimi}</span>
            </a>
            <CopyEmailButton
              locale={locale}
              email={kunye.iletisim_ve_duzeltme_bildirimi}
            />
          </div>
        </div>
      </section>

      {/* Project Emblem & Visual Symbolism */}
      <section
        id="amblem"
        aria-labelledby="emblem-heading"
        className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-6 space-y-5"
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--burgundy)]">
            <Shapes className="h-4 w-4" aria-hidden="true" />
            <span>
              {locale === "tr" ? "AMBLEM & SİMGE ANLAMI" : "EMBLEM & SYMBOLISM"}
            </span>
          </div>
          <h2
            id="emblem-heading"
            className="font-serif-display text-xl font-semibold text-[var(--ink)] sm:text-2xl"
          >
            {locale === "tr"
              ? "Proje Amblemi ve Görsel Dili"
              : "Project Emblem & Visual Symbolism"}
          </h2>
        </div>

        <div className="flex flex-col gap-6 md:flex-row md:items-start">
          <div className="flex shrink-0 flex-col items-center gap-3 rounded-md border border-[var(--border)] bg-[var(--bg)] p-5 md:w-52">
            <BrandMark className="h-28 w-28 sm:h-32 sm:w-32" />
            <p className="text-center font-mono-code text-[11px] text-[var(--ink-muted)]">
              {locale === "tr"
                ? "Arşiv Mührü · Vektörel Simge"
                : "Archival Seal · Vector Emblem"}
            </p>
            <a
              href="/logos/project-emblem.svg"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-medium text-[var(--navy)] hover:underline"
            >
              <span>
                {locale === "tr" ? "SVG olarak görüntüle" : "View vector SVG"}
              </span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>

          <div className="flex-1 space-y-4">
            <p className="text-sm leading-relaxed text-[var(--ink)]">
              {locale === "tr"
                ? "Tıbbın Hafızası amblemi, arşivin temel misyonunu evrensel bir görsel mühür halinde özetler. Amblemdeki her biçim ve renk, projenin tarihsel ve etik yaklaşımını temsil eder:"
                : "The Memory of Medicine emblem condenses the archive's core mission into a unified visual seal. Each geometric form and color reflects a guiding pillar of the project:"}
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-3.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                <strong className="mb-1 block font-mono-code text-[11px] uppercase tracking-wider text-[var(--navy)]">
                  {locale === "tr"
                    ? "Açık Arşiv Defteri"
                    : "Open Archival Ledger"}
                </strong>
                {locale === "tr"
                  ? "Alt kısımdaki açık sayfa kıvrımları, tıbbın kamusal hafızasını, belgelere dayalı açık erişimli arşivi ve gelecek kuşaklara bırakılan tarihsel kaydı simgeler."
                  : "The open pages at the base represent the public memory of medicine, open-access documentary evidence, and the historical record preserved for future generations."}
              </div>

              <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-3.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                <strong className="mb-1 block font-mono-code text-[11px] uppercase tracking-wider text-[var(--burgundy)]">
                  {locale === "tr"
                    ? "Asklepios Asası & Etik Uyarı Noktası"
                    : "Rod of Asclepius & Ethical Marker"}
                </strong>
                {locale === "tr"
                  ? "Merkezdeki dikey asa ve yılan tıp geleneğini temsil eder; yılanın başındaki kızıl nokta ise etik sorumluluğa ve tarihsel ihlallere karşı uyanıklığa işaret eder."
                  : "The central staff and single serpent signify the healing tradition, while the crimson dot at the serpent's head marks ethical accountability and vigilance against historical abuses."}
              </div>

              <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-3.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                <strong className="mb-1 block font-mono-code text-[11px] uppercase tracking-wider text-[var(--archive-blue)]">
                  {locale === "tr"
                    ? "Gölge Arşiv Köşe Çerçeveleri"
                    : "Shadow Archive Corner Brackets"}
                </strong>
                {locale === "tr"
                  ? "Dört köşedeki arşiv kadraj çizgileri, kaydı tutulmamış ya da adı silinmiş özneler için bırakılan boş anıt çerçevesini ve görünmez kılınan hafızayı temsil eder."
                  : "The four corner framing marks echo the empty memorial frames of the Shadow Archive, honoring unnamed or silenced subjects whose records were erased."}
              </div>

              <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-3.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                <strong className="mb-1 block font-mono-code text-[11px] uppercase tracking-wider text-[var(--green)]">
                  {locale === "tr"
                    ? "Lacivert Zemin & Bordo Mühür"
                    : "Navy Field & Burgundy Seal"}
                </strong>
                {locale === "tr"
                  ? "Sağlık Hakkı Derneği'nin kurumsal laciverti (#13294B) kamusal güveni ve sürekliliği; üstteki oksit bordo şerit (#8C2D2D) ise tarihsel yüzleşmeyi ve hesap verebilirliği simgeler."
                  : "The Health Right Association's institutional navy (#13294B) anchors public trust and continuity, while the oxide burgundy seal bar (#8C2D2D) signifies historical reckoning and accountability."}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
