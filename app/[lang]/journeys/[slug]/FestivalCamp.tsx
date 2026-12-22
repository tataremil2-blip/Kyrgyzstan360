import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import type { Journey } from "@/lib/journeys";
import "./festival-camp.css";

type Props = {
  lang: Locale;
  article: NonNullable<Journey["article"]>[Locale];
  cover: string;
};

function CampLights() {
  return <svg className="camp-lights" viewBox="0 0 600 110" aria-hidden="true">
    <path d="M0 8 Q300 158 600 8" stroke="#30271d" strokeWidth="2.2" fill="none" />
    {Array.from({ length: 15 }, (_, i) => {
      const t = (i + 0.5) / 15;
      return <g key={i} transform={`translate(${t * 600} ${8 + 300 * t * (1 - t)})`}>
        <path stroke="#30271d" strokeWidth="4" d="M0 0v9" />
        <circle cy="12" r="5" fill="#fff5c4" />
      </g>;
    })}
  </svg>;
}

export function FestivalDetour({ lang }: { lang: Locale }) {
  const ru = lang === "ru";
  return <aside className="journey-article-content">
    <h2>{lang === "fr" ? "Une journée de plus à Issyk-Koul" : lang === "it" ? "Un giorno in più a Issyk-Kul" : ru ? "Если есть ещё день на Иссык-Куле" : "An extra day at Issyk-Kul"}</h2>
    <p>{lang === "fr" ? "J’ai passé la matinée après le festival à explorer le Canyon de Skazka. Dans les photos ci-dessus, vous pouvez voir le sentier le long de la crête entre les falaises ocres. Si vous continuez à travers Kochkor, arrêtez-vous dans un atelier pour voir comment les artisans font des tapis timorrdak de feutre." : lang === "it" ? "Passavo la mattina dopo il festival esplorando il Canyon di Skazka. Nelle foto sopra si può vedere il sentiero lungo la cresta tra le scogliere ocra. Se continui attraverso Kochkor, fermati in un laboratorio per vedere come gli artigiani fanno tappeti tistardati da feltro." : ru
      ? "Я бы оставил утро после фестиваля для прогулки по каньону Сказка. На фотографиях выше видно, как тропа идёт по гребню между рыжими скалами. Если поедете дальше через Кочкор, можно заглянуть в мастерскую и посмотреть, как из войлока делают шырдаки."
      : "I’d spend the morning after the festival exploring Skazka Canyon. In the photos above you can see the trail along the ridge between the ochre cliffs. If you’re continuing through Kochkor, stop at a workshop to see how artisans make shyrdak rugs from felt."}</p>
  </aside>;
}

export default function FestivalCamp({ lang, article, cover }: Props) {
  const t = (ru: string, en: string, it = en, fr = en) => lang === "fr" ? fr : lang === "it" ? it : lang === "ru" ? ru : en;
  return <article className="festival">
    <header className="festival-intro">
      <div>
        <p className="k360-kicker">{t("16–18 июля 2027 · Иссык-Куль", "16–18 July 2027 · Issyk-Kul", "16–18 luglio 2027 · Issyk-Kul", "16-18 juillet 2027 · Issyk-Koul")}</p>
        <h1>{article.title}</h1>
        <p>{article.subtitle}</p>
        <div className="festival-links">
          <a className="k360-primary-button" href="#camp">{t("Наш лагерь", "Our camp", "Il nostro campo", "Notre camp")} <span aria-hidden="true">↓</span></a>
          <a className="k360-text-link" href="https://www.kolfest.com/" target="_blank" rel="noopener noreferrer">
            {t("Сайт KOLFEST", "KOLFEST website", "Sito web KOLFEST", "Site web de KOLFEST")} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="festival-cover">
        <Image src={cover} alt={article.heroAlt} fill preload sizes="(max-width: 800px) 94vw, (max-width: 1200px) 46vw, 560px" />
        <CampLights />
        <a href="https://www.kolfest.com/gallery.html" target="_blank" rel="noopener noreferrer">
          {t("Фотографии с KOLFEST", "KOLFEST photo gallery", "Galleria fotografica di KOLFEST", "Galerie photo KOLFEST")} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
    <section id="camp" aria-labelledby="camp-title">
      <h2 id="camp-title">{t("Лагерь Kyrgyzstan 360 на 40 человек", "Kyrgyzstan 360 camp for 40 guests", "Il campo Kyrgyzstan 360 per 40 ospiti", "Kirghizistan 360 camp pour 40 invités")}</h2>
      <p>{t("На фестивале у нас будет своя территория. Между выступлениями сюда можно будет вернуться и передохнуть в палатке. А вечером мы зажжём гирлянды и соберёмся за общим столом.",
        "We’ll have our own space at the festival. We’ll pitch the tents, hang strings of lights and set up a shared seating area. Drop by for a rest between sets, then pull up a chair in the evening to swap stories under the lights.", "Avremo uno spazio riservato al festival, con tende, tavoli e sedie. Tra un concerto e l’altro puoi fermarti a riposare. La sera accendiamo le luci e ci ritroviamo tutti attorno al tavolo.", "Nous aurons notre propre espace au festival. Nous allons poser les tentes, accrocher des chaînes de lumières et mettre en place un coin salon commun. Passez vous reposer entre deux sets, puis faites monter une chaise le soir pour échanger des histoires sous les lumières.")}</p>
      <div className="camp-choices">
        {article.sections.map(({ heading, paragraphs }, i) => <section key={heading}>
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
            {i === 0 ? <path d="m16 5 15 25H5L20 5M2 30h32M12 30l6-10 6 10M18 20v-6"/> :
              <path d="M3 29h30M5 29 15 10l11 19m-11-19h9l9 19M10 29l5-10 5 10M5 5v8M1 9h8M30 3v6m-3-3h6" />}
          </svg>
          <h3>{heading}</h3>
          {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </section>)}
      </div>
      <div className="camp-transfer">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
          <path d="M5 23H2V9q0-2 2-2h17q2 0 3 2l5 8v6h-3M11 23h9M2 16h26M10 7v9m8-9v9"/>
          <circle cx="8" cy="23" r="3"/><circle cx="23" cy="23" r="3"/>
        </svg>
        <div><h3>{t("Трансфер на фестиваль", "Festival transfer", "Trasferimenti", "Transfert de festival")}</h3>
          <p>{t("Можно будет отдельно заказать трансфер до KOLFEST. В запросе укажите, откуда хотите выехать.",
            "You’ll also be able to arrange a ride to KOLFEST as a separate service. Tell us where you’d like to travel from.", "Organizziamo anche il trasferimento a KOLFEST, da prenotare a parte. Dicci da dove vuoi partire.", "Vous pourrez également organiser une promenade à KOLFEST comme un service séparé. Dites-nous d’où vous voulez aller.")}</p>
        </div>
      </div>
      <p className="camp-status">{t("Цены на проживание и трансфер, расписание и условия бронирования опубликуем позже.",
        "We’ll share camping and transfer prices, pickup times and booking details later.", "Pubblicheremo più avanti le tariffe, gli orari dei trasferimenti e le modalità di prenotazione.", "Nous partageons les prix du camping et du transfert, les heures de ramassage et les détails de réservation plus tard.")}</p>
    </section>
  </article>;
}
