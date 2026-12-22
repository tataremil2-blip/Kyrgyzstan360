import Image from "next/image";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import type { Locale } from "@/lib/i18n";
import type { TravelGuide } from "@/lib/travel-guides";
import "./guide-cards.css";

export function PhotoCredit({ guide }: { guide: Pick<TravelGuide, "credit"> }) {
  const credit = guide.credit;
  return credit && <small className="advice-credit">
    <a href={credit.url}>{credit.name}</a> · <a href={credit.terms}>{credit.license}</a>
  </small>;
}

export default function GuideCards({ lang, items, compact = false }: {
  lang: Locale;
  items: TravelGuide[];
  compact?: boolean;
}) {
  return <div className={"advice-cards" + (compact ? " advice-cards-compact" : "")}>
    {items.map(guide => {
      const copy = guide[lang];
      const Heading = compact ? "h3" : "h2";
      return <article key={guide.slug}>
        <LocalizedAnchor className="advice-card" href={"/guides/" + guide.slug}>
          <Image width={460} height={340} sizes="(max-width: 600px) 110px, 200px" src={guide.image} alt={copy.alt}
            style={{ objectPosition: guide.imagePosition }} />
          <div>
            <span className="advice-tag">{copy.category}</span>
            <Heading>{copy.title}</Heading>
            {!compact && <p>{copy.description}</p>}
            <span aria-hidden="true" className="advice-more">{lang === "fr" ? "Lire" : lang === "it" ? "Leggi" : lang === "ru" ? "Читать" : "Read"} →</span>
          </div>
        </LocalizedAnchor>
        <PhotoCredit guide={guide} />
      </article>;
    })}
  </div>;
}
