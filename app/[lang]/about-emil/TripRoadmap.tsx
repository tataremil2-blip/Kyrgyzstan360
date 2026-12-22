import { Fragment } from "react";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import type { Locale } from "@/lib/i18n";

const markers = {
  pin: <><path d="M20 10c0 5.4-8 12-8 12S4 15.4 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.7" /></>,
  send: <path d="m21 3-7 18-4-8-8-4 19-6Zm0 0L10 13" />,
  chat: <path d="M7 18H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-5 4v-4Zm0-9h10M7 13h6" />,
  wallet: <path d="M18 7V3L5 5a2.5 2.5 0 0 0-2 2.5V18a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2H4m17 4h-5a2.5 2.5 0 0 0 0 5h5" />,
  map: <path d="m2 6 7-3 6 3 7-3v15l-7 3-6-3-7 3V6Zm7-3v15m6-12v15" />,
  budget: <><rect x="4" y="2" width="16" height="20" rx="3" /><path d="M8 7h8m-8 5h.1m4 0h.1m4 0h.1m-8 5h.1m4 0h.1m4 0h.1" /></>,
  flag: <><path d="M5 22V3h15v12H5" /><path fill="currentColor" stroke="none" d="M5 3h5v6H5zm10 0h5v6h-5zm-5 6h5v6h-5z" /></>,
};

type Step = { marker: keyof typeof markers; title: string; text: string };
type Path = {
  id: string;
  title: string;
  steps: Step[];
  start: { href: string; label: string };
  more: { href: string; label: string };
};

