import type { TravelGuide } from "./travel-guides";

export const sonKulGuide: TravelGuide = {
  published: "2026-12-20", updated: "2026-12-20",
  inquiry: {
    ru: { label: "Подобрать поездку на Сон-Куль", context: "Хочу провести ночь в юрте на Сон-Куле. Помогите выбрать подъезд на наши даты и посчитать дорогу, проживание и прогулку верхом." },
    en: { label: "Plan my stay at Song-Kul", context: "I’d like to spend a night in a yurt at Song-Kul. Please suggest an approach for our dates and quote transport, accommodation and a horse ride." },
  },
  slug: "song-kul-lake",
  image: "/map-photos/77617743.jpg",
  imagePosition: "28% 80%",
  credit: { name: "Thomas Holbach", url: "https://commons.wikimedia.org/wiki/File:Song-Kul_2015_02.jpg", license: "CC BY 4.0", terms: "https://creativecommons.org/licenses/by/4.0/" },
  map: "/map?stops=bishkek,kochkor,kalmak-ashuu-pass,sonkol",
  related: "/tours/highland-loop",
  sources: [
    { label: "Ak-Sai Travel · Song-Kul", href: "https://ak-sai.com/camps/yurt-camps/son-kul-yurt-camp/" },
    { label: "UlushYurts", href: "https://www.ulushtravel.com/en/hotels" },
    { label: "Visit Kyrgyzstan · Kyzart", href: "https://visitkyrgyzstan.kg/tour/song-kul-equestrian-journey/" },
  ],
  ru: {
    title: "Сон-Куль из Бишкека — когда ехать и где ночевать",
    category: "Горные озёра",
    description: "Как проехать через Кочкор и перевал Калмак-Ашуу к озеру Сон-Куль, выбрать юрту у воды и решить, сколько дней оставить на прогулки верхом.",
    alt: "Всадник на пастбище над озером Сон-Куль на фоне заснеженных гор",
    lead: "Когда за перевалом впервые показывается Сон-Куль, до юрт у воды может оставаться ещё час езды. Я оставляю на озере хотя бы одну ночь. Тогда после дороги успеете пройтись вдоль берега, а утром можно съездить верхом на пастбища.",
    tableTitle: "Дорога до южного берега",
    rows: [
      ["Когда ехать впервые", "Я бы выбрал июль или август."],
      ["Бишкек → Кочкор", "Около 194 км. Здесь удобно пообедать и уточнить дорогу."],
      ["Кочкор → Калмак-Ашуу → Сон-Куль", "Ещё около 125 км до подъезда к нашей метке."],
      ["Время за рулём", "По расчёту KyrgyzMap около 5 ч 30 мин из Бишкека без остановок. На переезд оставьте день."],
      ["Высота озера", "3 016 м. Положите тёплые вещи в доступное место."],
    ],
    sections: [
      { heading: "Когда открываются перевалы и ставят юрты", paragraphs: [
        "У дороги и юрточных лагерей разные сезоны. С мая по ноябрь я смотрю, какие перевалы доступны на конкретную дату. Например, лагерь Ak-Sai Travel указывает сезон с июня по сентябрь. В мае или октябре даже при открытой дороге ночёвку придётся согласовать отдельно.",
        "Накануне выезда спросите хозяина, проехала ли сегодня машина со стороны Кочкора и какой подъезд он советует. Если перевал замело, я бы остался в Кочкоре. Зимой на регулярную расчистку дороги к озеру рассчитывать нельзя. Такой выезд стоит обсуждать с местным гидом отдельно.",
      ] },
      { heading: "Как доехать через Кочкор и найти свой лагерь", paragraphs: [
        "Из Бишкека дорога идёт через Боомское ущелье к Балыкчы. Дальше держите курс на Кочкор, оттуда поднимайтесь через Калмак-Ашуу. Для этого участка я выбираю машину с высоким клиренсом и полным приводом. Если едете без машины, договоритесь в Кочкоре о трансфере до конкретной юрты и сразу назначьте время обратной поездки.",
        "Метка на карте стоит у южного берега. Уточните координаты лагеря до выезда из Кочкора. Когда в поле зрения попадают сразу несколько белых юрт, по одному названию озера найти своих хозяев трудно.",
      ] },
      { heading: "Сколько стоит ночёвка и что спросить у хозяев",
        photo: {
          src: "/journeys/12-days/yurt-sunset.jpeg", position: "50% 88%",
          alt: "Силуэты юрт на фоне оранжевого заката у воды",
          caption: "Приезжайте засветло, чтобы успеть найти свою юрту и выйти на берег до заката.",
        },
        paragraphs: [
        "Уточните, сдаётся вся юрта или отдельное место, чем её отапливают вечером, где душ и во сколько ужин. Если путешествуете с детьми, спросите, сколько спальных мест уже подготовлено и можно ли поесть пораньше.",
        "Для ориентира у UlushYurts на южном берегу аренда юрты без завтрака указана по 100 долларов в сутки. На двоих это по 50 долларов за проживание, если делить поровну. Прогулка верхом в том же прайсе стоит 10 долларов за час. Перед бронированием запросите итог для своей группы с питанием и сопровождением.",
      ] },
      { heading: "Час в седле или три дня в горах", paragraphs: [
        "Для первой прогулки удобно выехать из лагеря после завтрака и вернуться к юрте. Если хочется провести целый день на пастбище, забронируйте вторую ночь. Тогда к обеду можно вернуться в лагерь и решить, как провести остаток дня.",
        "Для тех, кто хочет добраться до самого озера верхом, есть трёхдневный вариант со стороны Кызарта. В первый день путь ведёт на джайлоо Килемче, во второй — через горы к Сон-Кулю, на третий предстоит обратная дорога. Заранее обсудите с проводником опыт каждого всадника и перевозку вещей.",
      ] },
    ],
    tip: "До бронирования попросите прислать две метки — где стоит юрта и где можно оставить машину. Сохраните обе на телефоне вместе с именем хозяина и временем ужина.",
    mapLabel: "На Сон-Куль через Кочкор",
    relatedLabel: "Тур на 10 дней с ночёвкой на Сон-Куле",
  },
  en: {
    title: "Song-Kul Lake from Bishkek — when to go and where to stay",
    category: "Mountain lakes",
    description: "Follow the road via Kochkor and Kalmak-Ashuu Pass, work out the cost of a yurt at Song-Kul and choose between a short ride and a trek from Kyzart.",
    alt: "A rider on the pasture above Song-Kul Lake with snow-covered peaks beyond",
    lead: "When Song-Kul comes into view beyond the pass, you may still have an hour’s drive to the lakeside yurts. I allow at least one night at the lake. That leaves the evening for a walk along the shore and the next morning for a ride across the pastures.",
    tableTitle: "The drive to the south shore",
    rows: [
      ["Best time for a first visit", "I’d choose July or August."],
      ["Bishkek → Kochkor", "About 194 km. Stop here for lunch and a road update."],
      ["Kochkor → Kalmak-Ashuu → Song-Kul", "About 125 km more to the road access point for our lake pin."],
      ["Driving time", "KyrgyzMap estimates 5 hr 30 min from Bishkek before breaks. Set aside a full day."],
      ["Lake elevation", "3,016 metres. Keep a warm layer within reach."],
    ],
    sections: [
      { heading: "When can you cross the pass and stay in a yurt?", paragraphs: [
        "Road access and camp opening dates can differ. From May to November, I check which passes are open for the dates of each trip. Ak-Sai Travel, for example, lists a June to September season. In May or October, confirm that a host can put you up even if the road is open.",
        "The day before you leave, ask your host whether a vehicle has made it through from Kochkor that day and which approach they recommend. If snow has closed the pass, I’d stay in Kochkor. The access roads get no regular snow clearance in winter. Discuss a winter visit separately with a local guide.",
      ] },
      { heading: "Finding your camp via Kochkor", paragraphs: [
        "From Bishkek, follow Boom Gorge towards Balykchy, then take the road to Kochkor. From there the route climbs over Kalmak-Ashuu Pass. I prefer a high-clearance 4×4 for this stretch. If you’re travelling without a car, arrange a transfer in Kochkor to your particular camp and agree on a return pickup time.",
        "Our pin marks a spot on the south shore. Get your host’s coordinates before you leave Kochkor. When several clusters of white yurts come into view at once, a booking that just says Song-Kul gives you very little to go on.",
      ] },
      { heading: "What a night in a yurt costs",
        photo: {
          src: "/journeys/12-days/yurt-sunset.jpeg", position: "50% 88%",
          alt: "Yurts beside the water against an orange sunset",
          caption: "Arrive in daylight to find your yurt and walk down to the shore before sunset.",
        },
        paragraphs: [
        "Check whether you’re paying for a bed or the whole yurt. Ask how the yurt is heated in the evening, where the showers are and when dinner is served. Families may want to check how many beds will be ready and whether children can eat earlier.",
        "For a south shore example, UlushYurts lists a whole yurt at $100 a day without breakfast. For two people splitting the rent, that’s $50 each for accommodation. The same camp lists a horse ride at $10 an hour. Ask for a quote for your dates, including meals and a guide for your group.",
      ] },
      { heading: "An hour in the saddle or three days in the mountains?", paragraphs: [
        "For a first ride, start at camp after breakfast and circle back to your yurt. If you’d like a full day on the summer pastures, book a second night. That way you can come back to camp for lunch and decide how to spend the afternoon.",
        "You can also reach the lake on horseback on a three-day trek from the Kyzart side. The first day takes you to the pastures of Kilemche. On day two you cross the mountains to Song-Kul, with the return journey on day three. Tell the guide how much riding each person has done and agree on how your luggage will travel.",
      ] },
    ],
    tip: "Ask your host for two pins before you book. One should mark the yurt and the other the parking spot. Save both on your phone along with your host’s name and the dinner time.",
    mapLabel: "Map the drive via Kochkor",
    relatedLabel: "10-day tour with a night at Song-Kul",
  },
};
