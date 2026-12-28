import EmilContact from "../../EmilContact";
import Image from "next/image";
import { tourPhotos } from "../TourPhotos";
import GroupTour from "../GroupTour";
import IndividualTour from "../IndividualTour";
import SiteMark from "@/app/[lang]/SiteMark";
import EnilchekWinter from "../EnilchekWinter";
import HighlandLoop from "../HighlandLoop";
import ExpeditionTour from "../ExpeditionTour";
import { enilchekWinterSlug } from "@/lib/enilchek-winter";
import KelSuuWinter from "../KelSuuWinter";
import { kelSuuWinterSlug } from "@/lib/kel-suu-winter";
import SkiWeekend from "../SkiWeekend";
import { isWeekendSlug, weekendSlugs } from "@/lib/winter-weekends";
import { isLocale } from "@/lib/i18n";
import { getTranslator } from "@/lib/server-translations";
import Link from "@/app/LocalizedLink";
import { notFound } from "next/navigation";
import SectionPageNav from "../../SectionPageNav";

import "./tour-detail.css";

const tours = {
  "extreme-group": {
    label: "OFF THE BEATEN TRACK · FROM 3 GUESTS",
    title: "Go further.<br /><em>Feel more.</em>",
    copy: "For a group that wants the wilder side of Kyrgyzstan: remote tracks, big mountain terrain and a real sense of expedition.",
    photo: tourPhotos.camp,
    details: ["For groups of 3 or more", "Remote terrain and adventurous routes", "Built with experienced local support"],
  },
} as const;

export function generateStaticParams() {
  return [...Object.keys(tours), "individual", "group", ...weekendSlugs, kelSuuWinterSlug, enilchekWinterSlug, "highland-loop", "osh-to-bishkek", "central-asia-25-days"].map((slug) => ({ slug }));
}

export default async function TourDetailPage({ params }: PageProps<"/[lang]/tours/[slug]">) {
  const translate = await getTranslator();
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  if (slug === "osh-to-bishkek" || slug === "central-asia-25-days") return <ExpeditionTour lang={lang} slug={slug} />;
  if (slug === "highland-loop") return <HighlandLoop lang={lang} />;
  if (slug === enilchekWinterSlug) return <EnilchekWinter lang={lang} />;
  if (slug === kelSuuWinterSlug) return <KelSuuWinter lang={lang} />;
  if (isWeekendSlug(slug)) return <SkiWeekend lang={lang} slug={slug} />;
  if (slug === "individual") return <IndividualTour lang={lang} />;
  if (slug === "group") return <GroupTour lang={lang} />;
  if (slug !== "extreme-group") notFound();
  const tour = tours[slug];

  return <main className="tour-detail">
    <header className="tour-detail-header"><Link className="brand" href="/"><SiteMark/></Link><Link className="tour-detail-back" href="/tours">{translate("← ALL TOURS")}</Link></header>
    <section className="tour-detail-hero" id="overview"><Image src={tour.photo.src} alt={tour.photo.alt[lang]} fill sizes="100vw" preload style={{ objectPosition: tour.photo.position }} /><div className="tour-detail-shade" /><div className="tour-detail-copy"><p>{translate(tour.label)}</p><h1 dangerouslySetInnerHTML={{ __html: translate(tour.title) }} /><span>{translate(tour.copy)} {translate("Price on request")}.</span>
        <Link className="tour-detail-cta" href={{ pathname: "/plan-your-trip", query: {
          from: "/" + lang + "/tours/extreme-group", trip: lang === "fr" ? "Veuillez envoyer les dates et un devis en KGS pour la visite de groupe extrême." : lang === "it" ? "Per favore, invia le date e un preventivo in KGS per il tour di gruppo estremo." : lang === "ru" ? "Уточните даты и стоимость экстремального группового тура в сомах." : "Please send dates and a quote in KGS for the extreme group tour.",
        } }}>{translate("PLAN THIS TOUR ")}<b>↗</b></Link>
    </div></section>
    <SectionPageNav label={translate("Tour sections")} items={[{ href: "#overview", label: "Overview" }, { href: "#details", label: "Details" }]} />
    <section className="tour-detail-info" id="details"><p>{translate("KYRGYZSTAN, YOUR WAY")}</p><h2>{translate("The details")}<br />{translate("matter")}</h2><ul>{translate(tour.details.map((detail, index) => <li key={detail}><span>0{translate(index + 1)}</span>{translate(detail)}</li>))}</ul></section>

    <EmilContact lang={lang} placement="tour" subject={lang === "ru" ? "Экспедиция по бездорожью" : lang === "fr" ? "Expédition hors route" : lang === "it" ? "Spedizione in fuoristrada" : "Off-road expedition"} />
  </main>;
}
