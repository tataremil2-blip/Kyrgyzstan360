import {AccountCleanup} from "../map/Premium";
import Image from "next/image";
import {notFound,redirect} from "next/navigation";
import SiteMark from "../SiteMark";
import MapUpdates from "../MapUpdates";
import catalog from "@/lib/trip-pdf/catalog.json";
import tours from "@/lib/trip-pdf/tour-routes.json";
import emil from "@/lib/travel/emil.json";
import {accountIntent,accountPath,guestPoints,selectionTitle} from "@/lib/travel/map-intent";
import {travelSession} from "@/lib/travel/session";
import {reminderPending} from "@/lib/travel/cloud";
import {previewChallenge} from "@/lib/travel/production";
import AccountTrips from "./AccountTrips";
import Directory from "./Directory";
import EmailLogin from "./EmailLogin";
import {contactsEnabled} from "@/lib/contacts/registry";
import Newsletter from "./Newsletter";
import MapSnapshot from "./MapSnapshot";
import "./travel.css";
import "./account-access.css";

export const metadata={title:"KyrgyzMap · Kyrgyzstan360",robots:{index:false,follow:false}};

export default async function MyTravel({params,searchParams}:{
  params:Promise<{lang:string}>;
  searchParams:Promise<{next?:string|string[]}>;
}){
  const {lang}=await params;
  if(lang!=="ru"&&lang!=="en" && lang !== "it" && lang !== "fr")notFound();
  const {enabled,unavailable,account,active,rateOperator}=await travelSession();
  const map="/"+lang+"/map";
  const ru=lang==="ru";
  const t=(en:string,russian:string, it: string, fr: string)=>lang === "ru" ? russian : lang === "fr" ? fr : lang === "it" ? it : en;
  if(unavailable)return <main className="mt mt-account"><AccountCleanup/>
    <header><a href={"/"+lang}><SiteMark/></a></header>
    <div className="mt-title">
      <h1>{t("My account","Личный кабинет", "Il mio account", "Mon compte")}</h1>
      <p role="alert">{t("We can’t load your account right now. Try again later or explore the public map.",
        "Сейчас не удалось загрузить личный кабинет. Попробуйте позже или пока откройте гостевую карту.", "Al momento non possiamo caricare il tuo account. Riprova più tardi o esplora la mappa pubblica.", "Impossible de charger votre compte pour le moment. Réessayez plus tard ou consultez la carte publique.")}</p>
      <a className="mt-link" href={map}>{t("Open the map","Открыть карту", "Apri la mappa", "Ouvrir la carte")} →</a>
    </div>
  </main>;
  if(!enabled)notFound();
  const intent=accountIntent((await searchParams).next);
  const next=/^(kg12|expedition|shared)=/.test(intent)?"":intent;
  // Preview the guidebook programme without replacing the traveller's draft.
  if(account&&active&&next)redirect(map+"?"+next+(next.startsWith("guide=")?"&view=tours":""));
  const reminder=account?await reminderPending(account.id,account.mapAccessUntil).catch(()=>null):false;

  const [selection,tool]=next.split("&tool=");
  const [destination,id]=selection.split("=");
  // Visitors can see the public selection only. Private place names, routes,
  // favourites and contact data are sent only after a server-side access check.
  const selected=(["tour","preset","stops"].includes(destination)||
    (destination==="place"&&Object.hasOwn(guestPoints,id)))?selectionTitle(selection,lang):"";
  const estimate=tool==="budget"||destination==="estimate";
  const title=tool==="pdf"?t("Your route as a PDF","Ваш маршрут в PDF", "Il tuo itinerario in PDF", "Votre itinéraire en PDF"):
    estimate?t("Trip cost calculator","Калькулятор стоимости поездки", "Calcolatore dei costi di viaggio", "Calculateur de budget"):
    t("Sign in by email","Вход по почте", "Accedi via email", "Se connecter par e-mail");
  const count=Object.keys(catalog.points).length;
  const picture=<div className="mt-illustration">
    <Image src="/journeys/12-days/son-kul-lake.jpeg" width={540} height={420}
      alt={t("Song-Kul Lake","Озеро Сон-Куль", "Lago Song-Kul", "Lac Son-Koul")}/>
  </div>;
  return <main className="mt mt-account"><AccountCleanup/>
    <header>
      <a href={"/"+lang}><SiteMark/></a>
      <div>{(["en","ru","it","fr"] as const).filter(other=>other!==lang).map(other=>
        <a key={other} lang={other} hrefLang={other} href={accountPath(other,next)}> {other.toUpperCase()} </a>)}</div>
      {account&&<form action="/api/travel" method="post">
        <input type="hidden" name="lang" value={lang}/>
        <button className="mt-secondary" name="action" value="logout">{t("Sign out","Выйти", "Esci", "Se déconnecter")}</button>
      </form>}
    </header>
    {account&&<EmailLogin lang={lang} next="" signedIn/>}
    <div className="mt-title">
      <p className="mt-kicker">KyrgyzMap</p>
      <h1>{t("My account","Личный кабинет", "Il mio account", "Mon compte")}</h1>
      {active ? <p>{t(
        "Your favourite places sync across devices. Routes and estimates stay in this browser. Use the installation and offline tools in the map menu to download the map or export a file.",
        "Избранное синхронизируется между устройствами. Маршруты и сметы остаются в этом браузере. Чтобы скачать карту или экспортировать файл, откройте раздел установки и офлайн-карты в меню карты.", "I preferiti si sincronizzano tra dispositivi. Itinerari e stime restano in questo browser. Nel menu della mappa trovi gli strumenti per installare l’app, scaricare la mappa offline o esportare un file.", "Vos favoris se synchronisent entre vos appareils. Les itinéraires et les budgets restent dans ce navigateur. Dans le menu de la carte, ouvrez les outils d’installation et de consultation hors ligne pour télécharger la carte ou exporter un fichier."
      )}</p> :
      <p>{t("The guest map is open to everyone. Premium adds offline maps, favourite syncing, route sharing and file exports. Routes and estimates stay in this browser.",
        "Гостевая карта открыта всем. В Premium можно скачать карту, синхронизировать избранное, делиться маршрутами и экспортировать файлы. Маршруты и сметы остаются в этом браузере.", "La mappa per gli ospiti è aperta a tutti. Premium aggiunge mappe offline, sincronizzazione dei preferiti, condivisione degli itinerari ed esportazione dei file. Itinerari e stime restano in questo browser.", "La carte publique est ouverte à tous. Premium permet de consulter la carte hors ligne, de synchroniser les favoris, de partager les itinéraires et d’exporter des fichiers. Les itinéraires et les budgets restent dans ce navigateur.")}</p>}
    </div>
    {account&&reminder&&<form className="mt-reminder-status" action="/api/travel" method="post">
      <input type="hidden" name="owner" value={account.id}/>
      <input type="hidden" name="lang" value={lang}/>
      <p>{previewChallenge()?t("Test reminder saved. No email will be sent from Preview.","Тестовое напоминание сохранено. В предпросмотре письмо не отправится.", "Promemoria di prova salvato. Dall’anteprima non verrà inviata alcuna email.", "Rappel de test enregistré. Aucun e-mail ne sera envoyé depuis l’aperçu."):
        t("You requested one email about the map and guidebook when your trial ends.","Вы попросили одно письмо о карте и гайдбуке после пробного месяца.", "Hai richiesto una sola email sulla mappa e sulla guida alla fine della prova.", "Vous avez demandé à recevoir un seul e-mail sur la carte et le guide à la fin de votre essai.")}</p>
      <button className="mt-link" name="action" value="cancel-reminder">{t("Cancel reminder","Отменить напоминание", "Annulla promemoria", "Annuler le rappel")}</button>
    </form>}
    {reminder===null&&<p role="status">{t("Unable to check your reminder. Please reload.","Не удалось проверить напоминание. Обновите страницу.", "Impossibile verificare il promemoria. Ricarica la pagina.", "Impossible de vérifier le rappel. Actualisez la page.")}</p>}
    {account&&rateOperator&&<div className="mt-actions">
      <a className="mt-link" href={"/"+lang+"/my-travel/rates"}>{t("Manage trip rates","Управление тарифами", "Gestisci le tariffe di viaggio", "Gérer les tarifs des voyages")} →</a>
    </div>}
    {!account||!active?<section className={"mt-welcome mt-access"+(!account?" mt-login":"")}>
      {picture}
      <div>
        <h2>{account?t("Your Premium access has ended","Доступ к Premium закончился", "L’accesso Premium è terminato", "Votre accès Premium a expiré"):title}</h2>
        {selected&&<p className="mt-selection">{t("Your selection","Вы выбрали", "La tua selezione", "Votre sélection")} · <strong>{selected}</strong></p>}
        <p>{t("The full map includes "+count+" places. Save your stops, estimate costs and download your route as a PDF.",
          "На полной карте "+count+" мест. Сохраняйте остановки, рассчитывайте стоимость поездки и скачивайте маршрут в PDF.", "La mappa completa comprende "+count+" luoghi. Salva le tappe, calcola i costi e scarica l’itinerario in PDF.", "La carte complète comprend " + count + " lieux. Enregistrez vos étapes, estimez les coûts et téléchargez votre itinéraire en PDF.")}</p>
        {account?<div>
          <p>{t("Signing in again won’t restart the trial. You can still plan trips on the guest map.",
            "Повторный вход не продлевает доступ. На гостевой карте по-прежнему можно собирать маршруты.", "Accedere di nuovo non riavvia il periodo di prova. Puoi continuare a pianificare viaggi sulla mappa per gli ospiti.", "Une nouvelle connexion ne relance pas l’essai. Vous pouvez toujours préparer vos voyages sur la carte publique.")}</p>
          <div className="mt-actions">
            <a className="mt-link" href={"/"+lang+"/kyrgyzmap#premium"}>{t("Request annual Premium","Оставить заявку на год Premium", "Richiedi Premium annuale", "Demander l’accès Premium annuel")} →</a>
            <a href={map}>{t("Guest map","Гостевая карта", "Mappa per gli ospiti", "Carte publique")} →</a>
          </div>
        </div>:<>
          <p>{t("Your first email verification unlocks every Premium feature free for one calendar month. Signing in again won’t restart the trial. There’s no automatic charge or renewal.",
            "Первое подтверждение почты бесплатно открывает все функции Premium на один календарный месяц. Повторный вход не продлевает срок. Списаний и автопродления нет.", "Con la prima verifica dell’email sblocchi gratuitamente tutte le funzioni Premium per un mese di calendario. Gli accessi successivi non prolungano la prova. Nessun addebito o rinnovo automatico.", "La première confirmation de votre adresse e-mail débloque gratuitement toutes les fonctions Premium pendant un mois. Une nouvelle connexion ne relance pas l’essai. Aucun prélèvement ni renouvellement automatique.")}</p>
          <div className="mt-actions"><EmailLogin lang={lang} next={next} previewLogin={previewChallenge()}/></div>
          <a className="mt-link" href={"/"+lang+"/kyrgyzmap"+(next?"?next="+encodeURIComponent(next):"")}>{t("See what’s included","Что откроется после входа", "Scopri cosa è incluso", "Voir les avantages inclus")} →</a>
        </>}
        <MapSnapshot lang={lang} count={count}/>
      </div>
    </section>:<>
      <section className="mt-welcome">
        {picture}
        <div>
          <p className="mt-kicker">{account.previewPremium?t("Premium preview through ","Тестовый Premium по ", "Anteprima Premium fino al ", "Aperçu Premium jusqu’au "):t("Premium is active until ","Premium действует до ", "Premium attivo fino al ", "Accès Premium actif jusqu’au ")}{new Date(account.previewPremium?account.premiumUntil-1:account.premiumUntil).toLocaleDateString(ru ? "ru-RU" : lang === "fr" ? "fr-FR" : lang === "it" ? "it-IT" : "en-GB",{dateStyle:"long",timeZone:"Asia/Bishkek"})}</p>
          <h2>{t("Your travel map","Ваша карта путешествий", "La tua mappa di viaggio", "Votre carte de voyage")}</h2>
          <p>{t("Explore "+count+" places, plan your route, estimate trip costs and download a PDF.",
            "Мест на карте — "+count+". Соберите маршрут, рассчитайте стоимость поездки и скачайте план в PDF.", "Esplora "+count+" luoghi, crea il tuo itinerario, calcola i costi del viaggio e scarica il PDF.", "Découvrez " + count + " lieux, préparez votre itinéraire, estimez le coût du voyage et téléchargez le PDF.")}</p>
          <div className="mt-actions">
            <a className="mt-link" href={map}>{t("Open the map","Открыть карту", "Apri la mappa", "Ouvrir la carte")} →</a>
            <a href={map+"?view=trip"}>{t("My route","Мой маршрут", "Il mio itinerario", "Mon itinéraire")}</a>
          </div>
        </div>
      </section>
      <AccountTrips key={"routes-"+account.id} lang={lang} owner={account.id} emil={emil}
        directory={<Directory lang={lang}/>}
        placeLabels={Object.fromEntries(Object.entries({...catalog.points,...catalog.tourOnly}).map(([key,place])=>[key,place[lang]]))}
        tourLabels={Object.fromEntries(tours.map(tour=>[tour.id,tour.title[lang]]))}
        guideLabels={Object.fromEntries([...emil,...catalog.guides].map(guide=>[guide.id,guide[lang]]))}/>
    </>}
    {account&&contactsEnabled()&&<Newsletter lang={lang}/>}
    <MapUpdates lang={lang} places={count}/>
  </main>;
}
