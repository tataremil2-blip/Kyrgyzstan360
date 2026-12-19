// Only use the server-side projection from identify(), never a request body.
export function canExplore(account) {
  return !!(process.env.VERCEL_ENV === "production" && process.env.K360_OPEN_PLANNER === "1" &&
    account?.mode === "production" && account.freeAccess === true &&
    typeof account.id === "string" && /^[a-f0-9]{64}$/.test(account.id) &&
    Number.isSafeInteger(account.expires) && account.expires > Date.now());
}
