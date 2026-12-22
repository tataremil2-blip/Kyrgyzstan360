import type { Lead } from "./validation";

type Message = Pick<Lead, "name" | "email" | "phone" | "preferences" | "page" | "trip" | "campaign" | "durationDays" | "adults" | "budget"> & {
  source: string; locale: string;
};

// Plain text only. Traveller input never defines the recipient or the subject.
export function operatorMessage(data: Message, reference: string, origin: string, dates: string, card?: string) {
  const legacyBudget = data.budget === null ? [] : ["Legacy budget per person (USD): " + data.budget];
  const fromMap = data.campaign.includes("utm_source=kyrgyzcraft") &&
    data.campaign.includes("utm_campaign=ready_tours") && data.campaign.includes("utm_medium=referral");
  return [
    "Kyrgyzstan360 — new travel enquiry", "Reference: " + reference,
    "Name: " + data.name, "Email: " + (data.email || "Not specified"), "WhatsApp / Telegram: " + (data.phone || "Not specified"),
    "When they would like to travel: " + dates, "Trip duration (days): " + (data.durationDays ?? "Not specified"), "Travelers: " + (data.adults ?? "Not specified"),
    ...(data.source ? ["Trip ID: " + data.source] : []),
    ...(data.trip ? ["Selected trip: " + data.trip] : []),
    ...(fromMap ? ["Referral: KyrgyzMap / Ready tours"] : []),
    ...(data.page ? [(fromMap ? "Related page: " : "Source page: ") + origin + data.page] : []),
    ...data.campaign,
    ...legacyBudget, "Language: " + data.locale,
    "", "Travel wishes:", data.preferences || "Not specified",
    "", card ? "CRM: " + card : "CRM: https://www.kyrgyzstan360.com/admin · Match by the WEB reference in the request details.",
  ].join("\n");
}
