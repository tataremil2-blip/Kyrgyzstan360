import type { TravelGuide } from "./travel-guides";

const cliffs = {
  src: "/map-photos/167714688.jpg", position: "50% 53%",
  credit: {
    name: "Mamatkazy", url: "https://commons.wikimedia.org/wiki/File:%D0%A1%D0%BA%D0%B0%D0%BB%D1%8B_%D0%94%D0%B6%D0%B5%D1%82%D0%B8-%D0%9E%D0%B3%D1%83%D0%B7_0424.jpg",
    license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
};

export const comparisonGuide: TravelGuide = {
  slug: "kyrgyzstan-self-drive-or-guided",
  published: "2026-12-20", updated: "2026-12-24",
  inquiry: {
    ru: { label: "Сравнить варианты на мои даты", context: "Хотим за пять дней съездить из Бишкека через Чолпон-Ату и Каракол к скалам «Семь Быков» и обратно. Помогите сравнить аренду внедорожника и джип-тур с водителем-гидом на наши даты с одинаковыми ночёвками и питанием." },
    en: { label: "Compare both options for my dates", context: "We have five days to travel from Bishkek to the Seven Bulls via Cholpon-Ata and Karakol and back. Please quote a rental 4×4 and a private jeep tour with a driver-guide for our dates, allowing for the same meals and overnight stays." },
    fr: { label: "Comparer les deux formules à mes dates", context: "Nous avons cinq jours pour aller de Bichkek aux rochers des Sept Taureaux en passant par Tcholpon-Ata et Karakol, puis revenir à Bichkek. Pourriez-vous chiffrer la location d’un 4×4 et un circuit privé avec chauffeur-guide aux mêmes dates, avec les mêmes repas et les mêmes hébergements ?" },
    it: { label: "Confronta le due opzioni per le mie date", context: "Abbiamo cinque giorni per andare da Bishkek alle rocce dei Sette Tori passando per Cholpon-Ata e Karakol e poi tornare a Bishkek. Puoi prepararci due preventivi per le nostre date, uno con un 4×4 a noleggio e uno per un tour privato con un autista che fa anche da guida, con gli stessi pasti e pernottamenti?" },
  },
  image: "/journeys/12-days/route-planning.jpeg",
  imagePosition: "50% 40%",
  map: "/map?stops=bishkek,cholpon-ata,karakol,seven-bulls,karakol,cholpon-ata,bishkek",
  related: "/trip-calculator",
  sources: [
    { label: "Destination Karakol · Jeti-Oguz", href: "https://destinationkarakol.com/what-to-do/day-trips/" },
    { label: "Destination Karakol · Bugu Bazaar", href: "https://destinationkarakol.com/tours/cultural-tours/karakol-walking-tour/" },
  ],
  ru: {
    title: "По Кыргызстану за рулём или в джип-туре с гидом?",
    description: "Самостоятельно или через туроператора? Две сметы для поездки на Иссык-Куль за пять дней. Сравните расходы на двоих и четверых и узнайте, что спросить до оплаты.",
    category: "Бюджет поездки",
    alt: "Путешественник и гид обсуждают маршрут по карте на капоте машины",
    lead: "По нашему расчёту, для пары поездка с водителем-гидом из Бишкека к красным скалам Джети-Огуза обойдётся на 325 долларов дороже с человека, чем самостоятельная. Если к вам присоединится ещё одна пара, разница сократится до 162,50 доллара на каждого.",
    tableTitle: "Пример на пять дней в KyrgyzMap",
    rows: [
      ["Двое на арендованной машине", "1 386,63 USD на двоих, примерно по 693 USD."],
      ["Двое с водителем-гидом", "2 036,63 USD на двоих, примерно по 1 018 USD."],
      ["Четверо на арендованной машине", "1 876,63 USD за всех, примерно по 469 USD."],
      ["Четверо с водителем-гидом", "2 526,63 USD за всех, примерно по 632 USD."],
      ["Залог за прокат", "700 USD на машину. В таблице считаем, что его вернули полностью."],
    ],
    sections: [
      {
        heading: "Один маршрут и четыре ночёвки",
        paragraphs: [
          "День 1. Из Бишкека до Чолпон-Аты около 257 км. Первая ночь у Иссык-Куля. На второй день проедьте ещё 141 км по северному берегу до Каракола. Остановитесь там на две ночи подряд.",
          "День 3. Утром доезжайте до скал «Семь Быков» у курорта Джети-Огуз. Туда и обратно около 63 км. Можно взять обед с собой и погулять по долине или пораньше вернуться в Каракол за миской ашлян-фу на рынке «Бугу».",
          "День 4. Возвращайтесь в Чолпон-Ату на последнюю ночь. На пятый день остаётся около 258 км до Бишкека. Всего по карте получается примерно 860 км и 14 с половиной часов за рулём без остановок.",
        ],
        photo: {
          ...cliffs, alt: "Гребень красных скал «Семь Быков» над елями в Джети-Огузе",
          caption: "Скалы у курорта Джети-Огуз — цель третьего дня. Если хотите уйти дальше по ущелью, заранее обсудите с гидом, где и когда встретитесь у машины.",
        },
      },
      {
        heading: "Что входит в обе сметы",
        paragraphs: [
          "Возьмём базовые ставки KyrgyzMap за декабрь 2026 года. Четыре ночи по 30 долларов и пять дней питания по 25 дают 245 долларов на человека. На двоих получается 490 долларов, на четверых — 980.",
          "Аренда одного внедорожника по 140 долларов в день обойдётся в 700 долларов. За пробег калькулятор добавляет 196,63 доллара по ставке 20 сомов за километр при расчётном курсе 87,5 сома за доллар. Итого за машину и дорогу выходит 896,63 доллара.",
          "В джип-туре транспорт на те же пять дней стоит по расчёту 1 546,63 доллара. Сюда входят пробег одного джипа, работа, питание и ночлег водителя-гида. В обоих вариантах добавьте к транспорту расходы на еду и жильё для вашей группы.",
        ],
      },
      {
        heading: "Почему с залогом прокат кажется дороже",
        paragraphs: [
          "Для четверых на самостоятельную поездку нужно предусмотреть 2 576,63 доллара с залогом. Это на 50 долларов больше, чем вся поездка с гидом. Когда прокат вернёт 700 долларов, расходы группы составят 1 876,63 доллара. Экономия на поездке за рулём — 650 долларов.",
          "Вдвоём вы делите те же 650 долларов пополам. Вчетвером делите на четыре, пока все с багажом помещаются в один джип. Если вас шестеро, калькулятор уже закладывает в тур вторую машину и второго водителя. Смету проката на две машины тоже придётся пересчитать.",
        ],
      },
      {
        heading: "Как решить, стоит ли доплачивать за гида",
        paragraphs: [
          "Если вы оба любите водить, хотите сами выбирать пляжи и готовы договариваться о жилье, я бы начал с аренды. Спросите, можно ли вписать второго водителя. Сверьте итог с учётом доплаты за страховку, выдачи машины и лимита пробега.",
          "Если вести все 860 км придётся кому-то одному, обсудите, как вы хотите провести третий день. В туре можно попросить гида спланировать прогулку от курорта в сторону Кок-Жайыка. Уточните, пойдёт ли он с вами, сколько времени будет на тропе и за что нужно доплатить.",
          "В этом примере нет авиабилетов, платных экскурсий, входных билетов, дополнительных страховок и подачи машины. Попросите две сметы на свои даты и проверьте завтраки. Если они входят в стоимость номера, уменьшите сумму на питание в обеих сметах.",
        ],
      },
      {
        heading: "Самостоятельно или через туроператора? Проверьте, кто меняет брони",
        paragraphs: [
          "Представьте, что утром третьего дня в Джети-Огузе дождь. Хочется погулять по Караколу, а к скалам поехать на следующий день. При самостоятельной поездке вы сами переносите встречу с местным гидом, если договаривались о прогулке, и предупреждаете хозяев в Чолпон-Ате о позднем приезде.",
          "Перед оплатой тура я бы отправил организатору тот же пример. Кто бронирует номера и договаривается с гидом на тропе? Кому звонить утром, если планы изменились? До какого часа можно перенести прогулку, сколько стоит отмена и кто согласует доплату за лишнее время в дороге? Попросите включить ответы в предложение вместе с итоговой суммой на всех.",
        ],
      },
      {
        heading: "Когда выбрать группу, отдельную машину или гида на один день",
        paragraphs: [
          "Если едете один и вам подходят общие даты и темп, узнайте стоимость места в сборной группе. Уточните, сколько участников нужно для выезда, что будет, если группа не соберётся, и есть ли доплата за одноместный номер. В таблице выше рассчитана отдельная машина для вашей компании.",
          "Если ради прогулки в Кок-Жайыке вы готовы сдвинуть обед на два часа, запросите индивидуальную программу и согласуйте, сколько времени гид сможет провести с вами. Можно поступить и проще. Самостоятельно доехать до Каракола, а на третий день пригласить местного гида. К смете аренды прибавьте стоимость прогулки и трансфер, если оставите машину у гостиницы.",
        ],
      },
    ],
    tip: "В разделе «Даты и ночёвки» поставьте по одной ночи у каждой из двух отметок Каракола. Так на карте останется отдельный день для Джети-Огуза. В гостинице забронируйте две ночи подряд.",
    mapLabel: "Маршрут на пять дней",
    relatedLabel: "Сравнить расходы в калькуляторе",
  },
  en: {
    title: "Self-drive or a guided jeep tour in Kyrgyzstan?",
    description: "Travelling independently or booking through a tour operator? Compare five days at Issyk-Kul for two or four people and see what to ask before paying.",
    category: "Trip budget",
    alt: "A traveller and his guide studying a map spread across the bonnet of a car",
    lead: "For a couple travelling from Bishkek to the red cliffs of Jeti-Oguz, a driver-guide adds $325 each to this five-day trip. Invite another couple along and the difference falls to $162.50 each. Here’s how the numbers work with four nights in the same places either way.",
    tableTitle: "Five days at KyrgyzMap sample rates",
    rows: [
      ["Two guests, self-drive", "$1,386.63 in total, about $693 each."],
      ["Two guests with a driver-guide", "$2,036.63 in total, about $1,018 each."],
      ["Four guests, self-drive", "$1,876.63 in total, about $469 each."],
      ["Four guests with a driver-guide", "$2,526.63 in total, about $632 each."],
      ["Rental deposit", "$700 per vehicle. These totals assume a full refund."],
    ],
    sections: [
      {
        heading: "One route with four overnight stays",
        paragraphs: [
          "Day 1. Drive about 257 km from Bishkek to Cholpon-Ata and spend the night by Lake Issyk-Kul. The next day, follow the north shore for another 141 km to Karakol. Stay there for two consecutive nights.",
          "Day 3. Head to the Seven Bulls cliffs by Jeti-Oguz Resort. The round trip is about 63 km. Pack a picnic and walk in the valley or return to Karakol in time for a bowl of ashlan-fu at Bugu Bazaar.",
          "Day 4. Head back to Cholpon-Ata for your last night. That leaves about 258 km to Bishkek on day five. The map puts the whole trip at around 860 km and 14½ hours of driving before breaks.",
        ],
        photo: {
          ...cliffs, alt: "The red ridge of the Seven Bulls above the spruce trees at Jeti-Oguz",
          caption: "Both trips reach the cliffs on day three. If you want to walk further up the valley, agree with your guide when and where to meet back at the car.",
        },
      },
      {
        heading: "What goes into each estimate?",
        paragraphs: [
          "Using KyrgyzMap’s December 2026 base rates, four nights at $30 and five days of meals at $25 come to $245 per guest. That’s $490 for two people or $980 for four.",
          "One rental 4×4 at $140 a day costs $700. The calculator adds $196.63 for mileage at 20 som per kilometre, using a planning rate of 87.5 som to the dollar. That brings self-drive transport to $896.63.",
          "On the guided trip, the same five days of transport come to $1,546.63. That covers mileage for one jeep and the driver-guide’s time, meals and overnight stays. In both cases, add the food and accommodation budget for your group.",
        ],
      },
      {
        heading: "Why the deposit can make the rental look more expensive",
        paragraphs: [
          "Four people need to allow $2,576.63 for the self-drive trip including the deposit. That puts you $50 above the guided trip. Once the rental company returns the full $700, your group has spent $1,876.63. Driving yourselves saves $650.",
          "A couple splits that $650 two ways. Four people split it four ways, provided everyone and their luggage fit in one jeep. At six guests the calculator adds a second jeep and driver to the tour. You’ll also need to price a second rental if you take two cars.",
        ],
      },
      {
        heading: "When is a driver-guide worth the extra cost?",
        paragraphs: [
          "If you both enjoy driving, like picking your own beaches and are happy to book your stays, I’d start with a rental. Ask about adding a second driver. Check the total once you’ve included any extra insurance, delivery fee and mileage charges.",
          "If one person would drive all 860 km, talk through what you want to do on day three. On a tour, you could ask the guide to plan a walk from the resort towards Kok-Jayik. Check whether they’ll join you on the trail, how long you’ll have and what costs extra.",
          "This example leaves out flights, paid excursions, entry fees, extra insurance and vehicle delivery. Ask for two quotes for your dates and check breakfast first. If your room rate includes it, reduce the meal allowance in both budgets.",
        ],
      },
      {
        heading: "Travel independently or use a tour operator? Ask who handles changes",
        paragraphs: [
          "Imagine it’s raining in Jeti-Oguz on day three. You’d rather explore Karakol today and visit the cliffs tomorrow. On a trip you organise yourself, you’ll need to reschedule any local guide and tell your hosts in Cholpon-Ata to expect a late arrival.",
          "I’d put that scenario to the operator before paying. Who books the rooms and arranges a walking guide? Who can you call that morning? How late can you move the walk, what would a cancellation cost and who needs to approve any extra driver hours? Ask for the answers in writing alongside the total for your party.",
        ],
      },
      {
        heading: "Join a group, book a private trip or hire a guide for one day?",
        paragraphs: [
          "If you’re travelling solo and the dates and pace suit you, ask for the price of a seat on a group departure. Check the minimum number of guests, what happens if too few sign up and whether a single room costs extra. The guided estimates above are for a vehicle reserved for your party.",
          "If you’d happily push lunch back two hours for a longer walk in Kok-Jayik, ask for a private itinerary and agree how long the guide can stay with you. You could also drive to Karakol yourselves and hire a local guide just for day three. Add their fee to your rental budget, plus a transfer if you leave the car at the hotel.",
        ],
      },
    ],
    tip: "Under dates and overnight stays, assign one night to each Karakol pin. That keeps a full day on the map for Jeti-Oguz. At the hotel, book two consecutive nights.",
    mapLabel: "Open the five-day route",
    relatedLabel: "Compare costs in the calculator",
  },
  fr: {
    title: "Kirghizistan en 4×4, au volant ou avec un chauffeur-guide ?",
    description: "Partir en autonomie ou passer par une agence au Kirghizistan ? Comparez le budget de cinq jours à l’Issyk-Koul à deux ou à quatre et les prestations à vérifier.",
    category: "Budget du voyage",
    alt: "Un voyageur et son guide étudient une carte dépliée sur le capot du véhicule",
    lead: "Pour ce voyage de cinq jours entre Bichkek et les rochers rouges de Jeti-Oguz, le supplément pour un chauffeur-guide revient à 325 $ par personne si vous partez à deux. Invitez un autre couple et l’écart tombe à 162,50 $ par personne. J’ai gardé les quatre mêmes nuitées dans les deux calculs.",
    tableTitle: "Cinq jours aux tarifs indicatifs de KyrgyzMap",
    rows: [
      ["À deux, 4×4 de location", "1 386,63 $ au total, soit environ 693 $ par personne."],
      ["À deux, avec chauffeur-guide", "2 036,63 $ au total, soit environ 1 018 $ par personne."],
      ["À quatre, 4×4 de location", "1 876,63 $ au total, soit environ 469 $ par personne."],
      ["À quatre, avec chauffeur-guide", "2 526,63 $ au total, soit environ 632 $ par personne."],
      ["Caution du véhicule", "700 $ par véhicule. Ces montants supposent que la caution est intégralement restituée."],
    ],
    sections: [
      {
        heading: "Un même itinéraire et quatre nuits",
        paragraphs: [
          "Jour 1. Comptez environ 257 km de Bichkek à Tcholpon-Ata et passez la nuit au bord de l’Issyk-Koul. Le lendemain, longez la rive nord sur 141 km jusqu’à Karakol. Réservez-y deux nuits de suite.",
          "Jour 3. Rejoignez les rochers des Sept Taureaux près de la station thermale de Jeti-Oguz. Comptez environ 63 km aller-retour. Emportez un pique-nique pour vous promener dans la vallée ou rentrez à Karakol à temps pour déguster un bol d’achlan-fou au marché de Bougou.",
          "Jour 4. Revenez à Tcholpon-Ata pour la dernière nuit. Le cinquième jour, il vous restera environ 258 km jusqu’à Bichkek. La carte indique au total près de 860 km et 14 h 30 de conduite, hors pauses.",
        ],
        photo: {
          ...cliffs, alt: "Les crêtes rouges des Sept Taureaux au-dessus des épicéas de Jeti-Oguz",
          caption: "Vous atteindrez les rochers le troisième jour. Pour prolonger la balade dans la vallée, convenez avec votre guide d’un lieu et d’une heure de rendez-vous près du véhicule.",
        },
      },
      {
        heading: "Que comprend chaque budget ?",
        paragraphs: [
          "Aux tarifs de base de KyrgyzMap de décembre 2026, quatre nuits à 30 $ et cinq jours de repas à 25 $ reviennent à 245 $ par personne. Comptez 490 $ pour deux ou 980 $ pour quatre.",
          "La location d’un 4×4 à 140 $ par jour revient à 700 $. Le calculateur ajoute 196,63 $ pour les kilomètres parcourus, à raison de 20 soms par kilomètre et au taux indicatif de 87,5 soms pour un dollar. Le transport en autonomie revient donc à 896,63 $.",
          "Avec un chauffeur-guide, le transport sur cinq jours revient à 1 546,63 $. Cette somme couvre les kilomètres parcourus par un seul 4×4, la rémunération du chauffeur-guide, ses repas et ses nuitées. Dans les deux cas, ajoutez les repas et l’hébergement de votre groupe.",
        ],
      },
      {
        heading: "Pourquoi la caution peut fausser la comparaison",
        paragraphs: [
          "À quatre, prévoyez 2 576,63 $ pour le voyage en autonomie, caution comprise. C’est 50 $ de plus que le circuit avec guide. Une fois les 700 $ de caution récupérés, vous aurez dépensé 1 876,63 $. En conduisant vous-mêmes, vous économisez donc 650 $.",
          "Ces 650 $ se répartissent entre deux ou quatre personnes tant que tout le monde tient dans un seul 4×4 avec ses bagages. Pour six voyageurs, le calculateur prévoit un deuxième véhicule et un deuxième chauffeur pour le circuit. Si vous louez deux voitures, pensez aussi à refaire le calcul de la location.",
        ],
      },
      {
        heading: "Dans quels cas choisir un chauffeur-guide ?",
        paragraphs: [
          "Si vous aimez tous les deux conduire, choisir vos plages et réserver vos hébergements, je commencerais par demander un devis de location. Peut-on ajouter un deuxième conducteur ? Vérifiez le coût total avec les assurances complémentaires, les frais de livraison et les éventuels dépassements de kilométrage.",
          "Si une seule personne doit conduire sur les 860 km, réfléchissez à la troisième journée. Vous pourriez demander au guide de prévoir une marche depuis la station thermale vers Kok-Jayik. Vérifiez s’il vous accompagne sur le sentier, combien de temps vous aurez et quels suppléments prévoir.",
          "Ces calculs laissent de côté les vols, les excursions payantes, les droits d’entrée, les assurances complémentaires et la livraison du véhicule. Demandez deux devis pour vos dates. Si le petit déjeuner est compris dans le prix des chambres, réduisez le budget repas dans les deux cas.",
        ],
      },
      {
        heading: "En autonomie ou avec une agence, qui modifie les réservations ?",
        paragraphs: [
          "Imaginez qu’il pleuve à Jeti-Oguz le troisième matin. Vous préférez visiter Karakol aujourd’hui et voir les rochers demain. En autonomie, c’est à vous de déplacer le rendez-vous avec le guide local si vous en avez réservé un et de prévenir votre hébergement à Tcholpon-Ata de votre arrivée tardive.",
          "Avant de payer, je soumettrais ce cas à l’agence. Qui réserve les chambres et organise la randonnée ? Qui appeler le matin même ? Jusqu’à quelle heure peut-on décaler la marche ? Quels sont les frais d’annulation et qui doit donner son accord pour des heures de conduite supplémentaires ? Demandez une réponse écrite avec le montant total pour votre groupe.",
        ],
      },
      {
        heading: "Circuit en groupe, voyage privé ou guide à la journée ?",
        paragraphs: [
          "Si vous partez en solo et que les dates et le rythme vous conviennent, renseignez-vous sur le prix d’une place en groupe. Vérifiez le nombre minimum de participants, les options si le départ est annulé faute d’inscrits et le supplément éventuel pour une chambre individuelle. Les estimations du circuit guidé ci-dessus correspondent à un véhicule réservé à votre groupe.",
          "Si vous souhaitez pouvoir décaler le déjeuner de deux heures pour marcher davantage à Kok-Jayik, demandez un circuit privé et convenez du temps que le guide pourra vous consacrer. Vous pouvez aussi conduire vous-mêmes jusqu’à Karakol et faire appel à un guide local uniquement le troisième jour. Ajoutez au budget de location ses honoraires et le transfert si vous laissez le véhicule à l’hôtel.",
        ],
      },
    ],
    tip: "Dans la rubrique des dates et des nuitées, indiquez une nuit à chacun des deux arrêts à Karakol. Vous garderez ainsi une journée entière pour Jeti-Oguz. À l’hôtel, réservez deux nuits consécutives.",
    mapLabel: "Voir les cinq jours sur la carte",
    relatedLabel: "Comparer les budgets dans le calculateur",
  },
  it: {
    title: "Kirghizistan in 4×4, meglio guidare o viaggiare con una guida?",
    description: "Viaggio fai da te o con un tour operator in Kirghizistan? Confronta i costi di cinque giorni sull’Issyk-Kul in due o in quattro e le condizioni da verificare.",
    category: "Budget di viaggio",
    alt: "Un viaggiatore e la sua guida studiano una mappa aperta sul cofano dell’auto",
    lead: "Per una coppia che viaggia da Bishkek alle rocce rosse di Jeti-Oguz, affidarsi a un autista che fa anche da guida costa 325 dollari in più a persona per cinque giorni. Se si unisce un’altra coppia, la differenza scende a 162,50 dollari a testa. Per il confronto ho mantenuto gli stessi quattro pernottamenti.",
    tableTitle: "Cinque giorni con le tariffe indicative di KyrgyzMap",
    rows: [
      ["In due, 4×4 a noleggio", "1.386,63 USD in totale, circa 693 USD a testa."],
      ["In due, con autista-guida", "2.036,63 USD in totale, circa 1.018 USD a testa."],
      ["In quattro, 4×4 a noleggio", "1.876,63 USD in totale, circa 469 USD a testa."],
      ["In quattro, con autista-guida", "2.526,63 USD in totale, circa 632 USD a testa."],
      ["Cauzione per il noleggio", "700 USD per veicolo. I totali presuppongono la restituzione integrale della cauzione."],
    ],
    sections: [
      {
        heading: "Lo stesso itinerario per quattro notti",
        paragraphs: [
          "Giorno 1. Percorri circa 257 km da Bishkek a Cholpon-Ata e passa la notte in riva all’Issyk-Kul. Il giorno dopo segui la sponda nord per altri 141 km fino a Karakol. Qui fermati due notti di seguito.",
          "Giorno 3. Raggiungi le rocce dei Sette Tori vicino alla stazione termale di Jeti-Oguz. Sono circa 63 km tra andata e ritorno. Porta il pranzo al sacco per una passeggiata nella valle oppure torna a Karakol in tempo per una ciotola di ashlan-fu al mercato di Bugu.",
          "Giorno 4. Rientra a Cholpon-Ata per l’ultima notte. Il quinto giorno ti restano circa 258 km fino a Bishkek. Secondo la mappa, l’intero viaggio copre circa 860 km e richiede 14 ore e mezza al volante, soste escluse.",
        ],
        photo: {
          ...cliffs, alt: "La cresta rossa dei Sette Tori sopra gli abeti di Jeti-Oguz",
          caption: "Il terzo giorno raggiungi le rocce. Se vuoi proseguire a piedi nella valle, concorda con la guida dove e a che ora ritrovarvi vicino all’auto.",
        },
      },
      {
        heading: "Quali spese comprende ciascun preventivo?",
        paragraphs: [
          "Con le tariffe di base di KyrgyzMap di dicembre 2026, quattro notti a 30 dollari e cinque giorni di pasti a 25 dollari fanno 245 dollari a persona. Sono 490 dollari in due o 980 in quattro.",
          "Noleggiare un 4×4 a 140 dollari al giorno costa 700 dollari. Il calcolatore aggiunge 196,63 dollari per la percorrenza, a 20 som al chilometro con un cambio indicativo di 87,5 som per dollaro. Se guidi tu, il trasporto costa in tutto 896,63 dollari.",
          "Nel tour guidato il trasporto per gli stessi cinque giorni costa 1.546,63 dollari. La cifra copre i chilometri percorsi da un solo fuoristrada, il compenso dell’autista-guida, i suoi pasti e i suoi pernottamenti. In entrambi i casi aggiungi il vitto e l’alloggio di tutti i viaggiatori.",
        ],
      },
      {
        heading: "Perché la cauzione può far sembrare più caro il noleggio",
        paragraphs: [
          "In quattro servono 2.576,63 dollari per il viaggio in autonomia, cauzione compresa. Sono 50 dollari in più rispetto al tour guidato. Una volta recuperati tutti i 700 dollari della cauzione, avrete speso 1.876,63 dollari. Guidando voi, il risparmio è di 650 dollari.",
          "Quei 650 dollari si dividono per due o per quattro, finché nello stesso fuoristrada c’è posto per tutti e per i bagagli. Per sei viaggiatori il calcolatore aggiunge un secondo veicolo e un secondo autista al tour. Se noleggiate due auto, ricalcolate anche il costo del noleggio.",
        ],
      },
      {
        heading: "Quando conviene affidarsi a un autista-guida?",
        paragraphs: [
          "Se a entrambi piace guidare, scegliere le spiagge e prenotare gli alloggi, partirei dal noleggio. Chiedi se puoi aggiungere un secondo conducente. Verifica il totale con le assicurazioni facoltative, la consegna dell’auto e gli eventuali costi per i chilometri oltre il limite.",
          "Se una sola persona deve guidare per tutti gli 860 km, pensate a come trascorrere il terzo giorno. Potete chiedere alla guida di organizzare una camminata dalla stazione termale verso Kok-Jayik. Verificate se vi accompagnerà sul sentiero, quanto tempo avrete e quali sono i costi extra.",
          "L’esempio esclude voli, escursioni a pagamento, biglietti d’ingresso, assicurazioni aggiuntive e consegna dell’auto. Chiedi due preventivi per le tue date. Se la colazione è inclusa nel prezzo della camera, riduci la spesa per i pasti in entrambi i calcoli.",
        ],
      },
      {
        heading: "Fai da te o tour operator? Chiedi chi modifica le prenotazioni",
        paragraphs: [
          "Immagina che la mattina del terzo giorno piova a Jeti-Oguz. Preferisci visitare Karakol e rimandare al giorno dopo la gita alle rocce. Se viaggi in autonomia, tocca a te spostare l’appuntamento con l’eventuale guida locale e avvertire la struttura di Cholpon-Ata che arriverai tardi.",
          "Prima di pagare, proporrei lo stesso esempio al tour operator. Chi prenota le camere e organizza la camminata? Chi puoi chiamare la mattina stessa? Fino a che ora si può spostare l’escursione? Quanto costa annullarla e chi deve autorizzare eventuali ore extra dell’autista? Chiedi di mettere per iscritto le risposte insieme al totale per il gruppo.",
        ],
      },
      {
        heading: "Viaggio di gruppo, tour privato o guida per un giorno?",
        paragraphs: [
          "Se viaggi da solo e le date e il ritmo ti vanno bene, informati sul prezzo di un posto in un tour di gruppo. Chiedi quanti partecipanti servono per confermare la partenza, cosa succede se non si raggiunge il minimo e se c’è un supplemento per la singola. I costi del tour guidato nella tabella si riferiscono a un veicolo riservato a te e ai tuoi compagni di viaggio.",
          "Se per camminare più a lungo a Kok-Jayik vorresti poter posticipare il pranzo di due ore, chiedi un itinerario privato e concorda il tempo a disposizione con la guida. Puoi anche guidare fino a Karakol e prenotare una guida locale solo per il terzo giorno. Aggiungi al budget del noleggio il suo compenso e il trasferimento se lasci l’auto in albergo.",
        ],
      },
    ],
    tip: "Nella sezione dedicata alle date e ai pernottamenti, assegna una notte a ciascuna delle due soste a Karakol. Così sulla mappa resta una giornata intera per Jeti-Oguz. In albergo prenota due notti consecutive.",
    mapLabel: "Vedi il percorso di cinque giorni",
    relatedLabel: "Confronta le spese nel calcolatore",
  },
};
