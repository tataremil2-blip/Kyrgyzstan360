import type { Locale } from "@/lib/i18n";
import styles from "./reading-links.module.css";

const topics = {
  snow: ["karakol-jyrgalan-skiing", "Каракол или Жыргалан?", "Karakol or Jyrgalan?"],
  budget: ["kyrgyzstan-road-trip-cost", "Бюджет поездки на 8 дней", "Budget for an 8-day road trip"],
  lake: ["kel-suu-kok-kiya", "Кёль-Суу и ночёвка в Кок-Кие", "Kel-Suu and a night in Kok-Kiya"],
  springs: ["altyn-arashan-from-karakol", "Алтын-Арашан из Каракола", "Altyn Arashan from Karakol"],
  length: ["central-asia-itinerary", "Как выбрать между 12 и 25 днями", "Choosing between 12 and 25 days"],
  seasons: ["best-time-to-visit-kyrgyzstan", "Когда ехать в Кыргызстан", "When to visit Kyrgyzstan"],
  songKul: ["song-kul-lake", "Ночёвка на Сон-Куле", "A night at Song-Kul"],
  week: ["kyrgyzstan-itinerary-7-or-10-days", "На машине за 7 или 10 дней", "7 or 10 days by car"],
} as const;

export default function ReadingLinks({lang, items}: {lang: Locale; items: (keyof typeof topics)[]}) {
  const ru = lang === "ru";
  const title = ru ? "Советы Эмиля" : "Emil’s travel tips";
  return <nav aria-label={title} className={styles.reading}>
    <a href={`/${lang}/guides`} className={styles.index}>{title}</a>
    {items.map(key => {
      const [slug, labelRu, labelEn] = topics[key];
      return <a key={key} href={`/${lang}/guides/${slug}`}>{ru ? labelRu : labelEn} <span aria-hidden="true">→</span></a>;
    })}
  </nav>;
}
