// Next.js App Router Bilingual SEO, hreflang, Open Graph & JSON-LD Template
// Domain: https://hafiza.saglikhakki.net

import type { Metadata } from "next";
import type { Locale } from "../types/archive";
import siteConfig from "../data/site-config.json";

export function buildLocaleMetadata(
  locale: Locale,
  routePath = "",
  overrides?: {
    title?: string;
    description?: string;
    ogImage?: string;
    ogType?: "website" | "article";
    keywords?: string[];
  }
): Metadata {
  const seo = siteConfig.seo[locale];
  const base = siteConfig.seo.canonical_base;
  const trUrl = `${base}/tr${routePath}`;
  const enUrl = `${base}/en${routePath}`;
  const currentUrl = locale === "tr" ? trUrl : enUrl;
  const resolvedTitle = overrides?.title
    ? seo.meta_title_template.replace("%s", overrides.title)
    : seo.default_title;
  const resolvedDescription = overrides?.description ?? seo.default_description;
  const resolvedOgImage = overrides?.ogImage ?? seo.og_image;
  const resolvedKeywords = overrides?.keywords
    ? Array.from(new Set([...overrides.keywords, ...seo.keywords]))
    : seo.keywords;

  return {
    metadataBase: new URL(base),
    title: overrides?.title
      ? overrides.title
      : {
          default: seo.default_title,
          template: seo.meta_title_template,
        },
    description: resolvedDescription,
    keywords: resolvedKeywords,
    authors: [
      {
        name: siteConfig.kurumsal_kimlik.yurutucu_kurum.ad[locale],
        url: siteConfig.kurumsal_kimlik.yurutucu_kurum.web,
      },
    ],
    alternates: {
      canonical: currentUrl,
      languages: {
        tr: trUrl,
        en: enUrl,
        "tr-TR": trUrl,
        "en-US": enUrl,
        "x-default": trUrl,
      },
    },
    openGraph: {
      type: overrides?.ogType ?? "website",
      locale: locale === "tr" ? "tr_TR" : "en_US",
      alternateLocale: locale === "tr" ? ["en_US"] : ["tr_TR"],
      url: currentUrl,
      siteName: siteConfig.proje.kisa_ad[locale],
      title: resolvedTitle,
      description: resolvedDescription,
      images: [
        {
          url: resolvedOgImage,
          width: 1200,
          height: 630,
          alt: resolvedTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
      images: [resolvedOgImage],
    },
    icons: {
      icon: [
        { url: "/logos/project-emblem.svg", type: "image/svg+xml" },
        { url: "/logos/favicon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: "/logos/favicon-512.png",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function buildJsonLd(locale: Locale) {
  const base = siteConfig.seo.canonical_base;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        url: `${base}/${locale}`,
        name: siteConfig.proje.kisa_ad[locale],
        description: siteConfig.seo[locale].default_description,
        keywords: siteConfig.seo[locale].keywords,
        inLanguage: locale === "tr" ? "tr-TR" : "en-US",
        publisher: { "@id": "https://saglikhakki.net/#organization" },
      },
      {
        "@type": "NGO",
        "@id": "https://saglikhakki.net/#organization",
        name: siteConfig.kurumsal_kimlik.yurutucu_kurum.ad[locale],
        url: "https://saglikhakki.net",
        logo: `${base}/logos/saglik-hakki-dernegi-light.png`,
        knowsAbout:
          locale === "tr"
            ? ["sağlık hakkı", "biyoetik", "tıp tarihi", "aydınlatılmış onam", "hasta hakları"]
            : ["right to health", "bioethics", "history of medicine", "informed consent", "health equity"],
      },
      {
        "@type": "Dataset",
        name:
          locale === "tr"
            ? "Tıbbın Hafızası – Belgeli Tıp Tarihi ve Biyoetik Vaka Arşivi"
            : "Memory of Medicine – Documented Medical History & Bioethics Case Archive",
        description: siteConfig.seo[locale].default_description,
        keywords: siteConfig.seo[locale].keywords,
        url: `${base}/${locale}/atlas`,
        license: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
        inLanguage: ["tr-TR", "en-US"],
        creator: { "@id": "https://saglikhakki.net/#organization" },
      },
    ],
  };
}
