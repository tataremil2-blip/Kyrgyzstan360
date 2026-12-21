import FieldClips from "../FieldClips";
import { tourClips } from "@/lib/field-clips";
import ReadingLinks from "../guides/ReadingLinks";
import Image from "next/image";
import { notFound } from "next/navigation";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import { isLocale, type Locale } from "@/lib/i18n";
import { metadataFor, pageSchema } from "@/lib/seo";
import { travelIdeas, type TravelIdea } from "@/lib/travel-ideas";
import pricing from "@/lib/travel/tour-offers.json";
import { winterOffers } from "@/lib/winter-offers";
import LandingHeader from "../LandingHeader";
import SeoJsonLd from "../SeoJsonLd";
import { tourPhotos } from "./TourPhotos";
import "../phase4-home.css";
import "../landing.css";
import "./catalog.css";

export async function generateMetadata({ params }: PageProps<"/[lang]/tours">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return metadataFor(lang, "/tours");
}

type Program = TravelIdea & { format: string; duration: string; description: string };

function summerPrograms(lang: Locale): Program[] {
  const ru = lang === "ru";
  return [
    {
      href: "/tours/individual", image: tourPhotos.songKul.src, imagePosition: tourPhotos.songKul.position, alt: tourPhotos.songKul.alt[lang],
      title: ru ? "Горы и озёра Кыргызстана" : "Mountains and lakes of Kyrgyzstan",
      duration: ru ? "6 дней" : "6 days", format: ru ? "Индивидуальный тур" : "Private tour",
      description: ru ? "Ночь в юрте у Сон-Куля, прогулка к Кель-Суу и водопады Барскоона. Меняем остановки и темп поездки под вас." :
        "Sleep in a yurt by Song-Kul, walk to Kel-Suu and visit the Barskoon waterfalls. We can adapt the stops and pace to suit you.",
    },
    {
      href: "/tours/group", image: tourPhotos.jeep.src, imagePosition: tourPhotos.jeep.position, alt: tourPhotos.jeep.alt[lang],
      title: ru ? "Экспедиция на внедорожниках" : "Kyrgyzstan by 4×4",
      duration: ru ? "7 дней" : "7 days", format: ru ? "Групповой тур" : "Group tour",
      description: ru ? "От Бишкека к Сон-Кулю и караван-сараю Таш-Рабат. Дальше едем к Кель-Суу и через перевал выходим на южный берег Иссык-Куля." :
        "Travel from Bishkek to Song-Kul and the Tash Rabat caravanserai, then on to Kel-Suu and over the pass to Issyk-Kul’s south shore.",
    },
    {
      href: "/tours/highland-loop", image: tourPhotos.cliffs.src, imagePosition: tourPhotos.cliffs.position, alt: ru ? "Скалы у воды на озере Кёль-Суу" : tourPhotos.cliffs.alt.en,
      title: ru ? "Большое путешествие по Кыргызстану" : "The Grand Kyrgyzstan Road Trip",
      duration: ru ? "10 дней" : "10 days", format: ru ? "До 4 гостей" : "Up to 4 guests",
      description: ru ? "Верхом по Чон-Кемину, на катере между скал Кель-Суу и на джипе к горячим источникам Энильчека. Проведём ночь среди гор в долине Каркыра." :
        "Ride through Chon-Kemin on horseback, cruise between the cliffs of Kel-Suu and drive to the hot springs of Enilchek. Spend a night in the Karkyra valley.",
    },
    {
      href: "/tours/osh-to-bishkek", image: "/journeys/12-days/camp-by-lake.jpeg", imagePosition: "center 47%",
      alt: ru ? "Вид из палатки на озеро Сары-Челек" : "Looking out from a tent at Sary-Chelek Lake",
      title: ru ? "Из Оша в Бишкек через горные озёра" : "Osh to Bishkek via the mountain lakes",
      duration: ru ? "12 дней" : "12 days", format: ru ? "Индивидуальный тур" : "Private tour",
      description: ru ? "Разобьём лагерь у Сары-Челека, переночуем в юрте на Сон-Куле и оставим целый день на Кёль-Суу. Из Каракола поедем к горячим источникам Энылчека." :
        "Camp by Sary-Chelek, sleep in a yurt on Song-Kul and spend a full day at Kel-Suu. From Karakol, head into the mountains to the hot springs of Enilchek.",
    },
    {
      href: "/tours/central-asia-25-days", image: "/journeys/25-days/central-asia-tiled-arch-orange.jpg", imagePosition: "center 53%",
      alt: ru ? "Путешественник под мозаичной аркой в Узбекистане" : "A traveller beneath a tiled arch in Uzbekistan",
      title: ru ? "Из Ташкента в Алматы через четыре страны" : "Four countries from Tashkent to Almaty",
      duration: ru ? "25 дней" : "25 days", format: ru ? "Индивидуальная экспедиция" : "Private expedition",
      description: ru ? "От Семи озёр в Таджикистане до старых кварталов Самарканда и кораблей Муйнака. Через горы Кыргызстана поедем к Кольсайским озёрам и Чарынскому каньону в Казахстане." :
        "Visit Tajikistan’s Seven Lakes, walk through Samarkand and see the ships at Muynak. Cross the mountains of Kyrgyzstan to the Kolsai Lakes and Charyn Canyon in Kazakhstan.",
    },
  ];
}

