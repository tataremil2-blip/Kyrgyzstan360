import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { sessionName } from "@/lib/travel/cloud";
import { loadRates, rateAdministrator } from "@/lib/trip-budget/rates";
import catalog from "@/lib/trip-pdf/catalog.json";
import RateEditor from "./RateEditor";
import "./trip-rates.css";

export const metadata = {robots:{index:false, follow:false}};

export default async function TripRates({ params }: { params: Promise<{lang:string}> }) {
  const {lang} = await params;
  if (lang !== "en" && lang !== "ru" && lang !== "it" && lang !== "fr") notFound();
  const key = (await cookies()).get(sessionName)?.value;
  if (!await rateAdministrator(key)) notFound();
  const rates = await loadRates().catch(() => null);
  if (!rates) return <p role="alert">{lang === "ru"
    ? "Тарифы временно недоступны. Обновите страницу позже."
    : lang === "fr" ? "Tarifs temporairement indisponibles. Actualisez cette page plus tard." : lang === "it" ? "Le tariffe non sono disponibili al momento. Ricarica la pagina più tardi." : "Rates are temporarily unavailable. Reload this page later."}</p>;
  const places = Object.entries(catalog.points).map(([id, { ru, en, it, fr }]) => ({ id, ru, en, it, fr }));
  return <RateEditor initial={rates} places={places} locale={lang} />;
}
