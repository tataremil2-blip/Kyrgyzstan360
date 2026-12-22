import SiteMark from "@/app/[lang]/SiteMark";
import { pageSchema } from "@/lib/seo";
import SeoJsonLd from "../SeoJsonLd";
import JourneySection from "./JourneySection";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import Link from "@/app/LocalizedLink";
import LanguageSwitcher from "@/app/LanguageSwitcher";
import MobileNav from "@/app/[lang]/MobileNav";
import HomeNavLinks from "@/app/[lang]/HomeNavLinks";
import "../phase4-home.css";

export default async function JourneysPage({ params }: PageProps<"/[lang]/journeys">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const plan = lang === "fr" ? "Préparer mon voyage" : lang === "it" ? "Organizza il viaggio" : lang === "ru" ? "Спланировать поездку" : "Plan your trip";
  return <main className="journeys-page">
    <SeoJsonLd data={pageSchema(lang, "/journeys")} />
    <header className="k360-header journeys-site-header">
      <Link className="k360-brand" href="/"><SiteMark/></Link>
      <nav className="k360-desktop-nav" aria-label="Primary navigation"><HomeNavLinks /><LanguageSwitcher inline /><Link className="k360-header-cta" href="/plan-your-trip">{plan}</Link></nav>
      <div className="k360-mobile-actions"><LanguageSwitcher inline /><MobileNav className="k360-mobile-menu"><nav aria-label="Mobile navigation"><HomeNavLinks /><Link className="k360-mobile-menu-cta" href="/plan-your-trip">{plan}</Link></nav></MobileNav></div>
    </header>
    <JourneySection archive />
  </main>;
}
