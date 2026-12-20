import type { TravelGuide } from "./travel-guides";

const cathedral = {
  src: "/map-photos/132140419.jpg", position: "50% 43%",
  credit: {
    name: "Nikolai Bulykin", url: "https://commons.wikimedia.org/wiki/File:Каракол,_Троицкая_церковь_сверху_(1).jpg",
    license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
};

export const karakolGuide: TravelGuide = {
  slug: "karakol-things-to-do",
  published: "2026-12-20", updated: "2026-12-20",
  inquiry: {
    ru: { label: "Включить Каракол в поездку", context: "Хочу провести полный день в Караколе между поездками по Иссык-Кулю. Помогите выбрать жильё в пешей доступности от центра и спланировать дорогу туда и обратно." },
    en: { label: "Add a day in Karakol", context: "I’d like a full day in Karakol on my trip around Issyk-Kul. Could you suggest somewhere to stay within walking distance of the centre and help plan the drive in and out of town?" },
  },
  image: "/map-photos/132067323.jpg",
  credit: {
    name: "Nikolai Bulykin", url: "https://commons.wikimedia.org/wiki/File:Каракол,_дунганская_мечеть.jpg",
    license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  map: "/map?stops=bishkek,cholpon-ata,karakol",
  related: "/tours/individual",
  sources: [
    { label: "Destination Karakol · City walk", href: "https://destinationkarakol.com/tours/cultural-tours/karakol-walking-tour/" },
    { label: "Karakol · Дунганская мечеть", href: "https://karakol.kg/places/mosque/" },
    { label: "Destination Karakol · Sights & museums", href: "https://destinationkarakol.com/what-to-do/attractions-museums/" },
    { label: "Destination Karakol · Bugu Bazaar", href: "https://destinationkarakol.com/what-to-do/markets-souvenirs/" },
    { label: "Destination Karakol · Ashlan-fu", href: "https://destinationkarakol.com/food-drink/kyrgyz-food/" },
  ],
  ru: {
    title: "Что посмотреть в Караколе за один день",
    description: "Пеший маршрут по Караколу от Дунганской мечети до базара «Бугу». Где искать резные дома, попробовать ашлян-фу и посмотреть старые фотографии Иссык-Куля.",
    category: "Прогулки по городу",
    alt: "Синие резные карнизы и жёлтые колонны Дунганской мечети в Караколе",
    lead: "У Дунганской мечети посмотрите под край крыши, где сходятся синие резные балки. Через несколько кварталов захочется так же внимательно разглядывать каждое окно. Я бы оставил утро на деревянный Каракол, к обеду вышел на улочку ашлян-фу, а после заглянул в музей за старыми снимками города.",
    tableTitle: "День в центре Каракола",
    rows: [
      ["Утро", "Около двух часов от Дунганской мечети через старый квартал к Свято-Троицкому собору."],
      ["Обед", "Малый базар «Бугу» и переулок с ашлян-фу через дорогу."],
      ["После обеда", "Оставьте час на краеведческий музей и ещё полчаса на прогулку до центральной площади."],
      ["С собой", "Мелкие сомы для рынка и входных билетов, закрытая одежда и платок для посещения храмов."],
    ],
    sections: [
      {
        heading: "Начните у Дунганской мечети",
        paragraphs: [
          "Вход ищите на углу улиц Бектенова и Абдрахманова. В начале XX века для дунганской общины здесь построили деревянную мечеть. Посмотрите, как мастера подогнали детали на стыках балок. Отойдите чуть дальше, чтобы увидеть, как загибаются вверх уголки крыши.",
          "Мечеть действующая. У входа спросите, можно ли сейчас зайти во двор и фотографировать. Женщинам нужно прикрыть голову, руки и ноги. Если идёт молитва, начните прогулку с соседних кварталов и вернитесь позже.",
        ],
      },
      {
        heading: "По улице Жамансариева к собору",
        paragraphs: [
          "Следующий ориентир — Татарская мечеть на пересечении улиц Жамансариева и Токтогула. Её легко узнать по синим и зелёным тонам и стрельчатым окнам. В советское время здесь даже показывали кино.",
          "От мечети идите по Жамансариева к улице Гагарина. На этом отрезке сохранились купеческие дома с резными наличниками. Попробуйте найти два одинаковых узора. Любуйтесь фасадами с тротуара, за воротами живут люди.",
          "На улице Гагарина ищите зелёные крыши Свято-Троицкого собора. Если хотите зайти, уточните у входа, открыт ли храм для посетителей. Женщинам здесь тоже пригодится платок.",
        ],
        photo: {
          ...cathedral,
          alt: "Зелёные крыши и золотистые купола деревянного Свято-Троицкого собора на фоне гор",
          caption: "Свято-Троицкий собор со стороны входа. По улице Гагарина удобно продолжить прогулку к малому базару.",
        },
      },
      {
        heading: "Где поесть ашлян-фу с горячим пирожком",
        paragraphs: [
          "Дойдите до пересечения Гагарина и Алыбакова. Здесь находится малый базар «Бугу». Если видите только фрукты и специи, посмотрите через дорогу. Нужный переулок узнаете по ряду небольших кафе с одним и тем же блюдом на вывесках.",
          "Закажите миску ашлян-фу и горячий пирожок с картошкой. В холодной кисловатой заправке смешивают пшеничную лапшу, упругие полоски крахмала и зелень. Если сомневаетесь, сколько перца выдержите, попросите острый соус отдельно. Последний кусочек пирожка обмакните в оставшуюся заправку.",
          "После обеда вернитесь в ряды за лепёшкой, курагой и орехами на завтра. Если утром рано выезжаете в горы, такой запас сэкономит остановку по дороге.",
        ],
      },
      {
        heading: "Старые фотографии и вечер на площади",
        paragraphs: [
          "Вернитесь на улицу Жамансариева к историко-краеведческому музею. Уточните часы работы на ваш день и спросите, где сейчас можно увидеть снимки швейцарской путешественницы Эллы Майяр. На её чёрно-белых фотографиях интересно разглядывать, как одевались люди и что везли с собой в дорогу.",
          "Закончить день я бы предложил на центральной площади у пересечения Абдрахманова и Тыныстанова. Если музей закрыт, задержитесь за чаем по пути к площади или выберите в лавках у базара небольшой шырдак — узорный ковёр из войлока.",
        ],
      },
    ],
    tip: "Если до отъезда всего два часа, начните с собора, пройдите по Гагарина к «Бугу» и пообедайте. Водителю назовите перекрёсток Гагарина и Алыбакова. Воскресный «Мал базар», где торгуют скотом, находится совсем в другой части города.",
    mapLabel: "Из Бишкека в Каракол через Чолпон-Ату",
    relatedLabel: "Спланировать индивидуальный тур",
  },
  en: {
    title: "One day in Karakol on foot",
    description: "Walk from the Dungan Mosque to Bugu Bazaar in Karakol. Find carved wooden houses, stop for cold ashlan-fu noodles and see historic photos at the town museum.",
    category: "City walks",
    alt: "Carved blue eaves and yellow columns of the Dungan Mosque in Karakol",
    lead: "At the Dungan Mosque, look up under the eaves to see how the carved blue beams fit together. A few streets later you’ll find yourself studying every wooden window frame. I’d spend the morning exploring old Karakol, reach Ashlan-fu Alley by lunchtime and head to the museum for a look at the town in black and white.",
    tableTitle: "A day in central Karakol",
    rows: [
      ["Morning", "Allow about two hours to walk from the Dungan Mosque through the old quarter to Holy Trinity Cathedral."],
      ["Lunch", "Find Bugu Bazaar, the small market, and Ashlan-fu Alley across the street."],
      ["Afternoon", "Give the history museum an hour and allow another half hour to stroll to the main square."],
      ["What to bring", "Small som notes for the market and entrance fees, modest clothing and a scarf for the places of worship."],
    ],
    sections: [
      {
        heading: "Start at the Dungan Mosque",
        paragraphs: [
          "Look for the entrance on the corner of Bektenov and Abdrakhmanov streets. Craftsmen built this wooden mosque for the local Dungan community in the early 1900s. Take a close look at the joints between the beams, then step back to see how the roof sweeps up at the corners.",
          "The mosque is in active use. Ask at the gate whether you can visit the courtyard and take photos. Women should cover their hair, arms and legs. If prayers are underway, explore the nearby streets first and return later.",
        ],
      },
      {
        heading: "Follow Zhamansariev Street to the cathedral",
        paragraphs: [
          "Your next landmark is the Tatar Mosque at the corner of Zhamansariev and Toktogul streets. Look for the green roof, blue dome and pointed arches above the windows. For a time during the Soviet era, people came here to watch films.",
          "Follow Zhamansariev Street towards Gagarin Street. Merchants once built houses along this stretch with elaborate wooden trim around the windows. See if you can spot the same pattern twice. Enjoy the view from the pavement as these are private homes.",
          "On Gagarin Street, look for the green roofs of Holy Trinity Cathedral. If you’d like to go inside, ask at the entrance whether the church is open to visitors. Women will need a headscarf here too.",
        ],
        photo: {
          ...cathedral,
          alt: "The green roofs and golden domes of wooden Holy Trinity Cathedral against a backdrop of mountains",
          caption: "The entrance to Holy Trinity Cathedral. Pick up Gagarin Street again for the walk to the small market.",
        },
      },
      {
        heading: "Where to try ashlan-fu with a hot potato pie",
        paragraphs: [
          "Walk to the corner of Gagarin and Alybakov streets, home to Bugu Bazaar. If you can only see fruit and spice stalls, look across the road. A row of small cafés all advertising the same dish marks the lane you’re looking for.",
          "Order a bowl of ashlan-fu and a hot pirozhok, a fried pie filled with potato. The cold Dungan dish pairs wheat noodles with springy strips of starch jelly in a tangy broth scattered with herbs. Ask for the chilli on the side if you’re unsure about the heat. Use the warm pie to mop up the last of the broth.",
          "Cross back to the market for a round of bread, dried apricots and nuts. If you have an early start in the mountains tomorrow, that’s one less stop on the road.",
        ],
      },
      {
        heading: "Old photographs and an evening on the square",
        paragraphs: [
          "Head back to Zhamansariev Street for the Karakol History Museum. Check opening times for your day and ask where you can see Swiss traveller Ella Maillart’s photographs. Look closely at what people wore and what they took with them on the road in her black-and-white images.",
          "I’d finish the day on the main square at the corner of Abdrakhmanov and Tynystanov streets. If the museum is closed, linger over tea on the way to the square or browse the shops by the bazaar for a small shyrdak, a patterned felt rug.",
        ],
      },
    ],
    tip: "Only two hours before you leave? Start at the cathedral, walk along Gagarin Street to Bugu Bazaar and stop for lunch. Give your driver the corner of Gagarin and Alybakov as your meeting point. Mal Bazaar, the Sunday livestock market, is in a different part of town.",
    mapLabel: "Bishkek to Karakol via Cholpon-Ata",
    relatedLabel: "Plan a private tour",
  },
};
