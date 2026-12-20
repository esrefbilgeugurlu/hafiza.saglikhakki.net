import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildLocaleMetadata } from "@/config/seo-next-metadata";
import {
  getGelecekRehber,
  getSunum,
  getVakalar,
  getUiStrings,
  isValidLocale,
} from "@/lib/archive-data";
import { FutureGuideView } from "@/components/FutureGuideView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return buildLocaleMetadata(locale, "/gelecek", {
    title: locale === "tr" ? "Adil Tıp & Haklar" : "Equitable Medicine",
    description:
      locale === "tr"
        ? "Tarihsel istismar ve güncel dışlanma arasındaki bağlar, dört paydaşlı adil tıp gündemi ve gençler için yazdırılabilir 5 Aydınlatılmış Onam Sorusu cep kartı."
        : "Connecting historical exploitation and contemporary exclusion: a four-stakeholder health equity agenda and printable 5-question Informed Consent pocket card.",
  });
}

export default async function GelecekPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const data = getGelecekRehber(locale);
  const ui = getUiStrings(locale);
  const sunum = getSunum(locale);
  const caseTitles = Object.fromEntries(getVakalar(locale).map((v) => [v.id, v.baslik]));

  return (
    <div className="space-y-8">
      <header className="print-hide-when-card max-w-3xl space-y-3">
        <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--navy)]">
          {locale === "tr" ? "SERGİ ODASI 05 · GELECEK GÜNDEMİ" : "EXHIBITION GALLERY 05 · FUTURE AGENDA"}
        </span>
        <h1 className="font-serif-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
          {locale === "tr"
            ? "Adil Tıp, Çok Paydaşlı Sorumluluk ve Onam Hakları"
            : "Equitable Medicine, Shared Accountability & Consent Rights"}
        </h1>
        <p className="text-base leading-relaxed text-[var(--ink-muted)]">
          {locale === "tr"
            ? "Tarihsel sömürü ile günümüz veri/temsil dışlanması arasındaki bağı, dört paydaşın somut sorumluluklarını ve her gencin kullanabileceği yazdırılabilir 5 Onam Sorusu kartını inceleyin."
            : "Examine how historical exploitation connects to modern data exclusion, concrete responsibilities across four stakeholders, and a printable 5-question Informed Consent pocket card."}
        </p>
      </header>

      <FutureGuideView
        data={data}
        locale={locale}
        ui={ui}
        slideCount={sunum.slaytlar.length}
        caseTitles={caseTitles}
      />
    </div>
  );
}