export default function TripRoadmap({ lang }: { lang: Locale }) {
  const t = (en: string, ru: string, it = en, fr = en) => lang === "fr" ? fr : lang === "it" ? it : lang === "ru" ? ru : en;
  const plan = { href: "/plan-your-trip", label: t("Plan your trip", "Спланировать поездку", "Organizza il tuo viaggio", "Préparer mon voyage") };
  const map = { href: "/map", label: t("Explore the map", "Открыть карту", "Apri la mappa", "Explorez la carte") };
  const booking = { href: "/terms#payment", label: t("Booking and payment terms", "Условия бронирования и оплаты", "Condizioni di prenotazione e pagamento", "Conditions de réservation et de paiement") };
  const confirmation: Step[] = [
    {
      marker: "chat",
      title: t("Agree on the details", "Обсуждаем детали", "Definiamo i dettagli", "D’accord sur les détails"),
      text: t("I’ll contact you on WhatsApp, Telegram or by email. We’ll agree on the dates, itinerary and price.",
        "Я свяжусь с вами в WhatsApp, Telegram или по почте. Согласуем даты, программу и стоимость тура.", "Ti scriverò su WhatsApp, Telegram o via email. Concorderemo insieme le date, l’itinerario e il prezzo del tour.", "Vous serez contacté par téléphone ou par email sur WhatsApp. Nous sommes d’accord sur les dates, l’itinéraire et le prix."),
    },
    {
      marker: "wallet",
      title: t("Pay a 20% deposit", "Вносите 20%", "Versa un acconto del 20%", "Payer un dépôt de 20%"),
      text: t("Once we confirm the details in writing, I’ll explain how to pay the deposit. Online payments aren’t available yet.",
        "Когда согласуем всё письменно, я расскажу, как внести предоплату за тур. Онлайн-оплата пока недоступна.", "Dopo la conferma scritta ti spiegherò come versare l’acconto. I pagamenti online non sono ancora disponibili.", "Une fois que nous avons confirmé les détails par écrit, je vais expliquer comment payer le dépôt. Les paiements en ligne ne sont pas encore disponibles."),
    },
    {
      marker: "flag",
      title: t("Meet your guide", "Встречаем вас", "Incontra la tua guida", "Voici votre guide"),
      text: t("We’ll pick you up at the agreed meeting point on day one. Pay the remaining 80% before we set off.",
        "В первый день встречаем вас в условленном месте. Вы оплачиваете оставшиеся 80%, и мы отправляемся в путь.", "Il primo giorno verremo a prenderti nel luogo concordato. Prima di partire verserai il restante 80%.", "Nous vous prendrons au point de rencontre convenu le premier jour. Payer les 80% restants avant de partir."),
    },
  ];
  const paths: Path[] = [
    {
      id: "request",
      title: t("I know where I want to go", "Уже знаю, куда хочу", "So dove voglio andare", "Je sais où je veux aller."),
      steps: [
        {
          marker: "pin",
          title: t("Send your idea", "Заполняете заявку", "Raccontami il tuo viaggio", "Envoyez votre idée"),
          text: t("In the free “Plan your trip” form, tell me what you’d like to see, how many of you are travelling and for how long.",
            "В форме «Спланировать поездку» напишите, что хотите увидеть, сколько вас и на сколько дней приезжаете. Заявка бесплатна.", "Nel modulo «Organizza il tuo viaggio» indicami cosa vuoi vedere, il numero di partecipanti e quanti giorni hai a disposizione. La richiesta è gratuita.", "Dans le formulaire gratuit -Planifiez votre voyage, dites-moi ce que vous aimeriez voir, combien d’entre vous voyagez et pour combien de temps."),
        },
        ...confirmation,
      ],
      start: plan,
      more: booking,
    },
    {
      id: "explore",
      title: t("I’d like to pick stops on the map", "Хочу выбрать места на карте", "Voglio scegliere le tappe sulla mappa", "J’aimerais choisir des arrêts sur la carte"),
      steps: [
        {
          marker: "pin",
          title: t("Choose your stops", "Выбираете места", "Scegli le tappe", "Choisissez vos arrêts"),
          text: t("Explore the map and add at least two stops. Check the driving time and distance between them.",
            "Откройте карту, добавьте в маршрут хотя бы две точки и посмотрите расстояние и время в пути.", "Aggiungi almeno due tappe sulla mappa e controlla la distanza e il tempo di percorrenza fra una tappa e l’altra.", "Explorez la carte et ajoutez au moins deux arrêts. Vérifiez le temps de conduite et la distance entre eux."),
        },
        {
          marker: "send",
          title: t("Ask for an estimate", "Отправляете маршрут", "Chiedi un preventivo", "Demander une estimation"),
          text: t("Select “Ask Emil for a quote” and send the form. I’ll put together a day plan and an estimate.",
              "Нажмите «Узнать стоимость у Эмиля» и отправьте форму. Я составлю программу по дням и рассчитаю примерную стоимость.", "Seleziona «Chiedi un preventivo a Emil» e invia il modulo. Ti preparerò un programma giorno per giorno con una stima dei costi.", "Sélectionnez - -Ask Emil pour un devis et envoyez le formulaire. Je vais préparer un plan de jour et une estimation."),
        },
        ...confirmation,
      ],
      start: map,
      more: plan,
    },
    {
      id: "independent",
      title: t("I’ll travel independently", "Поеду самостоятельно", "Preferisco viaggiare in autonomia", "I.V. voyagent indépendamment"),
      steps: [
        {
          marker: "pin",
          title: t("Pick your stops", "Выбираете места", "Scegli le tappe", "Choisissez vos arrêts"),
          text: t("Open the map and choose your first stop, or start with a ready-made route.", "Откройте карту и выберите первую остановку или возьмите за основу готовый маршрут.", "Apri la mappa e scegli la prima tappa oppure parti da un itinerario già pronto.", "Ouvrez la carte et choisissez votre premier arrêt, ou commencez par un itinéraire prêt à l’emploi."),
        },
        {
          marker: "map",
          title: t("Plan each day", "Планируете по дням", "Organizza le giornate", "Planifier chaque jour"),
          text: t("Check driving distances and times. Allow extra time for mountain roads and walks.", "Сверьте расстояния и время в пути. Оставьте запас на горные дороги и прогулки.", "Controlla le distanze e i tempi di percorrenza. Lascia un po’ di tempo in più per le strade di montagna e le passeggiate.", "Vérifiez les distances et les temps de conduite. Laissez plus de temps pour les routes de montagne et les promenades."),
        },
        {
          marker: "budget",
          title: t("Choose where to stay", "Выбираете ночлег", "Decidi dove dormire", "Choisissez où séjourner"),
          text: t("Follow the Booking.com links in the itineraries to compare stays and prices.", "Откройте ссылки на Booking.com в программах туров и сравните варианты проживания и цены.", "Apri i link a Booking.com nel programma del viaggio per confrontare gli alloggi e le tariffe.", "Suivez les liens Booking.com dans les itinéraires pour comparer les séjours et les prix."),
        },
        {
          marker: "flag",
          title: t("Take the route with you", "Берёте маршрут с собой", "Porta con te l’itinerario", "Prenez le chemin avec vous"),
          text: t("Copy the route link and open each section in Google Maps before you set off.", "Сохраните ссылку на маршрут. Перед выездом откройте нужные участки в Google Maps.", "Salva il link all’itinerario. Prima di partire apri su Google Maps i tratti che ti interessano.", "Copiez le lien de route et ouvrez chaque section de Google Maps avant de partir."),
        },
      ],
      start: map,
      more: { href: "/guide-book", label: t("Explore the guidebook", "Посмотреть гайдбук", "Esplora la guida", "Explorez le guide") },
    },
  ];

  return (
    <section id="travel-options" className="about-options" aria-labelledby="travel-options-title">
      <h2 id="travel-options-title">{t("How would you like to travel?", "Как вы хотите путешествовать?", "Come vorresti viaggiare?", "Vous voulez voyager ?")}</h2>
      <fieldset className="about-paths">
        <legend className="sr-only">{t("Choose your starting point", "Выберите, с чего начать", "Scegli da dove cominciare", "Choisissez votre point de départ")}</legend>
        {paths.map(({ id, title, steps, start, more }, index) => (
          <Fragment key={id}>
            <input className="sr-only" type="radio" name="travel-path" id={id} defaultChecked={index === 0} aria-controls={id + "-steps"} />
            <label htmlFor={id} id={id + "-label"}>{title}</label>
            <div className="about-path" id={id + "-steps"} role="region" aria-labelledby={id + "-label"}>
              <ol>
                {steps.map((step, i) => (
                  <li key={step.title}>
                    <span className="about-marker" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"
                        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{markers[step.marker]}</svg>
                    </span>
                    {i < steps.length - 1 && <span className="about-arrow" aria-hidden="true" />}
                    <span className="about-stage">
                      {i === 0 ? t("Start", "Старт", "Inizio", "Démarrer") : i === steps.length - 1 ? t("Finish", "Финиш", "Ultimo passo", "Finition") : t("Step ", "Шаг ", "Passo ", "Étape ") + (i + 1)}
                    </span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </li>
                ))}
              </ol>
              <div className="about-path-links">
                <LocalizedAnchor className="k360-primary-button" href={start.href}>{start.label} →</LocalizedAnchor>
                <LocalizedAnchor className="about-link" href={more.href}>{more.label} →</LocalizedAnchor>
              </div>
            </div>
          </Fragment>
        ))}
      </fieldset>
    </section>
  );
}
