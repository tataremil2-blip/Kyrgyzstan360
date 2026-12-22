"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { JourneyArticleImage } from "@/lib/journeys";
import type { Locale } from "@/lib/i18n";
import "./journey-photo-album.css";

type JourneyPhotoAlbumProps = {
  heading: string;
  images: JourneyArticleImage[];
  locale: Locale;
  cover?: boolean;
  field?: boolean;
  /** Show one entry into a shared album from a day in the itinerary. */
  thumbnailIndex?: number;
};

export default function JourneyPhotoAlbum({ heading, images, locale, cover = false, field = false, thumbnailIndex }: JourneyPhotoAlbumProps) {
  const headingId = useId();
  const titleId = useId();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const returnFocusRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const copy = locale === "fr" ? { close: "Fermer l’album", previous: "Photo précédente", next: "Photo suivante", view: "Open photo" } : locale === "it" ? { close: "Chiudi album", previous: "Foto precedente", next: "La foto successiva", view: "Open photo" } : locale === "ru"
    ? { close: "Закрыть альбом", previous: "Предыдущая фотография", next: "Следующая фотография", view: "Открыть фотографию" }
    : { close: "Close album", previous: "Previous photo", next: "Next photo", view: "Open photo" };

  const close = () => {
    setSelectedIndex(null);
    requestAnimationFrame(() => returnFocusRef.current?.focus());
  };

  const move = useCallback((offset: number) => {
    setSelectedIndex((current) => current === null ? null : (current + offset + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, move]);

  if (images.length === 0) return null;
  const activeIndex = selectedIndex ?? 0;
  const selected = selectedIndex === null ? null : images[activeIndex];

  const singleThumb = thumbnailIndex !== undefined;
  const thumbs = singleThumb ? images.slice(thumbnailIndex, thumbnailIndex + 1) : cover ? images.slice(0, 3) : images;
  const wideGrid = field && images.length === 6;
  const albumClass = field ? "journey-photo-album field-album" : "journey-photo-album";
  const thumbnailSizes = (index: number) => {
    if (singleThumb) return "(max-width: 700px) 90vw, 520px";
    if (cover) return index === 0 ? "(max-width: 800px) 58vw, 360px" : "(max-width: 800px) 36vw, 240px";
    if (wideGrid) return "(max-width: 700px) 46vw, (max-width: 1200px) 32vw, 380px";
    if (field) return "(max-width: 700px) 46vw, (max-width: 1200px) 24vw, 283px";
    return "(max-width: 700px) 30vw, (max-width: 1050px) 22vw, 180px";
  };
  return <section className={singleThumb ? "album-day" : cover ? "journey-photo-album album-cover" : albumClass}
    aria-labelledby={singleThumb ? undefined : headingId} aria-label={singleThumb ? heading : undefined}>
    <div className="journey-article-shell">
      {!singleThumb && <h2 className={cover ? "journey-photo-album-sr-only" : undefined} id={headingId}>{heading}</h2>}
      <div className="journey-photo-album-grid" data-wide={wideGrid || undefined}>
        {thumbs.map((image, offset) => {
          const index = thumbnailIndex ?? offset;
          return <button key={image.src} type="button" className="journey-photo-album-thumb" aria-haspopup="dialog" aria-label={`${copy.view}: ${index + 1} / ${images.length}`} onClick={(event) => { returnFocusRef.current = event.currentTarget; setSelectedIndex(index); }}>
            <Image src={image.src} alt={image.alt[locale]} fill preload={cover && index === 0}
              style={{ objectPosition: image.thumbnailPosition }}
              sizes={thumbnailSizes(index)} />
            {cover && index === 2 && images.length > 3 && <span aria-hidden="true">+{images.length - 3}</span>}
          </button>;
        })}
      </div>
    </div>
    {selected && <div className="journey-photo-lightbox" role="presentation" onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
      <section className="journey-photo-lightbox-dialog" role="dialog" aria-modal="true" aria-labelledby={titleId} onClick={(event) => event.stopPropagation()} onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null; }} onTouchEnd={(event) => { const start = touchStartX.current; const end = event.changedTouches[0]?.clientX; touchStartX.current = null; if (start !== null && end !== undefined && Math.abs(end - start) > 48) move(end > start ? -1 : 1); }}>
        <h2 id={titleId} className="journey-photo-album-sr-only">{singleThumb ? selected.alt[locale] : heading}</h2>
        <button ref={closeButtonRef} type="button" className="journey-photo-lightbox-close" aria-label={copy.close} onClick={close}>×</button>
        <button type="button" className="journey-photo-lightbox-nav journey-photo-lightbox-nav--previous" aria-label={copy.previous} onClick={() => move(-1)}>‹</button>
        <figure>
          <div className="journey-photo-lightbox-image"><Image src={selected.src} alt={selected.alt[locale]} fill sizes="(max-width: 700px) 94vw, 88vw" loading="eager" /></div>
          <figcaption aria-live="polite">{singleThumb && <>{selected.alt[locale]} · </>}{activeIndex + 1} / {images.length}</figcaption>
        </figure>
        <button type="button" className="journey-photo-lightbox-nav journey-photo-lightbox-nav--next" aria-label={copy.next} onClick={() => move(1)}>›</button>
      </section>
    </div>}
  </section>;
}
