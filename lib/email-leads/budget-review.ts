import "server-only";
import { createHash } from "node:crypto";
import { travelSession } from "@/lib/travel/session";
import { reviewBudget } from "@/lib/trip-budget/service";
import { stayLabels } from "@/lib/trip-budget/stay-labels";
import catalog from "@/lib/trip-pdf/catalog.json";
import type { Lead } from "./validation";
import { previewCrmProject } from "./budget-crm";

const actions = {
  rent: { en: "Rent a car", ru: "Аренда автомобиля" },
  assist: { en: "Help with my trip", ru: "Помощь в организации поездки" },
  private: { en: "Request a private tour", ru: "Заявка на индивидуальный тур" },
  book: { en: "Request a booking", ru: "Заявка на бронирование тура" },
};
type Intent = keyof typeof actions;
export type BudgetReference = { id: string; intent: Intent; fingerprint: string };
type Lang = Lead["locale"];
type Row = [string, string];

function isIntent(value: unknown): value is Intent {
  return typeof value === "string" && Object.hasOwn(actions, value);
}

// The page and the operator email are built from the same owner-checked, repriced data.
// Never treat a URL, the displayed price or a browser-provided account ID as proof of access.
export async function budgetReview(id: unknown, intent: unknown, lang: Lang) {
  const map = "/" + lang + "/map";
  if (typeof id !== "string" || !/^[a-f0-9]{32}$/.test(id) || !isIntent(intent)) {
    return {state: "invalid", href: map} as const;
  }
  const href = map + "?estimate=" + id;
  const {account, active, enabled} = await travelSession();
  if (!enabled || !account) return {state: "signin", href: "/" + lang + "/my-travel?next=estimate%3D" + id} as const;
  const saved = await reviewBudget(account.id, id, active);
  if (!saved || (saved.input.mode === "guided") !== (intent === "private" || intent === "book")) {
    return {state: "refresh", href} as const;
  }

  const {route, input, estimate: q} = saved;
  const guided = input.mode === "guided";
  const vehicles = guided ? q.guidedCars : 1;
  const onRequest = vehicles === null;
  const currency = input.currency ?? "USD";
  const t = (en: string, ru: string) => lang === "ru" ? ru : en;
  const number = new Intl.NumberFormat(lang, {maximumFractionDigits: 2});
  const unknown = t("To be confirmed", "Требует уточнения");
  const money = (usd: number | null) => usd === null ? unknown :
    number.format(currency === "KGS" ? usd * q.rates.fx : usd) + " " + currency;
  const km = (distance: number | null) => distance === null ? unknown : number.format(distance) + t(" km", " км");
  const name = (point: string) => (point==="issyk-kul-hot-springs"?t("Ak-Suu area · ","Район Ак-Суу · "):"") +
    catalog.points[point as keyof typeof catalog.points][lang];
  const planned = q.stays && stayLabels(route.ids, q.stays, lang, name);
  const visits = planned?.visits ?? route.ids.map((id, i) => ({ label: name(id), nights: input.stopNights?.[i] ?? 0 }));
  const unassignedNights = q.nights - visits.reduce((sum, visit) => sum + visit.nights, 0);
  const itinerary = visits.map(({ label, nights }) =>
    label + (nights ? " (" + nights + t(nights === 1 ? " night" : " nights", " ноч.") + ")" : "")
  ).join(" → ");
  const dates = [input.start, input.end].filter(Boolean).join(" – ");
  const total = onRequest ? t("Price on request", "Стоимость по запросу") : money(guided ? q.guided : q.budget);
  const depositNote = guided ? "" : t(
    `Includes a refundable deposit of ${money(q.deposit)}. After the refund · ${money(q.self)}.`,
    `Включён возвратный депозит ${money(q.deposit)}. После возврата депозита · ${money(q.self)}.`,
  );
  const car = {
    sedan: t("Sedan", "Легковой автомобиль"), crossover: t("Crossover", "Кроссовер"),
    suv: t("4×4", "Внедорожник"), custom: t("Custom rate", "Свой тариф"),
  }[input.car ?? "suv"];
  const excluded = t("Excluded", "Не включено");
  const people = (count = q.travelers) => count + t(count === 1 ? " traveller" : " travellers", " чел.");
  const detail = (label: string, amount: number) => onRequest ? label : label + " · " + money(amount);
  const rows: Row[] = [
    [t("Trip type", "Формат"), guided ? t("Private guided jeep tour", "Индивидуальный джип-тур с гидом") : t("Self-drive", "Самостоятельно")],
    [input.travelers === undefined ? t("Original estimate based on", "В исходном расчёте") : t("Group size", "Размер группы"), people()],
    [t("Dates", "Даты"), dates || t("Flexible", "Уточним при обсуждении")],
    [t("Duration", "Длительность"), t("Days", "Дней") + " · " + q.days + " / " + t("Nights", "Ночей") + " · " + q.nights],
    [t("Distance per vehicle", "Пробег на машину"), km(guided ? q.guidedKm : q.driveKm)],
    guided
      ? [t("Jeeps with drivers", "Внедорожники с водителями"), onRequest ? unknown : vehicles + t(" · up to 5 guests each", " · до 5 гостей в каждом")]
      : [t("Rental car", "Аренда автомобиля"), "1 × " + car + " · " + money(q.rent)],
  ];
  if (planned && unassignedNights > 0) rows.push([t("Nights without a chosen stop", "Ночёвки без выбранного места"), String(unassignedNights)]);
  if (guided && !onRequest) rows.push([t("Jeep tour transport", "Транспорт в туре"), money(q.guidedTransport)]);
  if (input.detourKm) rows.push([t("Detours", "Заезды"), km(input.detourKm)]);
  if (guided && (input.pickupKm || input.returnKm)) rows.push([t("Pickup / return", "Подача / возврат"), km(input.pickupKm ?? 0) + " / " + km(input.returnKm ?? 0)]);
  if (!guided) {
    rows.push([t("Fuel", "Топливо"), money(q.fuel)]);
    if (q.insurance) rows.push([t("Insurance", "Страховка"), money(q.insurance)]);
    if (q.delivery) rows.push([t("Delivery and return", "Выдача и возврат"), money(q.delivery)]);
    if (input.limit) rows.push([t("Excess mileage", "Перепробег"), km(q.excessKm) + " · " + money(q.excess)]);
  }
  rows.push([t("Accommodation", "Проживание"), input.lodging === false ? excluded : detail(people(input.stayCount), q.lodging)],
    [t("Meals", "Питание"), input.food === false ? excluded : detail(people(input.foodCount), q.meals)]);
  for (const item of q.items.filter(item => item.enabled)) {
    const venue = item.id === "permit" ? t("Whole route", "Весь маршрут") : name(item.place);
    rows.push([item.label[lang], detail(item.unit === "person" ? venue + " · " + people(item.count) : venue, item.amount)]);
  }
  if (input.arashan === "walk" && route.ids.includes("altyn-arashan")) rows.push([name("altyn-arashan"), t("On foot", "Пешком")]);
  if (input.entry || input.ticket) rows.push([t("Extra tickets and fees", "Дополнительные билеты и сборы"),
    onRequest ? unknown : money((input.ticket ?? 0) * q.travelers + (input.entry ?? 0))]);

  // Confirmation detects changes between the page view and POST. Ownership is checked independently on each request.
  const crmProject = previewCrmProject();
  const check = [account.id, id, intent, lang, saved];
  // Require a fresh review if the storage notice or destination changes.
  if (crmProject) check.push("kyrgyzmap-preview-v1/" + crmProject);
  const fingerprint = createHash("sha256").update(JSON.stringify(check)).digest("hex");
  const ref: BudgetReference = {id, intent, fingerprint};
  return {state: "ready", href, ref, title: actions[intent][lang], rows, total, depositNote, itinerary,
    crmProject, start: input.start, end: input.end, travelers: input.travelers, onRequest,
    tripDetails: {
      stops: route.ids, mode: guided ? "guided" : "self", vehicle: guided ? "guide" : input.car ?? "suv",
      estimatedTravelers: q.travelers, vehicles,
      drivingKm: guided ? q.guidedKm : q.driveKm, nights: q.nights, stopNights: q.stays?.stopNights ?? input.stopNights,
      ...(planned && { via: planned.via, stopLabels: planned.stopLabels, unassignedNights }),
      accommodation: input.lodging !== false, meals: input.food !== false,
      activities: q.items.filter(a => a.enabled).map(({id, place, count}) => ({id, place, count})),
    },
    dates, days:q.days, owner:account.id, version:q.rates.version, currency} as const;
}

