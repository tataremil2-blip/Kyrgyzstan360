import LanguageSwitcher from "@/app/LanguageSwitcher";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import type { Locale } from "@/lib/i18n";
import HomeNavLinks from "./HomeNavLinks";
import MobileNav from "./MobileNav";
import Messengers from "./Messengers";
import SiteMark from "./SiteMark";

export default function LandingHeader({ lang, catalog = false, guides = false, guidebook = false }: { lang: Locale; catalog?: boolean; guides?: boolean; guidebook?: boolean }) {
  const ru = lang === "ru";
  const links = <HomeNavLinks onHomepage={!catalog && !guides && !guidebook} catalog={catalog} guidebook={guidebook} />;
  const plan = lang === "fr" ? "Préparer mon voyage" : lang === "it" ? "Organizza il viaggio" : ru ? "Спланировать поездку" : "Plan your trip";
  const planUrl = guides ? "/plan-your-trip" : "/plan-your-trip?from=/" + lang + (catalog ? "/tours" : "");
  return <header className="k360-header" id="top">
    <LocalizedAnchor className="k360-brand" href="/"><SiteMark /></LocalizedAnchor>
    <nav className="k360-desktop-nav" aria-label={lang === "fr" ? "Navigation principale" : lang === "it" ? "Menu principale" : ru ? "Главное меню" : "Main navigation"}>
      {links}
      <Messengers compact />
      <LanguageSwitcher inline />
      <LocalizedAnchor className="k360-header-cta" href={planUrl}>{plan}</LocalizedAnchor>
    </nav>
    <div className="k360-mobile-actions">
      <LanguageSwitcher inline />
      <MobileNav className="k360-mobile-menu">
        <nav aria-label={lang === "fr" ? "Navigation mobile" : lang === "it" ? "Menu mobile" : ru ? "Мобильное меню" : "Mobile navigation"}>
          {links}
          <Messengers />
          <LocalizedAnchor className="k360-mobile-menu-cta" href={planUrl}>{plan}</LocalizedAnchor>
        </nav>
      </MobileNav>
    </div>
  </header>;
}
