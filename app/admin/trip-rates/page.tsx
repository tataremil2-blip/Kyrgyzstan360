import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { sessionName } from "@/lib/travel/cloud";
import { loadRates, rateAdministrator } from "@/lib/trip-budget/rates";
import catalog from "@/lib/trip-pdf/catalog.json";
import RateEditor from "./RateEditor";
import "../../[lang]/design-system.css";
import "./trip-rates.css";

export default async function TripRates({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const key = (await cookies()).get(sessionName)?.value;
  if (!await rateAdministrator(key)) notFound();
  const lang = (await searchParams).lang === "en" ? "en" : "ru";
  const rates = await loadRates().catch(() => null);
  if (!rates) return <p role="alert" lang={lang}>{lang === "ru"
    ? "Тарифы временно недоступны. Обновите страницу позже."
    : "Rates are temporarily unavailable. Reload this page later."}</p>;
  const places = Object.entries(catalog.points).map(([id, { ru, en }]) => ({ id, ru, en }));
  return <RateEditor initial={rates} places={places} locale={lang} />;
}
