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
  published: "2026-12-20", updated: "2026-12-20",
  inquiry: {
    ru: { label: "Сравнить варианты на мои даты", context: "Хотим за пять дней съездить из Бишкека через Чолпон-Ату и Каракол к скалам «Семь Быков» и обратно. Помогите сравнить аренду внедорожника и джип-тур с водителем-гидом на наши даты с одинаковыми ночёвками и питанием." },
    en: { label: "Compare both options for my dates", context: "We have five days to travel from Bishkek to the Seven Bulls via Cholpon-Ata and Karakol and back. Please quote a rental 4×4 and a private jeep tour with a driver-guide for our dates, allowing for the same meals and overnight stays." }, fr: { label: "Comparer les deux options pour mes dates", context: "Nous avons cinq jours pour voyager de Bichkek aux Sept Bulls via Cholpon-Ata et Karakol et retour. Veuillez citer une location 4×4 et un circuit privé en jeep avec chauffeur-guide pour nos dates, permettant les mêmes repas et nuitées." }, it: { label: "Confronta entrambe le opzioni per le mie date", context: "Abbiamo cinque giorni per viaggiare da Bishkek ai Sette Bulls via Cholpon-Ata e Karakol e ritorno. Vi preghiamo di citare un noleggio 4×4 e un tour privato in jeep con guida per le nostre date, permettendo gli stessi pasti e pernottamenti." },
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
    description: "Сравните расходы на аренду внедорожника и тур с водителем-гидом для двоих и четверых. Пять дней на Иссык-Куле, четыре ночи и 860 км из Бишкека и обратно.",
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
    ],
    tip: "В разделе «Даты и ночёвки» поставьте по одной ночи у каждой из двух отметок Каракола. Так на карте останется отдельный день для Джети-Огуза. В гостинице забронируйте две ночи подряд.",
    mapLabel: "Маршрут на пять дней",
    relatedLabel: "Сравнить расходы в калькуляторе",
  },
  en: {
    title: "Self-drive or a guided jeep tour in Kyrgyzstan?",
    description: "Compare a rental 4×4 with a private driver-guide for two or four guests on the same five-day, 860 km trip from Bishkek to Issyk-Kul and Jeti-Oguz.",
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
    ],
    tip: "Under dates and overnight stays, assign one night to each Karakol pin. That keeps a full day on the map for Jeti-Oguz. At the hotel, book two consecutive nights.",
    mapLabel: "Open the five-day route",
    relatedLabel: "Compare costs in the calculator",
  },
  fr: {
    title: "Voyager en voiture de location ou en 4×4 avec un guide au Kirghizistan ?",
    description: "Comparez une location 4×4 avec un chauffeur-guide privé pour deux ou quatre personnes le même jour, 860 km de Bichkek à Issyk-Koul et Jeti-Oguz.",
    category: "Budget des voyages",
    alt: "Un voyageur et son guide étudiant une carte répartie sur le capot d’une voiture",
    lead: "Pour un couple qui voyage de Bichkek aux falaises rouges de Jeti-Oguz, un chauffeur-guide ajoute 325 $ chacun à ce voyage de cinq jours. Invitez un autre couple et la différence tombe à 162,50 $ chacun. Voici comment les chiffres fonctionnent avec quatre nuits dans les mêmes endroits de chaque façon.",
    tableTitle: "Cinq jours à KyrgyzMap taux d’échantillonnage",
    rows: [
      ["Deux invités, auto-drive", "1 386,63 $ au total, soit environ 693 $ chacun."],
      ["Deux invités avec chauffeur-guide", "2 036,63 $ au total, soit environ 1 018 $ chacun."],
      ["Quatre invités, auto-conduite", "1 876,63 $ au total, soit environ 469 $ chacun."],
      ["Quatre invités avec chauffeur-guide", "2 526,63 $ au total, soit environ 632 $ chacun."],
      ["Dépôt de loyer", "700 $ par véhicule. Ces totaux supposent un remboursement complet."],
    ],
    sections: [
      {
        heading: "Un itinéraire avec quatre nuitées",
        paragraphs: [
          "Jour 1. Conduire à environ 257 km de Bichkek à Cholpon-Ata et passer la nuit au bord du lac Issyk-Koul. Le lendemain, suivez la rive nord pendant 141 km jusqu’à Karakol. Reste là-bas deux nuits consécutives.",
          "Jour 3. Rendez-vous sur les falaises des Seven Bulls par Jeti-Oguz Resort. Le trajet aller-retour est d’environ 63 km. Faites un pique-nique et marchez dans la vallée ou retournez à Karakol à temps pour un bol de frêne-fu à Bugu Bazaar.",
          "Jour 4. Retourne à Cholpon-Ata pour ta dernière nuit. Cela laisse environ 258 km à Bichkek le cinquième jour. La carte place tout le voyage à environ 860 km et 141⁄2 heures de conduite avant les pauses.",
        ],
        photo: {
          ...cliffs, alt: "La crête rouge des Sept Taureaux au-dessus des épinettes à Jeti-Oguz",
          caption: "Les deux voyages atteignent les falaises le troisième jour. Si vous voulez marcher plus loin dans la vallée, acceptez votre guide quand et où se retrouver à la voiture.",
        },
      },
      {
        heading: "Qu’est-ce qui se passe dans chaque estimation ?",
        paragraphs: [
          "Utilisation KyrgyzMap, les tarifs de base de décembre 2026, quatre nuits à 30 $ et cinq jours de repas à 25 $ s’élèvent à 245 $ par invité. Ça fait 490 $ pour deux personnes ou 980 $ pour quatre.",
          "Une location de 4×4 à 140 $ par jour coûte 700 $. La calculatrice ajoute 196,63 $ pour le kilométrage à 20 som par kilomètre, en utilisant un taux de planification de 87,5 som au dollar. Cela porte le transport automoteur à 896,63 $.",
          "Lors du voyage guidé, les mêmes cinq jours de transport s’élèvent à 1 546,63 $. Cela couvre le kilométrage pour une jeep et le chauffeur-guide, temps, repas et nuit séjours. Dans les deux cas, ajoutez le budget de nourriture et d’hébergement pour votre groupe.",
        ],
      },
      {
        heading: "Pourquoi le dépôt peut rendre la location plus cher",
        paragraphs: [
          "Quatre personnes doivent permettre 2 576,63 $ pour le voyage en auto-conduite, y compris le dépôt. Ça vous donne 50 $ au-dessus du voyage guidé. Une fois que la compagnie de location a retourné le montant complet de 700 $, votre groupe a dépensé 1 876,63 $. Vous conduire vous-mêmes économise 650 $.",
          "Un couple partage ça 650 $ de deux façons. Quatre personnes l’ont divisée de quatre façons, à condition que chacun et ses bagages soient en forme dans une jeep. À six invités, la calculatrice ajoute une seconde jeep et un chauffeur à la visite. Vous devrez également payer une deuxième location si vous prenez deux voitures.",
        ],
      },
      {
        heading: "Quand un chauffeur-guide vaut-il le coût supplémentaire ?",
        paragraphs: [
          "Si vous aimez conduire, comme choisir vos propres plages et sont heureux de réserver vos séjours, je commencerais par une location. Demandez un deuxième pilote. Vérifiez le total une fois que vous avez inclus toute assurance supplémentaire, frais de livraison et frais de kilométrage.",
          "Si une personne conduisait tous les 860 km, parlez de ce que vous voulez faire le troisième jour. En visite, vous pouvez demander au guide de planifier une promenade depuis la station vers Kok-Jayik. Vérifiez s’ils vous rejoindront sur le sentier, combien de temps vous aurez et ce qui coûte plus.",
          "Cet exemple laisse de côté les vols, les excursions payées, les frais d’entrée, l’assurance supplémentaire et la livraison de véhicules. Demandez deux devis pour vos dates et vérifiez d’abord le petit déjeuner. Si votre tarif de chambre l’inclut, réduisez l’indemnité de repas dans les deux budgets.",
        ],
      },
    ],
    tip: "Sous les dates et les nuitées, assignez une nuit à chaque épingle Karakol. Ça fait une journée entière sur la carte pour Jeti-Oguz. À l’hôtel, réservez deux nuits consécutives.",
    mapLabel: "Ouvrir le parcours de cinq jours",
    relatedLabel: "Comparer les coûts dans la calculatrice",
  },
  it: {
    title: "Auto-guida o un tour guidato in jeep in Kirghizistan?",
    description: "Confronta un noleggio 4×4 con guida privata per due o quattro ospiti sulla stessa cinque giorni, 860 km di viaggio da Bishkek a Issyk-Kul e Jeti-Oguz.",
    category: "Bilancio di viaggio",
    alt: "Un viaggiatore e la sua guida studiano una mappa diffusa sul cofano di un'auto",
    lead: "Per una coppia che viaggia da Bishkek alle scogliere rosse di Jeti-Oguz, una guida-autista aggiunge $325 ciascuno a questo viaggio di cinque giorni. Invita un'altra coppia e la differenza scende a $162.50 ciascuno. Ecco come i numeri funzionano con quattro notti negli stessi luoghi in entrambi i modi.",
    tableTitle: "Cinque giorni KyrgyzMap Tassi di campione",
    rows: [
      ["Due ospiti, auto-guida", "$1,386.63 in totale, circa $693 ciascuno."],
      ["Due ospiti con guida", "2.036,63 USD in totale, circa 1.018 USD a persona."],
      ["Quattro ospiti, auto-guida", "1.876,63 dollari in totale, circa 469 dollari ciascuno."],
      ["Quattro ospiti con guida", "$2,526.63 in totale, circa $632 ciascuno."],
      ["Deposito cauzionale", "700 dollari per veicolo. Questi totali assumono un rimborso completo."],
    ],
    sections: [
      {
        heading: "Un percorso con quattro pernottamenti",
        paragraphs: [
          "Giorno 1. Guidare circa 257 km da Bishkek a Cholpon-Ata e passare la notte da Lake Issyk-Kul. Il giorno dopo, seguire la riva nord per altri 141 km a Karakol. Restate lì per due notti consecutive.",
          "Giorno 3. Dirigetevi verso le scogliere dei Seven Bulls di Jeti-Oguz Resort. Il giro è di circa 63 km. Fai un picnic e cammina nella valle o torna a Karakol in tempo per una ciotola di ashlan-fu a Bugu Bazaar.",
          "Giorno 4. Torna a Cholpon-Ata per la tua ultima notte. Questo lascia circa 258 km a Bishkek il giorno 5. La mappa mette l'intero viaggio a circa 860 km e 14 ore e mezzo di guida prima delle pause.",
        ],
        photo: {
          ...cliffs, alt: "La cresta rossa dei Sette Bulls sopra gli alberi di abete a Jeti-Oguz",
          caption: "Entrambi i viaggi raggiungono le scogliere il giorno tre. Se volete camminare più in alto sulla valle, concordate con la vostra guida quando e dove incontrarvi in macchina.",
        },
      },
      {
        heading: "Che cosa succede in ogni stima?",
        paragraphs: [
          "Utilizzo KyrgyzMapIl dicembre 2026 prezzi base, quattro notti a $30 e cinque giorni di pasti a $25 arrivano a $245 per ospite. Questo è $490 per due persone o $ 980 per quattro.",
          "Un noleggio 4×4 a $140 al giorno costa $700. Il calcolatore aggiunge $196.63 per chilometraggio a 20 som per chilometro, utilizzando un tasso di pianificazione di 87.5 som al dollaro. Questo porta il trasporto auto-guidato a $ 896.63.",
          "Durante la visita guidata, gli stessi cinque giorni di trasporto arrivano a $1,546.63. Che copre chilometraggio per una jeep e il tempo della guida del conducente, pasti e pernottamenti. In entrambi i casi, aggiungere il budget per il cibo e l'alloggio per il vostro gruppo.",
        ],
      },
      {
        heading: "Perché il deposito può rendere il noleggio look più costoso",
        paragraphs: [
          "Quattro persone devono consentire $2,576.63 per il viaggio self-drive compreso il deposito. Questo ti mette 50 dollari sopra la visita guidata. Una volta che la società di noleggio restituisce il pieno $700, il gruppo ha speso $1,876.63. Guidare voi stessi risparmia $650.",
          "Una coppia si divide che $650 due modi. Quattro persone lo hanno diviso quattro modi, a condizione che tutti e i loro bagagli si adattano in una jeep. A sei ospiti la calcolatrice aggiunge una seconda jeep e autista al tour. Dovrai anche pagare un secondo noleggio se prendi due auto.",
        ],
      },
      {
        heading: "Quando è una guida del conducente vale il costo aggiuntivo?",
        paragraphs: [
          "Se entrambi vi piace guidare, come scegliere le vostre spiagge e sono felice di prenotare i vostri soggiorni, io inizierei con un noleggio. Chiedi di aggiungere un secondo autista. Controllare il totale una volta che hai incluso qualsiasi assicurazione extra, spese di consegna e spese di chilometraggio.",
          "Se una persona guidasse tutti gli 860 km, parla attraverso quello che vuoi fare il terzo giorno. In un tour, si potrebbe chiedere alla guida di pianificare una passeggiata dal resort verso Kok-Jayik. Controlla se ti raggiungeranno sul sentiero, quanto tempo avrai e quali costi extra.",
          "Questo esempio lascia fuori i voli, le escursioni a pagamento, le tasse di entrata, l'assicurazione extra e la consegna del veicolo. Chiedi due preventivi per le tue date e controlla prima la colazione. Se il tasso di camera include, ridurre l'indennità di pasto in entrambi i bilanci.",
        ],
      },
    ],
    tip: "Sotto le date e i pernottamenti, assegnare una notte a ogni perno Karakol. Questo continua una giornata intera sulla mappa per Jeti-Oguz. All'hotel, prenota due notti consecutive.",
    mapLabel: "Aprire la rotta di cinque giorni",
    relatedLabel: "Confronta i costi nella calcolatrice",
  },
};
