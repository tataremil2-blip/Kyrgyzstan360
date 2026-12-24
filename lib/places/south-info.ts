import type { PlaceInfo } from "./catalog";
import type { south } from "./south";

const tr = (ru: string, en: string, fr: string, it: string) => ({ ru, en, fr, it });
const commons = (file: string, name: string, version: "3.0" | "4.0" = "4.0") => ({
  name, url: "https://commons.wikimedia.org/wiki/File:" + file,
  license: "CC BY-SA " + version, terms: "https://creativecommons.org/licenses/by-sa/" + version + "/",
});

export const southInfo = {
  osh: {
    image: "/map-photos/166378218.jpg", position: "50% 88%",
    alt: tr("Одинокое дерево на склоне Сулайман-Тоо над Ошем", "A lone tree overlooking Osh from Sulaiman-Too", "Un arbre sur la pente de Sulaiman-Too au-dessus d’Och", "Un albero sul pendio di Sulaiman-Too sopra Osh"),
    credit: commons("Сулайман-Тоо_жазында_4.jpg", "Mamatkazy"),
    map: "/map?place=osh", guide: "osh-to-alay-valley", nearby: "sulaiman-too",
    tour: "/tours/central-asia-25-days", tourLabel: tr("Через Ош по Центральной Азии", "Central Asia via Osh", "L’Asie centrale en passant par Och", "In Asia centrale passando per Osh"),
  },
  "sulaiman-too": {
    image: "/map-photos/165945295.jpg", position: "50% 65%",
    alt: tr("Арка входа в пещерный музей на склоне Сулайман-Тоо", "Arched entrance to the cave museum on Sulaiman-Too", "L’entrée voûtée du musée troglodyte de Sulaiman-Too", "L’ingresso ad arco del museo nella grotta di Sulaiman-Too"),
    credit: commons("Сулайман-Тоо_с_дрона.jpg", "Nefesh03"),
    map: "/map?place=sulaiman-too", guide: "best-places-in-kyrgyzstan", nearby: "osh",
    tour: "/experiences/silk-road-culture", tourLabel: tr("Шёлковый путь и культура", "Silk Road and culture", "Route de la soie et culture", "Via della seta e cultura"),
  },
  "alay-valley": {
    image: "/map-photos/149538407.jpg", position: "50% 68%",
    alt: tr("Юрты у Сары-Могола под снежными вершинами", "Yurts below snow-covered peaks near Sary-Mogol", "Yourtes au pied des sommets enneigés près de Sary-Mogol", "Yurte sotto le cime innevate vicino a Sary-Mogol"),
    credit: commons("Сары-Могол_8.jpg", "Artur198686"),
    map: "/map?place=sary-mogol", mapLabel: tr("Сары-Могол на карте", "Sary-Mogol on the map", "Sary-Mogol sur la carte", "Sary-Mogol sulla mappa"),
    guide: "osh-to-alay-valley", nearby: "osh",
    tour: "/experiences/mountains-hiking", tourLabel: tr("Походы в горах Кыргызстана", "Hiking in Kyrgyzstan", "Randonnée au Kirghizistan", "Escursioni in Kirghizistan"),
  },
  arslanbob: {
    image: "/map-photos/62308494.jpg",
    alt: tr("Долина у тропы к Большому водопаду в Арсланбобе", "Valley on the way to the Big Waterfall at Arslanbob", "Vallée sur le chemin de la grande cascade d’Arslanbob", "La valle lungo il sentiero per la cascata grande di Arslanbob"),
    credit: commons("Arslanbob_way_to_large_waterfall.jpg", "Kondephy"),
    map: "/map?place=arslanbob", guide: "best-places-in-kyrgyzstan", nearby: "sary-chelek",
    tour: "/tours/central-asia-25-days", tourLabel: tr("Из Оша в Арсланбоб в туре на 25 дней", "Osh to Arslanbob on the 25-day tour", "D’Och à Arslanbob sur le circuit de 25 jours", "Da Osh ad Arslanbob nel tour di 25 giorni"),
  },
  "sary-chelek": {
    image: "/map-photos/195449550.jpg",
    alt: tr("Отражение лесистых склонов в воде Сары-Челека", "Forested slopes reflected in Lake Sary-Chelek", "Reflet des versants boisés dans le lac Sary-Chelek", "I pendii boscosi si specchiano nel lago Sary-Chelek"),
    credit: commons("Мемиреген_Сары-Челек.jpg", "Aiya.zh"),
    map: "/map?place=sarychelek", guide: "best-places-in-kyrgyzstan", nearby: "arslanbob",
    tour: "/experiences/mountains-hiking", tourLabel: tr("Прогулки и походы в горах", "Mountain walks and treks", "Balades et randonnées en montagne", "Passeggiate e trekking in montagna"),
  },
  naryn: {
    image: "/map-photos/41078112.jpg",
    alt: tr("Панорама Нарына между красными склонами под тучами", "Naryn between red hills under storm clouds", "Naryn entre les collines rouges sous un ciel d’orage", "Naryn tra colline rosse sotto un cielo tempestoso"),
    credit: commons("Naryn_overlook.jpg", "Pmelton87"),
    map: "/map?place=naryn", guide: "kel-suu-kok-kiya", nearby: "kel-suu",
    tour: "/tours/group", tourLabel: tr("Групповой тур по Нарынской области и Иссык-Кулю", "Group tour through Naryn region and Issyk-Kul", "Circuit en groupe dans la région de Naryn et à l’Issyk-Koul", "Tour di gruppo nella regione di Naryn e sul lago Issyk-Kul"),
  },
  "kalmak-ashuu": {
    image: "/map-photos/59729420.jpg", position: "50% 62%",
    alt: tr("Дорога по зелёной долине к перевалу Калмак-Ашуу", "Road winding up a green valley towards Kalmak-Ashuu Pass", "Route dans la vallée verte en direction du col de Kalmak-Ashuu", "La strada nella valle verde verso il passo Kalmak-Ashuu"),
    credit: commons("Road_to_pass_Kalmak-Ashuu,_Kyrgyzstan_-_panoramio.jpg", "ThomasG", "3.0"),
    map: "/map?place=kalmak-ashuu-pass", guide: "song-kul-lake", nearby: "song-kul",
    tour: "/experiences/4x4-expeditions", tourLabel: tr("На внедорожнике к горным озёрам", "4×4 trips to mountain lakes", "Les lacs de montagne en 4×4", "In fuoristrada ai laghi di montagna"),
  },
} satisfies Record<keyof typeof south, PlaceInfo>;
