import EmilContact from "../EmilContact";
import Image from "next/image";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import { defaultRates } from "@/lib/trip-budget/default-rates";
import LandingHeader from "../LandingHeader";
import { rentalCopy } from "./rental-copy";
import "../phase4-home.css";
import "../landing.css";
import "./rental.css";

const models = [
  { id: "toyota", model: "Toyota Land Cruiser 100", photo: "/vehicles/land-cruiser-100.jpg" },
  { id: "lexus", model: "Lexus LX 470", photo: "/vehicles/lexus-lx-470.jpg" },
] as const;

function EquipmentIcon({ bike }: { bike: boolean }) {
  return <svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {bike ? <>
      <circle cx="8" cy="27" r="6" /><circle cx="32" cy="27" r="6" />
      <path d="M8 27l8-10 5 10H8m13 0 7-11M4 15h9l3 2h3l3-4h5m5 14-6-18h-5m7 5h4" />
    </> : <path d="M3 32 17 10l14 22H3Zm7 0 7-12 7 12M15 7l2 3 2-3m-2 3h7l14 22h-7" />}
  </svg>;
}

export default function Rental({ lang }: { lang: keyof typeof rentalCopy }) {
  const c = rentalCopy[lang];
  const daily = defaultRates.cars.suv;
  const inquiry = (trip: string) =>
    "/plan-your-trip?" + new URLSearchParams({ from: "/" + lang + "/rent", trip }) + "#trip-form";

  return <main className="k360-home k360-landing rental">
    <LandingHeader lang={lang} guides />
    <div className="k360-container">
      <section id="overview" className="rental-lead">
        <div>
          <p className="k360-kicker">{c.kicker}</p>
          <h1>{c.title}</h1>
          <p>{c.intro}</p>
          <div className="rental-actions">
            <a href="#vehicles" className="k360-primary-button">{c.choose} <span aria-hidden="true">↓</span></a>
            <a href="#budget">{c.budgetLink} ↓</a>
            {lang === "ru" && <>
              <a href="#motorcycles">Мотоциклы ↓</a>
              <a href="#gear">Снаряжение ↓</a>
            </>}
          </div>
          <small>{c.price}</small>
        </div>
        <div className="rental-photo">
          <Image src="/field/jeep-road.webp" alt={c.heroAlt} fill preload sizes="(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 565px" />
        </div>
      </section>

      <section id="vehicles">
        <h2>{c.models}</h2>
        <div className="rental-pair">
          {models.map(({ id, photo, model }) => <article className="rental-car" key={id}>
            <div className="rental-photo">
              <Image src={photo} alt={model} fill sizes="(max-width: 560px) 32vw, (max-width: 950px) 40vw, 205px" />
            </div>
            <div>
              <h3>{model}</h3>
              <p>{c[id]}</p>
              <LocalizedAnchor data-build-adventure href={inquiry(c.rental + " · " + model)} aria-label={c.availability + " · " + model}>{c.availability} →</LocalizedAnchor>
            </div>
          </article>)}
        </div>
        <small className="rental-credit">{c.modelNote}{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Toyota-Land-Cruiser.jpg">Toyota · IFCAR</a>
          {" / "}<a href="https://commons.wikimedia.org/wiki/File:Lexus_LX470_with_forest.jpg">Lexus · IFCAR / Altair78</a>
        </small>
      </section>

      <div className="rental-info">
        <section id="budget">
          <p className="k360-kicker">{c.estimate}</p>
          <h2>{c.costTitle}</h2>
          <p>{c.example}</p>
          <dl>
            <div><dt>{daily} USD {c.daily} × {c.days}</dt><dd>{daily * 4} USD</dd></div>
            <div><dt>{c.deposit}</dt><dd>{defaultRates.deposit} USD</dd></div>
          </dl>
          <p>{c.costNote}</p>
          <div className="rental-related">
            <LocalizedAnchor href="/guides/kyrgyzstan-car-rental">{c.costGuide} →</LocalizedAnchor>
            <LocalizedAnchor href="/trip-calculator">{c.calculator} →</LocalizedAnchor>
          </div>
        </section>
        <section id="faq">
          <h2>{c.questions}</h2>
          {c.faq.map(([question, answer]) => <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>)}
          <div className="rental-related">
            <LocalizedAnchor href="/guides/kyrgyzstan-4x4-routes">{c.routeGuide} →</LocalizedAnchor>
            <LocalizedAnchor href="/road-trip-planner">{c.planner} →</LocalizedAnchor>
            <LocalizedAnchor href="/tours/individual">{c.privateTrip} →</LocalizedAnchor>
            <LocalizedAnchor href="/tours/group">{c.groupTrip} →</LocalizedAnchor>
          </div>
        </section>
      </div>

      <section id="request">
        <div><h2>{c.request}</h2><p>{c.requestNote}</p></div>
        <LocalizedAnchor className="k360-primary-button" data-build-adventure href={inquiry(c.rental)}>{c.action} <span aria-hidden="true">→</span></LocalizedAnchor>
      </section>

      <EmilContact lang={lang} placement="rental" subject={c.rental} />

      <section className="rental-extras">
        <h2>{c.extras}</h2>
        <div className="rental-pair">
          {(["moto", "gear"] as const).map(key => <article key={key} id={key === "moto" ? "motorcycles" : "gear"}>
            <EquipmentIcon bike={key === "moto"} />
            <div>
              <h3>{c[key]}</h3>
              <p>{key === "moto" ? c.motoNote : c.gearNote}</p>
              {key === "moto" && <LocalizedAnchor href="/guides/kyrgyzstan-motorcycle-rental">
                {{ru: "Как арендовать мотоцикл в Бишкеке", fr: "Louer une moto à Bichkek", it: "Noleggiare una moto a Bishkek", en: "Renting a motorcycle in Bishkek"}[lang]} →
              </LocalizedAnchor>}
              <LocalizedAnchor data-build-adventure href={inquiry(c[key])} aria-label={c.extraLink + " · " + c[key]}>{c.extraLink} →</LocalizedAnchor>
            </div>
          </article>)}
        </div>
      </section>
    </div>
  </main>;
}
