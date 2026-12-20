import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  FileSearch,
  Frame,
  Mail,
  MapPin,
  Scale,
  ShieldAlert,
  Sparkles,
  UserCheck,
  UserX,
} from "lucide-react";
import { buildLocaleMetadata } from "@/config/seo-next-metadata";
import { PrimaryDocFacsimileButton } from "@/components/PrimaryDocFacsimileButton";
import {
  classifySourceTier,
  getBirincilBelgelerByVakaId,
  getCaseMedia,
  getEditoryalMetinler,
  getEtikCizelge,
  getGolgeArsiv,
  glossaryAnchor,
  getNesneler,
  getOpenArchiveLinks,
  getSiteConfig,
  getSourceTierBadgeLabel,
  getSunum,
  getUiStrings,
  getVakaById,
  getVakalar,
  isSpecialTransparencyCase,
  isValidLocale,
  resolveCitationLink,
} from "@/lib/archive-data";
import { CaseCitationAndPrintBar } from "@/components/CaseCitationAndPrintBar";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ObjectIllustration } from "@/components/ObjectIllustration";
import { ZoomableArchiveFigure } from "@/components/ZoomableArchiveFigure";
import sitemapLastmod from "@/data/sitemap-lastmod.json";

export const dynamicParams = false;

export function generateStaticParams() {
  const cases = getVakalar("tr");
  return (["tr", "en"] as const).flatMap((locale) =>
    cases.map((vaka) => ({ locale, id: vaka.id }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const { locale, id } = await params;
  if (!isValidLocale(locale)) return {};
  const vaka = getVakaById(locale, id);
  if (!vaka) return {};

  const media = getCaseMedia(vaka.id);
  const shortDesc =
    vaka.ozet.length > 165
      ? `${vaka.ozet.slice(0, 162).replace(/\s+\S*$/, "").trim()}...`
      : vaka.ozet;

  return buildLocaleMetadata(locale, `/atlas/${vaka.id}`, {
    title: vaka.baslik.includes(vaka.donem)
      ? vaka.baslik
      : `${vaka.baslik} (${vaka.donem})`,
    description: shortDesc,
    ogImage: media?.src,
    ogType: "article",
    keywords: [vaka.baslik, vaka.donem, vaka.cografya, ...vaka.eksenler],
  });
}

export default async function CaseDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  if (!isValidLocale(locale)) notFound();

  const vaka = getVakaById(locale, id);
  if (!vaka) notFound();

  const cfg = getSiteConfig();
  const ui = getUiStrings(locale);
  const vakalar = getVakalar(locale);
  const sortedCases = [...vakalar].sort(
    (a, b) => a.yil_siralama - b.yil_siralama
  );
  const currentIdx = sortedCases.findIndex((v) => v.id === vaka.id);
  const prevCase = currentIdx > 0 ? sortedCases[currentIdx - 1] : null;
  const nextCase =
    currentIdx >= 0 && currentIdx < sortedCases.length - 1
      ? sortedCases[currentIdx + 1]
      : null;

  const nesneler = getNesneler(locale);
  const golgeArsiv = getGolgeArsiv(locale);
  const etikCizelge = getEtikCizelge(locale);

  const media = getCaseMedia(vaka.id);
  const openArchives = getOpenArchiveLinks(vaka, locale);
  const matchedPrimaryDocs = getBirincilBelgelerByVakaId(locale, vaka.id);
  const isSpecial = isSpecialTransparencyCase(vaka);

  const matchedObjects = nesneler.filter(
    (obj) => obj.bagli_vaka_id === vaka.id
  );
  const matchedReclaimed = golgeArsiv.ismi_geri_verilenler.filter(
    (item) => item.bagli_vaka_id === vaka.id
  );
  const matchedSilence = golgeArsiv.arsivsel_sessizlik.filter(
    (item) => item.bagli_vaka_id === vaka.id
  );
  const matchedMilestones = etikCizelge.filter((m) =>
    m.bagli_vaka_idler.includes(vaka.id)
  );
  const matchedGlossary = (getEditoryalMetinler(locale).kavramlar_sozlugu ?? []).filter(
    (term) => term.bagli_vaka_id === vaka.id
  );
  const matchedWorkshopModules = (getSunum(locale).atolye_modulleri ?? []).filter(
    (mod) => mod.vaka_idler.includes(vaka.id)
  );

  const primarySourceCount = vaka.kaynaklar.filter(
    (k) => classifySourceTier(k.tur) === "primary"
  ).length;
  const academicSourceCount = vaka.kaynaklar.filter(
    (k) => classifySourceTier(k.tur) === "academic"
  ).length;
  const otherSourceCount = vaka.kaynaklar.filter(
    (k) => classifySourceTier(k.tur) === "other"
  ).length;

  const base = cfg.seo.canonical_base;
  const pageUrl = `${base}/${locale}/atlas/${vaka.id}`;
  const atlasLabel =
    locale === "tr" ? "Zaman & Mekân Atlası" : "Time & Space Atlas";
  const homeLabel = locale === "tr" ? "Giriş" : "Home";

  const caseLastmodMap = sitemapLastmod.cases as Record<string, string>;
  const dateModified = caseLastmodMap[vaka.id] ?? sitemapLastmod.caseDefault ?? sitemapLastmod.fallback;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: homeLabel,
            item: `${base}/${locale}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: atlasLabel,
            item: `${base}/${locale}/atlas`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: vaka.baslik,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "Article",
        mainEntityOfPage: pageUrl,
        headline: vaka.baslik,
        description: vaka.ozet,
        datePublished: "2026-12-11",
        dateModified,
        inLanguage: locale === "tr" ? "tr-TR" : "en-US",
        image: media ? `${base}${media.src}` : `${base}${cfg.seo[locale].og_image}`,
        author: {
          "@type": "NGO",
          name: cfg.kurumsal_kimlik.yurutucu_kurum.ad[locale],
          url: cfg.kurumsal_kimlik.yurutucu_kurum.web,
        },
        publisher: {
          "@type": "NGO",
          name: cfg.kurumsal_kimlik.yurutucu_kurum.ad[locale],
          url: cfg.kurumsal_kimlik.yurutucu_kurum.web,
        },
        license: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
      },
    ],
  };

  const correctionSubject = encodeURIComponent(
    locale === "tr"
      ? `[Tıbbın Hafızası Düzeltme / Kaynak] ${vaka.baslik} (${vaka.id})`
      : `[Memory of Medicine Correction / Source] ${vaka.baslik} (${vaka.id})`
  );
  const correctionBody = encodeURIComponent(
    locale === "tr"
      ? `Dosya: ${vaka.baslik}\nKalıcı URL: ${pageUrl}\n\nÖnerilen kaynak veya düzeltme notu:\n`
      : `Dossier: ${vaka.baslik}\nPermanent URL: ${pageUrl}\n\nSuggested citation or correction:\n`
  );

  return (
    <article className="mx-auto max-w-4xl space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 font-mono-code text-xs text-[var(--ink-muted)]"
      >
        <Link href={`/${locale}`} className="hover:text-[var(--navy)] hover:underline">
          {homeLabel}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link
          href={`/${locale}/atlas`}
          className="hover:text-[var(--navy)] hover:underline"
        >
          {atlasLabel}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="truncate font-medium text-[var(--ink)]">
          {locale === "tr"
            ? `Dosya #${String(currentIdx + 1).padStart(2, "0")}`
            : `Dossier #${String(currentIdx + 1).padStart(2, "0")}`}
        </span>
      </nav>

      {/* Dossier Header */}
      <header className="space-y-4 rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono-code text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-[var(--navy-solid)] px-2.5 py-0.5 font-semibold text-[#F5F2EB]">
              {locale === "tr"
                ? `DOSYA #${String(currentIdx + 1).padStart(2, "0")} / ${sortedCases.length}`
                : `DOSSIER #${String(currentIdx + 1).padStart(2, "0")} / ${sortedCases.length}`}
            </span>
            <span className="rounded bg-[var(--surface-muted)] px-2.5 py-0.5 font-semibold text-[var(--ink)]">
              {vaka.donem}
            </span>
            <span className="rounded border border-[var(--border)] px-2.5 py-0.5 text-[var(--ink-muted)]">
              {vaka.kapsam}
            </span>
          </div>

          <span className="inline-flex items-center gap-1 rounded border border-[var(--archive-blue)]/40 bg-[var(--archive-blue)]/10 px-2.5 py-0.5 text-[11px] font-medium text-[var(--archive-blue)]">
            <FileSearch className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{vaka.kanit_seviyesi}</span>
          </span>
        </div>

        {vaka.kanit_alt_notu && (
          <div className="rounded border border-[var(--archive-blue)]/25 bg-[var(--archive-blue)]/5 px-3 py-1.5 font-mono-code text-[11px] leading-relaxed text-[var(--ink-muted)]">
            {vaka.kanit_alt_notu}
          </div>
        )}

        <h1 className="font-serif-display text-3xl font-semibold leading-tight tracking-tight text-[var(--ink)] sm:text-4xl">
          {vaka.baslik}
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--ink-muted)]">
          <span className="inline-flex items-center gap-1.5 font-mono-code">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{vaka.cografya}</span>
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {vaka.eksenler.map((eksen) => (
            <span
              key={eksen}
              className="rounded-full border border-[var(--burgundy)]/35 bg-[var(--burgundy)]/10 px-2.5 py-0.5 text-[11px] font-medium text-[var(--burgundy)]"
            >
              {eksen}
            </span>
          ))}
          {matchedWorkshopModules.map((mod) => {
            const ek =
              ({ A: "'da", B: "'de", C: "'de", D: "'de" } as Record<string, string>)[
                mod.kod
              ] ?? "'de";
            return (
              <Link
                key={mod.kod}
                href={`/${locale}/sunum#atolye-yolu`}
                className="rounded-full border border-[var(--green)]/40 bg-[var(--green)]/10 px-2.5 py-0.5 font-mono-code text-[11px] font-medium text-[var(--green)] transition-colors hover:bg-[var(--green)]/20"
              >
                {locale === "tr"
                  ? `Atölye Modülü ${mod.kod}${ek} kullanılır`
                  : `Used in Workshop Module ${mod.kod}`}
              </Link>
            );
          })}
        </div>

        <p className="pt-2 text-base leading-relaxed text-[var(--ink)]/95">
          {vaka.ozet}
        </p>

        <CaseCitationAndPrintBar vaka={vaka} locale={locale} />
      </header>

      {/* Archival Plate or Labeled Typographic Frame (G57) */}
      {media ? (
        <ZoomableArchiveFigure
          src={media.src}
          alt={media.caption[locale]}
          caption={media.caption[locale]}
          source={media.source[locale]}
          year={media.year[locale]}
          license={media.license}
          locale={locale}
        />
      ) : (
        <figure className="space-y-2 rounded-md border border-dashed border-[var(--border)] bg-[var(--surface-muted)]/60 p-6 text-center">
          <div className="font-mono-code text-[11px] font-semibold uppercase tracking-widest text-[var(--ink-muted)]">
            {locale === "tr"
              ? "[ AÇIK LİSANSLI ARŞİV GÖRSELİ HENÜZ YOK · TİPOGRAFİK ÇERÇEVE ]"
              : "[ NO OPEN-LICENSE ARCHIVAL IMAGE YET · TYPOGRAPHIC FRAME ]"}
          </div>
          <figcaption className="mx-auto max-w-2xl text-xs leading-relaxed text-[var(--ink-muted)]">
            {locale === "tr"
              ? "Bu dosya için lisansı doğrulanmış bir arşiv görseli seçilene kadar açık etiketli tipografik çerçeve kullanılır. Arşiv, mağdurları nesneleştirecek hasta fotoğraflarını ve lisansı belirsiz görselleri yayımlamaz."
              : "Until an archival image with a verified license is selected for this dossier, an explicitly labeled typographic frame is used. The archive does not publish patient photographs that would objectify those harmed, or images of uncertain license."}
          </figcaption>
        </figure>
      )}

      {/* Evidence & Verification Audit Summary */}
      <section className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
        <div className="flex items-center gap-1.5 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--navy)]">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {locale === "tr"
              ? "Kanıt ve Doğrulama Özeti"
              : "Evidence & Verification Summary"}
          </span>
        </div>

        <dl className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-5">
          <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-3">
            <dt className="font-mono-code text-[10px] uppercase text-[var(--ink-muted)]">
              {locale === "tr" ? "Olay Dönemi" : "Event Period"}
            </dt>
            <dd className="mt-1 font-medium text-[var(--ink)]">{vaka.donem}</dd>
          </div>
          <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-3">
            <dt className="font-mono-code text-[10px] uppercase text-[var(--ink-muted)]">
              {locale === "tr" ? "Birincil / Mevzuat" : "Primary / Statutory"}
            </dt>
            <dd className="mt-1 font-mono-code text-base font-semibold text-[var(--green)]">
              {primarySourceCount}
            </dd>
          </div>
          <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-3">
            <dt className="font-mono-code text-[10px] uppercase text-[var(--ink-muted)]">
              {locale === "tr" ? "Hakemli / Akademik" : "Peer / Academic"}
            </dt>
            <dd className="mt-1 font-mono-code text-base font-semibold text-[var(--archive-blue)]">
              {academicSourceCount}
            </dd>
          </div>
          <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-3">
            <dt className="font-mono-code text-[10px] uppercase text-[var(--ink-muted)]">
              {locale === "tr" ? "Tanıklık / Diğer" : "Witness / Other"}
            </dt>
            <dd className="mt-1 font-mono-code text-base font-semibold text-[var(--ink)]">
              {otherSourceCount}
            </dd>
          </div>
          <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-3">
            <dt className="font-mono-code text-[10px] uppercase text-[var(--ink-muted)]">
              {locale === "tr" ? "Toplam Kaynak" : "Total Citations"}
            </dt>
            <dd className="mt-1 font-mono-code text-base font-semibold text-[var(--ink)]">
              {vaka.kaynaklar.length}
            </dd>
          </div>
        </dl>
      </section>

      {/* Uncertainty & Archival Limits Box */}
      <section
        className={`rounded-md border p-5 ${
          isSpecial
            ? "border-[var(--amber-border)] bg-[var(--amber-bg)]"
            : "border-[var(--archive-blue)]/35 bg-[var(--surface)]"
        }`}
      >
        <div className="mb-2 flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wide">
          {isSpecial ? (
            <>
              <AlertTriangle
                className="h-4 w-4 shrink-0 text-[var(--amber-border)]"
                aria-hidden="true"
              />
              <span className="text-[var(--amber-border)]">
                {ui.labels.myth_vs_archive_box}
              </span>
            </>
          ) : (
            <>
              <ShieldAlert
                className="h-4 w-4 shrink-0 text-[var(--archive-blue)]"
                aria-hidden="true"
              />
              <span className="text-[var(--archive-blue)]">
                {ui.labels.uncertainty_box}
              </span>
            </>
          )}
        </div>
        <p className="text-sm leading-relaxed text-[var(--ink)]/95">
          {vaka.belirsizlik_ve_sinir}
        </p>
        {vaka.duzeltmeler && vaka.duzeltmeler.length > 0 && (
          <div className="mt-3 rounded border border-[var(--border)] bg-[var(--surface)] p-3 text-xs leading-relaxed">
            <div className="font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[var(--navy)]">
              {locale === "tr" ? "Düzeltme Geçmişi" : "Correction History"}
            </div>
            <ul className="mt-1.5 space-y-1 text-[var(--ink-muted)]">
              {vaka.duzeltmeler.map((item, idx) => (
                <li key={idx}>
                  <strong className="font-mono-code text-[var(--ink)]">{item.tarih}:</strong>{" "}
                  <span>{item.ozet}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* 4 Structured Analytical Pillars */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
          <div className="flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--burgundy)]">
            <Scale className="h-4 w-4" aria-hidden="true" />
            <span>{ui.drawer_tabs.iktidar}</span>
          </div>
          <p className="text-sm leading-relaxed text-[var(--ink)]">
            {vaka.iktidar_faili_ve_mekanizma}
          </p>
        </section>

        <section className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
          <div className="flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--green)]">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>{ui.drawer_tabs.direnis}</span>
          </div>
          <p className="text-sm leading-relaxed text-[var(--ink)]">
            {vaka.direnis_ve_karsi_bellek}
          </p>
        </section>
      </div>

      {/* Erased Names & Archival Anonymity */}
      <section className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--ink)]">
          <UserX className="h-4 w-4" aria-hidden="true" />
          <span>{ui.drawer_tabs.isimler}</span>
        </div>

        <ul className="space-y-2">
          {vaka.silinen_isimler.map((isim, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 rounded border border-dashed border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm leading-relaxed"
            >
              <span className="mt-0.5 font-mono-code text-xs text-[var(--ink-muted)]">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span>{isim}</span>
            </li>
          ))}
        </ul>

        {vaka.arastirma_notu_adsizlik && (
          <div className="rounded border border-[var(--border)] bg-[var(--surface-muted)]/60 p-3.5 text-xs leading-relaxed text-[var(--ink-muted)]">
            <strong className="mb-1 block font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink)]">
              {locale === "tr" ? "Arşivsel Adsızlık Notu" : "Note on Archival Anonymity"}
            </strong>
            {vaka.arastirma_notu_adsizlik}
          </div>
        )}

        {matchedReclaimed.length > 0 && (
          <div className="border-t border-[var(--border)] pt-4 space-y-3">
            <div className="flex items-center gap-1.5 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--green)]">
              <UserCheck className="h-4 w-4" aria-hidden="true" />
              <span>
                {locale === "tr"
                  ? "Gölge Arşiv: İsmi Geri Verilenler"
                  : "Shadow Archive: Reclaimed Names"}
              </span>
            </div>
            {matchedReclaimed.map((person) => (
              <div
                key={person.id}
                className="rounded border border-[var(--green)]/35 bg-[var(--green)]/5 p-3.5 text-xs space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-serif-display text-base font-semibold text-[var(--ink)]">
                    {person.isim}
                  </span>
                  <span className="font-mono-code text-[10px] text-[var(--green)]">
                    {person.rol_etiketi} · {person.donem}
                  </span>
                </div>
                <p className="leading-relaxed text-[var(--ink)]">
                  {person.geri_kazanilan_hafiza}
                </p>
                <Link href={`/${locale}/golge-arsiv#${person.id}`} className="inline-flex items-center gap-1 font-mono-code text-[11px] font-medium text-[var(--navy)] hover:underline">
                  <span>{locale === "tr" ? "Gölge Arşiv'de gör" : "See in the Shadow Archive"}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        )}

        {matchedSilence.length > 0 && (
          <div className="border-t border-[var(--border)] pt-4 space-y-3">
            <div className="flex items-center gap-1.5 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--burgundy)]">
              <Frame className="h-4 w-4" aria-hidden="true" />
              <span>
                {locale === "tr"
                  ? "Gölge Arşiv: Arşivsel Sessizlik"
                  : "Shadow Archive: Archival Silence"}
              </span>
            </div>
            {matchedSilence.map((frame) => (
              <div
                key={frame.id}
                className="rounded border border-dashed border-[var(--burgundy)]/45 bg-[var(--bg)] p-3.5 text-xs space-y-1.5"
              >
                <div className="font-mono-code text-[11px] font-semibold text-[var(--burgundy)]">
                  {frame.cerceve_etiketi}
                </div>
                <div className="font-serif-display text-base font-semibold text-[var(--ink)]">
                  {frame.baslik}
                </div>
                <p className="leading-relaxed text-[var(--ink)]/90">
                  {frame.adini_neden_bilmiyoruz}
                </p>
                <Link href={`/${locale}/golge-arsiv#${frame.id}`} className="inline-flex items-center gap-1 font-mono-code text-[11px] font-medium text-[var(--navy)] hover:underline">
                  <span>{locale === "tr" ? "Gölge Arşiv'de gör" : "See in the Shadow Archive"}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Linked Everyday Objects & Ethics Milestones */}
      {(matchedObjects.length > 0 || matchedMilestones.length > 0) && (
        <div className="grid gap-6 md:grid-cols-2">
          {matchedObjects.length > 0 && (
            <section className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
              <h2 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--navy)]">
                {locale === "tr" ? "İlişkili Tıbbi Nesne" : "Linked Everyday Medical Object"}
              </h2>
              {matchedObjects.map((obj) => (
                <div
                  key={obj.id}
                  className="flex flex-col gap-3 rounded border border-[var(--border)] bg-[var(--bg)] p-3.5 sm:flex-row sm:items-center"
                >
                  <div className="shrink-0 text-[var(--navy)]">
                    <ObjectIllustration id={obj.id} />
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="font-serif-display text-base font-semibold text-[var(--ink)]">
                      {obj.nesne_adi}
                    </div>
                    <p className="leading-relaxed text-[var(--ink)]/90">
                      {obj.gizli_fatura}
                    </p>
                    <Link href={`/${locale}/nesneler#${obj.id}`} className="inline-flex items-center gap-1 font-mono-code text-[11px] font-medium text-[var(--navy)] hover:underline">
                      <span>{locale === "tr" ? "Nesnelerin Faturası'nda gör" : "See in the Ledger of Objects"}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </section>
          )}

          {matchedMilestones.length > 0 && (
            <section className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
              <h2 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--green)]">
                {locale === "tr" ? "Etik & Hukuki Dönüm Noktaları" : "Linked Bioethics Milestones"}
              </h2>
              {matchedMilestones.map((m) => (
                <div
                  key={m.id}
                  className="rounded border border-[var(--green)]/30 bg-[var(--bg)] p-3.5 text-xs space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono-code">
                    <span className="rounded bg-[var(--green)]/15 px-2 py-0.5 font-semibold text-[var(--green)]">
                      {m.donem_etiketi}
                    </span>
                    <span className="text-[var(--ink-muted)]">
                      {m.kurum_veya_kaynak}
                    </span>
                  </div>
                  <div className="font-serif-display text-base font-semibold text-[var(--ink)]">
                    {m.belge_adi}
                  </div>
                  <p className="leading-relaxed text-[var(--ink)]/90">
                    {m.temel_kazanim}
                  </p>
                  <Link href={`/${locale}/direnis#${m.id}`} className="inline-flex items-center gap-1 font-mono-code text-[11px] font-medium text-[var(--navy)] hover:underline">
                    <span>{locale === "tr" ? "Direniş & Etik çizelgesinde gör" : "See on the Resistance & Ethics timeline"}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </section>
          )}
        </div>
      )}

      {matchedGlossary.length > 0 && (
        <section className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
          <h2 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--archive-blue)]">
            {locale === "tr" ? "İlgili Kavramlar (Sözlük)" : "Related Concepts (Glossary)"}
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            {matchedGlossary.map((term) => (
              <div key={term.terim} className="rounded border border-[var(--border)] bg-[var(--bg)] p-3.5 text-xs space-y-1.5">
                <div className="font-serif-display text-base font-semibold text-[var(--ink)]">{term.terim}</div>
                <p className="leading-relaxed text-[var(--ink)]/90">{term.aciklama}</p>
                <Link href={`/${locale}/metodoloji#${glossaryAnchor(term.terim)}`} className="inline-flex items-center gap-1 font-mono-code text-[11px] font-medium text-[var(--navy)] hover:underline">
                  <span>{locale === "tr" ? "Sözlükte gör" : "See in the glossary"}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contemporary Trace & Verified Sources */}
      <section className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 space-y-5">
        <div>
          <h2 className="mb-1.5 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--navy)]">
            {locale === "tr" ? "Bugünkü İzi" : "Contemporary Trace"}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--ink)] sm:text-[15px]">
            {vaka.bugunku_izi}
          </p>
        </div>

        <div className="border-t border-[var(--border)] pt-4 space-y-3">
          <div className="flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--archive-blue)]">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>
              {ui.labels.sources} ({vaka.kaynaklar.length})
            </span>
          </div>

          <ul className="space-y-2.5">
            {vaka.kaynaklar.map((src, idx) => {
              const tier = classifySourceTier(src.tur);
              const citationLink = resolveCitationLink(src, locale);
              const tierCls =
                tier === "primary"
                  ? "border-[var(--green)]/35 bg-[var(--green)]/10 text-[var(--green)]"
                  : tier === "academic"
                    ? "border-[var(--archive-blue)]/35 bg-[var(--archive-blue)]/10 text-[var(--archive-blue)]"
                    : "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--ink-muted)]";

              return (
                <li
                  key={idx}
                  className="rounded border border-[var(--border)] bg-[var(--bg)] p-3.5 text-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`inline-block rounded border px-2 py-0.5 font-mono-code text-[10px] font-semibold uppercase tracking-wider ${tierCls}`}
                      >
                        {getSourceTierBadgeLabel(tier, locale)}
                      </span>
                      <span className="inline-block rounded bg-[var(--surface-muted)] px-2 py-0.5 font-mono-code text-[11px] font-medium text-[var(--ink-muted)]">
                        {src.tur}
                      </span>
                    </div>
                    {citationLink && (
                      <a
                        href={citationLink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono-code text-[11px] font-medium text-[var(--navy)] hover:underline"
                      >
                        <span>{citationLink.label}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <p className="mt-1.5 leading-relaxed text-[var(--ink)]/90">
                    {src.referans}
                  </p>
                  {src.kanit_notu && (
                    <p className="mt-1.5 rounded bg-[var(--surface)] px-2.5 py-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                      <strong className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--navy)]">
                        {locale === "tr" ? "Dayanak: " : "Supports: "}
                      </strong>
                      {src.kanit_notu}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {matchedPrimaryDocs.length > 0 && (
          <div className="border-t border-[var(--border)] pt-4 space-y-2.5">
            <div className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--green)]">
              {locale === "tr"
                ? "Doğrudan Bağlı Birincil Belge Seçkisi"
                : "Linked Primary Archival Document"}
            </div>
            <div className="space-y-2.5">
              {matchedPrimaryDocs.map((doc) => (
                <div
                  key={doc.id}
                  className="rounded border border-[var(--green)]/35 bg-[var(--green)]/5 p-3.5 text-xs space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[var(--green)]">
                      {doc.belge_turu} · {doc.tarih}
                    </span>
                    <a
                      href={doc.acik_erisim_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono-code text-[11px] font-medium text-[var(--navy)] hover:underline"
                    >
                      <span>{doc.acik_erisim_etiketi}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                  <div className="font-serif-display text-sm font-semibold text-[var(--ink)]">
                    {doc.baslik}
                  </div>
                  <p className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                    {doc.arsiv_kunyesi}
                  </p>
                  <p className="leading-relaxed text-[var(--ink)]/90">
                    {doc.ozgun_hukum_veya_ozet}
                  </p>
                  <PrimaryDocFacsimileButton doc={doc} locale={locale} compact />
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="border-t border-[var(--border)] pt-4 space-y-2.5">
          <div className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--navy)]">
            {locale === "tr"
              ? "Kendi Araştırmanız İçin Açık Arşiv Aramaları"
              : "Self-Guided Open-Archive Queries"}
          </div>
          <ul className="grid gap-2 sm:grid-cols-2">
            {openArchives.map((portal) => (
              <li key={portal.url}>
                <a
                  href={portal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full items-start justify-between gap-2 rounded border border-[var(--border)] bg-[var(--bg)] p-3 text-xs transition-colors hover:border-[var(--navy)]"
                >
                  <div className="space-y-1">
                    <div className="font-semibold text-[var(--navy)]">
                      {portal.name}
                    </div>
                    <div className="text-[var(--ink-muted)]">
                      {portal.note[locale]}
                    </div>
                    <div className="inline-flex flex-wrap items-center gap-1 rounded bg-[var(--surface-muted)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--ink)]">
                      <span className="font-semibold text-[var(--burgundy)]">
                        {locale === "tr" ? "Otomatik Arama:" : "Pre-filled Query:"}
                      </span>
                      <span>{portal.queryLabel[locale]}</span>
                    </div>
                  </div>
                  <ExternalLink
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--navy)]"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4 text-xs">
          <span className="text-[var(--ink-muted)]">
            {locale === "tr"
              ? "Bu dosya için birincil belge veya düzeltme öneriniz mi var?"
              : "Have a primary archival source or correction for this dossier?"}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${cfg.kurumsal_kimlik.kunye_taslak.iletisim_ve_duzeltme_bildirimi}?subject=${correctionSubject}&body=${correctionBody}`}
              className="inline-flex items-center gap-1.5 rounded bg-[var(--navy-solid)] px-3.5 py-2 font-mono-code text-[11px] font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.labels.suggest_correction}</span>
            </a>
            <CopyEmailButton
              locale={locale}
              email={cfg.kurumsal_kimlik.kunye_taslak.iletisim_ve_duzeltme_bildirimi}
            />
          </div>
        </div>
      </section>

      {/* Prev / Next Dossier Navigation */}
      <nav
        aria-label={locale === "tr" ? "Kronolojik dosya gezintisi" : "Chronological dossier navigation"}
        className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-[var(--border)] bg-[var(--surface)] p-4"
      >
        {prevCase ? (
          <Link
            href={`/${locale}/atlas/${prevCase.id}`}
            className="inline-flex max-w-full items-center gap-2 rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--navy)] hover:text-[var(--navy)] sm:max-w-[46%]"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {prevCase.donem} · {prevCase.baslik}
            </span>
          </Link>
        ) : (
          <Link
            href={`/${locale}/atlas`}
            className="inline-flex items-center gap-2 rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs font-medium text-[var(--navy)] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{atlasLabel}</span>
          </Link>
        )}

        {nextCase ? (
          <Link
            href={`/${locale}/atlas/${nextCase.id}`}
            className="inline-flex max-w-full items-center gap-2 rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--navy)] hover:text-[var(--navy)] sm:max-w-[46%]"
          >
            <span className="truncate">
              {nextCase.donem} · {nextCase.baslik}
            </span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </Link>
        ) : (
          <Link
            href={`/${locale}/atlas`}
            className="inline-flex items-center gap-2 rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs font-medium text-[var(--navy)] hover:underline"
          >
            <span>{atlasLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </article>
  );
}
