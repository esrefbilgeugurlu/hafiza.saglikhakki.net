import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildLocaleMetadata } from "@/config/seo-next-metadata";
import { getNesneler, getUiStrings, getVakalar, isValidLocale } from "@/lib/archive-data";
import { ObjectsGallery } from "@/components/ObjectsGallery";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const nesneler = getNesneler(locale);
  return buildLocaleMetadata(locale, "/nesneler", {
    title: locale === "tr" ? "Nesnelerin Faturası" : "Hidden Cost of Objects",
    description:
      locale === "tr"
        ? `Spekulumdan nabız oksimetresine, aydınlatılmış onam formundan toz maskesine ${nesneler.length} tıbbi nesnenin ardındaki belgeli rıza ve adalet tarihi.`
        : `Documented consent and justice histories behind ${nesneler.length} everyday medical objects from the speculum and pulse oximeter to the consent form.`,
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
  const vakalar = getVakalar(locale);
  const ui = getUiStrings(locale);

  return (
    <div className="space-y-8">
      <header className="max-w-3xl space-y-3">
        <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--burgundy)]">
          {locale === "tr"
            ? `SERGİ ODASI 01 · ${nesneler.length} NESNE`
            : `EXHIBITION GALLERY 01 · ${nesneler.length} OBJECTS`}
        </span>
        <h1 className="font-serif-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
          {locale === "tr"
            ? "Gündelik Tıbbi Nesnelerin Gizli Faturası"
            : "The Hidden Cost of Everyday Medical Objects"}
        </h1>
        <p className="text-base leading-relaxed text-[var(--ink-muted)]">
          {locale === "tr"
            ? `Bugün kliniklerde ve araştırmalarda karşılaştığımız bu ${nesneler.length} gündelik tıbbi nesne, nötr birer teknoloji ürünü değildir; her birinin ardında rıza mücadelesi, kırılgan bedenler ve bedeli ödenmiş etik dönüşümler yer alır.`
            : `These ${nesneler.length} everyday medical instruments, devices, and documents are not neutral artifacts; each carries a documented history of contested consent, marginalized bodies, and hard-won ethical safeguards.`}
        </p>
      </header>

      <ObjectsGallery nesneler={nesneler} vakalar={vakalar} locale={locale} ui={ui} />
    </div>
  );
}
