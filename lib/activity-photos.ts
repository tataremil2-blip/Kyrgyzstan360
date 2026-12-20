import type { JourneyArticleImage } from "./journeys";

export const activityPhotos: Partial<Record<string, JourneyArticleImage[]>> = {
  "4x4-expeditions": [
    { src: "/field/mountain-bend.webp", alt: { ru: "Внедорожники на повороте заснеженной горной дороги", en: "Two 4×4s rounding a bend on a snow-dusted hillside" } },
    { src: "/field/high-camp.webp", alt: { ru: "Остановка на горном плато к югу от Бишкека", en: "A stop on a ridge south of Bishkek" } },
    { src: "/field/canyon-road.webp", alt: { ru: "Машина с прицепом среди светлых скал на юге Иссык-Куля", en: "A vehicle and trailer in a canyon south of Issyk-Kul" } },
    { src: "/field/skazka-camp.webp", alt: { ru: "Стоянка под рыжими склонами каньона Сказка", en: "The parking area below the ochre slopes of Skazka Canyon" } },
    { src: "/field/camp-fire.webp", alt: { ru: "Вечер у костра на южном берегу Иссык-Куля", en: "An evening by the campfire on Issyk-Kul’s south shore" } },
  ],
  "mountains-hiking": [
    { src: "/field/ala-archa-trail.webp", alt: { ru: "Подъём по каменистой тропе в Ала-Арче", en: "Climbing a rocky trail in Ala-Archa" } },
    { src: "/field/ala-archa-camp.webp", alt: { ru: "Палатки под скалами в Ала-Арче", en: "Tents beneath the cliffs in Ala-Archa" } },
    { src: "/field/jeti-oguz-forest.webp", alt: { ru: "Дорога через еловый лес в Джети-Огузе", en: "A track through the spruce forest in Jeti-Oguz" } },
    { src: "/field/arashan-hike.webp", alt: { ru: "Поход вдоль реки в Алтын-Арашане", en: "Walking by the river in Altyn Arashan" } },
    { src: "/field/arashan-picnic.webp", alt: { ru: "Привал у горной реки в Алтын-Арашане", en: "A picnic stop by the river in Altyn Arashan" } },
  ],
  "nature-photography": [
    { src: "/field/canyon-arch.webp", alt: { ru: "Каменная арка в каньоне у Иссык-Куля", en: "A rock arch near Issyk-Kul" } },
    { src: "/field/red-mountains.webp", alt: { ru: "Красные слои горных пород в Нарынской области", en: "Layers of red rock in Naryn Region" } },
    { src: "/field/barskoon-falls.webp", alt: { ru: "Водопад среди елей Барскоона", en: "A waterfall between the spruce trees of Barskoon" } },
    { src: "/field/glacier.webp", alt: { ru: "Язык ледника высоко над ущельем Барскоон", en: "A tongue of ice high above Barskoon Gorge" } },
    { src: "/field/song-kul-sunset.webp", alt: { ru: "Последний свет над озером Сон-Куль", en: "Last light over Song-Kul Lake" } },
  ],
};
