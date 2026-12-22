import type { database } from "./database";

const maxAttempts = 5;

// Match the two-minute leases used by claim_trip_notifications, which may be
// running concurrently for a single request just after the form was submitted.
export async function claimOperatorMail(db: ReturnType<typeof database>) {
  const now = new Date().toISOString();
  const expired = await db.from("notification_jobs")
    .update({ state: "failed", error_code: "retry_limit" })
    .eq("kind", "operator_email").eq("auto_retry", true).is("provider_id", null)
    .eq("state", "sending").lte("available_at", now).gte("attempts", maxAttempts);
  if (expired.error) throw new Error("Could not expire operator mail jobs");

  const due = await db.from("notification_jobs")
    .select("id,state,attempts,available_at")
    .eq("kind", "operator_email").eq("auto_retry", true).is("provider_id", null)
    .in("state", ["pending", "sending"]).lte("available_at", now).lt("attempts", maxAttempts)
    .order("available_at").order("id").limit(12);
  if (due.error || !due.data) throw new Error("Could not read operator mail jobs");

  const until = new Date(Date.now() + 120_000).toISOString();
  const claims = await Promise.all(due.data.map(async (job) => {
    // A competing worker may have claimed, completed or rescheduled this job.
    // Only the worker receiving the updated row is allowed to send it.
    const claim = await db.from("notification_jobs")
      .update({ state: "sending", attempts: job.attempts + 1, available_at: until })
      .eq("id", job.id).eq("kind", "operator_email").eq("auto_retry", true).is("provider_id", null)
      .eq("state", job.state).eq("attempts", job.attempts).eq("available_at", job.available_at)
      .select("id,request_id,kind,attempts,payload").maybeSingle();
    if (claim.error) throw new Error("Could not claim operator mail job");
    return claim.data;
  }));
  return claims.filter((job) => job !== null);
}
