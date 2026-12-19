import "server-only";

const origins = new Set(["https://www.kyrgyzstan360.com", "https://kyrgyzstan360.com"]);

/** Restrict both deployed links and incoming browser origins to the real site. */
export function trustedOrigin(origin: string) {
  if (process.env.VERCEL_ENV !== "production" || !origins.has(origin)) return false;
  try {
    const base = new URL(process.env.APP_BASE_URL ?? "");
    return origins.has(base.origin) && base.pathname === "/" &&
      !base.username && !base.password && !base.search && !base.hash;
  } catch { return false; }
}

export function normaliseEmail(input: unknown) {
  if (typeof input !== "string") return "";
  const email = input.trim().toLowerCase();
  const [local, host, extra] = email.split("@");
  if (!local || !host || extra !== undefined || email.length > 254 || local.length > 64 ||
      !/^[-a-z0-9._%+]+$/.test(local) || local.startsWith(".") || local.endsWith(".") ||
      local.includes("..") || !/\.[a-z]{2,}$/.test(host) ||
      !host.split(".").every(part => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(part))) return "";
  return email;
}

export function operatorEmail() {
  // An invalid explicit setting must not silently delegate to another mailbox.
  return normaliseEmail(process.env.K360_ACCOUNT_OPERATOR_EMAIL?.trim() || process.env.TRIP_REQUEST_OPERATOR_EMAIL);
}

// Never enable sign-in with a known Turnstile testing credential.
function productionChallengeKey(value?: string) {
  return !!value && !/\s/.test(value) && !/^[123]x0{5}/i.test(value);
}

export function accountsEnabled() {
  return trustedOrigin("https://www.kyrgyzstan360.com") &&
    productionChallengeKey(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) &&
    productionChallengeKey(process.env.TURNSTILE_SECRET_KEY) &&
    process.env.K360_OPEN_PLANNER === "1" && (process.env.TRIP_REQUEST_RATE_LIMIT_SECRET?.trim().length ?? 0) >= 32 &&
    !!process.env.K360_ACCOUNT_STORE_ID?.trim() && !!process.env.RESEND_API_KEY?.trim() &&
    !!process.env.RESEND_FROM_EMAIL?.trim();
}

export function freeAccess() {
  return accountsEnabled();
}
