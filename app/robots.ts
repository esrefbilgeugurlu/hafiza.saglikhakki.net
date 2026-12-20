import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/tr/danisma", "/en/danisma"],
      },
    ],
    sitemap: "https://hafiza.saglikhakki.net/sitemap.xml",
    host: "https://hafiza.saglikhakki.net",
  };
}
