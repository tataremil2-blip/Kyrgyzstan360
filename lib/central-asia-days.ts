type DayCopy = {
  date: string;
  distance?: string;
  route: string;
  overnight: string;
  description: string;
  note?: string;
};

export type ExpeditionDay = {
  day: number;
  km: number | null;
  en: DayCopy; fr: DayCopy; it: DayCopy;
  ru: DayCopy;
};

// Date ranges cover the day's travel and overnight stay. Kilometres are driving distances only.
export const expeditionDays: ExpeditionDay[] = [
  {
    day: 1,
    km: null,
    en: {
      date: "8–9 Oct",
      route: "Arrival in Tashkent",
      overnight: "City Line Boutique Hotel, Tashkent",
      description: "We meet at Tashkent Airport on the evening of 8 October. It’s about a five-minute drive to City Line Boutique Hotel, where we check in and rest before our first long drive.",
    },
    fr: {
      date: "8-9 oct.",
      route: "Arrivée à Tachkent",
      overnight: "City Line Boutique Hotel, Tachkent",
      description: "Nous nous retrouvons à l’aéroport de Tachkent le soir du 8 octobre. En cinq minutes de voiture environ, nous rejoignons le City Line Boutique Hotel. Nous y déposons nos bagages et nous reposons avant la longue étape du lendemain.",
    },
    it: {
      date: "8–9 Ott",
      route: "Arrivo a Tashkent",
      overnight: "City Line Boutique Hotel, Tashkent",
      description: "Ci incontriamo all’aeroporto di Tashkent la sera dell’8 ottobre. In circa cinque minuti di auto raggiungiamo il City Line Boutique Hotel, dove ci sistemiamo e ci riposiamo prima della lunga tappa di domani.",
    },
    ru: {
      date: "8–9 октября",
      route: "Прилёт в Ташкент",
      overnight: "City Line Boutique Hotel, Ташкент",
      description: "Вечером 8 октября встречаемся в аэропорту Ташкента. До City Line Boutique Hotel около пяти минут на машине. Заселяемся и отдыхаем перед первым длинным переездом.",
    },
  },
  {
    day: 2,
    km: 400,
    en: {
      date: "9–10 Oct",
      route: "Tashkent → Aibek border → Khujand → Fann Mountains",
      overnight: "Dilovar Homestay, Fann Mountains",
      description: "After an early breakfast, we cross into Tajikistan at the Aibek border and drive through Khujand into the Fann Mountains. We stop for a picnic along the way and check in at Dilovar Homestay in time for dinner.",
    },
    fr: {
      date: "9-10 octobre",
      route: "Tachkent → frontière d’Aibek → Khujand → monts Fan",
      overnight: "Dilovar Homestay, monts Fan",
      description: "Après un petit déjeuner matinal, nous entrons au Tadjikistan par le poste-frontière d’Aibek. Après Khujand, la route grimpe dans les monts Fan. Nous pique-niquons en chemin et arrivons au Dilovar Homestay pour le dîner.",
    },
    it: {
      date: "9-10 ott",
      route: "Tashkent → valico di Aibek → Khujand → monti Fann",
      overnight: "Dilovar Homestay, monti Fann",
      description: "Facciamo colazione presto ed entriamo in Tagikistan dal valico di Aibek. Dopo Khujand la strada sale verso i monti Fann. Ci fermiamo per un picnic e arriviamo al Dilovar Homestay in tempo per cena.",
    },
    ru: {
      date: "9–10 октября",
      route: "Ташкент → КПП «Айбек» → Худжанд → Фанские горы",
      overnight: "Dilovar Homestay, Фанские горы",
      description: "После раннего завтрака выезжаем к КПП «Айбек» и пересекаем границу с Таджикистаном. Через Худжанд едем в Фанские горы. По пути устраиваем пикник, а к ужину заселяемся в гостевой дом Dilovar Homestay.",
    },
  },
  {
    day: 3,
    km: 250,
    en: {
      date: "10–11 Oct",
      route: "Fann Mountains → Seven Lakes",
      overnight: "Seven Lakes area",
      description: "After breakfast we head for the Seven Lakes, stopping along the shores to take in the mountain views. We have a picnic on the way and reach our accommodation by evening.",
    },
    fr: {
      date: "10-11 oct.",
      route: "Monts Fan → Sept Lacs",
      overnight: "Région des Sept Lacs",
      description: "Après le petit déjeuner, nous partons vers les Sept Lacs. D’une rive à l’autre, nous nous arrêtons pour admirer les montagnes et pique-niquer. Nous rejoignons notre hébergement en soirée.",
    },
    it: {
      date: "10–11 ott",
      route: "Monti Fann → Sette Laghi",
      overnight: "Zona dei Sette Laghi",
      description: "Dopo colazione partiamo per i Sette Laghi. Ci fermiamo sulle rive per ammirare le montagne e lungo il tragitto facciamo un picnic. In serata raggiungiamo l’alloggio.",
    },
    ru: {
      date: "10–11 октября",
      route: "Фанские горы → Семь озёр",
      overnight: "Район Семи озёр",
      description: "После завтрака отправляемся к Семи озёрам. Делаем остановки на берегу, любуемся горными пейзажами и устраиваем пикник. К вечеру добираемся до места ночлега.",
    },
  },
  {
    day: 4,
    km: 250,
    en: {
      date: "11–12 Oct",
      route: "Seven Lakes → Samarkand",
      overnight: "Samarkand",
      description: "After breakfast we spend a little more time exploring the area around the lakes before crossing back into Uzbekistan. We stop for lunch along the way and reach Samarkand in time for dinner, hotel check-in and an evening walk.",
    },
    fr: {
      date: "11-12 octobre",
      route: "Sept Lacs → Samarcande",
      overnight: "Samarcande",
      description: "Nous profitons encore un peu des lacs avant de repasser la frontière ouzbèke. Après une pause déjeuner en route, nous arrivons à Samarcande pour le dîner, l’installation à l’hôtel et une promenade en soirée.",
    },
    it: {
      date: "11-12 ott",
      route: "Sette Laghi → Samarcanda",
      overnight: "Samarcanda",
      description: "Dedichiamo ancora un po’ di tempo ai laghi prima di rientrare in Uzbekistan. Pranziamo lungo la strada e arriviamo a Samarcanda per cena. Ci sistemiamo in hotel e usciamo a fare una passeggiata.",
    },
    ru: {
      date: "11–12 октября",
      route: "Семь озёр → Самарканд",
      overnight: "Самарканд",
      description: "После завтрака ещё немного гуляем в окрестностях озёр и возвращаемся через границу в Узбекистан. Обедаем в пути. К ужину приезжаем в Самарканд, заселяемся в отель и выходим на вечернюю прогулку.",
    },
  },
  {
    day: 5,
    km: 270,
    en: {
      date: "12–13 Oct",
      route: "Samarkand → Bukhara",
      overnight: "Bukhara",
      description: "We spend the morning exploring Samarkand after breakfast. After lunch we set off for Bukhara, where we check in at the hotel and head out for an evening walk.",
    },
    fr: {
      date: "12-13 octobre",
      route: "Samarcande → Boukhara",
      overnight: "Boukhara",
      description: "Nous consacrons la matinée à la visite de Samarcande. Après le déjeuner, nous partons pour Boukhara. Une fois installés à l’hôtel, nous découvrons la ville à pied en soirée.",
    },
    it: {
      date: "12–13 Ott",
      route: "Samarcanda → Bukhara",
      overnight: "Bukhara",
      description: "Trascorriamo la mattinata alla scoperta di Samarcanda. Dopo pranzo partiamo per Bukhara, dove ci sistemiamo in hotel e usciamo per una passeggiata serale.",
    },
    ru: {
      date: "12–13 октября",
      route: "Самарканд → Бухара",
      overnight: "Бухара",
      description: "После завтрака отправляемся на прогулку по Самарканду. Обедаем в городе и во второй половине дня выезжаем в Бухару. Вечером заселяемся в отель и знакомимся с городом пешком.",
    },
  },
  {
    day: 6,
    km: null,
    en: {
      date: "13–14 Oct",
      route: "Bukhara → Khiva",
      overnight: "Khiva",
      description: "After breakfast we explore the sights of Bukhara. We leave for Khiva after lunch, check in at the hotel in the evening and take a walk through the city.",
    },
    fr: {
      date: "13-14 octobre",
      route: "Boukhara → Khiva",
      overnight: "Khiva",
      description: "Nous visitons les monuments de Boukhara dans la matinée. Après le déjeuner, nous prenons la route de Khiva. Nous arrivons en soirée, déposons nos bagages à l’hôtel et partons à pied dans la ville.",
    },
    it: {
      date: "13-14 ott",
      route: "Bukhara → Khiva",
      overnight: "Khiva",
      description: "Al mattino visitiamo i monumenti di Bukhara. Dopo pranzo partiamo per Khiva. In serata lasciamo i bagagli in hotel e facciamo due passi in città.",
    },
    ru: {
      date: "13–14 октября",
      route: "Бухара → Хива",
      overnight: "Хива",
      description: "После завтрака знакомимся с достопримечательностями Бухары. После обеда выезжаем в Хиву. Вечером оставляем вещи в отеле и идём гулять по городу.",
    },
  },
  {
    day: 7,
    km: 300,
    en: {
      date: "14–15 Oct",
      route: "Khiva → Toprak-Kala → Ayaz-Kala → Nukus",
      overnight: "Nukus",
      description: "We take a short walk around Khiva after breakfast and leave before lunch. We visit Toprak-Kala first, then aim to reach Ayaz-Kala by sunset. We continue to Nukus for dinner, hotel check-in and an evening walk.",
    },
    fr: {
      date: "14-15 octobre",
      route: "Khiva → Toprak-Kala → Ayaz-Kala → Noukous",
      overnight: "Noukous",
      description: "Une dernière promenade dans Khiva et nous reprenons la route avant midi. Nous visitons d’abord Toprak-Kala, puis essayons d’arriver à Ayaz-Kala pour le coucher du soleil. À Noukous, nous dînons, nous installons à l’hôtel et sortons nous promener.",
    },
    it: {
      date: "14-15 ott",
      route: "Khiva → Toprak-Kala → Ayaz-Kala → Nukus",
      overnight: "Nukus",
      description: "Dopo una breve passeggiata a Khiva ripartiamo prima di pranzo. Visitiamo Toprak-Kala e cerchiamo di raggiungere Ayaz-Kala al tramonto. Proseguiamo fino a Nukus per la cena, la sistemazione in hotel e una passeggiata serale.",
    },
    ru: {
      date: "14–15 октября",
      route: "Хива → Топрак-Кала → Аяз-Кала → Нукус",
      overnight: "Нукус",
      description: "После завтрака успеваем ещё немного погулять по Хиве. До обеда выезжаем к крепости Топрак-Кала, а к закату стараемся попасть в Аяз-Калу. Дальше едем в Нукус, где ужинаем, заселяемся в отель и выходим на вечернюю прогулку.",
    },
  },
  {
    day: 8,
    km: 400,
    en: {
      date: "15–16 Oct",
      route: "Nukus → Muynak Ship Cemetery → Nukus",
      overnight: "Nukus",
      description: "After breakfast at the hotel, we drive to Muynak to walk among the ships on the dry bed of the Aral Sea. We have a picnic before heading back to our hotel in Nukus and taking an evening stroll through the city.",
    },
    fr: {
      date: "15-16 octobre",
      route: "Noukous → cimetière de bateaux de Mouynak → Noukous",
      overnight: "Noukous",
      description: "À Mouynak, nous marchons parmi les épaves de bateaux sur l’ancien fond de la mer d’Aral. Après un pique-nique, nous regagnons notre hôtel à Noukous et terminons la journée par une promenade en ville.",
    },
    it: {
      date: "15–16 Ott",
      route: "Nukus → Cimitero delle navi di Muynak → Nukus",
      overnight: "Nukus",
      description: "Dopo colazione raggiungiamo Muynak e camminiamo tra i relitti sul fondale prosciugato del lago d’Aral. Dopo un picnic torniamo al nostro hotel di Nukus e concludiamo la giornata con una passeggiata in città.",
    },
    ru: {
      date: "15–16 октября",
      route: "Нукус → Кладбище кораблей в Муйнаке → Нукус",
      overnight: "Нукус",
      description: "После завтрака в отеле едем в Муйнак. Гуляем среди кораблей на высохшем дне Аральского моря и устраиваем пикник. Затем возвращаемся в отель в Нукусе, а вечером гуляем по городу.",
    },
  },
  {
    day: 9,
    km: 700,
    en: {
      date: "16–17 Oct",
      route: "Nukus → Navoi",
      overnight: "Navoi",
      description: "We visit the Savitsky Museum after breakfast, then set off towards Bukhara and Navoi. We’ll take the northern route across Uzbekistan only if local advice confirms the road is in good condition. We have dinner and check in at our hotel in Navoi.",
    },
    fr: {
      date: "16-17 octobre",
      route: "Noukous → Navoi",
      overnight: "Navoi",
      description: "Après la visite du musée Savitsky, nous prenons la direction de Boukhara et de Navoi. Nous n’emprunterons la route du nord de l’Ouzbékistan que si l’on nous confirme sur place qu’elle est en bon état. Dîner et nuit à Navoi.",
    },
    it: {
      date: "16–17 Ott",
      route: "Nukus → Navoi",
      overnight: "Navoi",
      description: "Visitiamo il museo Savitsky e partiamo in direzione di Bukhara e Navoi. Percorreremo la strada che attraversa il nord dell’Uzbekistan solo se sul posto ci confermeranno che è in buone condizioni. Cena e pernottamento a Navoi.",
    },
    ru: {
      date: "16–17 октября",
      route: "Нукус → Навои",
      overnight: "Навои",
      description: "После завтрака заходим в музей Савицкого. Впереди длинный переезд в сторону Бухары и Навои. По северному маршруту через Узбекистан поедем, только если на месте подтвердят, что дорога в хорошем состоянии. В Навои ужинаем и заселяемся в отель.",
    },
  },
  {
    day: 10,
    km: 570,
    en: {
      date: "17–18 Oct",
      route: "Navoi → Tashkent",
      overnight: "Tashkent",
      description: "We leave for Tashkent after breakfast and stop for lunch on the way. Once we’ve checked in at our hotel, we head out for an evening walk through the capital.",
    },
    fr: {
      date: "17-18 octobre",
      route: "Navoi → Tachkent",
      overnight: "Tachkent",
      description: "Nous prenons la route de Tachkent après le petit déjeuner et faisons une pause à midi. Une fois installés à l’hôtel, nous sortons nous promener dans la capitale.",
    },
    it: {
      date: "17-18 ott",
      route: "Navoi → Tashkent",
      overnight: "Tashkent",
      description: "Dopo colazione partiamo per Tashkent e ci fermiamo a pranzo lungo il tragitto. Una volta sistemati in hotel, usciamo per una passeggiata serale nella capitale.",
    },
    ru: {
      date: "17–18 октября",
      route: "Навои → Ташкент",
      overnight: "Ташкент",
      description: "После завтрака выезжаем в Ташкент. В дороге делаем остановку на обед. В столице заселяемся в отель и выходим на вечернюю прогулку.",
    },
  },
  {
    day: 11,
    km: 414,
    en: {
      date: "18–19 Oct",
      route: "Tashkent → Osh",
      overnight: "Osh",
      description: "After breakfast we leave Tashkent and cross the border from Uzbekistan into Kyrgyzstan. We arrive in Osh in the evening for dinner and hotel check-in.",
    },
    fr: {
      date: "18-19 octobre",
      route: "Tachkent → Osh",
      overnight: "Osh",
      description: "Nous quittons Tachkent après le petit déjeuner et passons la frontière entre l’Ouzbékistan et le Kirghizistan. Nous arrivons à Osh en soirée pour le dîner et la nuit à l’hôtel.",
    },
    it: {
      date: "18-19 ottobre",
      route: "Tashkent → Osh",
      overnight: "Osh",
      description: "Dopo colazione lasciamo Tashkent e attraversiamo il confine tra Uzbekistan e Kirghizistan. In serata arriviamo a Osh per la cena e il pernottamento in hotel.",
    },
    ru: {
      date: "18–19 октября",
      route: "Ташкент → Ош",
      overnight: "Ош",
      description: "После завтрака берём курс на Ош. По пути пересекаем границу Узбекистана и Кыргызстана. Вечером приезжаем в город, ужинаем и заселяемся в отель.",
    },
  },
  {
    day: 12,
    km: 202,
    en: {
      date: "19–20 Oct",
      route: "Osh → Arslanbob → Manas (Jalal-Abad)",
      overnight: "Manas (Jalal-Abad)",
      description: "After breakfast we drive to Arslanbob to see the waterfalls and have a picnic in the forest. We spend the night in Manas, formerly known as Jalal-Abad.",
    },
    fr: {
      date: "19-20 oct.",
      route: "Osh → Arslanbob → Manas (Jalal-Abad)",
      overnight: "Manas (Jalal-Abad)",
      description: "Nous passons par Arslanbob pour voir les cascades et pique-niquer en forêt. Nous passons la nuit à Manas, la ville autrefois appelée Jalal-Abad.",
    },
    it: {
      date: "19-20 ott",
      route: "Osh → Arslanbob → Manas (Jalal-Abad)",
      overnight: "Manas (Jalal-Abad)",
      description: "Ad Arslanbob ci fermiamo per vedere le cascate e fare un picnic nel bosco. Passiamo la notte a Manas, un tempo nota come Jalal-Abad.",
    },
    ru: {
      date: "19–20 октября",
      route: "Ош → Арсланбоб → Манас (Джалал-Абад)",
      overnight: "Манас (Джалал-Абад)",
      description: "После завтрака едем в Арсланбоб. Идём к водопадам и устраиваем пикник в лесу. На ночь останавливаемся в Манасе, который раньше назывался Джалал-Абад.",
    },
  },
  {
    day: 13,
    km: 500,
    en: {
      date: "20–21 Oct",
      route: "Manas (Jalal-Abad) → Kyzyl-Oi",
      overnight: "Kyzyl-Oi",
      description: "We set out for Kyzyl-Oi after breakfast. We stop for lunch in Chychkan Gorge, then drive through the Suusamyr Valley and reach the village in time for dinner.",
    },
    fr: {
      date: "20-21 octobre",
      route: "Manas (Jalal-Abad) → Kyzyl-Oi",
      overnight: "Kyzyl-Oi",
      description: "En route pour Kyzyl-Oi, nous déjeunons dans les gorges de Chychkan. Nous traversons ensuite la vallée de Suusamyr et arrivons au village pour le dîner.",
    },
    it: {
      date: "20–21 Ott",
      route: "Manas (Jalal-Abad) → Kyzyl-Oi",
      overnight: "Kyzyl-Oi",
      description: "Partiamo per Kyzyl-Oi e ci fermiamo a pranzo nella gola di Chychkan. Attraversiamo la valle di Suusamyr e arriviamo al villaggio in tempo per cena.",
    },
    ru: {
      date: "20–21 октября",
      route: "Манас (Джалал-Абад) → Кызыл-Ой",
      overnight: "Кызыл-Ой",
      description: "После завтрака отправляемся в Кызыл-Ой. На обед останавливаемся в ущелье Чычкан, затем едем через Суусамырскую долину. В село приезжаем к ужину.",
    },
  },
  {
    day: 14,
    km: 450,
    en: {
      date: "21–22 Oct",
      route: "Kyzyl-Oi → Song-Kul → Naryn",
      overnight: "Naryn",
      description: "After breakfast we drive over Kalmak-Ashuu Pass to Song-Kul for a lakeside picnic. We leave the lake via Moldo-Ashuu Pass and continue to Naryn to check in and have dinner.",
      note: "The visit to Song-Kul and both pass crossings depend on the day’s weather and road conditions.",
    },
    fr: {
      date: "21-22 octobre",
      route: "Kyzyl-Oi → Son-Koul → Naryn",
      overnight: "Naryn",
      description: "Nous franchissons le col de Kalmak-Ashuu pour pique-niquer au bord du lac Son-Koul. Nous redescendons par le col de Moldo-Ashuu jusqu’à Naryn, où nous nous installons pour la nuit et dînons.",
      note: "L’accès au lac Son-Koul et le franchissement des deux cols dépendent de la météo et de l’état des routes.",
    },
    it: {
      date: "21–22 Ott",
      route: "Kyzyl-Oi → Song-Kul → Naryn",
      overnight: "Naryn",
      description: "Superiamo il passo di Kalmak-Ashuu e ci fermiamo per un picnic in riva al lago Song-Kul. Scendiamo dal passo di Moldo-Ashuu e proseguiamo fino a Naryn per la cena e il pernottamento.",
      note: "L’accesso al lago Song-Kul e ai due passi dipende dal meteo e dalle condizioni delle strade.",
    },
    ru: {
      date: "21–22 октября",
      route: "Кызыл-Ой → Сон-Куль → Нарын",
      overnight: "Нарын",
      description: "После завтрака поднимаемся к Сон-Кулю через перевал Калмак-Ашуу. Устраиваем пикник на берегу озера. Через перевал Молдо-Ашуу спускаемся в сторону Нарына, где размещаемся на ночь и ужинаем.",
      note: "Поездка к озеру и проезд через оба перевала зависят от погоды и состояния дорог в этот день.",
    },
  },
  {
    day: 15,
    km: 300,
    en: {
      date: "22–23 Oct",
      route: "Naryn → Kel-Suu → Naryn",
      overnight: "Naryn",
      description: "We leave early and drive to the yurt camps. From there we walk about 5 km each way to Kel-Suu, a 10 km round trip. Most of the walk is straightforward, with an uphill stretch just before the lake. Afterwards we drive back to Naryn.",
      note: "The drive to the camps and the walk to the lake depend on local weather and road conditions.",
    },
    fr: {
      date: "22-23 oct.",
      route: "Naryn → Kel-Suu → Naryn",
      overnight: "Naryn",
      description: "Nous partons tôt en voiture pour les camps de yourtes. De là, il faut marcher environ 5 km jusqu’au lac Kel-Suu, soit 10 km aller-retour. Le sentier est assez facile, avec une montée juste avant le lac. Nous rentrons ensuite à Naryn en voiture.",
      note: "L’accès aux camps et la marche vers le lac dépendent de la météo et de l’état des routes.",
    },
    it: {
      date: "22–23 ott",
      route: "Naryn → Kel-Suu → Naryn",
      overnight: "Naryn",
      description: "Partiamo presto in auto per i campi di yurte. Da qui camminiamo per circa 5 km fino al lago Kel-Suu, 10 km tra andata e ritorno. Il sentiero è perlopiù facile, con una salita poco prima del lago. Torniamo poi in auto a Naryn.",
      note: "L’accesso ai campi e la camminata fino al lago dipendono dal meteo e dalle condizioni delle strade.",
    },
    ru: {
      date: "22–23 октября",
      route: "Нарын → Кель-Суу → Нарын",
      overnight: "Нарын",
      description: "Рано утром выезжаем к юрточным лагерям. До озера идём пешком. Пройдём около 5 км в каждую сторону, всего 10 км. Большая часть пути несложная, перед самым озером есть подъём. После прогулки возвращаемся в Нарын.",
      note: "Возможность доехать до лагерей и пройти к озеру пешком зависит от погоды и состояния дороги.",
    },
  },
  {
    day: 16,
    km: 260,
    en: {
      date: "23–24 Oct",
      route: "Naryn → Ak-Sai Canyons → Kaji-Sai",
      overnight: "Kaji-Sai",
      description: "After breakfast we head for the southern shore of Issyk-Kul. We explore the Ak-Sai Canyons and have a picnic by the lake before driving on to our hotel in Kaji-Sai.",
    },
    fr: {
      date: "23-24 octobre",
      route: "Naryn → canyons d’Ak-Sai → Kaji-Sai",
      overnight: "Kaji-Sai",
      description: "Nous prenons la direction de la rive sud du lac Issyk-Koul. Nous explorons les canyons d’Ak-Sai et pique-niquons au bord du lac avant de rejoindre notre hôtel à Kaji-Sai.",
    },
    it: {
      date: "23–24 Ott",
      route: "Naryn → canyon di Ak-Sai → Kaji-Sai",
      overnight: "Kaji-Sai",
      description: "Puntiamo verso la sponda meridionale del lago Issyk-Kul. Esploriamo i canyon di Ak-Sai e facciamo un picnic in riva al lago prima di raggiungere il nostro hotel a Kaji-Sai.",
    },
    ru: {
      date: "23–24 октября",
      route: "Нарын → каньоны Ак-Сай → Каджи-Сай",
      overnight: "Каджи-Сай",
      description: "После завтрака направляемся на южный берег Иссык-Куля. Осматриваем каньоны Ак-Сай и устраиваем пикник у озера. Затем едем в Каджи-Сай и заселяемся в отель.",
    },
  },
  {
    day: 17,
    km: 150,
    en: {
      date: "24–25 Oct",
      route: "Kaji-Sai → Skazka Canyon → Barskoon → Karakol",
      overnight: "Karakol",
      description: "We visit Skazka Canyon after breakfast, then continue to Barskoon for a walk to the waterfall. We stop for lunch on the way to Karakol and arrive in the evening for dinner and hotel check-in.",
    },
    fr: {
      date: "24-25 octobre",
      route: "Kaji-Sai → Canyon de Skazka → Barskoon → Karakol",
      overnight: "Karakol",
      description: "Nous visitons le canyon de Skazka, puis gagnons Barskoon pour une marche jusqu’à la cascade. Nous déjeunons sur la route de Karakol et arrivons en soirée pour le dîner et la nuit à l’hôtel.",
    },
    it: {
      date: "24–25 ott",
      route: "Kaji-Sai → canyon di Skazka → Barskoon → Karakol",
      overnight: "Karakol",
      description: "Visitiamo il canyon di Skazka e proseguiamo fino a Barskoon per una passeggiata alla cascata. Pranziamo lungo la strada per Karakol, dove arriviamo in serata per la cena e il pernottamento in hotel.",
    },
    ru: {
      date: "24–25 октября",
      route: "Каджи-Сай → каньон Сказка → Барскоон → Каракол",
      overnight: "Каракол",
      description: "После завтрака едем в каньон Сказка, а затем в Барскоон, где нас ждёт прогулка к водопаду. По дороге в Каракол останавливаемся на обед. Вечером ужинаем и заселяемся в отель.",
    },
  },
  {
    day: 18,
    km: 150,
    en: {
      date: "25–26 Oct",
      route: "Karakol → Jeti-Oguz → Karakol Gorge → Karakol",
      overnight: "Karakol",
      description: "After breakfast we explore Jeti-Oguz Gorge and head to Karakol Gorge. Here you can choose between a walk and an optional horse ride. We have a picnic outdoors and return to Karakol for dinner and a quiet evening.",
    },
    fr: {
      date: "25-26 octobre",
      route: "Karakol → Jeti-Oguz → gorges de Karakol → Karakol",
      overnight: "Karakol",
      description: "Après les gorges de Jeti-Oguz, nous gagnons celles de Karakol. Vous pourrez vous y promener à pied ou, si vous le souhaitez, à cheval. Après un pique-nique en plein air, nous rentrons dîner à Karakol. La soirée est libre.",
    },
    it: {
      date: "25–26 ott",
      route: "Karakol → Jeti-Oguz → gola di Karakol → Karakol",
      overnight: "Karakol",
      description: "Visitiamo la gola di Jeti-Oguz e raggiungiamo quella di Karakol, dove puoi scegliere tra una passeggiata a piedi e un’escursione a cavallo. Dopo un picnic rientriamo a Karakol per cena e una serata tranquilla.",
    },
    ru: {
      date: "25–26 октября",
      route: "Каракол → Джети-Огуз → ущелье Каракол → Каракол",
      overnight: "Каракол",
      description: "После завтрака исследуем ущелье Джети-Огуз и отправляемся в ущелье Каракол. Здесь можно прогуляться пешком или верхом. Устраиваем пикник на природе и возвращаемся в Каракол к ужину. Вечер оставляем для отдыха.",
    },
  },
  {
    day: 19,
    km: 60,
    en: {
      date: "26–27 Oct",
      route: "Karakol → Altyn-Arashan",
      overnight: "Altyn-Arashan",
      description: "We ride up to Altyn-Arashan Gorge in a vehicle equipped for mountain roads. After check-in we visit the hot springs, with time to explore the gorge on foot and relax.",
    },
    fr: {
      date: "26-27 octobre",
      route: "Karakol → Altyn-Arashan",
      overnight: "Altyn-Arashan",
      description: "Nous montons dans les gorges d’Altyn-Arashan à bord d’un véhicule adapté aux pistes de montagne. Une fois installés, nous profitons des sources chaudes. Il reste du temps pour marcher dans les gorges et se reposer.",
    },
    it: {
      date: "26–27 Ott",
      route: "Karakol → Altyn-Arashan",
      overnight: "Altyn-Arashan",
      description: "Saliamo nella gola di Altyn-Arashan con un mezzo attrezzato per le piste di montagna. Una volta sistemati, ci godiamo le sorgenti termali. Resta tempo per esplorare la gola a piedi e rilassarsi.",
    },
    ru: {
      date: "26–27 октября",
      route: "Каракол → Алтын-Арашан",
      overnight: "Алтын-Арашан",
      description: "В ущелье Алтын-Арашан поднимаемся на машине, подготовленной для горных дорог. Размещаемся на ночь, идём к горячим источникам и оставляем время для прогулки по ущелью и отдыха.",
    },
  },
  {
    day: 20,
    km: 60,
    en: {
      date: "27–28 Oct",
      route: "Altyn-Arashan → Karakol",
      overnight: "Karakol",
      description: "We drive down from Altyn-Arashan to Karakol in the same type of mountain vehicle we used for the ascent.",
    },
    fr: {
      date: "27-28 octobre",
      route: "Altyn-Arashan → Karakol",
      overnight: "Karakol",
      description: "Nous redescendons à Karakol à bord du même type de véhicule que pour la montée à Altyn-Arashan.",
    },
    it: {
      date: "27–28 ott",
      route: "Altyn-Arashan → Karakol",
      overnight: "Karakol",
      description: "Da Altyn-Arashan scendiamo a Karakol con lo stesso tipo di mezzo usato per la salita.",
    },
    ru: {
      date: "27–28 октября",
      route: "Алтын-Арашан → Каракол",
      overnight: "Каракол",
      description: "Спускаемся из ущелья Алтын-Арашан обратно в Каракол на такой же машине, как на подъёме.",
    },
  },
  {
    day: 21,
    km: 300,
    en: {
      date: "28–29 Oct",
      route: "Karakol → Sary-Jaz → Enilchek → Karakol",
      overnight: "Karakol",
      description: "We leave early for the Sary-Jaz Valley. If the road ahead is open and clear, we continue to the hot springs at Enilchek. Otherwise we spend the day exploring Sary-Jaz. We return to Karakol either way.",
      note: "Even the first leg to Sary-Jaz depends on local weather and road conditions.",
    },
    fr: {
      date: "28-29 oct.",
      route: "Karakol → Sary-Jaz → Enilchek → Karakol",
      overnight: "Karakol",
      description: "Nous partons tôt vers la vallée de Sary-Jaz. Si la route est ouverte et dégagée, nous poursuivons jusqu’aux sources chaudes d’Enilchek. Sinon, nous passons la journée à explorer la vallée. Dans les deux cas, nous rentrons à Karakol.",
      note: "L’accès à la vallée de Sary-Jaz dépend lui aussi de la météo et de l’état de la route.",
    },
    it: {
      date: "28–29 ott",
      route: "Karakol → Sary-Jaz → Enilchek → Karakol",
      overnight: "Karakol",
      description: "Partiamo presto per la valle di Sary-Jaz. Se la strada è aperta e percorribile, proseguiamo fino alle sorgenti termali di Enilchek. Altrimenti dedichiamo la giornata alla valle. In entrambi i casi rientriamo a Karakol.",
      note: "Anche l’accesso alla valle di Sary-Jaz dipende dal meteo e dalle condizioni della strada.",
    },
    ru: {
      date: "28–29 октября",
      route: "Каракол → Сары-Джаз → Энильчек → Каракол",
      overnight: "Каракол",
      description: "Рано утром выезжаем в долину Сары-Джаз. Если дорога дальше открыта и расчищена, едем к горячим источникам Энильчека. В противном случае остаёмся исследовать долину. Возвращаемся в Каракол.",
      note: "Выезд в Сары-Джаз тоже зависит от погоды и состояния дороги.",
    },
  },
  {
    day: 22,
    km: 280,
    en: {
      date: "29–30 Oct",
      route: "Karakol → Karkyra → Kegen border → Saty",
      overnight: "Saty",
      description: "After breakfast we drive through Karkyra Gorge and cross from Kyrgyzstan into Kazakhstan at Kegen. We walk by the Kolsai Lakes before checking in at our hotel in Saty and having dinner.",
    },
    fr: {
      date: "29-30 octobre",
      route: "Karakol → Karkyra → frontière de Kegen → Saty",
      overnight: "Saty",
      description: "Nous traversons les gorges de Karkyra et entrons au Kazakhstan par le poste-frontière de Kegen. Nous nous promenons au bord des lacs Kolsai avant de rejoindre notre hôtel à Saty pour le dîner.",
    },
    it: {
      date: "29-30 ott",
      route: "Karakol → Karkyra → valico di Kegen → Saty",
      overnight: "Saty",
      description: "Attraversiamo la gola di Karkyra ed entriamo in Kazakistan dal valico di Kegen. Passeggiamo sulle rive dei laghi di Kolsai e raggiungiamo il nostro hotel a Saty per cena.",
    },
    ru: {
      date: "29–30 октября",
      route: "Каракол → Каркыра → КПП «Кеген» → Саты",
      overnight: "Саты",
      description: "После завтрака едем через ущелье Каркыра. На КПП «Кеген» пересекаем границу с Казахстаном. Гуляем у Кольсайских озёр, затем заселяемся в отель в посёлке Саты и ужинаем.",
    },
  },
  {
    day: 23,
    km: 320,
    en: {
      date: "30–31 Oct",
      route: "Saty → Charyn Canyon → Almaty",
      overnight: "Almaty",
      description: "After breakfast we drive to Charyn Canyon for a walk among the rock formations. We continue to Almaty, check in at the hotel and head out for an evening walk.",
    },
    fr: {
      date: "30-31 oct.",
      route: "Saty → canyon de Charyn → Almaty",
      overnight: "Almaty",
      description: "Nous marchons entre les formations rocheuses du canyon de Charyn, puis reprenons la route vers Almaty. Une fois installés à l’hôtel, nous sortons nous promener en ville.",
    },
    it: {
      date: "30–31 ott",
      route: "Saty → canyon di Charyn → Almaty",
      overnight: "Almaty",
      description: "Camminiamo tra le formazioni rocciose del canyon di Charyn e ripartiamo per Almaty. Dopo esserci sistemati in hotel, usciamo per una passeggiata serale.",
    },
    ru: {
      date: "30–31 октября",
      route: "Саты → Чарынский каньон → Алматы",
      overnight: "Алматы",
      description: "После завтрака отправляемся в Чарынский каньон и гуляем среди скал. В Алматы заселяемся в отель и выходим на вечернюю прогулку по городу.",
    },
  },
  {
    day: 24,
    km: null,
    en: {
      date: "31 Oct–1 Nov",
      route: "Almaty city tour or contingency day",
      overnight: "Almaty",
      description: "If we’re on schedule, we spend the day touring Almaty. We’ve kept this day in reserve in case the journey takes up to a day longer than planned.",
      note: "We may use this day earlier in the trip for an optional visit to Jyrgalan Gorge around day 20 or 21.",
    },
    fr: {
      date: "31 octobre-1er novembre",
      route: "Visite d’Almaty ou journée de réserve",
      overnight: "Almaty",
      description: "Si le voyage s’est déroulé comme prévu, nous consacrons la journée à la visite d’Almaty. Cette journée de marge permet d’absorber un éventuel retard en route.",
      note: "Nous pouvons aussi utiliser cette journée plus tôt, vers le 20ᵉ ou le 21ᵉ jour, pour une excursion facultative dans les gorges de Jyrgalan.",
    },
    it: {
      date: "31 ott–1 nov",
      route: "Visita di Almaty o giorno di riserva",
      overnight: "Almaty",
      description: "Se siamo in orario, dedichiamo la giornata alla visita di Almaty. Abbiamo tenuto un giorno di riserva in caso di ritardi lungo il percorso.",
      note: "Possiamo anche usare questa giornata in anticipo, intorno al 20º o al 21º giorno, per un’escursione facoltativa nella gola di Jyrgalan.",
    },
    ru: {
      date: "31 октября – 1 ноября",
      route: "Алматы — экскурсия по городу или резервный день",
      overnight: "Алматы",
      description: "Если всё идёт по плану, проводим день на экскурсии по Алматы. На случай задержки в пути у нас есть один день в запасе.",
      note: "Резервный день можно использовать раньше, примерно на 20-й или 21-й день, для поездки в ущелье Джыргалан.",
    },
  },
  {
    day: 25,
    km: null,
    en: {
      date: "1–2 Nov",
      route: "Almaty hotel → Almaty Airport",
      overnight: "Departure, overnight stay not specified",
      description: "We take you from your hotel to Almaty Airport for your flight.",
    },
    fr: {
      date: "1-2 nov.",
      route: "Hôtel à Almaty → aéroport d’Almaty",
      overnight: "Départ, nuitée non spécifiée",
      description: "Nous vous conduisons de votre hôtel à l’aéroport d’Almaty pour votre vol retour.",
    },
    it: {
      date: "1–2 Nov",
      route: "Hotel ad Almaty → aeroporto di Almaty",
      overnight: "Partenza, pernottamento non specificato",
      description: "Ti accompagniamo dall’hotel all’aeroporto di Almaty per il volo di ritorno.",
    },
    ru: {
      date: "1–2 ноября",
      route: "Отель в Алматы → аэропорт Алматы",
      overnight: "Вылет, ночёвка не указана",
      description: "Отвозим вас из отеля в аэропорт Алматы к вашему рейсу.",
    },
  },
];

