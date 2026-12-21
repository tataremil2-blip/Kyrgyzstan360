"use client";

import { LocalizedAnchor } from "@/app/LocalizedLink";
import { useLocale } from "@/app/LocaleProvider";

type Props = { onHomepage?: boolean; catalog?: boolean; guidebook?: boolean };

export default function HomeNavLinks({ onHomepage = false, catalog, guidebook }: Props) {
  const { locale } = useLocale();
  const ru = locale === "ru";
  const home = onHomepage ? "" : "/";
  return <>
    <LocalizedAnchor href={home + "#map"}>{ru ? "Карта" : "Map"}</LocalizedAnchor>
    <LocalizedAnchor href="/guide-book" aria-current={guidebook ? "page" : undefined}>{ru ? "Гайдбук" : "Guidebook"}</LocalizedAnchor>
    <LocalizedAnchor href="/tours" aria-current={catalog ? "page" : undefined}>{ru ? "Туры" : "Tours"}</LocalizedAnchor>
    <LocalizedAnchor href={home + "#how-it-works"}>{ru ? "Наши гости" : "Our guests"}</LocalizedAnchor>
    <LocalizedAnchor href={home + "#guides"}>{ru ? "Советы Эмиля" : "Emil’s tips"}</LocalizedAnchor>
    <LocalizedAnchor href="/about-emil">{ru ? "О нас" : "About"}</LocalizedAnchor>
  </>;
}
