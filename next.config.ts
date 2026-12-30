import type { NextConfig } from "next";

const HTML_CACHE =
  "public, max-age=60, s-maxage=3600, stale-while-revalidate=86400";
const IMMUTABLE_CACHE = "public, max-age=31536000, immutable";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  async rewrites() {
    if (process.env.NODE_ENV !== "production") return [];
    return {
      beforeFiles: [
        {
          source: "/",
          destination: "/home.html",
          missing: [{ type: "header", key: "x-static-home-generator" }],
        },
      ],
    };
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [{ key: "Cache-Control", value: IMMUTABLE_CACHE }],
      },
      {
        source: "/:all*(svg|png|jpg|jpeg|webp|avif|ico|woff2)",
        headers: [{ key: "Cache-Control", value: IMMUTABLE_CACHE }],
      },
      ...[
        "/",
        "/services",
        "/services/:slug",
        "/projects",
        "/projects/:slug",
        "/contact",
      ].map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: HTML_CACHE }],
      })),
    ];
  },
};

export default nextConfig;
