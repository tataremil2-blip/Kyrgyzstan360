import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    '/api/guide/request': ['./lib/email-leads/Kyrgyzstan360-Mini-Guide-*.pdf'],
    '/*': ['./.travel-preview.key'],
    '/api/travel-preview': ['./lib/trip-pdf/k360-inter.ttf', './.travel-preview.key','./public/journeys/12-days/son-kul-lake.jpeg','./public/winter/expedition/winter-lake-walk.jpg'],
    '/api/route-pdf': ['./lib/trip-pdf/k360-inter.ttf','./public/journeys/12-days/son-kul-lake.jpeg','./public/winter/expedition/winter-lake-walk.jpg']
  },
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
