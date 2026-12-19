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
    { title: "Mountains & lakes", href: "/tours/individual", image: "/journeys/12-days/son-kul-lake.jpeg", imagePosition: "50% 27%", alt: "Yurts on the shore of Lake Song-Kul" },
    { title: "Jyrgalan & Karakol freeride", href: "/winter-freeride", image: "/winter/expedition/group-ski-tour.jpg", alt: "A group of riders on a snowy mountainside" },
    { title: "Ski weekend from Bishkek", href: "/tours/ski-weekend-bishkek", image: weekendImages["ski-weekend-bishkek"], alt: "Chairlift in a snowy forest" },
    { title: "Ski weekend from Almaty", href: "/tours/ski-weekend-almaty", image: weekendImages["ski-weekend-almaty"], alt: "Snowboarders on a mountain slope" },
  ],
  ru: [
    { title: "Зимняя экспедиция в Энильчек", imageNote: "Сентябрь 2016 (осень)", imageCredit: enilchekPhotoCredit, href: "/tours/" + enilchekWinterSlug, image: enilchekWinterImage, alt: "Фотография бывшего шахтёрского посёлка Энильчек осенью" },
    { title: "Зимняя экспедиция на Кель-Суу", imageNote: kelSuuPhotoText.ru.imageNote, imageCredit: kelSuuPhotoCredit, href: "/tours/" + kelSuuWinterSlug, image: kelSuuWinterImages.lake, imagePosition: "50% 80%", alt: kelSuuPhotoText.ru.lakeAlt },
    { title: "Горы и озёра", href: "/tours/individual", image: "/journeys/12-days/son-kul-lake.jpeg", imagePosition: "50% 27%", alt: "Юрты на берегу Сон-Куля" },
    { title: "Фрирайд в Джыргалане и Караколе", href: "/winter-freeride", image: "/winter/expedition/group-ski-tour.jpg", alt: "Группа райдеров на заснеженном склоне" },
    { title: "Горнолыжные выходные из Бишкека", href: "/tours/ski-weekend-bishkek", image: weekendImages["ski-weekend-bishkek"], alt: "Подъёмник в заснеженном лесу" },
    { title: "Горнолыжные выходные из Алматы", href: "/tours/ski-weekend-almaty", image: weekendImages["ski-weekend-almaty"], alt: "Сноубордисты на горном склоне" },
  ],
};
