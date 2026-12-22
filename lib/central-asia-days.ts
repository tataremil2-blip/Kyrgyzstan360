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
      overnight: "Hôtel Boutique City Line, Tachkent",
      description: "Nous nous rencontrons à l’aéroport de Tachkent le soir du 8 octobre. Il est à environ cinq minutes en voiture de City Line Boutique Hotel, où nous nous installons et nous nous reposons avant notre premier long trajet.",
    },
    it: {
      date: "8–9 Ott",
      route: "Arrivo a Tashkent",
      overnight: "City Line Boutique Hotel, Tashkent",
      description: "Ci incontriamo all'aeroporto di Tashkent la sera dell'8 ottobre. Si tratta di circa cinque minuti di auto al City Line Boutique Hotel, dove controlliamo e ci riposiamo prima del nostro primo lungo viaggio.",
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
      route: "Tachkent → Frontière d’Aibek → Khujand → Montagnes de Fann",
      overnight: "Famille d’accueil Dilovar, Montagnes du Fann",
      description: "Après un petit déjeuner, nous traversons le Tadjikistan à la frontière d’Aibek et traversons Khujand dans les montagnes de Fann. Nous nous arrêtons pour un pique-nique le long du chemin et nous occupons au Dilovar Homestay à temps pour le dîner.",
    },
    it: {
      date: "9-10 ott",
      route: "Tashkent → confine Aibek → Khujand → Monti Fann",
      overnight: "Dilovar Homestay, Fann Mountains",
      description: "Dopo una prima colazione, attraversiamo il Tagikistan al confine di Aibek e guidiamo attraverso Khujand nelle montagne di Fann. Ci fermiamo per un picnic lungo la strada e controlliamo a Dilovar Homestay in tempo per la cena.",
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
      route: "Fann Mountains → Sept lacs",
      overnight: "Sept lacs",
      description: "Après le petit déjeuner, nous nous dirigeons vers les sept lacs, en s’arrêtant le long des rives pour prendre la vue sur la montagne. Nous avons un pique-nique sur le chemin et atteindre notre logement le soir.",
    },
    it: {
      date: "10–11 ott",
      route: "Fann Montagne → Sette Laghi",
      overnight: "Sette Laghi",
      description: "Dopo la colazione ci dirigiamo verso i sette laghi, fermando lungo le rive per prendere le viste sulle montagne. Abbiamo un picnic sulla strada e raggiungere la nostra sistemazione di sera.",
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
      route: "Sept lacs → Samarkand",
      overnight: "Samarkand",
      description: "Après le petit déjeuner, nous passons un peu plus de temps à explorer la région autour des lacs avant de revenir en Ouzbékistan. Nous nous arrêtons pour le déjeuner le long du chemin et nous atteignons Samarkand à temps pour le dîner, l’enregistrement de l’hôtel et une promenade du soir.",
    },
    it: {
      date: "11-12 ott",
      route: "Sette laghi → Samarkand",
      overnight: "Samarcanda",
      description: "Dopo la colazione passiamo un po' di tempo ad esplorare la zona intorno ai laghi prima di attraversare nuovamente in Uzbekistan. Ci fermiamo a pranzo lungo la strada e raggiungere Samarkand in tempo per cena, check-in hotel e una passeggiata serale.",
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
      route: "Samarkand → Boukhara",
      overnight: "Boukhara",
      description: "Nous passons la matinée à explorer Samarkand après le petit déjeuner. Après le déjeuner, nous nous sommes mis en route pour Bukhara, où nous nous sommes enregistrés à l’hôtel et nous sommes partis pour une promenade du soir.",
    },
    it: {
      date: "12–13 Ott",
      route: "Samarkand → Bukhara",
      overnight: "Bukhara",
      description: "Passiamo la mattina alla scoperta di Samarkand dopo la colazione. Dopo pranzo partiamo per Bukhara, dove controlliamo in hotel e andiamo a fare una passeggiata serale.",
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
      description: "Après le petit déjeuner, nous explorons les sites de Bukhara. Nous partons pour Khiva après le déjeuner, nous embarquons à l’hôtel le soir et nous nous promenons dans la ville.",
    },
    it: {
      date: "13-14 ott",
      route: "Bukhara → Khiva",
      overnight: "Khiva",
      description: "Dopo la colazione esploriamo le attrazioni di Bukhara. Partiamo per Khiva dopo pranzo, check-in in hotel la sera e fare una passeggiata attraverso la città.",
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
      route: "Khiva → Toprak-Kala → Ayaz-Kala → Nukus",
      overnight: "Nukus",
      description: "Nous allons faire une courte promenade autour de Khiva après le petit déjeuner et partir avant le déjeuner. Nous visitons d’abord Toprak-Kala, puis nous visons à atteindre Ayaz-Kala au coucher du soleil. Nous continuons à Nukus pour le dîner, l’enregistrement de l’hôtel et une promenade en soirée.",
    },
    it: {
      date: "14-15 ott",
      route: "Khiva → Toprak-Kala → Ayaz-Kala → Nukus",
      overnight: "Nukus",
      description: "Facciamo una breve passeggiata intorno a Khiva dopo la colazione e partire prima di pranzo. Prima visitiamo Toprak-Kala, poi cerchiamo di raggiungere Ayaz-Kala al tramonto. Continuiamo a Nukus per cena, check-in hotel e una passeggiata serale.",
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
      route: "Nukus → Cimetière de navires de Muynak → Nukus",
      overnight: "Nukus",
      description: "Après le petit déjeuner à l’hôtel, nous conduisons à Muynak pour marcher parmi les bateaux sur le lit sec de la mer d’Aral. Nous avons un pique-nique avant de retourner à notre hôtel à Nukus et de faire une promenade dans la ville en soirée.",
    },
    it: {
      date: "15–16 Ott",
      route: "Nukus → Cimitero delle navi di Muynak → Nukus",
      overnight: "Nukus",
      description: "Dopo la colazione in hotel, guidiamo a Muynak per camminare tra le navi sul letto asciutto del Mare d'Aral. Abbiamo un picnic prima di tornare al nostro hotel a Nukus e fare una passeggiata serale attraverso la città.",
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
      route: "Nukus → Navoi",
      overnight: "Navoi",
      description: "Nous visitons le musée Savitsky après le petit déjeuner, puis nous partons vers Bukhara et Navoi. Nous ne prendrons la route nord en Ouzbékistan que si les conseils locaux confirment que la route est en bon état. Nous dînons et nous nous installons à notre hôtel de Navoi.",
    },
    it: {
      date: "16–17 Ott",
      route: "Nukus → Navoi",
      overnight: "Navoi",
      description: "Visitiamo il Museo Savitsky dopo la colazione, poi partiamo verso Bukhara e Navoi. Prenderemo la strada nord attraverso Uzbekistan solo se il consiglio locale conferma che la strada è in buone condizioni. Abbiamo cena e check-in al nostro hotel a Navoi.",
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
      description: "Nous partons pour Tachkent après le petit déjeuner et nous arrêtons pour le déjeuner sur le chemin. Une fois que nous sommes arrivés à notre hôtel, nous allons faire une promenade dans la capitale.",
    },
    it: {
      date: "17-18 ott",
      route: "Navoi → Tashkent",
      overnight: "Tashkent",
      description: "Partiamo per Tashkent dopo la colazione e ci fermiamo a pranzo sulla strada. Una volta che abbiamo controllato nel nostro hotel, ci dirigeremo per una passeggiata serale attraverso la capitale.",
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
      description: "Après le petit déjeuner, nous quittons Tachkent et traversons la frontière de l’Ouzbékistan au Kirghizistan. Nous arrivons à Osh le soir pour le dîner et l’enregistrement de l’hôtel.",
    },
    it: {
      date: "18-19 ottobre",
      route: "Tashkent → Osh",
      overnight: "Osh",
      description: "Dopo la colazione lasciamo Tashkent e attraversiamo il confine dall'Uzbekistan fino al Kirghizistan. Arriviamo a Osh la sera per cena e il check-in dell'hotel.",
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
      description: "Après le petit déjeuner, nous conduisons à Arslanbob pour voir les cascades et faire un pique-nique dans la forêt. Nous passons la nuit à Manas, anciennement connu sous le nom de Jalal-Abad.",
    },
    it: {
      date: "19-20 ott",
      route: "Osh → Arslanbob → Manas (Jalal-Abad)",
      overnight: "Manas (Jalal-Abad)",
      description: "Dopo la colazione guidiamo ad Arslanbob per vedere le cascate e fare un picnic nella foresta. Passiamo la notte a Manas, precedentemente conosciuta come Jalal-Abad.",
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
      description: "Nous sommes partis pour Kyzyl-Oi après le petit déjeuner. Nous nous arrêtons pour le déjeuner dans la gorge de Chychkan, puis nous traversons la vallée de Suusamyr et nous arrivons au village à temps pour le dîner.",
    },
    it: {
      date: "20–21 Ott",
      route: "Manas (Jalal-Abad) → Kyzyl-Oi",
      overnight: "Kyzyl-Oi",
      description: "Siamo partiti per Kyzyl-Oi dopo la colazione. Ci fermiamo a pranzo nella Gola di Chychkan, poi guidiamo attraverso la valle di Suusamyr e raggiungiamo il villaggio in tempo per la cena.",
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
      overnight: "NARYN",
      description: "Après le petit déjeuner, nous passons par Kalmak-Ashuu Pass à Son-Koul pour un pique-nique au bord du lac. Nous quittons le lac via le col Moldo-Ashuu et continuons à Naryn pour nous enregistrer et dîner.",
      note: "La visite de Son-Koul et des deux passages à niveau dépend du temps et des conditions routières du jour.",
    },
    it: {
      date: "21–22 Ott",
      route: "Kyzyl-Oi → Song-Kul → Naryn",
      overnight: "Naryn",
      description: "Dopo la colazione guidiamo sopra Kalmak-Ashuu Pass a Song-Kul per un picnic sul lago. Lasciamo il lago via Moldo-Ashuu Pass e continuiamo a Naryn per il check-in e cenare.",
      note: "La visita a Song-Kul e a entrambi i passaggi dipende dalle condizioni meteorologiche e stradali della giornata.",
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
      overnight: "NARYN",
      description: "Nous partons tôt et nous conduisons vers les camps de yourtes. De là, nous marchons à environ 5 km de chaque chemin jusqu’à Kel-Suu, un aller-retour de 10 km. La plupart de la promenade est simple, avec une inclinaison juste avant le lac. Ensuite, nous retournons à Naryn.",
      note: "La route vers les camps et la promenade vers le lac dépendent des conditions météorologiques et routières locales.",
    },
    it: {
      date: "22–23 ott",
      route: "Naryn → Kel-Suu → Naryn",
      overnight: "Naryn",
      description: "Partiamo presto e guidiamo ai campi di yurt. Da lì si cammina circa 5 km ogni modo per Kel-Suu, un viaggio di 10 km. La maggior parte della passeggiata è semplice, con un tratto in salita poco prima del lago. Poi torniamo a Naryn.",
      note: "La strada per i campi e la passeggiata per il lago dipendono dalle condizioni meteorologiche e stradali locali.",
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
      route: "Naryn → Canyons Ak-Sai → Kaji-Sai",
      overnight: "Kaji-Sai",
      description: "Après le petit déjeuner, nous nous dirigeons vers la rive sud d’Issyk-Koul. Nous explorons les canyons Ak-Sai et nous prenons un pique-nique au bord du lac avant de nous rendre à notre hôtel à Kaji-Sai.",
    },
    it: {
      date: "23–24 Ott",
      route: "Naryn → Canyon Ak-Sai → Kaji-Sai",
      overnight: "Kaji-Sai",
      description: "Dopo la colazione ci dirigeremo verso la riva meridionale di Issyk-Kul. Esploramo i Canyon Ak-Sai e facciamo un picnic sul lago prima di andare al nostro hotel a Kaji-Sai.",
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
      overnight: "M. Karakol",
      description: "Nous visitons le canyon de Skazka après le petit déjeuner, puis nous continuons à Barskoon pour une promenade vers la cascade. Nous nous arrêtons pour le déjeuner sur le chemin de Karakol et arrivons le soir pour le dîner et l’enregistrement de l’hôtel.",
    },
    it: {
      date: "24–25 ott",
      route: "Kaji-Sai → Skazka Canyon → Barskoon → Karakol",
      overnight: "Karakol",
      description: "Visitiamo il Canyon di Skazka dopo la colazione, poi continuiamo a Barskoon per una passeggiata alla cascata. Ci fermiamo a pranzo sulla strada per Karakol e arriviamo la sera per la cena e il check-in dell'hotel.",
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
      route: "Karakol → Jeti-Oguz → Karakol Gorges → Karakol",
      overnight: "M. Karakol",
      description: "Après le petit déjeuner, nous visitons la gorge de Jeti-Oguz et nous nous dirigeons vers la gorge de Karakol. Ici vous pouvez choisir entre une promenade et une promenade à cheval en option. Nous avons un pique-nique en plein air et retour à Karakol pour le dîner et une soirée tranquille.",
    },
    it: {
      date: "25–26 ott",
      route: "Karakol → Jeti-Oguz → Gorge Karakol → Karakol",
      overnight: "Karakol",
      description: "Dopo la colazione esploriamo la gola di Jeti-Oguz e andiamo alla gola di Karakol. Qui potete scegliere tra una passeggiata e un giro a cavallo opzionale. Abbiamo un picnic all'aperto e ritorno a Karakol per la cena e una serata tranquilla.",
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
      description: "Nous montons à Altyn-Arashan Gorge dans un véhicule équipé pour les routes de montagne. Après l’enregistrement, nous visitons les sources thermales, avec le temps d’explorer la gorge à pied et de se détendre.",
    },
    it: {
      date: "26–27 Ott",
      route: "Karakol → Altyn-Arashan",
      overnight: "Altyn-Arashan",
      description: "Ci rechiamo fino a Altyn-Arashan Gorge in un veicolo attrezzato per le strade di montagna. Dopo il check-in visitiamo le sorgenti calde, con il tempo di esplorare la gola a piedi e rilassarsi.",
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
      overnight: "M. Karakol",
      description: "Nous descendons d’Altyn-Arashan à Karakol dans le même type de véhicule de montagne que nous avons utilisé pour l’ascension.",
    },
    it: {
      date: "27–28 ott",
      route: "Altyn-Arashan → Karakol",
      overnight: "Karakol",
      description: "Partiamo da Altyn-Arashan a Karakol nello stesso tipo di veicolo di montagna che abbiamo usato per la salita.",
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
      overnight: "M. Karakol",
      description: "Nous partons tôt pour la vallée de Sary-Jaz. Si la route est ouverte et dégagée, nous continuons jusqu’aux sources thermales d’Enilchek. Sinon, nous passons la journée à explorer Sary-Jaz. Nous revenons à Karakol de toute façon.",
      note: "Même la première étape jusqu’à Sary-Jaz dépend des conditions météorologiques et routières locales.",
    },
    it: {
      date: "28–29 ott",
      route: "Karakol → Sary-Jaz → Enilchek → Karakol",
      overnight: "Karakol",
      description: "Partiamo presto per la valle di Sary-Jaz. Se la strada è aperta e chiara, continuiamo alle sorgenti calde di Enilchek. Altrimenti passiamo la giornata a esplorare Sary-Jaz. Torniamo a Karakol in entrambi i casi.",
      note: "Anche la prima tappa di Sary-Jaz dipende dalle condizioni meteorologiche e stradali locali.",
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
      route: "Karakol → Karkyra → Frontière de Kegen → Saty",
      overnight: "Saty",
      description: "Après le petit déjeuner, nous traversons la gorge de Karkyra et traversons le Kirghizistan au Kazakhstan à Kegen. Nous nous promenons à côté des lacs Kolsai avant de nous enregistrer à notre hôtel à Saty et de dîner.",
    },
    it: {
      date: "29-30 ott",
      route: "Karakol → Karkyra → confine Kegen → Saty",
      overnight: "Saty",
      description: "Dopo la colazione guidiamo attraverso Karkyra Gorge e attraversiamo dal Kirghizistan in Kazakistan a Kegen. Passeggiamo nei Laghi di Kolsai prima di entrare nel nostro hotel a Saty e cenare.",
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
      route: "Saty → Charyn Canyon → Almaty",
      overnight: "Almaty",
      description: "Après le petit déjeuner, nous nous rendons au Canyon de Charyn pour une promenade parmi les formations rocheuses. Nous continuons à Almaty, nous sommes à l’hôtel et nous allons à une promenade du soir.",
    },
    it: {
      date: "30–31 ott",
      route: "Saty → Charyn Canyon → Almaty",
      overnight: "Almaty",
      description: "Dopo la colazione guidiamo al Charyn Canyon per una passeggiata tra le formazioni rocciose. Continuiamo ad Almaty, controlliamo in hotel e andiamo a fare una passeggiata serale.",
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
      route: "Visite de la ville d’Almaty ou journée d’urgence",
      overnight: "Almaty",
      description: "Si nous sommes à l’heure, nous passons la journée à visiter Almaty. Nous avons gardé ce jour en réserve au cas où le voyage prendrait jusqu’à un jour de plus que prévu.",
      note: "Nous pouvons utiliser cette journée plus tôt dans le voyage pour une visite facultative à la gorge de Jyrgalan autour du jour 20 ou 21.",
    },
    it: {
      date: "31 ott–1 nov",
      route: "Almaty tour della città o giorno di contingenza",
      overnight: "Almaty",
      description: "Se siamo in programma, passiamo la giornata a visitare Almaty. Abbiamo tenuto questo giorno in riserva nel caso in cui il viaggio dura fino a un giorno più lungo di quanto previsto.",
      note: "Possiamo usare questo giorno prima nel viaggio per una visita facoltativa alla gola di Jyrgalan intorno al giorno 20 o 21.",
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
      route: "Hôtel Almaty → Aéroport d’Almaty",
      overnight: "Départ, nuitée non spécifiée",
      description: "Nous vous emmenons de votre hôtel à l’aéroport d’Almaty pour votre vol.",
    },
    it: {
      date: "1–2 Nov",
      route: "Hotel ad Almaty → Aeroporto di Almaty",
      overnight: "Partenza, pernottamento non specificato",
      description: "Vi portiamo dal vostro hotel all'aeroporto Almaty per il vostro volo.",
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
      stop.description = lang === "fr" ? "Nous vous rencontrons à l’aéroport de Tachkent et nous conduisons à l’hôtel. Le soir, nous allons au Tadjikistan, puis nous nous reposerons." : lang === "it" ? "Ci incontriamo all'aeroporto di Tashkent e guidiamo all'hotel. Durante la cena passeremo il giorno dopo in auto per il Tagikistan, poi lasciare la sera libero di riposare." : ru
        ? "Встречаемся в аэропорту Ташкента и едем в отель. За ужином обсудим завтрашний выезд в Таджикистан. Впереди длинная дорога, поэтому на первый вечер оставим время отдохнуть."
        : "We meet you at Tashkent Airport and drive to the hotel. Over dinner we’ll go over the next day’s drive to Tajikistan, then leave the evening free to rest.";
      stop.overnight = lang === "fr" ? "Hôtel à Tachkent" : lang === "it" ? "Hotel a Tashkent" : ru ? "Отель в Ташкенте" : "Hotel in Tashkent";
    }
    if (day === 2) {
      stop.description = lang === "fr" ? "Après un petit déjeuner, nous traversons le Tadjikistan à Aibek. Au-delà de Khujand, la route monte dans les montagnes de Fann. Nous nous arrêtons pour un pique-nique et nous atteignons notre maison d’hôtes à temps pour le dîner." : lang === "it" ? "Dopo una prima colazione, ci incrociamo nel Tagikistan ad Aibek. Oltre Khujand la strada sale nelle montagne Fann. Ci fermiamo per un picnic e raggiungiamo la nostra pensione in tempo per cena." : ru
        ? "После раннего завтрака едем через КПП «Айбек» в Таджикистан. За Худжандом дорога уходит в Фанские горы. По пути устроим пикник, а к ужину доберёмся до гостевого дома."
        : "After an early breakfast we cross into Tajikistan at Aibek. Beyond Khujand the road climbs into the Fann Mountains. We stop for a picnic and reach our guesthouse in time for dinner.";
      stop.overnight = lang === "fr" ? "Maison d’hôtes dans les montagnes Fann" : lang === "it" ? "Pensione nelle montagne Fann" : ru ? "Гостевой дом в Фанских горах" : "Guesthouse in the Fann Mountains";
    }
    if (day === 25) stop.overnight = lang === "fr" ? "Aéroport d’Almaty" : lang === "it" ? "Aeroporto di Almaty" : ru ? "Аэропорт Алматы" : "Almaty Airport";
    return stop;
  });
}

export const expeditionStages = [
  { start: 1, end: 4, ru: "Ташкент и Фанские горы", en: "Tashkent & the Fann Mountains", fr: "Tachkent et les montagnes de Fann", it: "Tashkent & le montagne Fann" },
  { start: 5, end: 10, ru: "От Самарканда до Арала", en: "Samarkand to the Aral Sea", fr: "Samarkand à la mer d’Aral", it: "Samarkand al mare d'Aral" },
  { start: 11, end: 15, ru: "Ош и горные озёра", en: "Osh & the high lakes", fr: "Osh & les lacs élevés", it: "Osh & i laghi alti" },
  { start: 16, end: 21, ru: "Иссык-Куль и Каракол", en: "Issyk-Kul & Karakol", fr: "Issyk-Koul et Karakol", it: "Issyk-Kul & Karakol" },
  { start: 22, end: 25, ru: "Кольсай и Алматы", en: "Kolsai & Almaty", fr: "Kolsai et Almaty", it: "Kolsai & Almaty" },
];
