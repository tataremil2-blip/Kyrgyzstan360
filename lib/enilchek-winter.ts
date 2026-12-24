import type { Locale } from "./i18n";

export const enilchekWinterSlug = "enilchek-winter-expedition";
export const enilchekWinterPhotos = [
  { image: "/winter/enilchek/enilchek-photo-1.jpg", source: "https://commons.wikimedia.org/wiki/File:K160462_Juergen_Groesel_Kirgisistan_2016.jpg", caption: { en: "The former mining settlement, September 2016", fr: "L’ancien village minier d’Enilchek, septembre 2016", it: "Il vecchio villaggio minerario di Enilchek, settembre 2016", ru: "Бывший шахтёрский посёлок, сентябрь 2016" } },
  { image: "/winter/enilchek/enilchek-photo-2.jpg", source: "https://commons.wikimedia.org/wiki/File:K160483_Juergen_Groesel_Kirgisistan_2016.jpg", caption: { en: "The valley around Enilchek, September 2016", fr: "La vallée autour d’Enilchek, septembre 2016", it: "La valle intorno a Enilchek, settembre 2016", ru: "Долина вокруг Энильчека, сентябрь 2016" } },
] as const;
export const enilchekWinterImage = enilchekWinterPhotos[0].image;
export const enilchekPhotoCredit = { author: "Jürgen Grösel", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: enilchekWinterPhotos[0].source };


