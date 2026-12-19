import "server-only";
import { randomUUID } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { change, digest, identify, read, Reject } from "@/lib/travel/cloud";
import { databaseFetch } from "@/lib/travel-requests/database";
import catalog from "@/lib/trip-pdf/catalog.json";
import { defaultRates } from "./default-rates";
import { isRateAdministrator } from "./admin";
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
  fields(input.label, ["en", "ru"]);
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
    label: { ru: label(input.label.ru), en: label(input.label.en) } };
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

// A paid map or a signed local demo does not imply permission to manage rates.
export async function rateAdministrator(session?: string) {
  if (process.env.VERCEL_ENV !== "preview" || !process.env.K360_TRIP_ADMIN_ID || !session) return null;
  const user = await identify(session);
  return isRateAdministrator(user) ? user : null;
}

function storage() {
  if (process.env.VERCEL_ENV !== "preview") throw new Reject(404);
  const branch = process.env.VERCEL_BRANCH_URL;
  if (!branch) throw new Reject(503);
  const scope = digest("preview:trip-rates:" + branch);
  const url = process.env.K360_TRIP_DB_URL;
  const key = process.env.K360_TRIP_DB_SECRET;
  if (!url && !key) return { scope, db: null };
  // Never reuse the email-first site's database credentials or fall back to
  // two different price lists when the selected database is unavailable.
  if (!url || !key || new URL(url).protocol !== "https:") throw new Reject(503);
  const db = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: databaseFetch },
  });
  return { scope, db };
}

function stored(record: { rates: unknown } | null) {
  if (!record) return defaultRates;
  try {
    const { rates } = record;
    // Upgrade older cards in memory only. New submissions must include every rate.
    if (rates && typeof rates === "object" && !Object.hasOwn(rates, "secondDriver")) {
      return parseRates({ ...rates, secondDriver: defaultRates.secondDriver });
    }
    return parseRates(rates);
  } catch { throw new Reject(503); }
}

export async function loadRates(): Promise<Rates> {
  if (process.env.VERCEL_ENV !== "preview" || (!process.env.TRAVEL_STORE_ID &&
      !process.env.K360_TRIP_DB_URL && !process.env.K360_TRIP_DB_SECRET)) return defaultRates;
  const { scope, db } = storage();
  if (!db) {
    const entry = await read<RateRecord>("trip-rates/" + scope + ".json");
    if (entry && !entry.value) throw new Reject(503);
    return stored(entry?.value ?? null);
  }
  const result = await db.from("trip_budget_rates").select("rates").eq("scope", scope).maybeSingle();
  if (result.error) throw new Reject(503);
  return stored(result.data);
}

export async function saveRates(user: Awaited<ReturnType<typeof identify>>, input: unknown): Promise<Rates> {
  if (process.env.VERCEL_ENV !== "preview") throw new Reject(404);
  if (!isRateAdministrator(user)) throw new Reject(403);
  const actor = user.account.id;
  const draft = parseRates(input);
  const { scope, db } = storage();
  const rates = { ...draft, version: randomUUID() };
  const record: RateRecord = { rates, actor, updated_at: new Date().toISOString() };
  if (db) {
    const table = db.from("trip_budget_rates");
    const query = draft.version === defaultRates.version
      ? table.insert({ scope, ...record })
      : table.update(record).eq("scope", scope).eq("rates->>version", draft.version);
    const { data, error } = await query.select("scope").maybeSingle();
    if (error) throw new Reject(error.code === "23505" ? 409 : 503);
    if (!data) throw new Reject(409);
  } else {
    await change<RateRecord>("trip-rates/" + scope + ".json", previous => {
      if (stored(previous ?? null).version !== draft.version) throw new Reject(409);
      return record;
    });
  }
  return rates;
}
