import type { Locale } from "./i18n";

export const enilchekWinterSlug = "enilchek-winter-expedition";
export const enilchekWinterPhotos = [
  { image: "/winter/enilchek/enilchek-photo-1.jpg", source: "https://commons.wikimedia.org/wiki/File:K160462_Juergen_Groesel_Kirgisistan_2016.jpg", caption: { en: "The former mining settlement, September 2016", fr: "L’ancien établissement minier, septembre 2016", it: "L’ex villaggio minerario di Enilchek, settembre 2016", ru: "Бывший шахтёрский посёлок, сентябрь 2016" } },
  { image: "/winter/enilchek/enilchek-photo-2.jpg", source: "https://commons.wikimedia.org/wiki/File:K160483_Juergen_Groesel_Kirgisistan_2016.jpg", caption: { en: "The valley around Enilchek, September 2016", fr: "La vallée autour d’Enilchek, septembre 2016", it: "La valle intorno a Enilchek, settembre 2016", ru: "Долина вокруг Энильчека, сентябрь 2016" } },
] as const;
export const enilchekWinterImage = enilchekWinterPhotos[0].image;
export const enilchekPhotoCredit = { author: "Jürgen Grösel", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: enilchekWinterPhotos[0].source };


export function enilchekWinterCopy(lang: Locale) {
  if (lang === "fr") return {
    title: "Enilchek en hiver, une ville fantôme en 4×4",
    subtitle: "Trois jours en véhicule hors route : les canyons de la côte sud d’Issyk-Koul, Karakol, le col de Chong-Ashuu, la vallée de Sary-Jaz et l’ancienne colonie minière d’Enilchek.",
    duration: "3 jours / 2 nuits",
    price: "à partir de 104 900 KGS (environ 1 200 $)",
    priceLabel: "par expédition (pas par personne)",
    priceNote: "Le prix final est confirmé une fois que vos dates et la taille du groupe sont convenues.",
    route: "Bichkek → Karakol → Enilchek → Karakol → Bichkek",
    difficulty: "Route de montagne d’hiver",
    leadTime: "Réservez au moins 14 jours à l’avance",
    intro: "Découvrez un autre côté de l’hiver Kirghizistan, des canyons rouges d’Issyk-Koul aux montagnes accidentées de Sary-Jaz. Enilchek (engilchek, inylchek) est une ancienne colonie minière connue pour ses bâtiments de l’ère soviétique et son environnement montagneux désaffectés. Apprenez-en davantage sur l’histoire de la région, respectez les résidents locaux et profitez des sources thermales naturelles lorsque les conditions le permettent.",
    itinerary: [
      ["Jour 1 — Bichkek → Karakol", "Départ Bichkek le long de la rive sud d’Issyk-Koul. Visitez le canyon Ak-Sai et le canyon Skazka (Tale Fairy) pour des promenades dans le paysage hivernal. Arrivée à Karakol le soir, vous pourrez vous installer à votre hôtel et vous reposer."],
      ["Jour 2 — Karakol → Enilchek → Karakol", "Départ tôt sur le col Chong-Ashuu et la vallée de Sary-Jaz vers Enilchek. Explorez l’ancien établissement minier à partir de zones sûres et accessibles, voyez l’extérieur de l’adit minier à eau chaude et visitez les sources thermales naturelles si les conditions sont sûres. Profitez d’un goûter avant de retourner à Karakol pour votre deuxième nuit d’hôtel."],
      ["Jour 3 — Karakol → Bichkek", "Après le petit déjeuner, voyagez le long de la rive nord d’Issyk-Koul. Arrêt pour une promenade dans la forêt enneigée de la gorge de Semenov, déjeuner à Cholpon-Ata et retour à Bichkek le soir."],
    ],
    includes: ["Transferts de véhicules tout au long de l’itinéraire.", "Guide d’accompagnement.", "Deux nuits d’hôtel à Karakol avec des petits déjeuners."],
    clarify: "Les autres frais et arrangements, y compris le permis de zone frontalière, les déjeuners, les dîners et les services supplémentaires, sont confirmés lors de la réservation.",
    permit: "Vous avez besoin d’un permis pour Enilchek. Contactez Emil au moins deux semaines avant le départ. Nous organisons habituellement un permis d’un mois pour les visiteurs étrangers. Le voyage peut se faire une fois le permis approuvé.",
    safety: "Cette route montagneuse d’hiver est tributaire de la neige, du temps, des conditions de passage et de route, et de l’accès aux zones frontalières. Les bâtiments désaffectés et l’adit minier à eau chaude sont vus dans des zones sûres; l’entrée dans des structures instables et les travaux miniers ne sont pas inclus. La baignade à source chaude est soumise à des conditions de sécurité. L’itinéraire peut changer ou le voyage peut être reporté si nécessaire.",
    faq: [
      ["Un permis frontalier est-il requis ?", "Oui. Les modalités et le calendrier des permis sont confirmés lors de la réservation; demandez votre voyage au moins 14 jours à l’avance."],
      ["Combien coûte le voyage ?", "De 104 900 KGS (soit 1 200 $) pour toute l’expédition, pas par personne. Nous confirmons le prix final en fonction des dates et de la taille de votre groupe."],
      ["L’accès hivernal à Enilchek est-il garanti ?", "Non, c’est pas vrai. L’accès dépend des permis, des conditions météorologiques et des routes de montagne; l’itinéraire peut changer si les conditions sont dangereuses."],
    ],
    context: "Je voudrais l’expédition d’hiver Bichkek–Karakol–Enilchek de trois jours. Veuillez confirmer les prix, les dates et les modalités de permis à la frontière.",
    imageAlt: "Photographie de l’ancienne colonie minière d’Enilchek en automne",
    imageNote: "Photographies documentaires d’Enilchek, septembre 2016; pas de photos d’hiver.",
  };
  if (lang === "it") return {
    title: "Spedizione invernale in 4×4 a Enilchek",
    subtitle: "Tre giorni in fuoristrada dai canyon sulla sponda sud dell’Issyk-Kul al vecchio villaggio minerario di Enilchek, passando per Karakol, il passo innevato di Chong-Ashuu e la valle del Sary-Jaz.",
    duration: "3 giorni / 2 notti",
    price: "da 104.900 KGS (circa 1.200 USD)",
    priceLabel: "per l’intera spedizione",
    priceNote: "Confermeremo il prezzo finale in base alle date e al numero di partecipanti.",
    route: "Bishkek → Karakol → Enilchek → Karakol → Bishkek",
    difficulty: "Itinerario invernale di montagna",
    leadTime: "Prenota con almeno 14 giorni di anticipo",
    intro: "Dai canyon rossi dell’Issyk-Kul alle montagne del Sary-Jaz, il paesaggio invernale del Kirghizistan cambia a ogni tappa. Fra queste valli sorge Enilchek, che sulle mappe puoi trovare anche come Engilchek o Inylchek. Gli edifici abbandonati di epoca sovietica raccontano il passato minerario del villaggio. Lo visiteremo nel rispetto di chi ci vive ancora e, se le condizioni lo permetteranno, faremo un bagno nelle sorgenti calde naturali.",
    itinerary: [
      ["Giorno 1 · Bishkek → Karakol", "Partiamo da Bishkek e seguiamo la sponda meridionale dell’Issyk-Kul. Ci fermiamo a camminare nei canyon di Ak-Sai e Skazka, il «canyon delle fiabe». In serata arriviamo a Karakol, ci sistemiamo in albergo e ci riposiamo."],
      ["Giorno 2 · Karakol → Enilchek → Karakol", "Partiamo presto per attraversare il passo Chong-Ashuu e la valle del Sary-Jaz. A Enilchek osserviamo gli edifici abbandonati e l’imbocco della galleria da cui sgorga acqua calda, restando all’esterno in zone sicure. Se le condizioni lo consentono, visitiamo le sorgenti naturali. Dopo uno spuntino rientriamo a Karakol per la seconda notte in albergo."],
      ["Giorno 3 · Karakol → Bishkek", "Dopo colazione ripartiamo lungo la riva nord dell’Issyk-Kul. Passeggiamo nel bosco innevato della gola di Semyonovka e pranziamo a Cholpon-Ata. In serata rientriamo a Bishkek."],
    ],
    includes: ["Trasferimenti in fuoristrada lungo tutto l’itinerario.", "Accompagnamento di una guida.", "Due notti in albergo a Karakol con colazione."],
    clarify: "Alla prenotazione concorderemo le altre spese e i servizi, comprese le pratiche per il permesso di frontiera, i pranzi, le cene e le eventuali attività aggiuntive.",
    permit: "Per entrare nella zona di frontiera di Enilchek serve un permesso. Scrivi a Emil almeno due settimane prima della partenza. Per i visitatori stranieri di solito richiediamo un permesso valido un mese. Partiremo solo dopo aver ottenuto l’autorizzazione.",
    safety: "Lungo queste strade di montagna isolate il percorso dipende dalla neve, dal meteo, dalla percorribilità del passo e dall’accesso alla zona di frontiera. Osserveremo gli edifici e la galleria soltanto da punti sicuri, senza entrare nelle strutture pericolanti o nelle miniere. Faremo il bagno nelle sorgenti solo se sarà sicuro. Se necessario cambieremo percorso o rinvieremo la partenza.",
    faq: [
      ["Serve un permesso per la zona di frontiera?", "Sì. Invia la richiesta almeno 14 giorni prima della partenza. Alla prenotazione confermeremo tempi e modalità per ottenere il permesso."],
      ["Quanto costa il viaggio?", "Il prezzo parte da 104.900 KGS (circa 1.200 USD) per tutto il gruppo. L’importo finale dipende dalle date e dal numero di partecipanti."],
      ["È sempre possibile raggiungere Enilchek in inverno?", "No. L’accesso dipende dai permessi, dal meteo e dalle condizioni della strada di montagna. Se il tragitto non è sicuro, cambieremo itinerario."],
    ],
    context: "Mi interessa la spedizione invernale di tre giorni da Bishkek a Enilchek via Karakol. Potete confermarmi il prezzo, le date disponibili e le modalità per ottenere il permesso di frontiera?",
    imageAlt: "Il vecchio villaggio minerario di Enilchek in autunno",
    imageNote: "Le foto mostrano Enilchek in autunno, nel settembre 2016. In inverno il paesaggio cambia.",
  };
  if (lang === "ru") return {
    title: "Зимняя экспедиция в заброшенный город Энильчек",
    subtitle: "Три дня на внедорожнике: каньоны южного берега Иссык-Куля, Каракол, заснеженный перевал Чон-Ашуу, долина Сары-Джаз и бывший шахтёрский посёлок Энильчек.",
    duration: "3 дня / 2 ночи",
    price: "от 104 900 KGS (≈ $1,200)",
    priceLabel: "за всю экспедицию",
    priceNote: "Итоговая стоимость уточняется после согласования дат и состава группы.",
    route: "Бишкек → Каракол → Энильчек → Каракол → Бишкек",
    difficulty: "Зимний горный маршрут",
    leadTime: "Бронирование минимум за 14 дней",
    intro: "Увидеть другую сторону зимнего Кыргызстана: от красных каньонов Иссык-Куля до суровых гор Сары-Джаза. Энильчек (Энилчек, Иныльчек) — бывший шахтёрский посёлок с заброшенными советскими зданиями, окружённый горными долинами. Здесь мы знакомимся с историей места, уважаем местных жителей и наслаждаемся природными горячими источниками при подходящих условиях.",
    itinerary: [
      ["День 1 — Бишкек → Каракол", "Выезжаем из Бишкека вдоль южного берега Иссык-Куля. Посещаем каньоны Ак-Сай и Сказка, гуляем среди зимних пейзажей. Вечером приезжаем в Каракол, заселяемся в отель и отдыхаем."],
      ["День 2 — Каракол → Энильчек → Каракол", "Ранним утром отправляемся через перевал Чон-Ашуу и долину Сары-Джаз к бывшему шахтёрскому посёлку Энильчек. Осматриваем заброшенные здания с безопасных доступных участков, знакомимся с горячей штольней снаружи и посещаем природные горячие источники при безопасных условиях. Перекусываем и возвращаемся в Каракол на вторую ночь."],
      ["День 3 — Каракол → Бишкек", "После завтрака отправляемся по северному берегу Иссык-Куля. Заезжаем в Семёновское ущелье, гуляем по зимнему лесу, обедаем в Чолпон-Ате и вечером возвращаемся в Бишкек."],
    ],
    includes: ["Трансфер на внедорожнике по маршруту.", "Сопровождение гида.", "Две ночи в отеле в Караколе с завтраками."],
    clarify: "Остальные расходы и условия, включая оформление пограничного пропуска, обеды, ужины и дополнительные услуги, согласуем при бронировании.",
    permit: "Для поездки в Энильчек нужен погранпропуск. Напишите Эмилю минимум за две недели до выезда. Для иностранных граждан пропуск обычно оформляем на месяц. Отправляемся после получения разрешения.",
    safety: "Маршрут проходит через удалённые горы и зависит от снега, погоды, состояния перевала, дороги и доступа в пограничную зону. Осмотр заброшенных зданий и горячей штольни проводится с безопасной территории; вход в аварийные сооружения и шахтные выработки не входит в программу. Купание в источниках возможно только при подходящих условиях. При необходимости маршрут меняется или поездка переносится.",
    faq: [
      ["Нужен ли погранпропуск?", "Да. Оформление и сроки согласуем при бронировании; заявку оставляйте минимум за 14 дней."],
      ["Сколько стоит поездка?", "От 104 900 KGS (≈ $1,200) за всю экспедицию, не за человека. Итоговую стоимость уточняем по датам и составу группы."],
      ["Гарантирован ли выезд в Энильчек зимой?", "Нет. Доступ зависит от разрешений, погоды и состояния горной дороги; при небезопасных условиях маршрут корректируется."],
    ],
    context: "Хочу зимнюю 3-дневную экспедицию Бишкек — Каракол — Энильчек. Уточните цену, доступные даты и пограничный пропуск.",
    imageAlt: "Фотография бывшего шахтёрского посёлка Энильчек осенью",
    imageNote: "Документальные фотографии Энильчека, сентябрь 2016 года; не зимние кадры.",
  };
  return {
    title: "Winter 4×4 tour from Bishkek to Enilchek",
    subtitle: "Circle Lake Issyk-Kul in three days, with two nights in Karakol and a day in the Sary-Jaz Valley to explore an old mining village and its hot springs.",
    duration: "3 days / 2 nights",
    price: "from 104 900 KGS (≈ $1,200)",
    priceLabel: "per expedition (not per person)",
    priceNote: "The final price is confirmed once your dates and group size are agreed.",
    route: "Bishkek → Karakol → Enilchek → Karakol → Bishkek",
    difficulty: "Winter mountain route",
    leadTime: "Book at least 14 days in advance",
    intro: "Beyond Chong-Ashuu Pass, the road opens into the Sary-Jaz Valley. You may have seen Enilchek spelled Engilchek or Inylchek and described as a ghost town. The empty apartment blocks date back to the Soviet mining years, but families still live here. We look at the old buildings from outside and leave the homes and courtyards to their residents.",
    itinerary: [
      ["Day 1 — Bishkek → Karakol along the south shore", "We follow the southern shore of Issyk-Kul, breaking up the drive with walks among the red rock formations of Ak-Sai and Skazka (Fairy Tale) canyons. We reach our hotel in Karakol in the evening."],
      ["Day 2 — Karakol → Enilchek → Karakol", "We leave early to cross Chong-Ashuu Pass and follow the valley road to Enilchek. We walk through the former mining settlement and see the entrance to an old mine tunnel from a distance. If conditions allow, we visit the natural hot springs nearby. After a snack, we retrace the mountain road to Karakol for a second night."],
      ["Day 3 — Karakol → Bishkek along the north shore", "After breakfast we turn west along the opposite side of the lake. We take a forest walk in Semenov Gorge, stop for lunch in Cholpon-Ata and reach Bishkek in the evening."],
    ],
    includes: ["4×4 transport from Bishkek and back, including the day trip to Enilchek.", "A guide throughout the trip.", "Two nights in a Karakol hotel with breakfast."],
    clarify: "Other expenses and arrangements, including the border-zone permit, lunches, dinners and additional services, are confirmed when booking.",
    permit: "You need a border permit for Enilchek. Contact Emil at least two weeks before departure. We usually arrange a one-month permit for foreign visitors. The trip can proceed once the permit is approved.",
    safety: "Snow on Chong-Ashuu Pass can change the plan even after your border permit is approved. We may change the route or postpone the trip if the pass or valley road is unsafe. We stay clear of unstable buildings and never enter the mine. Bathing depends on conditions at the springs.",
    faq: [
      ["Can we visit Enilchek as a day trip from Karakol?", "Yes. That’s the second day of this three-day tour from Bishkek. We stay in Karakol the night before the drive and return there the same evening."],
      ["Does the route go to the Inylchek Glacier?", "No. We visit the village and the hot springs in the Sary-Jaz Valley. A trek to the glacier is a separate expedition."],
      ["What should I bring for the hot springs?", "Pack a swimsuit, a towel and a warm change of clothes in your day bag. We decide on the day whether a dip is possible."],
      ["How early should I request a border permit?", "Send Emil your preferred dates and group size at least 14 days before departure. The permit must be approved and the pass must be open for us to reach Enilchek."],
      ["Is the starting price for my whole group?", "Yes. The expedition starts at 104 900 KGS (≈ $1,200) for the group. We confirm the total for your dates and group size, along with meal and permit costs, before booking."],
    ],
    context: "I would like the three-day Bishkek–Karakol–Enilchek winter expedition. Please confirm pricing, dates and border permit arrangements.",
    imageAlt: "Photograph of the former Enilchek mining settlement in autumn",
    imageNote: "These autumn photos show the village and valley. See Emil’s video above for the winter journey.",
  };
}
