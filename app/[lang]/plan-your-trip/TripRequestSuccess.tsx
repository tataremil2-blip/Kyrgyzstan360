import Link from "next/link";
import { useEffect, useRef } from "react";

export default function TripRequestSuccess({ locale }: { locale: "en" | "ru" }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus(); }, []);
  const ru = locale === "ru";
  return <section className="trip-form-shell trip-success" id="trip-form" aria-labelledby="trip-success-heading">
    <p className="trip-success-kicker">{ru ? "Заявка отправлена" : "Request sent"}</p>
    <h2 id="trip-success-heading" ref={heading} tabIndex={-1}>{ru ? "Спасибо, заявка принята!" : "Thank you, your request is received!"}</h2>
    <p>{ru ? "Эмиль получит вашу заявку и напишет на указанную электронную почту, чтобы обсудить детали поездки." : "Emil will receive your request and write to the email address you provided to discuss the trip details."}</p>
    <p>{ru ? "Повторно отправлять заявку не нужно." : "You don't need to send it again."}</p>
    <Link className="trip-success-continue" href={`/${locale}`}>{ru ? "На главную" : "Back to the homepage"} →</Link>
  </section>;
}
