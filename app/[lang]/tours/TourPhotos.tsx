import type { Locale } from "@/lib/i18n";
import JourneyPhotoAlbum from "../journeys/[slug]/JourneyPhotoAlbum";

type TourPhoto = {
  src: string;
  position: string;
  caption: Record<Locale, string>;
  alt: Record<Locale, string>;
};

export const tourPhotos = {
  camp: {
    src: "/field/high-camp.webp",
    position: "center 55%",
    caption: { ru: "У Бишкека", en: "Near Bishkek", it: "Vicino a Bishkek" },
    alt: { ru: "Остановка на горном плато в предгорьях Бишкека", en: "A stop on a ridge in the foothills near Bishkek", it: "Una sosta su una cresta ai piedi delle colline vicino a Bishkek" },
  },
  jeep: {
    src: "/field/jeep-road.webp",
    position: "center 68%",
    caption: { ru: "Предгорья у Бишкека", en: "Bishkek foothills", it: "Pista di Bishkek" },
    alt: { ru: "Внедорожники на грунтовой дороге в горах к югу от Бишкека", en: "Four-wheel drives on a dirt road in the mountains south of Bishkek", it: "Quattro ruote motrici su una strada sterrata in montagna a sud di Bishkek" },
  },
  songKul: {
    src: "/field/song-kul-sunset.webp",
    position: "center 52%",
    caption: { ru: "Закат на Сон-Куле", en: "Sunset at Song-Kul", it: "Tramonto a Song-Kul" },
    alt: { ru: "Солнце садится за горы и отражается в озере Сон-Куль", en: "The setting sun reflected in Song-Kul below the mountains", it: "Il sole che si riflette in Song-Kul sotto le montagne" },
  },
  trail: {
    src: "/field/kel-suu-trail.webp",
    position: "center 46%",
    caption: { ru: "Путь к Кель-Суу", en: "The trail to Kel-Suu", it: "Il sentiero per Kel-Suu" },
    alt: { ru: "Каменистые склоны на пути к озеру Кель-Суу", en: "Rocky slopes on the way to Kel-Suu Lake", it: "Piste rocciose sulla strada per Kel-Suu Lake" },
  },
  cliffs: {
    src: "/field/kel-suu-cliffs.webp",
    position: "center 92%",
    caption: { ru: "Скалы Кель-Суу", en: "Kel-Suu cliffs", it: "Falesie Kel-Suu" },
    alt: { ru: "Отвесные скалы у воды на озере Кель-Суу", en: "Steep cliffs rising from the water at Kel-Suu Lake", it: "Le scogliere di Steep che si erge dall'acqua al lago Kel-Suu" },
  },
  issykKul: {
    src: "/field/issyk-kul-evening.webp",
    position: "center 65%",
    caption: { ru: "Вечер на Иссык-Куле", en: "Evening at Issyk-Kul", it: "Serata a Issyk-Kul" },
    alt: { ru: "Вечернее солнце отражается в волнах Иссык-Куля", en: "Evening sunlight on the ripples of Issyk-Kul", it: "Sole serale sulle onde di Issyk-Kul" },
  },
  skazka: {
    src: "/field/skazka-camp.webp",
    position: "center 48%",
    caption: { ru: "Каньон Сказка", en: "Skazka Canyon", it: "Canyon di Skazka" },
    alt: { ru: "Вид сверху на рыжие склоны каньона Сказка", en: "Rust-coloured ridges of Skazka Canyon seen from above", it: "Gite color ruggine del Canyon di Skazka vista dall'alto" },
  },
  falls: {
    src: "/field/barskoon-falls.webp",
    position: "center 40%",
    caption: { ru: "Водопад в Барскооне", en: "Barskoon waterfall", it: "Cascata di Barskoon" },
    alt: { ru: "Водопад между елями в ущелье Барскоон", en: "A waterfall between spruce trees in Barskoon Gorge", it: "Una cascata tra alberi di abete rosso in Gola di Barskoon" },
  },
} satisfies Record<string, TourPhoto>;

export function TourPhotoGrid({ lang, photos }: { lang: Locale; photos: TourPhoto[] }) {
  return <figure className="group-route-photo-grid">
    <JourneyPhotoAlbum locale={lang} heading={lang === "it" ? "Lungo il percorso" : lang === "ru" ? "Фотографии с маршрута" : "Along the route"}
      images={photos.map(({ src, alt }) => ({ src, alt }))} />
    <figcaption>{photos.map(photo => photo.caption[lang]).join(" · ")}</figcaption>
  </figure>;
}
