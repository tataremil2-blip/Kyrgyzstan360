import type { Locale } from "../i18n";
import type { PlaceSlug } from "../place-slugs";
import { enilchekPhotoCredit, enilchekWinterPhotos } from "../enilchek-winter";
import { lakes } from "./lakes";
import { valleys } from "./valleys";
import { north } from "./north";
import { northInfo } from "./north-info";
import { south } from "./south";
import { southInfo } from "./south-info";
import type { PlaceCopy } from "./types";

export const placeCopy: Record<PlaceSlug, Record<Locale, PlaceCopy>> = { ...lakes, ...valleys, ...north, ...south };

type Localized = Record<Locale, string>;
const tr = (ru: string, en: string, fr: string, it: string): Localized => ({ ru, en, fr, it });

export const placeIndex = {
  ru: { title: "Что посмотреть в Кыргызстане", description: "25 мест от Бишкека до Алайской долины. Сравните сезоны, время на прогулку и дорогу, найдите подходящий тур или откройте маршрут на карте." },
  en: { title: "Places to visit in Kyrgyzstan by region", description: "Explore 25 places from Bishkek to the Alay Valley. See how to get there, how much time to allow and when to go, with photos, maps and local advice." },
  fr: { title: "Que voir au Kirghizistan par région ?", description: "De Bichkek à la vallée de l’Alaï, découvrez 25 lieux au Kirghizistan. Comparez les saisons, les accès et le temps à prévoir avec les photos et conseils d’Emil." },
  it: { title: "Cosa vedere in Kirghizistan, regione per regione", description: "25 luoghi da Bishkek alla valle dell’Alay. Scopri come arrivare, quando partire e quanto tempo dedicare a ogni tappa, con foto, mappe e consigli di Emil." },
};

export const regions = [
  { id: "naryn", name: tr("Нарынская область", "Naryn region", "Région de Naryn", "Regione di Naryn"), places: ["kel-suu", "song-kul", "kalmak-ashuu", "naryn", "tash-rabat"] },
  { id: "bishkek", name: tr("Бишкек и окрестности", "Bishkek and beyond", "Bichkek et ses environs", "Bishkek e dintorni"), places: ["bishkek", "ala-archa", "burana-tower", "chon-kemin", "konorchek-canyons"] },
  { id: "issyk-kul", name: tr("Иссык-Куль и южный берег", "Issyk-Kul and its south shore", "Issyk-Koul et sa rive sud", "Issyk-Kul e la sponda sud"), places: ["issyk-kul", "bokonbaevo", "skazka-canyon", "barskoon-waterfalls", "jeti-oguz"] },
  { id: "karakol", name: tr("Каракол и восток", "Karakol and the east", "Karakol et l’est du pays", "Karakol e l’est del Paese"), places: ["karakol", "jyrgalan", "ala-kul", "altyn-arashan", "enilchek"] },
  { id: "south", name: tr("Юг и запад", "South and west", "Sud et ouest", "Sud e ovest"), places: ["osh", "sulaiman-too", "alay-valley", "arslanbob", "sary-chelek"] },
] satisfies Array<{ id: string; name: Localized; places: PlaceSlug[] }>;

export type PlaceInfo = {
  image: string;
  alt: Localized;
  position?: string;
  credit?: { name: string; url: string; license: string; terms: string };
  clip?: string;
  map: string;
  mapLabel?: Localized;
  guide: string;
  tour: string;
  tourLabel: Localized;
  nearby: PlaceSlug;
};

const group = {
  tour: "/tours/group",
  tourLabel: tr("Групповой джип-тур на 7 дней", "7-day group jeep tour", "Circuit en groupe de 7 jours en 4×4", "Tour di gruppo in 4×4 di 7 giorni"),
};
const loop = {
  tour: "/tours/highland-loop",
  tourLabel: tr("10 дней в горах Кыргызстана", "10-day highland loop", "Circuit de 10 jours en altitude", "Circuito di 10 giorni in montagna"),
};
const walking = {
  tour: "/experiences/mountains-hiking",
  tourLabel: tr("Походы и аренда снаряжения", "Hikes and gear rental", "Randonnées et location de matériel", "Escursioni e noleggio attrezzatura"),
};
const commons = (file: string, name: string, version: "3.0" | "4.0") => ({
  name, url: "https://commons.wikimedia.org/wiki/File:" + file,
  license: "CC BY-SA " + version, terms: "https://creativecommons.org/licenses/by-sa/" + version + "/",
});

