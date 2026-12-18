import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/tr",
        permanent: true,
      },
      {
        source: "/:locale(tr|en)/atlas/henrietta-lacks-ve-porto-riko-hapi",
        destination: "/:locale/atlas/henrietta-lacks-hela-1951",
        permanent: true,
      },
      {
        source: "/:locale(tr|en)/atlas/turkiye-maden-asbest-ve-cevre-sagligi-1986",
        destination: "/:locale/atlas/asbest-mezotelyoma-ve-dilovasi-1978",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
