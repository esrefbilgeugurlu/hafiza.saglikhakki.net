import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildLocaleMetadata } from "@/config/seo-next-metadata";
import { getGolgeArsiv, getUiStrings, isValidLocale } from "@/lib/archive-data";
import { ShadowArchiveView } from "@/components/ShadowArchiveView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const data = getGolgeArsiv(locale);
  return buildLocaleMetadata(locale, "/golge-arsiv", {
    title: locale === "tr" ? "Gölge Arşiv" : "Shadow Archive",
    description:
      locale === "tr"
        ? `Tıp tarihinde adı geri kazanılan ${data.ismi_geri_verilenler.length} öncü ve tanık ile kayıtlardan silinen adsızlar için ${data.arsivsel_sessizlik.length} arşivsel sessizlik çerçevesi.`
        : `${data.ismi_geri_verilenler.length} reclaimed pioneers and witnesses alongside ${data.arsivsel_sessizlik.length} archival silence frames honoring unnamed subjects in medical history.`,
  });
}

export default async function GolgeArsivPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const data = getGolgeArsiv(locale);
  const ui = getUiStrings(locale);

  return (
    <div className="space-y-8">
      <header className="max-w-3xl space-y-3">
        <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--ink-muted)]">
          {locale === "tr" ? "SERGİ ODASI 02 · ANIT" : "EXHIBITION GALLERY 02 · MEMORIAL"}
        </span>
        <h1 className="font-serif-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
          {locale === "tr"
            ? "Gölge Arşiv: İsmi Geri Verilenler ve Arşivsel Sessizlik"
            : "The Shadow Archive: Reclaimed Names and Archival Silence"}
        </h1>
        <p className="text-base leading-relaxed text-[var(--ink-muted)]">
          {locale === "tr"
            ? "Bu dijital anıt iki bölümden oluşur: Tarihsel araştırmalar ve tanıklıklarla adı geri kazanılan özneler (zarar görenler, uyarısı zamanında duyulmayan ya da bu yüzden dışlanan hekim ve araştırmacılar, direnen tanıklar) ile resmî kayıtlara yalnızca numara veya idari kategori olarak geçtiği için adını bugün dahi bilmediğimiz adsızlar."
            : "This digital memorial stands in two halves: people whose names and agency have been recovered through archival research and testimony (those who were harmed, physicians and researchers whose warnings went unheard or who were pushed out for raising them, and witnesses who resisted), and the unnamed individuals reduced in official ledgers to numbers or administrative categories."}
        </p>
      </header>

      <ShadowArchiveView data={data} locale={locale} ui={ui} />
    </div>
  );
}
