import { guideEdition } from "@/lib/guide-edition";
import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { available } from "@/lib/payments/book";
import { guideKgs, guideUsd } from "@/lib/payments/guide.mjs";
import catalog from "@/lib/trip-pdf/catalog.json";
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
    return days + " " + (lang === "fr" ? "jours" : lang === "it" ? "giorni" : ru ? unit === "one" ? "день" : unit === "few" ? "дня" : "дней" : "days");
  }
  return (
    <section id="inside" className={styles.section} aria-labelledby="edition">
      <p className="k360-kicker">{lang === "fr" ? "Les itinéraires du guide" : lang === "it" ? "Itinerari della guida" : ru ? "Маршруты из книги" : "Itineraries in the book"}</p>
      <h2 id="edition">{lang === "fr" ? "Combien de jours avez-vous ?" : lang === "it" ? "Quanti giorni hai?" : ru ? "Сколько дней у вас есть?" : "How long is your trip?"}</h2>
      <p className={styles.intro}>{lang === "fr"
        ? "De 2 à 21 jours, choisissez parmi neuf durées de séjour. Avec les quatre variantes sur trois jours, cela fait douze itinéraires. Le guide présente aussi trois circuits en 4×4 de 6, 7 et 10 jours."
        : lang === "it"
        ? "Puoi scegliere fra nove durate, da 2 a 21 giorni. Per un viaggio di tre giorni hai quattro alternative, per un totale di dodici itinerari da Bishkek."
        : ru
        ? "Начните с Бишкека и Чуйской долины или поезжайте дальше, к пастбищам Нарына и обоим берегам Иссык-Куля."
        : guideEdition(lang).expanded
        ? "Choose from nine trip lengths, from 2 to 21 days. With four ways to spend three days, that gives you twelve itineraries from Bishkek."
        : "Choose one of nine itineraries from 2 to 21 days. Start in Bishkek and the Chuy Valley, or travel on to the Naryn highlands and both shores of Issyk-Kul."}</p>
      <div className={styles.routes}>
        {landscapes.map(({ photo, position }, index) => (
          <div key={photo} className={styles.group}>
            <Image src={"/journeys/12-days/" + photo + ".jpeg"} alt="" width={960} height={1280}
              sizes="(max-width: 720px) 25vw, (max-width: 1200px) 32vw, 375px"
              style={{ objectPosition: position }} />
            <ul>
              {durations.slice(index * 3, index * 3 + 3).map(guide => (
                <li key={guide.id}><strong>{duration(guide.days.length)}</strong>{guide.days.length <= 3
                  ? <a href="#mini-guide">{guide.days.length === 2 ? guide[lang] : lang === "fr" ? "4 idées d’Emil" : lang === "it" ? "4 proposte di Emil" : ru ? "4 варианта от Эмиля" : "4 picks from Emil"} ↑</a>
                  : guide[lang]}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {!ru && (
        <details className={styles.shortTrips}>
          <summary>{lang === "fr" ? "Trois jours au départ de Bichkek, quel parcours choisir ?" : lang === "it" ? "Tre giorni da Bishkek, quale itinerario scegliere?" : "Which three-day trip from Bishkek should I choose?"}</summary>
          <p className={styles.intro}>{lang === "fr"
            ? "Pour marcher au bord de la rivière, je vous conseille de dormir dans un chalet à Ala-Archa. Pour une nuit à la montagne avec tout le confort, choisissez Supara à Chunkurchak."
            : lang === "it"
            ? "Se vuoi camminare lungo il fiume, ti consiglio una notte in una baita ad Ala-Archa. Se preferisci le comodità di un albergo in montagna, scegli il Supara a Chunkurchak."
            : "For a riverside walk, I’d spend the night in an A-frame cabin in Ala-Archa. If you prefer a mountain hotel, stay at Supara in Chunkurchak."}</p>
          <p className={styles.intro}>{lang === "fr"
            ? "Pour associer histoire et randonnée, passez par la tour de Bourana, dormez à Chon-Kemin et revenez par les canyons de Konorchek. Pour faire le tour de l’Issyk-Koul, réservez les trois jours au lac, avec une nuit à Kadji-Saï et une à Karakol."
            : lang === "it"
            ? "Per abbinare storia e trekking, visita la torre di Burana, dormi a Chon-Kemin e rientra passando per i canyon di Konorchek. Per il giro dell’Issyk-Kul dedica tutti e tre i giorni al lago, con una notte a Kadji-Sai e una a Karakol."
            : "For history and hiking, visit Burana Tower, sleep in Chon-Kemin and walk through Konorchek Canyon on the way back. For the Issyk-Kul loop, set aside all three days for the lake, with nights in Kadji-Sai and Karakol."}</p>
          <a className="k360-text-link" href="#mini-guide">{lang === "fr" ? "Recevoir les quatre itinéraires gratuits" : lang === "it" ? "Ricevi gratis i quattro itinerari" : "Get all four itineraries for free"} ↑</a>
        </details>
      )}
    </section>
  );
}

function Cover({ lang }: { lang: Locale }) {
  const ru = lang === "ru";
  return (
    <a className={styles.art} href="#sample" aria-label={lang === "fr" ? "Feuilleter le guide" : lang === "it" ? "Sfoglia l’anteprima della guida" : ru ? "Посмотреть страницы гайдбука" : "See sample pages"}>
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
      <Image className={styles.leaf} src={lang === "fr" ? "/guidebook-sample/fr/regions.png" : lang === "it" ? "/guidebook-sample/it/regions.png" : "/guidebook-sample/regions.png"} alt="" width={778} height={1100}
        sizes="(max-width: 720px) 34vw, 220px" />
      <Image className={styles.cover} src={guideEdition(lang).cover} alt={lang === "fr" ? `Couverture du guide du Kirghizistan ${product.updateYear}` : lang === "it" ? `Copertina della guida del Kirghizistan ${product.updateYear}` : product.name}
        style={lang === "fr" ? { aspectRatio: "1", objectFit: "contain", boxShadow: "none" } : lang === "it" ? { aspectRatio: "1", objectFit: "contain", boxShadow: "none" } : undefined}
        width={1254} height={1254} sizes="(max-width: 720px) 52vw, 320px" preload />
    </a>
  );
}

export default async function GuideBookPage({ params }: PageProps<"/[lang]/guide-book">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { expanded: fieldEdition, pages: guidePages, routes: guideRoutes } = guideEdition(lang);
  const ru = lang === "ru";
  const t = (en: string, russian: string, it = en, fr = en) => lang === "fr" ? fr : lang === "it" ? it : ru ? russian : en;
  const live = lang !== "it" && lang !== "fr" && await available();
  const price = <strong className={styles.price}>{guideKgs(ru)} <span>{guideUsd}</span></strong>;
  const faq = [
    ...(!ru ? [[
      t("How does the free mini-guide compare with the full PDF?", "", "Che differenza c’è tra la miniguida gratuita e la guida completa?", "Quelle est la différence entre le mini-guide gratuit et le guide complet ?"),
      t(`The free mini-guide includes five trips from Bishkek for two or three days, with daily plans, maps and overnight stops. The full English guide covers 70 places and ${guideRoutes} itineraries up to 21 days, with advice on mountain roads, fuel and transport.`,
        "", "Nella miniguida gratuita trovi cinque proposte di due o tre giorni da Bishkek, con mappe, tappe e pernottamenti. La guida completa in italiano copre 70 luoghi e 12 itinerari fino a 21 giorni, con i contatti di autonoleggi e operatori locali.",
        "Le mini-guide gratuit propose cinq escapades de deux ou trois jours au départ de Bichkek, avec cartes et étapes pour la nuit. Le guide complet en français présente 70 lieux et 12 itinéraires jusqu’à 21 jours, avec les coordonnées de loueurs et d’agences locales."),
    ]] : []),
    [t("Can I read the guide offline?", "Можно читать без интернета?", "Posso leggere la guida offline?", "Puis-je lire le guide hors ligne ?"),
      t(`Yes. Save the English PDF on your phone before you leave. You can read all ${guidePages} pages offline. KyrgyzMap also has an offline overview of saved places. External links and new routes need an internet connection.`,
        `Да. Сохраните английский PDF на телефон до выезда. Все ${guidePages} страницы можно читать без связи. Для перехода по ссылкам и работы с KyrgyzMap нужен интернет.`, `Sì. Salva il PDF in italiano sul telefono prima di partire. Puoi leggere tutte le ${guidePages} pagine offline. Anche la mappa panoramica di KyrgyzMap con i luoghi salvati è disponibile offline. Serve una connessione per aprire i link esterni e calcolare nuovi percorsi.`, `Oui. Enregistrez le PDF en français sur votre téléphone avant de partir. Vous pourrez lire les ${guidePages} pages hors ligne. La carte d’ensemble de KyrgyzMap et les lieux enregistrés restent consultables hors ligne. Les liens externes et le calcul de nouveaux itinéraires nécessitent une connexion.`)],
    [t("What should I check before a mountain drive?", "Что проверить перед поездкой в горы?", "Cosa devo verificare prima di guidare in montagna?", "Que vérifier avant de prendre la route en montagne ?"),
      t("The book covers road conditions, seasons, transport, permits and fuel stops. Check current pass conditions and permit requirements for your dates before you set off.",
        "В книге есть разделы о дорогах, сезонах, транспорте, пропусках и заправках. Перед выездом уточните состояние перевалов и условия оформления пропусков на ваши даты.", "Nella guida trovi consigli su strade, stagioni, trasporti, permessi e rifornimenti. Prima di partire verifica quali passi sono aperti e quali permessi servono per le tue date.", "Le guide décrit les routes et les saisons, les transports, les permis et les stations-service. Avant le départ, vérifiez si les cols sont ouverts et quels permis sont nécessaires à vos dates.")],
    [t("Does the guidebook include KyrgyzMap?", "Входит ли полная карта в стоимость книги?", "La guida include l’accesso a KyrgyzMap?", "L’accès à KyrgyzMap est-il inclus dans le prix du guide ?"),
      t("The standalone purchase covers the English PDF only. You can try the full map separately for one month after verifying your email. When full map sales open, the map purchase will include the guidebook as a gift.",
        "При отдельной покупке книги вы получаете только PDF на английском. Полную карту можно попробовать бесплатно в течение месяца после подтверждения почты. Когда откроем продажи полной карты, к ней будет прилагаться гайдбук в подарок.", "Acquistando la guida riceverai il PDF in italiano. Per provare la mappa completa gratis per un mese ti basta confermare l’indirizzo email. Quando la mappa sarà in vendita, chi la acquisterà riceverà anche la guida in omaggio.", "L’achat du guide vous donne accès au PDF en français. Vous pouvez essayer la carte complète gratuitement pendant un mois en confirmant votre adresse e-mail. Quand la carte sera en vente, son achat donnera droit au guide gratuit.")],
    [t("How will I get my copy?", "Как я получу книгу?", "Come riceverò la mia copia?", "Comment recevrai-je mon exemplaire ?"),
      t("After payment is confirmed, we’ll email you a private download link. It works for seven days. The file you save is yours to keep for personal use. If the link expires, contact us with your order number.",
        "После подтверждения оплаты мы пришлём личную ссылку на почту. Она действует семь дней. Скачанный файл останется у вас для личного пользования. Если ссылка истекла, напишите нам и укажите номер заказа.", "Quando apriremo le vendite, dopo la conferma del pagamento riceverai per email un link personale valido sette giorni. Potrai conservare il PDF per uso personale. Se il link scade, scrivici indicando il numero d’ordine.", "Dès la mise en vente du guide, vous pourrez le commander. Une fois le paiement confirmé, vous recevrez par e-mail un lien personnel valable sept jours. Vous pourrez conserver le PDF pour votre usage personnel. Si le lien expire, contactez-nous en indiquant votre numéro de commande.")],
  ];

  return (
    <main className={"k360-home k360-landing " + styles.page}>
      <LandingHeader lang={lang} guides guidebook />
      <div className="k360-container">
        <nav className={styles.nav} aria-label={t("Guidebook sections", "Разделы гайдбука", "Sezioni della guida", "Sections du guide")}>
          <BackButton inline />
          <a href="#inside">{t("Routes", "Маршруты", "Itinerari", "Itinéraires")}</a>
          <a href="#sample">{t("Sample pages", "Страницы", "Anteprima", "Extraits")}</a>
          <a href="#faq">{t("FAQ", "Вопросы", "FAQ", "FAQ")}</a>
        </nav>
        <section className={styles.hero} id="overview">
          <div className={styles.title}>
            <p className="k360-kicker">{t("By Emil Zakirov · English PDF", "Эмиль Закиров · PDF на английском", "Di Emil Zakirov · PDF in italiano", "Par Emil Zakirov · PDF en français")}</p>
            <h1>{t("Kyrgyzstan travel guide", "Гайдбук по Кыргызстану", "Guida di viaggio in Kirghizistan", "Guide de voyage au Kirghizistan")} {product.updateYear}</h1>
            <p className={styles.lead}>{fieldEdition ? t(
              "Choose a self-drive itinerary for 2 to 21 days. I’ll show you where to stop overnight, which roads to check with your rental company and how to reach the trailheads.",
              "Соберите поездку по Кыргызстану на срок от 2 до 21 дня. Выберите места для ночёвки, найдите тропу и договоритесь с водителем для заброски.",
              "Per il tuo viaggio fai da te, scegli un itinerario da 2 a 21 giorni. Ti indico dove dormire, come raggiungere i sentieri e quando conviene unirsi a un gruppo da Bishkek.",
              "Pour voyager en autonomie, choisissez un itinéraire de 2 à 21 jours. Je vous indique où dormir, comment rejoindre les départs de randonnée et quelles routes vérifier avec votre loueur de 4×4."
            ) : t(
              "From the markets of Bishkek to the yurts of Song-Kul, choose a route for 2 to 21 days. Find out when to go, where to sleep and how much time to leave for the road.",
              "От рынков Бишкека до юрт на Сон-Куле. Выберите маршрут на срок от 2 до 21 дня и узнайте, когда ехать, где ночевать и сколько времени оставить на дорогу.", "Dai mercati di Bishkek alle yurte del Song-Köl, scegli un itinerario da 2 a 21 giorni. Scopri quando partire, dove dormire e quanto tempo riservare agli spostamenti.", "Des marchés de Bichkek aux yourtes du Son-Koul, choisissez un itinéraire de 2 à 21 jours. Découvrez quand partir, où dormir et combien de temps prévoir sur la route."
            )}</p>
          </div>
          <Cover lang={lang} />
          <div className={styles.offer}>
            <ul className={styles.facts}>
              <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/></svg>{t("70 places", "70 мест", "70 luoghi", "70 lieux")}</li>
              <li><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="6" r="3"/><circle cx="19" cy="18" r="3"/><path d="M8 6h10a3 3 0 0 1 0 6H6a3 3 0 0 0 0 6h10"/></svg>{t(`${guideRoutes} routes`, `${guideRoutes} маршрутов`, `${guideRoutes} itinerari`, `${guideRoutes} itinéraires`)}</li>
              <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6c-3-2-6-2-10-2v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2v15"/></svg>{t(`${guidePages} pages`, `${guidePages} страницы`, `${guidePages} pagine`, `${guidePages} pages`)}</li>
            </ul>
            <div className={styles.priceLine}>{live && price}
              {!live && <span>{t("Coming soon", "Скоро в продаже", "In arrivo", "Bientôt disponible")}</span>}
            </div>
            <div className={styles.actions}>
              <a className="k360-primary-button" href={live ? "#purchase" : "#sample"}>
                {live ? t("Buy the guidebook", "Купить гайдбук", "Acquista la guida", "Achetez le guide") : t("Look inside", "Полистать книгу", "Sfoglia la guida", "Feuilleter le guide")} <span aria-hidden="true">↓</span>
              </a>
              <a className="k360-text-link" href={live ? "#sample" : "#purchase"}>
                {live ? t("Look inside", "Полистать книгу", "Sfoglia la guida", "Feuilleter le guide") : t("Notify me at launch", "Узнать о старте продаж", "Avvisami quando sarà disponibile", "Me prévenir à la sortie")} <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>
        <div id="three-days"><MiniGuide /></div>
        <Itineraries lang={lang} />
        <div className={styles.tools}>
          <a className="k360-text-link" href={"/" + lang + "/guides/best-places-in-kyrgyzstan"}>{t("Explore 15 places before you choose", "15 мест, которые стоит увидеть", "15 luoghi da non perdere", "Découvrir 15 lieux à visiter")} →</a>
          <a className="k360-text-link" href={"/" + lang + "/guides/kyrgyzstan-itinerary-7-or-10-days"}>{t("Compare 7 and 10 days", "Сравнить 7 и 10 дней в пути", "Confronta gli itinerari di 7 e 10 giorni", "Comparer les circuits de 7 et 10 jours")} →</a>
          {!ru && <a className="k360-text-link" href={"/" + lang + "/guides/best-time-to-visit-kyrgyzstan"}>{lang === "fr" ? "Quand partir au Kirghizistan ?" : lang === "it" ? "Quando andare in Kirghizistan" : "When to visit Kyrgyzstan"} →</a>}
        </div>
        {fieldEdition && (
          <section className={styles.section} aria-labelledby="contacts-title">
            <p className="k360-kicker">{t("Pages 77–94", "Страницы 77–94", "Pagine 77–94", "Pages 77 à 94")}</p>
            <h2 id="contacts-title">{t("Who to call before you go", "С кем договориться до выезда", "Chi contattare prima di partire", "Qui contacter avant de partir ?")}</h2>
            <div className={styles.choices}>
              <article>
                <h3>{t("Compare the full cost", "Как сэкономить на дороге", "Confronta le spese di viaggio", "Comparer le coût total")}</h3>
                <p>{t("Check five local operators for shared trips from Bishkek. Compare what the fare covers and which roads five rental companies will let you drive.",
                  "В книге есть контакты пяти организаторов сборных туров из Бишкека и пяти автопрокатов. Сравните, что входит в цену поездки и какие дороги разрешены для арендованного джипа.", "Trovi i contatti di cinque operatori che organizzano viaggi di gruppo da Bishkek e di cinque autonoleggi. Confronta i servizi inclusi nelle tariffe e verifica su quali strade puoi guidare il fuoristrada a noleggio.", "Comparez les prestations incluses dans les circuits en groupe de cinq agences locales au départ de Bichkek. Pour voyager en autonomie, vérifiez les pistes autorisées par chacun des cinq loueurs de 4×4.")}</p>
              </article>
              <article>
                <h3>{t("Arrange a day with a local", "Как устроить день с местным гидом", "Organizza una giornata con una guida locale", "Organiser une journée avec un guide local")}</h3>
                <p>{t("Find trail transfers for Ala-Kul, riding lessons near Bishkek, felt and yurt workshops, eagle demonstrations and water sports on Issyk-Kul.",
                  "Найдите заброску к тропе на Ала-Куль, урок верховой езды под Бишкеком, мастер-класс по войлоку или сборке юрты, встречу с беркутчи и отдых на воде на Иссык-Куле.", "Trova un passaggio per il sentiero di Ala-Kul o prenota una lezione di equitazione vicino a Bishkek. Puoi anche imparare a lavorare il feltro, montare una yurta, incontrare un cacciatore con l’aquila o provare gli sport acquatici sull’Issyk-Kul.", "Trouvez un chauffeur pour rejoindre le sentier d’Ala-Kul ou réservez un cours d’équitation près de Bichkek. Vous pouvez aussi travailler le feutre, monter une yourte, rencontrer un chasseur à l’aigle ou essayer les sports nautiques sur l’Issyk-Koul.")}</p>
              </article>
            </div>
          </section>
        )}
        <section className={styles.section} id="sample" aria-labelledby="sample-title">
          <p className="k360-kicker">{t("Six sample pages", "Шесть страниц из PDF", "Sei pagine in anteprima", "Six pages en français")}</p>
          <h2 id="sample-title">{t("Inside the guidebook", "Загляните в гайдбук", "Sfoglia la guida", "Feuilleter le guide")}</h2>
          <p className={styles.intro}>{t(
            "Start with the seasons and altitude on page 7, then compare transport options on page 8. The last sample shows how the daily itinerary works.",
            "Нажмите на страницу, чтобы прочитать её в оригинале. Здесь можно посмотреть, как устроена книга и с чего начать выбор маршрута.",
            "A pagina 7 trovi le stagioni e le quote, a pagina 8 i mezzi di trasporto. Vai a pagina 55 per confrontare i quattro itinerari di tre giorni.",
            "Consultez la page 7 pour choisir la saison selon l’altitude et la page 8 pour comparer les transports. À la page 55, retrouvez les quatre itinéraires de trois jours."
          )}</p>
          <SamplePages lang={lang} fieldEdition={fieldEdition} />
        </section>
        <section id="purchase" className={styles.purchase}>
          <div>
            <p className="k360-kicker">{t("Guidebook only · English PDF", "Только гайдбук · PDF на английском", "Solo guida · PDF in italiano", "Guide seul · PDF en français")}</p>
            <h2>{live ? t("Get the guidebook", "Купить гайдбук", "Acquista la guida", "Obtenez le guide") : t("Get a note when sales open", "Узнайте о начале продаж", "Vuoi sapere quando uscirà la guida?", "Envie de savoir quand le guide sera disponible ?")}</h2>
            {live && <div className={styles.priceLine}>{price}<GuideEstimate /></div>}
            <p className={styles.intro}>{t(
              live ? "The book is sold separately from the map. After payment you’ll have seven days to download your personal copy from the email link." : "Leave your email for a one-time notice when the English PDF goes on sale. You can read six sample pages now.",
              "Книга продаётся отдельно от карты. После оплаты у вас будет семь дней, чтобы скачать свой экземпляр по ссылке из письма.", "Lascia il tuo indirizzo email. Ti avviseremo quando potrai acquistare la guida in italiano, venduta separatamente dalla mappa. Dopo il pagamento avrai sette giorni per scaricare il PDF dal link che ti invieremo.", "Laissez votre adresse e-mail pour recevoir un avis dès la sortie du guide en français. Il sera vendu séparément de la carte. Après le paiement, vous aurez sept jours pour télécharger le PDF depuis le lien reçu par e-mail."
            )}</p>
            <a className={styles.terms} href={"/" + lang + "/terms#guide"}>{t("Payment and refunds", "Оплата и возврат", "Pagamento e rimborsi", "Paiement et remboursement")}</a>
          </div>
          <div className={"guide-product " + styles.form}>
            {live ? <Checkout lang={lang} /> : <TripRequestForm locale={lang} waitlist />}
          </div>
        </section>
        <section className={styles.map}>
          <div>
            <p className="k360-kicker">KyrgyzMap</p>
            <h2>{t("Make the route your own", "Соберите свой маршрут", "Crea il tuo itinerario", "Créez votre itinéraire")}</h2>
            <p className={styles.intro}>{t(
              "Pick stops from the book, compare self-drive and guided trip costs, then download a PDF with your overnight stops and budget. Verify your email for one free month on the full map.",
              "Выберите точки из книги, сравните расходы на аренду авто и джип-тур с гидом. Скачайте маршрут с ночёвками и сметой в PDF. После первого подтверждения почты полная карта доступна бесплатно на месяц.", "Scegli le tappe dalla guida e confronta il costo dell’auto a noleggio con quello di un tour in fuoristrada con guida. Scarica il PDF con i pernottamenti e la stima delle spese. Conferma la tua email per provare la mappa completa gratis per un mese.", "Choisissez vos étapes dans le guide. Comparez le budget d’une location de voiture et d’un circuit guidé, puis téléchargez votre itinéraire en PDF avec vos nuitées et le détail des dépenses. Confirmez votre adresse e-mail pour profiter gratuitement de la carte complète pendant un mois."
            )}</p>
            <p className={styles.bundle}>{t("When full map sales open, the guidebook comes with it as a gift.",
              "Когда откроем продажи полной карты, при её покупке вы получите гайдбук в подарок.", "Quando la mappa completa sarà in vendita, chi la acquisterà riceverà la guida in omaggio.", "Dès la mise en vente de la carte complète, le guide vous sera offert pour tout achat de la carte.")}</p>
            <a className="k360-text-link" href={"/" + lang + "/kyrgyzmap"}>{t("Explore KyrgyzMap", "Возможности KyrgyzMap", "Scopri KyrgyzMap", "Explorer KyrgyzMap")} <span aria-hidden="true">→</span></a>
            <div className={styles.tools}>
              <a className="k360-text-link" href={"/" + lang + "/road-trip-planner" + (lang === "ru" ? "" : "#lake")}>{t("Try a 5-day itinerary", "Маршрут на пять дней", "Prova un itinerario di 5 giorni", "Essayer un itinéraire de 5 jours")} →</a>
              <a className="k360-text-link" href={"/" + lang + "/trip-calculator"}>{t("Estimate the cost", "Пример расчёта поездки", "Calcola le spese", "Estimer le budget")} →</a>
            </div>
          </div>
          <div className={styles.mapImage}>
            <a href={"/" + lang + "/map"}><Image src="/kyrgyzstan-map.png" width={1290} height={710}
              alt={t("Open the interactive Kyrgyzstan map", "Открыть интерактивную карту Кыргызстана", "Apri la mappa interattiva del Kirghizistan", "Ouvrir la carte interactive du Kirghizistan")}
              sizes="(max-width: 720px) 100vw, 540px" /></a>
            <a className="atlas-credit" href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>
          </div>
        </section>
      </div>
      <section className={"k360-container " + styles.faq} id="faq">
        <h2>{t("Frequently asked questions", "Частые вопросы", "Domande frequenti", "Foire aux questions")}</h2>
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
