import FieldClips from "../../FieldClips";
import { winterClips } from "@/lib/field-clips";
import TripCallout from "@/app/[lang]/TripCallout";
import Image from "next/image";
import Link from "@/app/LocalizedLink";
import {winterOffers,type WinterOffer} from "@/lib/winter-offers";
import type {Locale} from "@/lib/i18n";
import "./winter-experiences.css";

function WinterCard({offer,lang}:{offer:WinterOffer;lang:Locale}){
  const ru=lang==="ru";
  return <article className="winter-offer-card">
    <Link href={offer.href} className="winter-offer-photo" aria-label={offer.title}><Image src={offer.image} alt={offer.alt} style={{ objectPosition: offer.imagePosition }} fill sizes="(max-width: 660px) calc(100vw - 34px), (max-width: 980px) 50vw, 375px" /></Link>
    {(offer.imageNote||offer.imageCredit)&&<div className="winter-offer-credit">{offer.imageNote}{offer.imageCredit&&<> · <a href={offer.imageCredit.source} target="_blank" rel="noreferrer">{offer.imageCredit.author}</a> · <a href={offer.imageCredit.licenseUrl} target="_blank" rel="noreferrer">{offer.imageCredit.license}</a></>}</div>}
    <div className="winter-offer-copy"><span className="winter-offer-duration">{offer.duration}</span><h3><Link href={offer.href}>{offer.title}</Link></h3><p>{offer.description}</p><div className="winter-offer-price"><strong>{offer.price}</strong><span>{offer.priceLabel}</span></div>{offer.note&&<p className="winter-offer-note">{offer.note}</p>}<Link className="winter-offer-button" href={offer.href}>{lang === "fr" ? "Voir le circuit" : lang === "it" ? "Scopri il tour" : ru?"Изучить тур":"Explore tour"}</Link><Link className="winter-offer-route" href={offer.href+"#tour-map"}>{lang === "fr" ? "Itinéraire sur la carte" : lang === "it" ? "Itinerario sulla mappa" : ru?"Маршрут на карте":"Route on the map"}</Link></div>
  </article>;
}

