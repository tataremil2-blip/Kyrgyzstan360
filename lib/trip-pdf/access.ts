// No purchase provider or buyer registry is connected yet. Fail closed until a
// verified, server-side entitlement check is implemented. Never trust a client flag.
export function hasPaidPdfAccess(_headers: Pick<Headers,'get'>): boolean {
  return false;
}
