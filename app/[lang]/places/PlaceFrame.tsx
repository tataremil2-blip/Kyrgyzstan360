import type { ReactNode } from "react";
import Image from "next/image";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import type { Locale } from "@/lib/i18n";
import type { PlaceSlug } from "@/lib/place-slugs";
import { placeInfo } from "@/lib/places/catalog";
import { pageSchema } from "@/lib/seo";
import LandingHeader from "../LandingHeader";
import SeoJsonLd from "../SeoJsonLd";
import { labels } from "./labels";
import "../phase4-home.css";
import "../landing.css";
import "./places.css";

export function PlaceFrame({ lang, slug, children }: { lang: Locale; slug?: PlaceSlug; children: ReactNode }) {
  const l = labels[lang];
  return <main className="k360-home k360-landing place-page">
    <SeoJsonLd data={pageSchema(lang, slug ? "/places/" + slug : "/places")} />
    <LandingHeader lang={lang} guides />
    <div className="k360-container">
      <nav className="place-path" aria-label={l.crumbs}>
        <LocalizedAnchor href="/">{l.home}</LocalizedAnchor>
        <span aria-hidden="true">/</span>
        {slug ? <LocalizedAnchor href="/places">{l.places}</LocalizedAnchor> : <span aria-current="page">{l.places}</span>}
      </nav>
      {children}
    </div>
  </main>;
}

export function PlacePhoto({ lang, slug, detail = false, preload = false }: {
  lang: Locale; slug: PlaceSlug; detail?: boolean; preload?: boolean;
}) {
  const { image, alt, position, credit } = placeInfo[slug];
  return <figure className="place-photo">
    <div>
      <Image fill src={image} alt={alt[lang]} style={{ objectPosition: position }} preload={preload}
        sizes={detail ? "(max-width: 820px) 100vw, 570px" : "(max-width: 680px) 100vw, (max-width: 980px) 48vw, (max-width: 1149px) 33vw, 225px"} />
    </div>
    {credit && <figcaption>
      <a href={credit.url} target="_blank" rel="noopener noreferrer">{credit.name}</a>
      {" · "}<a href={credit.terms} target="_blank" rel="noopener noreferrer">{credit.license}</a>
    </figcaption>}
  </figure>;
}
