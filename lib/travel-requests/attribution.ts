import { captureAttribution, parseUtmAllowlist, publicAnalyticsPath } from "../../app/[lang]/analytics-attribution";

export type RequestMeasurement = {
  utm: Record<string, string>;
  attribution?: { landingPath?: string; referrer?: string };
};

function fields(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
}

// Only accept the same public routes, domains and campaign labels as the site.
// Never persist raw URLs, query strings or advertising click IDs in the request.
export function requestMeasurement(input: Record<string, unknown>, origin: string): RequestMeasurement {
  if (input.analytics !== true) return { utm: {} };
  const allowed = parseUtmAllowlist(process.env.NEXT_PUBLIC_GA_UTM_ALLOWLIST);
  const tags = fields(input.utm);
  const latest = new URL("/en", origin);
  const first = new URL("/en", origin);
  for (const key of ["source", "medium", "campaign", "content", "term"]) {
    const value = tags["utm_" + key];
    if (typeof value === "string" && value.length <= 64) latest.searchParams.set("utm_" + key, value);
    const original = tags["first_" + key];
    if (typeof original === "string" && original.length <= 64) first.searchParams.set("utm_" + key, original);
  }
  const visit = captureAttribution(latest, typeof input.referrer === "string" ? input.referrer : "", allowed);
  const initial = captureAttribution(first, "", allowed)?.campaign;
  const utm: Record<string, string> = { ...visit?.campaign };
  for (const key of ["utm_source", "utm_medium", "utm_campaign"] as const) {
    const value = initial?.[key];
    if (value) utm[key.replace("utm_", "first_")] = value;
  }
  // A known change from an unknown source must not give credit to the latest one twice.
  if (tags.first_source === "unattributed") utm.first_source = "unattributed";
  if (tags.utm_source === "unattributed") utm.utm_source = "unattributed";
  const landingPath = typeof input.landingPath === "string" ? publicAnalyticsPath(input.landingPath) : undefined;
  const referrer = visit?.referrer ? new URL(visit.referrer).hostname : undefined;
  return { utm, attribution: { ...(landingPath && { landingPath }), ...(referrer && { referrer }) } };
}
