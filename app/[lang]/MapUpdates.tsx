import { guideBookProduct } from "./guide-book/product";
import styles from "./MapUpdates.module.css";

export default function MapUpdates({ ru }: { ru: boolean }) {
  return (
    <section id="updates" className={styles.updates} aria-labelledby="updates-heading">
      <div>
        <p className={styles.label}>{ru ? "После пробного периода" : "After your trial"}</p>
        <h2 id="updates-heading">
          {ru ? "Полная версия KyrgyzMap" : "Full access to KyrgyzMap"}
        </h2>
        <p>
          {ru
            ? <>Когда откроем продажи, вы сможете купить доступ к карте за <strong>{guideBookProduct.priceRu}</strong>. После покупки пришлём вам на почту гайдбук по Кыргызстану на английском <strong>в подарок</strong>.</>
            : <>Once sales open, you’ll be able to buy full map access for <strong>{guideBookProduct.price}</strong>. We’ll email you our English guidebook to Kyrgyzstan <strong>at no extra cost</strong>.</>}
        </p>
      </div>
      <div>
        <p className={styles.label}>{ru ? "Обновления" : "Map updates"}</p>
        <h3>{ru ? "Новые места и маршруты" : "New places and routes"}</h3>
        <p>
          {ru
            ? <>Мы постоянно добавляем точки на карту Кыргызстана и обновляем советы по маршрутам. Скоро появятся карты <strong>Узбекистана, Таджикистана и Казахстана</strong>.</>
            : <>We keep adding places to the Kyrgyzstan map and updating our route tips. Maps of <strong>Uzbekistan, Tajikistan and Kazakhstan</strong> are coming soon.</>}
        </p>
      </div>
    </section>
  );
}
