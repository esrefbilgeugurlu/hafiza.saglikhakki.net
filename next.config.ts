import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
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
    ];
  },
};

export default nextConfig;
