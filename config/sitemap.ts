// Next.js App Router dynamic bilingual sitemap (config/sitemap.ts)
import type { MetadataRoute } from "next";
import { getVakalar } from "@/lib/archive-data";
import sitemapLastmod from "@/data/sitemap-lastmod.json";

const BASE = "https://hafiza.saglikhakki.net";
const FALLBACK_LASTMOD = sitemapLastmod.fallback || "2026-12-12T18:17:00.000Z";
const ROUTES = [
  "",
  "/nesneler",
  "/golge-arsiv",
  "/atlas",
  "/direnis",
  "/gelecek",
  "/metodoloji",
  "/sunum",
  "/gizlilik",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const routeDates = sitemapLastmod.routes as Record<string, string>;
  const caseDates = sitemapLastmod.cases as Record<string, string>;
  const caseDefault = sitemapLastmod.caseDefault || FALLBACK_LASTMOD;

  const staticEntries = ROUTES.flatMap((route) => {
    const lastModified = new Date(routeDates[route] ?? FALLBACK_LASTMOD);
    return [
      {
        url: `${BASE}/tr${route}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: route === "" ? 1.0 : 0.8,
        alternates: {
          languages: {
            tr: `${BASE}/tr${route}`,
            en: `${BASE}/en${route}`,
          },
        },
      },
      {
        url: `${BASE}/en${route}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: route === "" ? 0.9 : 0.75,
        alternates: {
          languages: {
            tr: `${BASE}/tr${route}`,
            en: `${BASE}/en${route}`,
          },
        },
      },
    ];
  });

  const caseIds = getVakalar("tr").map((v) => v.id);
  const caseEntries = caseIds.flatMap((id) => {
    const lastModified = new Date(caseDates[id] ?? caseDefault);
    return [
      {
        url: `${BASE}/tr/atlas/${id}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.7,
        alternates: {
          languages: {
            tr: `${BASE}/tr/atlas/${id}`,
            en: `${BASE}/en/atlas/${id}`,
          },
        },
      },
      {
        url: `${BASE}/en/atlas/${id}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.65,
        alternates: {
          languages: {
            tr: `${BASE}/tr/atlas/${id}`,
            en: `${BASE}/en/atlas/${id}`,
          },
        },
      },
    ];
  });

  return [...staticEntries, ...caseEntries];
}
