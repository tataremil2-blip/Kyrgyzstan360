# KyrgyzMap Premium review · issue 5

The homepage, tour links and planner use /en/map and /ru/map. The GitHub app renders GuestMap or LocalWorkspace. The separate Sites project kyrgyzcraft-journey (source ca47511) still serves the manual request page at https://map.kyrgyzstan360.com/premium. This branch leaves it unchanged. The annual $14.99 CTA on /{lang}/kyrgyzmap links there. Guide 2027 checkout is a separate KGS 1,300 product. No automatic billing or new email flow.

## Two levels of map access

The map is either Guest or Premium. A verified account with a current calendar-month trial, a previous free year, an authorised Preview grant or a paid year gets the same Premium features. This includes offline downloads, KML/GPX, favourite sync, route sharing, the calculator and trip PDFs. The separate guidebook is excluded from the trial.

`identify()` projects the latest valid end as `premiumUntil` (zero after all grants expire). This field measures access, not payment. Overlaps do not stack. The original `mapAccessUntil` remains unchanged for trial reminders and repeat sign-ins. The session can expire earlier and will then require sign-in again.

## Annual billing dependency

The current app stores email sessions and free calendar-month or grandfathered annual grants in private Vercel Blob. Neither source contains an authoritative paid map issuer. The new code reads a proposed private record under the existing account prefix, map-premium/{uid}.json. It requires owner matching the authenticated uid, product kyrgyzmap-annual, status paid, start in Unix milliseconds and until equal to the UTC anniversary calculated by grantEnd. There is no client writer. Missing, mismatched, revoked and expired grants fail closed. Production activation requires review and integration of the actual paid issuer. No grants are provisioned by this branch.

The travel identity is independent of Supabase. Existing Supabase RLS stays unchanged. The API uses the same private store and environment isolation as map sessions. It derives the favorites path map-stars/{uid}.json from the verified account, validates catalog IDs, merges explicit set/remove operations with ETag retries, and never accepts an arbitrary storage key. Only favorite IDs sync. Saved routes and estimates remain browser-local. No migration is required.

| State | Existing map | Premium API |
| --- | --- | --- |
| Guest or logged out | Guest | 401 |
| Signed in, expired, no grant | Guest | 403 |
| Current trial or old free year | Premium | 200 for valid requests |
| Paid annual, valid session | Premium | 200 for valid requests |
| Expired or revoked paid year with remaining trial | Premium until original trial end | 200 for valid requests |
| Verified tester during authorised Preview window | Premium | 200 for valid requests |
| Stale owner after account switch | Current account | 403 |

On the integrated `codex/travel-space-preview` branch only, a verified preview recipient matching the single server-only `K360_PREVIEW_PREMIUM_EMAIL` gets test access until `K360_PREVIEW_PREMIUM_UNTIL` (UTC in ISO format with milliseconds). Both settings are scoped to that Vercel Preview branch. Sign-in is still required. This does not issue a receipt, extend a trial or grant administrative rights. Remove the settings and redeploy to disable it early. Downloaded data still follows the offline expiry below.

## Sharing a trip

On the public site the Share button encodes the itinerary in /{lang}/r?p=<compact plan>x. The last letter prevents messengers from treating a final dash or underscore as punctuation. The page validates the code before presenting the invitation directly, without a redirect. The URL contains all route data needed to restore the existing snapshot, with no shortener or database record. It may appear in hosting logs. Keep these pages out of analytics, caches and search results. The legacy /{lang}/shared-trip#plan= and #stops= links still open. Guests see totals and the driving line across all stops, with no markers. The server joins measured road tracks, omits off-road approaches, and excludes place records and overnight assignments. The line can still reveal approximate locations. Missing legs remain disconnected. No new directions are requested. Legacy fragments use POST /api/shared-overview for the same read-only view. These links are self-contained, not confidential. Anyone with the link has the encoded snapshot. Do not include personal details in it. Guests can use the regular email sign-in to open the full map. For an explicit invitation, the login request includes its validated fragment. The server packs the snapshot into a compact r1 payload when possible, then compresses and encrypts it with a server-only key bound to that sign-in ticket. Only the email fragment carries the sealed copy. No trip data is written to the ticket or account. Confirming the single-use link within 15 minutes returns the snapshot to the browser that opened the email, even on another device. The local flow remains a fallback for older messages and is the only way to resume private drafts. The active map resolves compact place references against its catalogue and validates each published programme against the exact sequence, including return visits. Older #stops links and previously issued login emails still work.

