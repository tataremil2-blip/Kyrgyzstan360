import styles from "./MapUpdates.module.css";

export default function MapUpdates({ ru }: { ru: boolean }) {
  return (
    <section id="updates" className={styles.updates} aria-labelledby="updates-heading">
      <div>
        <p className={styles.label}>KyrgyzMap Full Access</p>
        <h2 id="updates-heading">
          {ru ? "Год доступа к карте и обновлениям" : "One year of maps and updates"}
        </h2>
        <p>
          {ru
            ? "Платите один раз. В течение года с момента оплаты все обновления KyrgyzMap включены. Автопродления нет. Новые маршруты, дороги и места появятся на вашей карте сразу после публикации."
            : "Pay once for one year of KyrgyzMap access and updates. There is no automatic renewal. New itineraries, roads and places will appear on your map as soon as we publish them."}
        </p>
      </div>
      <div>
        <p className={styles.label}>{ru ? "В планах" : "On the horizon"}</p>
        <h3>{ru ? "Узбекистан и Таджикистан" : "Uzbekistan and Tajikistan"}</h3>
        <p>
          {ru
            ? "Планируем добавить в KyrgyzMap карты обеих стран. Для каждой соберём свою подборку мест, от известных достопримечательностей до уголков, которые редко попадают в путеводители."
            : "We plan to add maps of both countries to KyrgyzMap. Each will feature a handpicked collection of places, from familiar landmarks to spots that rarely make it into guidebooks."}
        </p>
      </div>
    </section>
  );
}
