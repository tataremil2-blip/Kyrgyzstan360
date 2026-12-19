# Trip budget administration in Preview

Use `/admin/trip-rates?lang=ru` or `/admin/trip-rates?lang=en` on the same Preview branch as the map. The editor uses the existing CRM shell. The disabled CRM dashboard, Supabase password login, legacy APIs and Server Actions remain disabled.

## Access

1. Verify the operator's account. Use either the existing profile UUID or the verified email profile selector `uid:<digest>`. The digest is the lowercase SHA-256 hex of `k360-preview:` followed by the trimmed, lowercase email, exactly as in `lib/travel/cloud.ts`. The latter option avoids reading a private profile. Never store a raw email, sign-in link, session token or payment reference in the role setting.
2. Set the server-only `K360_TRIP_ADMIN_ID` to one selector in the intended Preview branch and rebuild that Preview. Keep the private travel store and email login configured. Never set the variable for Production or include it in a public bundle. Remove it and replace the Preview to revoke the role. Retire earlier deployments that retained the previous setting.
3. Sign in through the site's normal email link on the same Preview host. Open Manage trip rates in My account or visit the direct URL. The account link, editor and write API check the same server-side identity. The editor requires a current cloud session. Guidebook owners, local demo identities and test buyers get no automatic access. Only the account UUID is recorded with rate changes.

## Storage

With the existing private Vercel store, the server keeps one rate card (including service IDs and location IDs) under `trip-rates/<branch digest>.json`. The key is derived from `VERCEL_BRANCH_URL`. The store is private and uses conditional writes. A new branch starts from the server defaults. Local tests without keys can read defaults but cannot change deployed prices. An unavailable configured store returns an error instead of replacing prices with defaults.

For a relational database, provision a **separate Preview-only** Supabase project and apply `supabase/migrations/20261219000200_trip_budget_rates.sql` there after approval. Set both `K360_TRIP_DB_URL` and `K360_TRIP_DB_SECRET` for this Preview branch only. The latter must be the dedicated server credential. No browser role has table access. The private travel store remains responsible for login. The rate editor never falls back to the site's ordinary Supabase credentials. Enabling the database selects it exclusively and does not copy existing Blob records. When switching, transfer the branch record including its version under an authorized maintenance procedure or enter the rates afresh before sharing estimates.

## Saving and verification

The first save creates a branch record. The version changes on each successful save. SQL updates compare the stored version and private Blob writes additionally use ETags. A stale tab receives HTTP 409 and should reload before saving. Invalid inputs receive 400, oversized requests 413, an unsupported content type 415, and unavailable storage 503. The page is hidden from unauthorized readers (404). Direct writes by a different user or a different origin are denied (403) and disabled routes return 404.

Values are in USD except the exchange rate in KGS/USD and mileage in KGS/km. Reserve, profit target and fees are private planning figures in USD and do not alter the quote. Guide costs enter the guided total only. The permit is a single service shared across all assigned zones. Altyn Arashan transport prices retain their transport and overnight rules. Custom activities and admission tickets require both translated labels, a unit price and at least one location. Assign several locations to one service to avoid duplicate charges.

Run `node --test tests/trip-budget-rates.test.cjs` from the project root for the offline checks. They use synthetic identities and mocked persistence. They do not configure Vercel, execute SQL, send mail or contact an external service.
