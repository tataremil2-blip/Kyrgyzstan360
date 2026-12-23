// For local component tests and screenshots only. No subscriber data.
const examples = [
  ["Marco Rossi", "it", "kyrgyzmap", "trial", "unknown"],
  ["Pierre Dubois", "fr", "premium", "active", "opt_in"],
  ["Thomas Reed", "en", "mini_guide", "none", "unknown"],
  ["Алексей Иванов", "ru", "travel_request", "none", "pending"],
  ["Giulia Costa", "it", "guide_order", "expired", "unsubscribed"],
  ["Lou Martin", "fr", "newsletter", "none", "opt_in"],
];
const seed = "2026-12-23T03:30:00Z";
export const fixture = {
  owner: true, total: examples.length,
  locales: ["en","fr","it","ru"],
  sources: examples.map(row => row[2]),
  counts: { today: 2, yesterday: 2, week: 5, month: 6, period: 6, confirmed: 2, mini_guide: 1,
    travel_request: 1, premium_active: 1, premium_trial: 1, premium_expired: 1,
    guide_paid: 1, marketing_opt_in: 2, tests: 0 },
  rows: examples.map(([name, locale, source, premium, marketing], i) => {
    const created = new Date(Date.parse(seed) - [0, 1, 23, 25, 74, 190][i]*3600000).toISOString();
    return {
      contact_id: "00000000-0000-4000-8000-00000000000" + i,
      email: "demo+" + locale + i + "@example.invalid", name, country: null, locale,
      user_id: i < 2 ? "sample-" + i : null, created_at: created, last_seen: created,
      last_event_at: created, verified_at: i === 2 || i === 3 ? null : created, registration_source: i < 2 ? "kyrgyzmap" : null,
      first_source: source, last_source: source, sources: [source],
      first_attribution: { page: "/" + locale + "/map" }, last_attribution: {},
      premium_status: premium, premium_until: premium === "none" ? null : premium === "expired" ? created : "2027-01-23T03:30:00Z",
      marketing_status: marketing, consent_at: marketing === "unknown" ? null : created,
      consent_source: marketing === "unknown" ? null : "newsletter", consent_version: marketing === "unknown" ? null : "travel-news-v1",
      guide_status: "unknown", guide_consent_at: null, guide_consent_version: null, is_test: false, suspect: false,
      registered_at: i < 2 ? created : null, suppressed: marketing === "unsubscribed",
      unsubscribed_at: marketing === "unsubscribed" ? created : null,
    };
  }),
};
