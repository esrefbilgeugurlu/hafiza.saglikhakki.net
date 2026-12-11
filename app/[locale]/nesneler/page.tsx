import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildLocaleMetadata } from "@/config/seo-next-metadata";
import { getNesneler, getUiStrings, isValidLocale } from "@/lib/archive-data";
import { ObjectsGallery } from "@/components/ObjectsGallery";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return buildLocaleMetadata(locale, "/nesneler", {
    title: locale === "tr" ? "Nesnelerin Faturası" : "Hidden Cost of Objects",
  });
}

export default async function NesnelerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const nesneler = getNesneler(locale);
  const ui = getUiStrings(locale);

  return (
    <div className="space-y-8">
      <header className="max-w-3xl space-y-3">
        <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--burgundy)]">
          {locale === "tr" ? "SERGİ ODASI 01" : "EXHIBITION GALLERY 01"}
        </span>
        <h1 className="font-serif-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
          {locale === "tr"
            ? "Gündelik Tıbbi Nesnelerin Gizli Faturası"
            : "The Hidden Cost of Everyday Medical Objects"}
        </h1>
        <p className="text-base leading-relaxed text-[var(--ink-muted)]">
          {locale === "tr"
            ? "Bugün kliniklerde rutin olarak kullanılan bu yedi nesne, nötr birer teknoloji ürünü değildir; her birinin ardında rıza mücadelesi, kırılgan bedenler ve bedeli ödenmiş etik dönüşümler yer alır."
            : "These seven instruments and therapies encountered in everyday clinics are not neutral artifacts; each carries a documented history of contested consent, marginalized bodies, and hard-won ethical safeguards."}
        </p>
      </header>

      <ObjectsGallery nesneler={nesneler} locale={locale} ui={ui} />
    </div>
  );
}
