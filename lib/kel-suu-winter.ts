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
    title: "Trois jours en 4×4 vers le lac Kel-Suu en hiver",
    subtitle: "Nous partons de Bichkek pour Naryn, puis nous prenons la piste de montagne avec deux 4×4 pour tenter de rejoindre le lac gelé, au pied des falaises du sud du Kirghizistan.",
    duration: "3 jours / 2 nuits", difficulty: "Extrême", price: "à partir de 262 300 KGS (environ 3 000 $)", priceLabel: "pour tout le groupe",
    route: "Bichkek → Naryn → Kel-Suu → Naryn → Bichkek",
    leadTime: "Réservez au moins 14 jours à l’avance",
    permit: "Chaque voyageur doit obtenir un permis d’accès à la zone frontalière avant le départ. En 2026 et 2027, Emil facture 40 € pour les démarches. Nous vous confirmons le montant en soms kirghiz avant toute demande. Contactez Emil au moins deux semaines à l’avance pour vérifier si le devis inclut ce service. Pour les visiteurs étrangers, nous demandons généralement un permis valable un mois.",
    intro: "Près de la frontière chinoise, le lac Kel-Suu, aussi appelé Kol-Suu, se faufile entre deux parois rocheuses. Son niveau varie au fil des saisons. En hiver, c’est l’enneigement qui détermine jusqu’où nous pouvons avancer. En passant les deux nuits à Naryn, nous gardons toute la deuxième journée pour faire l’aller-retour vers le lac.",
    itinerary: [
      ["Jour 1 · De Bichkek à Naryn", "Nous quittons Bichkek pour Naryn et nous nous installons à l’hôtel. Vous avez la soirée pour vous reposer et préparer votre sac à dos et vos vêtements chauds. Demain, nous partons tôt."],
      ["Jour 2 · De Naryn au lac Kel-Suu et retour", "Nous prenons la route de bonne heure à bord de deux 4×4 avec un guide anglophone et un mécanicien. Au-delà de Naryn, la piste enneigée peut couper des ruisseaux gelés. Les véhicules s’arrêtent au dernier point autorisé. Le guide décide ensuite si nous pouvons poursuivre à pied selon la neige et les conditions d’accès. Si nous atteignons le lac, nous prévoyons de déjeuner au pied des falaises. Nous comptons rentrer à Naryn dans la soirée."],
      ["Jour 3 · De Naryn à Bichkek", "Après le petit déjeuner à l’hôtel, nous reprenons la route de Bichkek. Si vous envisagez de prendre l’avion le soir même, indiquez-nous l’heure du vol avant de réserver pour que nous puissions vérifier ensemble si vous aurez assez de temps."],
    ],
    includes: ["Deux 4×4, dont un véhicule d’assistance.", "Deux nuits à l’hôtel à Naryn avec petits déjeuners.", "Un guide anglophone.", "Un mécanicien et une assistance tout au long de l’expédition."],
    clarify: "À la réservation, nous confirmons le tarif pour votre groupe et précisons les modalités des déjeuners, des dîners et de la demande de permis.",
    safety: "Nous classons cet itinéraire en difficulté extrême en raison de l’isolement des pistes, de la neige et des éventuels passages à gué. Avant le départ et en chemin, nous vérifions la météo, l’état des pistes et le niveau des cours d’eau. Nous pouvons faire demi-tour, changer de parcours ou reporter le voyage. Le franchissement des gués, l’accès au lac et la marche sur la glace ne sont jamais garantis.",
    faq: [
      ["Peut-on marcher sur le lac gelé ou faire un tour en bateau ?", "Si la piste est praticable, nous prévoyons d’admirer Kel-Suu depuis la rive. Même si le lac semble gelé, la glace peut être trop fragile pour marcher dessus. La photo du bateau date de la belle saison. Aucune sortie en bateau n’est prévue en hiver."],
      ["Dort-on en yourte près du lac ?", "Nous passons les deux nuits à l’hôtel à Naryn, petit déjeuner compris. L’aller-retour vers le lac se fait dans la journée."],
      ["Pourquoi partir avec deux 4×4 ?", "Sur les pistes isolées au-delà de Naryn, l’un des véhicules peut prêter assistance à l’autre. Un mécanicien nous accompagne. Le tarif de départ couvre les deux véhicules."],
      ["Faut-il un permis pour chaque participant ?", "Oui. Chaque personne doit obtenir une autorisation. Écrivez à Emil au moins 14 jours à l’avance pour connaître les démarches et les frais à prévoir pour votre groupe."],
      ["Combien coûte l’expédition en hiver ?", "Le tarif débute à 262 300 KGS (environ 3 000 $) pour tout le groupe. Envoyez-nous vos dates et le nombre de participants pour recevoir un devis précisant les repas et les frais de permis inclus."],
    ],
    context: "Je souhaite faire l’expédition hivernale de trois jours de Bichkek au lac Kel-Suu via Naryn. Pouvez-vous me confirmer les disponibilités, le tarif pour mon groupe et les démarches pour les permis d’accès à la zone frontalière ?",
    ...kelSuuPhotoText.fr,
  };
  if (lang === "it") return {
    title: "Lago Kel-Suu in inverno, tre giorni in 4×4",
    subtitle: "Da Bishkek raggiungiamo Naryn e proseguiamo in montagna con due fuoristrada. La nostra meta è il lago ghiacciato, stretto fra le pareti di roccia a picco nel sud del Kirghizistan.",
    duration: "3 giorni / 2 notti",
    difficulty: "Estrema",
    price: "da 262.300 KGS (circa 3.000 USD)",
    priceLabel: "per l’intera spedizione",
    route: "Bishkek → Naryn → Kel-Suu → Naryn → Bishkek",
    leadTime: "Prenota con almeno 14 giorni di anticipo",
    permit: "Ogni partecipante deve ottenere il permesso di accesso alla zona di frontiera prima della partenza. Nel 2026 e nel 2027 Emil chiede 40 € per occuparsi della pratica. Ti confermiamo l’importo in som kirghisi prima di procedere. Scrivi a Emil almeno due settimane prima per verificare se il preventivo include il servizio. Per i viaggiatori stranieri di solito richiediamo un permesso valido un mese.",
    intro: "Vicino al confine con la Cina, il lago Kel-Suu, chiamato anche Kol-Suu, si insinua tra due pareti di roccia. Il livello dell’acqua varia con le stagioni. In inverno è la neve a decidere fin dove possiamo arrivare. Dormendo entrambe le notti a Naryn, abbiamo a disposizione tutto il secondo giorno per l’andata e il ritorno.",
    itinerary: [
      ["Giorno 1 · Da Bishkek a Naryn", "Lasciamo Bishkek e raggiungiamo l’albergo a Naryn. Hai la serata libera per riposarti e preparare lo zaino e gli indumenti caldi per la partenza di prima mattina."],
      ["Giorno 2 · Da Naryn al lago Kel-Suu e ritorno", "Partiamo presto con due fuoristrada, una guida che parla inglese e un meccanico. Oltre Naryn ci aspettano piste innevate lungo le quali potremmo incontrare torrenti ghiacciati. Lasciamo i veicoli all’ultimo punto consentito. In base alla neve e alle condizioni di accesso, la guida valuta se proseguire a piedi. Se arriviamo al lago, prevediamo una sosta per il pranzo ai piedi delle pareti rocciose. Contiamo di rientrare a Naryn in serata."],
      ["Giorno 3 · Da Naryn a Bishkek", "Dopo colazione in albergo riprendiamo la strada per Bishkek. Se pensi di prendere un volo la sera stessa, comunicaci l’orario prima di prenotare. Valuteremo insieme se avrai abbastanza tempo per raggiungere l’aeroporto."],
    ],
    includes: ["Due fuoristrada, di cui uno di supporto.", "Due notti in albergo a Naryn con prima colazione.", "Una guida che parla inglese.", "Un meccanico e assistenza durante la spedizione."],
    clarify: "Alla prenotazione ti confermiamo il prezzo per il gruppo e concordiamo i dettagli dei pranzi, delle cene e delle pratiche per i permessi.",
    safety: "Consideriamo il percorso di difficoltà estrema per le piste isolate, la neve e i possibili guadi. Controlliamo il meteo, lo stato delle strade e le condizioni dei corsi d’acqua prima di partire e durante il tragitto. Potremmo dover tornare indietro, cambiare itinerario o rinviare il viaggio. Non possiamo garantire di superare i guadi, raggiungere il lago o camminare sul ghiaccio.",
    faq: [
      ["Si può camminare sul lago ghiacciato o fare un giro in barca?", "Se la pista è percorribile, il programma prevede di ammirare Kel-Suu dalla riva. Anche quando il lago sembra gelato, il ghiaccio può essere troppo sottile per camminarci sopra. La foto della barca è stata scattata nella bella stagione. In inverno non sono previste uscite in barca."],
      ["Si dorme in una yurta vicino al lago?", "Passiamo entrambe le notti in albergo a Naryn, con colazione inclusa. Dedichiamo una giornata all’andata e al ritorno dal lago."],
      ["Perché servono due fuoristrada?", "Sulle piste isolate oltre Naryn un mezzo può prestare assistenza all’altro. Viaggia con noi anche un meccanico. Il prezzo di partenza copre entrambi i veicoli."],
      ["Ogni partecipante deve avere il permesso di frontiera?", "Sì, occorre un’autorizzazione per ciascun viaggiatore. Contatta Emil almeno 14 giorni prima della partenza per definire le pratiche e i costi per il tuo gruppo."],
      ["Quanto costa la spedizione invernale?", "Si parte da 262.300 KGS (circa 3.000 USD) per tutto il gruppo. Inviaci le date e il numero di partecipanti. Nel preventivo ti indicheremo quali pasti e quali spese per i permessi sono inclusi."],
    ],
    context: "Mi interessa la spedizione invernale di tre giorni da Bishkek a Kel-Suu via Naryn. Potete confermarmi le date disponibili, il prezzo per il mio gruppo e le modalità per ottenere i permessi di frontiera?",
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
      ["День 2 — Нарын → Кель-Суу → Нарын", "Ранним утром отправляемся к озеру на двух внедорожниках. Нас ждут заснеженные дороги, суровые высокогорные пейзажи и сложные участки бездорожья, включая возможные замёрзшие речки. Машины оставляем там, где заканчивается разрешённый проезд. Гид оценит состояние снега и уточнит, можно ли пройти дальше пешком. Если доберёмся до озера, пообедаем у скал. Вечером возвращаемся в Нарын и ночуем в отеле."],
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
      ["Day 2 — Naryn → Kel-Suu → Naryn", "We leave early in two vehicles with an English-speaking guide and a mechanic. Beyond Naryn the drive takes us onto snow-covered tracks where we may encounter frozen streams. We leave the vehicles at the last permitted stop. The guide checks snow and access conditions before deciding whether to continue on foot. If we reach the lake, we plan to stop for lunch beneath the cliffs. We aim to be back in Naryn for the evening."],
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
