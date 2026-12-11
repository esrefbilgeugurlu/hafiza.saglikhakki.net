import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildJsonLd, buildLocaleMetadata } from "@/config/seo-next-metadata";
import {
  getEtikCizelge,
  getGolgeArsiv,
  getNesneler,
  getSiteConfig,
  getUiStrings,
  getVakalar,
  isValidLocale,
} from "@/lib/archive-data";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ContentAdvisory } from "@/components/ContentAdvisory";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CaseDrawerProvider } from "@/components/CaseDrawerContext";
import { CaseDrawer } from "@/components/CaseDrawer";
import { ImageLightboxProvider } from "@/components/ImageLightboxContext";

export function generateStaticParams() {
  return [{ locale: "tr" }, { locale: "en" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return buildLocaleMetadata(locale);
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const siteConfig = getSiteConfig();
  const ui = getUiStrings(locale);
  const vakalar = getVakalar(locale);
  const nesneler = getNesneler(locale);
  const golgeArsiv = getGolgeArsiv(locale);
  const etikCizelge = getEtikCizelge(locale);
  const jsonLd = buildJsonLd(locale);

  return (
    <ThemeProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="flex min-h-screen flex-col overflow-x-clip" lang={locale}>
        <ImageLightboxProvider locale={locale}>
          <ContentAdvisory ui={ui} />

          <CaseDrawerProvider
            locale={locale}
            ui={ui}
            vakalar={vakalar}
            nesneler={nesneler}
            golgeArsiv={golgeArsiv}
            etikCizelge={etikCizelge}
          >
            <SiteHeader locale={locale} ui={ui} siteConfig={siteConfig} />
            <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
              {children}
            </main>
            <CaseDrawer />
          </CaseDrawerProvider>

          <SiteFooter locale={locale} ui={ui} siteConfig={siteConfig} />
        </ImageLightboxProvider>
      </div>
    </ThemeProvider>
  );
}
