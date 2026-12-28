import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import styles from "./emil-contact.module.css";

const copy = {
  ru: {
    name: "Эмиль Закиров", role: "Местный гид и основатель Kyrgyzstan360",
    tour: "Помогу выбрать даты и подскажу, что входит в стоимость.",
    rental: "Подскажу, какая машина подойдёт для вашего маршрута.",
    route: "Помогу распределить остановки по дням и оценить время в дороге.",
    form: "Удобнее обсудить поездку лично? Напишите мне без заполнения формы.",
    guests: "Поездки с гостями", chat: "Написать Эмилю в WhatsApp",
    greeting: "Здравствуйте, Эмиль! Хочу уточнить детали.", general: "Здравствуйте, Эмиль! Поможете спланировать поездку по Кыргызстану?",
  },
  en: {
    name: "Emil Zakirov", role: "Local guide and founder of Kyrgyzstan360",
    tour: "I can help you pick dates and explain what’s included.",
    rental: "Tell me your route and I’ll help you choose a vehicle.",
    route: "I can help you plan daily stops and estimate driving times.",
    form: "Prefer to chat? Message me directly without filling in the form.",
    guests: "Trips with guests", chat: "Chat with Emil on WhatsApp",
    greeting: "Hi Emil! Could you tell me more about this?", general: "Hi Emil! Could you help me plan a trip to Kyrgyzstan?",
  },
  fr: {
    name: "Emil Zakirov", role: "Guide local et fondateur de Kyrgyzstan360",
    tour: "Je vous aide à choisir vos dates et vous précise ce qui est inclus.",
    rental: "Décrivez-moi votre itinéraire et je vous aiderai à choisir un véhicule.",
    route: "Je vous aide à prévoir les étapes et les temps de trajet.",
    form: "Vous préférez discuter ? Écrivez-moi directement sans remplir le formulaire.",
    guests: "Avec mes voyageurs", chat: "Écrire à Emil sur WhatsApp",
    greeting: "Bonjour Emil, pourriez-vous me donner plus de détails ?", general: "Bonjour Emil, pourriez-vous m’aider à préparer mon voyage au Kirghizistan ?",
  },
  it: {
    name: "Emil Zakirov", role: "Guida locale e fondatore di Kyrgyzstan360",
    tour: "Ti aiuto a scegliere le date e ti spiego cosa è incluso.",
    rental: "Raccontami il tuo itinerario e ti aiuterò a scegliere il veicolo.",
    route: "Ti aiuto a pianificare le tappe e a stimare i tempi di guida.",
    form: "Preferisci parlarne con me? Scrivimi senza compilare il modulo.",
    guests: "Viaggi con gli ospiti", chat: "Scrivi a Emil su WhatsApp",
    greeting: "Ciao Emil! Puoi darmi qualche dettaglio in più?", general: "Ciao Emil! Mi aiuti a organizzare un viaggio in Kirghizistan?",
  },
} as const;

type Props = {
  lang: Locale;
  placement: "tour" | "rental" | "route" | "form";
  /** A localized public catalogue title, never form input or a raw query string. */
  subject?: string;
};

export default function EmilContact({ lang, placement, subject }: Props) {
  const t = copy[lang];
  const text = subject ? t.greeting + "\n" + subject : t.general;
  return <aside className={styles.contact} data-location={placement} aria-label={t.name}>
    <div className={styles.panel}>
      <span className={styles.photo}>
        <Image src="/field/emil-in-the-mountains.webp" width={590} height={956} sizes="180px" alt="" />
      </span>
      <div className={styles.person}>
        <a href={`/${lang}/about-emil`}>{t.name}</a>
        <span>{t.role}</span>
      </div>
      <p className={styles.note}>{t[placement]}</p>
      <a className={styles.chat} data-contact-placement={placement}
        href={"https://wa.me/996557444225?text=" + encodeURIComponent(text)}
        target="_blank" rel="noopener noreferrer">
        <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
          <path d="M4 17a9.5 9.5 0 1 1 3 3l-5 1Z" />
          <path fill="currentColor" stroke="none" d="M8 7q1-1 2 2l.4 1-1 1q1 2 4 3l1-1q1-1 3 1l.5.7q-.5 3-4 2Q7 14 7 9Z" />
        </svg>
        {t.chat}
      </a>
      <div className={styles.links}>
        <a href={`/${lang}/journeys`}>{t.guests}</a>
        <a href="https://www.instagram.com/zakirov_emil_trvl" target="_blank" rel="noopener noreferrer">Instagram <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </aside>;
}
