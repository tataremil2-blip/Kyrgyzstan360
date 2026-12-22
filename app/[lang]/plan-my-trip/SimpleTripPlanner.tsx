"use client";

import Link from "@/app/LocalizedLink";
import { useLocale } from "@/app/LocaleProvider";
import InquiryForm from "../InquiryForm";

export default function SimpleTripPlanner() {
  const { locale } = useLocale();
  const ru = locale === "ru";
  return <main className="planner-page simple-planner-page">
    <header className="planner-header"><Link className="brand" href="/">KYRGYZSTAN<span>360</span></Link><Link href="/#explore">{locale === "fr" ? "Toutes les aventures" : locale === "it" ? "Tutte le avventure" : ru ? "Все путешествия" : "All adventures"}</Link></header>
    <div className="simple-planner-shell">
      <p className="planner-eyebrow">{locale === "fr" ? "Parlez-nous de votre journée" : locale === "it" ? "Dicci del tuo matrimonio" : ru ? "РАССКАЖИТЕ О СВОЁМ ПУТЕШЕСТВИИ" : "TELL US ABOUT YOUR JOURNEY"}</p>
      <h1>{locale === "fr" ? "Nous allons façonner le voyage autour de vous." : locale === "it" ? "Faremo il viaggio intorno a voi." : ru ? "Соберём маршрут под вас." : "We’ll shape the journey around you."}</h1>
      <p className="simple-planner-intro">{locale === "fr" ? "Dites-nous ce que vous avez en tête. Un guide local examinera votre demande, vous proposera un itinéraire et vous préparera un prix." : locale === "it" ? "Dicci cosa hai in mente. Una guida locale esaminerà la vostra richiesta, suggerirà un percorso e preparerà un prezzo." : ru ? "Напишите, каким вы видите путешествие. Гид изучит заявку, предложит маршрут и рассчитает стоимость." : "Tell us what you have in mind. A local guide will review your request, suggest a route and prepare a price."}</p>
      <InquiryForm compact tour="Custom trip planner" showDescription submitLabel={locale === "fr" ? "Envoyez ma demande" : locale === "it" ? "Invia la mia richiesta" : ru ? "Отправить запрос" : "Send my request"} successMessage={locale === "fr" ? "Votre demande est reçue. Un guide vous contactera prochainement avec une proposition de route et de prix." : locale === "it" ? "La vostra richiesta è ricevuta. Una guida vi contatterà a breve con una proposta di rotta e un prezzo." : ru ? "Заявка принята. В ближайшее время с вами свяжется гид с предложением маршрута и цены." : "Your request is received. A guide will contact you shortly with a route proposal and price."} />
      <p className="simple-planner-note">{locale === "fr" ? "Il n’y a pas d’obligation. Après avoir envoyé la demande, nous vérifierons vos souhaits, votre saisonnalité et la disponibilité de l’itinéraire." : locale === "it" ? "Non c'è obbligo. Dopo aver inviato la richiesta, controlleremo i vostri desideri, stagionalità e disponibilità del percorso." : ru ? "Заявка ни к чему вас не обязывает. После отправки мы проверим пожелания, сезонность и доступность маршрута." : "There is no obligation. After you send the request, we will check your wishes, seasonality and route availability."}</p>
    </div>
  </main>;
}
