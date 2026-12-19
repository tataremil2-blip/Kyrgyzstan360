import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import styles from "./emil-photo.module.css";

export default function EmilPhoto({ lang, portrait = false }: { lang: Locale; portrait?: boolean }) {
  const ru = lang === "ru";
  return (
    <div className={styles.photo}>
      <Image
        src={portrait ? "/founder-kyrgyzstan.jpg" : "/journeys/12-days/route-planning.jpeg"}
        alt={portrait
          ? ru ? "Эмиль у юрты на закате" : "Emil beside a yurt at sunset"
          : ru ? "Даниэль и гид сверяют маршрут на капоте внедорожника" : "Daniel and his guide checking a map on the hood of a 4×4"}
        width={portrait ? 960 : 1097}
        height={portrait ? 1280 : 1117}
        sizes={portrait ? "(max-width: 700px) 95vw, (max-width: 1100px) 36vw, 396px" : "(max-width: 760px) 95vw, (max-width: 1200px) 43vw, 500px"}
        loading="eager"
      />
      <a href="https://www.instagram.com/zakirov_emil_trvl" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.8" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
        </svg>
        {ru ? "Мой Instagram" : "My Instagram"} <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}
