import Image from "next/image";
import {notFound,redirect} from "next/navigation";
import SiteMark from "../SiteMark";
import catalog from "@/lib/trip-pdf/catalog.json";
import emil from "@/lib/travel/emil.json";
import {accountIntent,accountPath,guestPoints,selectionTitle} from "@/lib/travel/map-intent";
import {travelSession} from "@/lib/travel/session";
import AccountTrips from "./AccountTrips";
import Directory from "./Directory";
import EmailLogin from "./EmailLogin";
import MapSnapshot from "./MapSnapshot";
import "./travel.css";
import "./account-access.css";

export const metadata={title:"KyrgyzMap · Kyrgyzstan360",robots:{index:false,follow:false}};

export default async function MyTravel({params,searchParams}:{
  params:Promise<{lang:string}>;
  searchParams:Promise<{next?:string|string[]}>;
}){
  const {lang}=await params;
  if(lang!=="ru"&&lang!=="en")notFound();
  const {enabled,unavailable,account,active,rateOperator}=await travelSession();
  const map="/"+lang+"/map";
  const ru=lang==="ru";
  const t=(en:string,russian:string)=>ru?russian:en;
  if(unavailable)return <main className="mt mt-account">
    <header><a href={"/"+lang}><SiteMark/></a></header>
    <div className="mt-title">
      <h1>{t("My account","Личный кабинет")}</h1>
      <p role="alert">{t("We can’t load your account right now. Try again later or explore the public map.",
        "Сейчас не удалось загрузить личный кабинет. Попробуйте позже или пока откройте гостевую карту.")}</p>
      <a className="mt-link" href={map}>{t("Open the map","Открыть карту")} →</a>
    </div>
  </main>;
  if(!enabled)notFound();
  const intent=accountIntent((await searchParams).next);
  const next=/^(kg12|expedition|shared)=/.test(intent)?"":intent;
  if(account&&active&&next)redirect(map+"?"+next);

  const [selection,tool]=next.split("&tool=");
  const [destination,id]=selection.split("=");
  // Visitors can see the public selection only. Private place names, routes,
  // favourites and contact data are sent only after a server-side access check.
  const selected=(["tour","preset","stops"].includes(destination)||
    (destination==="place"&&Object.hasOwn(guestPoints,id)))?selectionTitle(selection,lang):"";
  const estimate=tool==="budget"||destination==="estimate";
  const title=tool==="pdf"?t("Your route as a PDF","Ваш маршрут в PDF"):
    estimate?t("Trip cost calculator","Калькулятор стоимости поездки"):
    t("Sign in by email","Вход по почте");
  const count=Object.keys(catalog.points).length;
  const picture=<div className="mt-illustration">
    <Image src="/journeys/12-days/son-kul-lake.jpeg" width={540} height={420}
      alt={t("Song-Kul Lake","Озеро Сон-Куль")}/>
  </div>;
  return <main className="mt mt-account">
    <header>
      <a href={"/"+lang}><SiteMark/></a>
      <a href={accountPath(ru?"en":"ru",next)}>{ru?"EN":"RU"}</a>
      {account&&<form action="/api/travel" method="post">
        <input type="hidden" name="lang" value={lang}/>
        <button className="mt-secondary" name="action" value="logout">{t("Sign out","Выйти")}</button>
      </form>}
    </header>
    <div className="mt-title">
      <p className="mt-kicker">KyrgyzMap</p>
      <h1>{t("My account","Личный кабинет")}</h1>
      <p>{t("Routes, favourites and estimates are saved only in this browser on this device. If you clear site data, they’ll be lost. Download a PDF to take your trip plan with you.",
        "Маршруты, избранное и сметы сохраняются только в этом браузере на этом устройстве. При очистке данных сайта они удалятся. Скачайте маршрут в PDF, чтобы взять его с собой.")}</p>
    </div>
    {account&&rateOperator&&<div className="mt-actions">
      <a className="mt-link" href={"/"+lang+"/my-travel/rates"}>{t("Manage trip rates","Управление тарифами")} →</a>
    </div>}
    {!account||!active?<section className={"mt-welcome mt-access"+(!account?" mt-login":"")}>
      {picture}
      <div>
        <h2>{title}</h2>
        {selected&&<p className="mt-selection">{t("Your selection","Вы выбрали")} · <strong>{selected}</strong></p>}
        <p>{t("The full map includes "+count+" places. Save your stops, estimate costs and download your route as a PDF.",
          "На полной карте "+count+" мест. Сохраняйте остановки, рассчитывайте стоимость поездки и скачивайте маршрут в PDF.")}</p>
        <p>{t("Confirm your email to unlock the full map for free.","Подтвердите почту, чтобы бесплатно открыть полную карту.")}</p>
        <div className="mt-actions"><EmailLogin ru={ru} next={next}/></div>
        <MapSnapshot ru={ru} count={count}/>
      </div>
    </section>:<>
      <section className="mt-welcome">
        {picture}
        <div>
          <p className="mt-kicker">{t("Full access","Полный доступ")}</p>
          <h2>{t("Your travel map","Ваша карта путешествий")}</h2>
          <p>{t("Explore "+count+" places, plan your route, estimate trip costs and download a PDF.",
            "Мест на карте — "+count+". Соберите маршрут, рассчитайте стоимость поездки и скачайте план в PDF.")}</p>
          <div className="mt-actions">
            <a className="mt-link" href={map}>{t("Open the map","Открыть карту")} →</a>
            <a href={map+"?view=trip"}>{t("My route","Мой маршрут")}</a>
          </div>
        </div>
      </section>
      <AccountTrips key={"routes-"+account.id} lang={lang} owner={account.id} emil={emil}
        directory={<Directory lang={lang}/>}
        placeLabels={Object.fromEntries(Object.entries(catalog.points).map(([key,place])=>[key,place[lang]]))}
        guideLabels={Object.fromEntries([...emil,...catalog.guides].map(guide=>[guide.id,guide[lang]]))}/>
    </>}
  </main>;
}
