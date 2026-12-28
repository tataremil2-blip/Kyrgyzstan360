import type { Lead } from "./validation";

type Message = Pick<Lead, "name" | "email" | "phone" | "preferences" | "page" | "trip" | "campaign" | "durationDays" | "adults" | "budget"> & {
  source: string; locale: string; attribution?: unknown;
};

// The same operator-facing labels appear in the CRM and the notification.
// Keep historical missing or partial data distinct from a known campaign.
export function requestAttributionFields(utm: unknown, attribution: unknown): [string, string][] {
  const tags = (utm && typeof utm === "object" ? utm : {}) as Record<string, unknown>;
  const context = (attribution && typeof attribution === "object" ? attribution : {}) as Record<string, unknown>;
  const safe = (key: string) => {
    const value = tags[key];
    return typeof value === "string" && /^[a-zA-Z0-9_-]{1,64}$/.test(value) ? value : "";
  };
  const touch = (prefix: "first_" | "utm_") => {
    const source = safe(prefix + "source");
    return [!source || source === "unattributed" ? "Unknown" : source,
      safe(prefix + "medium"), safe(prefix + "campaign")].filter(Boolean).join(" / ");
  };
  const last = touch("utm_");
  const first = Object.keys(tags).some(key => key.startsWith("first_")) ? touch("first_") : last;
  const result: [string, string][] = first === "Unknown" && last === "Unknown"
    ? [["Traffic source", "Unknown"]] : [["First source", first], ["Last source", last]];
  if (typeof context.landingPath === "string" && /^\/(en|ru|it|fr)(?:\/[a-z0-9-]+){0,2}$/.test(context.landingPath))
    result.push(["Landing page", context.landingPath]);
  if (typeof context.referrer === "string" && /^[a-z0-9.-]{1,128}$/.test(context.referrer))
    result.push(["Referring site", context.referrer]);
  return result;
}

// Plain text only. Traveller input never defines the recipient or the subject.
export function operatorMessage(data: Message, reference: string, origin: string, dates: string, card?: string) {
  const legacyBudget = data.budget === null ? [] : ["Legacy budget per person (USD): " + data.budget];
  const fromMap = (data.campaign.includes("utm_source=kyrgyzcraft") || data.campaign.includes("utm_source=kyrgyzmap")) &&
    data.campaign.includes("utm_campaign=ready_tours") && data.campaign.includes("utm_medium=referral");
  return [
    "Kyrgyzstan360 — new travel enquiry", "Reference: " + reference,
    "Name: " + data.name, "Email: " + (data.email || "Not specified"), "WhatsApp / Telegram: " + (data.phone || "Not specified"),
    "When they would like to travel: " + dates, "Trip duration (days): " + (data.durationDays ?? "Not specified"), "Travelers: " + (data.adults ?? "Not specified"),
    ...(data.source ? ["Trip ID: " + data.source] : []),
    ...(data.trip ? ["Selected trip: " + data.trip] : []),
    ...(fromMap ? ["Referral: KyrgyzMap / Ready tours"] : []),
    ...(data.page ? [(fromMap ? "Related page: " : "Source page: ") + origin + data.page] : []),
    ...(card ? requestAttributionFields(Object.fromEntries(data.campaign.map(pair => pair.split("="))), data.attribution)
      .map(([label, value]) => label + " — " + value) : []),
    ...data.campaign,
    ...legacyBudget, "Language: " + data.locale,
    "", "Travel wishes:", data.preferences || "Not specified",
    "", card ? "CRM: " + card : "CRM: https://www.kyrgyzstan360.com/admin · Match by the WEB reference in the request details.",
  ].join("\n");
}
