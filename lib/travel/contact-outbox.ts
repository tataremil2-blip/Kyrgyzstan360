import "server-only";
import {after} from "next/server";
import {contactsEnabled, recordContact, type ContactEvent} from "../contacts/registry";
import {paidMapEnd, pendingContactIds, readPendingContact, removePendingContact, storePendingContact} from "./cloud";

// Resolve paid status from the same trusted grant as the map, never from a
// client flag or a preview override. Preserve a real trial if no paid year
// covers this user. A storage outage must retry, not downgrade membership.
async function withEntitlement(event: ContactEvent): Promise<ContactEvent> {
  if (event.kind !== "signup_verified" && event.kind !== "login") return event;
  if (!event.user_id || !event.premium_until) throw Error("Missing verified grant");
  const trial = Date.parse(event.premium_until);
  const paid = await paidMapEnd(event.user_id);
  const now = Date.now();
  const end = paid > now ? paid : Math.max(trial, paid);
  return {
    ...event,
    has_paid_map: paid > 0,
    premium_status: end <= now ? "expired" : paid > now ? "active" : "trial",
    premium_until: new Date(end).toISOString(),
  };
}

async function stage(event: ContactEvent) {
  try { return await storePendingContact(event); }
  catch {
    // Still attempt a direct write if the private store alone is unavailable.
    console.warn("Contact queue unavailable");
    return null;
  }
}

async function deliver(event: ContactEvent, id: string | null) {
  try {
    const result = await recordContact(await withEntitlement(event));
    // On a database timeout or a failed acknowledgement, the worker replays
    // this same event_key. Ingestion is idempotent, even on concurrent runs.
    if (id) await removePendingContact(id).catch(() => console.warn("Contact acknowledgement pending"));
    return result;
  } catch {
    console.warn(id ? "Contact delivery pending" : "Contact storage and delivery unavailable");
    return null;
  }
}

// Use for explicit leads when the caller needs a 'created' result.
export async function queueContact(event: ContactEvent) {
  if (!contactsEnabled()) return null;
  return deliver(event, await stage(event));
}

// Keep login independent of CRM latency. Commit the encrypted job before
// completing the request, then try delivery outside the response path.
export async function deferContact(event: ContactEvent) {
  if (!contactsEnabled()) return;
  const id = await stage(event);
  try { after(async () => { await deliver(event, id); }); }
  catch {
    if (id) console.warn("Contact queued for scheduled retry");
    else await deliver(event, null);
  }
}

export async function drainContactOutbox() {
  let delivered = 0, failed = 0;
  if (!contactsEnabled()) return {delivered, failed};
  const deadline = Date.now() + 45_000;
  try {
    for await (const id of pendingContactIds()) {
      if (Date.now() >= deadline || delivered + failed >= 250) break;
      try {
        const event = await readPendingContact(id);
        if (!event) continue; // Already acknowledged by another delivery.
        if (await deliver(event, id)) delivered++;
        else failed++;
      } catch { failed++; }
    }
  } catch { failed++; }
  return {delivered, failed};
}
