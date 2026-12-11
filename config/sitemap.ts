// Next.js App Router dynamic bilingual sitemap (config/sitemap.ts)
import type { MetadataRoute } from "next";
import { getVakalar } from "@/lib/archive-data";

const BASE = "https://hafiza.saglikhakki.net";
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
  const lastModified = new Date();
  const staticEntries = ROUTES.flatMap((route) => [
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
  ]);

  const caseIds = getVakalar("tr").map((v) => v.id);
  const caseEntries = caseIds.flatMap((id) => [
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
  ]);

  return [...staticEntries, ...caseEntries];
}
