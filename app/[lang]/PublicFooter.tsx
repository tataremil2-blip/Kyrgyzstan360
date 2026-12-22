import SiteMark from "@/app/[lang]/SiteMark";
import Image from "next/image";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import type { Locale } from "@/lib/i18n";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" />
    </svg>
  );
}

export default function PublicFooter({ lang }: { lang: Locale }) {
  const isRussian = lang === "ru";

  return (
    <footer className="k360-footer">
      <div className="k360-container">
        <LocalizedAnchor className="k360-brand" href="/">
          <SiteMark/>
        </LocalizedAnchor>
        <div className="k360-footer-links">
          <LocalizedAnchor href="https://www.instagram.com/kyrgyzstan_360_adventures/" target="_blank" rel="noreferrer">
            <InstagramIcon />
            Instagram
          </LocalizedAnchor>
          <LocalizedAnchor href="https://www.instagram.com/zakirov_emil_trvl" target="_blank" rel="noreferrer">
            <InstagramIcon />
            Emil
          </LocalizedAnchor>
          <a href="mailto:tataremil2@gmail.com">{lang === "fr" ? "Personnes à contacter" : lang === "it" ? "Contatti" : isRussian ? "Контакты" : "Contacts"}</a>
          <LocalizedAnchor href="/privacy">{isRussian ? "Конфиденциальность" : "Privacy"}</LocalizedAnchor>
          <LocalizedAnchor href="/legal#operator">{lang === "fr" ? "Détails de l’entreprise" : lang === "it" ? "Dati dell’operatore" : isRussian ? "Реквизиты" : "Business details"}</LocalizedAnchor>
          <LocalizedAnchor href="/terms">{lang === "fr" ? "Conditions d’offre et de réservation" : lang === "it" ? "Condizioni di prenotazione" : isRussian ? "Оферта и бронирование" : "Offer and booking terms"}</LocalizedAnchor>
          <LocalizedAnchor href="/terms#payment">{lang === "fr" ? "Paiement" : lang === "it" ? "Pagamento" : isRussian ? "Оплата" : "Payment"}</LocalizedAnchor>
          <LocalizedAnchor href="/terms#delivery">{lang === "fr" ? "Livraison de commande" : lang === "it" ? "Consegna dell’ordine" : isRussian ? "Получение заказа" : "Order delivery"}</LocalizedAnchor>
          <LocalizedAnchor href="/terms#refunds">{lang === "fr" ? "Montant des restitutions" : lang === "it" ? "Rimborsi" : isRussian ? "Возврат" : "Refunds"}</LocalizedAnchor>
        </div>
      </div>
      <div className="k360-container" style={{display:"flex",flexWrap:"wrap",alignItems:"center",gap:12,paddingBlock:16}}>
        <small>{lang === "fr" ? "Liberté Intégration salariale en cours" : lang === "it" ? "Stiamo attivando i pagamenti con Freedom Pay" : isRussian ? "Подключаем оплату через Freedom Pay" : "Freedom Pay integration in progress"}</small>
        <Image src="/payment/visa.svg" alt="Visa" width={50} height={32} unoptimized />
        <Image src="/payment/mastercard.svg" alt="Mastercard" width={50} height={32} unoptimized />
        <Image src="/payment/elcart.png" alt={isRussian ? "Элкарт" : "Elcart"} width={36} height={32} referrerPolicy="no-referrer" unoptimized />
      </div>
    </footer>
  );
}
