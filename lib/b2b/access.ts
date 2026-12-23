import "server-only";
import { authClient } from "@/lib/admin/auth";

import { partnersPreview } from "./preview";
export { partnersPreview };

export async function partnerOwner() {
  if (!partnersPreview()) return null;
  const client = await authClient();
  const auth = await client.auth.getUser();
  if (auth.error || !auth.data.user) return null;
  const { data, error } = await client.rpc("k360_b2b_owner", {op:"access"});
  return !error && data === true ? client : null;
}