function winterPrograms(lang: Locale): Program[] {
  const ru = lang === "ru";
  return winterOffers(lang).map(offer => {
    const weekend = offer.href.includes("/ski-weekend-");
    const format = weekend ? (ru ? "До 4 гостей" : "Up to 4 guests") :
      offer.category === "ski" ? (ru ? "Индивидуальный тур" : "Private tour") : (ru ? "Экспедиция 4×4" : "4×4 expedition");
    const title = travelIdeas[lang].find(idea => idea.href === offer.href)?.title ?? offer.title;
    return { ...offer, title, format };
  });
}

function ProgramCard({ program, lang }: { program: Program; lang: Locale }) {
  const id = program.href.split("/").at(-1) as keyof typeof pricing;
  const offer = pricing[id][lang];
  const credit = program.imageCredit;
  return <article className="catalog-card">
    <div className="catalog-image">
      <Image src={program.image} alt={program.alt} style={{ objectPosition: program.imagePosition }} fill sizes="(max-width: 700px) 100vw, (max-width: 1160px) 50vw, 570px" />
      {program.imageNote && <small>{program.imageNote}</small>}
    </div>
    <div className="catalog-copy">
      <div className="catalog-meta"><span>{program.format}</span><span>{program.duration}</span></div>
      <h3><LocalizedAnchor href={program.href}>{program.title}</LocalizedAnchor></h3>
      <p>{program.description}</p>
      {credit && <small className="catalog-credit">
        <a href={credit.source}>{credit.author}</a> · <a href={credit.licenseUrl}>{credit.license}</a>
      </small>}
      <div className="catalog-price">
        <div><strong>{offer.amount}</strong><small>{offer.unit}</small></div>
        <span className="catalog-open" aria-hidden="true">{lang === "ru" ? "Программа" : "Itinerary"} <span>→</span></span>
      </div>
    </div>
  </article>;
}

export default async function ToursPage({ params }: PageProps<"/[lang]/tours">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ru = lang === "ru";
  const t = (ruCopy: string, enCopy: string) => ru ? ruCopy : enCopy;
  const summer = t("Летние туры", "Summer tours");
  const winter = t("Зимние туры", "Winter tours");
  const together = t("Своей группой", "Custom groups");
  return <main className="k360-home k360-landing tour-index">
    <SeoJsonLd data={pageSchema(lang, "/tours")} />
    <LandingHeader lang={lang} catalog />
    <div className="k360-container">
      <section className="catalog-intro">
        <h1>{t("Туры по Кыргызстану и Центральной Азии", "Tours in Kyrgyzstan and Central Asia")}</h1>
        <p>{t("Индивидуальные и групповые поездки с местными гидами. Откройте тур, чтобы увидеть маршрут по дням, условия и даты выезда.",
          "Private and group trips with local guides. Open a tour to see the daily itinerary, what’s included and departure options.")}</p>
        <nav aria-label={t("Выбрать тур", "Choose a tour")}>
          <a href="#summer">{t("Лето", "Summer")}</a><a href="#winter">{t("Зима", "Winter")}</a><a href="#custom">{together}</a>
        </nav>
      </section>
      <section id="summer" className="k360-section catalog-season">
        <h2>{summer}</h2>
        <div className="catalog-grid">
          {summerPrograms(lang).map(program => <ProgramCard key={program.href} program={program} lang={lang} />)}
        </div>
      </section>
      <section id="winter" className="k360-section catalog-season">
        <h2>{winter}</h2>
        <div className="catalog-grid catalog-winter">
          {winterPrograms(lang).map(program => <ProgramCard key={program.href} program={program} lang={lang} />)}
        </div>
      </section>
      <section id="custom" className="k360-section catalog-custom">
        <Image src={tourPhotos.camp.src} width={560} height={350} sizes="(max-width: 700px) 100vw, 42vw"
          alt={tourPhotos.camp.alt[lang]} />
        <div>
          <p className="k360-kicker">{t("Для своей группы · от 3 гостей", "Custom groups · 3 or more guests")}</p>
          <h2>{t("Экспедиция по бездорожью", "Off-road expedition")}</h2>
          <p>{t("Для тех, кто хочет поехать дальше по горным дорогам. Подберём маршрут под опыт вашей группы. Сроки и стоимость в сомах согласуем по запросу.",
            "Head farther into the mountains on a route tailored to your group’s experience. Dates, duration and price in KGS are available on request.")}</p>
          <LocalizedAnchor className="k360-primary-button" href="/tours/extreme-group">{t("Посмотреть тур", "View tour")} <span aria-hidden="true">→</span></LocalizedAnchor>
        </div>
      </section>
    </div>
    <FieldClips lang={lang} clips={tourClips} title={t("Летние остановки на маршрутах", "Summer stops along the way")} />
    <ReadingLinks lang={lang} items={["seasons", "week", "length", "budget", "snow"]} />
  </main>;
}
