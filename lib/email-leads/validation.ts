export type Lead = {
  kind: "trip" | "waitlist" | "mini-guide";
  page: string;
  campaign: string[];
  trip: string;
  name: string; email: string; phone: string; travelDates: string; dateMode: "" | "exact" | "approximate" | "flexible";
  startDate: string; endDate: string; preferredPeriod: string; durationDays: number | null; adults: number | null;
  budget: number | null; preferences: string; locale: "en" | "ru";
  source: "" | "group" | "individual" | "highland-loop" | "osh-to-bishkek" | "journey-12-days-kyrgyzstan" | "journey-25-days-central-asia" | "journey-colors-and-traditions" | "winter-freeride-8-days" | "ski-weekend-bishkek" | "ski-weekend-almaty" | "kel-suu-winter-expedition" | "enilchek-winter-expedition";
};
const controls = /[\u0000-\u001f\u007f]/;
export function validEmail(value: string) {
  return value.length <= 254 && /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/.test(value);
}
export function validMessenger(value: string) {
  return /^@[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(value) ||
    (/^\+?[\d ().-]{7,40}$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, "")));
}
export function validateLead(input: Record<string, unknown>) {
  const errors = new Set<string>();
  const read = (key: string, max: number, error = key, multiline = false) => {
    const raw = input[key];
    if (raw === null || raw === undefined) return "";
    if (typeof raw !== "string") { errors.add(error); return ""; }
    const value = raw.trim();
    if (value.length > max || controls.test(multiline ? value.replace(/[\r\n\t]/g, "") : value)) errors.add(error);
    return value;
  };
  const name = read("name", 120);
  const email = read("email", 254);
  const kind = input.kind === "waitlist" || input.kind === "mini-guide" ? input.kind : "trip";
  const phone = read("phone", 40, "contact");
  if (kind === "trip" && !name) errors.add("name");
  if ((email || kind !== "trip" || !phone) && !validEmail(email)) errors.add("email");
  if (phone && !validMessenger(phone) && !(email && /^[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(phone))) errors.add("contact");
  const trip = read("trip", 1500, "preferences", true);
  const page = typeof input.page === "string" && /^\/(en|ru)(?:\/[a-z0-9-]+){0,3}$/.test(input.page) && input.page.length <= 180 ? input.page : "";
  const campaign: string[] = [];
  if (input.utm && typeof input.utm === "object") {
    for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "first_source", "first_medium", "first_campaign"]) {
      const value = (input.utm as Record<string, unknown>)[key];
      if (typeof value === "string" && /^[a-zA-Z0-9_-]{1,64}$/.test(value)) campaign.push(key + "=" + value);
    }
  }
  const mode = input.dateMode ?? "";
  if (!["", "exact", "approximate", "flexible"].includes(String(mode))) errors.add("dates");
  const startDate = read("startDate", 10, "dates");
  const endDate = read("endDate", 10, "dates");
  const preferredPeriod = read("preferredPeriod", 80, "dates");
  // New public forms retain their human-friendly travel-date wording verbatim.
  // Legacy structured date fields remain supported for previously rendered clients.
  const travelDatesRaw = input.travelDates;
  const travelDates = typeof travelDatesRaw === "string" ? travelDatesRaw : "";
  if (typeof travelDatesRaw !== "undefined" && (typeof travelDatesRaw !== "string" || travelDates.length > 180 || controls.test(travelDates.replace(/[\r\n\t]/g, "")))) errors.add("dates");
  const validDate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s;
  if (mode === "exact") {
    if (!validDate(startDate) || !validDate(endDate) || startDate > endDate || startDate < new Date().toISOString().slice(0, 10)) errors.add("dates");
  } else if (startDate || endDate) errors.add("dates");
  if (mode === "approximate" ? !/^\d{4}-(0[1-9]|1[0-2])$/.test(preferredPeriod) : Boolean(preferredPeriod)) errors.add("dates");
  const optionalNumber = (key: string, error: string, max: number, integer = false) => {
    const value = input[key];
    if (value === null || value === undefined || value === "") return null;
    if (typeof value !== "number" || !Number.isFinite(value) || value <= 0 || value > max ||
        (integer ? !Number.isInteger(value) : Math.abs(value * 100 - Math.round(value * 100)) > 0.000001)) {
      errors.add(error); return null;
    }
    return value;
  };
  const durationDays = optionalNumber("durationDays", "duration", 365, true);
  const adults = optionalNumber("adults", "travelers", 100, true);
  const budget = optionalNumber("budget", "budget", 99999999.99);
  const preferences = read("preferences", 3000, "preferences", true);
  const source = input.source === "group" || input.source === "individual" || input.source === "highland-loop" || input.source === "osh-to-bishkek" || input.source === "journey-12-days-kyrgyzstan" || input.source === "journey-25-days-central-asia" || input.source === "journey-colors-and-traditions" || input.source === "winter-freeride-8-days" || input.source === "ski-weekend-bishkek" || input.source === "ski-weekend-almaty" || input.source === "kel-suu-winter-expedition" || input.source === "enilchek-winter-expedition" ? input.source : "";
  const data: Lead = { kind, page, campaign, trip, name, email, phone, travelDates, dateMode: mode as Lead["dateMode"], startDate, endDate, preferredPeriod, durationDays,
    adults, budget, preferences, locale: input.locale === "ru" ? "ru" : "en", source };
  return { data, errors: [...errors] };
}