const karkyra = {
  ru: {
    alt: "Снегоход пересекает заснеженную долину",
    caption: "Из зимних поездок Эмиля",
    type: "Индивидуальная поездка · 2 ночи · Цена по запросу",
    title: "На снегоходах по долине Каркыра",
    intro: "В Каркыре я советую провести две ночи в отапливаемой юрте. Дорога из Бишкека длинная, а так у вас останется целый день в долине. Зимой в лагере можно договориться о прогулке на снегоходах.",
    day: "День",
    days: [
      "Из Бишкека едем вдоль северного берега Иссык-Куля. На дорогу до Каркыры закладываем около восьми часов с поправкой на погоду.",
      "Если позволят погода и состояние снега, отправимся на снегоходах по долине. Ещё один вариант — пешая прогулка от лагеря.",
      "После завтрака возвращаемся в Бишкек."
    ],
    booking: "Напишите мне даты, сколько вас будет и кто хочет покататься. Уточню свободные места, длительность прогулки и стоимость снегоходов, трансфера и проживания по отдельности.",
    trip: "Хочу покататься на снегоходах в Каркыре. Подскажите, какие даты свободны и сколько стоят прогулка, ночёвки в юрте и трансфер.",
    cta: "Обсудить поездку с Эмилем",
    more: "Чем ещё заняться зимой без лыж"
  },
  en: {
    alt: "A snowmobile crossing an open, snow-covered valley",
    caption: "From Emil’s winter trips",
    type: "Private trip idea · 2 nights · Price on request",
    title: "Snowmobile tours in Karkyra Valley",
    intro: "For a winter trip without skis, I’d stay in a heated yurt in Chaarkuduk Gorge. The camp offers snowmobile rides in winter. Give yourself a full day in the valley between the two long drives.",
    day: "Day",
    days: [
      "Follow the north shore of Issyk-Kul from Bishkek to Karkyra. Allow about eight hours, depending on the roads.",
      "Take a snowmobile ride if conditions allow, or head out for a winter walk from camp.",
      "Return to Bishkek after breakfast."
    ],
    booking: "Send me your dates, group size and how many people want to ride. I’ll check availability, ride length and the separate costs of the ride, transfers and yurt stay.",
    trip: "I’d like to plan a snowmobile ride in Karkyra Valley. Please check dates and prices for the ride, yurt stay and transfers.",
    cta: "Ask Emil about Karkyra",
    more: "More ideas for non-skiers"
  },
  fr: {
    alt: "Une motoneige traverse une vallée enneigée",
    caption: "Les voyages d’Emil en hiver",
    type: "Séjour privé · 2 nuits · Tarif sur demande",
    title: "Balade en motoneige dans la vallée de Karkyra",
    intro: "Pour profiter de la neige sans skier, je vous conseille de passer deux nuits sous une yourte chauffée dans les gorges de Chaarkuduk. Le camp propose des sorties en motoneige. Entre les deux trajets, vous aurez une journée entière sur place.",
    day: "Jour",
    days: [
      "Au départ de Bichkek, longez la rive nord de l’Issyk-Koul jusqu’à Karkyra. Comptez environ huit heures selon l’état de la route.",
      "Partez en motoneige si les conditions le permettent ou explorez les environs du camp à pied.",
      "Retour à Bichkek après le petit déjeuner."
    ],
    booking: "Indiquez-moi vos dates, la taille du groupe et le nombre de personnes intéressées par la motoneige. Je vous préciserai les disponibilités, la durée de la balade et les tarifs de la sortie, des transferts et des nuits en yourte.",
    trip: "J’aimerais faire une balade en motoneige à Karkyra. Pouvez-vous me préciser les disponibilités et les tarifs de la sortie, des nuits en yourte et des transferts ?",
    cta: "Parler de Karkyra avec Emil",
    more: "Autres idées sans skis"
  },
  it: {
    alt: "Una motoslitta attraversa una valle innevata",
    caption: "Dai viaggi invernali di Emil",
    type: "Viaggio privato · 2 notti · Prezzo su richiesta",
    title: "Escursioni in motoslitta nella valle di Karkyra",
    intro: "Per goderti la neve anche senza sci, ti consiglio due notti in una yurta riscaldata nella gola di Chaarkuduk. In inverno il campo organizza uscite in motoslitta. Tra il viaggio di andata e quello di ritorno avrai un’intera giornata da trascorrere in valle.",
    day: "Giorno",
    days: [
      "Da Bishkek raggiungi Karkyra lungo la sponda nord dell’Issyk-Kul. Calcola circa otto ore, a seconda delle condizioni della strada.",
      "Se la neve e il meteo lo permettono, parti in motoslitta. In alternativa, fai una passeggiata nei dintorni del campo.",
      "Dopo colazione si rientra a Bishkek."
    ],
    booking: "Scrivimi le date, quante persone siete e in quanti volete provare la motoslitta. Verificherò la disponibilità, la durata dell’uscita e i costi di escursione, trasferimenti e pernottamenti in yurta.",
    trip: "Vorrei fare un’escursione in motoslitta a Karkyra. Mi puoi indicare disponibilità e prezzi per l’uscita, i pernottamenti in yurta e i trasferimenti?",
    cta: "Chiedi a Emil di Karkyra",
    more: "Altre idee per chi non scia"
  }
} as const;

