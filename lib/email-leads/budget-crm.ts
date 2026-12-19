import "server-only";
import { draftBudgetRecord, type TripSummary } from "./budget-record";
import type { Lead } from "./validation";

// A branch-scoped test project must be explicitly configured, independently of
// the application's ordinary Supabase, rate editor and email settings.
export function previewCrmProject() {
  const env = process.env;
  const project = env.K360_PREVIEW_CRM_PROJECT;
  const key = env.K360_PREVIEW_CRM_SECRET;
  if (env.VERCEL_ENV !== "preview" || env.VERCEL_GIT_COMMIT_REF !== "codex/travel-space-preview" ||
      env.K360_PREVIEW_LIVE_FORM !== "1" ||
      !project || !/^[a-z0-9]{20}$/.test(project) || !key || !/^sb_secret_[a-zA-Z0-9_-]+$/.test(key)) return null;
  if (["epyifhlwdhzlpfpnavkg", "hrbibxosracivpvgzkyo"].includes(project) ||
      [env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_URL].some(url => url?.toLowerCase().includes(project)) ||
      key === env.SUPABASE_SECRET_KEY || key === env.SUPABASE_SERVICE_ROLE_KEY) return null;
  return project;
}

export async function recordBudgetLead(
  lead: Lead, trip: TripSummary, receiptId: string, fingerprint: string, reference: string,
) {
  const project = previewCrmProject();
  if (!project || trip.crmProject !== project) return;
  // Insert directly into the CRM inbox. The legacy intake RPC would send a second set of emails.
  const row = draftBudgetRecord(lead, trip);
  const response = await fetch("https://" + project + ".supabase.co/rest/v1/travel_requests?on_conflict=request_key", {
    method: "POST", redirect: "error", cache: "no-store", signal: AbortSignal.timeout(3000),
    headers: {
      apikey: process.env.K360_PREVIEW_CRM_SECRET!, "Content-Type": "application/json",
      Prefer: "resolution=ignore-duplicates,return=minimal",
    },
    body: JSON.stringify({
      ...row, request_key: receiptId, fingerprint, source: "kyrgyzmap-preview",
      flexible_dates: !trip.start || !trip.end,
      start_date: trip.start && trip.end ? trip.start : null, end_date: trip.start && trip.end ? trip.end : null,
      consent_version: "kyrgyzmap-preview-v1", details: { ...row.details, reference },
    }),
  });
  if (!response.ok) throw new Error("Preview CRM insert failed");
}
