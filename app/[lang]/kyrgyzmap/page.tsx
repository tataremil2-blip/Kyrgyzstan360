import {notFound} from "next/navigation";
import {isLocale} from "@/lib/i18n";
import {metadataFor,pageSchema} from "@/lib/seo";
import {accountIntent,guestPoints} from "@/lib/travel/map-intent";
import {travelSession} from "@/lib/travel/session";
import {previewChallenge,productionChallengeReady} from "@/lib/travel/production";
import catalog from "@/lib/trip-pdf/catalog.json";
import {guideBookProduct} from "../guide-book/product";
import MapUpdates from "../MapUpdates";
import LandingHeader from "../LandingHeader";
import SeoJsonLd from "../SeoJsonLd";
import EmailLogin from "../my-travel/EmailLogin";
import {contactsEnabled} from "@/lib/contacts/registry";
import PremiumRequest from "./PremiumRequest";
import {CompareMaps,Costs,Example} from "./Examples";
import {CompareDrives, MapQuestions} from "./MapPlanning";
import "../phase4-home.css";
import "../landing.css";
import "./kyrgyzmap.css";

type Props=PageProps<"/[lang]/kyrgyzmap">;
export async function generateMetadata({params}:Props) {
  const {lang}=await params;
  if(!isLocale(lang))notFound();
  return metadataFor(lang,"/kyrgyzmap");
}

