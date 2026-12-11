// Next.js App Router dynamic bilingual sitemap (app/sitemap.ts)
import type { MetadataRoute } from "next";

const BASE = "https://hafiza.saglikhakki.net";
const ROUTES = ["", "/nesneler", "/golge-arsiv", "/atlas", "/direnis", "/gelecek", "/metodoloji", "/sunum", "/gizlilik"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.flatMap((route) => [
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
}
