"use client";

import { LocalizedAnchor } from "@/app/LocalizedLink";
import { useLocale } from "@/app/LocaleProvider";

type Props = { onHomepage?: boolean; catalog?: boolean; guidebook?: boolean };

export default function HomeNavLinks({ onHomepage = false, catalog, guidebook }: Props) {
  const { locale } = useLocale();
  const ru = locale === "ru";
  const home = onHomepage ? "" : "/";
  return <>
    <LocalizedAnchor href={home + "#map"}>{locale === "fr" ? "Carte" : locale === "it" ? "Mappa" : ru ? "Карта" : "Map"}</LocalizedAnchor>
    <LocalizedAnchor href="/guide-book" aria-current={guidebook ? "page" : undefined}>{locale === "fr" ? "Guide" : locale === "it" ? "Guida" : ru ? "Гайдбук" : "Guidebook"}</LocalizedAnchor>
    <LocalizedAnchor href="/tours" aria-current={catalog ? "page" : undefined}>{locale === "fr" ? "Circuits" : locale === "it" ? "Tour" : ru ? "Туры" : "Tours"}</LocalizedAnchor>
    <LocalizedAnchor href={home + "#how-it-works"}>{locale === "fr" ? "Nos voyageurs" : locale === "it" ? "I nostri ospiti" : ru ? "Наши гости" : "Our guests"}</LocalizedAnchor>
    <LocalizedAnchor href={home + "#guides"}>{locale === "fr" ? "Conseils d’Emil" : locale === "it" ? "Consigli di Emil" : ru ? "Советы Эмиля" : "Emil’s tips"}</LocalizedAnchor>
    <LocalizedAnchor href="/about-emil">{locale === "fr" ? "À propos" : locale === "it" ? "Chi siamo" : ru ? "О нас" : "About"}</LocalizedAnchor>
  </>;
}
