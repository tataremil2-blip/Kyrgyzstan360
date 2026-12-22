"use client";

import { useState } from "react";
import type { JourneyMedia as JourneyMediaData } from "@/lib/journeys";
import type { Locale } from "@/lib/i18n";

type ClickToLoadProps = {
  title: string;
  sourceUrl: string;
  embedUrl: string;
  loadLabel: string;
  fallbackLabel: string;
};

function ClickToLoad({ title, sourceUrl, embedUrl, loadLabel, fallbackLabel }: ClickToLoadProps) {
  const [loaded, setLoaded] = useState(false);

  return <div className="journey-media-player">
    {loaded
      ? <iframe title={title} src={embedUrl} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
      : <div className="journey-media-placeholder"><p>{title}</p><button type="button" onClick={() => setLoaded(true)}>{loadLabel}</button><a href={sourceUrl} target="_blank" rel="noreferrer">{fallbackLabel}</a></div>}
  </div>;
}

function instagramEmbedUrl(url: string) {
  try {
    const parsed = new URL(url);
    return parsed.hostname.endsWith("instagram.com") && /^\/reel\/[A-Za-z0-9_-]+\/?$/.test(parsed.pathname)
      ? `${parsed.origin}${parsed.pathname.replace(/\/$/, "")}/embed`
      : null;
  } catch { return null; }
}

function youtubeEmbedUrl(url: string) {
  try {
    const parsed = new URL(url);
    const id = parsed.hostname === "youtu.be" ? parsed.pathname.slice(1) : parsed.searchParams.get("v");
    return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
  } catch { return null; }
}

export default function JourneyMedia({ media, lang }: { media?: JourneyMediaData; lang: Locale }) {
  const reels = media?.reels?.map((reel) => ({ ...reel, embedUrl: instagramEmbedUrl(reel.url) })).filter((reel) => reel.embedUrl) ?? [];
  const documentaryEmbed = media?.documentary ? youtubeEmbedUrl(media.documentary.url) : null;
  if (!reels.length && !documentaryEmbed) return null;

  const labels = lang === "fr" ? { reels: "Épisodes de voyage", documentary: "Documentaire du voyage", load: "Charger la vidéo", fallback: "Ouvrir sur le site source -" } : lang === "it" ? { reels: "Gli episodi di viaggio", documentary: "Viaggio documentario", load: "Caricamento video", fallback: "Aprire sul sito di origine  ⁇ " } : lang === "ru"
    ? { reels: "Эпизоды путешествия", documentary: "Фильм о путешествии", load: "Загрузить видео", fallback: "Открыть на сайте источника ↗" }
    : { reels: "Journey episodes", documentary: "Journey documentary", load: "Load video", fallback: "Open on the source site ↗" };

  return <section className="journey-media">
    <div className="journey-article-shell">
      {reels.length > 0 && <section aria-labelledby="journey-reels-heading"><h2 id="journey-reels-heading">{labels.reels}</h2><div className="journey-media-grid">
        {reels.map((reel) => <ClickToLoad key={reel.url} title={reel.title[lang]} sourceUrl={reel.url} embedUrl={reel.embedUrl!} loadLabel={labels.load} fallbackLabel={labels.fallback} />)}
      </div></section>}
      {documentaryEmbed && media?.documentary && <section aria-labelledby="journey-documentary-heading"><h2 id="journey-documentary-heading">{labels.documentary}</h2><ClickToLoad title={media.documentary.title[lang]} sourceUrl={media.documentary.url} embedUrl={documentaryEmbed} loadLabel={labels.load} fallbackLabel={labels.fallback} /></section>}
    </div>
  </section>;
}
