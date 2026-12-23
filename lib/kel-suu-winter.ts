import type { Locale } from "./i18n";

export const kelSuuWinterSlug = "kel-suu-winter-expedition";
export const kelSuuWinterImages = {
  lake: "/winter/kel-suu/kel-suu-september.jpg",
  naryn: "/winter/kel-suu/naryn-february.jpg",
  boat: "/journeys/25-days/central-asia-turquoise-lake-boat.jpg",
} as const;
export const kelSuuPhotoCredit = {
  author: "Калачев Сергей",
  source: "https://commons.wikimedia.org/wiki/File:Кель-Суу_-_panoramio_(3).jpg",
  license: "CC BY 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
} as const;
export const narynPhotoCredit = {
  author: "Artelow",
  source: "https://commons.wikimedia.org/wiki/File:Нарын_районундагы_кыш.jpg",
  license: "CC0",
  licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
} as const;

export const kelSuuPhotoText = {
  ru: { lakeAlt: "Озеро Кель-Суу между скалами с заснеженными вершинами", imageNote: "Сентябрь 2013 (осень)" },
  en: { lakeAlt: "Kel-Suu Lake framed by cliffs and snow-dusted peaks", imageNote: "September 2013 (autumn)" }, fr: { lakeAlt: "Lac Kel-Suu encadré par des falaises et des sommets enneigés", imageNote: "Septembre 2013 (automne)" }, it: { lakeAlt: "Il lago Kel-Suu tra pareti di roccia e cime innevate", imageNote: "Settembre 2013 (autunno)" },
} as const;
// Add user-owned YouTube videos here when their IDs are supplied.
export const kelSuuWinterVideos: { id: string; title: { en: string; fr: string; it: string; ru: string } }[] = [];