export async function verifyBudgetLead(raw: unknown, data: Lead) {
  if (!raw || typeof raw !== "object" || Object.keys(raw).length !== 3 ||
      !("id" in raw) || !("intent" in raw) || !("fingerprint" in raw) ||
      typeof raw.fingerprint !== "string" || !/^[a-f0-9]{64}$/.test(raw.fingerprint) ||
      data.source || data.budget !== null || data.dateMode) return null;
  const review = await budgetReview(raw.id, raw.intent, data.locale);
  if (review.state !== "ready" || review.ref.fingerprint !== raw.fingerprint ||
      data.durationDays !== review.days || (review.dates && data.travelDates !== review.dates)) return null;
  // Older estimates used a four-person allowance without a specific party size.
  if (review.travelers === undefined
    ? (data.adults ?? 0) > review.tripDetails.estimatedTravelers
    : data.adults !== review.travelers) return null;
  const lines = [
    "KyrgyzMap · " + review.title, "Account ID: " + review.owner, "Saved estimate: " + review.ref.id,
    "Rate version: " + review.version, "Route: " + review.itinerary,
    ...review.rows.map(([key, value]) => key + ": " + value),
    review.onRequest ? review.total : "Estimated total (" + review.currency + "): " + review.total,
    ...(review.depositNote ? [review.depositNote] : []),
  ];
  return { review, lines };
}
