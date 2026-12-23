import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { messengerPlan } from "@/lib/travel/messenger-link.mjs";
import Invitation from "../shared-trip/Invitation";

export const dynamic = "force-dynamic";

// Messenger previews should describe the service without publishing any stops.
export async function generateMetadata({ params }: PageProps<"/[lang]/r">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const title = {
    ru: "Маршрут по Кыргызстану · KyrgyzMap",
    en: "A trip through Kyrgyzstan · KyrgyzMap",
    it: "Un itinerario in Kirghizistan · KyrgyzMap",
    fr: "Un itinéraire au Kirghizistan · KyrgyzMap",
  }[lang];
  const description = {
    ru: "Войдите по почте, чтобы увидеть остановки и ночёвки на карте и сохранить свою копию маршрута.",
    en: "Sign in by email to see stops and overnight stays on the map and save a copy of the trip.",
    it: "Accedi con la tua email per vedere le tappe e i pernottamenti sulla mappa e salvare una copia del viaggio.",
    fr: "Connectez-vous par e-mail pour voir les étapes et les nuitées sur la carte et enregistrer une copie du voyage.",
  }[lang];
  return {
    title, description, referrer: "no-referrer" as const,
    robots: { index: false, follow: false },
    openGraph: { title, description, type: "website" as const, images: ["/journeys/12-days/winding-mountain-road.jpeg"] },
  };
}

export default async function MessengerTrip({ params, searchParams }: PageProps<"/[lang]/r">) {
  const [{ lang }, { p }] = await Promise.all([params, searchParams]);
  const hash = messengerPlan(p);
  return <Invitation lang={lang} plan={{hash, code:hash && typeof p === "string" ? p : ""}} />;
}
