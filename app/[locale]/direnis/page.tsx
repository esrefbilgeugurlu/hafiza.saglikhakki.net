import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildLocaleMetadata } from "@/config/seo-next-metadata";
import {
  getEtikCizelge,
  getUiStrings,
  getVakalar,
  isValidLocale,
} from "@/lib/archive-data";
import { EthicsTimeline } from "@/components/EthicsTimeline";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const milestones = getEtikCizelge(locale);
  return buildLocaleMetadata(locale, "/direnis", {
    title: locale === "tr" ? "Direniş & Etik Çizelgesi" : "Resistance & Ethics Timeline",
    description:
      locale === "tr"
        ? `Hammurabi Kanunları ve Hipokrat Yemini'nden 1900 Prusya Yönergesi ve 1947 Nürnberg Kodu'na, oradan 2026 elektronik rıza yönetmeliğine uzanan ${milestones.length} biyoetik ve hukuki dönüm noktası.`
        : `${milestones.length} bioethical and legal milestones from the Code of Hammurabi and the Hippocratic Oath through the 1900 Prussian Directive and 1947 Nuremberg Code to the 2026 Turkish regulation on electronic informed consent.`,
  });
}

export default async function DirenisPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const milestones = getEtikCizelge(locale);
  const vakalar = getVakalar(locale);
  const ui = getUiStrings(locale);

  return (
    <div className="space-y-8">
      <header className="max-w-3xl space-y-3">
        <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--green)]">
          {locale === "tr" ? "SERGİ ODASI 04 · MÖ ~1750–2026" : "EXHIBITION GALLERY 04 · c. 1750 BCE–2026"}
        </span>
        <h1 className="font-serif-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
          {locale === "tr"
            ? "Direniş, İfşa ve Biyoetik Dönüm Noktaları"
            : "Resistance, Whistleblowing & Bioethical Milestones"}
        </h1>
        <p className="text-base leading-relaxed text-[var(--ink-muted)]">
          {locale === "tr"
            ? `Bugün sahip olduğumuz hasta hakları ve araştırma etiği kuralları kendiliğinden oluşmadı. Tanıklıklar, içeriden gelen hekim itirazları ve hasta örgütlenmeleriyle kazanılan ${milestones.length} tarihsel dönüm noktasını inceleyin.`
            : `Modern patient rights and clinical research protections did not emerge automatically. Explore ${milestones.length} historical milestones won through survivor testimony, internal physician dissent, and patient advocacy.`}
        </p>
      </header>

      <EthicsTimeline
        milestones={milestones}
        caseTitles={Object.fromEntries(vakalar.map((v) => [v.id, v.baslik]))}
        locale={locale}
        ui={ui}
      />
    </div>
  );
}
