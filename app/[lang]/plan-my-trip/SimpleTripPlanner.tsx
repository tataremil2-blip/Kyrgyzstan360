"use client";

import Link from "@/app/LocalizedLink";
import { useLocale } from "@/app/LocaleProvider";
import InquiryForm from "../InquiryForm";

export default function SimpleTripPlanner() {
  const { locale } = useLocale();
  const ru = locale === "ru";
  return <main className="planner-page simple-planner-page">
    <header className="planner-header"><Link className="brand" href="/">KYRGYZSTAN<span>360</span></Link><Link href="/#explore">{locale === "it" ? "Tutte le avventure" : ru ? "Все путешествия" : "All adventures"}</Link></header>
    <div className="simple-planner-shell">
      <p className="planner-eyebrow">{locale === "it" ? "Dicci del tuo matrimonio" : ru ? "РАССКАЖИТЕ О СВОЁМ ПУТЕШЕСТВИИ" : "TELL US ABOUT YOUR JOURNEY"}</p>
      <h1>{locale === "it" ? "Faremo il viaggio intorno a voi." : ru ? "Соберём маршрут под вас." : "We’ll shape the journey around you."}</h1>
      <p className="simple-planner-intro">{locale === "it" ? "Dicci cosa hai in mente. Una guida locale esaminerà la vostra richiesta, suggerirà un percorso e preparerà un prezzo." : ru ? "Напишите, каким вы видите путешествие. Гид изучит заявку, предложит маршрут и рассчитает стоимость." : "Tell us what you have in mind. A local guide will review your request, suggest a route and prepare a price."}</p>
      <InquiryForm compact tour="Custom trip planner" showDescription submitLabel={locale === "it" ? "Invia la mia richiesta" : ru ? "Отправить запрос" : "Send my request"} successMessage={locale === "it" ? "La vostra richiesta è ricevuta. Una guida vi contatterà a breve con una proposta di rotta e un prezzo." : ru ? "Заявка принята. В ближайшее время с вами свяжется гид с предложением маршрута и цены." : "Your request is received. A guide will contact you shortly with a route proposal and price."} />
      <p className="simple-planner-note">{locale === "it" ? "Non c'è obbligo. Dopo aver inviato la richiesta, controlleremo i vostri desideri, stagionalità e disponibilità del percorso." : ru ? "Заявка ни к чему вас не обязывает. После отправки мы проверим пожелания, сезонность и доступность маршрута." : "There is no obligation. After you send the request, we will check your wishes, seasonality and route availability."}</p>
    </div>
  </main>;
}
