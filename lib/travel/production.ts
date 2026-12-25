import "server-only";
import {plannerMode} from "./access.mjs";

const origins = new Set(["https://www.kyrgyzstan360.com", "https://kyrgyzstan360.com"]);

/** Never construct a sign-in link using arbitrary Host/Origin values. */
export function trustedOrigin(origin: string) {
  if (plannerMode() === "preview") {
    return [process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL].some(host =>
      !!host && /^[a-z0-9-]+\.vercel\.app$/.test(host) && origin === "https://" + host);
  }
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
  if (plannerMode() !== "production") return "";
  // An invalid explicit setting must not silently delegate to another mailbox.
  return normaliseEmail(process.env.K360_ACCOUNT_OPERATOR_EMAIL?.trim() || process.env.TRIP_REQUEST_OPERATOR_EMAIL);
}

// Never enable production forms with a known Turnstile testing credential.
function productionChallengeKey(value?: string) {
  return !!value && !/\s/.test(value) && !/^[123]x0{5}/i.test(value);
}

export function productionChallengeReady() {
  return productionChallengeKey(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) &&
    productionChallengeKey(process.env.TURNSTILE_SECRET_KEY);
}

// Cloudflare's dummy keys do not perform a real challenge. In this mode
// only nominated testers can receive an email, and it must still be verified.
export function isolatedMapQA() {
  return plannerMode()==="preview" && process.env.VERCEL_GIT_COMMIT_REF==="feature/kyrgyzmap-analytics-19";
}

export function previewChallenge() {
  if (isolatedMapQA()) return true;
  if (plannerMode() !== "preview") return false;
  // The protected map Preview on vercel.app isn't a production widget hostname.
  // Scope the documented Cloudflare test pair to account sign-in on this branch.
  if (["codex/travel-space-preview", "feature/crm-contact-registry"].includes(process.env.VERCEL_GIT_COMMIT_REF ?? "")) return true;
  return /^1x0{20}(AA|BB)$/.test(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "") &&
    /^1x0{31}AA$/.test(process.env.TURNSTILE_SECRET_KEY ?? "");
}

export function previewRecipients() {
  if (isolatedMapQA()) {
    const address=normaliseEmail(process.env.K360_PREVIEW_PREMIUM_EMAIL);
    return address && address===normaliseEmail(process.env.K360_PREVIEW_LOGIN_EMAILS) ? [address] : [];
  }
  return (process.env.K360_PREVIEW_LOGIN_EMAILS || process.env.TRIP_REQUEST_OPERATOR_EMAIL || "")
    .split(",").map(normaliseEmail).filter(Boolean);
}

export function accountStore() {
  return (plannerMode() === "preview" ? process.env.TRAVEL_STORE_ID : process.env.K360_ACCOUNT_STORE_ID)?.trim();
}

export function loginMailKey() {
  return plannerMode() === "preview" ? process.env.TRAVEL_RESEND_KEY : process.env.RESEND_API_KEY;
}

export function accountsEnabled() {
  const mode = plannerMode();
  if (!mode) return false;
  if (isolatedMapQA() && (process.env.K360_PREVIEW_PREMIUM_UNTIL!=="2026-12-25T16:15:00.000Z" ||
      Date.now()>=Date.parse("2026-12-25T16:15:00.000Z") || process.env.K360_CONTACTS_ENABLED==="1")) return false;
  if (mode === "preview" && accountStore() === process.env.K360_ACCOUNT_STORE_ID?.trim()) return false;
  return trustedOrigin(mode === "preview" ? "https://" + process.env.VERCEL_URL : "https://www.kyrgyzstan360.com") &&
    (previewChallenge() ? previewRecipients().length > 0 : productionChallengeReady()) &&
    (process.env.TRIP_REQUEST_RATE_LIMIT_SECRET?.trim().length ?? 0) >= 32 &&
    !!accountStore() && !!loginMailKey()?.trim() &&
    !!process.env.RESEND_FROM_EMAIL?.trim();
}

export function freeAccess() {
  return accountsEnabled();
}