// The travel story keeps the original dates and hotels. The summer tour can
// start on another date, with accommodation confirmed for each group.
export function centralAsiaSummerDays(lang: "ru" | "en" | "it" | "fr") {
  const ru = lang === "ru";
  return expeditionDays.map(({ day, km, ...copy }) => {
    const stop = { day, km, ...copy[lang], date: "" };
    if (day === 1) {
      stop.description = lang === "fr" ? "Nous vous accueillons à l’aéroport de Tachkent et vous conduisons à l’hôtel. Au dîner, nous préparons le trajet du lendemain vers le Tadjikistan. La soirée est libre pour vous reposer." : lang === "it" ? "Ci incontriamo all’aeroporto di Tashkent e raggiungiamo l’hotel. A cena parliamo del tragitto di domani verso il Tagikistan. Il resto della serata è libero per riposare." : ru
        ? "Встречаемся в аэропорту Ташкента и едем в отель. За ужином обсудим завтрашний выезд в Таджикистан. Впереди длинная дорога, поэтому на первый вечер оставим время отдохнуть."
        : "We meet you at Tashkent Airport and drive to the hotel. Over dinner we’ll go over the next day’s drive to Tajikistan, then leave the evening free to rest.";
      stop.overnight = lang === "fr" ? "Hôtel à Tachkent" : lang === "it" ? "Hotel a Tashkent" : ru ? "Отель в Ташкенте" : "Hotel in Tashkent";
    }
    if (day === 2) {
      stop.description = lang === "fr" ? "Après un petit déjeuner matinal, nous entrons au Tadjikistan par le poste-frontière d’Aibek. Au-delà de Khujand, la route monte dans les monts Fan. Nous pique-niquons en chemin et arrivons à la maison d’hôtes pour le dîner." : lang === "it" ? "Facciamo colazione presto ed entriamo in Tagikistan dal valico di Aibek. Oltre Khujand la strada sale verso i monti Fann. Ci fermiamo per un picnic e arriviamo alla pensione in tempo per cena." : ru
        ? "После раннего завтрака едем через КПП «Айбек» в Таджикистан. За Худжандом дорога уходит в Фанские горы. По пути устроим пикник, а к ужину доберёмся до гостевого дома."
        : "After an early breakfast we cross into Tajikistan at Aibek. Beyond Khujand the road climbs into the Fann Mountains. We stop for a picnic and reach our guesthouse in time for dinner.";
      stop.overnight = lang === "fr" ? "Maison d’hôtes dans les monts Fan" : lang === "it" ? "Pensione sui monti Fann" : ru ? "Гостевой дом в Фанских горах" : "Guesthouse in the Fann Mountains";
    }
    if (day === 25) stop.overnight = lang === "fr" ? "Aéroport d’Almaty" : lang === "it" ? "Aeroporto di Almaty" : ru ? "Аэропорт Алматы" : "Almaty Airport";
    return stop;
  });
}

export const expeditionStages = [
  { start: 1, end: 4, ru: "Ташкент и Фанские горы", en: "Tashkent & the Fann Mountains", fr: "Tachkent et les monts Fan", it: "Tashkent e i monti Fann" },
  { start: 5, end: 10, ru: "От Самарканда до Арала", en: "Samarkand to the Aral Sea", fr: "De Samarcande à la mer d’Aral", it: "Da Samarcanda al lago d’Aral" },
  { start: 11, end: 15, ru: "Ош и горные озёра", en: "Osh & the high lakes", fr: "Osh et les lacs d’altitude", it: "Osh e i laghi d’alta quota" },
  { start: 16, end: 21, ru: "Иссык-Куль и Каракол", en: "Issyk-Kul & Karakol", fr: "Issyk-Koul et Karakol", it: "Issyk-Kul e Karakol" },
  { start: 22, end: 25, ru: "Кольсай и Алматы", en: "Kolsai & Almaty", fr: "Kolsai et Almaty", it: "Kolsai e Almaty" },
];
