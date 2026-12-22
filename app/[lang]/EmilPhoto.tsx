import Image, { getImageProps } from "next/image";
import type { Locale } from "@/lib/i18n";
import styles from "./emil-photo.module.css";

const instagram = {
  href: "https://www.instagram.com/zakirov_emil_trvl",
  target: "_blank",
  rel: "noopener noreferrer",
};

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.8" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function EmilPhoto({ lang, portrait = false }: { lang: Locale; portrait?: boolean }) {
  const ru = lang === "ru";
  const emil = {
    src: "/field/emil-in-the-mountains.webp",
    width: 590,
    height: 956,
  };
  const portraitAlt = lang === "fr" ? "Emil Zakirov dans les montagnes au coucher du soleil" : lang === "it" ? "Emil Zakirov in montagna al tramonto" : ru ? "Эмиль Закиров на фоне гор в вечернем свете" : "Emil Zakirov in the mountains at sunset";
  if (portrait) {
    return (
      <a {...instagram} className={styles.photo + " " + styles.portrait}
        aria-label={lang === "fr" ? "Emil sur Instagram, @zakirov_emil_trvl" : lang === "it" ? "Emil su Instagram, @zakirov_emil_trvl" : ru ? "Эмиль в Instagram, @zakirov_emil_trvl" : "Emil on Instagram, @zakirov_emil_trvl"}>
        <Image {...emil} alt={portraitAlt} sizes="(max-width: 700px) 95vw, (max-width: 1100px) 36vw, 396px" loading="eager" />
        <span className={styles.caption}>
          <InstagramIcon />
          @zakirov_emil_trvl
          <span aria-hidden="true">↗</span>
        </span>
      </a>
    );
  }
  const mobile = getImageProps({ ...emil, alt: portraitAlt, sizes: "(max-width: 520px) 30vw, 156px" }).props;
  return (
    <div className={styles.photo + " " + styles.intro}>
      <picture>
        <source media="(max-width: 760px)" srcSet={mobile.srcSet} sizes={mobile.sizes} />
        <Image
          src="/journeys/12-days/route-planning.jpeg"
          alt={lang === "fr" ? "Emil Zakirov, guide local en Asie centrale" : lang === "it" ? "Emil Zakirov, guida locale in Asia centrale" : ru ? "Эмиль Закиров, гид по Центральной Азии" : "Emil Zakirov, local guide in Central Asia"}
          width={1097}
          height={1117}
          sizes="(max-width: 1200px) 43vw, 500px"
          loading="eager"
        />
      </picture>
      <a {...instagram}>
        <InstagramIcon />
        <span><span className={styles.extra}>{lang === "fr" ? "Mon " : lang === "it" ? "Mio " : ru ? "Мой " : "My "}</span>Instagram</span>
        <span className={styles.extra} aria-hidden="true">↗</span>
      </a>
    </div>
  );
}
