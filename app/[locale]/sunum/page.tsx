import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildLocaleMetadata } from "@/config/seo-next-metadata";
import { getSunum, getVakalar, isValidLocale } from "@/lib/archive-data";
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
        vakalar={vakalar}
      />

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
