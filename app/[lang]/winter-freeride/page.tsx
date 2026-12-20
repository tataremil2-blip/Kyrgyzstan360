import BackButton from "../BackButton";
import Messengers from "../Messengers";
import TripCallout from "@/app/[lang]/TripCallout";
import ReadingLinks from "../guides/ReadingLinks";
import TourPaymentNote from "../TourPaymentNote";
import SiteMark from "@/app/[lang]/SiteMark";
import TourRouteMap from "../TourRouteMap";
import {getTourRoute} from "@/lib/trip-pdf/tour-routes";
import { metadataFor } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "@/app/LocalizedLink";
import LanguageSwitcher from "@/app/LanguageSwitcher";
import HomeNavLinks from "@/app/[lang]/HomeNavLinks";
import MobileNav from "@/app/[lang]/MobileNav";
import { isLocale } from "@/lib/i18n";
import { freerideFieldPhotos, type JourneyArticleImage } from "@/lib/journeys";
import { winterClips } from "@/lib/field-clips";
import FieldClips from "../FieldClips";
import JourneyPhotoAlbum from "../journeys/[slug]/JourneyPhotoAlbum";
import WinterMedia from "./WinterMedia";
import "../phase4-home.css";
import "./winter-tour.css";

const photoAlbum: JourneyArticleImage[] = [
  ...freerideFieldPhotos,
  {
    src: "/winter/expedition/snowboard-group.jpg",
    alt: { en: "Snowboarders preparing for a descent in the Kyrgyz mountains", ru: "Сноубордисты готовятся к спуску в горах Кыргызстана" },
  },
  {
    src: "/winter/expedition/snowboarders-slope.jpg",
    alt: { en: "Riders gathering on a snowy slope", ru: "Участники экспедиции на заснеженном склоне" },
  },
  {
    src: "/winter/expedition/powder-rider.jpg",
    alt: { en: "Snowboarder riding fresh powder", ru: "Сноубордист спускается по свежему снегу" },
  },
  {
    src: "/winter/expedition/group-ski-tour.jpg",
    alt: { en: "Skiers crossing a wide winter basin", ru: "Лыжники пересекают заснеженную горную долину" },
  },
  {
    src: "/winter/expedition/ski-descent.jpg",
    alt: { en: "Skier carving through a bright mountain slope", ru: "Лыжник спускается по солнечному горному склону" },
  },
  {
    src: "/winter/expedition/winter-panorama.jpg",
    alt: { en: "Snowy mountain panorama with a snowboard in the foreground", ru: "Зимняя панорама гор со сноубордом на переднем плане" },
  },
  {
    src: "/field/snowmobile.webp",
    alt: { en: "Two snowmobiles approach through low cloud in Jyrgalan", ru: "Два снегохода выезжают из тумана в Жыргалане" },
  },
  {
    src: "/winter/expedition/snowboards-by-lake.jpg",
    alt: { en: "Snowboards resting beside a frozen mountain lake", ru: "Сноуборды на фоне замёрзшего горного озера" },
  },
  {
    src: "/winter/expedition/winter-lake-walk.jpg",
    alt: { en: "A winter walk beside Issyk-Kul with the mountains beyond", ru: "Зимняя прогулка у Иссык-Куля на фоне гор" },
  },
  {
    src: "/winter/expedition/chairlift-snow.jpg",
    alt: { en: "Chairlift rising through a snowy mountain forest", ru: "Подъёмник проходит через заснеженный горный лес" },
  },
  {
    src: "/winter/expedition/chairlift-riders.jpg",
    alt: { en: "Riders on a chairlift above the winter forest", ru: "Участники экспедиции на подъёмнике над зимним лесом" },
  },
  {
    src: "/winter/expedition/snowy-forest.jpg",
    alt: { en: "Snow-covered fir trees in the mountains", ru: "Заснеженные ели в горах" },
  },
  {
    src: "/winter/expedition/horseback-trail.jpg",
    alt: { en: "Horseback riders following a snowy forest trail", ru: "Всадники идут по заснеженной лесной тропе" },
  },
  {
    src: "/winter/expedition/horseback-ridge.jpg",
    alt: { en: "A horseback ride through a snowy valley", ru: "Конная прогулка по заснеженной долине" },
  },
  {
    src: "/winter/expedition/horseback-forest.jpg",
    alt: { en: "Horseback riders in a winter forest", ru: "Всадники в зимнем лесу" },
  },
  {
    src: "/winter/expedition/snowmobile-crossing.jpg",
    alt: { en: "A snowmobile crossing an open winter basin", ru: "Снегоход пересекает открытую зимнюю долину" },
  },
  {
    src: "/winter/expedition/powder-descent.jpg",
    alt: { en: "A rider descending a powder-covered slope", ru: "Участник спускается по заснеженному склону" },
  },
];
const videos = [
  { title: "Winter freeride in Kyrgyzstan", id: "CMJK4tQrscI" },
  { title: "Kyrgyzstan winter riding", id: "fc2AbHvf9TM" },
];
const itinerary = {
  en: [
    ["Day 1 — Welcome to Kyrgyzstan", ["Meet your local guide at Manas International Airport and transfer to Bishkek.", "Check into your hotel, relax after your flight, and get to know your guide.", "If you arrive late at night, we'll arrange accommodation so you can rest before the adventure begins.", "We'll discuss the itinerary, check equipment, and prepare for the upcoming riding days."], "Overnight: Bishkek."],
    ["Day 2 — Bishkek, Ak-Sai Canyons, Jeti-Oguz and Karakol", ["In the morning, we begin our journey toward Issyk-Kul Lake.", "Along the southern shore, we'll explore the fascinating Ak-Sai Canyons and enjoy Kyrgyzstan's dramatic winter landscapes.", "We'll also visit the famous Jeti-Oguz Gorge, known for its impressive red rock formations.", "By evening, we'll reach Karakol and check into our accommodation."], "Overnight: Karakol."],
    ["Day 3 — Karakol Ski Resort", ["Our first full day of skiing and snowboarding.", "We'll start on the groomed slopes of Karakol Ski Resort, warm up, and assess everyone's riding level.", "We'll explore suitable runs and, if conditions and skills allow, introduce you to accessible off-piste terrain.", "This day helps us prepare for the freeride adventures ahead."], "Overnight: Karakol."],
    ["Day 4 — Freeriding in Karakol Gorge", ["Today, we head into the mountains for our first dedicated freeride day.", "Surrounded by the spectacular peaks of the Tian Shan, Karakol Gorge offers opportunities for exciting backcountry riding.", "Our route will depend on the group's ability, snow conditions, weather, and avalanche safety assessment.", "After an exciting day in the mountains, we'll return for some well-earned rest."], "Overnight: Karakol."],
    ["Day 5 — Freeriding in Jyrgalan", ["Today, we'll discover Jyrgalan Valley, one of Kyrgyzstan's well-known winter mountain destinations.", "Expect spectacular landscapes and another day of freeride exploration.", "Riding locations and routes will be selected according to weather, snow stability, and safety conditions."], "Overnight: Karakol or Jyrgalan, depending on logistics."],
    ["Day 6 — Ala-Too Resort & Hot Springs", ["After two days of freeriding, we'll return to resort skiing and snowboarding.", "We'll spend the day exploring the groomed slopes of Ala-Too Resort and enjoying the surrounding mountain scenery.", "After riding, we'll relax in hot springs."], "Overnight: Karakol."],
    ["Day 7 — Horseback Riding, Eagle Hunting Show & Return to Bishkek", ["Today, we'll trade skis and snowboards for horses!", "Enjoy a guided horseback ride through the winter scenery of Karakol Gorge.", "It's a wonderful way to experience the mountains from a different perspective and discover an important part of Kyrgyz culture.", "Later, experience a traditional Eagle Hunting Show and learn about the ancient skills of Kyrgyz eagle hunters, known as berkutchi.", "The Eagle Hunting Show is already included in your tour price at no additional charge.", "After the program, we'll return to Bishkek."], "Overnight: Bishkek."],
    ["Day 8 — Bishkek & Departure", ["If your flight schedule allows, we'll enjoy a short sightseeing tour of Bishkek.", "Afterwards, we'll transfer you to Manas International Airport.", "The final day's schedule depends on your flight time."], ""],
  ],
  ru: [
    ["День 1. Добро пожаловать в Кыргызстан", ["Встреча в международном аэропорту Манас и трансфер в Бишкек.", "Заселение в отель, отдых после перелёта и знакомство с гидом. Если вы прилетаете ночью, организуем размещение и отдых перед началом путешествия.", "Обсуждаем программу предстоящей экспедиции, проверяем снаряжение и готовимся к катанию."], "Ночёвка: Бишкек."],
    ["День 2. Бишкек — Ак-Сай — Джеты-Огуз — Каракол", ["Утром отправляемся на восток Кыргызстана, в сторону Иссык-Куля.", "По дороге посетим живописные каньоны Ак-Сай, полюбуемся зимними пейзажами южного побережья озера и заедем в знаменитое ущелье Джеты-Огуз с его красными скалами.", "К вечеру прибываем в Каракол и размещаемся в отеле или гостевом доме."], "Ночёвка: Каракол."],
    ["День 3. Горнолыжная база Каракол", ["Первый полноценный день катания.", "Начинаем с подготовленных трасс горнолыжной базы Каракол, разминаемся и оцениваем уровень катания каждого участника.", "Изучаем трассы, подбираем подходящий темп и, если позволяют подготовка группы и снежные условия, знакомимся с доступными зонами внетрассового катания.", "Это день адаптации перед настоящим горным фрирайдом."], "Ночёвка: Каракол."],
    ["День 4. Фрирайд в Каракольском ущелье", ["Отправляемся в горы на первый полноценный день фрирайда.", "Каракольское ущелье окружено величественными вершинами Тянь-Шаня и предлагает интересные возможности для внетрассового катания.", "Конкретные линии спусков выбираются с учётом уровня группы, снежных условий, погоды и оценки лавинной обстановки.", "Вечером возвращаемся на отдых."], "Ночёвка: Каракол."],
    ["День 5. Фрирайд в Жыргалане", ["Сегодня нас ждёт долина Жыргалан — один из известных районов зимних горных приключений в Кыргызстане.", "Новые склоны, снежные пейзажи и второй день организованного фрирайда.", "Выбор района катания и маршрутов зависит от состояния снега, погоды и условий безопасности."], "Ночёвка: Каракол или Жыргалан — в зависимости от организации маршрута."],
    ["День 6. Ala-Too Resort и горячие источники", ["После двух насыщенных дней фрирайда возвращаемся к катанию на лыжах и сноубордах на горнолыжном курорте.", "Проводим день на Ala-Too Resort, исследуем подготовленные трассы и наслаждаемся горными пейзажами.", "После катания отправляемся отдыхать в горячие источники."], "Ночёвка: Каракол."],
    ["День 7. Конная прогулка, Eagle Hunting Show и возвращение в Бишкек", ["Сегодня меняем лыжи и сноуборды на лошадей!", "Отправляемся на конную прогулку по живописному Каракольскому ущелью.", "Это возможность увидеть зимние горы с совершенно другой стороны и познакомиться с одной из важных традиций Кыргызстана.", "Позже организуем традиционное представление с беркутом — Eagle Hunting Show, во время которого вы познакомитесь с искусством кыргызских беркутчи.", "Eagle Hunting Show уже включено в стоимость тура и не требует дополнительной оплаты.", "После программы отправляемся обратно в Бишкек."], "Ночёвка: Бишкек."],
    ["День 8. Бишкек и трансфер в аэропорт", ["Если время вылета позволит, проведём небольшую экскурсию по Бишкеку.", "После программы организуем трансфер в международный аэропорт Манас.", "Программа последнего дня зависит от времени обратного рейса."], ""],
  ],
} as const;
const itineraryOverview = {
  en: [
    ["Day 1", "Bishkek", "Arrival, guide meeting and equipment check", "Bishkek"],
    ["Day 2", "Bishkek → Karakol", "Ak-Sai Canyons and Jeti-Oguz Gorge", "Karakol"],
    ["Day 3", "Karakol Ski Resort", "Resort riding, warm-up and group assessment", "Karakol"],
    ["Day 4", "Karakol Gorge", "Cat ski access and a dedicated freeride day", "Karakol"],
    ["Day 5", "Jyrgalan Valley", "Cat ski and freeride exploration in the mountains", "Karakol or Jyrgalan"],
    ["Day 6", "Ala-Too Resort", "Resort riding and hot springs", "Karakol"],
    ["Day 7", "Karakol Gorge → Bishkek", "Horseback riding and Eagle Hunting Show", "Bishkek"],
    ["Day 8", "Bishkek", "Airport transfer around your flight time", "—"],
  ],
  ru: [
    ["День 1", "Бишкек", "Прилёт, встреча с гидом и проверка снаряжения", "Бишкек"],
    ["День 2", "Бишкек → Каракол", "Каньоны Ак-Сай и ущелье Джеты-Огуз", "Каракол"],
    ["День 3", "Горнолыжная база Каракол", "Катание на курорте, разминка и оценка уровня группы", "Каракол"],
    ["День 4", "Каракольское ущелье", "Cat ski и полноценный день фрирайда", "Каракол"],
    ["День 5", "Долина Жыргалан", "Cat ski и фрирайд в горах", "Каракол или Жыргалан"],
    ["День 6", "Ala-Too Resort", "Катание на курорте и горячие источники", "Каракол"],
    ["День 7", "Каракольское ущелье → Бишкек", "Конная прогулка и Eagle Hunting Show", "Бишкек"],
    ["День 8", "Бишкек", "Трансфер в аэропорт в соответствии с вылетом", "—"],
  ],
} as const;
const expeditionDates = [
  { start: "2026-12-15", end: "2026-12-22", en: "15–22 December 2026", ru: "15–22 декабря 2026" },
  { start: "2026-12-25", end: "2027-01-01", en: "25 December 2026 – 1 January 2027", ru: "25 декабря 2026 – 1 января 2027" },
  { start: "2027-01-04", end: "2027-01-11", en: "4–11 January 2027", ru: "4–11 января 2027" },
  { start: "2027-01-14", end: "2027-01-21", en: "14–21 January 2027", ru: "14–21 января 2027" },
  { start: "2027-01-24", end: "2027-01-31", en: "24–31 January 2027", ru: "24–31 января 2027" },
  { start: "2027-02-03", end: "2027-02-10", en: "3–10 February 2027", ru: "3–10 февраля 2027" },
  { start: "2027-02-13", end: "2027-02-20", en: "13–20 February 2027", ru: "13–20 февраля 2027" },
  { start: "2027-02-23", end: "2027-03-02", en: "23 February – 2 March 2027", ru: "23 февраля – 2 марта 2027" },
  { start: "2027-03-05", end: "2027-03-12", en: "5–12 March 2027", ru: "5–12 марта 2027" },
  { start: "2027-03-15", end: "2027-03-22", en: "15–22 March 2027", ru: "15–22 марта 2027" },
] as const;
const copy = {
  en: { title: "Jyrgalan & Karakol Freeride — Winter Ski & Snowboard Expedition", subtitle: "8 days / 7 nights from Bishkek: Karakol Ski Resort, Ala-Too Resort near Jyrgalan and two planned cat-ski freeride days. Private groups of up to 3 guests.", plan: "Plan your trip", home: "Home", facts: [["Duration", "8 days / 7 nights"], ["Group", "1–3 guests"], ["Route", "Bishkek — Karakol — Bishkek"], ["Riding", "2 resort days · 2 planned cat-ski days"]], introTitle: "A private winter expedition", intro: "A guided winter journey through Kyrgyzstan, balancing resort skiing and snowboarding, freeride exploration and time with local culture. Freeride plans and routes are always selected according to the group’s ability, weather, snow stability and safety conditions.", itinerary: "Eight days in the mountains", routeAtAGlance: "Your route at a glance", routeIntro: "An easy-to-scan plan of where each day takes you, what happens there and where you spend the night.", dayByDay: "The full programme", overnight: "Overnight", itineraryNote: "The order and mountain activities can change with weather, snow conditions and safety assessments.", programStart: "Start", programStartValue: "Manas International Airport", programFinish: "Finish", programFinishValue: "Manas International Airport", video: "Watch the expedition", included: "What’s included", excluded: "Not included", prices: "Expedition price", priceNote: "Indicative price for this 8-day private expedition. The final quote depends on dates, group size and selected details.", availabilityTitle: "Choose your start date", availabilityIntro: "Choose one of the scheduled 8-day expedition starts below.", availabilityNote: "Scheduled starts run from 15 December 2026 through 15 March 2027.", viewDates: "View scheduled starts", chooseDate: "Choose these dates", customize: "Your Adventure, Your Way", customizeText: "This 8-day itinerary is just one example of a winter adventure in Kyrgyzstan. We can fully customize the experience to suit your budget, riding level, travel preferences, preferred dates and the balance of freeriding and groomed slopes.", customizeStrong: "Tell us your budget, group size, and preferred dates, and we'll create a personalized itinerary and quotation.", customButton: "Customize My Winter Trip", final: "Ready for Your Winter Adventure?", book: "Book This Tour", gallery: "Photos from the winter expedition", price: "per private expedition", unsuitable: "Riding suitability and required skills are assessed before the trip; this expedition is not designed for complete freeride beginners.", includes: ["Airport pickup and departure transfer.", "Private transportation throughout the trip.", "7 nights of accommodation with breakfast.", "Ski and snowboard guide services.", "Two resort riding days.", "Two organized freeride days.", "Guided horseback riding.", "Traditional Eagle Hunting Show.", "Sightseeing stops along the route."], excludes: ["Lunches and dinners.", "Personal expenses.", "Personal purchases."] },
  ru: { title: "Фрирайд в Джыргалане и Караколе — зимняя экспедиция", subtitle: "8 дней / 7 ночей из Бишкека: горнолыжная база Каракол, Ала-Тоо Резорт в районе Жыргалана и два плановых дня кэтски-фрирайда. Индивидуальные группы до 3 человек.", plan: "Спланировать поездку", home: "Главная", facts: [["Продолжительность", "8 дней / 7 ночей"], ["Группа", "1–3 человека"], ["Маршрут", "Бишкек — Каракол — Бишкек"], ["Катание", "2 дня на курортах · 2 плановых дня кэтски-фрирайда"]], introTitle: "Индивидуальная зимняя экспедиция", intro: "Путешествие с гидом по Кыргызстану, где катание на лыжах и сноубордах на курортах и фрирайд сочетаются с культурными открытиями. План фрирайда и маршруты всегда выбираются с учётом уровня группы, погоды, устойчивости снега и условий безопасности.", itinerary: "Восемь дней в горах", routeAtAGlance: "Маршрут по дням", routeIntro: "Короткий и понятный план: куда мы едем, что происходит в этот день и где ночуем.", dayByDay: "Подробная программа", overnight: "Ночёвка", itineraryNote: "Порядок программы и горные активности могут меняться в зависимости от погоды, состояния снега и оценки безопасности.", programStart: "Старт", programStartValue: "Международный аэропорт Манас", programFinish: "Финиш", programFinishValue: "Международный аэропорт Манас", video: "Видео из экспедиции", included: "Что включено", excluded: "Не включено", prices: "Стоимость экспедиции", priceNote: "Ориентировочная стоимость этой 8-дневной частной экспедиции. Итоговая цена зависит от дат, состава группы и выбранных деталей.", availabilityTitle: "Выберите дату начала", availabilityIntro: "Выберите одну из запланированных дат начала 8-дневной экспедиции.", availabilityNote: "Запланированные старты: с 15 декабря 2026 года по 15 марта 2027 года.", viewDates: "Показать даты стартов", chooseDate: "Выбрать эти даты", customize: "Ваше путешествие — ваши правила", customizeText: "Эта 8-дневная программа — один из вариантов зимнего путешествия по Кыргызстану. Мы можем полностью адаптировать маршрут под ваш бюджет, уровень катания, пожелания, даты и соотношение фрирайда с подготовленными трассами.", customizeStrong: "Расскажите нам свой бюджет, количество участников и желаемые даты — мы составим индивидуальную программу и рассчитаем её стоимость.", customButton: "Создать свой зимний тур", final: "Готовы к зимнему приключению?", book: "Забронировать этот тур", gallery: "Фотографии зимней экспедиции", price: "за частную экспедицию", unsuitable: "Перед поездкой оцениваются необходимый уровень и навыки катания; эта экспедиция не предназначена для начинающих фрирайдеров.", includes: ["Встреча и трансфер в аэропорт.", "Транспортное сопровождение по маршруту.", "7 ночей проживания с завтраками.", "Услуги горнолыжного гида для лыжников и сноубордистов.", "Два дня катания на горнолыжных курортах.", "Два дня организованного фрирайда.", "Конная прогулка.", "Eagle Hunting Show.", "Посещение достопримечательностей по программе."], excludes: ["Обеды и ужины.", "Личные расходы.", "Личные покупки."] },
} as const;

