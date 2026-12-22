import type { Locale } from "@/lib/i18n";
import styles from "./reading-links.module.css";

const topics = {
  snow: ["karakol-jyrgalan-skiing", "Каракол или Жыргалан?", "Karakol or Jyrgalan?", "Karakol o Jyrgalan?"],
  budget: ["kyrgyzstan-road-trip-cost", "Бюджет поездки на 8 дней", "Budget for an 8-day road trip", "Quanto costa un viaggio di 8 giorni in auto"],
  lake: ["kel-suu-kok-kiya", "Кёль-Суу и ночёвка в Кок-Кие", "Kel-Suu and a night in Kok-Kiya", "Kel-Suu e una notte a Kok-Kiya"],
  springs: ["altyn-arashan-from-karakol", "Алтын-Арашан из Каракола", "Altyn Arashan from Karakol", "Da Karakol ad Altyn Arashan"],
  length: ["central-asia-itinerary", "Как выбрать между 12 и 25 днями", "Choosing between 12 and 25 days", "Viaggio di 12 o 25 giorni?"],
  seasons: ["best-time-to-visit-kyrgyzstan", "Когда ехать в Кыргызстан", "When to visit Kyrgyzstan", "Quando andare in Kirghizistan"],
  songKul: ["song-kul-lake", "Ночёвка на Сон-Куле", "A night at Song-Kul", "Una notte a Song-Kul"],
  week: ["kyrgyzstan-itinerary-7-or-10-days", "На машине за 7 или 10 дней", "7 or 10 days by car", "7 o 10 giorni in auto"],
} as const;

export default function ReadingLinks({lang, items}: {lang: Locale; items: (keyof typeof topics)[]}) {
  const ru = lang === "ru";
  const title = lang === "it" ? "Consigli di viaggio di Emil" : ru ? "Советы Эмиля" : "Emil’s travel tips";
  return <nav aria-label={title} className={styles.reading}>
    <a href={`/${lang}/guides`} className={styles.index}>{title}</a>
    {items.map(key => {
      const [slug, labelRu, labelEn, labelIt] = topics[key];
      return <a key={key} href={`/${lang}/guides/${slug}`}>{lang === "it" ? labelIt : ru ? labelRu : labelEn} <span aria-hidden="true">→</span></a>;
    })}
  </nav>;
}
