import { guideRoutes } from "@/lib/guide-edition";
import Image from "next/image";
import { guideBookProduct } from "./guide-book/product";
import styles from "./MapUpdates.module.css";

export default function MapUpdates({ ru, places }: { ru: boolean; places: number }) {
  return (
    <section id="updates" className={styles.updates} aria-labelledby="updates-heading">
      <div>
        <p className={styles.label}>{ru ? "Premium с первого дня" : "Premium from day one"}</p>
        <h2 id="updates-heading">
          {ru ? "Что входит в полную версию" : "What you get with full access"}
        </h2>
        <ul className={styles.benefits}>
          <li>{ru
            ? <><strong>Все {places} мест</strong> с фото и советами Эмиля. Постоянно добавляем новые точки.</>
            : <><strong>All {places} places</strong> with photos and Emil’s tips. We add new spots regularly.</>}</li>
          <li>{ru
            ? <><strong>Ночёвки по пути.</strong> Карта предложит остановки и ссылки на жильё на Booking.com.</>
            : <><strong>Overnight stops.</strong> Get suggestions along your route with links to Booking.com.</>}</li>
          <li>{ru
            ? <><strong>Бюджет группы.</strong> Сравните цены на аренду машины и джип-тур с гидом.</>
            : <><strong>Group budget.</strong> Compare car rental costs with a guided jeep tour.</>}</li>
          <li>{ru
            ? <><strong>Маршрут в PDF.</strong> Все остановки и смета под рукой даже без связи.</>
            : <><strong>Your route as a PDF.</strong> Check your stops and itemised costs offline.</>}</li>
        </ul>
      </div>
      <div className={styles.gift}>
        <Image width={100} height={100} src="/guide-2027.webp" alt=""/>
        <div>
          <p className={styles.label}>{ru ? "При покупке карты" : "With your map purchase"}</p>
          <h3>{ru ? "Гайдбук в подарок" : "A complimentary guidebook"}</h3>
          <p>{ru
            ? <>Внутри <strong>{guideRoutes} готовых маршрутов от 2 до 21 дня</strong>. После оплаты пришлём на почту PDF на английском языке.</>
            : <>Choose from <strong>{guideRoutes} itineraries from 2 to 21 days</strong>. We’ll email you the English PDF after payment.</>}</p>
        </div>
        <div className={styles.price}>
          <strong>{ru ? guideBookProduct.priceRu : guideBookProduct.price}</strong>
          <span>{ru ? "Карта и гайдбук · Скоро в продаже" : "Map and guidebook · Coming soon"}</span>
        </div>
      </div>
      <p className={styles.soon}>{ru
        ? <>Скоро появятся карты <strong>Узбекистана, Таджикистана и Казахстана</strong>.</>
        : <>Maps of <strong>Uzbekistan, Tajikistan and Kazakhstan</strong> are coming soon.</>}</p>
    </section>
  );
}
