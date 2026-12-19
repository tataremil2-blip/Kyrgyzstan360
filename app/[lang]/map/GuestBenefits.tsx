import type {ReactNode} from "react";
import type {guestOverview} from "@/lib/travel/place-categories.mjs";

type Lang = "ru" | "en";
type GuestPlace = (typeof guestOverview)[number][0];
type Teaser = {ru: string; en: string};

// Describe what the full map adds to each public place without shipping member data.
const tips: Record<string, Teaser> = {
  bishkek: {
    ru: "Пройдись по любимым местам Эмиля от площади Ала-Тоо до Ошского рынка. На вечер он отметил три проверенных бара с хорошей атмосферой.",
    en: "Explore Emil’s favourite places, from Ala-Too Square to Osh Bazaar. He’s also marked three welcoming bars for an evening out.",
  },
  alaarcha: {
    ru: "Открой маршрут Эмиля «Утро в Ала-Арче». Узнай про пешие маршруты к водопаду Ак-Сай и на плато Тепши, найди на карте хижину Рацека.",
    en: "Open Emil’s “A morning in Ala-Archa”. Explore the trails to Ak-Sai waterfall and the Tepshi plateau, and find Ratsek Hut on the map.",
  },
  burana: {
    ru: "Соедини прогулку среди каменных балбалов с поездкой в Чон-Кемин. У Эмиля есть готовый план на день из Бишкека.",
    en: "Pair the stone sculptures at Burana with a visit to Chon-Kemin on Emil’s day trip from Bishkek.",
  },
  issyk: {
    ru: "Сравни два берега Иссык-Куля. В маршруте Эмиля вдоль озера есть скалы каньона Сказка, водопад Барскоон и ущелье Кырчын.",
    en: "Explore both shores with Emil’s lake itinerary, from Skazka Canyon and Barskoon waterfall to Kyrchyn Gorge.",
  },
  karakol: {
    ru: "Найди контакты проката эндуро и горного такси. Выбери выезд из Каракола к горячим источникам или на конную прогулку в ущелье.",
    en: "Find enduro rentals and mountain taxis in Karakol, then plan a hot spring visit or a horseback ride in the gorge.",
  },
  sonkol: {
    ru: "Сравни подъезды к Сон-Кулю, выбери сезон для ночёвки в юрте и посмотри, как Эмиль спланировал дорогу через Кочкор и Нарын.",
    en: "Compare roads to Song-Köl, choose a season for a yurt stay and see how Emil combined Kochkor and Naryn in one trip.",
  },
  naryn: {
    ru: "Реши, где задержаться по пути в горы. Найди на карте Салкын-Тор и Эки-Нарын или открой маршрут Эмиля к Кель-Суу.",
    en: "Find Salkyn-Tor and Eki-Naryn on the map, or follow Emil’s route from Naryn to Kel-Suu.",
  },
  tashrabat: {
    ru: "Открой поездку Эмиля по Шёлковому пути и посмотри, как он связал Таш-Рабат с Сон-Кулем и Кель-Суу по дням.",
    en: "See how Emil fits Tash Rabat between Song-Köl and Kel-Suu in his day-by-day Silk Road itinerary.",
  },
  "kel-suu": {
    ru: "Возьми за основу поездку Эмиля к озеру из Бишкека. Посмотри, как разбить дорогу с ночёвками в Нарыне, и сохрани план в PDF.",
    en: "Start with Emil’s itinerary from Bishkek. See how he splits the journey with stops in Naryn and save the plan as a PDF.",
  },
  kochkor: {
    ru: "Загляни в музей войлока перед выездом на Сон-Куль. В полной версии есть метка музея и план поездки к озеру через Кочкор.",
    en: "Find the felt museum before heading to Song-Köl. The full map includes the museum pin and a lake itinerary via Kochkor.",
  },
  "altyn-arashan": {
    ru: "Найди горячие источники в долине и свяжись с водителем горного такси из Каракола, чтобы договориться о поездке на УАЗе.",
    en: "Locate the valley’s hot springs and contact a mountain taxi operator in Karakol to arrange a UAZ ride.",
  },
  "ala-too-resort": {
    ru: "Сравни базу у Жыргалана с горнолыжной базой Каракол. Открой зимний маршрут Эмиля и сохрани свой вариант в PDF.",
    en: "Compare the resort near Jyrgalan with Karakol Ski Base. Open Emil’s winter itinerary and save your own version as a PDF.",
  },
  jyrgalan: {
    ru: "Посмотри, как Эмиль распределил поездки в Жыргалан и к скалам Жети-Огуза на два дня с ночёвкой в Караколе.",
    en: "See how Emil splits Jyrgalan and the cliffs of Jeti-Ögüz across two days with a night in Karakol.",
  },
  "seven-bulls": {
    ru: "Найди рядом скалу «Разбитое сердце» и открой план Эмиля на два дня в ущельях с выездом из Каракола.",
    en: "Find nearby Broken Heart Rock and open Emil’s two-day plan for exploring the gorges from Karakol.",
  },
  "cholpon-ata": {
    ru: "Собери прогулку по северному берегу. Сохрани в избранном музей петроглифов и культурный центр «Рух Ордо» у самой воды.",
    en: "Plan a walk on the north shore. Save the petroglyph museum and the lakeside Rukh Ordo centre to your favourites.",
  },
  sarychelek: {
    ru: "Посмотри, какие ещё озёра и водопады есть в окрестностях Сары-Челека. Сохрани нужные метки для поездки на запад страны.",
    en: "Explore other lakes and waterfalls around Sary-Chelek. Save the pins for your journey through western Kyrgyzstan.",
  },
  osh: {
    ru: "После прогулки по Ошу найди на карте каньоны Лаглан и водопад Абшир-Ата. Собери свой план поездки из города и скачай его в PDF.",
    en: "Look up Laglan Canyon and Abshir-Ata waterfall after exploring Osh. Plan a trip from town and download it as a PDF.",
  },
  "chong-kemin": {
    ru: "Открой маршрут из Бишкека через Бурану и найди контакты организаторов, чтобы узнать, когда в долине можно увидеть кок-бору.",
    en: "Open a route from Bishkek via Burana and contact a local organiser to ask about watching kok-boru in the valley.",
  },
  "chunkurchak-ski-base": {
    ru: "Узнай, чем отличаются склоны Чункурчака, и подбери другие места для поездки в предгорья из Бишкека.",
    en: "Compare the slopes at Chunkurchak and pick other foothill stops for a day out from Bishkek.",
  },
  "kashka-suu-ski-base": {
    ru: "Посмотри, чем заняться в Кашка-Суу после катания, и сохрани в избранном горнолыжные базы рядом с Бишкеком.",
    en: "See what else to do at Kashka-Suu after skiing and save ski areas near Bishkek to your favourites.",
  },
  "too-ashuu-pass": {
    ru: "Проследи дорогу в Суусамырскую долину и сохрани остановки за перевалом, от села Кожомкул до озера Ак-Коль.",
    en: "Trace the road into Suusamyr Valley and save stops beyond the pass, from Kojomkul village to Lake Ak-Köl.",
  },
  kojomkul: {
    ru: "Узнай, где искать следы легендарного борца Кожомкула, и добавь к поездке по долине озеро Ак-Коль.",
    en: "Learn where to look for traces of the legendary wrestler Kojomkul and add Lake Ak-Köl to your valley trip.",
  },
  "kyzyl-oi": {
    ru: "Спланируй ночёвку по пути на Сон-Куль. Сравни дороги через перевалы и сохрани свою поездку по долине в PDF.",
    en: "Plan an overnight stop on the way to Song-Köl. Compare roads over the passes and save your valley itinerary as a PDF.",
  },
  "sulaiman-too": {
    ru: "Узнай, что искать на склонах священной горы, и собери поездку из Оша к водопаду Абшир-Ата.",
    en: "Discover what to look for on the sacred mountain and plan a trip from Osh to Abshir-Ata waterfall.",
  },
  "sary-mogol": {
    ru: "Найди точку с панорамой пика Ленина и добавь её в маршрут по Алайской долине. Готовый план можно взять с собой в PDF.",
    en: "Find the Lenin Peak viewpoint and add it to your Alay Valley trip. Take the finished plan with you as a PDF.",
  },
  "sary-tash": {
    ru: "Проложи путь через Сары-Могол к панораме пика Ленина или продолжи поездку до Дароот-Коргона. Сохрани оба варианта в кабинете.",
    en: "Plan a route via Sary-Mogol to the Lenin Peak viewpoint or continue to Daroot-Korgon. Save both options in your account.",
  },
  "taldyk-pass": {
    ru: "Рассмотри дорогу из Оша в Алайскую долину. Добавь остановку за перевалом с видом на пик Ленина.",
    en: "Trace the road from Osh into the Alay Valley and add a stop beyond the pass with a view of Lenin Peak.",
  },
  arslanbob: {
    ru: "Узнай, чем отличаются тропы к двум водопадам в ореховом лесу. Сохрани Арстанбап и другие остановки на западе Кыргызстана.",
    en: "Compare the trails to the two waterfalls in the walnut forest. Save Arslanbob and other stops in western Kyrgyzstan.",
  },
  "kan-i-gut": {
    ru: "Узнай, чем знаменит древний рудник, и сохрани его координаты вместе с планом поездки по югу Кыргызстана.",
    en: "Explore the story of the ancient mine and save its coordinates with your plan for southern Kyrgyzstan.",
  },
  "manas-ordo": {
    ru: "Найди гүмбөз Манаса на отдельной метке и узнай, что ещё стоит увидеть в мемориальном комплексе.",
    en: "Find the separate pin for the Manas mausoleum and discover what else to see at the memorial complex.",
  },
  "33-parrots-pass": {
    ru: "Найди смотровую с видом в сторону перевала и водопад по дороге к Сон-Кулю. Добавь обе точки в свой маршрут.",
    en: "Find the viewpoint facing the pass and the waterfall on the road to Song-Köl. Add both to your trip.",
  },
  "kalmak-ashuu-pass": {
    ru: "Открой панорамы Сон-Куля и сравни варианты возвращения от озера через другие перевалы.",
    en: "Find viewpoints over Song-Köl and compare return routes across other passes.",
  },
  "mels-pass": {
    ru: "Проследи дорогу к Ат-Башинской долине и найди на карте, где свернуть к крепости Кошой-Коргон.",
    en: "Trace the road to the At-Bashy Valley and find the turn towards Koshoy-Korgon fortress on the map.",
  },
  "tosor-pass": {
    ru: "Посмотри, где заехать к водопаду Барскоон по пути вдоль южного берега, и сохрани план поездки к перевалу.",
    en: "Find the detour to Barskoon waterfall on the south shore and save your trip plan for the pass.",
  },
  almaty: {
    ru: "Спланируй дорогу из Алматы через Чарынский каньон и озёра Каинды и Кольсай. Сохрани остановки и скачай весь маршрут в PDF.",
    en: "Plan a trip from Almaty through Charyn Canyon to Kaindy and Kolsai lakes. Save your stops and download the itinerary as a PDF.",
  },
  "charyn-canyon": {
    ru: "Соедини Долину замков, Каинды и Нижний Кольсай в одной поездке. Возьми с собой PDF с остановками и координатами.",
    en: "Combine the Valley of Castles, Kaindy and Lower Kolsai in one trip. Take a PDF of your stops and coordinates with you.",
  },
  "kegen-border": {
    ru: "Собери поездку от границы через Жыргалан к горячим источникам под Караколом. В справочнике есть контакты горного такси.",
    en: "Plan a trip from the border via Jyrgalan to the hot springs near Karakol. Find mountain taxi contacts in the directory.",
  },
  kaindy: {
    ru: "Добавь к затопленному лесу прогулку у Нижнего Кольсая. Сохрани оба озера на карте и скачай план поездки.",
    en: "Pair the sunken forest with a walk by Lower Kolsai. Save both lakes on the map and download your trip plan.",
  },
  "korday-border": {
    ru: "Спланируй первый день после границы. Отметь музеи и любимые бары Эмиля в Бишкеке или открой его маршрут в Ала-Арчу.",
    en: "Plan your first day across the border. Save museums and Emil’s favourite bars in Bishkek or open his Ala-Archa itinerary.",
  },
} satisfies Record<GuestPlace, Teaser>;

