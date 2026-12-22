import { guideRoutes } from "@/lib/guide-edition";
import Image from "next/image";
import { guideBookProduct } from "./guide-book/product";
import styles from "./MapUpdates.module.css";

export default function MapUpdates({ lang, places }: { lang: "ru"|"en"|"it"; places: number }) {
  const ru = lang === "ru";
  return (
    <section id="updates" className={styles.updates} aria-labelledby="updates-heading">
      <div>
        <p className={styles.label}>{ru ? "Premium с первого дня" : lang === "it" ? "Premium dal primo giorno" : "Premium from day one"}</p>
        <h2 id="updates-heading">
          {ru ? "Что входит в полную версию" : lang === "it" ? "Cosa offre l’accesso completo" : "What you get with full access"}
        </h2>
        <ul className={styles.benefits}>
          <li>{ru
            ? <><strong>Все {places} мест</strong> с фото и советами Эмиля. Постоянно добавляем новые точки.</>
            : lang === "it" ? <><strong>Tutti i {places} luoghi</strong> con foto e consigli di Emil. Aggiungiamo regolarmente nuovi posti.</> : <><strong>All {places} places</strong> with photos and Emil’s tips. We add new spots regularly.</>}</li>
          <li>{ru
            ? <><strong>Ночёвки по пути.</strong> Карта предложит остановки и ссылки на жильё на Booking.com.</>
            : lang === "it" ? <><strong>Pernottamenti.</strong> Trova dove dormire lungo il percorso con i link a Booking.com.</> : <><strong>Overnight stops.</strong> Get suggestions along your route with links to Booking.com.</>}</li>
          <li>{ru
            ? <><strong>Бюджет группы.</strong> Сравните цены на аренду машины и джип-тур с гидом.</>
            : lang === "it" ? <><strong>Budget di gruppo.</strong> Confronta il noleggio auto con un tour in fuoristrada con guida.</> : <><strong>Group budget.</strong> Compare car rental costs with a guided jeep tour.</>}</li>
          <li>{ru
            ? <><strong>Маршрут в PDF.</strong> Все остановки и смета под рукой даже без связи.</>
            : lang === "it" ? <><strong>Itinerario in PDF.</strong> Consulta tappe e spese dettagliate anche offline.</> : <><strong>Your route as a PDF.</strong> Check your stops and itemised costs offline.</>}</li>
        </ul>
      </div>
      <div className={styles.gift}>
        <Image width={100} height={100} src="/guide-2027.webp" alt=""/>
        <div>
          <p className={styles.label}>{ru ? "При покупке карты" : lang === "it" ? "Con l’acquisto della mappa" : "With your map purchase"}</p>
          <h3>{ru ? "Гайдбук в подарок" : lang === "it" ? "Una guida in omaggio" : "A complimentary guidebook"}</h3>
          <p>{ru
            ? <>Внутри <strong>{guideRoutes} готовых маршрутов от 2 до 21 дня</strong>. После оплаты пришлём на почту PDF на английском языке.</>
            : lang === "it" ? <>Scegli fra <strong>{guideRoutes} itinerari da 2 a 21 giorni</strong>. Dopo il pagamento riceverai il PDF via email.</> : <>Choose from <strong>{guideRoutes} itineraries from 2 to 21 days</strong>. We’ll email you the English PDF after payment.</>}</p>
        </div>
        <div className={styles.price}>
          <strong>{ru ? guideBookProduct.priceRu : guideBookProduct.price}</strong>
          <span>{ru ? "Карта и гайдбук · Скоро в продаже" : lang === "it" ? "Mappa e guida · Presto in vendita" : "Map and guidebook · Coming soon"}</span>
        </div>
      </div>
      <p className={styles.soon}>{ru
        ? <>Скоро появятся карты <strong>Узбекистана, Таджикистана и Казахстана</strong>.</>
        : lang === "it" ? <>Presto arriveranno le mappe di <strong>Uzbekistan, Tagikistan e Kazakistan</strong>.</> : <>Maps of <strong>Uzbekistan, Tajikistan and Kazakhstan</strong> are coming soon.</>}</p>
    </section>
  );
}
