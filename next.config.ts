import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/services/:path*",
        destination: "/product/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
