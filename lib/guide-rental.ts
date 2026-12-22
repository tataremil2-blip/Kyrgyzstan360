import type { TravelGuide } from "./travel-guides";

const arashan = {
  src: "/field/arashan-river.webp", position: "50% 62%",
};

export const rentalGuide: TravelGuide = {
  slug: "kyrgyzstan-car-rental",
  published: "2026-12-20", updated: "2026-12-20",
  inquiry: {
    ru: { label: "Подобрать машину для маршрута", context: "Планирую взять машину в Бишкеке и поехать через Чолпон-Ату в Каракол и обратно. Подскажите условия аренды, страховку, залог и лимит пробега. Отдельно интересует трансфер в Алтын-Арашан." },
    en: { label: "Find a car for my route", context: "I’d like to rent a car in Bishkek for a return trip to Karakol via Cholpon-Ata. Please confirm rental terms, insurance, deposit and mileage allowance, and quote a separate transfer to Altyn Arashan." }, fr: { label: "Trouver une voiture pour mon itinéraire", context: "J’aimerais louer une voiture à Bichkek pour un voyage de retour à Karakol via Cholpon-Ata. Veuillez confirmer les conditions de location, l’assurance, le dépôt et l’indemnité de kilométrage, et devisez un transfert séparé à Altyn Arashan." }, it: { label: "Trova una macchina per il mio percorso", context: "Vorrei noleggiare un'auto in Bishkek per un viaggio di ritorno a Karakol via Cholpon-Ata. Si prega di confermare i termini di noleggio, assicurazione, deposito e assegni di chilometraggio, e citare un trasferimento separato a Altyn Arashan." },
  },
  image: "/field/jeep-road.webp",
  imagePosition: "50% 59%",
  map: "/map?stops=bishkek,cholpon-ata,karakol,cholpon-ata,bishkek",
  related: "/trip-calculator",
  sources: [
    { label: "Финнадзор КР · ОСАГО", href: "https://fsa.gov.kg/2025/06/17/осаго-твоя-защита-на-дороге/" },
    { label: "AutoPark · Rental conditions", href: "https://autopark.kg/en/rental-conditions/" },
    { label: "CarRental.KG · § 5 (PDF)", href: "https://carrental.kg/wp-content/uploads/2026/03/Car-Rental-KG-Rental-Contract.pdf#page=3" },
    { label: "Karakol.kg · Altyn Arashan", href: "https://karakol.kg/en/places/valley/" },
  ],
  ru: {
    title: "Аренда авто в Кыргызстане — цены, страховка и дороги",
    description: "Сколько стоит взять машину в Бишкеке на четыре дня? Сравните три класса авто, проверьте залог, франшизу и ограничения на горных дорогах у Каракола.",
    category: "Прокат авто",
    alt: "Внедорожник на грунтовой дороге в предгорьях к югу от Бишкека",
    lead: "До Каракола вы хотите ехать вдоль Иссык-Куля, а потом подняться к горячим источникам Алтын-Арашана. Стоит ли ради одного ущелья брать внедорожник на всю поездку? Я бы сначала открыл в договоре список дорог, куда прокат запрещает заезжать даже на полном приводе.",
    tableTitle: "Аренда в Бишкеке на четыре дня",
    rows: [
      ["Легковая машина", "60 USD в день, 240 USD за четыре дня."],
      ["Кроссовер", "100 USD в день, 400 USD за четыре дня."],
      ["Внедорожник", "140 USD в день, 560 USD за четыре дня."],
      ["Пробег до Каракола и обратно", "Около 797 км. В примере добавляем 182,26 USD на дорогу."],
      ["Возвратный залог", "В расчёте KyrgyzMap ещё 700 USD на машину. Уточните сумму и срок возврата в прокате."],
    ],
    sections: [
      {
        heading: "Сколько денег отложить на машину",
        paragraphs: [
          "Возьмём четыре оплаченных дня. В первый едем из Бишкека в Чолпон-Ату, во второй добираемся до Каракола. На третий возвращаемся в Чолпон-Ату, на четвёртый сдаём машину в Бишкеке. В таблице — базовые ставки KyrgyzMap за декабрь 2026 года. Цену на свои даты запросите у проката.",
          "К аренде кроссовера за 400 долларов прибавьте 182,26 доллара на пробег. Калькулятор закладывает 20 сомов на километр при условном курсе 87,5 сома за доллар. Получается 582,26 доллара за машину и дорогу. С учётом залога понадобится 1 282,26 доллара. Жильё, еду, доплату за страховку и подачу машины считаем отдельно.",
          "Проверьте, как считают километры. Допустим, вам дают по 200 км в сутки. При общем лимите в 800 км на четыре дня остаётся меньше трёх километров запаса даже без заезда к отелю. При строгом суточном лимите вы превысите его уже в первый день. До Чолпон-Аты около 257 км.",
        ],
      },
      {
        heading: "Где пересесть на местную машину",
        paragraphs: [
          "Для дороги вдоль северного берега я бы запросил цены на легковую машину и кроссовер. Перед выбором попросите хозяев жилья показать последний участок от трассы до парковки, особенно если дом стоит у самой воды.",
          "Горную дорогу от Ак-Суу к источникам проверьте отдельно. Например, в пункте 5.1 договора CarRental.KG Алтын-Арашан входит в список запрещённых направлений. Это условие конкретной компании. Отправьте свой маршрут в прокат и получите письменное подтверждение для выбранной машины.",
          "Для поездки к источникам добавьте пятый день и вторую ночь в Караколе. Оставьте машину на согласованной с хозяевами парковке и закажите местный внедорожник с водителем туда и обратно. К смете прибавьте ещё сутки аренды, ночлег, питание и трансфер. Уточните, заберут ли вас в Караколе или придётся отдельно ехать до Ак-Суу.",
        ],
        photo: {
          ...arashan, alt: "Бурная река в долине Алтын-Арашан под летними облаками",
          caption: "В Алтын-Арашане договоритесь о встрече у конкретного моста или гостевого дома. Сохраните точку на телефоне до выезда из Каракола.",
        },
      },
      {
        heading: "Чем отличаются ОСАГО, франшиза и залог",
        paragraphs: [
          "ОСАГО покрывает ответственность за вред другим людям и их имуществу в пределах установленных лимитов. Чтобы понять, кто оплатит ремонт арендованного автомобиля, попросите показать условия страхования самой машины.",
          "Франшиза — часть убытка по страховому случаю, которую вы оплачиваете сами. Залог — деньги, которые прокат временно удерживает в обеспечение договора. Спросите, может ли сумма к оплате превысить залог и как считают франшизу, если за поездку произошло два отдельных случая.",
          "Для проверки возьмите конкретный пример. Из-под колеса грузовика вылетел камень, на лобовом стекле появилась трещина. Кто платит? У AutoPark, например, базовая страховка исключает стекло и шины. В своём договоре проверьте также днище, ущерб от воды и эвакуацию с грунтовой дороги.",
        ],
      },
      {
        heading: "Что записать при выдаче и возврате",
        paragraphs: [
          "До оплаты уточните требования к возрасту, стажу и документам каждого водителя. Для иностранных прав заранее проверьте, нужны ли международное водительское удостоверение или перевод. Впишите в договор всех, кто сядет за руль.",
          "При дневном свете снимите машину со всех сторон, крупно — стёкла, диски и шины. Внесите сколы и царапины в акт. Сфотографируйте пробег и уровень топлива, проверьте запаску, домкрат и баллонный ключ.",
          "Сохраните номер помощи и инструкции проката на случай поломки или ДТП. Перед сдачей повторите съёмку, попросите подписать акт возврата и подтвердить письменно сумму и дату возврата залога.",
        ],
      },
    ],
    tip: "Пришлите в прокат время получения и возврата машины с точностью до часа. Если забрать её утром и сдать вечером последнего дня, уточните заранее, сколько оплаченных суток появится в договоре.",
    mapLabel: "До Каракола и обратно",
    relatedLabel: "Сравнить аренду и тур на пять дней",
  },
  en: {
    title: "Car rental in Kyrgyzstan — prices, insurance and roads",
    description: "Price a four-day rental from Bishkek to Karakol, compare three vehicle classes and check your deposit, insurance excess and mountain road restrictions.",
    category: "Car rental",
    alt: "A 4×4 on a dirt road in the foothills south of Bishkek",
    lead: "You want to drive along Lake Issyk-Kul to Karakol, then head up to the hot springs at Altyn Arashan. Is it worth hiring a 4×4 for the whole trip just for that one valley? I’d start with the list of roads the rental company rules out even for four-wheel drives.",
    tableTitle: "A four-day rental from Bishkek",
    rows: [
      ["Sedan", "$60 a day, $240 for four days."],
      ["Crossover", "$100 a day, $400 for four days."],
      ["4×4", "$140 a day, $560 for four days."],
      ["Return drive to Karakol", "About 797 km. We allow $182.26 for mileage."],
      ["Refundable deposit", "KyrgyzMap allows another $700 per car. Check the amount and release date with the rental company."],
    ],
    sections: [
      {
        heading: "How much should you set aside for the car?",
        paragraphs: [
          "Allow four paid rental days. Drive from Bishkek to Cholpon-Ata on day one and continue to Karakol on day two. Return to Cholpon-Ata on day three and drop off the car in Bishkek on day four. The table uses KyrgyzMap’s December 2026 base rates. Ask the rental company for a quote for your dates.",
          "Add $182.26 for mileage to the $400 crossover rental. The calculator allows 20 som per kilometre at a planning rate of 87.5 som to the dollar. That brings the car and running costs to $582.26. Allow $1,282.26 including the deposit. Budget separately for accommodation, food, extra insurance and delivery.",
          "Check how the company counts kilometres. Suppose your agreement allows 200 km per day. If you can pool 800 km over four days, you have less than 3 km to spare before you even turn off for your hotel. With a strict daily cap, you’d go over on day one. It’s about 257 km to Cholpon-Ata.",
        ],
      },
      {
        heading: "Where to switch to a local vehicle",
        paragraphs: [
          "For the north shore drive, I’d ask for quotes on a sedan and a crossover. Before choosing, ask your hosts to show you the last stretch between the main road and the car park, especially if the house is down by the water.",
          "Check the mountain road from Ak-Suu to the springs separately. For example, section 5.1 of CarRental.KG’s agreement lists Altyn Arashan as off limits. Each company sets its own terms. Send your itinerary to the rental desk and get written approval for the car you plan to hire.",
          "To visit the springs, add a fifth day and a second night in Karakol. Arrange parking with your hosts and book a local 4×4 and driver for the return trip. Add another day’s rental, accommodation, food and the transfer to your budget. Ask whether the driver will collect you in Karakol or meet you in Ak-Suu.",
        ],
        photo: {
          ...arashan, alt: "The fast-flowing Arashan River under summer clouds",
          caption: "Pick a specific bridge or guesthouse in Altyn Arashan for the return journey. Save the meeting point on your phone before leaving Karakol.",
        },
      },
      {
        heading: "Third-party cover, insurance excess and the deposit",
        paragraphs: [
          "Kyrgyzstan’s compulsory third-party insurance, OSAGO, covers liability for injury to others and damage to their property up to statutory limits. Ask to see the cover for the hire car itself to find out who pays for repairs.",
          "The excess, or deductible, is your share of a covered loss. The deposit is money the rental company holds as security. Ask if you could owe more than the deposit and how the excess works if you have two separate incidents.",
          "Try a specific question. A stone flies up from a passing lorry and cracks the windscreen. Who pays? AutoPark, for example, excludes the windscreen and tyres from basic cover. Check your own terms for the underbody, water damage and recovery from an unpaved road as well.",
        ],
      },
      {
        heading: "What to record at pickup and return",
        paragraphs: [
          "Before paying, check the minimum age, driving experience and paperwork for each driver. If your licence was issued abroad, check whether you need an international driving permit or a translation. Have everyone who will drive named on the agreement.",
          "Photograph all sides of the car in daylight, with close-ups of the glass, rims and tyres. Mark chips and scratches on the condition report. Photograph the odometer and fuel gauge, then check the spare wheel, jack and wheel wrench.",
          "Save the assistance number and the company’s instructions for a breakdown or collision. Take the same photos at drop-off, ask for a signed return report and get the amount and timing of your deposit refund in writing.",
        ],
      },
    ],
    tip: "Give the rental company the exact pickup and return times. If you collect the car in the morning and return it in the evening on your last day, check how many rental days they’ll charge.",
    mapLabel: "Map the return trip to Karakol",
    relatedLabel: "Compare a five-day rental and tour",
  },
  fr: {
    title: "Location de voiture au Kirghizistan — prix, assurance et routes",
    description: "Prix une location de quatre jours de Bichkek à Karakol, comparez trois classes de véhicules et vérifiez votre dépôt, l’excédent d’assurance et les restrictions de la route de montagne.",
    category: "Location de voiture",
    alt: "A 4×4 sur une route de terre dans les contreforts au sud de Bichkek",
    lead: "Vous voulez conduire le long du lac Issyk-Koul à Karakol, puis vous dirigez vers les sources thermales d’Altyn Arashan. Est-ce que ça vaut la peine d’engager un 4×4 pour tout le voyage juste pour cette vallée ? Je commencerais par la liste des routes que la société de location exclut même pour les quatre roues motrices.",
    tableTitle: "Une location de quatre jours chez Bichkek",
    rows: [
      ["Sedan", "60 $ par jour, 240 $ pour quatre jours."],
      ["Transbordement", "100 $ par jour, 400 $ pour quatre jours."],
      ["4×4", "140 $ par jour, 560 $ pour quatre jours."],
      ["Retour en voiture à Karakol", "Environ 797 km. Nous permettons 182,26 $ pour le kilométrage."],
      ["Dépôt remboursable", "KyrgyzMap permet un autre $700 par voiture. Vérifiez le montant et la date de sortie auprès de la société de location."],
    ],
    sections: [
      {
        heading: "Combien devriez-vous réserver pour la voiture ?",
        paragraphs: [
          "Conservez quatre jours de location payés. Conduire de Bichkek à Cholpon-Ata le premier jour et continuer à Karakol le deuxième jour. Retour à Cholpon-Ata le troisième jour et déposer la voiture à Bichkek le quatrième jour. Le tableau utilise KyrgyzMap, décembre 2026 taux de base. Demandez à la location un devis pour vos dates.",
          "Ajoutez 182,26 $ pour le kilométrage de la location de 400 $ de crossover. La calculatrice permet 20 som par kilomètre à un taux de planification de 87,5 som par rapport au dollar. Cela porte les frais de voiture et d’exploitation à 582,26 $. Dédommager 1 282,26 $, y compris le dépôt. Budget séparé pour l’hébergement, la nourriture, l’assurance supplémentaire et la livraison.",
          "Vérifiez comment la compagnie compte des kilomètres. Supposons que votre accord permet 200 km par jour. Si vous pouvez faire une piscine de 800 km sur quatre jours, vous avez moins de 3 km à épargner avant même d’éteindre votre hôtel. Avec un plafond quotidien strict, vous iriez le premier jour. Il est à environ 257 km de Cholpon-Ata.",
        ],
      },
      {
        heading: "Où passer à un véhicule local",
        paragraphs: [
          "Pour la conduite sur la rive nord, je vous demande des citations sur une berline et un crossover. Avant de choisir, demandez à vos hôtes de vous montrer le dernier tronçon entre la route principale et le parking, surtout si la maison est en bas de l’eau.",
          "Vérifiez la route de montagne d’Ak-Suu aux sources séparément. Par exemple, la section 5.1 de l’accord CarRental.KG, liste Altyn Arashan comme hors limites. Chaque entreprise fixe ses propres conditions. Envoyez votre itinéraire au bureau de location et obtenez l’approbation écrite de la voiture que vous prévoyez louer.",
          "Pour visiter les sources, ajoutez un cinquième jour et une deuxième nuit à Karakol. Placez un parking avec vos hôtes et réservez un 4×4 local et un chauffeur pour le voyage de retour. Ajoutez un autre jour à votre budget. Demandez si le chauffeur vous recueillera à Karakol ou vous rencontrera à Ak-Suu.",
        ],
        photo: {
          ...arashan, alt: "La rivière Arashan, qui coule rapidement sous les nuages d’été",
          caption: "Choisissez un pont ou une maison d’hôtes à Altyn Arashan pour le voyage de retour. Sauvez le point de rencontre sur votre téléphone avant de quitter Karakol.",
        },
      },
      {
        heading: "Couverture de tiers, excédent d’assurance et dépôt",
        paragraphs: [
          "L’assurance obligatoire de tiers, OSAGO, couvre la responsabilité pour le préjudice causé à autrui et le dommage à leurs biens dans les limites légales. Demandez à voir la couverture de la voiture de location elle-même pour savoir qui paie pour les réparations.",
          "L’excédent, ou franchise, est votre part d’une perte couverte. Le dépôt est de l’argent que la société de location détient en garantie. Demandez si vous pourriez devoir plus que le dépôt et comment fonctionne l’excédent si vous avez deux incidents distincts.",
          "Essayez une question spécifique. Une pierre vole d’un camion passant et fissure le pare-brise. Qui paie ? AutoPark, par exemple, exclut le pare-brise et les pneus du couvercle de base. Vérifiez vos propres conditions pour le dessous, les dommages d’eau et la récupération d’une route non pavée ainsi.",
        ],
      },
      {
        heading: "Que faire pour enregistrer à la cueillette et retour",
        paragraphs: [
          "Avant de payer, vérifiez l’âge minimum, l’expérience de conduite et la paperasse pour chaque conducteur. Si votre permis a été délivré à l’étranger, vérifiez si vous avez besoin d’un permis de conduire international ou d’une traduction. Que tous ceux qui vont conduire portent le nom de l’accord.",
          "Photographier tous les côtés de la voiture en plein jour, avec des gros plans du verre, des jantes et des pneus. Marquer les jetons et les rayures sur le rapport de condition. Photographiez l’odomètre et le jaugeur de carburant, puis vérifiez la roue de secours, le vérin et la clé de roue.",
          "Sauvegardez le numéro d’assistance et les instructions de la compagnie pour une panne ou une collision. Prenez les mêmes photos à la dépose, demandez un rapport de retour signé et obtenez le montant et le moment de votre remboursement par écrit.",
        ],
      },
    ],
    tip: "Donnez à la société de location les heures exactes de ramassage et de retour. Si vous ramassez la voiture le matin et la retournez le soir de votre dernier jour, vérifiez combien de jours de location ils vont payer.",
    mapLabel: "Carte du voyage de retour à Karakol",
    relatedLabel: "Comparez une location de cinq jours et une visite",
  },
  it: {
    title: "Noleggio auto in Kirghizistan — prezzi, assicurazione e strade",
    description: "Prezzo un noleggio di quattro giorni da Bishkek a Karakol, confrontare tre classi di veicoli e controllare il deposito, eccesso di assicurazione e restrizioni di strada di montagna.",
    category: "Noleggio auto",
    alt: "A 4×4 su una strada sterrata ai piedi delle colline a sud di Bishkek",
    lead: "Si desidera guidare lungo il lago Issyk-Kul a Karakol, poi dirigersi fino alle sorgenti calde a Altyn Arashan. Vale la pena assumere un 4×4 per tutto il viaggio solo per quella valle? Comincierei con l'elenco delle strade che la società di noleggio governa anche per le trazioni a quattro ruote.",
    tableTitle: "Un noleggio di quattro giorni da Bishkek",
    rows: [
      ["Danese", "60 USD al giorno, 240 USD per quattro giorni."],
      ["Crossover", "100 dollari al giorno, 400 dollari per quattro giorni."],
      ["4×4", "140 USD al giorno, 560 USD per quattro giorni."],
      ["Ritorno alla guida per Karakol", "Circa 797 km. Permettiamo di $182.26 per chilometraggio."],
      ["Deposito rimborsabile", "KyrgyzMap permette un altro $700 per auto. Controllare la data di rilascio e di importo con la società di noleggio."],
    ],
    sections: [
      {
        heading: "Quanto dovresti mettere da parte per la macchina?",
        paragraphs: [
          "Consentire quattro giorni di noleggio pagati. Guidare da Bishkek a Cholpon-Ata il primo giorno e continuare a Karakol il secondo giorno. Torna a Cholpon-Ata il giorno tre e lascia la macchina a Bishkek il giorno quattro. La tabella utilizza KyrgyzMap’s dicembre 2026 tassi base. Chiedi alla società di noleggio un preventivo per le tue date.",
          "Aggiungi $182.26 per chilometraggio al noleggio crossover $400. Il calcolatore permette 20 som per chilometro ad un tasso di pianificazione di 87.5 som al dollaro. Questo porta l'auto e i costi di esecuzione a $582.26. Consentire $1,282.26 compreso il deposito. Bilancio separatamente per alloggio, cibo, assicurazione extra e consegna.",
          "Controllare come l'azienda conta chilometri. Supponiamo che il vostro accordo permetta 200 km al giorno. Se è possibile piscina 800 km in quattro giorni, si dispone di meno di 3 km di ricambio prima ancora di spegnersi per il vostro hotel. Con un tappo giornaliero rigoroso, si sarebbe andare avanti il primo giorno. Si trova a circa 257 km da Cholpon-Ata.",
        ],
      },
      {
        heading: "Dove passare a un veicolo locale",
        paragraphs: [
          "Per la guida della riva nord, chiederei preventivi su una berlina e un crossover. Prima di scegliere, chiedi ai tuoi padroni di casa di mostrarti l'ultimo tratto tra la strada principale e il parcheggio, soprattutto se la casa è giù dall'acqua.",
          "Controllare la strada di montagna da Ak-Suu alle sorgenti separatamente. Per esempio, la sezione 5.1 dell’accordo di CarRental.KG elenca Altyn Arashan come limiti off. Ogni azienda stabilisce i propri termini. Invia il tuo itinerario alla scrivania e ricevi l'approvazione scritta per l'auto che hai intenzione di noleggiare.",
          "Per visitare le sorgenti, aggiungere un quinto giorno e una seconda notte a Karakol. Organizzare un parcheggio con i padroni di casa e prenotare un locale 4×4 e autista per il viaggio di ritorno. Aggiungi un altro giorno di noleggio, alloggio, cibo e il trasferimento al tuo budget. Chiedi se il conducente ti raccoglierà in Karakol o ti incontrerà in Ak-Suu.",
        ],
        photo: {
          ...arashan, alt: "Il fiume Arashan, che scorre veloce sotto le nuvole estive",
          caption: "Scegli un ponte o una guesthouse specifici ad Altyn Arashan per il viaggio di ritorno. Salvare il punto di incontro sul telefono prima di lasciare Karakol.",
        },
      },
      {
        heading: "Copertura di terzi, eccesso di assicurazione e il deposito",
        paragraphs: [
          "L’assicurazione obbligatoria di terzi del Kirghizistan, OSAGO, copre la responsabilità per le lesioni agli altri e danni alla loro proprietà fino ai limiti di legge. Chiedere di vedere la copertura per l'auto a noleggio stesso per scoprire chi paga per le riparazioni.",
          "L'eccesso, o deducibile, è la vostra parte di una perdita coperta. Il deposito è denaro che la società di noleggio detiene come sicurezza. Chiedere se si potrebbe dover più del deposito e come l'eccesso funziona se si dispone di due incidenti separati.",
          "Prova una domanda specifica. Una pietra vola da un camion di passaggio e rompe il parabrezza. Chi paga? AutoPark, ad esempio, esclude il parabrezza e gli pneumatici dalla copertura di base. Controlla i tuoi termini per il sottocorpo, danni all'acqua e recupero da una strada non asfaltata pure.",
        ],
      },
      {
        heading: "Cosa registrare al pickup e tornare",
        paragraphs: [
          "Prima di pagare, controllare l'età minima, l'esperienza di guida e le carte per ogni driver. Se la licenza è stata rilasciata all'estero, verificare se è necessario un permesso di guida internazionale o una traduzione. Dite a tutti che guideranno il nome dell'accordo.",
          "Fotografa tutti i lati della vettura in luce del giorno, con chiudi di vetro, cerchi e pneumatici. Mark chip e graffi sul rapporto di condizione. Fotografa l'odometro e il contatore, quindi controlla la ruota di ricambio, la chiave di presa e la ruota.",
          "Salvare il numero di assistenza e le istruzioni dell'azienda per una rottura o collisione. Prendere le stesse foto al drop-off, chiedere un rapporto di ritorno firmato e ottenere l'importo e la tempistica del rimborso del deposito per iscritto.",
        ],
      },
    ],
    tip: "Dare alla società di noleggio l'esatto pick-up e tempi di ritorno. Se si raccoglie la macchina al mattino e restituirla la sera il giorno scorso, controllare quanti giorni di noleggio carica.",
    mapLabel: "Mappa del viaggio di ritorno a Karakol",
    relatedLabel: "Confronta un noleggio di cinque giorni e tour",
  },
};
