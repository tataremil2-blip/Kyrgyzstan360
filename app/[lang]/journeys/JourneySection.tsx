"use client";

import { useLocale, useTranslator } from "@/app/LocaleProvider";
import { useState } from "react";
import Link from "@/app/LocalizedLink";
import { journeys, type JourneySeason } from "@/lib/journeys";
import JourneyCard from "./JourneyCard";
import "./journeys.css";

export default function JourneySection({ archive = false }: { archive?: boolean }) {
  const t = useTranslator();
  const { locale } = useLocale();
  const [season, setSeason] = useState<JourneySeason>("summer");
  const seasons: JourneySeason[] = ["summer", "winter"];
  return <section id="journeys" className={`journeys-section${archive ? " journeys-archive" : ""}`}>
    <div className="journeys-intro">
      {archive ? <><p className="journeys-kicker">{locale === "fr" ? "Histoires et idées de voyage" : locale === "it" ? "Storie e idee di viaggio" : locale === "ru" ? "Истории и идеи" : "Stories and trip ideas"}</p><h1>{t("Stories from the road.")}</h1></> : <h2>{t("Journeys we’ve shared")}</h2>}
      <p>{archive ? (locale === "fr" ? "Histoires et idées d’invités pour votre propre voyage à travers le Kirghizistan et l’Asie centrale." : locale === "it" ? "Storie e idee per il vostro viaggio attraverso il Kirghizistan e l'Asia centrale." : locale === "ru" ? "Поездки с нашими гостями и идеи для вашего путешествия по Кыргызстану и Центральной Азии." : "Guest stories and ideas for your own journey through Kyrgyzstan and Central Asia.") : t("Travel stories from the mountains and roads of Central Asia.")}</p>
    </div>
    <div className="journey-tabs" role="tablist" aria-label={t("Journey season")}>
      {seasons.map(key => <button key={key} id={`tab-${key}`} aria-controls={`journeys-${key}`} className={season === key ? "active" : ""}
        onClick={() => setSeason(key)} role="tab" aria-selected={season === key}>{t(key === "summer" ? "Summer" : "Winter")}</button>)}
    </div>
    {seasons.map(key => <div key={key} id={`journeys-${key}`} role="tabpanel" aria-labelledby={`tab-${key}`} hidden={season !== key}>
      <div className="journey-grid">
        {journeys.filter(journey => journey.season === key && (archive || journey.featured)).slice(0, archive ? undefined : 6)
          .map(journey => <JourneyCard key={journey.slug} journey={journey} />)}
      </div>
    </div>)}
    {!archive && <Link className="journeys-all-link" href="/journeys">{t("Explore all journeys")} <span aria-hidden="true">→</span></Link>}
  </section>;
}
