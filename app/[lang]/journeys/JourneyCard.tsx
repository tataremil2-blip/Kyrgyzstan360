import { useLocale, useTranslator } from "@/app/LocaleProvider";
import Link from "@/app/LocalizedLink";
import Image from "next/image";
import type { Journey } from "@/lib/journeys";

export default function JourneyCard({ journey }: { journey: Journey }) {
  const t = useTranslator();
  const { locale } = useLocale();
  const article = journey.article?.[locale];
  const cover=journey.coverImage || (journey.slug==="colors-and-traditions" ? "/journeys/12-days/yurt-sunset.jpeg" : "");
  return <Link className="journey-card" href={`/journeys/${journey.slug}`}>
    {cover && <Image src={cover} alt={article?.cardTitle ?? ""} fill sizes="(max-width: 700px) 45vw, 31vw" />}
    <span className="journey-card-arrow" aria-hidden="true">↗</span>
    <div className="journey-card-copy">
      <small>{t(journey.season === "summer" ? "Summer" : "Winter")}{journey.duration && ` · ${t(journey.duration)}`}{!article && (locale === "fr" ? " · Idée de voyage" : locale === "it" ? " · Idea di viaggio" : locale === "ru" ? " · Идея поездки" : " · Trip idea")}</small>
      <h3>{article?.cardTitle ?? t(journey.title)}</h3>
    </div>
  </Link>;
}