export function enilchekWinterCopy(lang: Locale) {
  if (lang === "fr") return {
    title: "Expédition hivernale en 4×4 de Bichkek à Enilchek",
    subtitle: "En trois jours, faites le tour du lac Issyk-Koul. Deux nuits à Karakol permettent de consacrer une journée entière à la vallée de Sary-Jaz, à l’ancien village minier d’Enilchek et à ses sources chaudes.",
    duration: "3 jours / 2 nuits",
    price: "à partir de 104 900 KGS (environ 1 200 $)",
    priceLabel: "pour tout le groupe",
    priceNote: "Nous confirmons le tarif selon vos dates et le nombre de participants.",
    route: "Bichkek → Karakol → Enilchek → Karakol → Bichkek",
    difficulty: "Route de montagne en hiver",
    leadTime: "Réservez au moins 14 jours à l’avance",
    intro: "Une fois le col de Chong-Ashuu franchi, la vue s’ouvre sur la vallée de Sary-Jaz. Vous trouverez aussi Enilchek sur les cartes sous les noms d’Engilchek ou d’Inylchek. Les immeubles vides de l’époque minière soviétique lui valent le surnom de « ville fantôme ». Des familles y vivent encore. Nous découvrons le village à pied en restant à l’extérieur des bâtiments et en respectant les cours privées.",
    itinerary: [
      ["Jour 1 · De Bichkek à Karakol par la rive sud", "Nous longeons la rive sud du lac Issyk-Koul. Deux balades parmi les roches rouges ponctuent le trajet, dans le canyon d’Ak-Sai puis dans celui de Skazka, le « canyon des contes de fées ». Nous rejoignons notre hôtel à Karakol en soirée."],
      ["Jour 2 · De Karakol à Enilchek et retour", "Nous partons tôt pour passer le col de Chong-Ashuu et suivre la route de la vallée jusqu’à Enilchek. En traversant l’ancien village minier à pied, nous apercevons au loin l’entrée d’une galerie. Si les conditions le permettent, nous rejoignons les sources chaudes toutes proches. Après une pause pour manger, nous reprenons la route du col pour une deuxième nuit à Karakol."],
      ["Jour 3 · De Karakol à Bichkek par la rive nord", "Après le petit déjeuner, nous repartons vers l’ouest par l’autre rive du lac. Nous marchons en forêt dans les gorges de Semenov, puis déjeunons à Tcholpon-Ata. Nous arrivons à Bichkek dans la soirée."],
    ],
    includes: ["Tous les trajets en 4×4 depuis Bichkek et retour, y compris l’excursion à Enilchek.", "Un guide pendant les trois jours.", "Deux nuits à l’hôtel à Karakol avec petits déjeuners."],
    clarify: "Avant la réservation, nous vous précisons les frais liés au permis, aux déjeuners, aux dîners et aux éventuelles prestations supplémentaires.",
    permit: "Enilchek se trouve en zone frontalière. Contactez Emil au moins deux semaines à l’avance pour organiser la demande de permis. Pour les visiteurs étrangers, nous demandons généralement un permis valable un mois. Il faut l’avoir obtenu avant le départ.",
    safety: "Même une fois le permis obtenu, la neige peut bloquer le col de Chong-Ashuu. Si la route du col ou celle de la vallée devient dangereuse, nous pouvons modifier l’itinéraire ou reporter le départ. Nous restons à distance des bâtiments fragiles et n’entrons jamais dans la mine. La baignade dépend des conditions sur place.",
    faq: [
      ["Peut-on faire l’aller-retour à Enilchek depuis Karakol dans la journée ?", "Oui. C’est le programme du deuxième jour de ce circuit au départ de Bichkek. Nous passons la nuit à Karakol avant l’excursion et y revenons le soir même."],
      ["Le circuit va-t-il jusqu’au glacier d’Inylchek ?", "Non. Nous nous rendons au village et aux sources chaudes de la vallée de Sary-Jaz. Le trek jusqu’au glacier se prépare séparément."],
      ["Que faut-il emporter pour les sources chaudes ?", "Glissez un maillot de bain, une serviette et des vêtements chauds de rechange dans votre sac à dos. Nous verrons sur place si la baignade est possible."],
      ["Quand faut-il demander le permis pour la zone frontalière ?", "Envoyez vos dates et le nombre de participants à Emil au moins 14 jours avant le départ. Pour rejoindre Enilchek, il faut à la fois le permis et un col praticable."],
      ["Le tarif de départ couvre-t-il tout le groupe ?", "Oui. Le circuit coûte à partir de 104 900 KGS (environ 1 200 $) pour l’ensemble du groupe. Nous vous confirmons le montant selon vos dates et votre effectif et précisons les frais de repas et de permis avant la réservation."],
    ],
    context: "Je souhaite faire le circuit d’hiver de trois jours de Bichkek à Enilchek via Karakol. Pouvez-vous me préciser les dates disponibles, le tarif pour mon groupe et les démarches pour le permis d’accès à la zone frontalière ?",
    imageAlt: "L’ancien village minier d’Enilchek en automne",
    imageNote: "Ces photos montrent le village et la vallée en automne. Pour les voir sous la neige, regardez la vidéo d’Emil ci-dessus.",
  };
  if (lang === "it") return {
    title: "Tour invernale in 4×4 da Bishkek a Enilchek",
    subtitle: "In tre giorni facciamo il giro del lago Issyk-Kul. Con due notti a Karakol abbiamo una giornata intera per esplorare la valle del Sary-Jaz, il vecchio villaggio minerario di Enilchek e le sue sorgenti termali.",
    duration: "3 giorni / 2 notti",
    price: "da 104.900 KGS (circa 1.200 USD)",
    priceLabel: "per l’intera spedizione",
    priceNote: "Confermiamo il prezzo finale in base alle date e al numero di partecipanti.",
    route: "Bishkek → Karakol → Enilchek → Karakol → Bishkek",
    difficulty: "Strada di montagna in inverno",
    leadTime: "Prenota con almeno 14 giorni di anticipo",
    intro: "Superato il passo di Chong-Ashuu, si apre la valle del Sary-Jaz. Sulle mappe potresti trovare Enilchek anche con il nome di Engilchek o Inylchek. I palazzi vuoti che risalgono all’epoca delle miniere sovietiche le hanno valso il soprannome di «città fantasma». Qui vivono ancora alcune famiglie. Osserviamo gli edifici dall’esterno e rispettiamo la privacy di chi abita nelle case affacciate sui cortili.",
    itinerary: [
      ["Giorno 1 · Da Bishkek a Karakol lungo la riva sud", "Seguiamo la sponda meridionale dell’Issyk-Kul. Facciamo due soste per camminare tra le rocce rosse, prima nel canyon di Ak-Sai e poi in quello di Skazka, il «canyon delle fiabe». Arriviamo in albergo a Karakol in serata."],
      ["Giorno 2 · Da Karakol a Enilchek e ritorno", "Di prima mattina valichiamo il passo di Chong-Ashuu e seguiamo la strada di fondovalle fino a Enilchek. Passeggiando per il villaggio minerario vediamo da lontano l’imbocco di una vecchia galleria. Se le condizioni lo consentono, raggiungiamo le vicine sorgenti termali. Dopo uno spuntino riprendiamo la strada del passo e rientriamo a Karakol per la seconda notte."],
      ["Giorno 3 · Da Karakol a Bishkek lungo la riva nord", "Dopo colazione ripartiamo verso ovest lungo l’altra sponda del lago. Passeggiamo nel bosco della gola di Semenov e ci fermiamo a pranzo a Cholpon-Ata. In serata rientriamo a Bishkek."],
    ],
    includes: ["Tutti i trasferimenti in 4×4 da Bishkek e ritorno, compresa l’escursione a Enilchek.", "Una guida per tutti e tre i giorni.", "Due notti in albergo a Karakol con prima colazione."],
    clarify: "Prima della prenotazione ti comunichiamo i costi delle pratiche per il permesso, dei pranzi, delle cene e degli eventuali servizi aggiuntivi.",
    permit: "Per visitare Enilchek serve un permesso di accesso alla zona di frontiera. Scrivi a Emil almeno due settimane prima della partenza. Per i viaggiatori stranieri di solito richiediamo un permesso valido un mese. Possiamo partire solo dopo aver ottenuto l’autorizzazione.",
    safety: "Anche con il permesso in mano, la neve può bloccare il passo di Chong-Ashuu. Se la strada del passo o quella di fondovalle è impraticabile, possiamo cambiare itinerario o rinviare la partenza. Restiamo a distanza dagli edifici pericolanti e non entriamo mai in miniera. Valutiamo sul posto se è possibile fare il bagno nelle sorgenti.",
    faq: [
      ["Si può andare a Enilchek da Karakol e tornare in giornata?", "Sì. È l’escursione del secondo giorno del viaggio da Bishkek. Dormiamo a Karakol la sera prima e rientriamo in città la sera stessa dell’escursione."],
      ["Si arriva fino al ghiacciaio Inylchek?", "No. Visitiamo il villaggio e le sorgenti termali nella valle del Sary-Jaz. Il trekking fino al ghiacciaio richiede una spedizione a parte."],
      ["Cosa porto per il bagno alle sorgenti termali?", "Metti nello zaino un costume da bagno, un asciugamano e un cambio caldo. Decidiamo sul posto se ci sono le condizioni per immergerci."],
      ["Quando devo richiedere il permesso di frontiera?", "Comunica a Emil le date e il numero di partecipanti almeno 14 giorni prima della partenza. Per raggiungere Enilchek dobbiamo avere il permesso e trovare il passo aperto."],
      ["Il prezzo di partenza vale per tutto il gruppo?", "Sì. Si parte da 104.900 KGS (circa 1.200 USD) per il gruppo. Prima della prenotazione ti confermiamo il totale per le date e il numero di persone indicati e ti precisiamo i costi dei pasti e del permesso."],
    ],
    context: "Mi interessa la spedizione invernale di tre giorni da Bishkek a Enilchek via Karakol. Potete confermarmi le date disponibili, il prezzo per il mio gruppo e le modalità per ottenere il permesso di frontiera?",
    imageAlt: "Il vecchio villaggio minerario di Enilchek in autunno",
    imageNote: "Le foto mostrano il villaggio e la valle in autunno. Per vederli sotto la neve, guarda il video di Emil qui sopra.",
  };
  if (lang === "ru") return {
    title: "Зимний джип-тур в Энильчек из Бишкека",
    subtitle: "За три дня объедем Иссык-Куль. Обе ночи проведём в Караколе, чтобы выделить целый день на дорогу через перевал Чон-Ашуу, прогулку по бывшему шахтёрскому посёлку и горячие источники, если позволит погода.",
    duration: "3 дня / 2 ночи",
    price: "от 104 900 KGS (≈ $1,200)",
    priceLabel: "за всю экспедицию",
    priceNote: "Итоговая стоимость уточняется после согласования дат и состава группы.",
    route: "Бишкек → Каракол → Энильчек → Каракол → Бишкек",
    difficulty: "Зимний горный маршрут",
    leadTime: "Бронирование минимум за 14 дней",
    intro: "За перевалом Чон-Ашуу открывается долина Сары-Джаз. На картах вы встретите разные названия посёлка — Энильчек, Энилчек и Иныльчек. За пустые многоэтажки советских времён его часто называют городом-призраком. Здесь до сих пор живут семьи, поэтому старые здания смотрим с улицы и в частные дворы не заходим.",
    itinerary: [
      ["День 1 — Бишкек → Каракол", "Выезжаем из Бишкека вдоль южного берега Иссык-Куля. Посещаем каньоны Ак-Сай и Сказка, гуляем среди зимних пейзажей. Вечером приезжаем в Каракол, заселяемся в отель и отдыхаем."],
      ["День 2 — Каракол → Энильчек → Каракол", "Ранним утром отправляемся через перевал Чон-Ашуу и долину Сары-Джаз к бывшему шахтёрскому посёлку Энильчек. Осматриваем заброшенные здания с безопасных доступных участков, знакомимся с горячей штольней снаружи и посещаем природные горячие источники при безопасных условиях. Перекусываем и возвращаемся в Каракол на вторую ночь."],
      ["День 3 — Каракол → Бишкек", "После завтрака отправляемся по северному берегу Иссык-Куля. Заезжаем в Семёновское ущелье, гуляем по зимнему лесу, обедаем в Чолпон-Ате и вечером возвращаемся в Бишкек."],
    ],
    includes: ["Трансфер на внедорожнике по маршруту.", "Сопровождение гида.", "Две ночи в отеле в Караколе с завтраками."],
    clarify: "Остальные расходы и условия, включая оформление пограничного пропуска, обеды, ужины и дополнительные услуги, согласуем при бронировании.",
    permit: "Для поездки в Энильчек нужен погранпропуск. Напишите Эмилю минимум за две недели до выезда. Для иностранных граждан пропуск обычно оформляем на месяц. Отправляемся после получения разрешения.",
    safety: "Даже с готовым пропуском можно застать перевал Чон-Ашуу закрытым из-за снега. Если дорога через перевал или по долине небезопасна, изменим маршрут или перенесём поездку. В штольню и аварийные здания не заходим. На месте решим, можно ли купаться в источниках.",
    faq: [
      ["Можно съездить в Энильчек из Каракола за день?", "Да, на это мы отвели второй день тура. Выезжаем рано утром и вечером возвращаемся в тот же отель в Караколе."],
      ["Доедем до ледника Иныльчек?", "Мы едем в посёлок и к горячим источникам в долине Сары-Джаз. Поход к леднику нужно планировать отдельно."],
      ["Что взять к горячим источникам?", "Положите в рюкзак купальник или плавки, полотенце и сухую тёплую одежду на смену."],
      ["Когда подавать заявку на погранпропуск?", "Напишите Эмилю даты поездки и число участников минимум за 14 дней до старта. Для выезда нужны готовый пропуск и открытый перевал."],
      ["Сколько стоит поездка?", "От 104 900 KGS (≈ $1,200) за всю экспедицию. Итоговую стоимость уточняем по датам и составу группы."],
    ],
    context: "Хочу зимнюю 3-дневную экспедицию Бишкек — Каракол — Энильчек. Уточните цену, доступные даты и пограничный пропуск.",
    imageAlt: "Фотография бывшего шахтёрского посёлка Энильчек осенью",
    imageNote: "На этих фотографиях посёлок и долина осенью. Как выглядит зимний Энильчек, можно посмотреть в видео Эмиля выше.",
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