// Guest links use public places or an existing shareable itinerary. Ala-Kul is a trek, not a driving destination.
export const placeInfo: Record<PlaceSlug, PlaceInfo> = {
  ...northInfo,
  ...southInfo,
  "kel-suu": {
    image: "/field/kel-suu-cliffs.webp", clip: "kel-suu-boat", position: "50% 100%",
    alt: tr("Отражение отвесных скал в Кёль-Суу", "Steep cliffs reflected in Kel-Suu", "Reflets des falaises dans le lac Kel-Suu", "Pareti rocciose riflesse nel lago Kel-Suu"),
    map: "/map?place=kel-suu", guide: "kel-suu-kok-kiya", nearby: "song-kul", ...group,
  },
  "song-kul": {
    image: "/field/song-kul-sunset.webp", clip: "song-kul-yurts", position: "50% 55%",
    alt: tr("Солнце садится за озером Сон-Куль", "Sunset over Lake Song-Kul", "Coucher de soleil sur le lac Son-Koul", "Tramonto sul lago Song-Kul"),
    map: "/map?place=sonkol", guide: "song-kul-lake", nearby: "tash-rabat", ...group,
  },
  "tash-rabat": {
    image: "/map-photos/149565296.jpg", position: "50% 67%",
    alt: tr("Дорога к каменному входу в караван-сарай Таш-Рабат", "Path to the stone entrance at Tash Rabat", "Chemin vers l’entrée en pierre de Tach Rabat", "Sentiero verso l’ingresso in pietra di Tash Rabat"),
    credit: commons("Таш-Рабат_Ат-башы.jpg", "Arzybek Mallabaev", "4.0"),
    map: "/map?place=tashrabat", guide: "kyrgyzstan-nomadic-life", nearby: "kel-suu",
    tour: "/tours/group", tourLabel: tr("Маршрут через Нарынскую область", "Itinerary through the Naryn region", "Itinéraire dans la région de Naryn", "Itinerario nella regione di Naryn"),
  },
  "ala-archa": {
    image: "/field/ala-archa-trail.webp",
    alt: tr("Горная тропа в парке Ала-Арча", "Mountain trail in Ala Archa National Park", "Sentier de montagne dans le parc d’Ala-Archa", "Sentiero di montagna nel parco di Ala Archa"),
    map: "/map?place=alaarcha", guide: "day-trips-from-bishkek", nearby: "chon-kemin", ...walking,
  },
  "chon-kemin": {
    image: "/map-photos/149564326.jpg",
    alt: tr("Зелёные холмы и горы национального парка Чон-Кемин", "Green hills below the peaks in Chon-Kemin National Park", "Collines et sommets du parc national de Tchon-Kemin", "Colline e cime del parco nazionale di Chon-Kemin"),
    credit: commons("Чоң-Кемин_улуттук_паркы.jpg", "Arzybek Mallabaev", "4.0"),
    map: "/map?place=chong-kemin", guide: "horse-riding-in-kyrgyzstan", nearby: "ala-archa", ...loop,
  },
  "skazka-canyon": {
    image: "/journeys/birthday-45/skazka-canyon.jpeg", position: "50% 57%",
    alt: tr("Цветные скалы каньона Сказка", "Coloured rock formations in Skazka Canyon", "Formations rocheuses colorées du canyon de Skazka", "Formazioni rocciose colorate nel canyon Skazka"),
    map: "/map?tour=group", mapLabel: tr("Маршрут с каньоном", "Map the canyon tour", "Circuit sur la carte", "Circuito sulla mappa"),
    guide: "issyk-kul-north-or-south", nearby: "jeti-oguz", ...group,
  },
  "jeti-oguz": {
    image: "/field/seven-bulls.webp", clip: "jeti-oguz-rocks",
    alt: tr("Красные скалы Семь Быков в Джети-Огузе", "The Seven Bulls red rocks at Jeti-Oguz", "Falaises rouges des Sept Taureaux à Jeti-Oguz", "Le rocce rosse dei Sette Tori a Jeti-Oguz"),
    map: "/map?place=seven-bulls", guide: "karakol-things-to-do", nearby: "skazka-canyon",
    tour: "/tours/individual", tourLabel: tr("Индивидуальный тур на 6 дней", "6-day private tour", "Circuit privé de 6 jours", "Tour privato di 6 giorni"),
  },
  "ala-kul": {
    image: "/ala-kul-lake.jpg",
    alt: tr("Высокогорное озеро Ала-Куль в окрестностях Каракола", "Lake Ala-Kul in the mountains above Karakol", "Lac d’altitude Ala-Kul au-dessus de Karakol", "Il lago alpino Ala-Kul sopra Karakol"),
    credit: commons("Ala-Kul_lake.jpg", "Ekrem Canli", "3.0"),
    map: "/map?place=karakol", mapLabel: tr("Каракол на карте", "Karakol on the map", "Karakol sur la carte", "Karakol sulla mappa"),
    guide: "ala-kul-trek-karakol", nearby: "altyn-arashan", ...walking,
  },
  "altyn-arashan": {
    image: "/field/arashan-valley.webp", clip: "arashan-stream",
    alt: tr("Река и еловый лес в долине Алтын-Арашан", "River and spruce forest in Altyn Arashan Valley", "Rivière et forêt d’épicéas dans la vallée d’Altyn Arashan", "Il fiume e gli abeti della valle di Altyn Arashan"),
    map: "/map?place=altyn-arashan", guide: "altyn-arashan-from-karakol", nearby: "ala-kul",
    tour: "/tours/central-asia-25-days", tourLabel: tr("Центральная Азия за 25 дней", "25 days in Central Asia", "25 jours en Asie centrale", "25 giorni in Asia centrale"),
  },
  enilchek: {
    image: enilchekWinterPhotos[0].image, alt: enilchekWinterPhotos[0].caption,
    credit: { name: enilchekPhotoCredit.author, url: enilchekPhotoCredit.source, license: enilchekPhotoCredit.license, terms: enilchekPhotoCredit.licenseUrl },
    map: "/map?tour=enilchek-winter-expedition", mapLabel: tr("Зимний маршрут", "Winter route map", "Circuit d’hiver sur la carte", "Mappa invernale"),
    guide: "kyrgyzstan-travel-safety", nearby: "altyn-arashan",
    tour: "/tours/enilchek-winter-expedition", tourLabel: tr("Зимняя экспедиция на 3 дня", "3-day winter expedition", "Expédition hivernale de 3 jours", "Spedizione invernale di 3 giorni"),
  },
};
