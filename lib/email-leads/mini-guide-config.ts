export const guideOrigin = "https://www.kyrgyzstan360.com";
export const guideSender = "Kyrgyzstan360 <travel@kyrgyzstan360.com>";

// Unsubscribe remains available if new guide requests are paused.
export function offerStorageEnabled() {
  return process.env.VERCEL === "1" && process.env.VERCEL_ENV === "production" &&
    process.env.NODE_ENV === "production" && !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SECRET_KEY;
}

export function miniGuideMode() {
  const env = process.env;
  if (env.VERCEL_ENV === "preview" || (!env.VERCEL && !env.VERCEL_ENV)) return "preview";
  if (env.K360_MINI_GUIDE_ENABLED === "1" && env.APP_BASE_URL?.replace(/\/$/, "") === guideOrigin &&
      /^re_[A-Za-z0-9_-]+$/.test(env.RESEND_API_KEY ?? "") && env.RESEND_FROM_EMAIL === guideSender &&
      (env.TRIP_REQUEST_RATE_LIMIT_SECRET?.length ?? 0) >= 32 && env.TURNSTILE_SECRET_KEY &&
      process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && offerStorageEnabled()) return "live";
  return "download";
}

export type MiniGuideMode = ReturnType<typeof miniGuideMode>;
