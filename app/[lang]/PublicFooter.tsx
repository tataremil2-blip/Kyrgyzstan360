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
          KYRGYZSTAN360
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
          <a href="mailto:tataremil2@gmail.com">{isRussian ? "Контакты" : "Contacts"}</a>
          <LocalizedAnchor href="/privacy">{isRussian ? "Конфиденциальность" : "Privacy"}</LocalizedAnchor>
          <LocalizedAnchor href="/legal#operator">{isRussian ? "Реквизиты" : "Business details"}</LocalizedAnchor>
          <LocalizedAnchor href="/terms">{isRussian ? "Оферта и бронирование" : "Offer and booking terms"}</LocalizedAnchor>
          <LocalizedAnchor href="/terms#payment">{isRussian ? "Оплата" : "Payment"}</LocalizedAnchor>
          <LocalizedAnchor href="/terms#refunds">{isRussian ? "Возврат" : "Refunds"}</LocalizedAnchor>
        </div>
      </div>
      <div className="k360-container" style={{display:"flex",flexWrap:"wrap",alignItems:"center",gap:12,paddingBlock:16}}>
        <small>{isRussian ? "Оплата картами готовится к запуску" : "Card payments coming soon"}</small>
        <Image src="/payment/visa.svg" alt="Visa" width={50} height={32} unoptimized />
        <Image src="/payment/mastercard.svg" alt="Mastercard" width={50} height={32} unoptimized />
        <Image src="https://ipc.kg/wp-content/uploads/2023/10/elcard_logo_newrus2-300x269.png" alt="Элкарт" width={36} height={32} referrerPolicy="no-referrer" unoptimized />
      </div>
    </footer>
  );
}