export function kelSuuWinterCopy(lang: Locale) {
  if (lang === "fr") return {
    title: "En 4×4 jusqu’au lac gelé de Kel-Suu",
    subtitle: "Trois jours dans les montagnes du Kirghizistan. Deux véhicules tout-terrain, des sentiers enneigés et un lac encadré par des falaises spectaculaires.",
    duration: "3 jours / 2 nuits", difficulty: "Extrême", price: "à partir de 262 300 KGS (environ 3 000 $)", priceLabel: "par expédition, pas par personne",
    route: "Bichkek → Naryn → Kel-Suu → Naryn → Bichkek",
    leadTime: "Réservez au moins 14 jours à l’avance",
    permit: "Chaque participant a besoin d’un permis frontalier. Emil facture 40 € pour l’arranger en 2026-2027. Nous vous confirmerons les frais en KGS avant de commander. Contactez-le au moins deux semaines avant et demandez si le prix du tour inclut ce service. Nous organisons habituellement un permis d’un mois pour les visiteurs étrangers. L’entrée nécessite une autorisation préalable.",
    intro: "C’est une véritable expédition hors route hivernale dans les montagnes éloignées de Naryn, pas une excursion touristique standard. Voyagez avec deux véhicules 4×4, un guide anglophone, un mécanicien et un véhicule de soutien. Notre objectif est le lac gelé Kel-Suu (Kol-Suu) sous des falaises imposantes.",
    itinerary: [
      ["Jour 1 — Bichkek → Naryn", "Départ Bichkek pour Naryn, vérifiez dans vos chambres d’hôtel à l’arrivée, reposez-vous et préparez-vous pour le départ anticipé du lendemain."],
      ["Jour 2 — Naryn → Kel-Suu → Naryn", "Départ tôt avec deux véhicules tout-terrain. Découvrez les routes enneigées, les paysages montagneux accidentés et les terrains hors route exigeants, qui peuvent inclure des cours d’eau gelés. Nous prévoyons déjeuner au bord du lac sous les falaises avant de retourner à Naryn le soir pour un séjour de nuit à l’hôtel."],
      ["Jour 3 — Naryn → Bichkek", "Après le petit déjeuner, quittez Naryn et retournez à Bichkek."],
    ],
    includes: ["Deux véhicules tout-terrain, y compris un véhicule de soutien.", "Deux nuits d’hôtel à Naryn avec des petits déjeuners.", "Guide anglophone.", "Mécanicien et soutien à l’expédition."],
    clarify: "Le prix final pour votre groupe, les déjeuners, les dîners et les arrangements de permis de frontière sont confirmés lors de la réservation.",
    safety: "C’est la route la plus difficile. L’accès au lac, aux passages à niveau et à l’itinéraire dépend de la météo, de la neige, des conditions routières et de l’eau, et des permis. L’équipe évalue les conditions avant et pendant le voyage; les conditions dangereuses peuvent nécessiter un autre itinéraire ou un report. L’accès aux passages à niveau de la glace et de l’eau du lac n’est pas garanti.",
    faq: [
      ["Combien coûte l’expédition ?", "À partir de 262 300 KGS (3 000 $) pour toute l’expédition, pas par personne. Nous confirmons le prix final en fonction de la taille du groupe et des dates."],
      ["Jusqu’où dois-je réserver ?", "Au moins deux semaines avant le départ. Un permis de zone frontalière est requis et doit être approuvé avant le voyage."],
      ["Est-ce que l’accès au lac est garanti ?", "Non, c’est pas vrai. C’est une expédition hivernale lointaine et extrême; l’accès dépend des conditions réelles et des décisions de sécurité de l’équipe."],
    ],
    context: "Je voudrais réserver l’expédition d’hiver Bichkek–Naryn–Kel-Suu de 3 jours. Veuillez confirmer les dates, la taille du groupe, le prix final et les modalités de permis à la frontière.",
    ...kelSuuPhotoText.fr,
  };
  if (lang === "it") return {
    title: "Spedizione invernale in 4×4 al lago ghiacciato Kel-Suu",
    subtitle: "Tre giorni sulle montagne del Kirghizistan. Con due fuoristrada seguiremo le piste innevate d’alta quota verso il lago, racchiuso fra pareti di roccia a picco.",
    duration: "3 giorni / 2 notti",
    difficulty: "Estrema",
    price: "da 262.300 KGS (circa 3.000 USD)",
    priceLabel: "per l’intera spedizione",
    route: "Bishkek → Naryn → Kel-Suu → Naryn → Bishkek",
    leadTime: "Prenota con almeno 14 giorni di anticipo",
    permit: "Ogni partecipante deve avere un permesso per la zona di frontiera. Nel 2026 e 2027 il servizio di Emil per ottenerlo costa 40 €. Prima di richiederlo ti confermeremo l’importo in som kirghisi. Scrivi a Emil almeno due settimane prima della partenza e chiedi se il servizio è incluso nel prezzo del tour. Per i visitatori stranieri di solito richiediamo un permesso valido un mese. Si può entrare nella zona solo dopo aver ottenuto l’autorizzazione.",
    intro: "Questa spedizione ci porta sulle piste più isolate della regione di Naryn. Viaggiamo con due fuoristrada, uno dei quali di supporto, insieme a una guida che parla inglese e a un meccanico. La nostra meta è il lago ghiacciato Kel-Suu, chiamato anche Kol-Suu, ai piedi di alte pareti rocciose.",
    itinerary: [
      ["Giorno 1 · Bishkek → Naryn", "Lasciamo Bishkek in direzione di Naryn. All’arrivo ci sistemiamo in albergo, ci riposiamo e ci prepariamo a partire presto la mattina successiva."],
      ["Giorno 2 · Naryn → Kel-Suu → Naryn", "Partiamo di buon’ora con i due fuoristrada. Saliamo lungo strade innevate e affrontiamo tratti impegnativi in alta montagna, dove potremmo trovare anche torrenti ghiacciati. Se le condizioni lo permettono, pranzeremo in riva al lago sotto le pareti di roccia. In serata torniamo a Naryn per la seconda notte in albergo."],
      ["Giorno 3 · Naryn → Bishkek", "Dopo colazione lasciamo Naryn e rientriamo a Bishkek."],
    ],
    includes: ["Due fuoristrada, di cui uno di supporto.", "Due notti in albergo a Naryn con colazione.", "Guida di lingua inglese.", "Meccanico e assistenza durante la spedizione."],
    clarify: "Alla prenotazione confermeremo il prezzo per il tuo gruppo e concorderemo i dettagli dei pranzi, delle cene e delle pratiche per il permesso di frontiera.",
    safety: "Il percorso è estremo. La possibilità di raggiungere il lago e superare i guadi dipende dal meteo, dalla neve, dallo stato delle strade e dei corsi d’acqua e dai permessi. La squadra valuta le condizioni sia prima della partenza sia durante il viaggio. Se il percorso non è sicuro, potremmo cambiare itinerario o rinviare la spedizione. Non possiamo garantire l’accesso alla superficie ghiacciata del lago né l’attraversamento dei corsi d’acqua.",
    faq: [
      ["Quanto costa la spedizione?", "Il prezzo parte da 262.300 KGS (circa 3.000 USD) per tutto il gruppo. Confermeremo il totale in base al numero di partecipanti e alle date."],
      ["Con quanto anticipo devo prenotare?", "Almeno due settimane prima della partenza. Il permesso per la zona di frontiera deve essere approvato prima del viaggio."],
      ["È garantito l’arrivo al lago?", "No. In queste montagne isolate l’accesso invernale dipende dalle condizioni che troveremo e dalle decisioni della squadra per la sicurezza del gruppo."],
    ],
    context: "Vorrei prenotare la spedizione invernale di tre giorni da Bishkek a Kel-Suu via Naryn. Potete confermarmi le date, il numero di partecipanti, il prezzo finale e le modalità per ottenere il permesso di frontiera?",
    ...kelSuuPhotoText.it,
  };
  if (lang === "ru") return {
    title: "Зимняя экспедиция на замёрзшее озеро Кель-Суу",
    subtitle: "Три дня в горах Кыргызстана. Два внедорожника, заснеженный высокогорный маршрут и озеро среди отвесных скал.",
    duration: "3 дня / 2 ночи", difficulty: "Экстремальный", price: "от 262 300 KGS (≈ $3,000)", priceLabel: "за экспедицию, не за человека",
    route: "Бишкек → Нарын → Кель-Суу → Нарын → Бишкек",
    leadTime: "Бронирование минимум за 14 дней",
    permit: "Каждому участнику нужен погранпропуск. В 2026–2027 годах оформление через Эмиля стоит 40 €. До заказа мы подтвердим сумму в сомах. Обратитесь минимум за две недели и уточните, входит ли оформление в стоимость тура. Для иностранных граждан пропуск обычно оформляем на месяц. Въезд возможен только после получения разрешения.",
    intro: "Это не обычная зимняя экскурсия, а настоящая внедорожная экспедиция в удалённые горы Нарынской области. Едем в составе двух машин с англоязычным гидом, механиком и машиной сопровождения. Главная цель — увидеть замёрзшее озеро Кель-Суу между высокими скалами.",
    itinerary: [
      ["День 1 — Бишкек → Нарын", "Выезжаем из Бишкека в Нарын. По прибытии размещаемся в номерах отеля, отдыхаем и готовимся к раннему выезду следующего дня."],
      ["День 2 — Нарын → Кель-Суу → Нарын", "Ранним утром отправляемся к озеру на двух внедорожниках. Нас ждут заснеженные дороги, суровые высокогорные пейзажи и сложные участки бездорожья, включая возможные замёрзшие речки. У озера планируем обед среди высоких скал. Вечером возвращаемся в Нарын и ночуем в отеле."],
      ["День 3 — Нарын → Бишкек", "После завтрака выезжаем из Нарына и возвращаемся в Бишкек."],
    ],
    includes: ["Два внедорожника, включая машину сопровождения.", "Две ночи в отелях Нарына на базе завтрака.", "Англоязычный гид.", "Механик и сопровождение экспедиции."],
    clarify: "Точную стоимость под состав группы, обеды, ужины и оформление погранпропуска согласуем при бронировании.",
    safety: "Экстремальный маршрут. Доступность озера, переезды и программа зависят от погоды, снежной обстановки, состояния дорог, водных препятствий и разрешений. Команда оценивает условия перед выездом и по пути; при небезопасной обстановке маршрут меняется или поездка переносится. Выход на лёд озера и пересечение водных препятствий не гарантируются.",
    faq: [
      ["Сколько стоит тур?", "От 262 300 KGS (≈ $3,000) за всю экспедицию, а не за каждого участника. Итоговая цена согласуется после уточнения состава группы и даты."],
      ["За сколько дней бронировать?", "Минимум за две недели до выезда. Нужен пограничный пропуск; разрешение должно быть получено до отправления."],
      ["Гарантирован ли выезд к озеру?", "Нет. Это экстремальная поездка в удалённые горы; маршрут зависит от фактических условий и решений команды по безопасности."],
    ],
    context: "Хочу забронировать зимнюю 3-дневную экспедицию Бишкек — Нарын — Кель-Суу. Уточните даты, состав группы, стоимость и пограничный пропуск.",
    ...kelSuuPhotoText.ru,
  };
  return {
    title: "A 3-day winter expedition to Kel-Suu Lake",
    subtitle: "Travel from Bishkek to Naryn and head into the mountains in two 4×4s. Our goal is to see the frozen lake between the sheer cliffs of southern Kyrgyzstan.",
    duration: "3 days / 2 nights", difficulty: "Extreme", price: "from 262 300 KGS (≈ $3,000)", priceLabel: "per expedition, not per person",
    route: "Bishkek → Naryn → Kel-Suu → Naryn → Bishkek",
    leadTime: "Book at least 14 days in advance",
    permit: "Every participant needs a border permit. Emil charges €40 to arrange it in 2026–2027. We’ll confirm the fee in KGS before you order. Contact him at least two weeks ahead and ask whether the tour price includes this service. We usually arrange a one-month permit for foreign visitors. Entry requires prior approval.",
    intro: "Kel-Suu, also spelled Kol-Suu, fills a narrow gap between rock walls near the Chinese border. The water level changes from season to season. In winter, the biggest question is how far the snow will let us travel. Both nights are in Naryn, so we can devote the full second day to the lake and the return journey.",
    itinerary: [
      ["Day 1 — Bishkek → Naryn", "We drive from Bishkek to Naryn and check into our hotel. The evening is free to rest and get your warm layers and day bag ready for an early start."],
      ["Day 2 — Naryn → Kel-Suu → Naryn", "We leave early in two vehicles with an English-speaking guide and a mechanic. Beyond Naryn the drive takes us onto snow-covered tracks where we may encounter frozen streams. If we reach the lake, we plan to stop for lunch beneath the cliffs. We aim to be back in Naryn for the evening."],
      ["Day 3 — Naryn → Bishkek", "After breakfast at the hotel we drive back to Bishkek. If you have a flight that evening, tell us the departure time before you book so we can discuss the connection."],
    ],
    includes: ["Two off-road vehicles, including a support vehicle.", "Two hotel nights in Naryn with breakfasts.", "English-speaking guide.", "Mechanic and expedition support."],
    clarify: "Final pricing for your group, lunches, dinners and border-permit arrangements are confirmed when booking.",
    safety: "We rate this route as extreme because of the remote tracks, snow and possible stream crossings. The team checks the weather, roads and water conditions before departure and again along the way. We may turn back, change the route or postpone the trip. We cannot guarantee a crossing or access to the lake or its ice.",
    faq: [
      ["Can we walk on the frozen lake or take a boat?", "Plan to see Kel-Suu from the shore if the approach is open. A frozen surface alone does not mean the ice is safe to walk on. The boat photo shows the warmer months. There are no boat trips on this winter itinerary."],
      ["Do we sleep in a yurt near Kel-Suu?", "Both nights are in a hotel in Naryn, with breakfast included. We make the trip towards the lake and back in a single day."],
      ["Why do we need two 4×4s?", "One vehicle provides support for the other on the remote section beyond Naryn. A mechanic travels with us, and the starting price covers both vehicles."],
      ["Does everyone need a border permit?", "Yes, each traveller needs approval. Please contact Emil at least 14 days ahead so we can confirm the arrangements and costs for your group."],
      ["How much does the winter expedition cost?", "The price starts at 262 300 KGS (≈ $3,000) for the whole group. Send your dates and group size for a quote that spells out which meals and permit fees are covered."],
    ],
    context: "I would like to book the 3-day Bishkek–Naryn–Kel-Suu winter expedition. Please confirm dates, group size, final price and border permit arrangements.",
    ...kelSuuPhotoText.en,
  };
}
