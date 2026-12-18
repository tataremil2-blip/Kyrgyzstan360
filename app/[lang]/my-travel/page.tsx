import {digitalTerms} from "@/lib/payments/policy.mjs";
import SiteMark from "@/app/[lang]/SiteMark";
import {accessUntil} from "@/lib/travel/access.mjs";
import catalog from "@/lib/trip-pdf/catalog.json";
import emil from "@/lib/travel/emil.json";
import Directory from "./Directory";
import EmailLogin from "./EmailLogin";
import MapUpdates from "../MapUpdates";
import {notFound,redirect} from "next/navigation";
import {accountPath,accountIntent,selectionTitle} from "@/lib/travel/map-intent";
import Image from "next/image";
import {travelSession} from "@/lib/travel/session";
import {guideBookProduct} from "../guide-book/product";
import AccountTrips from "./AccountTrips";
import BookDownload from "./BookDownload";
import {checkoutState} from "../payment/checkout-state";
import {CheckoutForm,PaidMapLink,PaymentReceipt,SignOut} from "../payment/Checkout";
import "./travel.css";

export const metadata={title:"My KyrgyzMap · Kyrgyzstan360",robots:{index:false,follow:false}};
export default async function MyTravel({params,searchParams}:PageProps<"/[lang]/my-travel">){
  const {lang}=await params;
  const session=await travelSession();
  const {enabled,account,active,bookAllowed}=session;
  if(!enabled || (lang!=="ru"&&lang!=="en"))notFound();
  const checkout=checkoutState(session);
  const next=accountIntent((await searchParams).next);
  const [destination,request]=next.split("=");
  const kyrgyzstan=destination==="kg12";
  const expedition=kyrgyzstan||destination==="expedition";
  const program="/"+lang+"/journeys/"+(kyrgyzstan?"12-days-kyrgyzstan":"25-days-central-asia")+"#expedition-download";
  if(expedition && account && (active||request==="pdf"))redirect(program);
  const mapPath="/"+lang+"/map"+(next&&!expedition?"?"+next:"");
  if(active&&next)redirect(mapPath);
  const ru=lang==="ru";
  const t=(en:string,russian:string)=>ru?russian:en;
  const expeditionTitle=kyrgyzstan?t("12 days in Kyrgyzstan","12 дней по Кыргызстану"):t("25 days in Central Asia","25 дней по Центральной Азии");
  const placeCount=Object.keys(catalog.points).length;
  const price=ru?guideBookProduct.priceRu:guideBookProduct.price;
  const action=(id:"pay"|"fail",label:string,primary=false)=><form action="/api/travel-preview" method="post">
    <input type="hidden" name="lang" value={lang}/>
    {next&&<input type="hidden" name="next" value={next}/>}
    <button className={primary?"mt-primary":"mt-secondary"} name="action" value={id}>{label}</button>
  </form>;
  const state=account?.sale?.status;
  const until=accessUntil(account?.sale);
  const expires=until?new Intl.DateTimeFormat(ru?"ru-RU":"en-GB",{dateStyle:"long",timeStyle:"short",timeZone:"Asia/Bishkek"}).format(until):"";
  const terms=<p>{digitalTerms[lang]}{" "}
    <a href={"/"+lang+"/terms#guidebook"}>{t("Terms and refunds","Условия и возврат")}</a> · {" "}
    <a href={"/"+lang+"/privacy"}>{t("Privacy","Конфиденциальность")}</a>
  </p>;
  return <main className="mt">
    <header><a href={"/"+lang}><SiteMark/></a>
      <a href={accountPath(ru?"en":"ru",next)}>{ru?"EN":"RU"}</a>
      {account&&<SignOut lang={lang}/>}
    </header>
    <div className="mt-title">
      <p className="mt-kicker">{t("Preview · No real payments","Предпросмотр · Без списаний")}</p>
      <h1>{t("My account","Личный кабинет")}</h1>
      {account&&<p>{t("Use the same email on every device to access your routes and map.","Входите с одной и той же почтой на любом устройстве, чтобы открыть свои маршруты и карту.")}</p>}
    </div>
    {!active || !account ? <section className={"mt-welcome"+(!account?" mt-login":"")}>
      <Image src="/journeys/12-days/son-kul-lake.jpeg" width={540} height={420} alt={t("Song-Köl","Сон-Куль")}/>
      <div>
        {account&&<p className="mt-kicker">{t("Signed in · Basic access","Вы вошли · Базовый доступ")}</p>}
        <h2>{expedition?expeditionTitle:next?selectionTitle(next,lang):account?"KyrgyzMap Full Access":t("Sign in by email","Вход по почте")}</h2>
        {kyrgyzstan&&<>
          {!account&&<p>{t("Sign in to see Emil’s tips for each day and download the itinerary as a free PDF.","Войдите, чтобы открыть советы Эмиля на каждый день и бесплатно скачать маршрут в PDF.")}</p>}
          {request==="guide"&&<p>{t("The guidebook adds Emil’s recommendations for overnight stays along the route.","С гайдбуком вы также узнаете, где Эмиль рекомендует остановиться на ночь по пути.")}</p>}
        </>}
        {destination==="expedition"&&<p>{request==="pdf"
          ? t("Sign in to download the 25-day itinerary for free. You’ll return to the trip after signing in.","Войдите, чтобы бесплатно скачать программу на 25 дней. После входа вы вернётесь к маршруту.")
          : t("The guidebook adds places to stop and notes on border crossings to the itinerary and PDF.","С гайдбуком в программе и PDF появятся интересные места по пути и советы по прохождению границ.")}</p>}
        {!account&&<div className="mt-actions"><EmailLogin ru={ru} next={next}/></div>}
        {account&&<p>{t("Full access includes 10 trips by Emil, 9 guidebook routes, local contacts and PDF export.","С полным доступом вы получите 10 маршрутов Эмиля, 9 маршрутов из книги, местные контакты и выгрузку в PDF.")}</p>}
        {state==="failed"&&<p role="status">{t("Payment failed. Access remains closed.","Платёж не прошёл. Полный доступ закрыт.")}</p>}
        {state==="captured"&&!active&&<p role="status">{t("Your year of access has ended.","Год доступа истёк.")}</p>}
        {checkout==="refunded"&&<p role="status">{t("This test payment was refunded. Full access has ended.","Тестовый платёж возвращён. Полный доступ закрыт.")}</p>}
        {checkout==="unavailable"&&<p role="status">{t("Freedom Pay test checkout is unavailable for this account.","Тестовая оплата через Freedom Pay недоступна для этого аккаунта.")}</p>}
        {checkout==="pending"&&<p role="status">{t("Waiting for confirmation. If you’ve paid, check the status without paying again. If checkout was interrupted, resume the same order.","Ждём подтверждения. Если уже оплатили, просто проверьте статус. Если оплата прервалась, можно продолжить с тем же заказом.")}</p>}
        {next&&!expedition&&<p>{t("Once you have full access, your selection will open on the map.","Когда полный доступ будет активен, выбранное откроется на карте.")}</p>}
        {terms}
        {account && <a href="#updates">{t("Map updates for one year", "Обновления карты в течение года")} ↓</a>}
        {account&&checkout==="off"&&<div className="mt-actions">{action("pay",t("Simulate purchase","Тестовая покупка")+" · "+price,true)}{action("fail",t("Simulate decline","Проверить отказ"))}</div>}
        {account&&(checkout==="ready"||checkout==="failed"||checkout==="refunded")&&
          <div className="mt-actions"><CheckoutForm lang={lang} owner={account.id} next={next} price={price}/></div>}
        {account&&checkout==="pending"&&<div className="mt-actions">
          <a className="mt-link" href={"/"+lang+"/payment/pending"}>{t("Check payment status","Проверить статус платежа")}</a>
          <CheckoutForm lang={lang} owner={account.id} next={next} price={price} resume/>
        </div>}
        {expedition?<a href={program}>{t("Back to the itinerary","Вернуться к программе")} →</a>:
          <a href={mapPath}>{t("Explore the public map","Посмотреть открытую карту")} →</a>}
      </div>
    </section> : <>
      <div className="mt-status"><strong>KyrgyzMap Full Access · {t("Access until ","Доступ до ")+expires+t(" (Bishkek)"," (Бишкек)")}</strong><a href="#order">{t("View test order","Тестовый заказ")} ↓</a></div>
      <section className="mt-welcome">
        <Image src="/journeys/12-days/son-kul-lake.jpeg" width={540} height={420} alt={t("Song-Köl","Сон-Куль")}/>
        <div>
          <p className="mt-kicker">KyrgyzMap · Full Access</p>
          <h2>{t("Your travel map","Ваша карта путешествий")}</h2>
          <p>{t("Explore "+placeCount+" places, plan a road trip or download an itinerary as a PDF.","Мест на карте — "+placeCount+". Соберите маршрут по дорогам и скачайте его в PDF.")}</p>
          <div className="mt-actions">
            {checkout==="confirmed"?<><PaidMapLink lang={lang} owner={account.id}/><PaymentReceipt lang={lang}/></>:
              <a className="mt-link" href={"/"+lang+"/map"}>{t("Open the map","Открыть карту")} →</a>}
            <a href={"/"+lang+"/map?view=trip"}>{t("My route","Мой маршрут")} · {account.route.ids.length}</a>
          </div>
        </div>
      </section>
      <AccountTrips lang={lang} owner={account.id} emil={emil} savedTrips={account.saved} trashTrips={account.trash} stars={account.stars} directory={<Directory lang={lang}/>}/>
      <section className="mt-order" id="order">
        <Image src="/guide-2027.webp" width={105} height={105} alt="Kyrgyzstan 2027"/>
        <div><h2>{t("My purchase","Моя покупка")}</h2>
          <p>KyrgyzMap · {price} · {t("Test order","Тестовый заказ")} <span className="mt-order-id">{checkout==="confirmed"?account.sale?.id:account.sale?.id.slice(0,8)}</span></p>
          {checkout==="confirmed"&&<p>{t("Freedom Pay · Paid in test mode","Freedom Pay · Оплачено в тестовом режиме")}</p>}
          {terms}
          {bookAllowed?<BookDownload ru={ru} setup={(await searchParams).setup==="book"}/>:
            <p>{t("The full guidebook is restricted to the designated test account in this preview.","В предпросмотре полная книга доступна только на выделенном тестовом аккаунте.")}</p>}
          <a href={"/"+lang+"/guide-book"}>{t("See the guidebook","Посмотреть гайдбук")} →</a></div>

      </section>
    </>}
    <MapUpdates ru={ru} />
  </main>;
}
