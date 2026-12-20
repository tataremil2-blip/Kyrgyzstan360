import type { TravelGuide } from "./travel-guides";

const sevenBulls = "/map?stops=karakol,seven-bulls,karakol";
const jyrgalan = "/map?stops=karakol,jyrgalan,karakol";
const forest = {
  src: "/map-photos/83486132.jpg", position: "50% 49%",
  credit: {
    name: "Davide Mauro", url: "https://commons.wikimedia.org/wiki/File:Ala_Archa_trek_03.jpg",
    license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
};

export const hikingGuide: TravelGuide = {
  slug: "hiking-in-kyrgyzstan",
  published: "2026-12-20", updated: "2026-12-20",
  inquiry: {
    ru: { label: "Подобрать летний поход", context: "Помогите выбрать однодневный поход в Кыргызстане на наши даты и по силам всей группе. Интересуют «Семь Быков», водопад Ак-Сай или пик Эмиля. Нужен расчёт с гидом и дорогой до старта и обратно." },
    en: { label: "Find a summer day hike", context: "Please help us choose between the Seven Bulls, Ak-Sai waterfall and Emil’s Peak for our dates and the experience of our group. Could you quote for a local guide and transport to and from the trailhead?" },
  },
  image: "/map-photos/149563284.jpg",
  credit: {
    name: "Arzybek Mallabaev", url: "https://commons.wikimedia.org/wiki/File:Жети-Өгүз_жай_айында_июнь.jpg",
    license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  map: "/map?stops=bishkek,alaarcha,bishkek",
  related: "/kyrgyzmap",
  sources: [
    { label: "Destination Karakol · Jeti-Oguz", href: "https://destinationkarakol.com/what-to-do/day-trips/" },
    { label: "I Love KG · Seven Bulls", href: "https://ilovekg.com/en/routes/jetioguz/" },
    { label: "Ала-Арча · Trails", href: "https://alaarchapark.com/trails" },
    { label: "Destination Jyrgalan · Robber’s Canyon", href: "https://jyrgalan.com/what-to-do/trekking/" },
    { label: "МЧС КР · Group registration", href: "https://www.mchs.gov.kg/ru/registration_tourist_groups/" },
    { label: "МЧС КР · Mountain safety", href: "https://www.mchs.gov.kg/ru/news/okm-eskertet-toodo-zhuruu-koopsuzduk-erezhesin-saktaily3183/" },
    { label: "МЧС КР · Alerts", href: "https://www.mchs.gov.kg/ru/" },
  ],
  ru: {
    title: "Три летних маршрута в горах Кыргызстана",
    description: "Сравните прогулку к «Семи Быкам», подъём к водопаду Ак-Сай и поход на пик Эмиля. Где начать, сколько идти и когда лучше сократить маршрут.",
    category: "Пешие маршруты",
    alt: "Красные скалы «Семь Быков» над зелёным лугом в ущелье Джети-Огуз",
    lead: "Сколько сил у вас обычно остаётся на спуск после двух часов в гору? Если пока трудно ответить, начните со смотровой напротив «Семи Быков». Если после двух часов подъёма вы готовы идти дальше, присмотритесь к водопаду Ак-Сай. Для тех, кто привык проводить целый день на тропе, есть длинное кольцо из Жыргалана.",
    tableTitle: "Сколько времени оставить на тропу",
    rows: [
      ["Короткий подъём", "Джети-Огуз. На две скалы, смотровую и фотографии оставьте 1–1,5 часа."],
      ["Средняя нагрузка", "Ала-Арча. До водопада Ак-Сай и обратно 4–6 часов, набор высоты около 700 м."],
      ["Длинный поход", "Жыргалан. Кольцо через пик Эмиля занимает весь день. 19 км, высшая точка 3 117 м."],
      ["Как читать карту", "KyrgyzMap показывает дорогу к месту старта. Время в пути на машине добавляйте отдельно. Для похода нужен пеший трек."],
    ],
    sections: [
      {
        heading: "1. Из Каракола к скалам «Семь Быков»",
        photo: {
          src: "/field/seven-bulls.webp", position: "50% 47%",
          alt: "Красная гряда «Семь Быков» в Джети-Огузе",
          caption: "С противоположного склона видно, как одна за другой тянутся красные скалы.",
        },
        paragraphs: [
          "Попросите водителя довезти вас до скал у курорта Джети-Огуз. Одноимённое село встретится раньше. По пути к курорту остановитесь у «Разбитого сердца» и найдите трещину, которая делит скалу надвое.",
          "У «Семи Быков» перейдите к тропе на противоположном склоне. Снизу красные выступы заслоняют друг друга. Чуть подниметесь, и весь гребень поместится в кадр. Подъём короткий, местами крутой. Если после дождя скользко, полюбуйтесь скалами снизу.",
          "Спускайтесь тем же путём к месту встречи с водителем. Если планируете дойти до цветущих лугов Кок-Жайыка выше курорта, отведите на ущелье отдельный день и заново договоритесь об обратной дороге.",
        ],
        map: sevenBulls, mapLabel: "Из Каракола к скалам и обратно",
      },
      {
        heading: "2. Водопад Ак-Сай в Ала-Арче",
        paragraphs: [
          "Из Бишкека выезжайте утром. Если вы на бензиновой или дизельной машине, оставьте её у КПП. До альплагеря, откуда считают пешие километры, ходит электротранспорт парка. Уточните время последнего рейса назад.",
          "От альплагеря до водопада примерно 4–5 км в одну сторону. На подъём обычно уходит 2–3 часа. Сначала пройдёте мимо ещё одной скалы с названием «Разбитое сердце», затем выйдете на плато Тепши с видом на долину. Здесь удобно сделать привал и решить, идти ли выше.",
          "Если на плато группа уже устала, возвращайтесь. На путь до Тепши и обратно парк отводит 3–4 часа. Если идёте к водопаду, оставьте время на спуск по камням. Хижина Рацека находится ещё примерно на 500 м выше водопада. До неё я бы планировал отдельный поход.",
        ],
        photo: {
          ...forest,
          alt: "Каменистая тропа под елями в национальном парке Ала-Арча",
          caption: "Тропа в Ала-Арче. Для спуска по камням пригодится обувь с цепкой подошвой.",
        },
      },
      {
        heading: "3. Кольцо через пик Эмиля из Жыргалана",
        paragraphs: [
          "На востоке от Каракола я бы забронировал две ночи в Жыргалане. В день приезда встретьтесь с местным гидом и сверьте трек. В описании Destination Jyrgalan маршрут называется Robber’s Canyon, или Каньон Разбойников. Наутро можно выйти пораньше и вечером вернуться в тот же дом.",
          "Из села путь ведёт к летним пастбищам Эки-Чата. Дальше начинается крутой подъём через каньон к пику Эмиля. С вершины видна долина Жыргалана, а на обратном пути предстоит ещё пройти по гребню. На всё кольцо приходится 19 км.",
          "Этот вариант я бы выбрал для опытной группы, уже привыкшей к высоте. До выхода договоритесь с гидом, где оцените погоду и сколько времени оставите на возвращение. Если прогноз обещает грозу или есть предупреждение о селях, отложите поход.",
        ],
        map: jyrgalan, mapLabel: "Дорога из Каракола в Жыргалан",
      },
      {
        heading: "Что проверить до выхода",
        paragraphs: [
          "Ещё при планировании сверьтесь с правилами МЧС Кыргызстана для туристских групп. Ведомство указывает срок уведомления за 10 рабочих дней до путешествия. Уточните, как это относится к вашему маршруту и кто сообщит о старте и возвращении.",
          "Накануне и утром проверьте предупреждения МЧС и уточните состояние тропы на месте. Скачайте трек и карту для работы без сети. Возьмите воду, еду, тёплую одежду, дождевик, аптечку, защиту от солнца и заряженный телефон. В экстренной ситуации звоните 112.",
        ],
      },
    ],
    tip: "Считайте время от обратного рейса. Если машина ждёт у альплагеря в 16:00, на спуск вы оставляете два часа и ещё час в запасе, в 13:00 уже пора поворачивать назад. Поставьте будильник, пока есть время спокойно обсудить разворот со всей группой.",
    mapLabel: "Из Бишкека в Ала-Арчу и обратно",
    relatedLabel: "Как спланировать дорогу в KyrgyzMap",
  },
  en: {
    title: "Hiking in Kyrgyzstan — three summer day walks",
    description: "Choose a summer walk to the Seven Bulls, Ak-Sai waterfall or Emil’s Peak. Compare trailheads, walking times and options for turning back early.",
    category: "Day hikes",
    alt: "The red cliffs of the Seven Bulls above green summer pastures in Jeti-Oguz Gorge",
    lead: "After two hours of climbing, how much energy do you usually have left for the descent? If you’re still finding out, try the viewpoint opposite the Seven Bulls. If you’re usually keen to keep climbing, consider Ak-Sai waterfall. For hikers used to a long day on the trail, there’s a ridge walk from Jyrgalan.",
    tableTitle: "How long to allow on foot",
    rows: [
      ["Short climb", "Jeti-Oguz. Allow 1 to 1½ hours for both rock formations, the viewpoint and photos."],
      ["Moderate hike", "Ala-Archa. Allow 4–6 hours for the return walk to Ak-Sai waterfall, with about 700 m of ascent."],
      ["Long day out", "Jyrgalan. The 19 km loop over Emil’s Peak takes a full day and reaches 3,117 m."],
      ["Using the map", "KyrgyzMap shows the drive to each starting area. Allow extra time for the drive and take a separate trail map for the hike."],
    ],
    sections: [
      {
        heading: "1. The Seven Bulls viewpoint from Karakol",
        photo: {
          src: "/field/seven-bulls.webp", position: "50% 47%",
          alt: "The Seven Bulls ridge at Jeti-Oguz",
          caption: "Look back from the opposite slope to see the line of red cliffs.",
        },
        paragraphs: [
          "Ask your driver for the cliffs near Jeti-Oguz Resort. You’ll pass through a village of the same name first. On the approach to the resort, stop at Broken Heart rock and look for the cleft splitting it in two.",
          "At the Seven Bulls, take the path up the opposite hillside. From below, the red outcrops overlap. A short way up, you can fit the whole ridge into one photo. The path is steep in places. If rain has left it slippery, enjoy the view from below.",
          "Retrace your steps to meet your driver. If you’re tempted by the flower meadows of Kok-Jaiyk further up the valley, give the gorge a day of its own and plan your return transport accordingly.",
        ],
        map: sevenBulls, mapLabel: "The drive from Karakol to the cliffs and back",
      },
      {
        heading: "2. Ak-Sai waterfall in Ala-Archa",
        paragraphs: [
          "Leave Bishkek in the morning. Park petrol or diesel cars at the checkpoint and take the park’s electric shuttle to Alplager, the mountaineering camp where the walking distances begin. Check when the last shuttle runs back.",
          "It’s roughly 4–5 km each way from the camp to the waterfall. The climb usually takes 2–3 hours. You’ll pass another rock called Broken Heart before reaching the Tepshi plateau overlooking the valley. Pause here to decide whether to keep climbing.",
          "If anyone is already tired, turn back. The park allows 3–4 hours for the return walk to Tepshi. If you go on to the falls, save time for the rocky descent. Getting to Racek Hut adds about 500 m of climbing above the waterfall. I’d plan a separate hike for that.",
        ],
        photo: {
          ...forest,
          alt: "A rocky trail through spruce trees in Ala-Archa National Park",
          caption: "A forest path in Ala-Archa. Shoes with good grip come in handy on the rocky descent.",
        },
      },
      {
        heading: "3. The Emil’s Peak loop from Jyrgalan",
        paragraphs: [
          "I’d book two nights in Jyrgalan, east of Karakol. Meet a local guide on arrival to go over the route. Destination Jyrgalan lists this hike as Robber’s Canyon. Start early the next morning and return to the same guesthouse that evening.",
          "From the village you’ll walk to the summer pastures of Eki Chat. The steep climb through the canyon to Emil’s Peak comes next. From the summit you can look down the Jyrgalan Valley, with a stretch of ridge still ahead of you on the way home. The full loop covers 19 km.",
          "I’d save this one for experienced walkers who have had time to adjust to the altitude. Before setting out, agree with your guide where to reassess the weather and how much time to leave for the return. Postpone the hike if thunderstorms are forecast or there’s a mudflow warning.",
        ],
        map: jyrgalan, mapLabel: "The road from Karakol to Jyrgalan",
      },
      {
        heading: "Before you set out",
        paragraphs: [
          "Check the Kyrgyz Ministry of Emergency Situations’ group registration rules while planning your trip. The ministry gives a notification deadline of 10 working days before travel. Check how the rules apply to your route and who will report the group’s departure and return.",
          "Check the ministry’s alerts the night before and again in the morning. Ask locally about trail conditions. Download the track and an offline map. Pack water, food, a warm layer, a waterproof jacket, a first aid kit, sun protection and a charged phone. In an emergency, call 112.",
        ],
      },
    ],
    tip: "Work backwards from your ride home. For a 4 pm pickup at Alplager, if you’ve allowed two hours for the descent and an hour to spare, turn back by 1 pm. Set an alarm a little earlier so everyone has time to regroup.",
    mapLabel: "Bishkek to Ala-Archa and back",
    relatedLabel: "Plan the drive with KyrgyzMap",
  },
};
