import LanguageSwitcher from "@/app/LanguageSwitcher";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import type { Locale } from "@/lib/i18n";
import MobileNav from "./MobileNav";
import Messengers from "./Messengers";
import SiteMark from "./SiteMark";

export default function LandingHeader({ lang, catalog = false, guides = false, guidebook = false }: { lang: Locale; catalog?: boolean; guides?: boolean; guidebook?: boolean }) {
  const ru = lang === "ru";
  const home = catalog || guides ? "/" : "";
  const links = <>
    <LocalizedAnchor href={home + "#map"}>{ru ? "Карта" : "Map"}</LocalizedAnchor>
    <LocalizedAnchor href="/guide-book" aria-current={guidebook ? "page" : undefined}>{ru ? "Гайдбук" : "Guidebook"}</LocalizedAnchor>
    <LocalizedAnchor href="/tours" aria-current={catalog ? "page" : undefined}>{ru ? "Туры" : "Tours"}</LocalizedAnchor>
    <LocalizedAnchor href={home + "#styles"}>{ru ? "Впечатления" : "Experiences"}</LocalizedAnchor>
    <LocalizedAnchor href={home + "#how-it-works"}>{ru ? "Наши гости" : "Our guests"}</LocalizedAnchor>
    <LocalizedAnchor href={home + "#trips"}>{ru ? "Идеи" : "Ideas"}</LocalizedAnchor>
    <LocalizedAnchor href={home + "#why-travel-with-us"}>{ru ? "О нас" : "About"}</LocalizedAnchor>
  </>;
  const plan = ru ? "Спланировать поездку" : "Plan your trip";
  const planUrl = guides ? "/plan-your-trip" : "/plan-your-trip?from=/" + lang + (catalog ? "/tours" : "");
  return <header className="k360-header" id="top">
    <LocalizedAnchor className="k360-brand" href="/"><SiteMark /></LocalizedAnchor>
    <nav className="k360-desktop-nav" aria-label={ru ? "Главное меню" : "Main navigation"}>
      {links}
      <Messengers compact />
      <LanguageSwitcher inline />
      <LocalizedAnchor className="k360-header-cta" href={planUrl}>{plan}</LocalizedAnchor>
    </nav>
    <div className="k360-mobile-actions">
      <LanguageSwitcher inline />
      <MobileNav className="k360-mobile-menu">
        <nav aria-label={ru ? "Мобильное меню" : "Mobile navigation"}>
          {links}
          <Messengers />
          <LocalizedAnchor className="k360-mobile-menu-cta" href={planUrl}>{plan}</LocalizedAnchor>
        </nav>
      </MobileNav>
    </div>
  </header>;
}
