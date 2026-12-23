"use client";
import { guidePrice } from "@/lib/payments/guide.mjs";
import {useRef,useState} from "react";
import {contactMeasurement,inquiryCampaign,trackPublicEvent} from "../analytics";
import ContactNotice from "../ContactNotice";
import Turnstile from "../plan-your-trip/Turnstile";

export default function Checkout({lang,testEmail,preview=false}:{lang:"ru"|"en" | "it" | "fr";testEmail?:string;preview?:boolean}){
  const ru=lang==="ru", key=useRef(""), lock=useRef(false);
  const [token,setToken]=useState(""),[busy,setBusy]=useState(false),[failed,setFailed]=useState(false),[reset,setReset]=useState(0);
  return <form className="trip-form-shell" onSubmit={async event=>{
    event.preventDefault();
    if(preview || lock.current)return;
    const input=new FormData(event.currentTarget);
    lock.current=true;setBusy(true);setFailed(false);
    try{
      key.current ||= crypto.randomUUID();
      const res=await fetch("/api/freedompay/checkout",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({email:input.get("email"),accept:input.has("accept"),token,key:key.current,lang,utm:inquiryCampaign(),...contactMeasurement()})});
      if(!res.ok)throw Error();
      const data=await res.json();
      if(new URL(data.redirect).origin!=="https://api.freedompay.kg")throw Error();
      if(!testEmail)trackPublicEvent("begin_checkout",lang);
      window.location.assign(data.redirect);
    }catch{setFailed(true);setReset(n=>n+1);setToken("");lock.current=false;setBusy(false);}
  }}>
    <fieldset className="trip-fields" disabled={busy}>
      <label className="trip-field">{lang === "fr" ? "Courriel pour la livraison" : lang === "it" ? "Email per la consegna" : ru?"Email для получения книги":"Email for delivery"}
        <input name="email" required type="email" autoComplete="email" maxLength={254} defaultValue={testEmail} readOnly={!!testEmail}/>
      </label>
      <p className="trip-privacy">{lang === "fr" ? "Une fois le paiement confirmé, nous vous enverrons un courriel à un lien PDF privé valide pendant 7 jours. Enregistrez le livre sur votre appareil." : lang === "it" ? "Una volta che il pagamento è confermato, e-mail un link PDF privato valido per 7 giorni. Salvare il libro sul dispositivo." : ru?"После подтверждения оплаты пришлём личную ссылку на PDF. Она действует 7 дней. Сохраните книгу на устройстве.":"Once payment is confirmed we’ll email a private PDF link valid for 7 days. Save the book on your device."}</p>
      <p className="trip-privacy"><ContactNotice lang={lang}/></p>
      <label className="trip-privacy"><input type="checkbox" name="accept" required/> {lang === "fr" ? "J’accepte le" : lang === "it" ? "Accetto il" : ru?"Принимаю":"I accept the"} <a target="_blank" rel="noreferrer" href={"/"+lang+"/terms#guide"}>{lang === "fr" ? "conditions d’achat" : lang === "it" ? "Termini di acquisto" : ru?"условия покупки":"purchase terms"}</a> {lang === "fr" ? "et" : lang === "it" ? "e" : ru?"и":"and"} <a target="_blank" rel="noreferrer" href={"/"+lang+"/privacy"}>{ru?"политику конфиденциальности":"privacy policy"}</a>.</label>
      {!preview&&!testEmail&&<Turnstile locale={lang} action="book_checkout" reset={reset} onToken={setToken}/>}
      <button className="trip-submit" disabled={preview||busy||(!testEmail&&!token)}>{testEmail?"TEST · ":""}{lang === "fr" ? "Rémunération" : lang === "it" ? "Paga" : ru?"Оплатить":"Pay"} {guidePrice(ru)} · Freedom Pay</button>
      {failed&&<p role="alert">{lang === "fr" ? "Impossible d’ouvrir le paiement. Si vous êtes facturé, ne payez pas à nouveau." : lang === "it" ? "Non è possibile aprire il pagamento. Se addebitato, non pagare di nuovo." : ru?"Не удалось открыть оплату. Если деньги списаны, не платите повторно.":"Unable to open payment. If charged, do not pay again."} travel@kyrgyzstan360.com</p>}
    </fieldset>
  </form>;
}
