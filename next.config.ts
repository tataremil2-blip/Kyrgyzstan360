import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    '/api/travel': ['./lib/trip-pdf/k360-inter.ttf'],
    '/api/email-leads': ['./lib/email-leads/*.pdf'],
    '/api/guide': ['./lib/email-leads/*.pdf'],
    '/api/internal/guide-mail': ['./lib/email-leads/*.pdf'],
    '/api/route-pdf': ['./lib/trip-pdf/k360-inter.ttf'] },
  async redirects() {
    return [
      { source: "/:lang(en|ru)/plan-my-trip", destination: "/:lang/plan-your-trip", permanent: true },
      { source: "/plan-my-trip", destination: "/en/plan-your-trip", permanent: true },
    ];
  },
  ...(process.env.K360_QA_SINGLE_WORKER === "1"
    ? { experimental: { cpus: 1, workerThreads: true } }
    : {}),
};

export default nextConfig;
