import Image from "next/image";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import type { TravelIdea } from "@/lib/travel-ideas";

export type PhotoCard = TravelIdea;

type ShowAll = { href: string; label: string };

export default function PhotoCards({ cards, action, showAll }: { cards: PhotoCard[]; action: string; showAll?: ShowAll }) {
  return <>
    <div className="k360-two-card-grid">
      {cards.map((card) => <article className="k360-photo-card" key={card.href}>
        <LocalizedAnchor href={card.href}><Image src={card.image} style={{ objectPosition: card.imagePosition }} width={720} height={430} sizes="(max-width: 680px) 50vw, 50vw" alt={card.alt} /></LocalizedAnchor>
        {(card.imageNote || card.imageCredit) && <small style={{ color: "var(--k360-muted)", display: "block", marginTop: 4 }}>{card.imageNote}{card.imageCredit && <> · <a href={card.imageCredit.source} target="_blank" rel="noreferrer">{card.imageCredit.author}</a> · <a href={card.imageCredit.licenseUrl} target="_blank" rel="noreferrer">{card.imageCredit.license}</a></>}</small>}
        <h3>{card.title}</h3>
        <LocalizedAnchor className="k360-text-link" href={card.href}>{action} <span>→</span></LocalizedAnchor>
      </article>)}
    </div>
    {showAll ? <div className="k360-section-action"><LocalizedAnchor className="k360-secondary-button" href={showAll.href}>{showAll.label}</LocalizedAnchor></div> : null}
  </>;
}
