# Sources for overnight suggestions

[`towns.json`](../lib/trip-budget/towns.json) is adapted from [GeoNames](https://www.geonames.org/), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The extracts for [Kyrgyzstan](https://download.geonames.org/export/dump/KG.zip) and [Kazakhstan](https://download.geonames.org/export/dump/KZ.zip) were downloaded on 19 December 2026. The [GeoNames readme](https://download.geonames.org/export/dump/readme.txt) describes the fields and license.

We selected 103 populated places in Kyrgyzstan and 18 in southeastern Kazakhstan, including smaller villages along stretches with few towns. We used current populated-place codes (`PPL`, `PPLC`, `PPLA`, `PPLA2`, `PPLA3`, `PPLA4`), checked proximity to the project's driving routes within about 2 km, removed duplicates and edited Russian and English labels for consistency. [Manas](https://cbd.minjust.gov.kg/4-5636/edition/36959/ru) uses its current name.

Each record retains the GeoNames ID as a string, the original WGS84 latitude and longitude in degrees, and the reported population. A population of zero means that no figure was available. Coordinates identify settlements. They do not confirm accommodation, access, parking or a route to the centre of town.

When refreshing the list, check each ID against the relevant country extract, compare both names with current local usage and check the distance to the nearest drivable segment. Exclude dashed approaches from that distance. Keep the GeoNames attribution with redistributed copies.
