import type { Locale } from "@/lib/i18n";

export type TravelIdea = {
  title: string;
  href: string;
  image: string;
  alt: string;
};

export const travelIdeas: Record<Locale, TravelIdea[]> = {
  en: [
    { title: "Mountains & lakes", href: "/tours/individual", image: "/hero-kyrgyzstan.jpg", alt: "Mountains and a lake in Kyrgyzstan" },
    { title: "Winter adventures", href: "/winter-freeride", image: "/winter-freeride-snowcat.png", alt: "Winter mountains in Kyrgyzstan" },
  ],
  ru: [
    { title: "Горы и озёра", href: "/tours/individual", image: "/hero-kyrgyzstan.jpg", alt: "Горы и озеро в Кыргызстане" },
    { title: "Зимние приключения", href: "/winter-freeride", image: "/winter-freeride-snowcat.png", alt: "Зимние горы Кыргызстана" },
  ],
};
