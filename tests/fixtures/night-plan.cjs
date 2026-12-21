const naryn = require("../../lib/trip-budget/towns.json").find(town => town.id === "1527592");

// The synthetic road crosses only Naryn in this fixture. At 200 km the
// selected pin is a town, at 400 km a monument, and at 600 km there is no pin.
const ids = ["bishkek", "kochkor", "burana", "osh"];
const points = [-3, -2, -1, 4.5].map(offset => [naryn.lng + offset, naryn.lat]);
const legs = [200_000, 200_000, 1_100_000].map((meters, i) => ({
  from: ids[i], to: ids[i + 1], meters, road: points.slice(i, i + 2), gaps: [],
}));

function loadNightPlan(compile) {
  const json = value => ({__esModule: true, default: value});
  return compile("trip-budget/night-plan")({
    "../travel/place-categories.mjs": require("../../lib/travel/place-categories.mjs"),
    "../travel/place-details.json": json(require("../../lib/travel/place-details.json")),
    "../travel/self-drive-loop.json": json(require("../../lib/travel/self-drive-loop.json")),
    "./schedule": compile("trip-budget/schedule")(),
    "./towns.json": json([naryn]),
  });
}

module.exports = {loadNightPlan, ids, legs, naryn};
