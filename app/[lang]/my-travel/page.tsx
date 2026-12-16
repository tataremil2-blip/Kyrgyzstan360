import MapUpdates from "../MapUpdates";
import {notFound} from "next/navigation";
import Image from "next/image";
import {travelSession} from "@/lib/travel/session";
import {guideBookProduct} from "../guide-book/product";
import Workspace from "./Workspace";
import "./travel.css";

export const metadata={title:"My KyrgyzMap · Kyrgyzstan360",robots:{index:false,follow:false}};
export default async function MyTravel({params}:PageProps<"/[lang]/my-travel">){
  const {lang}=await params;
  const {enabled,account,active}=await travelSession();
  if(!enabled || (lang!=="ru"&&lang!=="en"))notFound();
  const ru=lang==="ru";
  const t=(en:string,russian:string)=>ru?russian:en;
  const price=ru?guideBookProduct.priceRu:guideBookProduct.price;
  const action=(id:string,label:string,primary=false)=><form action="/api/travel-preview" method="post">
    <input type="hidden" name="lang" value={lang}/>
    <button className={primary?"mt-primary":"mt-secondary"} name="action" value={id}>{label}</button>
  </form>;
  const state=account?.sale?.status;
  return <main className="mt">
    <header><a href={"/"+lang}>Kyrgyzstan<span>360</span></a>
      <a href={"/"+(ru?"en":"ru")+"/my-travel"}>{ru?"EN":"RU"}</a>
      {account && action("logout",t("Sign out","Выйти"))}
    </header>
    <div className="mt-title">
      <p className="mt-kicker">{t("Preview · No real payments","Предпросмотр · Без списаний")}</p>
      <h1>{t("My travels","Мои путешествия")}</h1>
      <p>{t("Your test profile lasts two hours in this browser. Signing out resets it.","Тестовый профиль действует два часа в этом браузере. При выходе он сбросится.")}</p>
    </div>
    {!active ? <section className="mt-welcome">
      <Image src="/journeys/12-days/son-kul-lake.jpeg" width={540} height={420} alt={t("Song-Köl","Сон-Куль")}/>
      <div>
        <p className="mt-kicker">{account?t("Test traveler · Basic access","Тестовый путешественник · Базовый доступ"):t("Guest","Гость")}</p>
        <h2>{account?"KyrgyzMap Full Access":t("Your next trip starts here","С чего начнётся ваша поездка?")}</h2>
        <p>{account?t("Try a test purchase to unlock the map, nine itineraries, saved places and a downloadable route PDF.","Проверьте покупку в деморежиме. Откроются карта, девять маршрутов, избранное и скачивание маршрута в PDF."):t("Try the traveler account without entering your email or card details. You can plan a route and see what changes after purchase.","Войдите в демопрофиль без почты и карты. Посмотрите, как меняется кабинет после покупки, и соберите маршрут по Кыргызстану.")}</p>
        {state==="failed"&&<p role="status">{t("Payment failed. Access remains closed.","Платёж не прошёл. Полный доступ закрыт.")}</p>}
        {state==="refunded"&&<p role="status">{t("Refund simulated. Full access has ended.","Возврат выполнен в деморежиме. Полный доступ закрыт.")}</p>}
        {account && <a href="#updates">{t("Future map updates included", "Обновления карты входят в стоимость")} ↓</a>}
        <div className="mt-actions">{account?<>{action("pay",t("Simulate purchase","Тестовая покупка")+" · "+price,true)}{action("fail",t("Simulate decline","Проверить отказ"))}</>:action("login",t("Enter demo account","Войти в демопрофиль")+" →",true)}</div>
        <a href={"/"+lang+"#map"}>{t("Explore the public map","Посмотреть открытую карту")} →</a>
      </div>
    </section> : <>
      <div className="mt-status"><strong>KyrgyzMap Full Access · {t("Active","Доступ открыт")}</strong><a href="#order">{t("View test order","Тестовый заказ")} ↓</a></div>
      <Workspace lang={lang} profile={account.id}/>
      <section className="mt-order" id="order">
        <Image src="/guide-2027.webp" width={105} height={105} alt="Kyrgyzstan 2027"/>
        <div><h2>{t("My purchase","Моя покупка")}</h2>
          <p>KyrgyzMap · {price} · {t("Test order","Тестовый заказ")} {account.sale.id.slice(0,8)}</p>
          <p>{t("Guidebook delivery and email are off in this demo.","Выдача самой книги и отправка писем в деморежиме отключены.")}</p>
          <a href={"/"+lang+"/guide-book"}>{t("See the guidebook","Посмотреть гайдбук")} →</a></div>
        {action("refund",t("Simulate refund","Проверить возврат"))}
      </section>
    </>}
    <MapUpdates ru={ru} />
  </main>;
}
