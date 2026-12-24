import type { PlaceInfo } from "./catalog";
import type { north } from "./north";

const tr = (ru: string, en: string, fr: string, it: string) => ({ ru, en, fr, it });
const commons = (file: string, name: string) => ({
  name, url: "https://commons.wikimedia.org/wiki/File:" + file,
  license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/",
});

export const northInfo = {
  bishkek: {
    image: "/map-photos/110048465.jpg", position: "50% 65%",
    alt: tr("Фонтаны и памятник Манасу на площади Ала-Тоо", "Fountains and the Manas monument on Ala-Too Square", "Fontaines et statue de Manas sur la place Ala-Too", "Fontane e statua di Manas in piazza Ala-Too"),
    credit: commons("Ala_Too_Square_Bishkek_2021.jpg", "Emil.akhmatbekov"),
    map: "/map?place=bishkek", guide: "bishkek-one-day-itinerary", nearby: "ala-archa",
    tour: "/tours/individual",
    tourLabel: tr("Индивидуальный тур из Бишкека", "Private tour from Bishkek", "Circuit privé au départ de Bichkek", "Tour privato da Bishkek"),
  },
  "burana-tower": {
    image: "/field/burana-steps.webp", position: "50% 40%",
    alt: tr("Лестница у входа в башню Бурана и узорная кирпичная кладка", "Staircase and patterned brickwork at the entrance to Burana Tower", "Escalier et motifs de briques à l’entrée de la tour de Burana", "Scala e motivi in mattoni all’ingresso della torre di Burana"),
    map: "/map?place=burana", guide: "day-trips-from-bishkek", nearby: "chon-kemin",
    tour: "/experiences/silk-road-culture",
    tourLabel: tr("По следам Шёлкового пути", "Along the Silk Road", "Sur les traces de la route de la soie", "Sulle tracce della Via della Seta"),
  },
  "konorchek-canyons": {
    image: "/map-photos/62038381.jpg", position: "50% 65%",
    alt: tr("Красные склоны Боомского ущелья по пути к Конорчеку", "Red slopes in Boom Gorge on the way to Konorchek", "Versants rouges des gorges de Boom sur la route de Konorchek", "Pendii rossi nella gola di Boom lungo la strada per Konorchek"),
    credit: commons("Boom_Gorge,_Kyrgyzstan_(2).jpg", "Kober"),
    map: "/map?tour=group", mapLabel: tr("Маршрут через Боом", "Route through Boom Gorge", "Circuit par les gorges de Boom", "Itinerario nella gola di Boom"),
    guide: "day-trips-from-bishkek", nearby: "burana-tower",
    tour: "/experiences/mountains-hiking",
    tourLabel: tr("Пешие маршруты с гидом", "Guided hikes", "Randonnées avec un guide", "Escursioni con guida"),
  },
  "issyk-kul": {
    image: "/field/issyk-kul-evening.webp", position: "50% 64%",
    alt: tr("Закатная дорожка на волнах Иссык-Куля", "Sunset reflected on the ripples of Issyk-Kul", "Reflets du soleil couchant sur le lac Issyk-Koul", "Riflessi del tramonto sulle onde del lago Issyk-Kul"),
    map: "/map?place=issyk", guide: "issyk-kul-north-or-south", nearby: "bokonbaevo",
    tour: "/experiences/water-adventures",
    tourLabel: tr("Отдых у воды на Иссык-Куле", "Activities on Lake Issyk-Kul", "Activités sur le lac Issyk-Koul", "Attività sul lago Issyk-Kul"),
  },
  "barskoon-waterfalls": {
    image: "/field/barskoon-falls.webp", clip: "barskoon", position: "50% 33%",
    alt: tr("Каскад среди скал и елей в ущелье Барскоон", "Water cascading between rock faces and spruce trees in Barskoon Gorge", "Cascade entre les falaises et les épicéas des gorges de Barskoon", "Cascata tra le rocce e gli abeti della gola di Barskoon"),
    map: "/map?tour=group", mapLabel: tr("Маршрут через Барскоон", "Route via Barskoon", "Circuit par Barskoon", "Itinerario via Barskoon"),
    guide: "issyk-kul-north-or-south", nearby: "skazka-canyon",
    tour: "/tours/group",
    tourLabel: tr("Групповой тур с заездом в Барскоон", "Group tour with a stop at Barskoon", "Circuit en groupe avec étape à Barskoon", "Tour di gruppo con tappa a Barskoon"),
  },
  karakol: {
    image: "/map-photos/132065439.jpg", clip: "karakol-lift", position: "50% 55%",
    alt: tr("Цветные фронтоны Дунганской мечети в Караколе", "Colourful gables of the Dungan Mosque in Karakol", "Pignons colorés de la mosquée doungane de Karakol", "Frontoni colorati della moschea dungana di Karakol"),
    credit: commons("Каракол,_дунганская_мечеть_сверху_(1).jpg", "Nikolai Bulykin"),
    map: "/map?place=karakol", guide: "karakol-things-to-do", nearby: "altyn-arashan",
    tour: "/experiences/silk-road-culture",
    tourLabel: tr("Города и традиции Шёлкового пути", "Towns and traditions of the Silk Road", "Villes et traditions de la route de la soie", "Città e tradizioni della Via della Seta"),
  },
  jyrgalan: {
    image: "/field/jyrgalan-valley.webp", clip: "jyrgalan-powder", position: "50% 80%",
    alt: tr("Лыжники на заснеженном склоне в долине Жыргалан", "Skiers on a snowy slope in the Jyrgalan valley", "Skieurs sur une pente enneigée de la vallée de Jyrgalan", "Sciatori su un pendio innevato della valle di Jyrgalan"),
    map: "/map?place=jyrgalan", guide: "karakol-jyrgalan-skiing", nearby: "karakol",
    tour: "/winter-freeride",
    tourLabel: tr("Зимний фрирайд в Жыргалане", "Freeride skiing in Jyrgalan", "Ski hors piste à Jyrgalan", "Sci fuoripista a Jyrgalan"),
  },
  bokonbaevo: {
    image: "/map-photos/134731174.jpg", position: "50% 62%",
    alt: tr("Дорога и конный памятник у въезда в Боконбаево", "Road and equestrian statue at the entrance to Bokonbaevo", "Route et statue équestre à l’entrée de Bokonbaevo", "Strada e statua equestre all’ingresso di Bokonbaevo"),
    credit: commons("Bokonbaev_(Tong_district)_skyline.jpg", "Kmaksat"),
    map: "/map?place=bokonbaevo", guide: "kyrgyzstan-nomadic-life", nearby: "skazka-canyon",
    tour: "/experiences/eagle-hunting-traditions",
    tourLabel: tr("Знакомство с беркутчи", "Meet an eagle hunter", "Rencontre avec un chasseur à l’aigle", "Incontro con un cacciatore con l’aquila"),
  },
} satisfies Record<keyof typeof north, PlaceInfo>;
