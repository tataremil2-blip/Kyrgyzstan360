import Image from "next/image";
import { notFound } from "next/navigation";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import { eastClips, tourClips, winterClips } from "@/lib/field-clips";
import { isLocale } from "@/lib/i18n";
import { isPlaceSlug, placeSlugs } from "@/lib/place-slugs";
import { placeCopy, placeInfo, regions } from "@/lib/places/catalog";
import { metadataFor } from "@/lib/seo";
import { findGuide } from "@/lib/travel-guides";
import { labels } from "../labels";
import LakeChoice from "../LakeChoice";
import { PlaceFrame, PlacePhoto } from "../PlaceFrame";

type Props = PageProps<"/[lang]/places/[slug]">;

export function generateStaticParams() {
  return placeSlugs.map(slug => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !isPlaceSlug(slug)) notFound();
  return metadataFor(lang, "/places/" + slug);
}

export default async function Place({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !isPlaceSlug(slug)) notFound();
  const p = placeCopy[slug][lang];
  const info = placeInfo[slug];
  const l = labels[lang];
  const area = regions.find(region => region.places.some(id => id === slug))!;
  const clip = info.clip && [...tourClips, ...eastClips, ...winterClips].find(c => c.id === info.clip);
  const guide = findGuide(info.guide)![lang];
  const enquiry = new URLSearchParams({ from: "/" + lang + "/places/" + slug, trip: l.request + " · " + p.name });
  const gear = ["ala-kul", "ala-archa", "altyn-arashan", "alay-valley", "jyrgalan"].includes(slug);
  const winter = ["enilchek", "karakol", "jyrgalan"].includes(slug);
  const links = [
    { href: info.tour, label: l.tour, name: info.tourLabel[lang] },
    { href: "/guides/" + info.guide, label: l.guide, name: guide.title },
    ...(slug === "kel-suu" ? [] : [{ href: "/places/" + info.nearby, label: l.next, name: placeCopy[info.nearby][lang].name }]),
    ...(winter ? [{ href: "/experiences/skiing-freeride", label: l.winter, name: l.winterTours }] : []),
  ];
  return <PlaceFrame lang={lang} slug={slug}>
    <article>
      <header className="place-hero">
        <div>
          <LocalizedAnchor className="place-kicker" href={"/places#" + area.id}>{area.name[lang]}</LocalizedAnchor>
          <h1>{p.name}</h1>
          <p>{p.intro}</p>
          {slug === "tash-rabat" && <a className="place-notice" href="https://24.kg/article/384362" target="_blank" rel="noopener noreferrer">{l.notice} ↗</a>}
          <dl className="place-facts">
            <div><dt>{l.base}</dt><dd>{p.base}</dd></div>
            <div><dt>{l.season}</dt><dd>{p.season}</dd></div>
            <div><dt>{l.duration}</dt><dd>{p.duration}</dd></div>
          </dl>
          <div className="place-actions">
            <LocalizedAnchor className="k360-primary-button" href={info.map}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3zM9 2v17m6-14v17" />
              </svg>
              {info.mapLabel?.[lang] ?? l.map}
            </LocalizedAnchor>
            <LocalizedAnchor data-build-adventure className="k360-text-link" href={"/plan-your-trip?" + enquiry + "#trip-form"}>{l.enquire} →</LocalizedAnchor>
          </div>
        </div>
        <PlacePhoto slug={slug} lang={lang} detail preload />
      </header>
      <div className="place-body">
        <div className="place-story">
          <h2>{p.highlight}</h2>
          <p>{p.story}</p>
          <h2>{l.route}</h2>
          <p>{p.access}</p>
          <h2>{l.plans}</h2>
          <p>{p.plan}</p>
          <aside className="place-advice">
            <Image width={54} height={54} src="/field/emil-in-the-mountains.webp" alt="" />
            <div><h3>{l.advice}</h3><p>{p.tip}</p></div>
          </aside>
          <details><summary>{p.question}</summary><p>{p.answer}</p></details>
          {(slug === "song-kul" || slug === "kel-suu") && <LakeChoice lang={lang} slug={slug} />}
        </div>
        <aside className="place-extra">
          {clip && <figure className="place-clip">
            <video controls muted playsInline preload="none" poster={"/field/" + clip.id + "-poster.webp"}
              src={"/field/" + clip.id + ".mp4"} aria-label={clip[lang] + " · " + l.silent} />
            <figcaption><strong>{clip[lang]}</strong>{l.video} · {l.silent}</figcaption>
          </figure>}
          {slug === "enilchek" && <a className="place-notice" href="https://www.instagram.com/zakirov_emil_trvl/reel/DVOHJUniCGo/" target="_blank" rel="noopener noreferrer">{l.reel} ↗</a>}
          <nav className="place-onward" aria-label={l.onward}>
            <h2>{l.onward}</h2>
            {links.map(link => <LocalizedAnchor key={link.href} href={link.href}>
              <small>{link.label}</small>{link.name} <span aria-hidden="true">→</span>
            </LocalizedAnchor>)}
            <div className="place-more">
              <LocalizedAnchor href="/places">{l.all} →</LocalizedAnchor>
              {slug !== "kel-suu" && slug !== "tash-rabat" && <LocalizedAnchor href={gear ? "/rent/camping-gear" : "/rent"}>{gear ? l.gear : l.rent} →</LocalizedAnchor>}
            </div>
          </nav>
        </aside>
      </div>
    </article>
  </PlaceFrame>;
}
