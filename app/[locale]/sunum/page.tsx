import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, Download, FileText, Mail } from "lucide-react";
import { buildLocaleMetadata } from "@/config/seo-next-metadata";
import { getSunum, getVakalar, isValidLocale } from "@/lib/archive-data";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { PresentationDeckView } from "@/components/PresentationDeckView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const sunum = getSunum(locale);
  return buildLocaleMetadata(locale, "/sunum", {
    title:
      locale === "tr"
        ? `Proje Sunumu (PDF · ${sunum.slaytlar.length} Slayt)`
        : `Project Deck (PDF · ${sunum.slaytlar.length} Slides)`,
    description: sunum.alt_baslik,
  });
}

export default async function SunumPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const sunum = getSunum(locale);
  const altLocale = locale === "tr" ? "en" : "tr";
  const altSunum = getSunum(altLocale);
  const vakalar = getVakalar(locale);
  const sortedCases = [...vakalar].sort((a, b) => a.yil_siralama - b.yil_siralama);
  const caseMetaById = new Map(
    sortedCases.map((v, idx) => [
      v.id,
      { id: v.id, baslik: v.baslik, donem: v.donem, num: String(idx + 1).padStart(2, "0") },
    ])
  );
  const lightVakalar = vakalar.map(({ id, baslik, donem }) => ({ id, baslik, donem }));
  const workshopModules = sunum.atolye_modulleri ?? [];
  const slideCount = sunum.slaytlar.length;

  return (
    <div className="space-y-8">
      <header className="max-w-3xl space-y-3">
        <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--navy)]">
          {locale === "tr"
            ? `SERGİ SUNUMU & PDF BRİFİNGİ · ${slideCount} SLAYT`
            : `PROJECT PRESENTATION & PDF DECK · ${slideCount} SLIDES`}
        </span>
        <h1 className="font-serif-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
          {sunum.baslik}
        </h1>
        <p className="text-base leading-relaxed text-[var(--ink-muted)]">
          {sunum.alt_baslik}
        </p>
      </header>

      <PresentationDeckView
        sunum={sunum}
        altPdfUrl={altSunum.pdf_url}
        locale={locale}
        vakalar={lightVakalar}
      />

      {/* HTML Workshop Pathway (single source of truth shared with Facilitator PDFs) */}
      {workshopModules.length > 0 && (
        <section
          id="atolye-yolu"
          aria-labelledby="workshop-pathway-heading"
          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 space-y-4"
        >
          <div className="space-y-1.5">
            <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--green)]">
              {locale === "tr"
                ? "ATÖLYE YOLU · 4 TEMATİK MODÜL"
                : "WORKSHOP PATHWAY · 4 THEMATIC MODULES"}
            </span>
            <h2
              id="workshop-pathway-heading"
              className="font-serif-display text-2xl font-semibold text-[var(--ink)]"
            >
              {locale === "tr"
                ? "Dersler ve Gençlik Atölyeleri İçin 4 Tematik Vaka Modülü"
                : "Four Thematic Case Modules for Seminars & Youth Workshops"}
            </h2>
            <p className="text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
              {locale === "tr"
                ? "Aşağıdaki modüller, Eğitmen & Atölye Kılavuzu PDF'si ile aynı tek veri kaynağından üretilir; her vaka bağlantısı doğrudan ilgili arşiv dosyasına açılır."
                : "These four modules are generated from the exact same data source as the printable Facilitator Guide PDFs; every badge links directly to its archival dossier."}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {workshopModules.map((mod) => (
              <article
                key={mod.kod}
                className="flex flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--bg)] p-4 space-y-3"
              >
                <div className="space-y-2.5">
                  <h3 className="font-serif-display text-lg font-semibold leading-snug text-[var(--ink)]">
                    {mod.baslik}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {mod.vaka_idler.map((cid) => {
                      const info = caseMetaById.get(cid);
                      if (!info) return null;
                      return (
                        <Link
                          key={cid}
                          href={`/${locale}/atlas/${cid}`}
                          className="inline-flex items-center gap-1 rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-1 font-mono-code text-[10px] text-[var(--ink)] transition-colors hover:border-[var(--navy)] hover:text-[var(--navy)]"
                        >
                          <span className="font-semibold text-[var(--burgundy)]">#{info.num}</span>
                          <span className="max-w-[190px] truncate">{info.baslik}</span>
                          <ArrowUpRight className="h-3 w-3 shrink-0 opacity-60" aria-hidden="true" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
                <p className="border-t border-[var(--border)] pt-2.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                  <strong className="text-[var(--ink)]">
                    {locale === "tr" ? "Tartışma Soruları: " : "Discussion Prompts: "}
                  </strong>
                  {mod.sorular}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Facilitator & Workshop Guide (A4 PDF · TR & EN) + Contact */}
      <section
        aria-labelledby="facilitator-guide-heading"
        className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-1.5">
            <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--burgundy)]">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {locale === "tr"
                  ? "EĞİTMEN & ATÖLYE KOLAYLAŞTIRICI KILAVUZU · A4 PDF"
                  : "EDUCATOR & WORKSHOP FACILITATOR GUIDE · A4 PDF"}
              </span>
            </span>
            <h2
              id="facilitator-guide-heading"
              className="font-serif-display text-xl font-semibold text-[var(--ink)]"
            >
              {locale === "tr"
                ? "Eğitmen & Atölye Kılavuzu (TR & EN PDF)"
                : "Educator & Workshop Facilitator Guide (EN & TR PDF)"}
            </h2>
            <p className="text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
              {locale === "tr"
                ? "Fakülte dersleri (45 dk), üniversite seminerleri (90 dk) ve gençlik/STK atölyeleri (180 dk) için 4 tematik vaka modülü, Atölye Modu alıştırmaları ve zor sorulara yanıt çerçevesini içeren yazdırılabilir A4 rehberi."
                : "Printable A4 facilitation handbook covering 45-min lectures, 90-min seminars, and 180-min youth workshops—complete with 4 thematic case modules, Workshop Mode exercises, and tough-question guidance."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href="/sunum/tibbin-hafizasi-egitmen-kilavuzu-tr.pdf"
              download
              className="inline-flex items-center gap-1.5 rounded bg-[var(--burgundy)] px-3.5 py-2 text-xs font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {locale === "tr"
                  ? "Eğitmen & Atölye Kılavuzu (TR PDF)"
                  : "Facilitator Guide (TR PDF)"}
              </span>
            </a>
            <a
              href="/sunum/memory-of-medicine-facilitator-guide-en.pdf"
              download
              className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--navy)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {locale === "tr"
                  ? "Facilitator & Workshop Guide (EN PDF)"
                  : "Facilitator & Workshop Guide (EN PDF)"}
              </span>
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3.5 text-xs">
          <span className="text-[var(--ink-muted)]">
            {locale === "tr"
              ? "Atölye geri bildirimi, yeni birincil belge katkısı veya düzeltme bildirimi:"
              : "Submit primary sources, corrections, or classroom feedback:"}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="mailto:bilgi@saglikhakki.net"
              className="inline-flex items-center gap-1.5 rounded border border-[var(--navy)]/40 bg-[var(--bg)] px-3 py-1.5 font-mono-code text-[11px] font-medium text-[var(--navy)] transition-colors hover:bg-[var(--navy-solid)] hover:text-[#F5F2EB]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>bilgi@saglikhakki.net</span>
            </a>
            <CopyEmailButton locale={locale} />
          </div>
        </div>
      </section>

      {/* Full 20-Slide Static SSR Transcript for Accessibility, Crawlers & Offline Review */}
      <details className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
        <summary className="cursor-pointer font-serif-display text-lg font-semibold text-[var(--ink)] select-none">
          {locale === "tr"
            ? `Tüm ${slideCount} Slaytın Tam Metin Özeti (Erişilebilirlik & Arşiv İndeksi)`
            : `Complete ${slideCount}-Slide Text Transcript (Accessibility & Archive Index)`}
        </summary>
        <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
          {locale === "tr"
            ? "Etkileşimli sunum oynatıcısına ek olarak aşağıda tüm slaytların başlıkları, özetleri, metrikleri ve madde metinleri düz okuma ve arşiv doğrulaması için tam metin olarak sunulmuştur."
            : "In addition to the interactive slide player above, the complete titles, summaries, metrics, bullet points, and slide notes across all slides are provided below in static HTML for screen readers and citation review."}
        </p>

        <ol className="mt-5 space-y-5">
          {sunum.slaytlar.map((slayt) => (
            <li
              key={slayt.sira}
              className="rounded border border-[var(--border)] bg-[var(--bg)] p-4 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono-code text-[11px]">
                <span className="uppercase tracking-wider text-[var(--burgundy)]">
                  {slayt.bolum_etiketi}
                </span>
                <span className="rounded bg-[var(--navy-solid)] px-2 py-0.5 font-semibold text-[#F5F2EB]">
                  {String(slayt.sira).padStart(2, "0")} / {String(slideCount).padStart(2, "0")}
                </span>
              </div>
              <h2 className="font-serif-display text-lg font-semibold text-[var(--ink)]">
                {slayt.baslik}
              </h2>
              <p className="text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
                {slayt.alt_baslik}
              </p>
              {slayt.vurgulu_metrikler && slayt.vurgulu_metrikler.length > 0 && (
                <div className="flex flex-wrap gap-1.5 font-mono-code text-[10px] text-[var(--navy)]">
                  {slayt.vurgulu_metrikler.map((m) => (
                    <span
                      key={m}
                      className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              )}
              <ul className="space-y-1.5 border-l-2 border-[var(--navy)]/30 pl-3 text-xs leading-relaxed text-[var(--ink)]/90">
                {slayt.maddeler.map((item) => (
                  <li key={item.baslik}>
                    <strong className="text-[var(--ink)]">{item.baslik}: </strong>
                    <span>{item.aciklama}</span>
                  </li>
                ))}
              </ul>
              <p className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                {slayt.alt_not}
              </p>
            </li>
          ))}
        </ol>
      </details>
    </div>
  );
}
