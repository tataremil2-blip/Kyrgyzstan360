import type { Activity, ActivityChoice, BudgetInput, BudgetItem, Estimate, PublicRates, Rates } from "./types";

type Check = (value: unknown) => boolean;
const record = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value) &&
  (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null);
const flag: Check = value => typeof value === "boolean";
const integer = (min: number, max: number): Check => value =>
  typeof value === "number" && Number.isInteger(value) && value >= min && value <= max;
const decimal = (scale: number): Check => value =>
  typeof value === "number" && value >= 0 && value <= 1_000_000 && Math.round(value * scale) / scale === value;
const option = (...options: string[]): Check => value => typeof value === "string" && options.includes(value);
const identifier: Check = value => typeof value === "string" &&
  /^[a-z0-9][a-z0-9_-]{0,63}$/.test(value) && !Object.hasOwn(Object.prototype, value);
const people = integer(1, 100), nights = integer(0, 364);
// Snapshots created before the party selector priced per-person items for four.
export const partySize = (input: BudgetInput) => input.travelers ?? 4;
const price = decimal(100), km = decimal(1000);

// Date-only strings represent calendar days, regardless of server time zone or DST.
// Round-tripping catches dates that Date.parse would roll into the following month.
const date: Check = value => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith("0000")) return false;
  const time = Date.parse(value);
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value;
};

function fields<T>(value: unknown, schema: Record<keyof T, Check>): value is T {
  return record(value) && Object.entries(value).every(([key, item]) =>
    Object.hasOwn(schema, key) && schema[key as keyof T](item));
}

const activityChoices: Check = value => record(value) && Object.keys(value).length <= 256 &&
  Object.entries(value).every(([id, choice]) => identifier(id) && fields<ActivityChoice>(choice, {
    enabled: flag, count: people, place: identifier,
  }));

export const assigned = (input: BudgetInput) => (input.stopNights?.reduce((sum, count) => sum + count, 0) ?? 0) +
  (input.viaNights?.reduce((sum, [, , count]) => sum + count, 0) ?? 0);

// Custom stop-based plans count the last selected overnight as a travel day.
// Existing estimates, fixed dates and published programmes keep their return day.
export function schedule(input: BudgetInput) {
  const count = assigned(input);
  const dated = !!(input.start && input.end);
  const days = dated ? (Date.parse(input.end!) - Date.parse(input.start!)) / 86_400_000 + 1
    : input.days ?? (input.daysByNights ? Math.max(1, count) : count + 1);
  const nights = input.daysByNights ? count : days - 1;
  const valid = Number.isInteger(days) && days >= 1 && days <= 365 &&
    (input.daysByNights ? !input.days && !input.end && count <= 364 : days > count);
  return { days, nights, assigned: count, dated, valid };
}

function validVia(value: unknown, stops: number) {
  if (!Array.isArray(value) || value.length > 364) return false;
  const seen = new Set<string>();
  for (const row of value) {
    if (!Array.isArray(row) || row.length !== 3 || !integer(0, stops - 2)(row[0]) ||
        !identifier(row[1]) || !nights(row[2])) return false;
    const key = row[0] + ":" + row[1];
    if (seen.has(key)) return false;
    seen.add(key);
  }
  return true;
}

export function validBudget(input: unknown, ids: string[]): input is BudgetInput {
  if (!fields<BudgetInput>(input, {
    mode: option("self", "guided"), currency: option("USD", "KGS"), travelers: people,
    start: date, end: date, days: integer(1, 365),
    daysByNights: flag, autoNights: flag, viaNights: value => validVia(value, ids.length),
    stopNights: value => Array.isArray(value) && value.length === ids.length && Array.from(value).every(nights),
    car: option("sedan", "crossover", "suv", "custom"), daily: price,
    insurance: price, delivery: price, limit: km, excess: price,
    pickupKm: km, returnKm: km, detourKm: km,
    lodging: flag, stayCount: people, room: price, food: flag, foodCount: people, meal: price,
    ticket: price, entry: price, arashan: option("walk", "horse", "uaz"), activities: activityChoices,
  })) return false;
  if ((input.end && !input.start) || (input.car === "custom" && !input.daily)) return false;
  if (input.autoNights && (input.stopNights || input.viaNights)) return false;
  const travelers = partySize(input);
  if ((input.stayCount ?? 0) > travelers || (input.foodCount ?? 0) > travelers ||
      Object.values(input.activities ?? {}).some(choice => (choice.count ?? 0) > travelers)) return false;
  return schedule(input).valid;
}

// Only return catalogue fields that may be displayed to a traveller on this route.
function forRoute(ids: string[], rates: Rates): PublicRates {
  const stops = [...new Set(ids)];
  const offers = new Map<string, Activity>();
  for (const {id, label, unit, price, selected, kind, places} of rates.activities) {
    const available = stops.filter(stop => places.includes(stop));
    if (!available.length) continue;
    const previous = offers.get(id);
    if (previous) previous.places = [...new Set([...previous.places, ...available])];
    else offers.set(id, {id, label: {ru: label.ru, en: label.en, it: label.it, fr: label.fr}, unit, price, selected, kind, places: available});
  }
  const {version, fx, perKm, deposit, lodging, meal, cars: {sedan, crossover, suv}} = rates;
  return {version, fx, perKm, deposit, lodging, meal, cars: {sedan, crossover, suv}, activities: [...offers.values()]};
}

