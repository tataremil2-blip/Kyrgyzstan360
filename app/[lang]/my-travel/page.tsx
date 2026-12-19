import {digitalTerms} from "@/lib/payments/policy.mjs";
import SiteMark from "@/app/[lang]/SiteMark";
import {accessUntil} from "@/lib/travel/access.mjs";
import catalog from "@/lib/trip-pdf/catalog.json";
import emil from "@/lib/travel/emil.json";
import Directory from "./Directory";
import EmailLogin from "./EmailLogin";
import BankTransferForm from "./BankTransferForm";
import MapSnapshot from "./MapSnapshot";
import MapUpdates from "../MapUpdates";
import {notFound,redirect} from "next/navigation";
import {accountPath,accountIntent,selectionTitle} from "@/lib/travel/map-intent";
import Image from "next/image";
import {travelSession} from "@/lib/travel/session";
import {guideBookProduct} from "../guide-book/product";
import AccountTrips from "./AccountTrips";
import BudgetLibrary from "./BudgetLibrary";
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
  const [selection,tool]=next.split("&tool=");
  const [destination,request]=selection.split("=");
  const kyrgyzstan=destination==="kg12";
  const expedition=kyrgyzstan||destination==="expedition";
  const program="/"+lang+"/journeys/"+(kyrgyzstan?"12-days-kyrgyzstan":"25-days-central-asia")+"#expedition-download";
  if(expedition && account && (active||request==="pdf"))redirect(program);
  const mapPath="/"+lang+"/map"+(next&&!expedition?"?"+next:"");
  const estimate=tool==="budget"||destination==="estimate"||destination==="shared";
  if((active||account&&estimate)&&next)redirect(mapPath);
  const ru=lang==="ru";
  const t=(en:string,russian:string)=>ru?russian:en;
  const expeditionTitle=kyrgyzstan?t("12 days in Kyrgyzstan","12 дней по Кыргызстану"):t("25 days in Central Asia","25 дней по Центральной Азии");
  const placeCount=Object.keys(catalog.points).length;
  const price=ru?guideBookProduct.priceRu:guideBookProduct.price;
  const bank=!estimate&&checkout==="off"&&!active&&(!expedition||request==="guide")&&!!(account||next);
  const selected=selection&&!expedition?selectionTitle(selection,lang):"";
  const welcomeTitle=tool==="pdf"?t("Your route as a PDF","Ваш маршрут в PDF"):
    estimate?t("Trip cost calculator","Калькулятор стоимости поездки"):
    bank?t("Map and guidebook","Карта и гайдбук"):expedition?expeditionTitle:
    selected || (account?"KyrgyzMap Full Access":t("Sign in by email","Вход по почте"));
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
      <h1>{bank?t("Full access to KyrgyzMap","Полный доступ к KyrgyzMap"):t("My account","Личный кабинет")}</h1>
      {account&&!bank&&<p>{t("Use the same email on every device to access your routes and map.","Входите с одной и той же почтой на любом устройстве, чтобы открыть свои маршруты и карту.")}</p>}
    </div>
    {account&&session.rateOperator&&<div className="mt-actions">
      <a className="mt-link" href={"/admin/trip-rates?lang="+lang}>{t("Manage trip rates","Управление тарифами")} →</a>
    </div>}
    {account&&<BudgetLibrary owner={account.id} lang={lang}/>}
    {account&&session.transferOperator&&checkout==="off"&&<details className="mt-review">
      <summary>{t("Review a bank transfer","Подтвердить банковский перевод")}</summary>
      <BankTransferForm ru={ru} operator/>
    </details>}
    {!active || !account ? <section className={"mt-welcome"+(!account?" mt-login":"")+(bank?" mt-bank":"")}>
      <div className="mt-illustration">
        <Image src="/journeys/12-days/son-kul-lake.jpeg" width={540} height={420} alt={t("Song-Köl","Сон-Куль")}/>
        {bank&&<ol className="mt-steps">
          <li>{t("Verify the email you’ll use to sign in on any device.","Подтвердите почту для входа с любого устройства.")}</li>
          <li>{t("We’ll email the Optima Bank details and your order number. Use that number as the transfer reference.","Сайт пришлёт реквизиты Оптима Банка и номер заказа. Укажите этот номер в назначении перевода.")}</li>
          <li>{t("Emil checks the payment and activates access for that email.","Эмиль проверит поступление и откроет доступ для этой почты.")}</li>
        </ol>}
      </div>
      <div>
        {account&&<p className="mt-kicker">{t("Signed in · Basic access","Вы вошли · Базовый доступ")}</p>}
        <h2>{welcomeTitle}</h2>
        {estimate&&<p>{t("Sign in or create an account by email to estimate costs for free. Your route will open on the map.","Войдите или зарегистрируйтесь по почте, чтобы бесплатно рассчитать стоимость поездки. Маршрут откроется на карте.")}</p>}
        {bank&&<>
          <p className="mt-amount"><strong>{price} ({guideBookProduct.usd})</strong> · {t("One year, no renewal","На год без автопродления")}</p>
          <p>{t("Explore all "+placeCount+" places, estimate trip costs, save routes and download them as PDFs. Includes the English guidebook.","Откройте все "+placeCount+" мест на карте, рассчитывайте стоимость поездки, сохраняйте маршруты и скачивайте их в PDF. В комплекте гайдбук на английском.")}</p>
        </>}
        {(bank||tool)&&selected&&destination!=="view"&&<p>
          {tool?t("Your route","Ваш маршрут"):t("Your selection","Вы выбрали")} · <strong>{selected}</strong>
        </p>}
        {bank&&<>
          <p className="mt-preview-note">{t("Preview only. You can sign in by email and try a sample order. No bank details will be sent. Do not transfer money.","В предпросмотре можно войти по почте и создать пробный заказ. Реквизиты не отправляются. Переводить деньги не нужно.")}</p>
          {account&&<BankTransferForm ru={ru} pending={account.bankReference}/>}
        </>}
        {kyrgyzstan&&<>
          {!account&&<p>{t("Sign in to see Emil’s tips for each day and download the itinerary as a free PDF.","Войдите, чтобы открыть советы Эмиля на каждый день и бесплатно скачать маршрут в PDF.")}</p>}
          {request==="guide"&&<p>{t("The guidebook adds Emil’s recommendations for overnight stays along the route.","С гайдбуком вы также узнаете, где Эмиль рекомендует остановиться на ночь по пути.")}</p>}
        </>}
        {destination==="expedition"&&<p>{request==="pdf"
          ? t("Sign in to download the 25-day itinerary for free. You’ll return to the trip after signing in.","Войдите, чтобы бесплатно скачать программу на 25 дней. После входа вы вернётесь к маршруту.")
          : t("The guidebook adds places to stop and notes on border crossings to the itinerary and PDF.","С гайдбуком в программе и PDF появятся интересные места по пути и советы по прохождению границ.")}</p>}
        {!account&&<div className="mt-actions"><EmailLogin ru={ru} next={next} purchase={bank}/></div>}
        {account&&!bank&&<p>{t("Full access includes 10 trips by Emil, 9 guidebook routes, local contacts and PDF export.","С полным доступом вы получите 10 маршрутов Эмиля, 9 маршрутов из книги, местные контакты и выгрузку в PDF.")}</p>}
        {state==="failed"&&<p role="status">{t("Payment failed. Access remains closed.","Платёж не прошёл. Полный доступ закрыт.")}</p>}
        {state==="captured"&&!active&&<p role="status">{t("Your year of access has ended.","Год доступа истёк.")}</p>}
        {checkout==="refunded"&&<p role="status">{t("This test payment was refunded. Full access has ended.","Тестовый платёж возвращён. Полный доступ закрыт.")}</p>}
        {checkout==="unavailable"&&<p role="status">{t("Freedom Pay test checkout is unavailable for this account.","Тестовая оплата через Freedom Pay недоступна для этого аккаунта.")}</p>}
        {checkout==="pending"&&<p role="status">{t("Waiting for confirmation. If you’ve paid, check the status without paying again. If checkout was interrupted, resume the same order.","Ждём подтверждения. Если уже оплатили, просто проверьте статус. Если оплата прервалась, можно продолжить с тем же заказом.")}</p>}
        {estimate||expedition&&request==="pdf"?null:bank?<details><summary>{t("Access and refund terms","Условия доступа и возврата")}</summary>{terms}</details>:terms}
        {account && <a href="#updates">{t("Map updates for one year", "Обновления карты в течение года")} ↓</a>}
        {account&&(checkout==="ready"||checkout==="failed"||checkout==="refunded")&&
          <div className="mt-actions"><CheckoutForm lang={lang} owner={account.id} next={next} price={price}/></div>}
        {account&&checkout==="pending"&&<div className="mt-actions">
          <a className="mt-link" href={"/"+lang+"/payment/pending"}>{t("Check payment status","Проверить статус платежа")}</a>
          <CheckoutForm lang={lang} owner={account.id} next={next} price={price} resume/>
        </div>}
        {expedition?<a href={program}>{t("Back to the itinerary","Вернуться к программе")} →</a>:
          <MapSnapshot ru={ru} count={placeCount}/>}
      </div>
    </section> : <>
      <div className="mt-status"><strong>KyrgyzMap Full Access · {t("Access until ","Доступ до ")+expires+t(" (Bishkek)"," (Бишкек)")}</strong><a href="#order">{t("View test order","Тестовый заказ")} ↓</a></div>
      <section className="mt-welcome">
        <Image src="/journeys/12-days/son-kul-lake.jpeg" width={540} height={420} alt={t("Song-Köl","Сон-Куль")}/>
        <div>
          <p className="mt-kicker">KyrgyzMap · Full Access</p>
          <h2>{t("Your travel map","Ваша карта путешествий")}</h2>
          <p>{t("Explore "+placeCount+" places, plan your route, estimate trip costs and download a PDF.","Мест на карте — "+placeCount+". Соберите маршрут, рассчитайте стоимость поездки и скачайте план в PDF.")}</p>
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
