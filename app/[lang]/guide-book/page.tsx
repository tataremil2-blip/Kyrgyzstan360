import Image from "next/image";
import type { Metadata } from "next";
import Link from "@/app/LocalizedLink";
import { guideBookProduct, getGuideCheckoutUrl } from "./product";
import { guideCopy } from "./copy";
import "./guide-book.css";

type Props = { params: Promise<{ lang: string }> };

const samplePages = [
  "/guidebook-sample/contents.png",
  "/guidebook-sample/regions.png",
  "/guidebook-sample/itinerary.png",
] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const copy = guideCopy[lang === "ru" ? "ru" : "en"];
  return { title: `${guideBookProduct.name} | ${copy.label}`, description: copy.description };
}

export default async function GuideBookPage({ params }: Props) {
  const { lang } = await params;
  const copy = guideCopy[lang === "ru" ? "ru" : "en"];
  const checkoutUrl = getGuideCheckoutUrl();
  const { name, price } = guideBookProduct;

  return (
    <main className="guide-page">
      <header className="guide-header guide-container">
        <Link className="brand" href="/">KYRGYZSTAN<span>360</span></Link>
        <Link href="/">{copy.home}</Link>
      </header>
      <section className="guide-hero">
        <Image src="/guide-book-hiker-map.png" alt="" fill preload sizes="100vw" />
        <div className="guide-container guide-hero-copy">
          <p className="guide-label">{copy.label}</p>
          <h1>{name}</h1>
          <p className="guide-lead">{copy.description}</p>
          <div className="guide-actions">
            <a className="guide-cta" href="#purchase">{copy.action} · {price}</a>
            <a className="guide-sample-link" href="#sample">{copy.sampleAction}</a>
          </div>
        </div>
      </section>
      <section className="guide-container guide-story">
        <div>
          <h2>{copy.author}</h2>
          <p>{copy.bio}</p>
          <p>{copy.value}</p>
          <Link href="/about-emil">{copy.about}</Link>
        </div>
        <div className="guide-photo">
          <Image src="/founder-kyrgyzstan.jpg" alt={copy.portrait} fill sizes="(max-width: 760px) 100vw, 48vw" />
        </div>
      </section>
      <section className="guide-container guide-inside">
        <h2>{copy.inside}</h2>
        <ul className="guide-grid">
          {copy.contents.map(([title, description]) => (
            <li key={title}><h3>{title}</h3><p>{description}</p></li>
          ))}
        </ul>
      </section>
      <section className="guide-container guide-sample" id="sample" aria-labelledby="guide-sample-title">
        <h2 id="guide-sample-title">{copy.sampleTitle}</h2>
        <p>{copy.sampleIntro}</p>
        <ul className="guide-sample-grid">
          {samplePages.map((src, index) => {
            const [title, summary] = copy.samples[index];
            return (
              <li key={src}>
                <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`${copy.sampleOpen} ${title}`}>
                  <div className="guide-sample-image">
                    <Image src={src} alt="" width={778} height={1100} sizes="(max-width: 760px) calc(100vw - 34px), 380px" />
                  </div>
                  <h3>{title} <span aria-hidden="true">↗</span></h3>
                </a>
                <p>{summary}</p>
              </li>
            );
          })}
        </ul>
        <a className="guide-cta" href="#purchase">{copy.action} · {price}</a>
      </section>
      <section className="guide-support">
        <div className="guide-container">
          <h2>{copy.support}</h2>
          <p>{copy.whatsapp}</p>
        </div>
      </section>
      <section className="guide-container guide-purchase" id="purchase">
        <div>
          <h2>{copy.deliveryTitle}</h2>
          <p>{copy.delivery}</p>
          <p>{copy.language}</p>
        </div>
        <div className="guide-product">
          <h3>{name}</h3>
          <p>{copy.format}</p>
          <strong>{price} USD</strong>
          {checkoutUrl ? (
            <a className="guide-cta" href={checkoutUrl} rel="noreferrer">{copy.buy}</a>
          ) : (
            <p className="guide-status">{copy.unavailable}</p>
          )}
        </div>
      </section>
    </main>
  );
}
