import type { TravelGuide } from "./travel-guides";

export const budgetGuide: TravelGuide = {
  published: "2026-12-20", updated: "2026-12-20",
  inquiry: {
    ru: { label: "Узнать стоимость тура на 8 дней", context: "Прошу рассчитать 8-дневную поездку на внедорожнике через Сон-Куль и Кёль-Суу с водителем для нашей группы." },
    en: { label: "Get a quote for the 8-day trip", context: "Please quote the 8-day 4×4 trip via Song-Kul and Kel-Suu with a driver for our group." },
  },
  slug: "kyrgyzstan-road-trip-cost",
  image: "/field/mountain-bend.webp",
  imagePosition: "50% 58%",
  map: "/map?tour=highland-loop&tool=budget",
  related: "/tours/highland-loop",
  ru: {
    title: "Сколько стоит поездка по Кыргызстану на машине на 8 дней",
    description: "Сколько потратят четверо на маршруте из Бишкека через Сон-Куль и Кёль-Суу? Считаем расходы за восемь дней, семь ночёвок и залог за машину.",
    category: "Бюджет поездки",
    alt: "Внедорожники на повороте горной дороги среди снега",
    lead: "Если ехать вчетвером на одном арендованном внедорожнике, в нашем примере на человека выходит около 909 долларов за восемь дней. При получении машины группе ещё понадобятся 700 долларов на возвратный залог.",
    tableTitle: "Пример расчёта на четверых в KyrgyzMap",
    rows: [
      ["Маршрут из Бишкека и обратно", "1 726 км"],
      ["На всю группу с залогом", "4 334,54 USD"],
      ["Возвратный залог за машину", "700 USD"],
      ["Расходы после полного возврата залога", "3 634,54 USD"],
      ["На человека за поездку", "≈ 908,64 USD"],
      ["На человека в день", "≈ 113,58 USD"],
    ],
    sections: [
      {
        heading: "Как разделить расходы на машину",
        paragraphs: [
          "Если вы скидываетесь поровну, каждый добавляет к расходам 175 долларов на залог. Договоритесь, кто оставит залог в прокате и как раздаст деньги, когда их вернут. Тогда будет проще понять, сколько собрать перед выездом.",
          "После полного возврата залога из 4 334,54 доллара вычитаем 700. Остаётся 3 634,54 доллара. Делим эту сумму на четверых, а затем на восемь дней. Получаем в среднем 113,58 доллара в день с человека.",
        ],
      },
      {
        heading: "Почему на карте получается разная сумма",
        paragraphs: [
          "Попробуйте поставить на карте только основные точки. В нашем варианте с 12 остановками получилось 1 668 км и 3 621,26 доллара после возврата залога. В готовом маршруте мы отдельно отметили Нарын, Каджи-Сай и возвращение в Каракол после Алтын-Арашана. Так прибавилось около 58 км и 13,28 доллара на всю компанию.",
          "Проверьте, как вы доберётесь от машины до озера Кёль-Суу. По нашим ориентирам, четыре лошади по 50 долларов обойдутся в 200 долларов. Местный транспорт на группу стоит около 150. Уточните цены в лагере и проверьте, какой вариант уже включён в расчёт.",
        ],
      },
      {
        heading: "Где заложить ещё одну ночь",
        paragraphs: [
          "Первые четыре ночи мы проводим в Чон-Кемине, на Сон-Куле, в Таш-Рабате и в Кок-Кие. Дальше ночуем в Нарыне, Каджи-Сае и Караколе. Если хозяева берут плату с человека, умножьте среднюю цену за ночь на 7 ночей и на 4 гостей.",
          "Хотите провести у Кёль-Суу целый день? Продлите поездку до девяти дней и добавьте вторую ночь в Кок-Кие в разделе «Даты и ночёвки». К расходам на жильё прибавьте ещё сутки аренды машины и питание для четверых.",
        ],
      },
      {
        heading: "Как сравнить поездку с гидом",
        paragraphs: [
          "Оставьте те же даты и число туристов. Переключитесь на «Джип-тур с гидом». В этом режиме в смету входят работа водителя, его проживание, питание и пробег джипа. Сравните итог с расходами после возврата залога. Окончательную цену тура Эмиль подтвердит по запросу.",
        ],
      },
    ],
    tip: "Перед бронированием уточните у хозяев, включён ли ужин в цену юрты. Если он уже оплачен, учтите это в расходах на еду. Скачайте PDF со сметой и сверьте её с попутчиками.",
    relatedLabel: "Другой вариант с гидом на 10 дней",
    mapLabel: "Калькулятор для 10-дневного маршрута",
  },
  en: {
    title: "How much does an 8-day road trip in Kyrgyzstan cost?",
    description: "How four travellers split the cost of a rental 4×4, seven nights and a refundable deposit on a road trip from Bishkek to Song-Kul and Kel-Suu.",
    category: "Trip budget",
    alt: "Two 4×4s rounding a bend on a snowy mountainside",
    lead: "Four people sharing one rental 4×4 would spend about $909 each on this eight-day loop. In our example, the group also needs $700 for a refundable deposit when picking up the car.",
    tableTitle: "A KyrgyzMap estimate for four travellers",
    rows: [
      ["Round trip from Bishkek", "1,726 km"],
      ["Group total including deposit", "$4,334.54"],
      ["Refundable deposit for one vehicle", "$700"],
      ["Group expenses after a full refund", "$3,634.54"],
      ["Per person for the trip", "≈ $908.64"],
      ["Per person per day", "≈ $113.58"],
    ],
    sections: [
      {
        heading: "How to split the rental deposit",
        paragraphs: [
          "If you split everything equally, set aside an extra $175 each. Agree on who will pay the deposit at the rental desk and how they’ll return everyone’s share once the refund comes through.",
          "Subtract the full $700 deposit from $4,334.54 and you get $3,634.54 in trip expenses. Divide by four travellers and then by eight days for a daily average of $113.58 each.",
        ],
      },
      {
        heading: "Why the stops you pin matter",
        paragraphs: [
          "Our first map had just 12 stops. It came to 1,668 km and $3,621.26 after the refund. In the full itinerary we also marked Naryn, Kaji-Sai and the return to Karakol after Altyn Arashan. Those changes added about 58 km and $13.28 for the whole group.",
          "One choice at Kel-Suu can make a bigger difference. At around $50 per rider, four horses cost $200. A local transfer for the group costs roughly $150. Check the prices at camp and see which option you’ve already included in the calculator.",
        ],
      },
      {
        heading: "Where to add an extra night",
        paragraphs: [
          "We spend the first four nights in Chon-Kemin, at Song-Kul, at Tash Rabat and in Kok-Kiya. We then stay in Naryn, Kaji-Sai and Karakol. If your hosts charge per guest, multiply the average nightly rate by seven nights and four guests.",
          "Want a full day at Kel-Suu? Under “Dates & stays”, extend the trip to nine days and add a second night in Kok-Kiya. Alongside that extra night’s accommodation, allow for one more day of car hire and meals for four.",
        ],
      },
      {
        heading: "How to compare a guided trip",
        paragraphs: [
          "Keep the same dates and group size and switch to “Guided jeep tour”. The estimate now covers the driver’s time, meals and accommodation as well as vehicle mileage. Compare that figure with your self-drive total after the deposit refund. Emil will confirm the tour price on request.",
        ],
      },
    ],
    tip: "Ask your yurt host whether dinner is included. If it is, adjust your food budget so you only count it once. Download the PDF estimate and check it with your travel companions.",
    relatedLabel: "A 10-day alternative with a guide",
    mapLabel: "Estimate the 10-day alternative on the map",
  },
};
