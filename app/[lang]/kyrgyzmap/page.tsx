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
  const t=(ruText:string,enText:string)=>ru?ruText:enText;
  const {enabled,active,account}=await travelSession();
  const intent=accountIntent((await searchParams).next);
  const next=/^(stops|preset|place|tour|view|guide)=/.test(intent)?intent:"view=places";
  const route="/"+lang+"/map?"+next+(next.startsWith("guide=")?"&view=tours":"");
  const hasTrip=/^(stops|tour|preset|guide)=/.test(next);
  const open=Object.keys(guestPoints).length, total=Object.keys(catalog.points).length;
  const example="bishkek,burana,chong-kemin,kochkor,kalmak-ashuu-pass,sonkol,mels-pass,tashrabat,kel-suu,tosor-pass,altyn-arashan,bishkek";
  const action=active?t("Открыть карту","Open map"):account?t("Мой кабинет","My account"):t("Войти по почте","Sign in by email");
  const go=active?route:account?"/"+lang+"/my-travel":"#access";
  const credit=<a className="ky-credit" href="https://www.openstreetmap.org/copyright" rel="noopener noreferrer" target="_blank">© OpenStreetMap contributors · geoBoundaries</a>;
  return <main className="k360-home k360-landing ky-page">
    <SeoJsonLd data={pageSchema(lang,"/kyrgyzmap")}/>
    <LandingHeader lang={lang} guides/>
    <div className="k360-container">
      <div className="ky-topline">
        <a className="ky-return" href={route}>← {hasTrip?t("К маршруту","Back to my route"):t("К карте","Back to the map")}</a>
        <span className="ky-label">KyrgyzMap · {t("Карта Эмиля","Emil’s map")}</span>
      </div>
      <section className="ky-hero">
        <div>
          <h1>{t("Интерактивная карта Кыргызстана","Interactive travel map of Kyrgyzstan")}</h1>
          <p>{t("Выбирайте из "+total+" мест с советами Эмиля. Карта подскажет, где переночевать и сколько будет стоить поездка для вашей группы.",
            "Choose from "+total+" places with tips from Emil. Get suggestions for overnight stops and see what the trip will cost your group.")}</p>
          <div className="ky-actions">
            <a className="k360-primary-button" href={go}>{action} <span aria-hidden="true">→</span></a>
            <a className="ky-jump" href="#example">{t("Пример поездки","Sample trip")} <span aria-hidden="true">↓</span></a>
          </div>
          {!account&&<small>{t("Месяц бесплатно · Без автопродления","One month free · No auto-renewal")}</small>}
          <a className="ky-included" href="#updates">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
              <path d="M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C4 8 4 3 7.5 3 10 3 12 8 12 8ZM12 8C20 8 20 3 16.5 3 14 3 12 8 12 8Z"/>
            </svg>
            {t("Что вы получите при покупке карты","What you get when you buy the map")} <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div>
          <CompareMaps lang={lang} open={open} total={total}/>
          {credit}
        </div>
      </section>
      <section className="ky-plan" id="example" aria-labelledby="example-heading">
        <span className="ky-label">{t("Пример поездки · 4 человека","Sample trip · 4 travellers")}</span>
        <h2 id="example-heading">{t("Из Бишкека к Кёль-Суу и обратно","From Bishkek to Kel-Suu and back")}</h2>
        <ul>{[t("8 дней","8 days"),t("7 ночей","7 nights"),t("12 остановок","12 stops"),t("1 668 км","1,668 km")].map(item=><li key={item}>{item}</li>)}</ul>
        <div className="ky-pair">
          <article>
            <h3>{t("01. Выберите места","01. Pick your stops")}</h3>
            <p>{t("Начните маршрут без входа. На полной карте ещё "+(total-open)+" мест с фото и советами Эмиля.",
              "Start planning as a guest. The full map adds "+(total-open)+" places with photos and Emil’s tips.")}</p>
            <Example lang={lang} id="place" alt={t("Карточка озера Кёль-Суу","Kel-Suu Lake place card")}/>
          </article>
          <article>
            <h3>{t("02. Проверьте дорогу","02. Check the drive")}</h3>
            <p>{t("Меняйте порядок остановок и сравнивайте расстояние и время в пути. Пунктир ведёт от дороги до метки.",
              "Reorder stops to compare driving distances and times. Dashes mark the gap from road to pin.")}</p>
            <Example lang={lang} id="trip" alt={t("Карта маршрута с двенадцатью остановками","Map showing the 12 stops")}/>
            {credit}
            <a className="k360-text-link" href={"/"+lang+"/map?stops="+example} target="_blank" rel="noopener noreferrer">{t("Разобрать маршрут на карте","Explore the sample route")} ↗</a>
          </article>
        </div>
      </section>
      <section className="ky-tools">
        <article>
          <h3>{t("03. Сравните расходы","03. Compare costs")}</h3>
          <p>{t("В смете на аренду машины отдельно виден возвратный залог. В цену джип-тура входит работа водителя.",
            "The self-drive estimate lists the refundable deposit separately. The jeep tour includes the driver’s fee.")}</p>
          <Costs lang={lang}/>
          <a className="k360-text-link" href={"/"+lang+"/trip-calculator"}>{t("Сравнить сметы для двоих и четверых","Compare costs for two and four")} →</a>
        </article>
        <article>
          <h3>{t("04. Распределите ночёвки","04. Plan each night")}</h3>
          <p>{t("Карта подскажет, где переночевать. Меняйте число ночей и смотрите жильё на Booking.com у каждой остановки.",
            "Adjust the suggested overnight stops and check Booking.com for accommodation at each one.")}</p>
          <Example lang={lang} id="stays" alt={t("Ночёвки по точкам и поиск жилья","Overnight stops and accommodation search")}/>
          <a className="k360-text-link" href={"/"+lang+"/road-trip-planner"}>{t("Выбрать маршрут по дням","Plan a drive day by day")} →</a>
        </article>
      </section>
      <section className="ky-export">
        <div>
          <span className="ky-label">{t("В дорогу","On the road")}</span>
          <h2>{t("Маршрут и смета в одном PDF","Your route and costs in one PDF")}</h2>
          <p>{t("Сохраните файл на телефон до выезда. Остановки, расстояния и разбивка расходов будут под рукой без связи. Для перехода по ссылкам на карты и жильё нужен интернет.",
            "Download before you leave to read the stops, distances and itemised costs offline. Map links and accommodation searches need internet access.")}</p>
          <a className="k360-text-link" href={go}>{action} →</a>
        </div>
        <div className="ky-pages">
          <Example lang={lang} id="pdf-route" alt={t("Страница PDF с маршрутом","Route overview PDF page")}/>
          <Example lang={lang} id="pdf-costs" alt={t("Страница PDF со сметой","Detailed budget PDF page")}/>
        </div>
      </section>
      <MapUpdates ru={ru} places={total}/>
      <section id="access" className="ky-access">
        <div>
          <span className="ky-label">KyrgyzMap</span>
          <h2>{active?t("Карта уже открыта","Your map is unlocked"):account?t("Бесплатный доступ закончился","Your free access has ended"):t("Откройте карту на месяц","Try the full map for a month")}</h2>
          {!account&&<p>{t("Попробуйте карту бесплатно в течение одного календарного месяца с первого подтверждения почты. Повторный вход не продлевает срок. Автоматических списаний нет.",
            "Try the map free for one calendar month from your first email verification. Signing in again won’t restart the trial. There’s no automatic charge.")}</p>}
          {account&&active&&<p>{account.previewPremium?t("Тестовый Premium по ","Premium preview through "):account.premiumUntil?"Premium · ":t("Бесплатный доступ до ","Free access until ")}{new Date(account.previewPremium?account.premiumUntil-1:account.premiumUntil||account.mapAccessUntil).toLocaleDateString(ru?"ru-RU":"en-GB",{dateStyle:"long",timeZone:"Asia/Bishkek"})}</p>}
          {hasTrip&&!account&&<p><strong>{t("Откройте письмо в этом браузере, чтобы вернуться к выбранному маршруту.","Open the email in this browser to resume your route.")}</strong></p>}
          <p>{t("Маршруты и сметы хранятся только в вашем браузере. На другом устройстве откроется карта, а в дорогу можно взять скачанный PDF.",
            "Your routes and estimates stay in this browser. Sign in on another device to use the map and take your trip with you as a downloaded PDF.")}</p>
        </div>
        {account?<a className="k360-primary-button" href={go}>{action} →</a>
          :enabled?<EmailLogin ru={ru} next={next} previewLogin={previewChallenge()}/>
          :<div><p role="status">{t("Вход по почте сейчас недоступен. Пока можно собрать маршрут на гостевой карте.","Email sign-in is currently unavailable. You can still plan a guest route.")}</p>
            <a className="k360-text-link" href={route}>{t("К карте","Go to map")} →</a></div>}
      </section>
      <section className="ky-access">
        <div>
          <span className="ky-label">KyrgyzMap Premium · {t("1 год","1 year")}</span>
          <h2>{t("В дорогу с KyrgyzMap","Take KyrgyzMap with you")}</h2>
          <p>{t("Уникальные места, авторские маршруты, советы местных и PDF поездки.",
            "Explore unique places, local tips, curated routes and trip PDFs.")}</p>
          <strong>{account?.premiumUntil?t("Вам доступно в Premium","Your Premium tools"):t("Скоро в Premium","Coming soon to Premium")}</strong>
          <ul>
            <li>{t("Установите KyrgyzMap на телефон.","Install KyrgyzMap on your phone.")}</li>
            <li>{t("Скачайте обзорную карту Кыргызстана и открывайте сохранённые места без сети.","Download a Kyrgyzstan overview map and browse saved places offline.")}</li>
            <li>{t("Все доступные локации одним файлом для Google Maps через My Maps.","Export all unlocked places to Google My Maps in one file.")}</li>
            <li>{t("GPX-треки готовых и своих маршрутов.","GPX tracks for ready-made and custom trips.")}</li>
            <li>{t("Сохраняйте избранные места и синхронизируйте их между устройствами.","Save and sync your favorite places.")}</li>
          </ul>
          <p>{account?.premiumUntil
            ? t("Откройте меню карты и выберите KyrgyzMap Premium.","Open the map menu and select KyrgyzMap Premium.")
            : t("Оставьте заявку. Условия подтвердим отдельно.","Request access. We’ll confirm details separately.")}</p>
        </div>
        {account?.premiumUntil?<a className="k360-primary-button" href={route}>{action} →</a>:
          <a className="k360-primary-button" href={"https://map.kyrgyzstan360.com/premium?lang="+lang+"&feature=places"}>
            {t("Получить полный доступ — $14.99","Get full access — $14.99")} →
          </a>}
      </section>
      <a className="ky-book" href={"/"+lang+"/guide-book"}>
        <div><h3>{t("Гайдбук по Кыргызстану ","Kyrgyzstan guidebook ")}{guideBookProduct.updateYear}</h3>
          <p>{t("Отдельный PDF на английском языке. Посмотрите примеры страниц и условия покупки.",
            "A separate English PDF. See sample pages and purchase options.")}</p></div>
        <strong>{ru?guideBookProduct.priceRu:guideBookProduct.price} →</strong>
      </a>
    </div>
  </main>;
}