const usd = (amount: number) => Math.round((amount + Number.EPSILON * amount) * 100) / 100;

function lineItem(activity: Activity, input: BudgetInput, uazDays: number): BudgetItem {
  const choice = input.activities?.[activity.id];
  const count = activity.unit === "group" ? 1 : choice?.count ?? partySize(input);
  const place = choice?.place && activity.places.includes(choice.place) ? choice.place : activity.places[0];
  let enabled = choice?.enabled ?? activity.selected;
  // The three transport options share one control, even if stale choices were saved.
  const ride = input.arashan ?? "uaz";
  if (activity.id === "arashan-horse") enabled = ride === "horse";
  if (activity.id === "uaz-day") enabled = ride === "uaz" && uazDays === 1;
  if (activity.id === "uaz-night") enabled = ride === "uaz" && uazDays === 2;
  return {...activity, enabled, count, place, amount: enabled ? usd(activity.price * count) : 0};
}

// Server-only calculation. The caller supplies measured vehicle legs, excluding
// walking, horse and shuttle approaches. USD is the comparison currency in both modes.
export function calculateBudget(ids: string[], meters: number | null, input: BudgetInput, rates: Rates): Estimate {
  if (!validBudget(input, ids)) throw new RangeError("Invalid trip budget");
  if (!Number.isFinite(rates.fx) || rates.fx <= 0) throw new RangeError("Invalid exchange rate");
  const { days, nights } = schedule(input);
  const travelers = partySize(input);
  const guidedCars: Estimate["guidedCars"] = travelers <= 5 ? 1 : travelers <= 10 ? 2 : null;
  const available = forRoute(ids, rates);
  const uazDays = ids.some((id, i) => id === "altyn-arashan" && input.stopNights?.[i]) ? 2 : 1;
  const items = available.activities.map(activity => lineItem(activity, input, uazDays));
  const sum = (kind: Activity["kind"]) => items.reduce((total, item) =>
    item.kind === kind ? total + item.amount : total, 0);
  const activities = usd(sum("activity"));
  const tickets = usd(sum("ticket") + (input.ticket ?? 0) * travelers + (input.entry ?? 0));
  const lodging = input.lodging === false ? 0 : usd(nights * (input.stayCount ?? travelers) * (input.room ?? rates.lodging));
  const meals = input.food === false ? 0 : usd(days * (input.foodCount ?? travelers) * (input.meal ?? rates.meal));
  const common = usd(lodging + meals + activities + tickets);

  const daily = input.car === "custom" ? input.daily! : rates.cars[input.car ?? "suv"];
  const rent = usd(days * daily);
  const insurance = usd(days * (input.insurance ?? 0));
  const delivery = input.delivery ?? 0;
  const deposit = rates.deposit;

  // No total is reliable when even one driving leg is missing. A confirmed
  // shared parking area, on the other hand, can have a known length of zero.
  const fixed = {rates: available, days, nights, travelers, guidedCars, items, uazDays, lodging, meals, activities, tickets,
    rent, insurance, delivery, deposit};
  if (meters === null || !Number.isFinite(meters) || meters < 0) {
    return {...fixed, roadKm: null, driveKm: null, guidedKm: null, excessKm: null, excess: null, fuel: null,
      self: null, budget: null, guided: null, guidedTransport: null, delta: null, netDelta: null};
  }
  const roadKm = meters / 1000;
  const driveKm = roadKm + (input.detourKm ?? 0);
  const guidedKm = driveKm + (input.pickupKm ?? 0) + (input.returnKm ?? 0);
  const excessKm = input.limit ? Math.max(0, driveKm - input.limit * days) : 0;
  const excess = usd(excessKm * (input.excess ?? 0));
  const fuel = usd(driveKm * rates.perKm / rates.fx);
  const self = usd(rent + insurance + delivery + excess + fuel + common);
  const budget = usd(self + deposit);
  // Mileage is per vehicle. Driver board is a separate daily cost, independent
  // of the travellers' lodging and meal switches. Only the tour adds a jeep.
  const guidedTransport = guidedCars === null ? null : usd(
    (rates.guide + (guidedCars === 2 ? rates.secondDriver : 0) + guidedCars * rates.guideStay) * days +
    guidedCars * guidedKm * rates.perKm / rates.fx);
  const guided = guidedTransport === null ? null : usd(common + guidedTransport);
  return {...fixed, roadKm, driveKm, guidedKm, excessKm, excess, fuel, self, budget, guided, guidedTransport,
    delta: guided === null ? null : usd(guided - budget), netDelta: guided === null ? null : usd(guided - self)};
}
