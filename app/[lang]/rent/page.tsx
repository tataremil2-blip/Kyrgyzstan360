import TripCallout from "@/app/[lang]/TripCallout";
import SiteMark from "@/app/[lang]/SiteMark";
import { getTranslator } from "@/lib/server-translations";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import Link from "@/app/LocalizedLink";
import InquiryForm from "../InquiryForm";
import SectionPageNav from "../SectionPageNav";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import Rental from "./Rental";
import "./rent.css";

const categories = [
  { number: "01", title: "4×4 vehicles", copy: "Prepared Land Cruiser 100 and Lexus LX 470 for mountain passes, remote valleys and long road days.", image: "/journeys/25-days/central-asia-river-crossing.jpg", alt: "A 4×4 crossing a mountain river" },
  { number: "02", title: "Motorcycles", copy: "Motorcycles for riders who want more freedom on Kyrgyzstan’s mountain roads and open trails.", image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=85", alt: "Motorcycle on an open road" },
  { number: "03", title: "Hiking gear", copy: "Tents, sleeping systems, cooking equipment and the essentials for multi-day walks in the mountains.", image: "/field/ala-archa-camp.webp", alt: "Hiking tent in the mountains" },
];

export default async function RentPage({ params }: PageProps<"/[lang]/rent">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  if (lang !== "ru") return <Rental lang={lang} />;
  const translate = await getTranslator();
  return <main className="rent-page">
    <header className="rent-header"><Link className="brand" href="/"><SiteMark/></Link><Link href="/trips">{translate("← ALL ADVENTURES")}</Link></header>
    <section className="rent-hero" id="overview"><img src="/journeys/25-days/central-asia-river-road-4x4.jpg" alt={translate("A 4×4 on a narrow road beside a river")} /><div /><div className="rent-hero-copy"><p>{translate("KYRGYZSTAN RENT SERVICE")}</p><h1>{translate("Go your")}<br /><em>{translate("own way.")}</em></h1><span>{translate("Rent the vehicle or equipment that takes you further — then make the route your own.")}</span><LocalizedAnchor href="#request">{translate("ASK ABOUT AVAILABILITY ↗")}</LocalizedAnchor></div></section>
    <SectionPageNav label={translate("Rent service sections")} items={[{ href: "#overview", label: "Overview" }, { href: "#vehicles", label: "Vehicles" }, { href: "#motorcycles", label: "Motorcycles" }, { href: "#gear", label: "Hiking gear" }, { href: "#request", label: "Request" }]} />
    <section className="rent-intro"><p>{translate("WHAT WE RENT")}</p><h2>{translate("Everything for")}<br /><em>{translate("the road ahead.")}</em></h2><span>{translate("Whether you are planning a self-drive expedition, a motorcycle escape or a trek into the high country, we can help you start properly equipped.")}</span></section>
    <section className="rent-categories">{translate(categories.map((category) => <article id={category.title === "4×4 vehicles" ? "vehicles" : category.title === "Motorcycles" ? "motorcycles" : "gear"} key={category.title}><img src={category.image} alt={translate(category.alt)} loading="lazy" /><div><b>{translate(category.number)}</b><h3>{translate(category.title)}</h3><p>{translate(category.copy)}</p>
      {category.title === "Motorcycles" && <LocalizedAnchor href="/guides/kyrgyzstan-motorcycle-rental">
        Как арендовать мотоцикл в Бишкеке →
      </LocalizedAnchor>}
    </div></article>))}</section>
    <TripCallout
      id="request"
      eyebrow={translate("RENTAL REQUEST")}
      heading={[translate("Tell us what"), translate("you need.")].join(" ")}
      inquiry={<InquiryForm compact tour={translate("Rent service request")} />}
    >
      <p>{translate("Share your dates and the equipment you are looking for. We will send availability and a tailored rental offer.")} {translate("Price on request")} (KGS).</p>
    </TripCallout>
  </main>;
}
