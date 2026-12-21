import type { Locale } from "./i18n";
import type { TravelGuide } from "./travel-guides";

type ArticleLink = [label: string, href: string];
type Scene = Pick<TravelGuide, "credit"> & {
  src: string;
  caption: string;
  position?: string;
};

export type Article = {
  alt: string;
  position?: string;
  companion?: { src: string; alt: string };
  action: string;
  contact: string;
  message?: string;
  guidebook: string;
  sections: {
    heading: string;
    paragraphs: string[];
    links?: ArticleLink[];
    scene?: Scene;
  }[];
  more: ArticleLink[];
  sources?: ArticleLink[];
};

export function experienceArticle(slug: string, lang: Locale, previewGuidebook = false): Article | undefined {
  const t = (ru: string, en: string) => lang === "ru" ? ru : en;

  if (slug === "mountains-hiking") return {
    alt: t("Река между еловыми склонами Алтын-Арашана", "A river winding through the forests of Altyn Arashan"),
    action: t("Подобрать пеший маршрут", "Plan a hike"),
    contact: t(
      "Сколько дней вы хотите идти и какой подъём для вас привычен? Я составлю маршрут или подскажу, с кем пойти в горы. У меня можно взять напрокат треккинговые палки, рюкзак и палатку. Напишите даты и количество человек.",
      "Tell me how many days you have and how much climbing you’re used to. I can plan a route or suggest a local trekking operator. I also rent out hiking poles, backpacks and tents. Send me your dates and group size.",
    ),
    message: t("поход в Кыргызстане и аренда снаряжения", "a hike in Kyrgyzstan and gear rental"),
    guidebook: previewGuidebook ? t(
      "В гайдбуке есть маршрут через Ала-Куль на четыре дня с местами для ночёвок и контактами водителей для заброски. Для тех, кто едет один, я собрал и недорогие групповые поездки из Бишкека на 2–4 дня.",
      "My guidebook includes a four-day trek via Ala-Kul, with overnight stops and contacts for trailhead transfers. If you’re travelling solo, you’ll also find affordable group trips from Bishkek lasting two to four days.",
    ) : t(
      "Если едете один, сравните стоимость отдельной машины с местом в сборной группе из Бишкека. В гайдбуке я собрал контакты организаторов недорогих поездок на 2–4 дня. Для следующего издания готовлю описания троп и контакты водителей для заброски.",
      "Travelling solo? Compare a private transfer with a seat on a shared trip from Bishkek. My guidebook lists operators running affordable two to four-day trips. I’m preparing trail notes and mountain transfer contacts for the next edition.",
    ),
    sections: [
      {
        heading: t("На день из Бишкека", "A day out of Bishkek"),
        paragraphs: [
          t("Горы занимают около 94% территории Кыргызстана. Даже из столицы можно за один день выбраться к подножию Тянь-Шаня и вернуться к ужину.", "Mountains cover about 94% of Kyrgyzstan. Even from the capital, you can spend a day in the foothills of the Tian Shan and be back for dinner."),
          t("В Ала-Арче начните с тропы вдоль реки. Здесь легко выбрать, сколько идти. Заранее решите, во сколько повернёте обратно, и оставьте время на обед у воды. Подъём к водопаду Ак-Сай требует больше сил и времени.", "In Ala-Archa, take the riverside trail. Set a turnaround time and leave room for a picnic by the water. If you’d like more of a climb, allow extra time and energy for the path to Ak-Sai waterfall."),
        ],
        links: [[t("Ала-Арча на карте", "Ala-Archa on the map"), "/map?place=alaarcha"]],
      },
      {
        heading: t("Четыре дня через озеро Ала-Куль", "Four days via Ala-Kul Lake"),
        paragraphs: [
          t("Из Каракольского ущелья тропа поднимается к лагерю «Сирота». Дальше идите к озеру Ала-Куль. С перевала видно сразу и бирюзовую воду, и ледник на дальнем берегу. На другой стороне спуск идёт по долине Кельдике в Алтын-Арашан. Здесь можно переночевать у горячих источников и утром спуститься в Ак-Суу.", "From Karakol Gorge the trail climbs to Sirota camp, then on to Ala-Kul. From the pass you can see both the turquoise lake and the glacier at its far end. Descend through the Keldike valley into Altyn Arashan. Spend a night near the hot springs and head down to Ak-Suu in the morning."),
          t("Можно идти и от Алтын-Арашана к озеру. С этой стороны вас ждёт крутой подъём на перевал. Я бы оставил время на акклиматизацию ещё до старта. Даже летом на высоте бывает снег. Узнайте в Караколе о состоянии тропы и при сомнениях идите с горным гидом.", "You can also approach the lake from Altyn Arashan, with a steep climb to the pass from that side. Allow time to acclimatise before setting out. Snow can linger into summer. Check trail conditions in Karakol and go with a mountain guide if unsure."),
        ],
        links: [[t("Как добраться до Алтын-Арашана", "Getting to Altyn Arashan"), "/guides/altyn-arashan-from-karakol"]],
      },
      {
        heading: t("Как сократить подход и где ночевать", "Shortening the approach and finding a bed"),
        paragraphs: [
          t("Из Каракола можно заказать заброску на УАЗе или ГАЗ-66 до второго моста в Каракольском ущелье либо в Алтын-Арашан. Это разные стороны перевала. Покажите водителю свой трек и договоритесь, где он встретит вас на обратном пути. К самому озеру идут пешком.", "From Karakol, book a UAZ or GAZ-66 to the second bridge in Karakol Gorge or into Altyn Arashan. These are opposite sides of the pass. Show the driver your track and agree on a pickup point for the return. The lake itself is reached on foot."),
          t("Летом на популярных тропах работают юрточные и палаточные лагеря. В «Сироте» можно заказать ночлег и еду. Уточните даты работы, наличие мест и ужин до выхода. На переход возьмите запас еды и воды.", "Seasonal yurt and tent camps open along popular trails in summer. Sirota offers accommodation and meals. Confirm opening dates, beds and dinner before you set off, and carry extra food and water for the crossing."),
        ],
      },
      {
        heading: t("Карта, которая работает без связи", "A map that works offline"),
        paragraphs: [
          t("Я пользуюсь MAPS.ME. Дома скачайте карту нужного района и отметьте начало тропы, лагерь и место встречи с водителем. Включите авиарежим и проверьте, что видите весь путь. Сверьте его со свежим треком и советами местного гида, особенно перед перевалом.", "I use MAPS.ME. Download the area in advance and save the trailhead, camp and pickup point. Switch to airplane mode to check that the whole route is visible. Cross-check the trail with a recent track and local advice, especially before a pass."),
        ],
        links: [["MAPS.ME", "https://maps.me/app/"]],
      },
      {
        heading: t("Где купить или взять снаряжение", "Buying or renting gear"),
        paragraphs: [
          t("В Бишкеке я бы начал с трёх спортивных магазинов ниже. Отдельные товары Decathlon можно заказать через местного продавца. Уточните срок доставки до поездки. Если палатка, палки или рюкзак нужны на несколько дней, напишите мне в WhatsApp или Telegram об аренде.", "In Bishkek I’d start with the three outdoor shops below. A local retailer also takes orders for some Decathlon products. Check delivery times before travelling. If you only need a tent, poles or a pack for a few days, message me on WhatsApp or Telegram about renting them."),
        ],
        links: [
          ["Gergert Sport", "https://gergert.kg/tourism"],
          ["Sport Expert", "https://sportexpert.kg/catalog/turizm/"],
          [t("Тритон", "Triton"), "https://triton.kg/vse-dlya-turizma"],
          [t("Decathlon под заказ", "Decathlon by special order"), "https://login.kg/decathlon-forclaz-mt100-8573829"],
          [t("Спросить об аренде", "Ask about rentals"), "#contact-emil"],
        ],
      },
      {
        heading: t("Пик Ленина и Хан-Тенгри", "Lenin Peak and Khan Tengri"),
        paragraphs: [
          t("Из Кыргызстана стартуют и альпинистские экспедиции. На пик Ленина выезжают из Оша через Ачык-Таш, а на Хан-Тенгри идут в том числе со стороны ледника Южный Иныльчек. Для восхождения нужны высотный опыт, акклиматизация, специальное снаряжение и отдельный план экспедиции.", "Kyrgyzstan is also a starting point for mountaineering expeditions. Teams heading to Lenin Peak travel from Osh via Achik-Tash. One approach to Khan Tengri is from the South Inylchek Glacier. These climbs require altitude experience, acclimatisation, technical equipment and a dedicated expedition plan."),
        ],
      },
    ],
    more: [[t("Другие пешие маршруты", "More hikes in Kyrgyzstan"), "/guides/hiking-in-kyrgyzstan"]],
    sources: [
      [t("Горы Кыргызстана", "Kyrgyzstan’s mountains"), "https://mountain.gov.kg/"],
      ["Destination Karakol", "https://destinationkarakol.com/what-to-do/trekking/"],
      ["CBT Karakol", "https://www.cbtkarakol.com/faq"],
    ],
  };

  if (slug === "horse-riding-nomadic-life") return {
    alt: t("Всадник едет вдоль замёрзшей реки в заснеженном ущелье", "A rider follows a frozen river through a snowy gorge"),
    position: "72% 50%",
    action: t("Запланировать прогулку", "Plan a horse ride"),
    contact: t("Напишите, когда приедете, кто в группе уже ездил верхом и сколько времени хотите провести в седле. Подберём лошадей, проводника и маршрут под ваш опыт.", "Tell me when you’re coming, who has ridden before and how long you’d like to spend in the saddle. We’ll match the horses, guide and trail to your experience."),
    guidebook: previewGuidebook ? t(
      "Хотите освоиться в седле до поездки в горы? В гайдбуке я собрал четыре варианта занятий в Бишкеке и окрестностях. По контактам из книги можно напрямую договориться об уроке с тренером.",
      "Want to feel comfortable in the saddle before heading into the mountains? My guidebook lists four options for lessons in and around Bishkek, with contact details for riding schools and instructors.",
    ) : t(
      "В гайдбуке можно подобрать маршрут и ночёвки рядом с горами. Для следующего издания я собираю контакты конных школ под Бишкеком и проводников для прогулок.",
      "Use my guidebook to plan your route and where to stay near the mountains. I’m collecting contacts for riding schools outside Bishkek and local trail guides for the next edition.",
    ),
    sections: [
      {
        heading: t("Лошадь в кыргызской семье", "Horses in Kyrgyz families"),
        paragraphs: [
          t("Когда семьи переходили с зимних стоянок на летние пастбища, лошади помогали перевозить вещи, собирать стада и навещать родных в соседней долине. От выносливости коня зависело, как пройдёт весь переход. Во многих семьях к нему и сегодня относятся как к другу.", "As families moved from winter settlements to summer pastures, horses carried belongings, helped herd livestock and made visits to relatives in the next valley possible. A whole journey depended on a horse’s stamina. For many families a horse is still a friend."),
          t("На джайлоо обратите внимание, как проводник подбирает седло, проверяет подпругу и даёт лошади отдохнуть. Если приедете пораньше, попросите показать, как её готовят к выходу. С этого я бы и начал знакомство.", "On a summer pasture, watch how the guide fits the saddle, checks the girth and gives the horse time to rest. Come a little early and ask to see how the horse is prepared for the ride. That’s where I’d start."),
        ],
      },
      {
        heading: t("Мой первый выбор — Каракольское ущелье", "My first choice is Karakol Gorge"),
        paragraphs: [
          t("Попросите проводника выбрать короткий отрезок вдоль реки с остановкой у елей. Если впервые сели в седло, можно пройти часть пути шагом и тем же путём вернуться. Зимой особенно красиво после снегопада. Спросите на месте, где тропа открыта и нет наледи.", "Ask your guide for a short riverside ride with a stop by the spruce trees. On your first ride, follow the trail at a walk and return the same way. I especially recommend winter, just after fresh snow. Check with your guide which paths are open and free of ice."),
        ],
        scene: {
          src: "/field/horses-in-snow.webp", position: "50% 55%",
          caption: t("Зимой в ущелье. Тропа идёт вдоль воды среди елей.", "A winter ride between the river and the spruce trees."),
        },
      },
      {
        heading: t("Второй маршрут — в Алтын-Арашан", "My second pick is Altyn Arashan"),
        paragraphs: [
          t("Если вы уже уверенно держитесь в седле, поднимитесь со стороны Ак-Суу к горячим источникам. По дороге лес сменяется открытой долиной. Путь длиннее, встречаются крутые каменистые участки. Заранее решите с проводником, остаётесь ли на ночь и как будете возвращаться.", "If you already feel steady in the saddle, ride up from Ak-Suu towards the hot springs. The forest gives way to an open valley. It’s a longer ride with steep, rocky stretches. Agree with your guide whether to stay overnight and how to get back."),
        ],
        links: [[t("Долина и горячие источники", "The valley and its hot springs"), "/guides/altyn-arashan-from-karakol"]],
      },
      {
        heading: t("Сколько стоит прогулка", "What to budget"),
        paragraphs: [
          t("В популярных ущельях и у многих юрточных лагерей можно договориться о прогулке на месте. Мой ориентир — около 50 USD с человека. Цена зависит от продолжительности и маршрута. До выезда уточните, включены ли работа проводника, шлем и дорога до старта.", "Many popular gorges and yurt camps offer rides locally. I’d budget around USD 50 per person. The price varies with the route and duration. Ask whether it includes a guide, helmet and transport to the start."),
          t("Если хотите сначала поучиться, начните с занятия в конной школе рядом с Бишкеком. Попробуйте под присмотром инструктора самостоятельно остановить лошадь, повернуть и снова тронуться шагом.", "For practice before heading into the mountains, book a riding lesson near Bishkek. Work with an instructor on stopping, turning and setting off again at a walk."),
        ],
      },
    ],
    more: [[t("Ещё места для конных прогулок", "More places to ride"), "/guides/horse-riding-in-kyrgyzstan"]],
  };

  if (slug === "4x4-expeditions") return {
    alt: t("Внедорожник на грунтовой дороге среди заснеженных склонов", "A 4×4 on a dirt road between snow-dusted hills"),
    action: t("Обсудить джип-тур", "Plan a jeep tour"),
    contact: t("Напишите, сколько вас, в каком месяце хотите поехать и где мечтаете побывать. Подскажу, какой перевал выбрать, где ночевать и что оставить на случай непогоды.", "Tell me your group size, month of travel and must-see places. I’ll suggest a pass, overnight stops and a backup route for bad weather."),
    guidebook: previewGuidebook ? t(
      "В гайдбуке есть контакты пяти прокатов и список вопросов перед внесением залога. Проверьте, по каким дорогам можно ехать, что покрывает страховка и кто поможет в случае поломки в горах.",
      "My guidebook lists five rental companies and the questions I’d ask before paying a deposit. Check which roads you can take, what the insurance covers and who can help if you break down in the mountains.",
    ) : t(
      "В гайдбуке я разбил поездки по дням, чтобы вы могли оценить расходы на машину и ночёвки. В следующем издании добавлю контакты прокатов и вопросы, которые стоит задать до внесения залога.",
      "My guidebook breaks down each itinerary by day so you can budget for the vehicle and overnight stays. The next edition will include rental contacts and questions to ask before putting down a deposit.",
    ),
    sections: [
      {
        heading: t("Где пригодится полный привод", "When a 4×4 makes a difference"),
        paragraphs: [
          t("На асфальте вокруг Иссык-Куля обычной легковой машины часто достаточно. Другая история начинается на подъёме к высокогорному озеру или в долине, где после дождя колею размыло водой. На грунтовке высокий клиренс помогает пройти каменистые участки, а полный привод помогает тронуться на рыхлом подъёме.", "A regular car is often enough on the paved roads around Issyk-Kul. The approach to a high lake or a valley after heavy rain is another matter. Ground clearance helps on rocky tracks and four-wheel drive helps you pull away on loose climbs."),
          t("В горах я считаю дорогу в часах. На камнях и серпантинах даже короткий по карте перегон может занять полдня. Выбирайте машину под самую трудную часть пути и проверяйте, открыт ли перевал.", "In the mountains I measure a drive in hours. A short stretch on the map can take half a day on rocky switchbacks. Choose a vehicle for the hardest section and check whether the pass is open."),
        ],
        scene: {
          src: "/field/flock-on-the-road.webp",
          caption: t("Иногда на горной дороге приходится ждать, пока пройдёт вся отара.", "Sometimes we stop on a mountain road to let a whole flock pass."),
        },
      },
      {
        heading: t("Индивидуально с гидом", "A private trip with a guide"),
        paragraphs: [
          t("Если хочется дольше погулять в каньонах или встретить рассвет у юрты, поедем вашей компанией. За шесть дней мы проедем от Бишкека к Сон-Кулю и Кёль-Суу, а затем вернёмся вдоль Иссык-Куля. Подберём темп, прогулки и ночёвки вместе.", "For time to explore the canyons or catch sunrise by your yurt, travel with just your own party. Our six-day route runs from Bishkek to Song-Kul and Kel-Suu and back via Issyk-Kul. We’ll choose the pace, walks and overnight stops together."),
        ],
        links: [[t("Индивидуальный джип-тур", "Private jeep tour"), "/tours/individual"]],
      },
      {
        heading: t("Групповой джип-тур", "A group jeep tour"),
        paragraphs: [
          t("Можно забронировать одно место и присоединиться к группе от трёх человек. За семь дней доберёмся до караван-сарая Таш-Рабат, побываем у озера Кёль-Суу и на южном берегу Иссык-Куля. Едем на комфортабельных внедорожниках. Даты и условия участия есть в программе.", "Book one seat and join a group of three or more. Over seven days we’ll visit Tash Rabat caravanserai, Kel-Suu Lake and the south shore of Issyk-Kul in comfortable 4×4s. See the programme for dates and booking details."),
        ],
        links: [[t("Программа и даты заездов", "Group tour dates and itinerary"), "/tours/group"]],
      },
      {
        heading: t("Если берёте внедорожник напрокат", "If you rent your own 4×4"),
        paragraphs: [
          t("Сначала отправьте прокату маршрут со всеми перевалами. Попросите письменно подтвердить разрешённые участки. Например, в некоторых договорах запрещён проезд в Алтын-Арашан и через перевал Тосор даже на внедорожнике.", "Send the rental company your route, including every pass, and get the permitted roads in writing. Some rental agreements exclude the road to Altyn Arashan and Tosor Pass even for a 4×4."),
          t("Я смотрю, как обслуживают машины, и проверяю шины, запаску и домкрат. В договоре ищу размер франшизы и исключения из страховки. Повреждения шин, стёкол и днища могут остаться за ваш счёт.", "I ask about maintenance and check the tyres, spare wheel and jack. Read the insurance excess and exclusions. Tyre, windscreen and underbody damage may be at your expense."),
          t("Попросите объяснить, что произойдёт при поломке в вашей долине. Кто приедет, во сколько обойдётся эвакуация, привезут ли другую машину и до какой точки? Сохраните номер техпомощи офлайн.", "Ask what happens if you break down in the valley you plan to visit. Who will come, what will recovery cost and how far will they bring a replacement vehicle? Save the assistance number offline."),
        ],
        links: [[t("Как проверить договор аренды", "Checking a rental agreement"), "/guides/kyrgyzstan-car-rental"]],
      },
    ],
    more: [[t("Маршруты для 4×4", "More 4×4 routes"), "/guides/kyrgyzstan-4x4-routes"]],
  };

  if (slug === "silk-road-culture") return {
    alt: t("Лучница в национальном костюме на горном пастбище", "An archer in traditional dress on a mountain pasture"),
    companion: {
      src: "/field/burana-steps.webp",
      alt: t("Путешественники поднимаются по винтовой лестнице башни Бурана", "Travellers climbing the spiral staircase at Burana Tower"),
    },
    action: t("Спланировать поездку", "Plan a cultural trip"),
    contact: t("Хотите увидеть, как собирают юрту, или попробовать вырезать узор для шырдака? Напишите, что интересно вашей семье. Я уточню, когда мастера смогут нас принять.", "Would you like to help put up a yurt or cut a felt pattern for a shyrdak? Tell me what your family is curious about and I’ll check when the makers can welcome us."),
    guidebook: previewGuidebook ? t(
      "Хотите увидеть, как собирают юрту, или попробовать свои силы в работе с войлоком? В гайдбуке я объясняю, с кем договориться о встрече с мастерами и что уточнить перед поездкой.",
      "Would you like to see how a yurt goes up or try your hand at felting? My guidebook explains who to contact to arrange a visit with the makers and what to ask before you go.",
    ) : t(
      "В гайдбуке я собрал места, которые удобно объединить в одну поездку. В полной версии KyrgyzMap ищите маршрут «Как рождается юрта» и музей войлока в Кочкоре. О встрече с мастерами договоритесь заранее.",
      "My guidebook helps you combine places in one trip. In the full version of KyrgyzMap, look for “Inside a yurt maker’s workshop” and the felt museum in Kochkor. Arrange a visit with the makers in advance.",
    ),
    sections: [
      {
        heading: t("Почему дом переезжал вместе с семьёй", "Why the family home moved too"),
        paragraphs: [
          t("Кыргызы — тюркский народ Центральной Азии. В горах жизнь скотоводческих семей подчинялась смене пастбищ. Летом стада уводили наверх, на джайлоо, где ещё оставалась сочная трава. К холодам возвращались ниже, к зимовьям.", "The Kyrgyz are a Turkic people of Central Asia. For herding families, life in the mountains followed the pastures. In summer they took their herds up to the jailoo, where the grass was still green. As the cold returned they moved down to their winter settlements."),
          t("Такой семье нужен был дом, который можно разобрать и перевезти. У юрты складываются решётчатые стены, а плотный войлок удерживает тепло. Сегодня большинство семей живёт в городах и сёлах. Летом чабаны по-прежнему ставят юрты на пастбищах, а по праздникам их собирают и во дворах.", "Families needed a home they could pack up and carry. A yurt’s lattice walls fold down, and thick felt holds in warmth. Most families now live in towns and villages. Shepherds still put up yurts on summer pastures, and families sometimes raise one in a courtyard for a celebration."),
        ],
        scene: {
          src: "/map-photos/97437089.jpg",
          caption: t("У Кызыл-Туу разбирают юрту. Под войлоком видны решётка и жерди крыши.", "A yurt being taken down near Kyzyl-Tuu reveals the wall lattice and roof poles."),
          credit: { name: "Adam Harangozó", url: "https://commons.wikimedia.org/wiki/File:Dismantling_a_Yurt_at_Lake_Tuz-Kol_at_Kyzyl-Tuu.jpg", license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/" },
        },
      },
      {
        heading: t("Как читать узоры на войлоке", "Reading the patterns in felt"),
        paragraphs: [
          t("Цвет внутри юрты дают тканые ленты, вышивка и ковры. В Кочкоре попросите мастерицу показать, как рождается шырдак. Она складывает два куска войлока разных цветов, вырезает один узор и меняет детали местами. Линия, которая на одном ковре стала рисунком, на другом образует фон.", "Woven bands, embroidery and rugs bring colour to the yurt. In Kochkor, ask a maker to show you how she makes a shyrdak. She cuts a single pattern through two colours of felt and swaps the pieces. What becomes the motif on one rug forms the background on the other."),
          t("В завитках можно узнать бараньи рога. Спросите, как называют этот узор в семье и у кого мастерица ему научилась. Так за знакомым орнаментом открывается история нескольких поколений.", "Look for the curves of a ram’s horns. Ask what the family calls that pattern and who taught the maker to cut it. A familiar shape can tell a story spanning several generations."),
        ],
        scene: {
          src: "/map-photos/165522579.jpg",
          caption: t("Мастерская в Кочкоре. Присмотритесь к двум цветам одного орнамента.", "A workshop in Kochkor. Notice the two colours in a single motif."),
          credit: { name: "Adamboluu", url: "https://commons.wikimedia.org/wiki/File:Work_studio_of_a_shyrdak_maker_Ainagul_apa_in_Kochkor,_Kyrgyzstan.jpg", license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/" },
        },
      },
      {
        heading: t("Что надевают и как встречают первые шаги", "What people wear and how they celebrate first steps"),
        paragraphs: [
          t("Белый войлочный головной убор с четырьмя клиньями называется ак калпак. Его носят мужчины. На торжествах можно увидеть и элечек — женский головной убор, для которого длинную полосу ткани укладывают слой за слоем. Способ намотки меняется от региона к региону.", "The white felt hat made of four panels is the men’s ak kalpak. At celebrations you may also see an elechek, a woman’s headdress formed by wrapping a long strip of cloth in layers. The wrapping style varies by region."),
          t("Один из семейных обрядов, тушоо кесүү, посвящён первым шагам ребёнка. Ему символически связывают ножки чёрно-белой нитью и устраивают забег для детей. Победитель разрезает путы, а малышу желают лёгкого пути.", "Families may mark a child’s first steps with tushoo kesuu. A black-and-white cord loosely ties the toddler’s ankles. Children race towards the toddler, and the winner cuts the cord as the family wishes the little one a good path through life."),
        ],
        scene: {
          src: "/field/embroidered-sleeve.webp",
          caption: t("На светлом рукаве особенно хорошо видны завитки вышивки. Сравните их с узором на войлоке.", "The dark stitching stands out against the pale sleeve. Compare its curves with the felt patterns above."),
        },
      },
      {
        heading: t("Города Шёлкового пути и монастыри", "Silk Road towns and monasteries"),
        paragraphs: [
          t("Пока в горах меняли пастбища, в Чуйской долине росли торговые города Великого шёлкового пути. Начните с башни Бурана близ Токмока. Это минарет средневекового Баласагуна. В соседнем Ак-Бешиме, на месте Суяба, археологи нашли следы буддийских храмов и христианской церкви.", "As herders moved between pastures, Silk Road trading towns grew in the Chuy Valley. Start at Burana Tower near Tokmok, the minaret of medieval Balasagun. At nearby Ak-Beshim, the site of Suyab, archaeologists uncovered Buddhist temples and a Christian church."),
          t("На Иссык-Куле есть следы более поздней монастырской истории. В Ак-Булуне, на Светлом Мысу, в XIX веке основали Свято-Троицкий мужской монастырь. Сегодня к месту бывшего монастыря приезжают паломники.", "Lake Issyk-Kul has a later monastic history. The Holy Trinity Monastery was founded in the 19th century at Ak-Bulun, also known as Svetly Mys. Pilgrims still visit the former monastery site."),
        ],
        scene: {
          src: "/map-photos/143150939.jpg",
          caption: t("Башня Бурана и каменные изваяния в Чуйской долине.", "Burana Tower and stone figures in the Chuy Valley."),
          credit: { name: "Bgag", url: "https://commons.wikimedia.org/wiki/File:Burana_Tower,_Kyrgyzstan_01.jpg", license: "CC0", terms: "https://creativecommons.org/publicdomain/zero/1.0/" },
        },
        links: [[t("Башня Бурана на карте", "Burana Tower on the map"), "/map?place=burana"]],
      },
      {
        heading: t("Услышать «Манас», прочитать Айтматова", "Listen to Manas, read Aitmatov"),
        paragraphs: [
          t("Если увидите в программе праздника выступление манасчы, останьтесь послушать. В эпосе «Манас» сказитель голосом и жестами ведёт слушателей от разговора героев к целой битве. Даже без перевода можно уловить, как меняется ритм рассказа.", "If a manaschi is performing at a festival, stay to listen. With changes of voice and gesture, the storyteller moves from a conversation to a battle in the epic of Manas. Even without a translation you can follow the changing rhythms."),
          t("В дорогу на Иссык-Куль я советую взять «Белый пароход» Чингиза Айтматова. В этой повести мальчик смотрит на озеро с гор и слушает дедову легенду о Рогатой матери-оленихе. А «Джамиля» переносит читателя в кыргызское село военных лет.", "For the road to Issyk-Kul, take Chingiz Aitmatov’s The White Ship. A boy looks down at the lake from the mountains and listens to his grandfather’s legend of the Horned Mother Deer. Aitmatov’s Jamilia takes you into a Kyrgyz village during the Second World War."),
        ],
      },
      {
        heading: t("Көк бөрү и Всемирные игры кочевников", "Kok boru and the World Nomad Games"),
        paragraphs: [
          t("В көк бөрү две команды всадников борются за улак и стараются забросить его в тайказан соперника. Следите за тем, кто скачет рядом с игроком с улаком. Именно он часто освобождает товарищу дорогу.", "In kok boru, two teams on horseback compete for the ulak and try to throw it into their opponents’ goal, the tai kazan. Watch the rider alongside the player carrying the ulak. It’s often that teammate who opens the way to goal."),
          t("В 2026 году в ущелье Кырчын прошла культурная программа Всемирных игр кочевников. Для поездки в другое время уточните расписание местных игр и фестивалей. А на южном берегу Иссык-Куля можно отдельно договориться о встрече с беркутчи, который покажет, как обучают ловчую птицу.", "In 2026, Kyrchyn Gorge hosted the cultural programme of the World Nomad Games. At other times, check the local schedule for games and festivals. On the south shore of Issyk-Kul you can also arrange a visit with a hunter to see how a golden eagle is trained."),
        ],
        links: [[t("Традиции беркутчи", "Eagle hunting traditions"), "/experiences/eagle-hunting-traditions"], [t("Сайт Игр", "Games website"), t("https://worldnomadgames.org/ru/news", "https://worldnomadgames.org/en/news")]],
      },
    ],
    more: [[t("Открыть KyrgyzMap", "Explore KyrgyzMap"), "/map"]],
    sources: [
      [t("Эпос «Манас»", "The Manas trilogy"), "https://ich.unesco.org/en/RL/kyrgyz-epic-trilogy-manas-semetey-seytek-00876"],
      [t("Войлочные ковры", "Felt carpets"), "https://ich.unesco.org/en/RL/ala-kiyiz-and-shyrdak-art-of-kyrgyz-traditional-felt-carpets-00693"],
      [t("Шёлковый путь", "Silk Roads"), "https://whc.unesco.org/en/tentativelists/5518/"],
      [t("Көк бөрү", "Kok boru"), "https://ich.unesco.org/en/RL/kok-boru-traditional-horse-game-01294"],
    ],
  };

  if (slug === "water-adventures") return {
    alt: t("Солнце садится над водой у южного берега Иссык-Куля", "Sunset over the water on the south shore of Issyk-Kul"),
    position: "50% 70%",
    action: t("Спланировать день на озере", "Plan a day on the lake"),
    message: t("отдых на Иссык-Куле и занятия на воде", "a day on the water at Issyk-Kul"),
    contact: t(
      "Напишите, где и когда остановитесь, сколько вас и будут ли с вами дети. Если хотите попробовать JetSurf или eFoil, расскажите, катались ли раньше. Я уточню, свободны ли доска и инструктор на ваши даты.",
      "Tell me where you’re staying, your dates, your group size and whether you’re bringing children. If you’d like to try JetSurf or eFoil, let me know if you’ve ridden before. I’ll check board and instructor availability.",
    ),
    guidebook: previewGuidebook ? t(
      "В гайдбуке я собрал шесть идей для отдыха на Иссык-Куле. Сравните прогулку на каяке и утро на сапе. Если хотите попробовать JetSurf или eFoil, о занятии можно договориться со мной.",
      "My guidebook covers six ways to spend time on the water at Issyk-Kul, from kayaking to a morning on a paddleboard. You can arrange a JetSurf or eFoil lesson through me.",
    ) : t(
      "В гайдбуке я собрал маршруты и советы по ночёвкам. Выберите, где остановиться у озера, и посмотрите, какие ущелья и каньоны удобно посетить по пути.",
      "My guidebook includes itineraries and tips on where to spend the night. Pick a lakeside base and see which gorges and canyons you can visit on the way.",
    ),
    sections: [
      {
        heading: t("Пляжи Чолпон-Аты и вечерний рейс из Бостери", "Cholpon-Ata beaches and a sunset cruise from Bosteri"),
        paragraphs: [
          t("Если вы с детьми, начните с оборудованного пляжа в Чолпон-Ате. До бронирования жилья спросите, как дойти до воды, какой там заход и есть ли на пляже спасатели. Бывает, что отель стоит у самой воды, а до входа на пляж приходится идти в обход.", "With children, I’d start at a designated beach in Cholpon-Ata. Before booking a room, ask how to walk to the beach, how gently the shore slopes into the water and whether lifeguards are on duty. A hotel can look close to the lake on a map even if the beach entrance is a long walk away."),
          t("В Чолпон-Ате можно договориться о прогулке на катере или выйти под парусом с капитаном. Если хочется просто посидеть на палубе и посмотреть, как меняется цвет гор, я бы выбрал вечерний рейс из Бостери. Узнайте, продают ли билеты по одному или цена указана за всё судно.", "In Cholpon-Ata you can take a motorboat trip or go sailing with a skipper. For a quiet seat on deck as the mountains change colour, I’d choose an evening cruise from Bosteri. Check whether the price is for a seat or the whole boat."),
        ],
        scene: {
          src: "/map-photos/70252062.jpg",
          caption: t("Паруса у Чолпон-Аты на северном берегу Иссык-Куля.", "Sailboats off Cholpon-Ata on Issyk-Kul’s north shore."),
          credit: { name: "Thomas Depenbusch (Depi)", url: "https://commons.wikimedia.org/wiki/File:Lake_Issyk-Kul,_Cholpon-Ata,_Kyrgyzstan_(6169500283).jpg", license: "CC BY 2.0", terms: "https://creativecommons.org/licenses/by/2.0/" },
        },
        links: [[t("Чолпон-Ата на карте", "Cholpon-Ata on the map"), "/map?place=cholpon-ata"]],
      },
      {
        heading: t("Утро на сапе у Тосора и прогулка в каньоне", "Paddleboarding and a canyon walk near Tosor"),
        paragraphs: [
          t("На южном берегу я бы заночевал в Каджи-Сае или Тосоре. Спросите у юрточного лагеря в Тосоре, можно ли взять сап на утро, даже если вы живёте в другом месте. Для первого раза договоритесь об уроке с инструктором.", "On the south shore I’d stay in Kadji-Sai or Tosor. Ask a yurt camp in Tosor if you can book a paddleboard for the morning, even if you’re staying elsewhere. For your first time, arrange a lesson with an instructor."),
          t("В штиль с доски хорошо видно дно у берега. Если ветер дует от берега в озеро, отложите выход. Для такого дня у меня есть запасной план — пройтись среди рыжих гребней каньона Сказка рядом с Тосором.", "When the lake is still, you can see the stones underwater from your board. If the wind is blowing offshore, postpone the paddle. My backup plan is a walk among the rust-coloured ridges of Skazka Canyon near Tosor."),
        ],
        scene: {
          src: "/map-photos/157039566.jpg",
          caption: t("Южный берег Иссык-Куля у каньона Сказка, вид сверху.", "An aerial view of Issyk-Kul’s south shore near Skazka Canyon."),
          credit: { name: "Coopypasted", url: "https://commons.wikimedia.org/wiki/File:Южный_берег_Иссык-Куля_возле_каньона_Сказка-2.jpg", license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/" },
        },
      },
      {
        heading: t("На каяке по заливу Пржевальского", "Kayaking in Przhevalsk Bay near Karakol"),
        paragraphs: [
          t("Между двумя походами из Каракола я бы оставил полдня на каяк. Один из маршрутов начинается у причала в Пристани-Пржевальске. С воды можно разглядеть те самые хребты, по которым вы вчера шли пешком.", "Between hikes from Karakol I’d set aside half a day for kayaking. One route starts by the pier at Pristan-Przhevalsk. Paddle along the shore and look back across the bay at the same ridges you were walking yesterday."),
          t("Для первой прогулки попросите гида подобрать короткий маршрут по заливу. Заранее уточните, заберут ли вас из Каракола и сколько времени вы проведёте на воде. Зимой здесь тоже проводят организованные выходы с гидом и специальным снаряжением.", "For a first outing, ask the guide for a short route around the bay. Confirm whether pickup in Karakol is included and how long you’ll spend on the water. Guided winter trips with specialist equipment are available here too."),
        ],
        links: [[t("Что ещё посмотреть в Караколе", "More things to do in Karakol"), "/guides/karakol-things-to-do"]],
      },
      {
        heading: t("Что попробовать, если хочется скорости", "If you’d like to pick up speed"),
        paragraphs: [
          t("На JetSurf доску разгоняет мотор, так что ждать волну не придётся. У eFoil под доской есть подводное крыло. Когда набираете скорость, доска поднимается над водой. Если вы пока выбираете, напишите мне до поездки в Каракол. Обсудим, с чего начать и где можно провести занятие.", "JetSurf is a motorised surfboard, so you can ride without waiting for a wave. An eFoil has a submerged wing that lifts the board above the water as you gain speed. If you’re deciding between the two, message me before you get to Karakol. We’ll talk through your first lesson and where it could take place."),
          t("Ещё один вариант — водные лыжи или вейкборд за катером. Для первого занятия уточните, сколько попыток входит в стоимость и как проходит инструктаж. Для гидроциклов на Иссык-Куле действуют ограничения. Кататься можно только в специально отведённых зонах вдали от купающихся.", "You can also try water skiing or wakeboarding behind a boat. For a first lesson, ask how many attempts are included and what instruction you’ll get. Jet skiing on Issyk-Kul is restricted to designated areas away from swimmers."),
        ],
        links: [[t("Уточнить насчёт JetSurf и eFoil", "Ask about JetSurf and eFoil"), "#contact-emil"]],
      },
      {
        heading: t("Перед выходом на воду", "Before heading out"),
        paragraphs: [
          t("Попросите прислать точку встречи у воды. Уточните прогноз у организатора и договоритесь о переносе на случай ветра. Для катера, сапа и каяка нужен отдельный выход за пределами пляжной зоны.", "Ask for the exact meeting point by the water. Check the forecast with the operator and agree on a backup date in case of wind. Boats, paddleboards and kayaks must launch outside the beach area."),
          t("Наденьте спасательный жилет по размеру. Если с вами дети, заранее уточните, есть ли детские жилеты и с какого возраста можно участвовать в прогулке. Во время купания постоянно присматривайте за детьми. В экстренной ситуации звоните 112.", "Wear a properly fitted life jacket. If you’re bringing children, check the minimum age for the trip and whether child-sized jackets are available. Supervise children closely while they swim. In an emergency, call 112."),
        ],
      },
    ],
    more: [
      [t("Какой берег выбрать", "North or south shore?"), "/guides/issyk-kul-north-or-south"],
      [t("Из Бишкека через Чолпон-Ату в Каракол", "Bishkek to Karakol via Cholpon-Ata"), "/map?stops=bishkek,cholpon-ata,karakol"],
    ],
    sources: [
      [t("Правила МЧС Кыргызстана", "Kyrgyz emergency services"), "https://www.mchs.gov.kg/ru/news/suu-koopsuzduk-erezhelerin-eske-alynyz4272/"],
      [t("Безопасность на сапе", "Paddleboarding safety"), "https://rnli.org/water-safety/choose-your-activity/stand-up-paddle-boarding"],
    ],
  };

  if (slug === "eagle-hunting-traditions") return {
    alt: t("Беркут расправил крылья на перчатке всадника", "A golden eagle spreads its wings on a rider’s glove"),
    position: "50% 28%",
    action: t("Запланировать встречу", "Plan a visit"),
    contact: t("Напишите, в какой день вы будете на Иссык-Куле. Я уточню у беркутчи, сможем ли мы приехать на показ, и помогу встроить встречу в поездку.", "Tell me when you’ll be at Issyk-Kul. I’ll check availability with an eagle hunter and help fit a demonstration into your trip."),
    guidebook: previewGuidebook ? t(
      "В гайдбуке есть контакты организаторов встреч с беркутчи на южном берегу Иссык-Куля. Перед поездкой уточните, на каком языке пройдёт встреча и что вам смогут показать, если поднимется ветер.",
      "My guidebook lists people who arrange visits with eagle hunters on Issyk-Kul’s south shore. Ask which language the hunter will speak and what you can still see if the wind picks up.",
    ) : t(
      "В гайдбуке можно выбрать маршрут по Иссык-Кулю. Для следующего издания я собираю места показов и прямые контакты, чтобы вы могли сами согласовать встречу с беркутчи.",
      "My guidebook helps you plan a route around Issyk-Kul. I’m collecting demonstration locations and booking contacts for the next edition so you can arrange a visit yourself.",
    ),
    sections: [
      {
        heading: t("От охоты в горах к семейному ремеслу", "From hunting in the mountains to a family craft"),
        paragraphs: [
          t("Беркутчи — охотник, который работает с беркутом. В кыргызской традиции салбуурун охотники выходили в горы с ловчими птицами, луками и тайганами, местными борзыми. На открытом склоне всадник мог заметить добычу издалека и дать птице хороший обзор для старта.", "A bürkütchü is a hunter who works with a golden eagle. In the Kyrgyz tradition of salbuurun, hunters went into the mountains with trained birds, bows and local sighthounds called taigans. An open hillside gave the rider a view of distant movement and the bird a clear launch."),
          t("Знания передавались в семьях. В XX веке у ремесла стало меньше последователей. Сегодня на южном берегу Иссык-Куля мастера из Боконбаево и объединение «Салбуурун» возрождают традицию через занятия с молодёжью, состязания и показы для гостей.", "Families passed the skills down, but fewer people took up the craft in the 20th century. Today, hunters in Bokonbaevo and the Salbuurun Federation on the south shore of Issyk-Kul are reviving it through training, competitions and demonstrations."),
        ],
      },
      {
        heading: t("Как беркут учится возвращаться", "How the eagle learns to return"),
        paragraphs: [
          t("Сначала птица привыкает к голосу человека и к опоре на толстой кожаной перчатке. Потом учится перелетать к хозяину с небольшого расстояния. Постепенно расстояние увеличивают и вводят в тренировку приманку.", "The bird first gets used to the handler’s voice and to perching on a thick leather glove. It learns to fly back over a short distance. The handler gradually increases the distance and introduces a lure."),
          t("У каждого беркута свой характер. Расспросите мастера, как он кормит птицу, по каким признакам даёт ей отдохнуть и почему иногда отменяет полёт. Из этих деталей понятно, сколько ежедневной заботы требует обучение.", "Each eagle has its own temperament. Ask how the hunter feeds the bird, how he knows when it needs rest and why he sometimes calls off a flight. These details reveal the daily care behind the training."),
        ],
        scene: {
          src: "/journeys/25-days/central-asia-eagle-hunter.jpg", position: "50% 55%",
          caption: t("Наши гости знакомятся с беркутчи во время экспедиции.", "Our guests meet an eagle hunter during an expedition."),
        },
      },
      {
        heading: t("Как проходит встреча в Боконбаево", "A visit near Bokonbaevo"),
        paragraphs: [
          t("В наших поездках по южному берегу мы заранее договариваемся о встрече. Мастер показывает снаряжение и объясняет, как беркут выбирает момент для броска. Если погода и состояние птицы позволяют, можно увидеть полёт к приманке, которую тянут по земле.", "On our south shore trips we arrange the visit in advance. The hunter shows his equipment and explains how the eagle times its approach. If the bird is ready and conditions allow, you can watch it fly towards a lure drawn along the ground."),
          t("Перед съёмкой спросите разрешения. Беркутчи подскажет, где встать для фотографии с птицей. При самостоятельной поездке уточните точку встречи, язык рассказа и формат показа заранее. Время полёта зависит от ветра.", "Ask before taking pictures. The handler will show you where to stand for a photo with the eagle. If you’re travelling independently, agree on the exact meeting point, language and format in advance. Flight times depend on the wind."),
        ],
        scene: {
          src: "/field/bird-in-flight.webp",
          caption: t("Во время показа ловчая птица летит низко над землёй рядом со всадником.", "A trained bird of prey flies low beside the rider during a demonstration."),
        },
        links: [
          [t("Групповой тур с показом", "Group trip with a demonstration"), "/tours/group"],
          [t("Экспедиция на 10 дней", "Ten-day expedition"), "/tours/highland-loop"],
        ],
      },
    ],
    more: [[t("Культура Кыргызстана", "Kyrgyz culture"), "/experiences/silk-road-culture"]],
  };
}
