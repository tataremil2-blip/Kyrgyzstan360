import { guidePrice } from "@/lib/payments/guide.mjs";
import {cookies} from "next/headers";
import {notFound} from "next/navigation";
import Link from "next/link";
import {database} from "@/lib/travel-requests/database";
import PaymentStatus from "./PaymentStatus";
import "../../plan-your-trip/trip-request.css";

export const metadata={robots:{index:false,follow:false},referrer:"no-referrer" as const};
export default async function Payment({params}:{params:Promise<{lang:string;outcome:string}>}){
  const {lang,outcome}=await params;
  if(!["failed","pending"].includes(outcome))notFound();
  const ru=lang==="ru";
  const id=(await cookies()).get("__Host-k360-order")?.value;
  const row=id&&/^k360-[a-f0-9]{32}$/.test(id)?(await database().from("book_orders").select("id,state,mode").eq("id",id).maybeSingle()).data:null;
  const state=row?.state||"unknown";
  const [title,body]=state==="paid"?
    (lang === "fr" ? ["Paiement confirmé","Nous vous envoyons un courriel. Vérifiez aussi votre dossier spam. Sauvegardez le PDF dans les 7 jours."] : lang === "it" ? ["Pagamento confermato","Ti inviamo il link via email. Controlla anche la cartella dello spam e salva il PDF entro 7 giorni."] : ru?["Оплата подтверждена","Отправляем ссылку на почту. Проверьте также папку «Спам». Сохраните PDF в течение 7 дней."]:["Payment confirmed","We’re emailing your link. Check your spam folder too. Save the PDF within 7 days."]):
    state==="refunded"?(lang === "fr" ? ["Montant des restitutions enregistrées","Le lien de téléchargement n’est plus actif."] : lang === "it" ? ["Rimborso registrato","Il link per scaricare il PDF non è più attivo."] : ru?["Возврат оформлен","Ссылка на скачивание больше не действует."]:["Refund recorded","The download link is no longer active."]):
    state==="failed"?(lang === "fr" ? ["Le paiement a échoué","Si vous n’avez pas été inculpé, vous pouvez essayer à nouveau."] : lang === "it" ? ["Pagamento non riuscito","Se non hai ricevuto alcun addebito, puoi riprovare."] : ru?["Платёж не прошёл","Если списания не было, можно повторить оплату."]:["Payment failed","If you were not charged, you can try again."]):
    (lang === "fr" ? ["Paiement de la vérification","Nous attendons une confirmation. S’il vous plaît, ne payez pas deux fois. Contactez-nous si votre email n’arrive pas."] : lang === "it" ? ["Verifica del pagamento in corso","Stiamo aspettando la conferma. Non ripetere il pagamento. Se l’email non arriva, contattaci."] : ru?["Проверяем оплату","Пока нет подтверждения. Не платите повторно. Если письмо не пришло, свяжитесь с нами."]:["Checking payment","We’re waiting for confirmation. Please don’t pay twice. Contact us if your email doesn’t arrive."]);
  return <main className="trip-request"><section className="trip-form-shell" style={{marginTop:80,overflowWrap:"anywhere"}}>
    <strong>KYRGYZSTAN360 · {row?.mode==="test"?"TEST · ":""}{guidePrice(ru)}</strong>
    <h1>{title}</h1><p>{body}</p>{row&&<p>{lang === "fr" ? "Ordre" : lang === "it" ? "Ordine" : ru?"Заказ":"Order"} {row.id}</p>}
    <PaymentStatus state={state} transaction={row?.mode==="live"&&state==="paid"?row.id:null} lang={ru?"ru":"en"}/>
    <p><a href="mailto:travel@kyrgyzstan360.com">travel@kyrgyzstan360.com</a></p>
    <Link href={"/"+lang+"/guide-book#purchase"}>{lang === "fr" ? "Retour au guide" : lang === "it" ? "Torna alla guida" : ru?"Вернуться к гайдбуку":"Back to guidebook"}</Link>
  </section></main>;
}
