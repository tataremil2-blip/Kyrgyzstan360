import { siteOrigin, siteSchema } from "@/lib/seo";
import SeoJsonLd from "./SeoJsonLd";
import { createTranslator } from "@/lib/translate";
import { notFound } from "next/navigation";
import { isLocale, locales, dictionaries } from "@/lib/i18n";
import { LocaleProvider } from "@/app/LocaleProvider";
import LanguageSwitcher from "@/app/LanguageSwitcher";
import type { Metadata } from "next";
import { Suspense } from "react";
import PublicAnalytics from "./PublicAnalytics";
import "./globals.css";
import "./design-system.css";
import "./map-style.css";
import "./typography.css";
import "./page-layout.css";
import "./cookie-mobile-overrides.css";
import BackButton from "./BackButton";
import CookieConsent from "./CookieConsent";
import MobileHeader from "./MobileHeader";
import PublicFooter from "./PublicFooter";
import { Analytics } from "@vercel/analytics/next";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return { metadataBase: new URL(siteOrigin), title: createTranslator(lang)("Kyrgyzstan360 — Wild, your way"), description: dictionaries[lang].description, ...(process.env.VERCEL_ENV === "preview" ? { robots: { index: false, follow: false } } : {}) };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <SeoJsonLd data={siteSchema()} />
        <LocaleProvider locale={lang}>
          <LanguageSwitcher />
          <MobileHeader />
          {children}
          <PublicFooter lang={lang} />
          <BackButton />
          <CookieConsent />
          <Suspense fallback={null}><PublicAnalytics /></Suspense>
        </LocaleProvider>
        <Analytics />
      </body>
    </html>
  );
}
