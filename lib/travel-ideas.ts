import { enilchekWinterImage, enilchekWinterSlug, enilchekPhotoCredit } from "./enilchek-winter";
import { kelSuuPhotoCredit, kelSuuPhotoText, kelSuuWinterImages, kelSuuWinterSlug } from "./kel-suu-winter";
import { weekendImages } from "./winter-weekends";
import type { Locale } from "@/lib/i18n";

export type TravelIdea = {
  title: string;
  href: string;
  image: string;
  alt: string;
  imagePosition?: string;
  imageNote?: string;
  imageCredit?: { author: string; license: string; licenseUrl: string; source: string };
};

export const travelIdeas: Record<Locale, TravelIdea[]> = {
  en: [
    { title: "Enilchek ghost town winter expedition", imageNote: "September 2016 (autumn)", imageCredit: enilchekPhotoCredit, href: "/tours/" + enilchekWinterSlug, image: enilchekWinterImage, alt: "Photograph of the former Enilchek mining settlement in autumn" },
    { title: "Frozen Kel-Suu winter expedition", imageNote: kelSuuPhotoText.en.imageNote, imageCredit: kelSuuPhotoCredit, href: "/tours/" + kelSuuWinterSlug, image: kelSuuWinterImages.lake, imagePosition: "50% 80%", alt: kelSuuPhotoText.en.lakeAlt },
    { title: "Mountains & lakes", href: "/tours/individual", image: "/field/song-kul-sunset.webp", imagePosition: "50% 55%", alt: "Sunset over Song-Kul Lake" },
    { title: "Jyrgalan & Karakol freeride", href: "/winter-freeride", image: "/winter/expedition/group-ski-tour.jpg", alt: "A group of riders on a snowy mountainside" },
    { title: "Ski weekend from Bishkek", href: "/tours/ski-weekend-bishkek", image: weekendImages["ski-weekend-bishkek"], alt: "Chairlift in a snowy forest" },
    { title: "Ski weekend from Almaty", href: "/tours/ski-weekend-almaty", image: weekendImages["ski-weekend-almaty"], alt: "Snowboarders on a mountain slope" },
  ],
  fr: [
    { title: "Expédition hivernale à Enilchek, ville fantôme", imageNote: "Septembre 2016 (automne)", imageCredit: enilchekPhotoCredit, href: "/tours/" + enilchekWinterSlug, image: enilchekWinterImage, alt: "Photographie de l’ancienne colonie minière d’Enilchek en automne" },
    { title: "Expédition hivernale au lac gelé de Kel-Suu", imageNote: kelSuuPhotoText.fr.imageNote, imageCredit: kelSuuPhotoCredit, href: "/tours/" + kelSuuWinterSlug, image: kelSuuWinterImages.lake, imagePosition: "50% 80%", alt: kelSuuPhotoText.fr.lakeAlt },
    { title: "Montagnes et lacs", href: "/tours/individual", image: "/field/song-kul-sunset.webp", imagePosition: "50% 55%", alt: "Coucher de soleil sur le lac Son-Koul" },
    { title: "Freeride Jyrgalan & Karakol", href: "/winter-freeride", image: "/winter/expedition/group-ski-tour.jpg", alt: "Un groupe de coureurs sur une montagne enneigée" },
    { title: "Week-end de ski au départ de Bichkek", href: "/tours/ski-weekend-bishkek", image: weekendImages["ski-weekend-bishkek"], alt: "Chariot dans une forêt enneigée" },
    { title: "Week-end de ski depuis Almaty", href: "/tours/ski-weekend-almaty", image: weekendImages["ski-weekend-almaty"], alt: "Snowboarders sur une pente de montagne" },
  ],
  it: [
    { title: "Spedizione invernale alla città fantasma di Enilchek", imageNote: "Settembre 2016 (autunno)", imageCredit: enilchekPhotoCredit, href: "/tours/" + enilchekWinterSlug, image: enilchekWinterImage, alt: "Fotografia dell'ex insediamento minerario di Enilchek in autunno" },
    { title: "Spedizione invernale al lago ghiacciato di Kel-Suu", imageNote: kelSuuPhotoText.it.imageNote, imageCredit: kelSuuPhotoCredit, href: "/tours/" + kelSuuWinterSlug, image: kelSuuWinterImages.lake, imagePosition: "50% 80%", alt: kelSuuPhotoText.it.lakeAlt },
    { title: "Montagne e laghi", href: "/tours/individual", image: "/field/song-kul-sunset.webp", imagePosition: "50% 55%", alt: "Tramonto sul lago Song-Kul" },
    { title: "Freeride a Jyrgalan e Karakol", href: "/winter-freeride", image: "/winter/expedition/group-ski-tour.jpg", alt: "Un gruppo di sciatori e snowboarder su un pendio innevato" },
    { title: "Weekend sugli sci da Bishkek", href: "/tours/ski-weekend-bishkek", image: weekendImages["ski-weekend-bishkek"], alt: "Seggiovia in un bosco innevato" },
    { title: "Weekend sugli sci da Almaty", href: "/tours/ski-weekend-almaty", image: weekendImages["ski-weekend-almaty"], alt: "Snowboarder su una pista di montagna" },
  ],
  ru: [
    { title: "Зимняя экспедиция в Энильчек", imageNote: "Сентябрь 2016 (осень)", imageCredit: enilchekPhotoCredit, href: "/tours/" + enilchekWinterSlug, image: enilchekWinterImage, alt: "Фотография бывшего шахтёрского посёлка Энильчек осенью" },
    { title: "Зимняя экспедиция на Кель-Суу", imageNote: kelSuuPhotoText.ru.imageNote, imageCredit: kelSuuPhotoCredit, href: "/tours/" + kelSuuWinterSlug, image: kelSuuWinterImages.lake, imagePosition: "50% 80%", alt: kelSuuPhotoText.ru.lakeAlt },
    { title: "Горы и озёра", href: "/tours/individual", image: "/field/song-kul-sunset.webp", imagePosition: "50% 55%", alt: "Закат над озером Сон-Куль" },
    { title: "Фрирайд в Джыргалане и Караколе", href: "/winter-freeride", image: "/winter/expedition/group-ski-tour.jpg", alt: "Группа райдеров на заснеженном склоне" },
    { title: "Горнолыжные выходные из Бишкека", href: "/tours/ski-weekend-bishkek", image: weekendImages["ski-weekend-bishkek"], alt: "Подъёмник в заснеженном лесу" },
    { title: "Горнолыжные выходные из Алматы", href: "/tours/ski-weekend-almaty", image: weekendImages["ski-weekend-almaty"], alt: "Сноубордисты на горном склоне" },
  ],
};