function KarkyraSnowmobiles({ lang }: { lang: keyof typeof karkyra }) {
  const t = karkyra[lang];
  return (
    <section id="karkyra" className="winter-karkyra" aria-labelledby="karkyra-title">
      <figure>
        <Image src="/winter/expedition/snowmobile-crossing.jpg" alt={t.alt} fill sizes="(max-width: 760px) 100vw, (max-width: 1160px) 40vw, 460px" />
        <figcaption>{t.caption}</figcaption>
      </figure>
      <div className="winter-karkyra-copy">
        <span className="winter-offer-duration">{t.type}</span>
        <h2 id="karkyra-title">{t.title}</h2>
        <p>{t.intro}</p>
        <ol>
          {t.days.map((day, i) => <li key={day}><strong>{t.day} {i + 1}</strong> {day}</li>)}
        </ol>
        <p>{t.booking}</p>
        <div className="winter-karkyra-actions">
          <Link className="winter-offer-button" href={{
            pathname: "/plan-your-trip",
            query: { from: "/" + lang + "/experiences/skiing-freeride", trip: t.trip },
          }}>{t.cta}</Link>
          <Link className="winter-offer-route" href="/journeys/winter-adventures-kyrgyzstan">{t.more} →</Link>
        </div>
      </div>
    </section>
  );
}

