import type { NextConfig } from "next";

// The PDF renderer reads the seasonal cover from disk. CDN files are not
// automatically part of a serverless function's filesystem.
const tripPdfAssets = [
  './lib/trip-pdf/k360-inter.ttf',
  './public/journeys/12-days/son-kul-lake.jpeg',
  './public/winter/expedition/winter-lake-walk.jpg',
];
const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    '/api/travel': tripPdfAssets,
    '/api/email-leads': ['./lib/email-leads/*.pdf'],
    '/api/guide': ['./lib/email-leads/*.pdf'],
    '/api/internal/guide-mail': ['./lib/email-leads/*.pdf'],
    '/api/route-pdf': tripPdfAssets },
  async redirects() {
    return [
      { source: "/:lang(en|ru|it|fr)/plan-my-trip", destination: "/:lang/plan-your-trip", permanent: true },
      { source: "/plan-my-trip", destination: "/en/plan-your-trip", permanent: true },
    ];
  },
  ...(process.env.K360_QA_SINGLE_WORKER === "1"
    ? { experimental: { cpus: 1, workerThreads: true } }
    : {}),
};

export default nextConfig;
