import type { JourneyArticleImage } from "./journeys";

export const activityPhotos: Partial<Record<string, JourneyArticleImage[]>> = {
  "4x4-expeditions": [
    { src: "/field/mountain-bend.webp", alt: { ru: "Внедорожники на повороте заснеженной горной дороги", en: "Two 4×4s rounding a bend on a snow-dusted hillside" } },
    { src: "/field/convoy-by-the-river.webp", alt: { ru: "Остановка колонны внедорожников у горной реки", en: "A convoy of 4×4s parked beside a mountain river" } },
    { src: "/field/high-camp.webp", alt: { ru: "Остановка на горном плато к югу от Бишкека", en: "A stop on a ridge south of Bishkek" } },
    { src: "/field/canyon-road.webp", alt: { ru: "Машина с прицепом среди светлых скал на юге Иссык-Куля", en: "A vehicle and trailer in a canyon south of Issyk-Kul" } },
    { src: "/field/skazka-camp.webp", alt: { ru: "Стоянка под рыжими склонами каньона Сказка", en: "The parking area below the ochre slopes of Skazka Canyon" } },
    { src: "/field/camp-fire.webp", alt: { ru: "Вечер у костра на южном берегу Иссык-Куля", en: "An evening by the campfire on Issyk-Kul’s south shore" } },
  ],
  "mountains-hiking": [
    { src: "/field/ala-archa-trail.webp", alt: { ru: "Подъём по каменистой тропе в Ала-Арче", en: "Climbing a rocky trail in Ala-Archa" } },
    { src: "/field/trail-in-the-mist.webp", alt: { ru: "Двое путешественников спускаются по тропе в тумане", en: "Two hikers descending a misty trail" } },
    { src: "/field/ala-archa-camp.webp", alt: { ru: "Палатки под скалами в Ала-Арче", en: "Tents beneath the cliffs in Ala-Archa" } },
    { src: "/field/under-the-arch.webp", alt: { ru: "Путешественница под каменной аркой в каньоне", en: "A hiker beneath a natural arch in a canyon" } },
    { src: "/field/jeti-oguz-forest.webp", alt: { ru: "Дорога через еловый лес в Джети-Огузе", en: "A track through the spruce forest in Jeti-Oguz" } },
    { src: "/field/arashan-hike.webp", alt: { ru: "Поход вдоль реки в Алтын-Арашане", en: "Walking by the river in Altyn Arashan" } },
    { src: "/field/at-the-waterfall.webp", alt: { ru: "Участница похода на скале у водопада", en: "A hiker on a rock beside a waterfall" } },
    { src: "/field/arashan-picnic.webp", alt: { ru: "Привал у горной реки в Алтын-Арашане", en: "A picnic stop by the river in Altyn Arashan" } },
  ],
  "horse-riding-nomadic-life": [
    { src: "/field/mounted-archer.webp", alt: { ru: "Лучница верхом на фоне зелёных гор", en: "A mounted archer against green mountains" } },
    { src: "/field/standing-in-the-saddle.webp", alt: { ru: "Наездник стоит в седле на скаку", en: "A rider standing in the saddle at a gallop" } },
    { src: "/field/rider-in-kalpak.webp", thumbnailPosition: "50% 32%", alt: { ru: "Всадник в белом калпаке с колчаном за спиной", en: "A rider wearing a white kalpak and carrying a quiver" } },
    { src: "/field/galloping-horse.webp", alt: { ru: "Наездник тянется к земле на полном скаку", en: "A trick rider reaching towards the ground at full gallop" } },
  ],
  "nature-photography": [
    { src: "/field/canyon-arch.webp", alt: { ru: "Каменная арка в каньоне у Иссык-Куля", en: "A rock arch near Issyk-Kul" } },
    { src: "/field/canyon-ridge.webp", alt: { ru: "Путешественник на гребне над красными скалами каньона", en: "A traveller on a ridge above red canyon walls" } },
    { src: "/field/red-mountains.webp", alt: { ru: "Красные слои горных пород в Нарынской области", en: "Layers of red rock in Naryn Region" } },
    { src: "/field/barskoon-falls.webp", alt: { ru: "Водопад среди елей Барскоона", en: "A waterfall between the spruce trees of Barskoon" } },
    { src: "/field/canyon-passage.webp", alt: { ru: "Группа проходит между узкими стенами каньона", en: "Travellers in a narrow canyon passage" } },
    { src: "/field/glacier.webp", alt: { ru: "Язык ледника высоко над ущельем Барскоон", en: "A tongue of ice high above Barskoon Gorge" } },
    { src: "/field/peak-above-the-clouds.webp", alt: { ru: "Снежная вершина над облаками и зелёными холмами", en: "A snow-capped peak rising above clouds and green hills" } },
    { src: "/field/song-kul-sunset.webp", alt: { ru: "Последний свет над озером Сон-Куль", en: "Last light over Song-Kul Lake" } },
  ],
};