export default function WinterExperiences({lang}:{lang:Locale}){
  const ru=lang==="ru",offers=winterOffers(lang);
  return <main className="winter-experiences experience-page">
    <header className="winter-experience-header">
      <div><Link href="/#styles" className="winter-experience-back">← {lang === "fr" ? "Toutes les expériences" : lang === "it" ? "Tutte le esperienze" : ru?"Все впечатления":"All experiences"}</Link>
        <h1>{lang === "fr" ? "Voyages d’hiver au Kirghizistan" : lang === "it" ? "Viaggi invernali in Kirghizistan" : ru?"Зимние путешествия по Кыргызстану":"Winter tours in Kyrgyzstan"}</h1>
        <p>{lang === "fr" ? "Skiez sur les pistes de Karakol, découvrez le hors-piste à Jyrgalan ou partez en motoneige à Karkyra. Pour un voyage en 4×4, comparez les itinéraires vers Enilchek et le lac Kel-Suu." : lang === "it" ? "Puoi sciare sulle piste di Karakol, provare il catski a Jyrgalan o esplorare Karkyra in motoslitta. Se preferisci un viaggio in fuoristrada, confronta gli itinerari per Enilchek e il lago Kel-Suu." : ru?"Покатайтесь на трассах Каракола, попробуйте фрирайд в Жыргалане или отправьтесь на снегоходах в Каркыре. Для поездки на внедорожнике сравните маршруты в Энильчек и на Кель-Суу.":"Spend a weekend on the pistes in Karakol, try cat skiing in Jyrgalan or ride a snowmobile in Karkyra. For a winter road trip, compare the routes to Enilchek and Kel-Suu."}</p>
        <nav className="winter-experience-nav"><a href="#ski">{lang === "fr" ? "Ski et freeride" : lang === "it" ? "Sci e freeride" : ru?"Лыжи и фрирайд":"Ski & freeride"}</a><a href="#karkyra">{lang === "fr" ? "Motoneige" : lang === "it" ? "Motoslitta" : ru ? "Снегоходы" : "Snowmobiling"}</a><a href="#expeditions">{lang === "fr" ? "Expéditions hivernales" : lang === "it" ? "Spedizioni invernali" : ru?"Зимние экспедиции":"Winter expeditions"}</a></nav>
      </div>
      <figure><Image src="/winter/expedition/chairlift-snow.jpg" alt={lang === "fr" ? "Télésiège dans les montagnes enneigées du Kirghizistan" : lang === "it" ? "Seggiovia sulle montagne innevate del Kirghizistan" : ru?"Горнолыжный подъёмник в снежных горах Кыргызстана":"Ski lift in the snowy mountains of Kyrgyzstan"} fill priority sizes="(max-width: 760px) 100vw, 50vw"/></figure>
    </header>
    <div className="winter-experience-catalog">
      <section id="ski"><h2>{lang === "fr" ? "Ski à Karakol et cat ski à Jyrgalan" : lang === "it" ? "Sci a Karakol e catski a Jyrgalan" : ru?"Горнолыжные туры и фрирайд":"Karakol ski holidays and cat skiing in Jyrgalan"}</h2>
        {ru && <p className="winter-ski-choice">
          На два дня катания по трассам <Link href="/places/karakol">Каракола</Link> можно приехать из Бишкека или Алматы. Если вы уверенно катаетесь вне трасс, в восьмидневном туре мы планируем два дня кэт-ски с подъёмом на ратраке, в Каракольском ущелье и в <Link href="/places/jyrgalan">долине Жыргалан</Link>. Склоны выбираем по погоде и состоянию снега.{" "}
          <Link href="/guides/karakol-jyrgalan-skiing">Сравните места для катания</Link> или посмотрите, <Link href="/journeys/freeride-in-jyrgalan">как проходит день фрирайда в Жыргалане</Link>.
        </p>}
        {lang === "fr" && <p className="winter-ski-choice">
          Pour deux jours sur les pistes de <Link href="/places/karakol">Karakol</Link>, choisissez un week-end au départ de Bichkek ou d’Almaty. Vous avez l’habitude du hors-piste à ski ou en snowboard ? Le circuit de huit jours prévoit deux journées avec montée en dameuse, dans les gorges de Karakol puis dans la <Link href="/places/jyrgalan">vallée de Jyrgalan</Link>. Le guide choisit les pentes selon la neige et la météo.{" "}
          <Link href="/guides/karakol-jyrgalan-skiing">Comparez les domaines skiables</Link> ou <Link href="/journeys/freeride-in-jyrgalan">découvrez une journée de cat ski</Link>.
        </p>}
        {lang === "it" && <p className="winter-ski-choice">
          Per due giorni sulle piste di <Link href="/places/karakol">Karakol</Link> scegli il weekend da Bishkek o da Almaty. Se hai esperienza di fuoripista con gli sci o lo snowboard, il viaggio di otto giorni prevede due giornate con risalita in gatto delle nevi, prima nella gola di Karakol e poi nella <Link href="/places/jyrgalan">valle di Jyrgalan</Link>. La guida sceglie i pendii in base alla neve e al meteo.{" "}
          <Link href="/guides/karakol-jyrgalan-skiing">Confronta le località sciistiche</Link> o <Link href="/journeys/freeride-in-jyrgalan">scopri come si svolge una giornata di catski</Link>.
        </p>}
        {lang === "en" && <p className="winter-ski-choice">
          For two days on the groomed runs at <Link href="/places/karakol">Karakol</Link>, choose a weekend from Bishkek or Almaty. The eight-day trip adds two planned snowcat days for experienced off-piste skiers and snowboarders, one in Karakol Gorge and one in <Link href="/places/jyrgalan">Jyrgalan Valley</Link>. Terrain depends on snow and weather.{" "}
          <Link href="/guides/karakol-jyrgalan-skiing">Compare the ski areas</Link> or <Link href="/journeys/freeride-in-jyrgalan">see how a cat skiing day works</Link>.
        </p>}
        <div className="winter-offer-grid">{offers.filter(o=>o.category==="ski").map(o=><WinterCard key={o.href} offer={o} lang={lang}/>)}</div></section>
      <KarkyraSnowmobiles lang={lang} />
      <section id="expeditions"><h2>{lang === "fr" ? "Expéditions hivernales en 4×4" : lang === "it" ? "Spedizioni invernali in 4×4" : ru?"Зимние джип-экспедиции":"Winter 4×4 expeditions"}</h2>
        <p className="winter-ski-choice">
          {ru ? <>В обоих турах проводим две ночи в одном городе. Из Каракола едем через перевал Чон-Ашуу в бывший шахтёрский посёлок <Link href="/places/enilchek">Энильчек</Link>. Из Нарына путь к <Link href="/places/kel-suu">озеру Кёль-Суу</Link> сложнее. Едем на двух внедорожниках с механиком. Иногда из-за снега приходится разворачиваться, не доехав до озера.</>
            : lang === "fr" ? <>Chaque circuit prévoit deux nuits dans la même ville. Depuis Karakol, le col de Chong-Ashuu mène à l’ancien village minier d’<Link href="/places/enilchek">Enilchek</Link>. Depuis Naryn, la piste du <Link href="/places/kel-suu">lac Kel-Suu</Link> est plus exigeante. Nous partons avec deux 4×4 et un mécanicien. La neige peut imposer un demi-tour avant le lac.</>
            : lang === "it" ? <>Entrambi i tour prevedono due notti nella stessa città. Da Karakol si supera il passo Chong-Ashuu per raggiungere l’ex villaggio minerario di <Link href="/places/enilchek">Enilchek</Link>. Da Naryn la pista verso il <Link href="/places/kel-suu">lago Kel-Suu</Link> è più impegnativa. Si parte con due fuoristrada e un meccanico. La neve può costringerci a tornare indietro prima del lago.</>
            : <>Each trip includes two nights in one town. From Karakol, cross Chong-Ashuu Pass to the former mining village of <Link href="/places/enilchek">Enilchek</Link>. For the more demanding drive from Naryn towards <Link href="/places/kel-suu">Lake Kel-Suu</Link>, we take two 4×4s and travel with a mechanic. Snow can force us to turn back before the lake.</>}
        </p>
        <div className="winter-offer-grid">{offers.filter(o=>o.category==="expedition").map(o=><WinterCard key={o.href} offer={o} lang={lang}/>)}</div><p className="winter-expedition-note">{lang === "fr" ? "Pour rejoindre Kel-Suu ou Enilchek, il faut un permis d’accès à la zone frontalière. Réservez au moins deux semaines à l’avance. Le parcours dépend de la météo et de l’état des routes." : lang === "it" ? "Per raggiungere Kel-Suu o Enilchek serve un permesso per la zona di confine. Prenota con almeno due settimane di anticipo. Il percorso dipende dal meteo e dalle condizioni delle strade." : ru?"Для Кель-Суу и Энильчека требуется пограничный пропуск. Бронируйте минимум за две недели. Маршрут зависит от погоды и дорожных условий.":"Kel-Suu and Enilchek require border permits. Book at least two weeks ahead. Travel depends on weather and road conditions."}</p></section>
    </div>
    <FieldClips lang={lang} clips={winterClips} title={lang === "fr" ? "L’hiver à Karakol et Jyrgalan" : lang === "it" ? "Inverno a Karakol e Jyrgalan" : ru ? "Каракол и Жыргалан зимой" : "Winter in Karakol and Jyrgalan"} />
    <TripCallout
      heading={lang === "fr" ? "Vous préférez d’autres dates ?" : lang === "it" ? "Preferisci altre date?" : ru?"Хотите выехать в другие даты?":"Travelling on different dates?"}
      links={[{ label: lang === "fr" ? "Préparer mon voyage d’hiver" : lang === "it" ? "Pianifica il mio viaggio invernale" : ru?"Спланировать свой тур":"Plan my winter trip", href: "/plan-your-trip" }]}
    >
      <p>{lang === "fr" ? "Des départs d’hiver privés de Bichkek et Almaty sont disponibles sur demande. Nous définissons ensemble l’itinéraire selon vos dates et la taille de votre groupe." : lang === "it" ? "Su richiesta organizziamo viaggi privati da Bishkek e da Almaty. Scegliamo insieme il percorso in base alle date e al numero di partecipanti." : ru?"Организуем индивидуальные зимние туры из Бишкека и Алматы по запросу. Согласуем маршрут, даты и состав группы.":"Private winter departures from Bishkek and Almaty are available on request. We’ll agree the route, dates and group size."}</p>
    </TripCallout>
  </main>;
}
