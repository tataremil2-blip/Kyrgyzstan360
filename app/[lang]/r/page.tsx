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
    ru: "Посмотрите маршрут на карте без регистрации. Войдите по почте, чтобы увидеть все остановки и ночёвки и сохранить свою копию.",
    en: "Preview the route on the map without signing in. Sign in by email to see all stops and overnight stays and save a copy.",
    it: "Guarda l’anteprima sulla mappa senza registrarti. Accedi con la tua email per vedere tutte le tappe e i pernottamenti e salvare una copia.",
    fr: "Découvrez le parcours sur la carte sans inscription. Connectez-vous par e-mail pour voir toutes les étapes et les nuitées et enregistrer une copie.",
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
