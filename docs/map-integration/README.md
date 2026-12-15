# Commercial tours → KyrgyzCraft
Both applications use the seven programmes in `lib/trip-pdf/tour-routes.json`. The existing KyrgyzCraft verified WGS84 point IDs are reused; missing precise POIs are described in the daily text rather than invented. A saved source patch against map commit 255719be0d645c99386ce14423dfcdf5e346d257 is included. It adds seven tours to the existing route selector, opens a selected tour from `?lang=ru&tour=<id>` without replacing a personal route unless confirmed, preserves repeated visits, uses the existing road renderer and passes `tour=<id>` to the existing PDF workflow.

Release after approval only:
1. Apply the included source patch to KyrgyzCraft's current source (verify base or rebase); run `npm test` and check locations/scenes and the browser for each route.
2. Deploy the Kyrgyzstan360 PDF API and tour pages, and verify route download both languages.
3. Publish the KyrgyzCraft update; verify deep links and existing My Trip. Only then enable `NEXT_PUBLIC_COMMERCIAL_MAP_ROUTES=1` in Kyrgyzstan360 for the Open in KyrgyzCraft link. Do not enable the link before the map accepts the tour parameter.
4. Ensure changes to either application's commercial program remain synchronized; do not generate driving geometry for unverified winter sections.

The Vercel preview uses a self-contained geographic route map with the same verified data and PDF output, and does not depend on the public map having been upgraded.
