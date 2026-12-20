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
    caption: { ru: "У Бишкека", en: "Near Bishkek" },
    alt: { ru: "Остановка на горном плато в предгорьях Бишкека", en: "A stop on a ridge in the foothills near Bishkek" },
  },
  jeep: {
    src: "/field/jeep-road.webp",
    position: "center 68%",
    caption: { ru: "Предгорья у Бишкека", en: "Bishkek foothills" },
    alt: { ru: "Внедорожники на грунтовой дороге в горах к югу от Бишкека", en: "Four-wheel drives on a dirt road in the mountains south of Bishkek" },
  },
  songKul: {
    src: "/field/song-kul-sunset.webp",
    position: "center 52%",
    caption: { ru: "Закат на Сон-Куле", en: "Sunset at Song-Kul" },
    alt: { ru: "Солнце садится за горы и отражается в озере Сон-Куль", en: "The setting sun reflected in Song-Kul below the mountains" },
  },
  trail: {
    src: "/field/kel-suu-trail.webp",
    position: "center 46%",
    caption: { ru: "Путь к Кель-Суу", en: "The trail to Kel-Suu" },
    alt: { ru: "Каменистые склоны на пути к озеру Кель-Суу", en: "Rocky slopes on the way to Kel-Suu Lake" },
  },
  cliffs: {
    src: "/field/kel-suu-cliffs.webp",
    position: "center 92%",
    caption: { ru: "Скалы Кель-Суу", en: "Kel-Suu cliffs" },
    alt: { ru: "Отвесные скалы у воды на озере Кель-Суу", en: "Steep cliffs rising from the water at Kel-Suu Lake" },
  },
  issykKul: {
    src: "/field/issyk-kul-evening.webp",
    position: "center 65%",
    caption: { ru: "Вечер на Иссык-Куле", en: "Evening at Issyk-Kul" },
    alt: { ru: "Вечернее солнце отражается в волнах Иссык-Куля", en: "Evening sunlight on the ripples of Issyk-Kul" },
  },
  skazka: {
    src: "/field/skazka-camp.webp",
    position: "center 48%",
    caption: { ru: "Каньон Сказка", en: "Skazka Canyon" },
    alt: { ru: "Вид сверху на рыжие склоны каньона Сказка", en: "Rust-coloured ridges of Skazka Canyon seen from above" },
  },
  falls: {
    src: "/field/barskoon-falls.webp",
    position: "center 40%",
    caption: { ru: "Водопад в Барскооне", en: "Barskoon waterfall" },
    alt: { ru: "Водопад между елями в ущелье Барскоон", en: "A waterfall between spruce trees in Barskoon Gorge" },
  },
} satisfies Record<string, TourPhoto>;

export function TourPhotoGrid({ lang, photos }: { lang: Locale; photos: TourPhoto[] }) {
  return <figure className="group-route-photo-grid">
    <JourneyPhotoAlbum locale={lang} heading={lang === "ru" ? "Фотографии с маршрута" : "Along the route"}
      images={photos.map(({ src, alt }) => ({ src, alt }))} />
    <figcaption>{photos.map(photo => photo.caption[lang]).join(" · ")}</figcaption>
  </figure>;
}
