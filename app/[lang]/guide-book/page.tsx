import { fieldEdition, guidePages, guideRoutes } from "@/lib/guide-edition";
import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { available } from "@/lib/payments/book";
import { guideKgs, guideUsd } from "@/lib/payments/guide.mjs";
import catalog from "@/lib/trip-pdf/catalog.json";
import { privateTourExample } from "@/lib/road-trip-examples";
import LandingHeader from "../LandingHeader";
import BackButton from "../BackButton";
import MiniGuide from "../MiniGuide";
import GuideEstimate from "../GuideEstimate";
import TripRequestForm from "../plan-your-trip/TripRequestForm";
import { guideBookProduct as product } from "./product";
import Checkout from "./Checkout";
import SamplePages from "./SamplePages";
import "../phase4-home.css";
import "../landing.css";
import "../plan-your-trip/trip-request.css";
import styles from "./guide.module.css";

const landscapes = [
  { photo: "yurt-sunset", position: "50% 82%" },
  { photo: "son-kul-lake", position: "50% 37%" },
  { photo: "hero-mountain-road", position: "50% 76%" },
];

function Itineraries({ lang }: { lang: Locale }) {
  const ru = lang === "ru";
  const plurals = new Intl.PluralRules(lang);
  const durations = [...new Map(catalog.guides.map(guide => [guide.days.length, guide])).values()];
  function duration(days: number) {
    const unit = plurals.select(days);
    return days + " " + (ru ? unit === "one" ? "день" : unit === "few" ? "дня" : "дней" : "days");
  }
  return (
    <section id="inside" className={styles.section} aria-labelledby="edition">
      <p className="k360-kicker">{ru ? "Маршруты из книги" : "Itineraries in the book"}</p>
      <h2 id="edition">{ru ? "Сколько дней у вас есть?" : "How long is your trip?"}</h2>
      <p className={styles.intro}>{ru
        ? "Начните с Бишкека и Чуйской долины или поезжайте дальше, к пастбищам Нарына и обоим берегам Иссык-Куля."
        : "Start in Bishkek and the Chuy Valley, or go further into the Naryn highlands and around both shores of Issyk-Kul."}</p>
      <div className={styles.routes}>
        {landscapes.map(({ photo, position }, index) => (
          <div key={photo} className={styles.group}>
            <Image src={"/journeys/12-days/" + photo + ".jpeg"} alt="" width={960} height={1280}
              sizes="(max-width: 720px) 25vw, (max-width: 1200px) 32vw, 375px"
              style={{ objectPosition: position }} />
            <ul>
              {durations.slice(index * 3, index * 3 + 3).map(guide => (
                <li key={guide.id}><strong>{duration(guide.days.length)}</strong>{guide.days.length === 3
                  ? <a href="#three-days">{ru ? "4 варианта от Эмиля" : "4 picks from Emil"} ↓</a>
                  : guide[lang]}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function ThreeDays({ lang }: { lang: Locale }) {
  const ru = lang === "ru";
  const money = new Intl.NumberFormat(ru ? "ru-RU" : "en-US", {maximumFractionDigits: 0});
  const choices = catalog.guides.filter(guide => guide.days.length === 3);
  return (
    <section className={styles.section} id="three-days" aria-labelledby="three-title">
      <p className="k360-kicker">{ru ? "Советы Эмиля" : "Emil’s picks"}</p>
      <h2 id="three-title">{ru ? "Четыре маршрута на три дня" : "Four ways to spend three days"}</h2>
      <p className={styles.intro}>{ru
        ? "Если хочется провести ночь в горах, я бы начал с прогулки по Бишкеку, а утром второго дня выехал за город. Для круга вокруг Иссык-Куля нужны все три дня. Это четыре моих любимых варианта. На ваши даты можно собрать и другой маршрут."
        : "For a night in the mountains, I’d explore Bishkek first and head out of town the next morning. For a full loop of Issyk-Kul, start at dawn on day one. These are four of my favourites. We can plan other trips around your dates."}</p>
      <div className={styles.choices}>
        {choices.map(guide => {
          const example = privateTourExample(guide.days);
          const lake = guide.id === "three-issyk-kul";
          return <article key={guide.id}>
            <div className={styles.distance}>{example.km}{ru ? " км" : " km"} · {lake
              ? (ru ? "Ранний выезд в первый день" : "Dawn start on day one")
              : (ru ? "Первый день в Бишкеке" : "Day one in Bishkek")}</div>
            <h3>{guide[lang]}</h3>
            <ol>
              {guide.days.map((day, i) => <li key={i}>
                <strong>{ru ? "День " : "Day "}{i+1}</strong>
                <span>{day.ids.map(id => catalog.points[id as keyof typeof catalog.points][lang]).join(" → ")}</span>
              </li>)}
            </ol>
            {lake && <p>{ru ? "Через Кырчын в последний день предстоит почти 11 часов за рулём без остановок."
              : "Allow nearly 11 hours of driving before stops on the last day via Kyrchyn."}</p>}
            <div className={styles.figures}>
              <p>{ru ? "За двоих на три дня" : "Three days for two people"}</p>
              <div>{ru ? "Самостоятельно" : "Self-drive"} <b>≈ {money.format(example.self)} USD</b></div>
              <div>{ru ? "Джип-тур с гидом" : "Guided jeep tour"} <b>≈ {money.format(example.guided)} USD</b></div>
            </div>
            <div className={styles.choiceLinks}>
              <a className="k360-primary-button" href={`/${lang}/map?guide=${guide.id}&view=tours`}>{ru ? "Карта и смета" : "Map and costs"} →</a>
              <a className="k360-text-link" href={`/${lang}/plan-your-trip?bookRoute=${guide.id}`}>{ru ? "Забронировать тур" : "Book this tour"} →</a>
            </div>
          </article>;
        })}
      </div>
      <p className={styles.intro}>{ru
        ? "В примере учтены машина на три дня, топливо, две ночи и питание по базовым ставкам. Залог за аренду возвращается и в расходы не входит. Отели из программы, автобус, такси, билеты и развлечения проверяйте отдельно. Войдите в KyrgyzMap, чтобы изменить расчёт и скачать PDF."
        : "Estimates cover a vehicle for three days, fuel, two nights and meals at standard rates. They exclude the refundable rental deposit. Check specific hotel prices, bus and taxi fares, entry fees and activities separately. Sign in to KyrgyzMap to adjust costs and download a PDF."}</p>
      <a className="k360-text-link" href="https://wa.me/996557444225" target="_blank" rel="noopener noreferrer">
        {ru ? "Обсудить маршрут с Эмилем в WhatsApp" : "Discuss your trip with Emil on WhatsApp"} ↗
      </a>
    </section>
  );
}

function Cover({ ru }: { ru: boolean }) {
  return (
    <a className={styles.art} href="#sample" aria-label={ru ? "Посмотреть страницы гайдбука" : "See sample pages"}>
      <svg viewBox="0 0 600 376" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none" stroke="currentColor">
        {Array.from({ length: 15 }, (_, i) => (
          <path key={i} transform={"translate(" + (-i * 8) + " " + (-i * 9) + ")"}
            d="M-30 352C78 340 134 287 123 219S181 119 251 131 317 42 385-26" />
        ))}
        {Array.from({ length: 13 }, (_, i) => (
          <path key={i} transform={"translate(" + (i * 9) + " " + (i * 9) + ")"}
            d="M138 396C224 290 325 425 378 303S459 284 493 159 577 114 623 37" />
        ))}
      </svg>
      <Image className={styles.leaf} src="/guidebook-sample/regions.png" alt="" width={778} height={1100}
        sizes="(max-width: 720px) 34vw, 220px" />
      <Image className={styles.cover} src="/guide-2027.webp" alt={product.name}
        width={1254} height={1254} sizes="(max-width: 720px) 52vw, 320px" preload />
    </a>
  );
}

export default async function GuideBookPage({ params }: PageProps<"/[lang]/guide-book">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ru = lang === "ru";
  const t = (en: string, russian: string) => ru ? russian : en;
  const live = await available();
  const price = <strong className={styles.price}>{guideKgs(ru)} <span>{guideUsd}</span></strong>;
  const faq = [
    [t("Can I read the guide offline?", "Можно читать без интернета?"),
      t(`Yes. Save the English PDF on your phone before you leave. You can read all ${guidePages} pages offline. You’ll need a connection to open links and use KyrgyzMap.`,
        `Да. Сохраните английский PDF на телефон до выезда. Все ${guidePages} страницы можно читать без связи. Для перехода по ссылкам и работы с KyrgyzMap нужен интернет.`)],
    [t("What should I check before a mountain drive?", "Что проверить перед поездкой в горы?"),
      t("The book covers road conditions, seasons, transport, permits and fuel stops. Check current pass conditions and permit requirements for your dates before you set off.",
        "В книге есть разделы о дорогах, сезонах, транспорте, пропусках и заправках. Перед выездом уточните состояние перевалов и условия оформления пропусков на ваши даты.")],
    [t("Does the guidebook include KyrgyzMap?", "Входит ли полная карта в стоимость книги?"),
      t("The standalone purchase covers the English PDF only. You can try the full map separately for one month after verifying your email. When full map sales open, the map purchase will include the guidebook as a gift.",
        "При отдельной покупке книги вы получаете только PDF на английском. Полную карту можно попробовать бесплатно в течение месяца после подтверждения почты. Когда откроем продажи полной карты, к ней будет прилагаться гайдбук в подарок.")],
    [t("How will I get my copy?", "Как я получу книгу?"),
      t("After payment is confirmed, we’ll email you a private download link. It works for seven days. The file you save is yours to keep for personal use. If the link expires, contact us with your order number.",
        "После подтверждения оплаты мы пришлём личную ссылку на почту. Она действует семь дней. Скачанный файл останется у вас для личного пользования. Если ссылка истекла, напишите нам и укажите номер заказа.")],
  ];

  return (
    <main className={"k360-home k360-landing " + styles.page}>
      <LandingHeader lang={lang} guides guidebook />
      <div className="k360-container">
        <nav className={styles.nav} aria-label={t("Guidebook sections", "Разделы гайдбука")}>
          <BackButton inline />
          <a href="#inside">{t("Routes", "Маршруты")}</a>
          <a href="#sample">{t("Sample pages", "Страницы")}</a>
          <a href="#faq">{t("FAQ", "Вопросы")}</a>
        </nav>
        <section className={styles.hero} id="overview">
          <div className={styles.title}>
            <p className="k360-kicker">{t("By Emil Zakirov · English PDF", "Эмиль Закиров · PDF на английском")}</p>
            <h1>{t("Kyrgyzstan travel guide", "Гайдбук по Кыргызстану")} {product.updateYear}</h1>
            <p className={styles.lead}>{fieldEdition ? t(
              "Plan 2 to 21 days in Kyrgyzstan. Compare local group fares with driving yourself, choose a hike and find the people who can take you to the trailhead.",
              "Соберите поездку по Кыргызстану на срок от 2 до 21 дня. Сравните стоимость сборного тура и аренды джипа, выберите тропу и найдите водителя для заброски."
            ) : t(
              "From the markets of Bishkek to the yurts of Song-Kul, choose a route for 2 to 21 days. Find out when to go, where to sleep and how much time to leave for the road.",
              "От рынков Бишкека до юрт на Сон-Куле. Выберите маршрут на срок от 2 до 21 дня и узнайте, когда ехать, где ночевать и сколько времени оставить на дорогу."
            )}</p>
          </div>
          <Cover ru={ru} />
          <div className={styles.offer}>
            <ul className={styles.facts}>
              <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/></svg>{t("70 places", "70 мест")}</li>
              <li><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="6" r="3"/><circle cx="19" cy="18" r="3"/><path d="M8 6h10a3 3 0 0 1 0 6H6a3 3 0 0 0 0 6h10"/></svg>{t(`${guideRoutes} routes`, `${guideRoutes} маршрутов`)}</li>
              <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6c-3-2-6-2-10-2v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2v15"/></svg>{t(`${guidePages} pages`, `${guidePages} страницы`)}</li>
            </ul>
            <div className={styles.priceLine}>{price}
              {!live && <span>{t("Coming soon", "Скоро в продаже")}</span>}
            </div>
            <div className={styles.actions}>
              <a className="k360-primary-button" href={live ? "#purchase" : "#sample"}>
                {live ? t("Buy the guidebook", "Купить гайдбук") : t("Look inside", "Полистать книгу")} <span aria-hidden="true">↓</span>
              </a>
              <a className="k360-text-link" href={live ? "#sample" : "#purchase"}>
                {live ? t("Look inside", "Полистать книгу") : t("Notify me at launch", "Узнать о старте продаж")} <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>
        <Itineraries lang={lang} />
        <div className={styles.tools}>
          <a className="k360-text-link" href={"/" + lang + "/guides/best-places-in-kyrgyzstan"}>{t("Explore 15 places before you choose", "15 мест, которые стоит увидеть")} →</a>
          <a className="k360-text-link" href={"/" + lang + "/guides/kyrgyzstan-itinerary-7-or-10-days"}>{t("Compare 7 and 10 days", "Сравнить 7 и 10 дней в пути")} →</a>
        </div>
        {fieldEdition && (
          <section className={styles.section} aria-labelledby="contacts-title">
            <p className="k360-kicker">{t("Pages 77–94", "Страницы 77–94")}</p>
            <h2 id="contacts-title">{t("Who to call before you go", "С кем договориться до выезда")}</h2>
            <div className={styles.choices}>
              <article>
                <h3>{t("Compare the full cost", "Как сэкономить на дороге")}</h3>
                <p>{t("Check five local operators for shared trips from Bishkek. Compare what the fare covers and which roads five rental companies will let you drive.",
                  "В книге есть контакты пяти организаторов сборных туров из Бишкека и пяти автопрокатов. Сравните, что входит в цену поездки и какие дороги разрешены для арендованного джипа.")}</p>
              </article>
              <article>
                <h3>{t("Arrange a day with a local", "Как устроить день с местным гидом")}</h3>
                <p>{t("Find trail transfers for Ala-Kul, riding lessons near Bishkek, felt and yurt workshops, eagle demonstrations and water sports on Issyk-Kul.",
                  "Найдите заброску к тропе на Ала-Куль, урок верховой езды под Бишкеком, мастер-класс по войлоку или сборке юрты, встречу с беркутчи и отдых на воде на Иссык-Куле.")}</p>
              </article>
            </div>
          </section>
        )}
        <section className={styles.section} id="sample" aria-labelledby="sample-title">
          <p className="k360-kicker">{t("Six sample pages", "Шесть страниц из PDF")}</p>
          <h2 id="sample-title">{t("Inside the guidebook", "Загляните в гайдбук")}</h2>
          <p className={styles.intro}>{t("Open a page to read it in English. Flip through the samples to see how a day on the road comes together.",
            "Нажмите на страницу, чтобы прочитать её в оригинале. В конце подборки есть план поездки на два дня.")}</p>
          <SamplePages ru={ru} fieldEdition={fieldEdition} />
        </section>
        <section id="why" className={styles.author}>
          <Image src="/journeys/12-days/guide-map-bishkek.jpeg" width={811} height={1280}
            alt={t("Emil and a traveller planning their route in Bishkek", "Эмиль и путешественник разбирают маршрут в Бишкеке")}
            sizes="(max-width: 720px) 100vw, (max-width: 1200px) 39vw, 450px" />
          <div>
            <a href={"/" + lang + "/about-emil"} className="k360-kicker">{t("Emil Zakirov · Local guide", "Эмиль Закиров · Местный гид")} →</a>
            <h2>{t("Two days in Bishkek and Ala-Archa", "Два дня в Бишкеке и Ала-Арче")}</h2>
            <p>{t(
              "On the first morning, start at Ala-Too Square and visit Osh Bazaar. For Kyrgyz food, I like Navat. For a more affordable lunch, try Vostochka or Vkus Vostoka. Stay in Bishkek overnight.",
              "В первый день начните с площади Ала-Тоо и загляните на Ошский базар. За национальной кухней я иду в «Нават». Если хочется пообедать подешевле, советую «Восточку» или «Вкус Востока». Ночуйте в Бишкеке."
            )}</p>
            <p>{t(
              "Spend the next morning walking by the river in Ala-Archa. Bus 1 leaves from Old Square. The card fare is 40 KGS each way and adult admission is 250 KGS. That’s 330 KGS per adult for the return trip and entry.",
              "Второе утро оставьте для прогулки вдоль реки в Ала-Арче. Автобус № 1 отправляется со Старой площади. По карте проезд стоит 40 сомов в одну сторону, вход для взрослого — 250 сомов. Всего с дорогой туда и обратно — 330 сомов на человека."
            )}</p>
            <a className="k360-text-link" href={"/" + lang + "/map?guide=capital-foothills&view=tours"}>
              {t("See both days on KyrgyzMap", "Открыть оба дня в KyrgyzMap")} <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>
        <ThreeDays lang={lang} />
        <section id="purchase" className={styles.purchase}>
          <div>
            <p className="k360-kicker">{t("Guidebook only · English PDF", "Только гайдбук · PDF на английском")}</p>
            <h2>{live ? t("Get the guidebook", "Купить гайдбук") : t("Get a note when sales open", "Узнайте о начале продаж")}</h2>
            <div className={styles.priceLine}>{price}<GuideEstimate /></div>
            <p className={styles.intro}>{t(
              "The book is sold separately from the map. After payment you’ll have seven days to download your personal copy from the email link.",
              "Книга продаётся отдельно от карты. После оплаты у вас будет семь дней, чтобы скачать свой экземпляр по ссылке из письма."
            )}</p>
            <a className={styles.terms} href={"/" + lang + "/terms#guide"}>{t("Payment and refunds", "Оплата и возврат")}</a>
          </div>
          <div className={"guide-product " + styles.form}>
            {live ? <Checkout lang={lang} /> : <TripRequestForm locale={lang} waitlist />}
          </div>
        </section>
        <section className={styles.map}>
          <div>
            <p className="k360-kicker">KyrgyzMap</p>
            <h2>{t("Make the route your own", "Соберите свой маршрут")}</h2>
            <p className={styles.intro}>{t(
              "Pick stops from the book, compare self-drive and guided trip costs, then download a PDF with your overnight stops and budget. Verify your email for one free month on the full map.",
              "Выберите точки из книги, сравните расходы на аренду авто и джип-тур с гидом. Скачайте маршрут с ночёвками и сметой в PDF. После первого подтверждения почты полная карта доступна бесплатно на месяц."
            )}</p>
            <p className={styles.bundle}>{t("When full map sales open, the guidebook comes with it as a gift.",
              "Когда откроем продажи полной карты, при её покупке вы получите гайдбук в подарок.")}</p>
            <a className="k360-text-link" href={"/" + lang + "/kyrgyzmap"}>{t("Explore KyrgyzMap", "Возможности KyrgyzMap")} <span aria-hidden="true">→</span></a>
            <div className={styles.tools}>
              <a className="k360-text-link" href={"/" + lang + "/road-trip-planner"}>{t("Try a 5-day itinerary", "Маршрут на пять дней")} →</a>
              <a className="k360-text-link" href={"/" + lang + "/trip-calculator"}>{t("Estimate the cost", "Пример расчёта поездки")} →</a>
            </div>
          </div>
          <div className={styles.mapImage}>
            <a href={"/" + lang + "/map"}><Image src="/kyrgyzstan-map.png" width={1290} height={710}
              alt={t("Open the interactive Kyrgyzstan map", "Открыть интерактивную карту Кыргызстана")}
              sizes="(max-width: 720px) 100vw, 540px" /></a>
            <a className="atlas-credit" href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>
          </div>
        </section>
      </div>
      <MiniGuide />
      <section className={"k360-container " + styles.faq} id="faq">
        <h2>{t("Frequently asked questions", "Частые вопросы")}</h2>
        <div>{faq.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}<span aria-hidden="true">+</span></summary>
            <p>{answer}</p>
          </details>
        ))}</div>
      </section>
    </main>
  );
}
