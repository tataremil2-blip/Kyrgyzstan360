import Link from "next/link";
import { useEffect, useRef } from "react";

export default function TripRequestSuccess({ locale }: { locale: "en" | "ru" }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus(); }, []);
  const ru = locale === "ru";
  return <section className="trip-form-shell trip-success" id="trip-form" aria-labelledby="trip-success-heading">
    <p className="trip-success-kicker">{ru ? "Заявка отправлена" : "Request sent"}</p>
    <h2 id="trip-success-heading" ref={heading} tabIndex={-1}>{ru ? "Спасибо, заявка принята!" : "Thank you — we’ve received your request!"}</h2>
    <p>{ru ? "Команда Kyrgyzstan360 свяжется с вами по указанной электронной почте, чтобы обсудить поездку. Повторно отправлять заявку не нужно." : "The Kyrgyzstan360 team will contact you at the email address you provided to discuss your trip. There’s no need to submit it again."}</p>
    <Link className="trip-success-continue" href={`/${locale}`}>{ru ? "На главную" : "Back to the homepage"} →</Link>
  </section>;
}
