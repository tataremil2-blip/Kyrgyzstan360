# Commercial tours → KyrgyzCraft
Both applications use the seven programmes in `lib/trip-pdf/tour-routes.json`. The existing KyrgyzCraft verified WGS84 point IDs are reused; missing precise POIs are described in the daily text rather than invented. A saved source patch against map commit 255719be0d645c99386ce14423dfcdf5e346d257 is included. It adds an independent Ready Tours catalog (five winter and two summer trips) with a right-side panel, full/per-day Leaflet route overlays and deep links to commercial tour detail pages. It opens a selected tour from `?lang=ru&tour=<id>` without altering a personal route, preserves repeated visits, uses checked stored road geometry for summer segments and clearly indicative dotted lines elsewhere and passes `tour=<id>` to the existing PDF workflow.

Release after approval only:
1. Apply the included source patch to KyrgyzCraft's current source (verify base or rebase); run `npm test` and check locations/scenes and the browser for each route.
2. Deploy the Kyrgyzstan360 PDF API and tour pages, and verify route download both languages.
3. Publish the KyrgyzCraft update; verify deep links and existing My Trip. Only then enable `NEXT_PUBLIC_COMMERCIAL_MAP_ROUTES=1` in Kyrgyzstan360 for the Open in KyrgyzCraft link. Do not enable the link before the map accepts the tour parameter.
4. Ensure changes to either application's commercial program remain synchronized; do not generate driving geometry for unverified winter sections.

The Vercel preview uses a self-contained geographic route map with the same verified data and PDF output, and does not depend on the public map having been upgraded.

## Shared road geometry (December 15, 2026)
The published KyrgyzCraft snapshot 0b508b47fe8a10f2f12b34fd8e7a80d349f3eb35 is the source of the 32 bidirectional road corridors in lib/trip-pdf/commercial-roads.json. The geometry is reduced to 15 m tolerance for the marketing website and PDF, preserving exact road endpoints and the route corridor; reversing a segment depicts the same corridor, not lane-level navigation. The shared helper tourRoadSegments distinguishes mapped OSRM geometry from pin-to-road gaps; the UI and PDF use it rather than inventing a straight road. Route selection, catalogue locations and PDF delivery are unchanged. The Leaflet map loads near the viewport, with a server-rendered road SVG fallback. Almaty uses Kegen–Karkyra, with the actual crossing confirmed before departure. Data indicates the mapped network, not current winter access, border restrictions or road safety.
