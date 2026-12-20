import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildLocaleMetadata } from "@/config/seo-next-metadata";
import {
  getAggregatedBibliography,
  getBirincilBelgeler,
  getEditoryalMetinler,
  getEtikCizelge,
  getUiStrings,
  getVakalar,
  isSpecialTransparencyCase,
  isValidLocale,
} from "@/lib/archive-data";
import { MethodologyView } from "@/components/MethodologyView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const vakalar = getVakalar(locale);
  const milestones = getEtikCizelge(locale);
  return buildLocaleMetadata(locale, "/metodoloji", {
    title: locale === "tr" ? "Metodoloji & Kaynakça" : "Methodology & Sources",
    description:
      locale === "tr"
        ? `${vakalar.length} vaka ve ${milestones.length} etik belge için kanıt katmanı standardı, temel kavramlar sözlüğü ve aranabilir akademik kaynakça.`
        : `Evidence-tier verification standard, key bioethics terminology glossary, and searchable academic bibliography across ${vakalar.length} cases and ${milestones.length} milestones.`,
  });
}

export default async function MetodolojiPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const editoryal = getEditoryalMetinler(locale);
  const vakalar = getVakalar(locale);
  const specialCases = vakalar.filter(isSpecialTransparencyCase);
  const milestones = getEtikCizelge(locale);
  const citations = getAggregatedBibliography(locale);
  const primaryDocs = getBirincilBelgeler(locale);
  const ui = getUiStrings(locale);

  return (
    <div className="space-y-8">
      <header className="max-w-3xl space-y-3">
        <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--archive-blue)]">
          {locale === "tr" ? "EPİSTEMOLOJİK ŞEFFAFLIK" : "EPISTEMOLOGICAL TRANSPARENCY"}
        </span>
        <h1 className="font-serif-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
          {locale === "tr"
            ? "Arşiv Metodolojisi, Sınırlar ve Toplu Kaynakça"
            : "Archival Methodology, Limits & Master Bibliography"}
        </h1>
        <p className="text-base leading-relaxed text-[var(--ink-muted)]">
          {locale === "tr"
            ? `Her satırın nasıl doğrulandığını, birincil belgesi kayıp veya popüler söylentiyle çelişen vakaların nasıl işaretlendiğini ve ${vakalar.length} vaka ile ${milestones.length} biyoetik belgesinin tüm akademik kaynakçasını burada inceleyebilirsiniz.`
            : `Inspect how every entry is verified, how lost primary records or unverified rumors are flagged, and search the complete academic bibliography across all ${vakalar.length} cases and ${milestones.length} milestones.`}
        </p>
      </header>

      <MethodologyView
        principles={editoryal.metodoloji_ilkeleri}
        glossary={editoryal.kavramlar_sozlugu ?? []}
        releaseNotes={editoryal.guncelleme_gunlugu ?? []}
        primaryDocs={primaryDocs}
        specialCases={specialCases}
        caseCount={vakalar.length}
        citations={citations}
        locale={locale}
        ui={ui}
        docMilestones={milestones.reduce<Record<string, { id: string; belge_adi: string }[]>>((acc, m) => {
          if (m.birincil_belge_id) (acc[m.birincil_belge_id] ??= []).push({ id: m.id, belge_adi: m.belge_adi });
          return acc;
        }, {})}
      />
    </div>
  );
}
