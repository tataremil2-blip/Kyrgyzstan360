"use client";

import { LocalizedAnchor } from "@/app/LocalizedLink";
import { useTranslator } from "@/app/LocaleProvider";

const sections = [
  ["Experiences", "styles"],
  ["Travel programs", "tours"],
  ["Our Guests", "how-it-works"],
  ["Why travel with us", "why-travel-with-us"],
] as const;

export default function HomeNavLinks({ onHomepage = false }: { onHomepage?: boolean }) {
  const t = useTranslator();
  return sections.map(([label, id]) => (
    <LocalizedAnchor key={id} href={id==="tours" ? "/tours" : `${onHomepage ? "" : "/"}#${id}`}>{t(label)}</LocalizedAnchor>
  ));
}
