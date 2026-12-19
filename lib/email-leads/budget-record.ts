import type { Lead } from "./validation";
import type { budgetReview } from "./budget-review";

export type TripSummary = Extract<Awaited<ReturnType<typeof budgetReview>>, { state: "ready" }>;

// Keep the field mapping independent of credentials, storage and notifications.
// Assumes the optional fields in migration 20261123000500_conversion_first_plan_my_trip.sql.
export function draftBudgetRecord(lead: Lead, trip: TripSummary) {
  const telegram = /^[a-z@]/i.test(lead.phone);
  return {
    customer_name: lead.name, customer_email: lead.email, locale: lead.locale, adults: lead.adults,
    budget: null, // The old column is USD per person. This is a group estimate.
    details: {
      accountId: trip.owner, estimateId: trip.ref.id, intent: trip.ref.intent,
      phone: telegram ? "" : lead.phone, telegram: telegram ? lead.phone : "",
      preferences: lead.preferences, travelDates: trip.dates || lead.travelDates, durationDays: trip.days,
      itinerary: trip.itinerary, estimate: trip.total, currency: trip.currency, rateVersion: trip.version,
      ...trip.tripDetails,
      // Ordered pairs retain repeated activities and the traveller's original review language.
      breakdown: trip.rows, depositNote: trip.depositNote,
    },
  };
}
