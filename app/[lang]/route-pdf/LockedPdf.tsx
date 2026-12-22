"use client";
import { kyrgyzMapUrl } from "@/lib/kyrgyz-map";
import {useParams} from 'next/navigation';
import {useSyncExternalStore} from 'react';

function subscribeHash(listener: () => void) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}

function readTour() {
  const value = new URLSearchParams(location.hash.slice(1)).get("tour");
  return value && /^[a-z0-9-]{1,90}$/.test(value) ? value : "";
}

export default function LockedPdf(){
  const current = useParams().lang, ru = current === 'ru', lang = current === "fr" ? 'fr' : current === 'it' ? 'it' : ru ? 'ru' : 'en';
  const tour = useSyncExternalStore(subscribeHash, readTour, () => "");
  return <main className="route-pdf"><strong>KyrgyzMap · Kyrgyzstan360</strong><h1>{lang === "fr" ? "Itinéraire en PDF" : lang === "it" ? "Itinerario in PDF" : ru?'Маршрут в PDF':'Trip PDF'}</h1><p>{lang === "fr" ? "Téléchargez votre itinéraire en PDF avec KyrgyzMap Premium. Le premier mois est offert après confirmation de votre adresse e-mail." : lang === "it" ? "Puoi scaricare il PDF con KyrgyzMap Premium. Dopo la prima conferma dell’email hai un mese di accesso gratuito." : ru?'Скачивание PDF доступно в полной версии KyrgyzMap за 1 300 KGS (14.99 USD). Пока можно отправить заявку на доступ.':'PDF export is a KyrgyzMap Full Access feature for 1 300 KGS (14.99 USD). You can currently request access.'}</p><a className="route-pdf-upgrade" href={kyrgyzMapUrl(lang,tour,true)}><span aria-hidden="true">🔒 </span>{lang === "fr" ? "Obtenez un accès complet" : lang === "it" ? "Ottieni l'accesso completo" : ru?'Получить полный доступ':'Get Full Access'}</a></main>;
}
