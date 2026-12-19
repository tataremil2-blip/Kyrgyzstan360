import "server-only";
import type { identify } from "@/lib/travel/cloud";

type Identity = NonNullable<Awaited<ReturnType<typeof identify>>>;
const accountId = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

// The server resolves both identifiers from the authenticated private session.
// Configure one principal. A uid: selector identifies the verified email profile
// without requiring an operator to open a traveller's private account file.
export function isRateAdministrator(user: Identity | null): user is Identity {
  const target = process.env.K360_TRIP_ADMIN_ID;
  if (process.env.VERCEL_ENV !== "preview" || !target || !user ||
      !accountId.test(user.account.id) || !(user.account.expires > Date.now())) return false;
  return target === user.account.id ||
    (/^uid:[a-f0-9]{64}$/.test(target) && target === "uid:" + user.uid);
}