On protected vercel.app deployments, copy and messenger actions use the compatible www.kyrgyzstan360.com shared-trip URL. This avoids sending guests to Vercel sign-in. A separate preview action opens the short test address for approved testers only. When testing, check the public destination without a Vercel cookie.

The link can be forwarded. Its references are for compactness, not encryption. It conveys no access rights. It excludes the account, personal title, dates, party size, prices and saved-trip keys. The recipient can save a local copy, edit stops and request a fresh estimate or PDF. The sender cannot revoke a link by deleting a local trip. A changed programme or removed pin can invalidate an old snapshot.

For acceptance, start with an existing draft in a second browser. Test a shared loop, a guide, a commercial tour with programme-only pins and a manually adjusted overnight. Request sign-in from the guest screen and open the email in a clean profile with no storage from the first browser. Confirm once and verify that the shared map opens automatically. Also check a signed-in profile, a damaged invite, an expired ticket and normal sign-in without a trip. Save and edit the copy. Reopen the original draft and verify all original stops and the revision. Decline conversion of a tour to check that no programme-only pins disappear without confirmation.

## Data and limits

- The static service worker caches only the offline reader, JS, Leaflet assets and icons. It falls back only on failed map navigations. Account HTML, APIs and payment responses are excluded. The snapshot uses IndexedDB and expires when the session or Premium access ends, whichever comes first. Offline revocation is checked on reconnect. Local bytes and exported XML can be copied. Device time and storage are user-controlled. Sign out before sharing a browser.
- Natural Earth 1:10m [public-domain data](https://www.naturalearthdata.com/about/terms-of-use/) from naturalearth.s3.amazonaws.com, layers ne_10m_admin_0_countries, ne_10m_lakes, ne_10m_roads, ne_10m_rivers_lake_centerlines and ne_10m_populated_places. The overview uses the Kyrgyzstan polygon and features clipped to a 0.08° buffer, simplified at 0.002° and rounded to 0.0001°. The 57,646-byte GeoJSON has 111 features. No public raster tile prefetch. This is an overview, unsuitable for street navigation.
- Existing saved road geometries include [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. No external routing call during packaging. The app skips absent roads. No new offline routing. Download again after route edits. The API measures the localized JSON with current routes and rejects packages above 4.2 MB. Browser storage may be evicted, especially on iOS. The reader excludes photography, private supplier directories and the separate paid PDF.
- The package includes 110 place cards, summaries, local facts and coordinates. Commercial tour-only waypoints are available in their exact GPX itinerary. The stand-alone exported files stay with the traveler. Google My Maps requires a desktop import and an online phone view.

## Acceptance checklist

1. Run npm ci, npx next typegen, npm run typecheck, npm test, npm run lint and npm run build. Synthetic tests in tests/premium-api.test.mjs and tests/travel-production.test.mjs use mocked storage and mail.
2. From each localized homepage follow the map link. Verify guest pins, locked cards, tour stops, budget and PDF restrictions. Check the Premium section and existing request destination without submitting it.
3. On an isolated Preview with approved test identities, exercise the matrix above. Verify wrong owner, invalid stops, repeated stops, account switch and logout. No real customer data, payments or production store.
4. Open the map menu and choose the KyrgyzMap installation button (offline map and export when installed). On iOS use Share → Add to Home Screen. Relaunch standalone and confirm the signed-in account before downloading. Repeat on Android Chrome and desktop. Inspect the package size, cancel, retry, update and delete. Try low storage and an expired grant.
5. In airplane mode cold-launch the saved map, select a trip, inspect a known road gap and change favorites. Reconnect and check a second session. Sign out, reopen offline and verify the package is unavailable. Check the browser's existing route library after signing back in.
6. Import KML in My Maps on a test account. Compare all 110 records and card links. Check GPX 1.1 waypoints, repeated visits, tour day order and unmapped gaps in an independent GPX reader. Recheck both languages and the unchanged PDF and calculator before release.
