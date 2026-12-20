import type { TravelGuide } from "./travel-guides";

const returnDrive = "/map?stops=osh,taldyk-pass,sary-tash,sary-mogol,sary-tash,taldyk-pass,osh";
const taldyk = {
  src: "/map-photos/74266763.jpg",
  credit: {
    name: "Ninara from Helsinki, Finland", url: "https://commons.wikimedia.org/wiki/File:From_Sary_Tash_to_Osh,_Kyrgyzstan_(43463817135).jpg",
    license: "CC BY 2.0", terms: "https://creativecommons.org/licenses/by/2.0/",
  },
};

export const alayGuide: TravelGuide = {
  slug: "osh-to-alay-valley",
  published: "2026-12-20", updated: "2026-12-20",
  image: "/map-photos/23288526.jpg",
  credit: {
    name: "Nihongarden", url: "https://commons.wikimedia.org/wiki/File:The_Pamirs_with_Lenin_Peak_from_Sary-Tash.jpg",
    license: "CC BY-SA 3.0", terms: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  map: "/map?stops=osh,taldyk-pass,sary-tash,sary-mogol",
  related: "/tours/individual",
  inquiry: {
    ru: { label: "Спланировать поездку в Алай", context: "Хочу из Оша через Талдык и Сары-Таш в Сары-Могол и обратно. Помогите спланировать акклиматизацию и ночёвки, подобрать машину и уточнить условия выезда к Тулпар-Колю." },
    en: { label: "Plan my Alay Valley trip", context: "I’d like to travel from Osh over Taldyk Pass via Sary-Tash to Sary-Mogol and back. Please help with acclimatisation, accommodation, transport and the access rules for a possible side trip to Tulpar-Kol." },
  },
  sources: [
    { label: "Visit Alay · Pamir Highway, day 1", href: "https://visitalay.com/tour/osh-to-dushanbe-pamir-highway-trip/" },
    { label: "Nomad’s Land · Sary-Mogol", href: "https://nomadsland.travel/en/before-you-go/kyrgyzstan/villages/sary-mogol-village" },
    { label: "Visit Alay · Tulpar-Kol", href: "https://visitalay.com/lenin-peak-base-camp/" },
    { label: "CDC · High-altitude travel", href: "https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html" },
    { label: "FCDO · Kyrgyzstan", href: "https://www.gov.uk/foreign-travel-advice/kyrgyzstan/safety-and-security" },
  ],
  ru: {
    title: "Из Оша в Алайскую долину через перевал Талдык",
    description: "Как доехать из Оша до Сары-Могола через Сары-Таш, где увидеть пик Ленина и что проверить перед ночёвкой на высоте около 3 000 метров.",
    category: "Юг Кыргызстана",
    alt: "Прямая дорога из Сары-Таша в сторону снежных вершин Памира",
    lead: "В Сары-Таше после серпантинов Талдыка дорога вдруг распрямляется, а за всей шириной долины видна белая стена гор. Если хотите увидеть пик Ленина, я бы поехал дальше на запад, в Сары-Могол. В ясную погоду вершину видно уже из села. Главное решение в этой поездке — на какой высоте вы будете спать.",
    tableTitle: "Из Оша в одну сторону",
    rows: [
      ["До Талдыка", "Около 172 км. Верхняя точка дороги на перевале — примерно 3 600 м."],
      ["До Сары-Таша", "Ещё 14 км. Здесь можно прерваться на обед."],
      ["До Сары-Могола", "От развилки в Сары-Таше около 34 км на запад."],
      ["Весь путь", "Около 221 км по KyrgyzMap. Заложите не меньше четырёх часов и добавьте время на обед и остановки."],
    ],
    sections: [
      {
        heading: "Сначала выберите высоту ночёвки",
        paragraphs: [
          "Сары-Могол лежит на высоте около 3 000 м. Если вы прилетели в Ош с равнины, прямая поездка с ночёвкой в селе означает резкий набор высоты. CDC советует избегать подъёма с низины на ночёвку на 2 750 м и выше за один день.",
          "Заранее обсудите с гидом, где провести две-три ночи на высоте примерно 2 450–2 750 м до поездки в Алай. Уточните высоту каждого гостевого дома и узнайте, куда можно спуститься в случае недомогания. Учтите, что обратная дорога в Ош снова поднимается на Талдык. При сомнениях обсудите маршрут с врачом до бронирования.",
        ],
      },
      {
        heading: "По Памирскому тракту до развилки в Сары-Таше",
        photo: {
          ...taldyk,
          alt: "Серпантин дороги между Ошем и Сары-Ташем на склонах Талдыка",
          caption: "На подъёме к Талдыку хорошо видно, как дорога несколько раз огибает один и тот же склон.",
        },
        paragraphs: [
          "В Оше заправьтесь, купите воду и еду в дорогу. Утром уточните у водителя обстановку на Талдыке. Даже летом наверху может выпасть снег. Если едете без машины, закажите трансфер до конкретного гостевого дома в Сары-Моголе и сразу договоритесь об обратном выезде.",
          "По дороге из Оша через Гульчу ближе к перевалу начинаются крутые повороты. Для фотографий остановитесь только там, где машина целиком поместится за пределами проезжей части. Если облака закрывают обзор, продолжайте путь до Сары-Таша, когда проезд безопасен.",
          "В Сары-Таше проверьте следующую точку в навигаторе. Дорога в Сары-Могол уходит на запад вдоль долины. Путь на юг ведёт к границе с Таджикистаном. Весь наш маршрут проходит по Кыргызстану.",
        ],
      },
      {
        heading: "Как провести утро в Сары-Моголе",
        paragraphs: [
          "Если вы уже акклиматизировались, оставьте две ночи в одном гостевом доме. В день приезда отдохните. Утром попросите хозяев показать, откуда между домами виден Заалайский хребет, и помочь найти среди снежных вершин пик Ленина. Вторая ночь даёт ещё одно утро на случай облачности.",
          "Головная боль после подъёма в сочетании с тошнотой или головокружением может быть признаком горной болезни. Скажите об этом спутникам и не поднимайтесь выше. Если состояние ухудшается, спускайтесь. Одышка в покое, спутанность сознания или шаткая походка требуют экстренной помощи и немедленного спуска с сопровождением.",
        ],
      },
      {
        heading: "Что меняется, если добавить Тулпар-Коль",
        paragraphs: [
          "От села до озера Тулпар-Коль ещё около 25 км в одну сторону, часть пути идёт по грунтовке. Для такого выезда заранее уточните состояние дороги, подходящую машину, высоту лагеря и время возвращения. В расчёт на карте этот участок не входит.",
          "Отправьте организатору точку предполагаемой остановки у озера и уточните правила въезда в погранзону для вашего гражданства. Для посещения базового лагеря пика Ленина Visit Alay указывает, что нужен погранпропуск. Попросите организатора заняться оформлением за несколько недель до выезда.",
        ],
      },
      {
        heading: "Обратно через Талдык",
        map: returnDrive, mapLabel: "Путь из Оша и обратно через Талдык",
        paragraphs: [
          "На обратном пути снова придётся подняться на перевал. Накануне узнайте у водителя прогноз и время выезда, чтобы спуститься засветло. Оставьте ночь в Оше перед перелётом. Если погода задержит вас в долине, будет легче изменить планы.",
          "На машине туда и обратно получается около 442 км. При заказе трансфера сравните цену двух отдельных поездок со стоимостью машины с водителем на все дни. Уточните, кто оплачивает его ночлег и сколько стоит дополнительный выезд к озеру.",
        ],
      },
    ],
    tip: "Попросите хозяев прислать точку ворот гостевого дома и фотографию входа. Сохраните их вместе с телефоном водителя до выезда из Оша. В горах связь может пропадать.",
    mapLabel: "Из Оша в Сары-Могол на карте",
    relatedLabel: "Как устроен индивидуальный тур",
  },
  en: {
    title: "From Osh to the Alay Valley over Taldyk Pass",
    description: "Plan the drive from Osh via Sary-Tash to Sary-Mogol, where to see Lenin Peak and how to prepare for a night at around 3,000 metres.",
    category: "Southern Kyrgyzstan",
    alt: "A straight road leading from Sary-Tash towards the snow-covered Pamir mountains",
    lead: "After the switchbacks of Taldyk Pass, the road straightens out at Sary-Tash. A wall of white peaks fills the far side of the valley. For a view of Lenin Peak, I’d turn west and carry on to Sary-Mogol. On a clear day you can see the summit from the village. The biggest decision on this drive is how high you’ll sleep.",
    tableTitle: "One way from Osh",
    rows: [
      ["To Taldyk Pass", "About 172 km. The road reaches roughly 3,600 m at the pass."],
      ["To Sary-Tash", "Another 14 km. Break for lunch in the village."],
      ["To Sary-Mogol", "About 34 km west from the junction in Sary-Tash."],
      ["Total", "About 221 km on KyrgyzMap. Allow at least four hours plus time for lunch and stops."],
    ],
    sections: [
      {
        heading: "Choose your sleeping altitude first",
        paragraphs: [
          "Sary-Mogol sits at around 3,000 m. If you’ve just flown into Osh from near sea level, driving straight up to sleep in the village is a big jump. The CDC advises against going from low elevation to a sleeping altitude of 2,750 m or higher in a single day.",
          "Ask a guide where you could spend two or three nights at roughly 2,450–2,750 m before the Alay trip. Check the elevation of each guesthouse and ask where you could descend if you felt unwell. Remember that the road back to Osh climbs over Taldyk Pass again. Discuss any concerns with a travel health professional before you book.",
        ],
      },
      {
        heading: "Along the Pamir Highway to the Sary-Tash junction",
        photo: {
          ...taldyk,
          alt: "Switchbacks on the slopes of Taldyk Pass between Osh and Sary-Tash",
          caption: "On the climb to Taldyk Pass, you can see the road winding back across the same hillside several times.",
        },
        paragraphs: [
          "Fill the tank and buy water and snacks in Osh. Check the conditions on Taldyk with a local driver that morning. Snow is possible even in summer. If you’re travelling without a car, book a transfer to your guesthouse in Sary-Mogol and arrange the return pickup at the same time.",
          "On the road out of Osh via Gulcha, the bends get tighter as you approach the pass. For photos, stop only where you can pull completely off the road. If cloud obscures the view, carry on to Sary-Tash when it’s safe to drive.",
          "Check your next stop at the junction in Sary-Tash. The road to Sary-Mogol runs west along the valley. The road south heads for the Tajik border. This trip stays entirely within Kyrgyzstan.",
        ],
      },
      {
        heading: "A morning in Sary-Mogol",
        paragraphs: [
          "Once you’re acclimatised, I’d plan two nights at the same guesthouse. Take it easy on arrival. In the morning, ask your hosts where the houses open up to a view of the Trans-Alay Range and which of the white summits is Lenin Peak. A second night gives you another morning if the clouds roll in.",
          "A headache with nausea or dizziness after gaining height can be a sign of altitude illness. Tell your companions and stop ascending. Descend if symptoms worsen. If you’re breathless at rest, confused or unsteady on your feet, get emergency medical help and descend immediately with assistance.",
        ],
      },
      {
        heading: "What a side trip to Tulpar-Kol involves",
        paragraphs: [
          "Lake Tulpar-Kol is about 25 km each way from the village, partly on dirt roads. Check the road conditions, vehicle requirements, camp elevation and return time before arranging a trip. The map distances here exclude this stretch.",
          "Send your organiser the exact spot you hope to visit near the lake and ask which border zone rules apply to your nationality. Visit Alay lists a border zone permit as a requirement for visiting Lenin Peak Base Camp. Ask your organiser to start the paperwork several weeks before departure.",
        ],
      },
      {
        heading: "Back over Taldyk Pass",
        map: returnDrive, mapLabel: "Map the round trip from Osh",
        paragraphs: [
          "You’ll climb back over the pass on the way home. Check the forecast and agree on a departure time with your driver the night before so you can come down in daylight. Keep a night in Osh before a flight to allow for weather delays in the valley.",
          "The round trip is about 442 km. Compare two separate transfers with keeping a driver for the whole trip. Check who pays for the driver’s accommodation and what an extra trip to the lake would cost.",
        ],
      },
    ],
    tip: "Ask your hosts to send a pin for the guesthouse gate and a photo of the entrance. Save both along with your driver’s number before leaving Osh. Mobile coverage can be patchy in the mountains.",
    mapLabel: "Osh to Sary-Mogol on the map",
    relatedLabel: "How a private tour works",
  },
};
