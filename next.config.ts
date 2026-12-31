import type { NextConfig } from "next";

const HTML_CACHE =
  "public, max-age=60, s-maxage=3600, stale-while-revalidate=86400";
const IMMUTABLE_CACHE = "public, max-age=31536000, immutable";
// Start the LCP poster and font as soon as response headers arrive (saves a round
// trip on high-latency networks before the HTML head is parsed).
const CRITICAL_PRELOADS =
  "</hero-poster.webp>; rel=preload; as=image; fetchpriority=high, " +
  "</fonts/inter-latin.woff2>; rel=preload; as=font; type=font/woff2; crossorigin";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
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
        headers: [
          { key: "Cache-Control", value: HTML_CACHE },
          { key: "Link", value: CRITICAL_PRELOADS },
        ],
      })),
    ];
  },
  async rewrites() {
    if (process.env.NODE_ENV !== "production") return [];
    const bypass = { type: "header" as const, key: "x-static-home-generator" };
    const serviceSlugs = [
      "web-development",
      "mobile-app-development",
      "ui-ux-design",
      "seo",
      "social-media",
      "meta-google-ads",
      "voice-agents",
      "ai-automation",
    ];
    const projectSlugs = [
      "ai-automation",
      "chin-food",
      "edumarket",
      "fitness-center",
      "fluffy-couch-club",
      "luxury-limo",
      "mindora-fitness",
      "modern-e-commerce",
      "nayapay-clone",
      "new-era-technology",
      "organic-store",
      "pink-palette",
      "pizza-hub",
      "saas-website",
      "scents-n-stories",
      "smart-home-service",
    ];
    return {
      beforeFiles: [
        { source: "/", destination: "/home.html", missing: [bypass] },
        ...serviceSlugs.map((slug) => ({
          source: `/services/${slug}`,
          destination: `/services/${slug}.html`,
          missing: [bypass],
        })),
        ...projectSlugs.map((slug) => ({
          source: `/projects/${slug}`,
          destination: `/projects/${slug}.html`,
          missing: [bypass],
        })),
      ],
    };
  },
};

export default nextConfig;
