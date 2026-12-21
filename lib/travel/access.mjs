export function plannerMode() {
  const env = process.env;
  if (env.VERCEL_ENV === "production" && env.K360_OPEN_PLANNER === "1") return "production";
  if (env.VERCEL_ENV === "preview" && env.VERCEL === "1" &&
      ["feature/kyrgyzmap-premium-offline", "codex/kyrgyzmap-year", "codex/travel-space-preview"].includes(env.VERCEL_GIT_COMMIT_REF ?? "")) return "preview";
  return null;
}

// Only use the server-side projection from identify(), never a request body.
export function canExplore(account) {
  const mode = plannerMode();
  const now = Date.now();
  return !!(mode && account?.mode === mode &&
    typeof account.id === "string" && /^[a-f0-9]{64}$/.test(account.id) &&
    Number.isSafeInteger(account.expires) && account.expires > now &&
    ((account.freeAccess === true && Number.isSafeInteger(account.mapAccessUntil) && account.mapAccessUntil > now) ||
      (Number.isSafeInteger(account.premiumUntil) && account.premiumUntil > now)));
}
