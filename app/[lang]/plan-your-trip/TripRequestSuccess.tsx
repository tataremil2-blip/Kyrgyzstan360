import Messengers from "../Messengers";
import Link from "next/link";
import { useEffect, useRef } from "react";

export default function TripRequestSuccess({ locale, context }: { context: string; locale: "en" | "ru" }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus(); }, []);
  const ru = locale === "ru";
  return <section className="trip-form-shell trip-success" id="trip-form" aria-labelledby="trip-success-heading">
    <p className="trip-success-kicker">{ru ? "Заявка отправлена" : "Request sent"}</p>
    <h2 id="trip-success-heading" ref={heading} tabIndex={-1}>{ru ? "Спасибо, заявка принята!" : "Thank you — we’ve received your request!"}</h2>
    {context && <p>{context}</p>}
    <p>{ru ? "Ответим в кратчайшие сроки по указанному контакту. Обсудим маршрут, удобные даты и стоимость поездки." : "We’ll get back to you as soon as possible using the contact you provided to discuss your route, dates and price."}</p>
    <Messengers />
    <Link className="trip-success-continue" href={`/${locale}/guide-book#sample`}>{ru ? "Полистать гайдбук" : "Preview the guidebook"} →</Link>
    <br /><Link className="trip-success-continue" href={`/${locale}/tours`}>{ru ? "Посмотреть туры" : "Explore tours"} →</Link>
    <br /><Link className="trip-success-continue" href={`/${locale}/trips`}>{ru ? "Идеи для путешествия" : "Travel ideas"} →</Link>
  </section>;
}
