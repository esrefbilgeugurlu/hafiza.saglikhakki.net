import React from "react";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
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

const newsreader = Newsreader({
  subsets: ["latin", "latin-ext"],
  variable: "--font-newsreader",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const themeInitScript = `
  (function() {
    try {
      var saved = window.localStorage.getItem('hafiza-archive-theme');
      if (saved === 'dark') {
        document.documentElement.classList.add('dark');
      }
    } catch (e) {}
  })();
`;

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
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-[var(--navy-solid)] focus:px-3 focus:py-2 focus:font-mono-code focus:text-xs focus:font-medium focus:text-[#F5F2EB] focus:shadow-lg"
          >
            {locale === "tr" ? "Ana içeriğe atla" : "Skip to main content"}
          </a>
          <div className="flex min-h-screen flex-col overflow-x-clip">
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
                <main
                  id="main-content"
                  tabIndex={-1}
                  className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 focus:outline-none sm:px-6 sm:py-10"
                >
                  {children}
                </main>
                <CaseDrawer />
              </CaseDrawerProvider>

              <SiteFooter locale={locale} ui={ui} siteConfig={siteConfig} />
            </ImageLightboxProvider>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
