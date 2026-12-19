import Image, { getImageProps } from "next/image";
import type { Locale } from "@/lib/i18n";
import styles from "./emil-photo.module.css";

export default function EmilPhoto({ lang, portrait = false }: { lang: Locale; portrait?: boolean }) {
  const ru = lang === "ru";
  const emil = {
    src: "/founder-kyrgyzstan.jpg",
    width: 960,
    height: 1280,
  };
  const portraitAlt = ru ? "Эмиль у юрты на закате" : "Emil beside a yurt at sunset";
  const mobile = portrait ? null : getImageProps({ ...emil, alt: portraitAlt, sizes: "(max-width: 520px) 30vw, 156px" }).props;
  return (
    <div className={mobile ? styles.photo + " " + styles.intro : styles.photo}>
      {mobile ? (
        <picture>
          <source media="(max-width: 760px)" srcSet={mobile.srcSet} sizes={mobile.sizes} />
          <Image
            src="/journeys/12-days/route-planning.jpeg"
            alt={ru ? "Эмиль Закиров, гид по Центральной Азии" : "Emil Zakirov, local guide in Central Asia"}
            width={1097}
            height={1117}
            sizes="(max-width: 1200px) 43vw, 500px"
            loading="eager"
          />
        </picture>
      ) : (
        <Image {...emil} alt={portraitAlt} sizes="(max-width: 700px) 95vw, (max-width: 1100px) 36vw, 396px" loading="eager" />
      )}
      <a href="https://www.instagram.com/zakirov_emil_trvl" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.8" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
        </svg>
        <span><span className={styles.extra}>{ru ? "Мой " : "My "}</span>Instagram</span>
        <span className={styles.extra} aria-hidden="true">↗</span>
      </a>
    </div>
  );
}
