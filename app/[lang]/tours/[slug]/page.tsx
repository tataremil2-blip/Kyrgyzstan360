import Image from "next/image";
import { TourPhotoGrid, tourPhotos } from "../TourPhotos";
import GroupTour from "../GroupTour";
import TourPaymentNote from "../../TourPaymentNote";
import SiteMark from "@/app/[lang]/SiteMark";
import TourRouteMap from "../../TourRouteMap";
import {getTourRoute} from "@/lib/trip-pdf/tour-routes";
import EnilchekWinter from "../EnilchekWinter";
import HighlandLoop from "../HighlandLoop";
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
import IndividualTourInquiry from "../../IndividualTourInquiry";

import "./tour-detail.css";
import "./recommended-route.css";
import "./recommended-route-refinement.css";
import "./recommended-route-cta.css";
import "./recommended-route-price.css";
import "./group-route-photos.css";

const recommendedRoute = [
  { day: "01", title: "Bishkek → Kochkor → Song-Kul", stay: "Yurt camp at Song-Kul", text: "Drive through Kochkor to the highland lake of Song-Kul. Sleep in yurts and begin to feel the rhythm of Kyrgyz nomadic culture." },
  { day: "02", title: "Song-Kul → Naryn → Kel-Suu", stay: "Mountain-view camp at Kel-Suu", text: "Travel through Naryn towards Kel-Suu, a dramatic alpine lake beneath the high peaks of the Tien Shan." },
  { day: "03", title: "Kel-Suu → Naryn", stay: "Hotel in Naryn", text: "Choose your way to the lake: hike, ride horses or take a special off-road transfer. Spend time on the water by boat, then return to camp before driving to Naryn." },
  { day: "04", title: "Naryn → South Issyk-Kul", stay: "Comfortable yurts on Issyk-Kul", text: "Cross a mountain pass towards the southern shore of Issyk-Kul and settle into a comfortable yurt camp by the lake." },
  { day: "05", title: "Barskoon → Skazka → Karakol", stay: "Hotel in Karakol", text: "See the Barskoon waterfalls, explore Fairy Tale Canyon, watch an eagle-hunting show and continue to Karakol." },
  { day: "06", title: "Kyrchyn Gorge → Bishkek", stay: "Evening arrival in Bishkek", text: "Travel back via Kyrchyn Gorge, the setting of the World Nomad Games, then arrive in Bishkek in the evening." },
];

const privateRoutePhotos = [tourPhotos.trail, tourPhotos.cliffs, tourPhotos.issykKul, tourPhotos.falls];

const tours = {
  individual: {
    label: "PRIVATE TRAVEL · FROM 1 GUEST",
    title: "Your route<br />Your pace",
    copy: "We shape a private itinerary around your wishes: horse riding and hikes, serious off-road adventure, or an easy journey on comfortable roads with carefully chosen hotels. Your Kyrgyzstan, your way.",
    photo: tourPhotos.songKul,
    details: ["Private driver and flexible route", "Start from 1 guest", "Local planning from first idea to final day"],
  },
  "extreme-group": {
    label: "OFF THE BEATEN TRACK · FROM 3 GUESTS",
    title: "Go further.<br /><em>Feel more.</em>",
    copy: "For a group that wants the wilder side of Kyrgyzstan: remote tracks, big mountain terrain and a real sense of expedition.",
    photo: tourPhotos.camp,
    details: ["For groups of 3 or more", "Remote terrain and adventurous routes", "Built with experienced local support"],
  },
} as const;

type TourSlug = keyof typeof tours;

export function generateStaticParams() {
  return [...Object.keys(tours), "group", ...weekendSlugs, kelSuuWinterSlug, enilchekWinterSlug, "highland-loop"].map((slug) => ({ slug }));
}

