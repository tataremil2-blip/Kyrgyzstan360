import { notFound } from "next/navigation";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import { isLocale } from "@/lib/i18n";
import { metadataFor } from "@/lib/seo";
import { placeCopy, placeIndex, regions } from "@/lib/places/catalog";
import { labels } from "./labels";
import { PlaceFrame, PlacePhoto } from "./PlaceFrame";

type Props = PageProps<"/[lang]/places">;
export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return metadataFor(lang, "/places");
}

export default async function Places({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const l = labels[lang];
  return <PlaceFrame lang={lang}>
    <header className="places-intro">
      <span className="place-kicker">{l.heading}</span>
      <h1>{placeIndex[lang].title}</h1>
      <p>{placeIndex[lang].description}</p>
      <nav aria-label={l.regions}>
        {regions.map(region => <a href={"#" + region.id} key={region.id}>{region.name[lang]} <span aria-hidden="true">↓</span></a>)}
      </nav>
    </header>
    {regions.map(region => <section key={region.id} id={region.id} className="place-region">
      <h2>{region.name[lang]}</h2>
      <div className="place-grid">
        {region.places.map(slug => {
          const p = placeCopy[slug][lang];
          return <article key={slug} className="place-tile">
            <PlacePhoto lang={lang} slug={slug} preload={slug === "kel-suu"} />
            <div className="place-tile-text">
              <h3><LocalizedAnchor href={"/places/" + slug}>{p.name} <span aria-hidden="true">↗</span></LocalizedAnchor></h3>
              <p>{slug === "tash-rabat" ? <strong>{l.access}</strong> : p.season} · {p.duration}</p>
            </div>
          </article>;
        })}
      </div>
    </section>)}
    <section className="place-contact">
      <div><h2>{l.cta}</h2><p>{l.invite}</p></div>
      <LocalizedAnchor data-build-adventure className="k360-primary-button" href={"/plan-your-trip?from=/" + lang + "/places#trip-form"}>{l.enquire} →</LocalizedAnchor>
    </section>
  </PlaceFrame>;
}