export default async function KyrgyzMapPage({params,searchParams}:Props) {
  const {lang}=await params;
  if(!isLocale(lang))notFound();
  const ru=lang==="ru";
  const t=(ruText:string,enText:string, it: string, fr: string)=>lang === "ru" ? ruText : lang === "fr" ? fr : lang === "it" ? it : enText;
  const {enabled,active,account}=await travelSession();
  const premiumUrl="https://map.kyrgyzstan360.com/premium?lang="+lang+"&feature=places";
  const preview=process.env.VERCEL_ENV==="preview";
  const showRequest=contactsEnabled() && (preview || (process.env.VERCEL_ENV==="production" && productionChallengeReady()));
  const intent=accountIntent((await searchParams).next);
  const next=/^(stops|preset|place|tour|view|guide)=/.test(intent)?intent:"view=places";
  const route="/"+lang+"/map?"+next+(next.startsWith("guide=")?"&view=tours":"");
  const hasTrip=/^(stops|tour|preset|guide)=/.test(next);
  const open=Object.keys(guestPoints).length, total=Object.keys(catalog.points).length;
  const example="bishkek,burana,chong-kemin,kochkor,kalmak-ashuu-pass,sonkol,mels-pass,tashrabat,kel-suu,tosor-pass,altyn-arashan,bishkek";
  const action=active?t("Открыть карту","Open map", "Apri mappa", "Ouvrir la carte"):account?t("Мой кабинет","My account", "Il mio account", "Mon compte"):!enabled?t("Узнать об условиях доступа","See access details","Scopri come accedere", "Voir les conditions d’accès"):t("Войти по почте","Sign in by email", "Accedi via email", "Se connecter par e-mail");
  const go=active?route:account?"/"+lang+"/my-travel":showRequest&&!enabled?"#premium":"#access";
  const firstVisit=!account && !intent;
  const credit=<a className="ky-credit" href="https://www.openstreetmap.org/copyright" rel="noopener noreferrer" target="_blank">© OpenStreetMap contributors · geoBoundaries</a>;
  return <main className="k360-home k360-landing ky-page">
    <SeoJsonLd data={pageSchema(lang,"/kyrgyzmap")}/>
    <LandingHeader lang={lang} guides/>
    <div className="k360-container">
      <div className="ky-topline">
        {firstVisit
          ? <a className="ky-return" href="#example">{t("Пример на 8 дней", "See an 8-day trip", "Itinerario di 8 giorni", "Itinéraire de 8 jours")} ↓</a>
          : <a className="ky-return" href={route}>← {hasTrip?t("К маршруту","Back to my route", "Torna al mio itinerario", "Retour à mon itinéraire"):t("К карте","Back to the map", "Torna alla mappa", "Retour à la carte")}</a>}
        <span className="ky-label">KyrgyzMap · {t("Карта Эмиля","Emil’s map", "La mappa di Emil", "La carte d’Emil")}</span>
      </div>
      <section className="ky-hero">
        <div>
          <h1>{t("Интерактивная карта Кыргызстана","Interactive travel map of Kyrgyzstan", "Mappa interattiva del Kirghizistan", "Carte interactive du Kirghizistan")}</h1>
          <p>{t("Начните без регистрации. На гостевой карте "+open+" мест, расстояния и время в пути. В Premium доступны все "+total+" мест, ночёвки и примерный бюджет поездки.",
            "Plan a road trip from Bishkek to Issyk-Kul or Song-Kul. Start with "+open+" places on the guest map. Premium opens all "+total+" places, overnight suggestions and a budget for your group.",
            "Organizza un viaggio fai da te da Bishkek ai laghi Issyk-Kul o Song-Kul. Inizia con "+open+" luoghi senza registrarti. Con Premium hai accesso a tutti i "+total+" luoghi, alle soste per la notte e al calcolo dei costi.",
            "Préparez votre road trip de Bichkek à l’Issyk-Koul ou au Son-Koul. Explorez "+open+" lieux sans compte. Avec Premium, accédez aux "+total+" lieux, aux suggestions de nuitées et au budget de votre groupe.")}</p>
          <div className="ky-actions">
            {firstVisit ? <>
              <a className="k360-primary-button" href={route}>{t("Открыть гостевую карту", "Open guest map", "Apri mappa ospite", "Ouvrir la carte en mode invité")} <span aria-hidden="true">→</span></a>
              <a className="ky-jump" href={go}>{enabled?t("Попробовать Premium по почте","Try Premium by email","Prova Premium via email","Essayer Premium par e-mail"):action} <span aria-hidden="true">↓</span></a>
            </> : <>
              <a className="k360-primary-button" href={go}>{action} <span aria-hidden="true">→</span></a>
              <a className="ky-jump" href="#example">{t("Пример поездки","Sample trip", "Esempio di viaggio", "Exemple de voyage")} <span aria-hidden="true">↓</span></a>
            </>}
          </div>
          {enabled&&!account&&<small>{t("Месяц Premium бесплатно · Без автопродления","One free month of Premium · No auto-renewal", "Un mese gratuito di Premium · Nessun rinnovo automatico", "Un mois de Premium offert · Sans renouvellement automatique")}</small>}
          <a className="ky-included" href={showRequest?"#premium":"#updates"}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
              <path d="M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C4 8 4 3 7.5 3 10 3 12 8 12 8ZM12 8C20 8 20 3 16.5 3 14 3 12 8 12 8Z"/>
            </svg>
            {t("Что входит в Premium","What’s included in Premium", "Cosa include Premium", "Ce que comprend Premium")} <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div>
          <CompareMaps lang={lang} open={open} total={total}/>
          {credit}
          {lang==="it"&&<small>Le schermate di esempio mostrano la versione inglese.</small>}
          {lang==="fr"&&<small>Les captures d’écran présentent la version anglaise.</small>}
        </div>
      </section>
      {!ru && <CompareDrives lang={lang}/>}
      <section className="ky-plan" id="example" aria-labelledby="example-heading">
        <span className="ky-label">{t("Пример поездки · 4 человека","Sample trip · 4 travellers", "Esempio di viaggio · 4 persone", "Exemple de voyage · 4 personnes")}</span>
        <h2 id="example-heading">{t("Из Бишкека к Кёль-Суу и обратно","From Bishkek to Kel-Suu and back", "Da Bishkek a Kel-Suu e ritorno", "Aller-retour de Bichkek à Kel-Suu")}</h2>
        <ul>{[t("8 дней","8 days", "8 giorni", "8 jours"),t("7 ночей","7 nights", "7 notti", "7 nuits"),t("12 остановок","12 stops", "12 tappe", "12 étapes"),t("1 668 км","1,668 km", "1.668 km", "1 668 km")].map(item=><li key={item}>{item}</li>)}</ul>
        {!ru && <p className="ky-itinerary">{t("",
          "Follow the route past Burana Tower to Chon-Kemin, then over Kalmak-Ashuu Pass to Song-Kul. The next stretch takes you to Tash Rabat and Kel-Suu. Check border permits before choosing your dates.",
          "Dalla torre di Burana prosegui per Chon-Kemin e raggiungi il lago Song-Kul dal passo Kalmak-Ashuu. Le tappe successive sono Tash Rabat e Kel-Suu. Verifica i permessi per la zona di confine prima di scegliere le date.",
          "Après la tour de Bourana et la vallée de Chon-Kemin, rejoignez le Son-Koul par le col de Kalmak-Ashuu. Poursuivez vers Tach Rabat et le lac Kel-Suu. Renseignez-vous sur le permis frontalier avant de fixer vos dates.")}{" "}
          <a href={`/${lang}/guides/kel-suu-kok-kiya`}>{t("", "Planning a visit to Kel-Suu", "Come visitare Kel-Suu", "Préparer sa visite à Kel-Suu")} →</a>
        </p>}
        <div className="ky-pair">
          <article>
            <h3>{t("01. Выберите места","01. Pick your stops", "01. Scegli le tappe", "01. Choisissez vos étapes")}</h3>
            <p>{t("Начните маршрут без входа. На полной карте ещё "+(total-open)+" мест с фото и советами Эмиля.",
              "Start planning as a guest. The full map adds "+(total-open)+" places with photos and Emil’s tips.", "Inizia come ospite. La mappa completa offre altri "+(total-open)+" luoghi con foto e consigli di Emil.", "Commencez sans vous connecter. La carte complète propose " + (total-open) + " lieux supplémentaires avec des photos et les conseils d’Emil.")}</p>
            <Example lang={lang} id="place" alt={t("Карточка озера Кёль-Суу","Kel-Suu Lake place card", "Scheda del lago Kel-Suu", "Fiche du lac Kel-Suu")}/>
          </article>
          <article>
            <h3>{t("02. Проверьте дорогу","02. Check the drive", "02. Controlla il percorso", "02. Vérifiez le trajet")}</h3>
            <p>{t("Меняйте порядок остановок и сравнивайте расстояние и время в пути. Пунктир ведёт от дороги до метки.",
              "Reorder stops to compare driving distances and times. Dashes mark the gap from road to pin.", "Cambia l’ordine delle tappe per confrontare distanze e tempi di guida. La linea tratteggiata collega la strada al punto sulla mappa.", "Changez l’ordre des étapes pour comparer les distances et les durées. Les pointillés relient la route au lieu à visiter.")}</p>
            <Example lang={lang} id="trip" alt={t("Карта маршрута с двенадцатью остановками","Map showing the 12 stops", "Mappa con le 12 tappe", "Les 12 étapes sur la carte")}/>
            {credit}
            <a className="k360-text-link" href={"/"+lang+"/map?stops="+example} target="_blank" rel="noopener noreferrer">{t("Разобрать маршрут на карте","Explore the sample route", "Esplora l’itinerario di esempio", "Découvrir cet itinéraire")} ↗</a>
          </article>
        </div>
      </section>
      <section className="ky-tools">
        <article>
          <h3>{t("03. Сравните расходы","03. Compare costs", "03. Confronta i costi", "03. Comparez les coûts")}</h3>
          <p>{t("В смете на аренду машины отдельно виден возвратный залог. В цену джип-тура входит работа водителя.",
            "The self-drive estimate lists the refundable deposit separately. The jeep tour includes the driver’s fee.", "La stima del viaggio in autonomia indica separatamente la cauzione rimborsabile. Il tour in fuoristrada include il compenso dell’autista.", "Le budget en autonomie indique la caution remboursable à part. Le circuit en 4×4 comprend la rémunération du chauffeur.")}</p>
          <Costs lang={lang}/>
          <a className="k360-text-link" href={"/"+lang+"/trip-calculator"}>{t("Сравнить сметы для двоих и четверых","Compare costs for two and four", "Confronta i costi per due e quattro persone", "Comparer les coûts pour deux et quatre personnes")} →</a>
        </article>
        <article>
          <h3>{t("04. Распределите ночёвки","04. Plan each night", "04. Scegli dove dormire", "04. Prévoyez vos nuitées")}</h3>
          <p>{t("Карта подскажет, где переночевать. Меняйте число ночей и смотрите жильё на Booking.com у каждой остановки.",
            "Adjust the suggested overnight stops and check Booking.com for accommodation at each one.", "Modifica i pernottamenti suggeriti e cerca un alloggio su Booking.com per ogni tappa.", "Ajustez les nuitées proposées et consultez les hébergements disponibles sur Booking.com pour chaque étape.")}</p>
          <Example lang={lang} id="stays" alt={t("Ночёвки по точкам и поиск жилья","Overnight stops and accommodation search", "Pernottamenti e ricerca di alloggi", "Nuitées et recherche d’hébergement")}/>
          <a className="k360-text-link" href={"/"+lang+"/road-trip-planner"}>{t("Выбрать маршрут по дням","Plan a drive day by day", "Pianifica il viaggio in auto giorno per giorno", "Préparer le trajet jour par jour")} →</a>
        </article>
      </section>
      <section className="ky-export">
        <div>
          <span className="ky-label">{t("В дорогу","On the road", "In viaggio", "En route")}</span>
          <h2>{t("Маршрут и смета в одном PDF","Your route and costs in one PDF", "Itinerario e costi in un solo PDF", "Votre itinéraire et votre budget dans un seul PDF")}</h2>
          <p>{t("Сохраните файл на телефон до выезда. Остановки, расстояния и разбивка расходов будут под рукой без связи. Для перехода по ссылкам на карты и жильё нужен интернет.",
            "Download before you leave to read the stops, distances and itemised costs offline. Map links and accommodation searches need internet access.", "Scarica il file prima di partire per consultare tappe, distanze e costi dettagliati anche offline. Serve una connessione per aprire i link delle mappe e cercare alloggi.", "Avant de partir, téléchargez le PDF pour consulter hors ligne les étapes, les distances et le détail des coûts. Les liens vers la carte et la recherche d’hébergements nécessitent une connexion.")}</p>
          <a className="k360-text-link" href={go}>{action} →</a>
        </div>
        <div className="ky-pages">
          <Example lang={lang} id="pdf-route" alt={t("Страница PDF с маршрутом","Route overview PDF page", "Pagina del PDF con l’itinerario", "Aperçu de l’itinéraire en PDF")}/>
          <Example lang={lang} id="pdf-costs" alt={t("Страница PDF со сметой","Detailed budget PDF page", "Pagina del PDF con la stima dettagliata", "Budget détaillé en PDF")}/>
        </div>
      </section>
      <MapUpdates lang={lang} places={total}/>
      <section id="access" className="ky-access">
        <div>
          <span className="ky-label">KyrgyzMap</span>
          <h2>{active?t("Premium уже открыт","Premium is active", "Premium attivo", "Premium est actif"):account?t("Доступ к Premium закончился","Your Premium access has ended", "L’accesso Premium è terminato", "Votre accès Premium a expiré"):!enabled?"KyrgyzMap Premium":t("Месяц Premium бесплатно","Try Premium free for a month", "Prova Premium gratis per un mese", "Essayer Premium gratuitement pendant un mois")}</h2>
          {enabled&&!account&&<p>{t("После первого подтверждения почты вам доступны все функции Premium на один календарный месяц. Повторный вход не продлевает срок. Автоматических списаний нет.",
            "Your first email verification unlocks every Premium feature for one calendar month. Signing in again won’t restart the trial. There’s no automatic charge.", "La prima volta che confermi l’email hai un mese di calendario per provare gratuitamente tutte le funzioni Premium. Gli accessi successivi non prolungano la prova. Nessun addebito automatico.", "La première confirmation de votre adresse e-mail débloque toutes les fonctions Premium pendant un mois. Une nouvelle connexion ne relance pas l’essai. Aucun prélèvement automatique.")}</p>}
          {account&&active&&<p>{account.previewPremium?t("Тестовый Premium по ","Premium preview through ", "Anteprima Premium fino al ", "Aperçu Premium jusqu’au "):t("Premium действует до ","Premium is active until ", "Premium attivo fino al ", "Accès Premium actif jusqu’au ")}{new Date(account.previewPremium?account.premiumUntil-1:account.premiumUntil).toLocaleDateString(ru ? "ru-RU" : lang === "fr" ? "fr-FR" : lang === "it" ? "it-IT" : "en-GB",{dateStyle:"long",timeZone:"Asia/Bishkek"})}</p>}
          {hasTrip&&!account&&<p><strong>{t("Откройте письмо в этом браузере, чтобы вернуться к выбранному маршруту.","Open the email in this browser to resume your route.", "Apri l’email in questo browser per riprendere il tuo itinerario.", "Ouvrez l’e-mail dans ce navigateur pour retrouver votre itinéraire.")}</strong></p>}
          <p>{t("В Premium избранные места синхронизируются между устройствами. Маршруты и сметы остаются в этом браузере. Перед поездкой скачайте PDF.",
            "Premium syncs favourite places across devices. Routes and estimates stay in this browser. Download a PDF before you travel.", "Con Premium i preferiti si sincronizzano tra dispositivi. Itinerari e stime restano in questo browser. Scarica il PDF prima di partire.", "Premium synchronise vos favoris entre vos appareils. Les itinéraires et les budgets restent dans ce navigateur. Téléchargez le PDF avant de partir.")}</p>
        </div>
        {account?<a className="k360-primary-button" href={go}>{action} →</a>
          :enabled?<EmailLogin lang={lang} next={next} previewLogin={previewChallenge()}/>
          :<div><p role="status">{t("Вход по почте сейчас недоступен. Пока можно собрать маршрут на гостевой карте.","Email sign-in is currently unavailable. You can still plan a guest route.", "L’accesso via email è temporaneamente non disponibile. Puoi comunque pianificare un itinerario come ospite.", "La connexion par e-mail est indisponible. Vous pouvez préparer un itinéraire sur la carte publique.")}</p>
            <a className="k360-text-link" href={route}>{t("К карте","Go to map", "Vai alla mappa", "Accéder à la carte")} →</a></div>}
      </section>
      <section id="premium" className="ky-access">
        <div>
          <span className="ky-label">KyrgyzMap Premium</span>
          <h2>{t("В дорогу с KyrgyzMap","Take KyrgyzMap with you", "Porta KyrgyzMap con te", "Emportez KyrgyzMap avec vous")}</h2>
          <p>{t("Уникальные места, авторские маршруты, советы местных и PDF поездки.",
            "Explore unique places, local tips, curated routes and trip PDFs.", "Scopri luoghi insoliti, consigli locali, itinerari selezionati e PDF di viaggio.", "Découvrez des lieux insolites, des conseils locaux, des itinéraires et des carnets de voyage en PDF.")}</p>
          <strong>{active?t("Вам доступно в Premium","Your Premium tools", "I tuoi strumenti Premium", "Vos outils Premium"):t("Возможности Premium","Premium features", "Funzioni Premium", "Fonctions Premium")}</strong>
          <ul>
            <li>{t("Установите KyrgyzMap на телефон.","Install KyrgyzMap on your phone.", "Installa KyrgyzMap sul telefono.", "Installez KyrgyzMap sur votre téléphone.")}</li>
            <li>{t("Скачайте обзорную карту Кыргызстана и открывайте сохранённые места без сети.","Download a Kyrgyzstan overview map and browse saved places offline.", "Scarica la mappa generale del Kirghizistan e consulta i luoghi salvati anche offline.", "Téléchargez la carte générale du Kirghizistan et consultez vos lieux enregistrés hors ligne.")}</li>
            <li>{t("Экспортируйте все места в один файл KML для Google My Maps.","Export all places in one KML file for Google My Maps.", "Esporta tutti i luoghi in un file KML per Google My Maps.", "Exportez tous les lieux dans un seul fichier KML pour Google My Maps.")}</li>
            <li>{t("Делитесь готовыми маршрутами с другими пользователями Premium.","Share routes with other Premium members.", "Condividi gli itinerari con altri utenti Premium.", "Partagez vos itinéraires avec d’autres membres Premium.")}</li>
            <li>{t("GPX-треки готовых и своих маршрутов.","GPX tracks for ready-made and custom trips.", "Tracce GPX per itinerari già pronti e personalizzati.", "Traces GPX pour nos circuits et vos propres itinéraires.")}{" "}
              <a href={`/${lang}/guides/kyrgyzstan-4x4-gpx`}>
                {t("Как скачать и проверить GPX", "How to export and check a GPX file", "Come esportare e verificare un file GPX", "Comment exporter et vérifier une trace GPX")} →
              </a>
            </li>
            <li>{t("Сохраняйте избранные места и синхронизируйте их между устройствами.","Save and sync your favorite places.", "Salva e sincronizza i tuoi luoghi preferiti.", "Enregistrez et synchronisez vos favoris.")}</li>
          </ul>
          <p>{active
            ? t("Откройте меню карты и нажмите «Установить KyrgyzMap на рабочий стол».","Open the map menu and select “Add KyrgyzMap to your home screen”.", "Apri il menu della mappa e seleziona «Aggiungi KyrgyzMap alla schermata Home».", "Ouvrez le menu de la carte et choisissez « Ajouter KyrgyzMap à l’écran d’accueil ».")
            : !enabled?t("Условия доступа к Premium","Premium access details","Accesso a Premium","Accès Premium"): t("Все функции карты доступны и в пробный месяц. Чтобы оформить Premium на год, оставьте заявку. Условия подтвердим отдельно.","The free month includes all map features. Request a year of Premium and we’ll confirm the details separately.", "Il mese gratuito include tutte le funzioni della mappa. Per un anno di Premium invia una richiesta. Ti contatteremo per confermare i dettagli.", "Toutes les fonctions sont incluses pendant le mois gratuit. Demandez une année de Premium et nous vous confirmerons les modalités.")}</p>
        </div>
        {active?<a className="k360-primary-button" href={route}>{action} →</a>:
          showRequest?<PremiumRequest lang={lang} contactUrl={premiumUrl} preview={preview}/>:
          <a className="k360-primary-button" href={premiumUrl}>
            {t("Заявка на год Premium — $14.99","Request a year of Premium — $14.99", "Richiedi un anno di Premium · 14,99 $", "Demander un an de Premium — 14,99 $")} →
          </a>}
      </section>
      {!ru && enabled && <MapQuestions lang={lang}/>}
      <a className="ky-book" href={"/"+lang+"/guide-book"}>
        <div><h3>{t("Гайдбук по Кыргызстану ","Kyrgyzstan guidebook ", "Guida del Kirghizistan ", "Guide du Kirghizistan ")}{guideBookProduct.updateYear}</h3>
          <p>{t("Отдельный PDF на английском языке. Посмотрите примеры страниц и условия покупки.",
            "A separate English PDF. See sample pages and purchase options.", "Puoi acquistare la guida in PDF anche separatamente. Sfoglia le pagine di esempio e scopri come ordinarla.", "Le guide PDF est vendu séparément. Consultez un extrait et les options d’achat.")}</p></div>
        <strong>{ru?guideBookProduct.priceRu:guideBookProduct.price} →</strong>
      </a>
    </div>
  </main>;
}