export default async function TourDetailPage({ params }: PageProps<"/[lang]/tours/[slug]">) {
  const translate = await getTranslator();
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  if (slug === "highland-loop") return <HighlandLoop lang={lang} />;
  if (slug === enilchekWinterSlug) return <EnilchekWinter lang={lang} />;
  if (slug === kelSuuWinterSlug) return <KelSuuWinter lang={lang} />;
  if (isWeekendSlug(slug)) return <SkiWeekend lang={lang} slug={slug} />;
  if (slug === "group") return <GroupTour lang={lang} />;
  if (!(slug in tours)) notFound();
  const tour = tours[slug as TourSlug];

  return <main className="tour-detail">
    <header className="tour-detail-header"><Link className="brand" href="/"><SiteMark/></Link><Link className="tour-detail-back" href="/tours">{translate("← ALL TOURS")}</Link></header>
    <section className="tour-detail-hero" id="overview"><Image src={tour.photo.src} alt={tour.photo.alt[lang]} fill sizes="100vw" preload style={{ objectPosition: tour.photo.position }} /><div className="tour-detail-shade" /><div className="tour-detail-copy"><p>{translate(tour.label)}</p><h1 dangerouslySetInnerHTML={{ __html: translate(tour.title) }} /><span>{translate(tour.copy)}{slug === "extreme-group" && <> {translate("Price on request")}.</>}</span>
      {slug === "individual" ? <IndividualTourInquiry /> : (
        <Link className="tour-detail-cta" href={{ pathname: "/plan-your-trip", query: {
          from: "/" + lang + "/tours/extreme-group", trip: lang === "ru" ? "Уточните даты и стоимость экстремального группового тура в сомах." : "Please send dates and a quote in KGS for the extreme group tour.",
        } }}>{translate("PLAN THIS TOUR ")}<b>↗</b></Link>
      )}
    </div></section>
    <SectionPageNav label={translate("Tour sections")} items={slug === "individual" ? [{ href: "#overview", label: "Overview" }, { href: "#route", label: "Route" }, { href: "#details", label: "Details" }] : [{ href: "#overview", label: "Overview" }, { href: "#details", label: "Details" }]} />
    {slug === "individual" && <TourRouteMap route={getTourRoute("individual")!} lang={lang} />}
    {translate(slug === "individual" && <section className="recommended-route" id="route"><div className="recommended-route-heading"><p>{translate("OUR RECOMMENDED ROUTE · 6 DAYS")}</p><h2>{translate("Mountains")}<br />{translate("Nomadic spirit")}</h2><span>{translate("This is our recommended first journey through Kyrgyzstan's wildest landscapes: high lakes, yurts, horses, mountain roads and the places where nomadic culture still feels close.")}</span><div className="route-price"><span>{translate("PROGRAM FROM")}</span><strong>{translate("157 400 KGS (≈ $1,800)")}</strong><em>{translate("6 days · private itinerary")}</em><p>{translate("Includes B&B accommodation, comfortable Jeep transfer, delicious mountain picnics, a bar on wheels and a local guide who knows Kyrgyz culture and mountains inside out.")}<TourPaymentNote lang={lang}/></p></div><div className="route-inquiry"><p>{translate("YOUR JOURNEY, YOUR WAY")}</p><strong>{translate("Ready to make it yours?")}</strong><span>{translate("Leave an inquiry for an exact price and a route shaped around you. We'll create your personal program together.")}</span><IndividualTourInquiry className="recommended-route-cta" label={translate("CREATE MY PROGRAM")} /></div>
      <TourPhotoGrid lang={lang} photos={privateRoutePhotos} />
    </div><ol>{translate(recommendedRoute.map((stop) => <li key={stop.day}><span>{translate("DAY ")}{translate(stop.day)}</span><div><h3>{translate(stop.title)}</h3><p>{translate(stop.text)}</p><small>{translate(stop.stay)}</small></div></li>))}</ol></section>)}
    <section className="tour-detail-info" id="details"><p>{translate("KYRGYZSTAN, YOUR WAY")}</p><h2>{translate("The details")}<br />{translate("matter")}</h2><ul>{translate(tour.details.map((detail, index) => <li key={detail}><span>0{translate(index + 1)}</span>{translate(detail)}</li>))}</ul></section>

  </main>;
}
