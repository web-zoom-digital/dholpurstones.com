import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const imageCacheHeaders = [
  { key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=604800" },
];

const nextConfig: NextConfig = {
  /* Serve pre-optimized static assets directly from CDN (avoids Vercel /_next/image quota 402s) */
  images: {
    unoptimized: true,
  },

  /* Security & Static Image Caching Headers */
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      { source: "/assets/:path*", headers: imageCacheHeaders },
      { source: "/sandstone/:path*", headers: imageCacheHeaders },
      { source: "/semi-precious/:path*", headers: imageCacheHeaders },
      { source: "/semi-precious-gallery/:path*", headers: imageCacheHeaders },
      { source: "/garden-stonework/:path*", headers: imageCacheHeaders },
      { source: "/wall-cladding/:path*", headers: imageCacheHeaders },
      { source: "/stone-articles/:path*", headers: imageCacheHeaders },
      { source: "/stone-article-manmade/:path*", headers: imageCacheHeaders },
      { source: "/white-series-dolphur-color/:path*", headers: imageCacheHeaders },
      { source: "/grey-marble/:path*", headers: imageCacheHeaders },
      { source: "/ultra-luxury/:path*", headers: imageCacheHeaders },
    ];
  },

  /* Permanent 301 redirects to eliminate cannibalization */
  async redirects() {
    return [
      // Canonical host: apex domain -> www
      {
        source: "/:path*",
        has: [{ type: "host", value: "dholpurstones.com" }],
        destination: "https://www.dholpurstones.com/:path*",
        permanent: true,
      },
      {
        source: "/landscaping",
        destination: "/farmhouse-gardens",
        permanent: true,
      },
      {
        source: "/white-series-dolphur-color",
        destination: "/exclusive-imported/white-marble",
        permanent: true,
      },
      {
        source: "/products/white-series-dolphur-color",
        destination: "/exclusive-imported/white-marble",
        permanent: true,
      },
      {
        source: "/precious-gem-surface",
        destination: "/semi-precious",
        permanent: true,
      },
      {
        source: "/marble",
        destination: "/exclusive-imported",
        permanent: true,
      },
      {
        source: "/llms.md",
        destination: "/llms.txt",
        permanent: true,
      },
    ];
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