export async function generateMetadata({ params }: PageProps<"/[lang]/winter-freeride">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return metadataFor(lang, "/winter-freeride");
}

export default async function WinterFreeride({ params }: PageProps<"/[lang]/winter-freeride">) {
  const { lang } = await params; if (!isLocale(lang)) notFound(); const t = copy[lang];
  const plan = (travelers?: number, custom = false, dates = "") => ({ pathname: "/plan-your-trip", query: { source: "winter-freeride-8-days", duration: "8", ...(travelers ? { travelers: String(travelers) } : {}), ...(dates ? { dates } : {}), trip: custom ? (lang === "ru" ? "Хочу индивидуальный зимний тур: бюджет, даты, количество участников и соотношение фрирайда и курортного катания." : "I would like a custom winter trip: budget, dates, group size, and preferred mix of freeride and resort riding.") : (lang === "ru" ? "Хочу забронировать 8-дневную зимнюю горнолыжную экспедицию по Кыргызстану." : "I would like to book the 8-day Winter Ski & Snowboard Expedition.") } });
  return <main className="winter-page journey-detail--article">
    <header className="k360-header winter-site-header"><Link className="k360-brand" href="/"><SiteMark/></Link><nav className="k360-desktop-nav" aria-label="Primary navigation"><HomeNavLinks /><Messengers compact /><LanguageSwitcher inline /><Link className="k360-header-cta" href="/plan-your-trip">{t.plan}</Link></nav><div className="k360-mobile-actions"><LanguageSwitcher inline /><MobileNav className="k360-mobile-menu"><nav aria-label="Mobile navigation"><HomeNavLinks /><Link className="k360-mobile-menu-cta" href="/plan-your-trip">{t.plan}</Link><Messengers /></nav></MobileNav></div></header>
    <div className="winter-shell"><nav className="winter-breadcrumbs" aria-label="Breadcrumbs"><BackButton inline /><span>/</span><Link href="/">{t.home}</Link><span>/</span><span>{t.title}</span></nav><header className="winter-heading"><h1>{t.title}</h1><p>{t.subtitle}</p><dl>{t.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></header><figure className="winter-hero"><Image src="/winter/expedition/group-ski-tour.jpg" alt={lang === "ru" ? "Группа райдеров на заснеженном склоне" : "A group of riders on a snowy mountainside"} fill priority sizes="(max-width: 800px) calc(100vw - 34px), 1160px" /></figure></div>
    <TourRouteMap route={getTourRoute("winter-freeride")!} lang={lang} />
    <article className="winter-content">
      <section><h2>{t.introTitle}</h2><p>{t.intro}</p><p className="winter-suitability">{t.unsuitable}</p></section>
      <section>
        <h2>{t.dayByDay}</h2>
        <ol className="winter-itinerary">{itinerary[lang].map(([heading, paragraphs, overnight], index) => { const overview = itineraryOverview[lang][index]; return <li key={heading}><details open={index === 0}><summary><span className="winter-detail-day">{overview[0]}</span><span className="winter-detail-summary"><strong>{heading.replace(/^Day \d+ — |^День \d+\. /, "")}</strong><small>{overview[1]} · {overnight || (lang === "ru" ? "день вылета" : "departure day")}</small></span><i aria-hidden="true" /></summary><div className="winter-itinerary-detail">{paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></details></li>; })}</ol>
      </section>
      <section className="winter-availability" aria-labelledby="winter-availability-title"><div className="winter-availability-heading"><div><span className="winter-section-kicker">{lang === "ru" ? "СТАРТЫ · ЗИМА 2026/27" : "START DATES · WINTER 2026/27"}</span><h2 id="winter-availability-title">{t.availabilityTitle}</h2><p>{t.availabilityIntro}</p></div><span className="winter-availability-note">{t.availabilityNote}</span></div><details className="winter-availability-details"><summary><span>{t.viewDates}</span><i aria-hidden="true" /></summary><div className="winter-calendar" role="list">{expeditionDates.map((date) => <Link key={date.start} className="winter-calendar-card" role="listitem" href={plan(undefined, false, `${date.start} — ${date.end}`)}><strong>{date[lang]}</strong><small>{lang === "ru" ? "8 дней" : "8 days"}</small><span className="winter-calendar-cta">{t.chooseDate}</span></Link>)}</div></details></section>
    </article>
    <FieldClips lang={lang} clips={winterClips} title={lang === "ru" ? "Зима в горах" : "Winter in the mountains"} />
    <WinterMedia heading={t.video} videos={videos} reelUrl="https://www.instagram.com/reel/DVX-Z75CIWX/?utm_source=ig_embed&utm_campaign=loading" reelLabel={lang === "ru" ? "Смотреть Reel в Instagram" : "Watch the Reel on Instagram"} />
    <JourneyPhotoAlbum heading={t.gallery} images={photoAlbum} locale={lang} />
    <section className="winter-inclusions"><div className="winter-shell winter-inclusion-grid"><div><h2>{t.included}</h2><ul>{t.includes.map((item) => <li key={item}>{item}</li>)}</ul></div><div><h2>{t.excluded}</h2><ul>{t.excludes.map((item) => <li key={item}>{item}</li>)}</ul></div></div></section>
    <section className="winter-pricing"><div className="winter-shell"><h2>{t.prices}</h2><div className="winter-price-grid"><article><p>{lang === "ru" ? "8 дней · частная экспедиция" : "8 days · private expedition"}</p><strong>196 300 KGS (≈ $2,245 / €2,090)</strong><span>{t.price}</span><Link className="k360-primary-button" href={plan()}>{t.book}</Link></article></div><p className="winter-price-note">{t.priceNote}<TourPaymentNote lang={lang}/></p></div></section>
    <section className="winter-custom"><div className="winter-shell"><h2>{t.customize}</h2><p>{t.customizeText}</p><p><strong>{t.customizeStrong}</strong></p><Link className="k360-secondary-button" href={plan(undefined, true)}>{t.customButton}</Link></div></section>
    <section className="winter-custom"><div className="winter-shell"><h2>{lang === "ru" ? "Горнолыжные выходные" : "Ski weekends"}</h2><p><Link className="k360-secondary-button" href="/tours/ski-weekend-bishkek">{lang === "ru" ? "Тур из Бишкека" : "Tour from Bishkek"}</Link></p><p><Link className="k360-secondary-button" href="/tours/ski-weekend-almaty">{lang === "ru" ? "Тур из Алматы" : "Tour from Almaty"}</Link></p></div></section>
    <ReadingLinks lang={lang} items={["snow"]} />
    <TripCallout heading={t.final} links={[
      { label: t.book, href: plan() },
      { label: t.customButton, href: plan(undefined, true), variant: "secondary" },
    ]} />
  </main>;
}
