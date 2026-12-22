import "server-only";
import { randomUUID } from "node:crypto";
import { change, identify, isAccountOperator, read, Reject } from "@/lib/travel/cloud";
import catalog from "@/lib/trip-pdf/catalog.json";
import { defaultRates } from "./default-rates";
import type { Activity, Rates } from "./types";

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const builtin = new Map(defaultRates.activities.map(service => [service.id, service]));
type RateRecord = { rates: Rates; actor: string; updated_at: string };

function valid(condition: unknown): asserts condition {
  if (!condition) throw new Reject(400);
}

function fields(value: unknown, expected: string[]): asserts value is Record<string, unknown> {
  valid(value && typeof value === "object" && !Array.isArray(value) &&
    Object.keys(value).length === expected.length && expected.every(k => Object.hasOwn(value, k)));
}

function amount(value: unknown, min = 0) {
  valid(typeof value === "number" && Number.isFinite(value) && value >= min && value <= 1_000_000 &&
    Math.round(value * 100) / 100 === value);
  return value;
}

function label(value: unknown) {
  valid(typeof value === "string" && value.trim() && value.length <= 90 &&
    !Array.from(value).some(c => c.charCodeAt(0) < 32 || c.charCodeAt(0) === 127));
  return value.trim();
}

function parseService(input: unknown, ids: Set<string>): Activity {
  fields(input, ["id", "label", "unit", "price", "places", "selected", "kind"]);
  const { id, unit, places, selected, kind } = input;
  valid(typeof id === "string" && !ids.has(id));
  const base = builtin.get(id);
  valid(base || (id.startsWith("extra-") && uuid.test(id.slice(6))));
  ids.add(id);
  // Legacy rate sheets only stored English and Russian labels.
  const hasItalian = !!input.label && Object.hasOwn(input.label, "it");
  const hasFrench = !!input.label && Object.hasOwn(input.label, "fr");
  fields(input.label, ["en", "ru", ...(hasItalian ? ["it"] : []), ...(hasFrench ? ["fr"] : [])]);
  valid(typeof selected === "boolean" && (unit === "person" || unit === "group") &&
    (kind === "activity" || kind === "ticket") && (!base || base.kind === kind));
  valid(Array.isArray(places) && new Set(places).size === places.length &&
    places.every(key => typeof key === "string" && Object.hasOwn(catalog.points, key)));
  valid(places.length || base);
  // These services have a fixed unit and shared selector in the estimator.
  if (id === "permit") valid(unit === "person");
  if (base && ["arashan-horse", "uaz-day", "uaz-night"].includes(id)) {
    valid(unit === base.unit && selected === base.selected &&
      places.length === 1 && places[0] === "altyn-arashan");
  }
  return { id, unit, selected, kind, price: amount(input.price), places: [...places],
    label: { ru: label(input.label.ru), en: label(input.label.en), it: label(hasItalian ? input.label.it : base?.label.it ?? input.label.en),
      fr: label(hasFrench ? input.label.fr : base?.label.fr ?? input.label.en) } };
}

export function parseRates(input: unknown): Rates {
  fields(input, Object.keys(defaultRates));
  const { version, cars, activities } = input;
  valid(typeof version === "string" && (version === defaultRates.version || uuid.test(version)));
  fields(cars, ["sedan", "crossover", "suv"]);
  valid(Array.isArray(activities) && activities.length <= 64);
  const ids = new Set<string>();
  const services = activities.map(item => parseService(item, ids));
  valid(defaultRates.activities.every(item => ids.has(item.id)));
  return {
    version, fx: amount(input.fx, 0.01), perKm: amount(input.perKm), deposit: amount(input.deposit),
    cars: { sedan: amount(cars.sedan), crossover: amount(cars.crossover), suv: amount(cars.suv) },
    guide: amount(input.guide), secondDriver: amount(input.secondDriver), guideStay: amount(input.guideStay),
    lodging: amount(input.lodging), meal: amount(input.meal), reserve: amount(input.reserve),
    profit: amount(input.profit), commission: amount(input.commission), activities: services,
  };
}


const activeRates = "trip-rates/active.json";

export async function rateAdministrator(session?: string) {
  const user = session && await identify(session);
  if (!user || user.account.operator !== true || !isAccountOperator(user.uid)) return null;
  return user;
}

export async function loadRates(): Promise<Rates> {
  const record = await read<RateRecord>(activeRates);
  if (!record) return defaultRates;
  try { return parseRates(record.value.rates); }
  catch { throw new Reject(503); }
}

export async function saveRates(session: string | undefined, draft: unknown): Promise<Rates> {
  const actor = await rateAdministrator(session);
  if (!actor) throw new Reject(403);
  const parsed = parseRates(draft);
  const rates = { ...parsed, version: randomUUID() };
  await change<RateRecord>(activeRates, existing => {
    const version = existing ? parseRates(existing.rates).version : defaultRates.version;
    if (parsed.version !== version) throw new Reject(409);
    return { rates, actor: actor.account.id, updated_at: new Date().toISOString() };
  });
  return rates;
}