export function GuestUpgrade({id, lang, open}: {id: string; lang: Lang; open: () => void}) {
  const ru = lang === "ru";
  const title = id === "bishkek" ? (ru ? "Бишкек глазами местного" : "Bishkek through local eyes")
    : id === "alaarcha" ? (ru ? "По тропам Ала-Арчи" : "On the trails of Ala-Archa")
    : ru ? "В полной версии" : "With full access";
  const planned = id === "bishkek"
    ? (ru ? "Готовим подборку мест, где вкусно и недорого подают блюда кыргызской кухни." : "We’re putting together a list of places for great Kyrgyz food on a budget.")
    : id === "alaarcha"
      ? (ru ? "Готовим подборку кафе и отелей с видом на горы." : "We’re gathering cafés and places to stay with mountain views.")
      : null;
  return <section className="guest-upgrade">
    <h3>{title}</h3>
    <p>{tips[id][lang]} {planned}</p>
    <button type="button" onClick={open}>
      {ru ? "Купить полную версию" : "Buy full access"} <span aria-hidden="true">→</span>
    </button>
  </section>;
}

export function GuestBenefits({lang, total, children}: {lang: Lang; total: number; children: ReactNode}) {
  const t = (en: string, ru: string) => lang === "ru" ? ru : en;
  return <div className="guest-benefits" role="region" tabIndex={0} aria-label={t("What’s included", "Что входит в полную версию")}>
    {children}
    <dl>
      <div>
        <dt>{t(`All ${total} places on the map`, `Все ${total} мест на карте`)}</dt>
        <dd>{t("Explore quiet gorges and viewpoints. Open a pin for local tips, directions and coordinates.",
          "Открой малоизвестные ущелья и смотровые площадки. В карточках найдёшь советы местного гида, подсказки по дороге и координаты.")}</dd>
      </div>
      <div>
        <dt>{t("Emil’s routes and the guidebook", "Маршруты Эмиля и гайдбук")}</dt>
        <dd>{t("Choose from 10 itineraries by Emil and 9 from the English guidebook. See the best season to visit and how much time to set aside.",
          "Выбирай из 10 маршрутов Эмиля и 9 из гайдбука на английском. Узнай, когда лучше ехать и сколько времени оставить на каждую остановку.")}</dd>
      </div>
      <div>
        <dt>{t("Trip budget", "Расчёт стоимости поездки")}</dt>
        <dd>{t("Sign in for free to compare a rental car with a private guide. Full access lets you include every place on the map.",
          "После входа можно бесплатно сравнить аренду машины и поездку с гидом. В полной версии в расчёт можно добавить любое место на карте.")}</dd>
      </div>
      <div>
        <dt>{t("Local contacts", "Контакты на месте")}</dt>
        <dd>{t("Contact rental shops, mountain taxi drivers and local operators directly. Ask about a 4×4 to the hot springs or a day trip from Bishkek.",
          "Свяжись напрямую с прокатом, службой горного такси или местным туроператором. Узнай цену поездки на УАЗе к источникам или выезда на день из Бишкека.")}</dd>
      </div>
      <div>
        <dt>{t("Bishkek after a day in the mountains", "Бишкек после гор")}</dt>
        <dd>{t("Walk from Ala-Too Square to the museums, visit Osh Bazaar and pick one of Emil’s favourite bars for the evening.",
          "Прогуляйся от площади Ала-Тоо до музеев, загляни на Ошский рынок и выбери на вечер один из любимых баров Эмиля.")}</dd>
      </div>
      <div>
        <dt>{t("Your trip on any device", "Маршрут на любом устройстве")}</dt>
        <dd>{t("Save favourite places, plan on your computer and open your itinerary on your phone. Download a PDF before you lose signal.",
          "Добавляй места в избранное, собирай маршрут на компьютере и открывай его на телефоне. Скачай PDF перед выездом туда, где нет связи.")}</dd>
      </div>
      <div>
        <dt>{t("A year of updates included", "Год обновлений без доплаты")}</dt>
        <dd>{t("Discover Emil’s hidden spots as he adds them. New places, roads and routes appear on your map throughout your year of access.",
          "Эмиль пополняет карту своими секретными местами. Весь год тебе доступны новые точки, дороги и маршруты по мере публикации.")}</dd>
      </div>
    </dl>
    <p><a href={"/"+lang+"/terms#guidebook"} target="_blank" rel="noopener" style={{textDecoration:"underline",textUnderlineOffset:3}}>{t("Digital access, payment and refund policy","Получение доступа, оплата и условия возврата")}</a></p>
    <div className="guest-upcoming">
      <strong>{t("In the works", "Готовим для карты")}</strong>
      <p>{t("More hiking routes, mountain hotels with a view, affordable Kyrgyz restaurants and local operators offering budget trips into the mountains from Bishkek.",
        "Новые пешие маршруты, отели с видом на горы, недорогие кафе с кыргызской кухней и контакты туроператоров, которые организуют бюджетные выезды в горы из Бишкека.")}</p>
    </div>
  </div>;
}
