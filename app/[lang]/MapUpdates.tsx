import Image from "next/image";
import { guideBookProduct } from "./guide-book/product";
import styles from "./MapUpdates.module.css";

export default function MapUpdates({ ru, places }: { ru: boolean; places: number }) {
  return (
    <section id="updates" className={styles.updates} aria-labelledby="updates-heading">
      <div>
        <p className={styles.label}>{ru ? "После пробного периода" : "After your trial"}</p>
        <h2 id="updates-heading">
          {ru ? "Что входит в полную версию" : "What you get with full access"}
        </h2>
        <ul className={styles.benefits}>
          <li>{ru
            ? <><strong>Все {places} мест</strong> с фотографиями и советами Эмиля. Мы постоянно добавляем новые точки и обновляем подсказки.</>
            : <><strong>All {places} places</strong> with photos and tips from Emil. We keep adding places and updating our advice.</>}</li>
          <li>{ru
            ? <><strong>Ночёвки по пути.</strong> Карта подскажет, где остановиться, и даст ссылки на жильё на Booking.com.</>
            : <><strong>Overnight stops.</strong> See where to break up the drive and check nearby stays on Booking.com.</>}</li>
          <li>{ru
            ? <><strong>Бюджет на всю группу.</strong> Сравните стоимость аренды машины и джип-тура с гидом на одном маршруте.</>
            : <><strong>A budget for your group.</strong> Compare the cost of renting a car with a guided jeep tour.</>}</li>
          <li>{ru
            ? <><strong>Маршрут в PDF.</strong> Сверяйтесь с планом остановок и расходами даже там, где нет связи.</>
            : <><strong>Your route as a PDF.</strong> Check your stops and itemised costs even when you’re offline.</>}</li>
        </ul>
      </div>
      <div className={styles.gift}>
        <Image width={100} height={132} src="/guide-2027.webp" alt=""/>
        <div>
          <p className={styles.label}>{ru ? "При покупке карты" : "With your map purchase"}</p>
          <h3>{ru ? "Гайдбук в подарок" : "A complimentary guidebook"}</h3>
          <p>{ru
            ? <>Выберите один из <strong>9 маршрутов от 2 до 21 дня</strong> и подстройте его под себя на карте. После оплаты пришлём на почту PDF на английском языке.</>
            : <>Not sure where to start? Pick one of <strong>9 itineraries from 2 to 21 days</strong> and make it your own on the map. We’ll email you the English PDF after payment.</>}</p>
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
