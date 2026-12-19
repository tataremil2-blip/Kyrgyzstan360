import type { Locale } from "@/lib/i18n";

export function miniGuideRoutes(locale: Locale) {
  const ru = locale === "ru";
  return [
    {
      path: "/" + locale + "/map?preset=issyk-north",
      name: ru ? "Северный берег Иссык-Куля" : "Issyk-Kul’s north shore",
      stops: ru ? "Бишкек → башня Бурана → Иссык-Куль → Каракол" : "Bishkek → Burana Tower → Issyk-Kul → Karakol",
      note: ru
        ? "По пути из Бишкека остановитесь у минарета Бурана. Встретьте рассвет на берегу озера, а в Караколе попробуйте ашлян-фу."
        : "Stop at the Burana minaret on your way out of Bishkek. Catch sunrise on the lakeshore and try a bowl of cold ashlyan-fu noodles in Karakol.",
    },
    {
      path: "/" + locale + "/map?preset=alay",
      name: ru ? "Из Оша в Алайскую долину" : "Osh to the Alay Valley",
      stops: ru ? "Ош → перевал Талдык → Сары-Таш → Сары-Могол" : "Osh → Taldyk Pass → Sary-Tash → Sary-Mogol",
      note: ru
        ? "Начните с вида на Ош с горы Сулайман-Тоо. За перевалом Талдык сделайте остановку в Сары-Таше и продолжайте путь вдоль Алайской долины до Сары-Могола."
        : "Start with a view over Osh from Sulaiman-Too. Cross Taldyk Pass, pause in Sary-Tash and follow the Alay Valley to Sary-Mogol.",
    },
  ];
}
