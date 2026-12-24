import Image from "next/image";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import type { Locale } from "@/lib/i18n";
import { rentalDetails } from "@/lib/rental-details";
import { pageSchema } from "@/lib/seo";
import SeoJsonLd from "../SeoJsonLd";
import { rentalCopy, rentalInquiry } from "./rental-copy";

export default function RentalDetail({ lang, path }: { lang: Locale; path: keyof typeof rentalDetails }) {
  const detail = rentalDetails[path];
  const copy = detail[lang];
  const shared = rentalCopy[lang];
  const other = detail.category === "moto" ? "/rent/camping-gear" : "/rent/motorcycles";
  const quote = <LocalizedAnchor className="k360-primary-button" data-build-adventure
    href={rentalInquiry(lang, shared[detail.category])}>
    {shared.action} <span aria-hidden="true">→</span>
  </LocalizedAnchor>;

  return <>
    <SeoJsonLd data={pageSchema(lang, path)} />
    <section className="rental-lead">
      <div>
        <h1>{copy.title}</h1>
        <p>{copy.intro}</p>
        <div className="rental-actions">{quote}</div>
        <small>{shared.inquiryNote}</small>
      </div>
      <div className="rental-photo">
        <Image src={detail.image} alt={copy.alt} fill preload style={{ objectPosition: "50% 80%" }}
          sizes="(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 580px" />
      </div>
    </section>

    <div className="rental-info">
      <section className="rental-checklist">
        <h2>{copy.checklistTitle}</h2>
        <ol>
          {copy.checklist.map(([topic, detail]) => <li key={topic}>
            <h3>{topic}</h3>
            <p>{detail}</p>
          </li>)}
        </ol>
      </section>
      <section id="faq">
        <h2>{shared.questions}</h2>
        {copy.faq.map(([question, answer]) => <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>)}
        <div className="rental-related">
          <LocalizedAnchor href={detail.guide}>{copy.guideLabel} →</LocalizedAnchor>
          <LocalizedAnchor href="/rent">{shared.title} →</LocalizedAnchor>
          <LocalizedAnchor href={other}>{rentalDetails[other][lang].title} →</LocalizedAnchor>
        </div>
      </section>
    </div>

    <section id="request">
      <div>
        <h2>{shared.exampleTitle}</h2>
        <p>{copy.example}</p>
      </div>
      {quote}
    </section>
  </>;
}
