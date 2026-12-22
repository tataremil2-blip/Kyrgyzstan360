import type { Locale } from "@/lib/i18n";
import Messengers from "../Messengers";
import Link from "next/link";
import { useEffect, useRef } from "react";

const copy = {
  en: {
    kicker: "Request sent",
    thanks: "Thank you — we’ve received your request!",
    next: "We’ll get back to you as soon as possible using the contact you provided to discuss your route, dates and price.",
    guide: "Preview the guidebook",
    tours: "Explore tours",
    ideas: "Travel ideas",
  },
  ru: {
    kicker: "Заявка отправлена",
    thanks: "Спасибо, заявка принята!",
    next: "Ответим в кратчайшие сроки по указанному контакту. Обсудим маршрут, удобные даты и стоимость поездки.",
    guide: "Полистать гайдбук",
    tours: "Посмотреть туры",
    ideas: "Идеи для путешествия",
  },
  it: {
    kicker: "Richiesta inviata",
    thanks: "Grazie, abbiamo ricevuto la tua richiesta!",
    next: "Ti ricontatteremo al più presto al recapito che ci hai indicato per parlare dell’itinerario, delle date e del prezzo.",
    guide: "Sfoglia l’anteprima della guida",
    tours: "Scopri i tour",
    ideas: "Idee di viaggio",
  },
};

export default function TripRequestSuccess({ locale, context }: { context: string; locale: Locale }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus(); }, []);
  const text = copy[locale];
  return <section className="trip-form-shell trip-success" id="trip-form" aria-labelledby="trip-success-heading">
    <p className="trip-success-kicker">{text.kicker}</p>
    <h2 id="trip-success-heading" ref={heading} tabIndex={-1}>{text.thanks}</h2>
    {context && <p>{context}</p>}
    <p>{text.next}</p>
    <Messengers />
    <Link className="trip-success-continue" href={`/${locale}/guide-book#sample`}>{text.guide} →</Link>
    <br /><Link className="trip-success-continue" href={`/${locale}/tours`}>{text.tours} →</Link>
    <br /><Link className="trip-success-continue" href={`/${locale}/trips`}>{text.ideas} →</Link>
  </section>;
}
