import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildLocaleMetadata } from "@/config/seo-next-metadata";
import { getUiStrings, getVakalar, isValidLocale } from "@/lib/archive-data";
import { AtlasArchive } from "@/components/AtlasArchive";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const vakalar = getVakalar(locale);
  return buildLocaleMetadata(locale, "/atlas", {
    title: locale === "tr" ? "Zaman & Mekân Atlası" : "Time & Space Atlas",
    description:
      locale === "tr"
        ? `MÖ 1750'den günümüze, küresel tıp tarihinden Osmanlı ve Türkiye arşivlerine ${vakalar.length} belgeli vaka dosyasının iktidar eksenine ve kanıt seviyesine göre aranabilir atlası.`
        : `Searchable bilingual atlas of ${vakalar.length} documented case dossiers spanning 1750 BCE to the present across global and Ottoman-Turkish medical history.`,
  });
}

export default async function AtlasPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const vakalar = getVakalar(locale);
  const ui = getUiStrings(locale);

  return (
    <div className="space-y-8">
      <header className="max-w-3xl space-y-3">
        <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--archive-blue)]">
          {locale === "tr"
            ? `SERGİ ODASI 03 · ${vakalar.length} VAKA`
            : `EXHIBITION GALLERY 03 · ${vakalar.length} CASES`}
        </span>
        <h1 className="font-serif-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
          {locale === "tr"
            ? "Zaman & Mekân Atlası"
            : "Time & Space Atlas"}
        </h1>
        <p className="text-base leading-relaxed text-[var(--ink-muted)]">
          {locale === "tr"
            ? `Antik Çağ'dan günümüze küresel ve Osmanlı/Türkiye tıp tarihinden ${vakalar.length} belgeli vaka dosyası. Her dosyayı coğrafi kapsam, iktidar ekseni, kanıt seviyesi veya anahtar sözcükle filtreleyip tam arşiv çekmecesini açabilirsiniz.`
            : `${vakalar.length} documented case dossiers spanning global and Ottoman-Turkish medical history from Antiquity to the present. Filter by geographic scope, axis of power, evidence tier, or keyword to inspect any full archival dossier.`}
        </p>
      </header>

      <AtlasArchive
        vakalar={vakalar.map((v) => ({
          id: v.id,
          baslik: v.baslik,
          donem: v.donem,
          yil_siralama: v.yil_siralama,
          cografya: v.cografya,
          kapsam: v.kapsam,
          eksenler: v.eksenler,
          ozet: v.ozet,
          kanit_seviyesi: v.kanit_seviyesi,
          extraSearchText: v.silinen_isimler.join(" "),
        }))}
        locale={locale}
        ui={ui}
      />
    </div>
  );
}
