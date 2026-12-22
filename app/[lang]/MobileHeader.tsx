"use client";

import SiteMark from "@/app/[lang]/SiteMark";
import Link from "@/app/LocalizedLink";
import LanguageSwitcher from "@/app/LanguageSwitcher";
import { stripLocale } from "@/lib/i18n";
import { usePathname } from "next/navigation";
import HomeNavLinks from "./HomeNavLinks";
import { useLocale, useTranslator } from "@/app/LocaleProvider";
import MobileNav from "./MobileNav";
import "./mobile-header.css";

export default function MobileHeader() {
  const t = useTranslator();
  const { locale } = useLocale();
  const pathname = stripLocale(usePathname());
  if (pathname === "/") return null;
  return (
    <header className="mobile-site-header">
      <Link className="mobile-site-brand" href="/" aria-label={locale === "fr" ? "Kyrgyzstan360 chez soi" : locale === "it" ? "Pagina iniziale di Kyrgyzstan360" : t("Kyrgyzstan360 home")}><SiteMark/></Link>
      <LanguageSwitcher inline />
      <MobileNav className="mobile-menu">
        <div className="mobile-menu-panel">
          <nav aria-label={t("Mobile navigation")}>
            <HomeNavLinks />
            <LanguageSwitcher inline />

            <Link className="mobile-menu-cta" href="/plan-your-trip" data-build-adventure>{locale === "fr" ? "Construisez votre aventure" : locale === "it" ? "Organizza il viaggio" : t("Build Your Adventure")}</Link>
          </nav>
        </div>
      </MobileNav>
    </header>
  );
}
