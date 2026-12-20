import Image from "next/image";
import {notFound} from "next/navigation";
import {isLocale} from "@/lib/i18n";
import {metadataFor,pageSchema} from "@/lib/seo";
import {accountIntent,guestPoints} from "@/lib/travel/map-intent";
import {travelSession} from "@/lib/travel/session";
import {previewChallenge} from "@/lib/travel/production";
import catalog from "@/lib/trip-pdf/catalog.json";
import {guideBookProduct} from "../guide-book/product";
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

export default async function Year({params,searchParams}:Props) {
  const {lang}=await params;
  if(!isLocale(lang))notFound();
  const ru=lang==="ru";
  const t=(ruText:string,enText:string)=>ru?ruText:enText;
  const {enabled,active,account}=await travelSession();
  const intent=accountIntent((await searchParams).next);
  const next=/^(stops|preset|place|tour|view)=/.test(intent)?intent:"view=places";
  const route="/"+lang+"/map?"+next;
  const hasTrip=/^(stops|tour|preset)=/.test(next);
  const open=Object.keys(guestPoints).length, total=Object.keys(catalog.points).length;
  const example="bishkek,burana,chong-kemin,kochkor,kalmak-ashuu-pass,sonkol,mels-pass,tashrabat,kel-suu,tosor-pass,altyn-arashan,bishkek";
  const action=active?t("Открыть полную карту","Open full map"):account?t("Мой кабинет","My account"):t("Открыть бесплатно на год","Get a free year");
  const go=active?route:account?"/"+lang+"/my-travel":"#access";
  const credit=<a className="ky-credit" href="https://www.openstreetmap.org/copyright" rel="noopener noreferrer" target="_blank">© OpenStreetMap contributors · geoBoundaries</a>;
  return <main className="k360-home k360-landing ky-page">
    <SeoJsonLd data={pageSchema(lang,"/kyrgyzmap")}/>
    <LandingHeader lang={lang} guides/>
    <div className="k360-container">
      <a className="ky-return" href={route}>← {hasTrip?t("Вернуться к маршруту","Back to my route"):t("К карте","Back to the map")}</a>
      <section className="ky-hero">
        <div>
          <span className="ky-label">KyrgyzMap · {t("Карта Эмиля","Emil’s map")}</span>
          <h1>{t("Ваш маршрут по Кыргызстану","Your own route through Kyrgyzstan")}</h1>
          <p>{t("Выбирайте из "+total+" мест, планируйте ночёвки и считайте расходы на всю компанию. В дорогу возьмите PDF с остановками и сметой.",
            "Pick from "+total+" places, plan overnight stops and estimate costs for your group. Take a PDF of the route and budget with you.")}</p>
          <a className="k360-primary-button" href={go}>{action} <span aria-hidden="true">→</span></a>
          {!account&&<small>{t("Банковская карта не нужна. Без автопродления.","No payment card or auto-renewal.")}</small>}
        </div>
        <div>
          <CompareMaps lang={lang} open={open} total={total}/>
          {credit}
        </div>
      </section>
      <section className="ky-plan">
        <span className="ky-label">{t("Пример поездки · 4 человека","Sample trip · 4 travellers")}</span>
        <h2>{t("Из Бишкека к Кёль-Суу и обратно","From Bishkek to Kel-Suu and back")}</h2>
        <ul>{[t("8 дней","8 days"),t("7 ночей","7 nights"),t("12 остановок","12 stops"),t("1 668 км","1,668 km")].map(item=><li key={item}>{item}</li>)}</ul>
        <div className="ky-pair">
          <article>
            <h3>{t("01. Выберите места","01. Pick your stops")}</h3>
            <p>{t("На гостевой карте уже можно собрать маршрут. После входа откроются ещё "+(total-open)+" мест с фотографиями и подсказками. Посмотрите, как выглядит карточка Кёль-Суу.",
              "Build a route as a guest. Sign in for "+(total-open)+" more places with photos and local tips. Here’s a sample place card for Kel-Suu.")}</p>
            <Example lang={lang} id="place" alt={t("Карточка озера Кёль-Суу","Kel-Suu Lake place card")}/>
          </article>
          <article>
            <h3>{t("02. Проверьте дорогу","02. Check the drive")}</h3>
            <p>{t("Расстояние и время в пути пересчитаются, если переставить остановки. Пунктир отмечает участок между дорогой и меткой.",
              "Reorder stops to compare driving distances and times. Dashed lines show the gap from the road to the pin.")}</p>
            <Example lang={lang} id="trip" alt={t("Карта маршрута с двенадцатью остановками","Map showing the 12 stops")}/>
            {credit}
            <a className="k360-text-link" href={"/"+lang+"/map?stops="+example} target="_blank" rel="noopener noreferrer">{t("Разобрать маршрут на карте","Explore the sample route")} ↗</a>
          </article>
        </div>
      </section>
      <section className="ky-tools">
        <article>
          <h3>{t("03. Сравните расходы","03. Compare costs")}</h3>
          <p>{t("Переключите вариант поездки. В самостоятельном путешествии отдельно показан возвратный залог, в джип-туре учтены услуги водителя. Это пример расчёта для четверых.",
            "Switch between travel styles for a group of four. Self-drive shows the refundable deposit separately. The guided estimate includes the driver.")}</p>
          <Costs lang={lang}/>
        </article>
        <article>
          <h3>{t("04. Распределите ночёвки","04. Plan each night")}</h3>
          <p>{t("Карта предлагает места для ночлега по пути. Оставьте ещё одну ночь у озера или перенесите её в город. Из каждой остановки можно перейти к поиску жилья на Booking.com.",
            "The planner suggests overnight stops. Add a night by a lake or move it to town. Follow the Booking.com links to find a place to stay.")}</p>
          <Example lang={lang} id="stays" alt={t("Ночёвки по точкам и поиск жилья","Overnight stops and accommodation search")}/>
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
      <section id="access" className="ky-access">
        <div>
          <span className="ky-label">KyrgyzMap</span>
          <h2>{active?t("Карта уже открыта","Your map is unlocked"):account?t("Бесплатный год завершился","Your free year has ended"):t("Подтвердите почту и откройте карту на год","Verify your email for a free year")}</h2>
          {!account&&<p>{t("Для первых пользователей год начинается с первого подтверждения адреса. Повторный вход не меняет дату окончания. Списаний не будет.",
            "For early users, the year starts when you first verify your email. Signing in again won’t restart it. There’s no charge.")}</p>}
          {hasTrip&&!account&&<p><strong>{t("Откройте письмо в этом браузере, чтобы вернуться к выбранному маршруту.","Open the email in this browser to resume your route.")}</strong></p>}
          <p>{t("Маршруты и сметы хранятся только в вашем браузере. На другом устройстве откроется карта, а в дорогу можно взять скачанный PDF.",
            "Your routes and estimates stay in this browser. Sign in on another device to use the map and take your trip with you as a downloaded PDF.")}</p>
        </div>
        {account?<a className="k360-primary-button" href={go}>{action} →</a>
          :enabled?<EmailLogin ru={ru} next={next} previewLogin={previewChallenge()}/>
          :<div><p role="status">{t("Вход по почте сейчас недоступен. Пока можно собрать маршрут на гостевой карте.","Email sign-in is currently unavailable. You can still plan a guest route.")}</p>
            <a className="k360-text-link" href={route}>{t("К карте","Go to map")} →</a></div>}
      </section>
      <a className="ky-book" href={"/"+lang+"/guide-book"}>
        <Image width={100} height={132} src="/guide-2027.webp" alt=""/>
        <div><span className="ky-label">{t("Продаётся отдельно","Sold separately")}</span>
          <h3>{t("Гайдбук по Кыргызстану 2027","Kyrgyzstan guidebook 2027")}</h3>
          <p>{t("В книге на английском — 9 готовых маршрутов. PDF с вашим собственным маршрутом входит в бесплатный год KyrgyzMap.",
            "The English guidebook has 9 ready-made itineraries. Your free year of KyrgyzMap includes a PDF of your own trip.")}</p></div>
        <strong>{ru?guideBookProduct.priceRu:guideBookProduct.price} →</strong>
      </a>
    </div>
  </main>;
}
