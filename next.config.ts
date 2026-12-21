import type { NextConfig } from "next";

const DEFAULT_API_ORIGIN = "https://web-production-80f2e45c.up.railway.app";

const apiOrigin = (process.env.API_ORIGIN ?? DEFAULT_API_ORIGIN).replace(
  /\/+$/,
  "",
);

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/sanctum/csrf-cookie",
        destination: `${apiOrigin}/sanctum/csrf-cookie`,
      },
      {
        source: "/api/v1/:path*",
        destination: `${apiOrigin}/api/v1/:path*`,
      },
    ];
  },
};

export default nextConfig;
