import {notFound} from "next/navigation";
import {isLocale} from "@/lib/i18n";
import {metadataFor,pageSchema} from "@/lib/seo";
import {accountIntent,guestPoints} from "@/lib/travel/map-intent";
import {travelSession} from "@/lib/travel/session";
import {previewChallenge} from "@/lib/travel/production";
import catalog from "@/lib/trip-pdf/catalog.json";
import {guideBookProduct} from "../guide-book/product";
import MapUpdates from "../MapUpdates";
import LandingHeader from "../LandingHeader";
import SeoJsonLd from "../SeoJsonLd";
import EmailLogin from "../my-travel/EmailLogin";
import {CompareMaps,Costs,Example} from "./Examples";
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
  const t=(ruText:string,enText:string, it: string)=>lang === "ru" ? ruText : lang === "it" ? it : enText;
  const {enabled,active,account}=await travelSession();
  const intent=accountIntent((await searchParams).next);
  const next=/^(stops|preset|place|tour|view|guide)=/.test(intent)?intent:"view=places";
  const route="/"+lang+"/map?"+next+(next.startsWith("guide=")?"&view=tours":"");
  const hasTrip=/^(stops|tour|preset|guide)=/.test(next);
  const open=Object.keys(guestPoints).length, total=Object.keys(catalog.points).length;
  const example="bishkek,burana,chong-kemin,kochkor,kalmak-ashuu-pass,sonkol,mels-pass,tashrabat,kel-suu,tosor-pass,altyn-arashan,bishkek";
  const action=active?t("Открыть карту","Open map", "Apri mappa"):account?t("Мой кабинет","My account", "Il mio account"):!enabled?t("Узнать об условиях доступа","See access details","Scopri come accedere"):t("Войти по почте","Sign in by email", "Accedi via email");
  const go=active?route:account?"/"+lang+"/my-travel":"#access";
  const credit=<a className="ky-credit" href="https://www.openstreetmap.org/copyright" rel="noopener noreferrer" target="_blank">© OpenStreetMap contributors · geoBoundaries</a>;
  return <main className="k360-home k360-landing ky-page">
    <SeoJsonLd data={pageSchema(lang,"/kyrgyzmap")}/>
    <LandingHeader lang={lang} guides/>
    <div className="k360-container">
      <div className="ky-topline">
        <a className="ky-return" href={route}>← {hasTrip?t("К маршруту","Back to my route", "Torna al mio itinerario"):t("К карте","Back to the map", "Torna alla mappa")}</a>
        <span className="ky-label">KyrgyzMap · {t("Карта Эмиля","Emil’s map", "La mappa di Emil")}</span>
      </div>
      <section className="ky-hero">
        <div>
          <h1>{t("Интерактивная карта Кыргызстана","Interactive travel map of Kyrgyzstan", "Mappa interattiva del Kirghizistan")}</h1>
          <p>{t("Выбирайте из "+total+" мест с советами Эмиля. Карта подскажет, где переночевать и сколько будет стоить поездка для вашей группы.",
            "Choose from "+total+" places with tips from Emil. Get suggestions for overnight stops and see what the trip will cost your group.", "Scegli fra "+total+" luoghi con i consigli di Emil. La mappa ti suggerisce dove dormire e quanto spenderà il tuo gruppo.")}</p>
          <div className="ky-actions">
            <a className="k360-primary-button" href={go}>{action} <span aria-hidden="true">→</span></a>
            <a className="ky-jump" href="#example">{t("Пример поездки","Sample trip", "Esempio di viaggio")} <span aria-hidden="true">↓</span></a>
          </div>
          {!account&&<small>{t("Месяц Premium бесплатно · Без автопродления","One free month of Premium · No auto-renewal", "Un mese gratuito di Premium · Nessun rinnovo automatico")}</small>}
          <a className="ky-included" href="#updates">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
              <path d="M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C4 8 4 3 7.5 3 10 3 12 8 12 8ZM12 8C20 8 20 3 16.5 3 14 3 12 8 12 8Z"/>
            </svg>
            {t("Что входит в Premium","What’s included in Premium", "Cosa include Premium")} <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div>
          <CompareMaps lang={lang} open={open} total={total}/>
          {credit}
          {lang==="it"&&<small>Le schermate di esempio mostrano la versione inglese.</small>}
        </div>
      </section>
      <section className="ky-plan" id="example" aria-labelledby="example-heading">
        <span className="ky-label">{t("Пример поездки · 4 человека","Sample trip · 4 travellers", "Esempio di viaggio · 4 persone")}</span>
        <h2 id="example-heading">{t("Из Бишкека к Кёль-Суу и обратно","From Bishkek to Kel-Suu and back", "Da Bishkek a Kel-Suu e ritorno")}</h2>
        <ul>{[t("8 дней","8 days", "8 giorni"),t("7 ночей","7 nights", "7 notti"),t("12 остановок","12 stops", "12 tappe"),t("1 668 км","1,668 km", "1.668 km")].map(item=><li key={item}>{item}</li>)}</ul>
        <div className="ky-pair">
          <article>
            <h3>{t("01. Выберите места","01. Pick your stops", "01. Scegli le tappe")}</h3>
            <p>{t("Начните маршрут без входа. На полной карте ещё "+(total-open)+" мест с фото и советами Эмиля.",
              "Start planning as a guest. The full map adds "+(total-open)+" places with photos and Emil’s tips.", "Inizia come ospite. La mappa completa offre altri "+(total-open)+" luoghi con foto e consigli di Emil.")}</p>
            <Example lang={lang} id="place" alt={t("Карточка озера Кёль-Суу","Kel-Suu Lake place card", "Scheda del lago Kel-Suu")}/>
          </article>
          <article>
            <h3>{t("02. Проверьте дорогу","02. Check the drive", "02. Controlla il percorso")}</h3>
            <p>{t("Меняйте порядок остановок и сравнивайте расстояние и время в пути. Пунктир ведёт от дороги до метки.",
              "Reorder stops to compare driving distances and times. Dashes mark the gap from road to pin.", "Cambia l’ordine delle tappe per confrontare distanze e tempi di guida. La linea tratteggiata collega la strada al punto sulla mappa.")}</p>
            <Example lang={lang} id="trip" alt={t("Карта маршрута с двенадцатью остановками","Map showing the 12 stops", "Mappa con le 12 tappe")}/>
            {credit}
            <a className="k360-text-link" href={"/"+lang+"/map?stops="+example} target="_blank" rel="noopener noreferrer">{t("Разобрать маршрут на карте","Explore the sample route", "Esplora l’itinerario di esempio")} ↗</a>
          </article>
        </div>
      </section>
      <section className="ky-tools">
        <article>
          <h3>{t("03. Сравните расходы","03. Compare costs", "03. Confronta i costi")}</h3>
          <p>{t("В смете на аренду машины отдельно виден возвратный залог. В цену джип-тура входит работа водителя.",
            "The self-drive estimate lists the refundable deposit separately. The jeep tour includes the driver’s fee.", "La stima del viaggio in autonomia indica separatamente la cauzione rimborsabile. Il tour in fuoristrada include il compenso dell’autista.")}</p>
          <Costs lang={lang}/>
          <a className="k360-text-link" href={"/"+lang+"/trip-calculator"}>{t("Сравнить сметы для двоих и четверых","Compare costs for two and four", "Confronta i costi per due e quattro persone")} →</a>
        </article>
        <article>
          <h3>{t("04. Распределите ночёвки","04. Plan each night", "04. Scegli dove dormire")}</h3>
          <p>{t("Карта подскажет, где переночевать. Меняйте число ночей и смотрите жильё на Booking.com у каждой остановки.",
            "Adjust the suggested overnight stops and check Booking.com for accommodation at each one.", "Modifica i pernottamenti suggeriti e cerca un alloggio su Booking.com per ogni tappa.")}</p>
          <Example lang={lang} id="stays" alt={t("Ночёвки по точкам и поиск жилья","Overnight stops and accommodation search", "Pernottamenti e ricerca di alloggi")}/>
          <a className="k360-text-link" href={"/"+lang+"/road-trip-planner"}>{t("Выбрать маршрут по дням","Plan a drive day by day", "Pianifica il viaggio in auto giorno per giorno")} →</a>
        </article>
      </section>
      <section className="ky-export">
        <div>
          <span className="ky-label">{t("В дорогу","On the road", "In viaggio")}</span>
          <h2>{t("Маршрут и смета в одном PDF","Your route and costs in one PDF", "Itinerario e costi in un solo PDF")}</h2>
          <p>{t("Сохраните файл на телефон до выезда. Остановки, расстояния и разбивка расходов будут под рукой без связи. Для перехода по ссылкам на карты и жильё нужен интернет.",
            "Download before you leave to read the stops, distances and itemised costs offline. Map links and accommodation searches need internet access.", "Scarica il file prima di partire per consultare tappe, distanze e costi dettagliati anche offline. Serve una connessione per aprire i link delle mappe e cercare alloggi.")}</p>
          <a className="k360-text-link" href={go}>{action} →</a>
        </div>
        <div className="ky-pages">
          <Example lang={lang} id="pdf-route" alt={t("Страница PDF с маршрутом","Route overview PDF page", "Pagina del PDF con l’itinerario")}/>
          <Example lang={lang} id="pdf-costs" alt={t("Страница PDF со сметой","Detailed budget PDF page", "Pagina del PDF con la stima dettagliata")}/>
        </div>
      </section>
      <MapUpdates lang={lang} places={total}/>
      <section id="access" className="ky-access">
        <div>
          <span className="ky-label">KyrgyzMap</span>
          <h2>{active?t("Premium уже открыт","Premium is active", "Premium attivo"):account?t("Доступ к Premium закончился","Your Premium access has ended", "L’accesso Premium è terminato"):t("Месяц Premium бесплатно","Try Premium free for a month", "Prova Premium gratis per un mese")}</h2>
          {!account&&<p>{t("После первого подтверждения почты вам доступны все функции Premium на один календарный месяц. Повторный вход не продлевает срок. Автоматических списаний нет.",
            "Your first email verification unlocks every Premium feature for one calendar month. Signing in again won’t restart the trial. There’s no automatic charge.", "La prima volta che confermi l’email hai un mese di calendario per provare gratuitamente tutte le funzioni Premium. Gli accessi successivi non prolungano la prova. Nessun addebito automatico.")}</p>}
          {account&&active&&<p>{account.previewPremium?t("Тестовый Premium по ","Premium preview through ", "Anteprima Premium fino al "):t("Premium действует до ","Premium is active until ", "Premium attivo fino al ")}{new Date(account.previewPremium?account.premiumUntil-1:account.premiumUntil).toLocaleDateString(ru ? "ru-RU" : lang === "it" ? "it-IT" : "en-GB",{dateStyle:"long",timeZone:"Asia/Bishkek"})}</p>}
          {hasTrip&&!account&&<p><strong>{t("Откройте письмо в этом браузере, чтобы вернуться к выбранному маршруту.","Open the email in this browser to resume your route.", "Apri l’email in questo browser per riprendere il tuo itinerario.")}</strong></p>}
          <p>{t("В Premium избранные места синхронизируются между устройствами. Маршруты и сметы остаются в этом браузере. Перед поездкой скачайте PDF.",
            "Premium syncs favourite places across devices. Routes and estimates stay in this browser. Download a PDF before you travel.", "Con Premium i preferiti si sincronizzano tra dispositivi. Itinerari e stime restano in questo browser. Scarica il PDF prima di partire.")}</p>
        </div>
        {account?<a className="k360-primary-button" href={go}>{action} →</a>
          :enabled?<EmailLogin lang={lang} next={next} previewLogin={previewChallenge()}/>
          :<div><p role="status">{t("Вход по почте сейчас недоступен. Пока можно собрать маршрут на гостевой карте.","Email sign-in is currently unavailable. You can still plan a guest route.", "L’accesso via email è temporaneamente non disponibile. Puoi comunque pianificare un itinerario come ospite.")}</p>
            <a className="k360-text-link" href={route}>{t("К карте","Go to map", "Vai alla mappa")} →</a></div>}
      </section>
      <section id="premium" className="ky-access">
        <div>
          <span className="ky-label">KyrgyzMap Premium</span>
          <h2>{t("В дорогу с KyrgyzMap","Take KyrgyzMap with you", "Porta KyrgyzMap con te")}</h2>
          <p>{t("Уникальные места, авторские маршруты, советы местных и PDF поездки.",
            "Explore unique places, local tips, curated routes and trip PDFs.", "Scopri luoghi insoliti, consigli locali, itinerari selezionati e PDF di viaggio.")}</p>
          <strong>{active?t("Вам доступно в Premium","Your Premium tools", "I tuoi strumenti Premium"):t("Возможности Premium","Premium features", "Funzioni Premium")}</strong>
          <ul>
            <li>{t("Установите KyrgyzMap на телефон.","Install KyrgyzMap on your phone.", "Installa KyrgyzMap sul telefono.")}</li>
            <li>{t("Скачайте обзорную карту Кыргызстана и открывайте сохранённые места без сети.","Download a Kyrgyzstan overview map and browse saved places offline.", "Scarica la mappa generale del Kirghizistan e consulta i luoghi salvati anche offline.")}</li>
            <li>{t("Экспортируйте все места в один файл KML для Google My Maps.","Export all places in one KML file for Google My Maps.", "Esporta tutti i luoghi in un file KML per Google My Maps.")}</li>
            <li>{t("Делитесь готовыми маршрутами с другими пользователями Premium.","Share routes with other Premium members.", "Condividi gli itinerari con altri utenti Premium.")}</li>
            <li>{t("GPX-треки готовых и своих маршрутов.","GPX tracks for ready-made and custom trips.", "Tracce GPX per itinerari già pronti e personalizzati.")}</li>
            <li>{t("Сохраняйте избранные места и синхронизируйте их между устройствами.","Save and sync your favorite places.", "Salva e sincronizza i tuoi luoghi preferiti.")}</li>
          </ul>
          <p>{active
            ? t("Откройте меню карты и нажмите «Установить KyrgyzMap на рабочий стол».","Open the map menu and select “Add KyrgyzMap to your home screen”.", "Apri il menu della mappa e seleziona «Aggiungi KyrgyzMap alla schermata Home».")
            : t("Все функции карты доступны и в пробный месяц. Чтобы оформить Premium на год, оставьте заявку. Условия подтвердим отдельно.","The free month includes all map features. Request a year of Premium and we’ll confirm the details separately.", "Il mese gratuito include tutte le funzioni della mappa. Per un anno di Premium invia una richiesta. Ti contatteremo per confermare i dettagli.")}</p>
        </div>
        {active?<a className="k360-primary-button" href={route}>{action} →</a>:
          <a className="k360-primary-button" href={"https://map.kyrgyzstan360.com/premium?lang="+lang+"&feature=places"}>
            {t("Заявка на год Premium — $14.99","Request a year of Premium — $14.99", "Richiedi un anno di Premium · 14,99 $")} →
          </a>}
      </section>
      <a className="ky-book" href={"/"+lang+"/guide-book"}>
        <div><h3>{t("Гайдбук по Кыргызстану ","Kyrgyzstan guidebook ", "Guida del Kirghizistan ")}{guideBookProduct.updateYear}</h3>
          <p>{t("Отдельный PDF на английском языке. Посмотрите примеры страниц и условия покупки.",
            "A separate English PDF. See sample pages and purchase options.", "Puoi acquistare la guida in PDF anche separatamente. Sfoglia le pagine di esempio e scopri come ordinarla.")}</p></div>
        <strong>{ru?guideBookProduct.priceRu:guideBookProduct.price} →</strong>
      </a>
    </div>
  </main>;
}
