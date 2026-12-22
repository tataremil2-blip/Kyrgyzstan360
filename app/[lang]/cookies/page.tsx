import { getTranslator } from "@/lib/server-translations";
import LegalLayout from "../legal/LegalLayout";
import CookieSettings from "./CookieSettings";
import "./cookie-settings.css";

const sections = [
  ["Trip planner draft", "The planner stores your travel preferences locally under kyrgyzstan360-trip-draft-v1 until you clear them or your browser storage. Contact details are not saved in this draft."],
  ["Language preference", "The k360-language cookie remembers your selected website language for up to one year. It is used only for this preference."],
  ["What this website uses", "Kyrgyzstan360 uses browser local storage for consent and small on-site experience preferences."],
  ["Experience preferences", "The home page may store kyrgyzstan360-winter-promo-dismissed-at for 24 hours when the Winter 2026/27 promotional window is dismissed. A session-only marker, kyrgyzstan360-winter-promo-cta-clicked, avoids showing the promotion again after its CTA is selected."],
  ["Third-party media", "The winter page includes YouTube videos using YouTube's privacy-enhanced youtube-nocookie.com embed. Interacting with embedded media is also subject to the provider's own policies."],
  ["Your choice", "Accepting or rejecting optional cookies is recorded locally in your browser. Rejecting optional cookies does not affect core website functionality. You can reset your choice below at any time."],
] as const;

export default async function CookiePolicyPage({ params }: PageProps<"/[lang]/cookies">) {
  const ru = (await params).lang === "ru";
  const optional = ru
    ? "После согласия Google Analytics 4 может использовать аналитические cookies, чтобы учитывать просмотры, источники визитов и принятые заявки. Отдельное согласие позволяет связать визит и заявку с переходом из рекламы по идентификатору клика Google. В аналитику не передаются имя, email, телефон и текст заявки. Решение можно сбросить ниже."
    : "With your consent, Google Analytics 4 may use analytics cookies to measure visits, traffic sources and accepted requests. A separate opt-in allows us to attribute visits and requests to Google ad clicks. We never send names, email addresses, phone numbers or request text to Analytics. You can reset your choice below.";
  const translate = await getTranslator();
  return <LegalLayout eyebrow={translate("KYRGYZSTAN360 · LEGAL")} title={translate("Cookie")} accent={translate("policy")} intro={translate("A clear explanation of the cookies and local browser storage currently used by this website.")}>
    <section className="legal-content legal-document">
      {translate(sections.map(([title, content], index) => <article key={title}><span>0{translate(index + 1)}</span><div><h2>{translate(title)}</h2><p>{translate(content)}</p></div></article>))}
      <article><div><h2>{ru ? "Окно с мини-гидом" : "Mini-guide offer"}</h2>
        <p>{ru
          ? "Чтобы показать подарок только один раз, сайт сохраняет в браузере отметку kyrgyzstan360-mini-guide-seen-v1. Она не содержит email и остаётся до очистки данных сайта. Кнопка получения PDF доступна в любое время."
          : "We store the flag kyrgyzstan360-mini-guide-seen-v1 in your browser to show the gift just once. It contains no email address and lasts until you clear site data. You can still request the PDF using the button."}</p>
      </div></article>
      <article><div><h2>{ru ? "Аналитика" : "Analytics"}</h2><p>{optional}</p></div></article>
      <article><div><h2>{ru ? "Вход и сохранённые поездки" : "Sign-in and saved trips"}</h2>
        <p>{ru
          ? "Защищённый файл cookie нужен для входа в кабинет и действует до 30 дней или до выхода. В этом браузере остаются ваши маршруты, избранное и сметы. Очистка данных сайта удалит эти копии. Перед очисткой скачайте нужные PDF."
          : "A secure cookie keeps you signed in for up to 30 days or until you sign out. Your routes, favourites and estimates stay in this browser. Clearing site data deletes these local copies. Download your PDFs first."}</p>
      </div></article>
      <article><div><h2>{ru?"Статус заказа":"Order status"}</h2>
        <p>{ru?"После перехода к оплате PDF защищённый cookie __Host-k360-order хранит номер заказа до 24 часов для проверки статуса. Он не содержит реквизитов карты.":"When you proceed to PDF checkout, the secure __Host-k360-order cookie holds the order reference for up to 24 hours to check payment status. It contains no card details."}</p>
      </div></article>
      <CookieSettings />
    </section>
  </LegalLayout>;
}
