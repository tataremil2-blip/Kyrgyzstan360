import { enilchekWinterImage, enilchekWinterSlug } from "./enilchek-winter";
import { kelSuuWinterImages, kelSuuWinterSlug } from "./kel-suu-winter";
import { weekendImages } from "./winter-weekends";
import type { Locale } from "@/lib/i18n";

export type TravelIdea = {
  title: string;
  href: string;
  image: string;
  alt: string;
  imageNote?: string;
};

export const travelIdeas: Record<Locale, TravelIdea[]> = {
  en: [
    { title: "Enilchek ghost town winter expedition", imageNote: "AI illustration", href: "/tours/" + enilchekWinterSlug, image: enilchekWinterImage, alt: "AI illustration of a former mining settlement in winter mountains" },
    { title: "Frozen Kel-Suu winter expedition", imageNote: "AI illustration", href: "/tours/" + kelSuuWinterSlug, image: kelSuuWinterImages.lake, alt: "AI illustration of a frozen lake between rocky cliffs" },
    { title: "Mountains & lakes", href: "/tours/individual", image: "/hero-kyrgyzstan.jpg", alt: "Mountains and a lake in Kyrgyzstan" },
    { title: "Jyrgalan & Karakol freeride", href: "/winter-freeride", image: "/winter-freeride-snowcat.png", alt: "Winter mountains in Kyrgyzstan" },
    { title: "Ski weekend from Bishkek", href: "/tours/ski-weekend-bishkek", image: weekendImages["ski-weekend-bishkek"], alt: "Chairlift in a snowy forest" },
    { title: "Ski weekend from Almaty", href: "/tours/ski-weekend-almaty", image: weekendImages["ski-weekend-almaty"], alt: "Snowboarders on a mountain slope" },
  ],
  ru: [
    { title: "Зимняя экспедиция в Энильчек", imageNote: "ИИ-иллюстрация", href: "/tours/" + enilchekWinterSlug, image: enilchekWinterImage, alt: "ИИ-иллюстрация бывшего шахтёрского посёлка зимой" },
    { title: "Зимняя экспедиция на Кель-Суу", imageNote: "ИИ-иллюстрация", href: "/tours/" + kelSuuWinterSlug, image: kelSuuWinterImages.lake, alt: "ИИ-иллюстрация замёрзшего озера между скалами" },
    { title: "Горы и озёра", href: "/tours/individual", image: "/hero-kyrgyzstan.jpg", alt: "Горы и озеро в Кыргызстане" },
    { title: "Фрирайд в Джыргалане и Караколе", href: "/winter-freeride", image: "/winter-freeride-snowcat.png", alt: "Зимние горы Кыргызстана" },
    { title: "Горнолыжные выходные из Бишкека", href: "/tours/ski-weekend-bishkek", image: weekendImages["ski-weekend-bishkek"], alt: "Подъёмник в заснеженном лесу" },
    { title: "Горнолыжные выходные из Алматы", href: "/tours/ski-weekend-almaty", image: weekendImages["ski-weekend-almaty"], alt: "Сноубордисты на горном склоне" },
  ],
};
