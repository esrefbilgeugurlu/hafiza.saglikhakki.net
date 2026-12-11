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
    </div>
  );
}
