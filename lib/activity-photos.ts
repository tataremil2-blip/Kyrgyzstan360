import type { JourneyArticleImage } from "./journeys";

export const activityPhotos: Partial<Record<string, JourneyArticleImage[]>> = {
  "4x4-expeditions": [
    { src: "/field/mountain-bend.webp", alt: { ru: "Внедорожники на повороте заснеженной горной дороги", en: "Two 4×4s rounding a bend on a snow-dusted hillside", fr: "Deux 4×4s arrondissant un virage sur une colline enneigée", it: "Due 4×4 arrotondano una curva su una collina innevata" } },
    { src: "/field/convoy-by-the-river.webp", alt: { ru: "Остановка колонны внедорожников у горной реки", en: "A convoy of 4×4s parked beside a mountain river", fr: "Un convoi de 4×4s garé au bord d’une rivière de montagne", it: "Un convoglio di 4×4 parcheggiato accanto a un fiume di montagna" } },
    { src: "/field/high-camp.webp", alt: { ru: "Остановка на горном плато к югу от Бишкека", en: "A stop on a ridge south of Bishkek", fr: "Un arrêt sur une crête au sud de Bichkek", it: "Una sosta su una cresta a sud di Bishkek" } },
    { src: "/field/canyon-road.webp", alt: { ru: "Машина с прицепом среди светлых скал на юге Иссык-Куля", en: "A vehicle and trailer in a canyon south of Issyk-Kul", fr: "Un véhicule et une remorque dans un canyon au sud d’Issyk-Koul", it: "Un veicolo e un rimorchio in un canyon a sud di Issyk-Kul" } },
    { src: "/field/skazka-camp.webp", alt: { ru: "Стоянка под рыжими склонами каньона Сказка", en: "The parking area below the ochre slopes of Skazka Canyon", fr: "La zone de stationnement sous les pentes ocres du Canyon de Skazka", it: "Il parcheggio sotto le pendici ocra del Canyon di Skazka" } },
    { src: "/field/camp-fire.webp", alt: { ru: "Вечер у костра на южном берегу Иссык-Куля", en: "An evening by the campfire on Issyk-Kul’s south shore", fr: "Une soirée au feu de camp sur la rive sud d’Issyk-Koul", it: "Una serata al fuoco sul litorale sud di Issyk-Kul" } },
  ],
  "mountains-hiking": [
    { src: "/field/ala-archa-trail.webp", alt: { ru: "Подъём по каменистой тропе в Ала-Арче", en: "Climbing a rocky trail in Ala-Archa", fr: "Monter un sentier rocheux à Ala-Archa", it: "Arrampicata su un sentiero roccioso ad Ala-Archa" } },
    { src: "/field/trail-in-the-mist.webp", alt: { ru: "Двое путешественников спускаются по тропе в тумане", en: "Two hikers descending a misty trail", fr: "Deux randonneurs descendant un sentier de brume", it: "Due escursionisti che scendono in un sentiero miscuglio" } },
    { src: "/field/ala-archa-camp.webp", alt: { ru: "Палатки под скалами в Ала-Арче", en: "Tents beneath the cliffs in Ala-Archa", fr: "Tentes sous les falaises d’Ala-Archa", it: "Tende sotto le scogliere in Ala-Archa" } },
    { src: "/field/under-the-arch.webp", alt: { ru: "Путешественница под каменной аркой в каньоне", en: "A hiker beneath a natural arch in a canyon", fr: "Un randonneur sous une arche naturelle dans un canyon", it: "Un escursionista sotto un arco naturale in un canyon" } },
    { src: "/field/jeti-oguz-forest.webp", alt: { ru: "Дорога через еловый лес в Джети-Огузе", en: "A track through the spruce forest in Jeti-Oguz", fr: "Une piste à travers la forêt d’épinettes à Jeti-Oguz", it: "Una pista attraverso la foresta di abete a Jeti-Oguz" } },
    { src: "/field/arashan-hike.webp", alt: { ru: "Поход вдоль реки в Алтын-Арашане", en: "Walking by the river in Altyn Arashan", fr: "Marcher au bord de la rivière à Altyn Arashan", it: "Camminare lungo il fiume ad Altyn Arashan" } },
    { src: "/field/at-the-waterfall.webp", alt: { ru: "Участница похода на скале у водопада", en: "A hiker on a rock beside a waterfall", fr: "Un randonneur sur un rocher à côté d’une cascade", it: "Un escursionista su una roccia accanto a una cascata" } },
    { src: "/field/arashan-picnic.webp", alt: { ru: "Привал у горной реки в Алтын-Арашане", en: "A picnic stop by the river in Altyn Arashan", fr: "Un arrêt de pique-nique près de la rivière à Altyn Arashan", it: "Una sosta per picnic al fiume ad Altyn Arashan" } },
  ],
  "horse-riding-nomadic-life": [
    { src: "/field/mounted-archer.webp", alt: { ru: "Лучница верхом на фоне зелёных гор", en: "A mounted archer against green mountains", fr: "Un archer monté contre des montagnes vertes", it: "Un arciere montato contro le montagne verdi" } },
    { src: "/field/standing-in-the-saddle.webp", alt: { ru: "Наездник стоит в седле на скаку", en: "A rider standing in the saddle at a gallop", fr: "Un cavalier debout en selle à un galop", it: "Un cavaliere in piedi in sella a un galoppo" } },
    { src: "/field/rider-in-kalpak.webp", thumbnailPosition: "50% 32%", alt: { ru: "Всадник в белом калпаке с колчаном за спиной", en: "A rider wearing a white kalpak and carrying a quiver", fr: "Un cavalier portant un kalpak blanc et portant un carquois", it: "Un cavaliere che indossa un kalpak bianco e porta un trapano" } },
    { src: "/field/galloping-horse.webp", alt: { ru: "Наездник тянется к земле на полном скаку", en: "A trick rider reaching towards the ground at full gallop", fr: "Un coureur de tour qui atteint le sol au galop complet", it: "Un pilota di trucco che raggiunge il terreno a pieno galoppo" } },
  ],
  "nature-photography": [
    { src: "/field/canyon-arch.webp", alt: { ru: "Каменная арка в каньоне у Иссык-Куля", en: "A rock arch near Issyk-Kul", fr: "Un arc de roche près d’Issyk-Koul", it: "Un arco di roccia vicino a Issyk-Kul" } },
    { src: "/field/canyon-ridge.webp", alt: { ru: "Путешественник на гребне над красными скалами каньона", en: "A traveller on a ridge above red canyon walls", fr: "Un voyageur sur une crête au-dessus des murs de canyon rouge", it: "Un viaggiatore su una cresta sopra le pareti del canyon rosso" } },
    { src: "/field/red-mountains.webp", alt: { ru: "Красные слои горных пород в Нарынской области", en: "Layers of red rock in Naryn Region", fr: "Couches de roche rouge dans la région de Naryn", it: "Layers of red rock in Naryn Region" } },
    { src: "/field/barskoon-falls.webp", alt: { ru: "Водопад среди елей Барскоона", en: "A waterfall between the spruce trees of Barskoon", fr: "Une cascade entre les épinettes de Barskoon", it: "Una cascata tra gli alberi di abete rosso di Barskoon" } },
    { src: "/field/canyon-passage.webp", alt: { ru: "Группа проходит между узкими стенами каньона", en: "Travellers in a narrow canyon passage", fr: "Voyageurs dans un étroit passage de canyon", it: "Viaggiatori in un passaggio stretto del canyon" } },
    { src: "/field/glacier.webp", alt: { ru: "Язык ледника высоко над ущельем Барскоон", en: "A tongue of ice high above Barskoon Gorge", fr: "Une langue de glace au-dessus de la gorge de Barskoon", it: "Una lingua di ghiaccio sopra la Gola di Barskoon" } },
    { src: "/field/peak-above-the-clouds.webp", alt: { ru: "Снежная вершина над облаками и зелёными холмами", en: "A snow-capped peak rising above clouds and green hills", fr: "Un pic enneigé au-dessus des nuages et des collines vertes", it: "Un picco innevato che sorge sopra le nuvole e le verdi colline" } },
    { src: "/field/song-kul-sunset.webp", alt: { ru: "Последний свет над озером Сон-Куль", en: "Last light over Song-Kul Lake", fr: "Dernière lumière sur le lac Son-Koul", it: "Ultimo semaforo sul lago Song-Kul" } },
  ],
};
