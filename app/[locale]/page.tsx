import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Compass, Frame, Scale } from "lucide-react";
import { buildLocaleMetadata } from "@/config/seo-next-metadata";
import {
  getEditoryalMetinler,
  getEtikCizelge,
  getGolgeArsiv,
  getNesneler,
  getSiteConfig,
  getVakalar,
  isValidLocale,
} from "@/lib/archive-data";
import { HomeScrollytelling } from "@/components/HomeScrollytelling";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return buildLocaleMetadata(locale, "");
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const siteConfig = getSiteConfig();
  const editoryal = getEditoryalMetinler(locale);
  const vakalar = getVakalar(locale);
  const nesneler = getNesneler(locale);
  const golge = getGolgeArsiv(locale);
  const etik = getEtikCizelge(locale);

  const pillars = [
    {
      href: `/${locale}/nesneler`,
      icon: <BookOpen className="h-5 w-5 text-[var(--burgundy)]" aria-hidden="true" />,
      badge: `${nesneler.length}`,
      title: locale === "tr" ? "Nesnelerin Gizli Faturası" : "Hidden Cost of Objects",
      desc:
        locale === "tr"
          ? "Spekulumdan nabız oksimetresine 7 gündelik tıbbi nesnenin ardındaki belgeli hafızayı keşfedin."
          : "Trace the documented history behind 7 everyday medical instruments from the speculum to the pulse oximeter.",
    },
    {
      href: `/${locale}/golge-arsiv`,
      icon: <Frame className="h-5 w-5 text-[var(--ink)]" aria-hidden="true" />,
      badge: `${golge.ismi_geri_verilenler.length} + ${golge.arsivsel_sessizlik.length}`,
      title: locale === "tr" ? "Gölge Arşiv" : "The Shadow Archive",
      desc:
        locale === "tr"
          ? "Adı araştırmalarla geri verilen 8 isim ve kayıtlardan silinen adsızlar için 7 boş çerçeve."
          : "8 historically eclipsed or dissenting figures alongside 7 typographic frames confronting archival silence.",
    },
    {
      href: `/${locale}/atlas`,
      icon: <Compass className="h-5 w-5 text-[var(--archive-blue)]" aria-hidden="true" />,
      badge: `${vakalar.length}`,
      title: locale === "tr" ? "Zaman & Mekân Atlası" : "Time & Space Atlas",
      desc:
        locale === "tr"
          ? "MÖ 1750'den günümüze, küreselden Osmanlı ve Türkiye'ye 22 doğrulanmış vakanın aranabilir arşivi."
          : "Searchable archive of 22 verified cases spanning 1750 BCE to the present, from global history to Ottoman-Turkish archives.",
    },
    {
      href: `/${locale}/direnis`,
      icon: <Scale className="h-5 w-5 text-[var(--green)]" aria-hidden="true" />,
      badge: `${etik.length}`,
      title: locale === "tr" ? "Direniş & Biyoetik Çizelgesi" : "Resistance & Ethics Timeline",
      desc:
        locale === "tr"
          ? "1947 Nürnberg Kodu'ndan 2023 klinik formül reformlarına 13 etik ve hukuki dönüm noktası."
          : "13 bioethical and legal turning points from the 1947 Nuremberg Code to 2023 race-neutral clinical formulas.",
    },
  ];

  return (
    <div className="space-y-12">
      {/* Museum Editorial Hero */}
      <section className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-10">
        <div className="flex flex-wrap items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-[var(--navy)]">
          <span>
            {locale === "tr"
              ? "SAĞLIK HAKKI DERNEĞİ · HAFIZA VE GENÇLİK PROGRAMI"
              : "RIGHT TO HEALTH ASSOCIATION · MEMORY & YOUTH PROGRAM"}
          </span>
        </div>

        <h1 className="mt-4 max-w-4xl font-serif-display text-4xl font-semibold leading-tight tracking-tight text-[var(--ink)] sm:text-5xl">
          {siteConfig.proje.kisa_ad[locale]}
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
          {siteConfig.proje.alt_baslik[locale]}
        </p>

        {/* Archive Metrics */}
        <div className="mt-8 grid grid-cols-2 gap-3 border-y border-[var(--border)] py-5 sm:grid-cols-4">
          <div>
            <div className="font-mono-code text-2xl font-semibold text-[var(--navy)]">
              {vakalar.length}
            </div>
            <div className="text-xs text-[var(--ink-muted)]">
              {locale === "tr" ? "Doğrulanmış Vaka" : "Verified Cases"}
            </div>
          </div>
          <div>
            <div className="font-mono-code text-2xl font-semibold text-[var(--burgundy)]">
              {nesneler.length}
            </div>
            <div className="text-xs text-[var(--ink-muted)]">
              {locale === "tr" ? "Tıbbi Nesne" : "Medical Objects"}
            </div>
          </div>
          <div>
            <div className="font-mono-code text-2xl font-semibold text-[var(--ink)]">
              {golge.ismi_geri_verilenler.length} + {golge.arsivsel_sessizlik.length}
            </div>
            <div className="text-xs text-[var(--ink-muted)]">
              {locale === "tr" ? "Gölge Arşiv Kaydı" : "Shadow Archive Entries"}
            </div>
          </div>
          <div>
            <div className="font-mono-code text-2xl font-semibold text-[var(--green)]">
              {etik.length}
            </div>
            <div className="text-xs text-[var(--ink-muted)]">
              {locale === "tr" ? "Etik Dönüm Noktası" : "Bioethics Milestones"}
            </div>
          </div>
        </div>

        {/* Hero CTAs */}
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href={`/${locale}/atlas`}
            className="inline-flex items-center gap-2 rounded bg-[var(--navy-solid)] px-5 py-2.5 text-sm font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
          >
            <span>
              {locale === "tr" ? "Arşiv Atlasına Gir" : "Explore the Case Atlas"}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            href={`/${locale}/nesneler`}
            className="inline-flex items-center gap-2 rounded border border-[var(--border)] bg-[var(--bg)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--navy)] hover:text-[var(--navy)]"
          >
            <span>
              {locale === "tr" ? "Nesnelerin Faturasını Gör" : "Inspect Everyday Objects"}
            </span>
          </Link>

          <Link
            href={`/${locale}/gelecek`}
            className="inline-flex items-center gap-2 rounded border border-[var(--green)]/40 bg-[var(--green)]/10 px-5 py-2.5 text-sm font-medium text-[var(--green)] transition-colors hover:bg-[var(--green)] hover:text-[#F5F2EB]"
          >
            <span>
              {locale === "tr" ? "5 Onam Sorusu Rehberi" : "5 Informed Consent Questions"}
            </span>
          </Link>
        </div>
      </section>

      {/* 5-Scene Scrollytelling */}
      <HomeScrollytelling
        scenes={editoryal.ana_sayfa_scrollytelling}
        locale={locale}
      />

      {/* 4 Core Pillars */}
      <section className="border-t border-[var(--border)] pt-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--navy)]">
              {locale === "tr" ? "DÖRT TEMEL SÜTUN" : "FOUR ANALYTICAL PILLARS"}
            </span>
            <h2 className="mt-1 font-serif-display text-3xl font-semibold text-[var(--ink)]">
              {locale === "tr" ? "Sergi Odaları" : "Exhibition Galleries"}
            </h2>
          </div>

          <Link
            href={`/${locale}/metodoloji`}
            className="font-mono-code text-xs underline decoration-dotted underline-offset-4 text-[var(--archive-blue)] hover:text-[var(--navy)]"
          >
            {locale === "tr"
              ? "Kanıt Standardı & Toplu Kaynakça →"
              : "Evidence Standard & Bibliography →"}
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {pillars.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="group flex flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--navy)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  {p.icon}
                  <span className="rounded bg-[var(--surface-muted)] px-2.5 py-0.5 font-mono-code text-xs font-semibold text-[var(--ink)]">
                    {p.badge}
                  </span>
                </div>
                <h3 className="mt-4 font-serif-display text-2xl font-semibold text-[var(--ink)] group-hover:text-[var(--navy)]">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {p.desc}
                </p>
              </div>

              <div className="mt-5 inline-flex items-center gap-1.5 font-mono-code text-xs font-medium text-[var(--navy)]">
                <span>{locale === "tr" ? "Odayı Aç" : "Enter Gallery"}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
