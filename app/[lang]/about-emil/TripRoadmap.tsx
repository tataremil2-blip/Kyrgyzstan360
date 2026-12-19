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

export default function TripRoadmap({ lang, enabled, active }: { lang: Locale; enabled: boolean; active: boolean }) {
  const t = (en: string, ru: string) => lang === "ru" ? ru : en;
  const plan = { href: "/plan-your-trip", label: t("Plan your trip", "Спланировать поездку") };
  const map = { href: "/map", label: t("Explore the map", "Открыть карту") };
  const booking = { href: "/terms#payment", label: t("Booking and payment terms", "Условия бронирования и оплаты") };
  const confirmation: Step[] = [
    {
      marker: "chat",
      title: t("Agree on the details", "Обсуждаем детали"),
      text: t("I’ll contact you on WhatsApp, Telegram or by email. We’ll agree on the dates, itinerary and price.",
        "Я свяжусь с вами в WhatsApp, Telegram или по почте. Согласуем даты, программу и стоимость тура."),
    },
    {
      marker: "wallet",
      title: t("Pay a 20% deposit", "Вносите 20%"),
      text: t("Once we confirm the details in writing, I’ll explain how to pay the deposit. Online payments aren’t available yet.",
        "Когда согласуем всё письменно, я расскажу, как внести предоплату за тур. Онлайн-оплата пока недоступна."),
    },
    {
      marker: "flag",
      title: t("Meet your guide", "Встречаем вас"),
      text: t("We’ll pick you up at the agreed meeting point on day one. Pay the remaining 80% before we set off.",
        "В первый день встречаем вас в условленном месте. Вы оплачиваете оставшиеся 80%, и мы отправляемся в путь."),
    },
  ];
  const paths: Path[] = [
    {
      id: "request",
      title: t("I know where I want to go", "Уже знаю, куда хочу"),
      steps: [
        {
          marker: "pin",
          title: t("Send your idea", "Заполняете заявку"),
          text: t("In the free “Plan your trip” form, tell me what you’d like to see, how many of you are travelling and for how long.",
            "В форме «Спланировать поездку» напишите, что хотите увидеть, сколько вас и на сколько дней приезжаете. Заявка бесплатна."),
        },
        ...confirmation,
      ],
      start: plan,
      more: booking,
    },
    {
      id: "explore",
      title: t("I’d like to pick stops on the map", "Хочу выбрать места на карте"),
      steps: [
        {
          marker: "pin",
          title: t("Choose your stops", "Выбираете места"),
          text: t("Explore the map and add at least two stops. Check the driving time and distance between them.",
            "Откройте карту, добавьте в маршрут хотя бы две точки и посмотрите расстояние и время в пути."),
        },
        {
          marker: "send",
          title: t("Ask for an estimate", "Отправляете маршрут"),
          text: enabled && !active
            ? t("Select “Ask Emil for a quote” and send the form. I’ll put together a day plan and an estimate.",
              "Нажмите «Узнать стоимость у Эмиля» и отправьте форму. Я составлю программу по дням и рассчитаю примерную стоимость.")
            : t("Send me your chosen stops through the trip form. I’ll put together a day plan and an estimate.",
              "Пришлите мне список остановок через форму заявки. Я составлю программу по дням и рассчитаю примерную стоимость."),
        },
        ...confirmation,
      ],
      start: map,
      more: plan,
    },
    {
      id: "independent",
      title: t("I’ll travel independently", "Поеду самостоятельно"),
      steps: [
        {
          marker: "pin",
          title: t("Get full access", "Открываете полный доступ"),
          text: active
            ? t("Your account already has access to KyrgyzMap and the guidebook.", "В вашем кабинете уже есть доступ к KyrgyzMap и гайдбуку.")
            : enabled
              ? t("We’ll email bank transfer details automatically on request. I’ll check the payment and activate access myself. No bank details or payments in this preview.",
                "По запросу реквизиты для перевода автоматически придут на почту. Я проверю поступление денег и открою доступ вручную. В демоверсии нет отправки реквизитов и оплаты.")
              : t("When sales reopen, you can arrange a bank transfer with me. Please wait for confirmation before paying.",
                "Когда продажи возобновятся, со мной можно будет согласовать банковский перевод. До этого оплата не принимается."),
        },
        {
          marker: "map",
          title: t("Plan each day", "Планируете по дням"),
          text: t("Choose an itinerary or add your own stops on the full map. Use driving times to decide where to spend the night.",
            "Откройте полную карту, выберите маршрут или добавьте свои точки. Проверьте время в пути и решите, где переночевать."),
        },
        {
          marker: "budget",
          title: t("Estimate trip costs", "Рассчитываете стоимость поездки"),
          text: t("In My route, enter your fuel consumption and fuel price. The map uses your driving distance to estimate fuel costs. Add your nightly rate and other expenses to see the total.",
            "В разделе «Мой маршрут» укажите расход и цену топлива. Карта рассчитает затраты по километражу. Добавьте ночлег и другие расходы, чтобы увидеть общую сумму."),
        },
        {
          marker: "flag",
          title: t("Take your PDF along", "Скачиваете PDF"),
          text: t("Save the PDF with your route, roads and places before you leave. Arrange your transport and stays and travel at your own pace.",
            "Сохраните на телефон PDF с маршрутом, дорогами и местами. Забронируйте транспорт и жильё и отправляйтесь в путь в своём ритме."),
        },
      ],
      start: active ? map : enabled
        ? { href: "/my-travel?next=view%3Dplaces", label: t("Request full access", "Запросить полный доступ") }
        : { href: "/guide-book#access", label: t("About full access", "Как получить доступ") },
      more: { href: "/guide-book", label: t("Explore the guidebook", "Посмотреть гайдбук") },
    },
  ];

  return (
    <section id="travel-options" className="about-options" aria-labelledby="travel-options-title">
      <h2 id="travel-options-title">{t("How would you like to travel?", "Как вы хотите путешествовать?")}</h2>
      <fieldset className="about-paths">
        <legend className="sr-only">{t("Choose your starting point", "Выберите, с чего начать")}</legend>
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
                      {i === 0 ? t("Start", "Старт") : i === steps.length - 1 ? t("Finish", "Финиш") : t("Step ", "Шаг ") + (i + 1)}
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
