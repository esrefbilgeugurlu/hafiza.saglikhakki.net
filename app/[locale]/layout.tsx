import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildJsonLd, buildLocaleMetadata } from "@/config/seo-next-metadata";
import {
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
  const jsonLd = buildJsonLd(locale);

  return (
    <ThemeProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="flex min-h-screen flex-col" lang={locale}>
        <ContentAdvisory ui={ui} />
        <SiteHeader locale={locale} ui={ui} siteConfig={siteConfig} />

        <CaseDrawerProvider locale={locale} ui={ui} vakalar={vakalar}>
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
            {children}
          </main>
          <CaseDrawer />
        </CaseDrawerProvider>

        <SiteFooter locale={locale} ui={ui} siteConfig={siteConfig} />
      </div>
    </ThemeProvider>
  );
}
