import type { Locale } from "@/lib/i18n";
import styles from "./field-clips.module.css";

export type FieldClip = { id: string; ru: string; en: string; fr: string; it: string; portrait?: boolean };

export default function FieldClips({ lang, clips, title }: {
  lang: Locale;
  clips: readonly FieldClip[];
  title: string;
}) {
  if (!clips.length) return null;
  const silent = lang === "fr" ? "Pas de son" : lang === "it" ? "Senza audio" : lang === "ru" ? "Без звука" : "No sound";

  return (
    <section className={styles.gallery} aria-label={title}>
      <div className={styles.heading}>
        <h2>{title}</h2>
        <span className={styles.silent}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11 4 5.5 9H2v6h3.5l5.5 5ZM16 9l6 6m0-6-6 6" />
          </svg>
          {silent}
        </span>
      </div>
      <div className={styles.clips}>
        {clips.map(clip => (
          <figure key={clip.id} className={clip.portrait ? styles.portrait : styles.landscape}>
            <video controls muted playsInline preload="none" poster={`/field/${clip.id}-poster.webp`}
              aria-label={`${clip[lang]} · ${silent}`}>
              <source src={`/field/${clip.id}.mp4`} type="video/mp4" />
              <a href={`/field/${clip.id}.mp4`}>{lang === "fr" ? "Ouvrir la vidéo" : lang === "it" ? "Apri il video" : lang === "ru" ? "Открыть видео" : "Open video"}</a>
            </video>
            <figcaption>{clip[lang]}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
