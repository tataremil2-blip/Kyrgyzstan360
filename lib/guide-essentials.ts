import type { TravelGuide } from "./travel-guides";

const airport = {
  src: "/map-photos/163553430.jpg", position: "50% 54%",
  credit: {
    name: "Darafsh", url: "https://commons.wikimedia.org/wiki/File:Manas_International_Airport_By_Darafsh_21.jpg",
    license: "CC0", terms: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
  },
};

export const essentialsGuide: TravelGuide = {
  slug: "kyrgyzstan-travel-tips",
  published: "2026-12-20", updated: "2026-12-20",
  inquiry: {
    ru: { label: "Спланировать первую поездку", context: "Планирую первую поездку в Кыргызстан из Бишкека через Иссык-Куль в Каракол. Помогите выбрать ночёвки, организовать встречу по прилёте и рассчитать расходы на дорогу и проживание." },
    en: { label: "Plan my first trip", context: "I’m planning my first trip to Kyrgyzstan, from Bishkek via Issyk-Kul to Karakol. Please suggest overnight stops, help arrange an airport pickup and estimate transport and accommodation costs." }, fr: { label: "Prévoyez mon premier voyage", context: "Je prévois mon premier voyage au Kirghizistan, de Bichkek en passant par Issyk-Koul à Karakol. Veuillez suggérer des arrêts de nuit, vous aider à organiser un ramassage à l’aéroport et estimer les frais de transport et d’hébergement." }, it: { label: "Organizza il mio primo viaggio", context: "Sto pianificando il mio primo viaggio in Kirghizistan, da Bishkek via Issyk-Kul a Karakol. Si prega di suggerire fermate di notte, aiutare a organizzare un pick-up aeroporto e stimare i costi di trasporto e alloggio." },
  },
  image: "/map-photos/11689054.jpg",
  credit: {
    name: "neiljs", url: "https://commons.wikimedia.org/wiki/File:Osh_Bazaar_in_Bishkek,_Kyrgyzstan-_dried_fruits_and_nuts.jpg",
    license: "CC BY 2.0", terms: "https://creativecommons.org/licenses/by/2.0/",
  },
  map: "/map?stops=bishkek,cholpon-ata,karakol,jyrgalan",
  related: "/trip-calculator",
  sources: [
    { label: "МИД КР · e-Visa", href: "https://www.evisa.e-gov.kg/get_information.php" },
    { label: "eReg · Регистрация", href: "https://ereg.e-gov.kg/" },
    { label: "НБКР · Exchange rates", href: "https://www.nbkr.kg/index1.jsp?item=1562&lang=eng" },
    { label: "O! · SIM & eSIM", href: "https://o.kg/en/chastnym-klientam/sim-card-registration/" },
    { label: "Destination Karakol · Travel information", href: "https://destinationkarakol.com/plan-your-trip/travel-information/" },
    { label: "МЧС КР · 112", href: "https://www.mchs.gov.kg/ru/" },
    { label: "FCDO · Mountain safety", href: "https://www.gov.uk/foreign-travel-advice/kyrgyzstan/safety-and-security" },
  ],
  ru: {
    title: "Первая поездка в Кыргызстан — документы, деньги и связь",
    description: "Где проверить правила въезда в Кыргызстан, как прикинуть запас наличных в сомах, выбрать SIM-карту и подготовиться к поездке в горы без связи.",
    category: "Подготовка к поездке",
    alt: "Прилавки с орехами и сухофруктами на Ошском базаре в Бишкеке",
    lead: "Представьте, что вы вышли из аэропорта «Манас», а телефон пока не подключился к сети. Знаете, где встретиться с водителем и какой адрес назвать, если придётся ехать самим? Я бы начал подготовку с этих двух строк, а потом проверил документы, деньги на дорогу и связь за городом.",
    tableTitle: "Что проверить и когда",
    rows: [
      ["До покупки билетов", "Паспорт, условия въезда, срок пребывания и регистрацию для каждого путешественника."],
      ["До вылета", "Место встречи, адрес первой ночёвки, телефон хозяев и способ оплаты."],
      ["В городе", "Работает ли карта, хватает ли сомов до возвращения и можно ли позвонить с местного номера."],
      ["Перед выездом в горы", "Прогноз, офлайн-карту и время, когда вас ждут на связи. Экстренный номер — 112."],
    ],
    sections: [
      {
        heading: "Как проверить въезд по своему паспорту",
        paragraphs: [
          "На портале e-Visa МИД Кыргызстана откройте раздел «Нужна ли мне виза?» и выберите страну, выдавшую документ, с которым поедете. Уточните требования к сроку действия паспорта, цель поездки и сколько времени можно провести в стране. Если летите с детьми, проверьте документы каждого ребёнка.",
          "Если по пути хотите заехать в Казахстан и вернуться в Кыргызстан, покажите консульству обе даты въезда и названия пограничных переходов. Для электронной визы проверьте, подходят ли выбранные пункты пропуска и хватает ли разрешённых въездов.",
          "Отдельный вопрос — регистрация по месту пребывания. Сроки и исключения зависят от гражданства. Если регистрация нужна, до приезда уточните у принимающей стороны, кто её оформит и когда. На портале eReg можно проверить статус и распечатать талон.",
        ],
      },
      {
        heading: "Сколько сомов взять с собой за город",
        paragraphs: [
          "Валюта Кыргызстана — сом, обозначение KGS. Для первого расчёта посмотрите курс Нацбанка. В обменном пункте спросите, сколько сомов получите на руки за всю сумму с учётом комиссии. Если планируете платить картой, ещё дома узнайте у своего банка, пройдут ли платежи и снятие наличных в Кыргызстане.",
          "В Бишкеке попробуйте оплатить картой небольшую покупку. Для рынка и мелких расходов попросите разменять часть денег. Даже если в отеле вы платили картой, у продавца кураги или водителя может не быть терминала.",
          "Допустим, из Каракола вы едете вдвоём на две ночи в Жыргалан. Если хозяева назвали цену за человека, считайте четыре ночёвки. Если за комнату, умножьте цену на два. Добавьте питание, которое не входит в проживание, дорогу туда и обратно и небольшой запас. Вычтите предоплату и уточните, какую часть остатка нужно привезти наличными.",
        ],
      },
      {
        heading: "SIM-карта, eSIM или роуминг",
        paragraphs: [
          "На пару дней может хватить роуминга. Проверьте до вылета, входит ли Кыргызстан в ваш пакет. Для местной SIM-карты возьмите паспорт в салон оператора. Если телефон поддерживает eSIM, уточните условия активации и есть ли в тарифе местный номер для звонков и SMS. Некоторые туристические пакеты дают только интернет.",
          "Пока вы в городе, отключите Wi-Fi, откройте карту по мобильной сети и позвоните хозяевам. Если будете долго пользоваться местной SIM-картой, спросите у оператора, нужна ли для вашего телефона регистрация по IMEI и в какой срок.",
        ],
        photo: {
          ...airport,
          alt: "Стойка с вывеской SIM в зале аэропорта «Манас»",
          caption: "Аэропорт «Манас». До вылета сохраните адрес жилья и договоритесь о месте встречи на случай, если связь появится только в городе.",
        },
      },
      {
        heading: "Как договориться о встрече без интернета",
        paragraphs: [
          "Скачайте карту всего участка дороги, включая поворот к гостевому дому. Попросите хозяев прислать фотографию ворот и название села на кириллице. Сохраните снимок на телефоне и проверьте в авиарежиме, открываются ли карта и фотография.",
          "Для обратной поездки выберите с водителем заметный ориентир и точное время. Например, «в субботу в 9 утра у ворот гостевого дома со стороны дороги». Сразу договоритесь, сколько ждать и как поступить, если кто-то опоздал.",
        ],
      },
      {
        heading: "Что проверить перед выходом в горы",
        paragraphs: [
          "Назовите страховой компании высшую точку маршрута и вид активности. Уточните, покрывает ли полис поход на такой высоте, поисково-спасательные работы и эвакуацию. Запишите номер полиса и телефон страховой службы помощи на бумаге.",
          "Перед выходом проверьте предупреждения МЧС. Оставьте близкому человеку маршрут, контакты гида и время, когда вы должны выйти на связь. Договоритесь, что делать, если сообщения не будет. В экстренной ситуации звоните 112 и сообщите, где вы, что произошло и сколько человек нуждаются в помощи. В горах покрытие может пропадать.",
        ],
      },
    ],
    tip: "Напишите хозяевам одним сообщением, сколько вас, на какие даты вы приезжаете и сколько уже внесли. Попросите назвать остаток в сомах за всю группу, включая ужины и встречу у дороги. Сохраните ответ рядом с адресом.",
    mapLabel: "Из Бишкека через Каракол в Жыргалан",
    relatedLabel: "Рассчитать расходы на поездку",
  },
  en: {
    title: "Kyrgyzstan travel tips for your first trip",
    description: "Check entry rules for your passport, work out how much cash to carry in Kyrgyz som, choose a SIM or eSIM and plan for stretches without phone coverage.",
    category: "Trip planning",
    alt: "Stalls piled with nuts and dried fruit at Osh Bazaar in Bishkek",
    lead: "You step outside Manas Airport and your phone is still searching for a signal. Where are you meeting your driver? What address would you give a taxi if you had to make your own way into town? I’d write those two details down first, then check the paperwork, cash and phone coverage for the rest of the trip.",
    tableTitle: "What to check and when",
    rows: [
      ["Before booking", "Passport validity, entry rules, permitted stay and registration requirements for each traveller."],
      ["Before flying", "Meeting point, first night’s address, host’s number and how to pay."],
      ["In town", "Test your card, set aside enough som for the return trip and try a call from your local number."],
      ["Before heading into the hills", "Check the forecast and offline map. Set a time to check in. The emergency number is 112."],
    ],
    sections: [
      {
        heading: "How to check the rules for your passport",
        paragraphs: [
          "Open the visa checker on the Kyrgyz Foreign Ministry’s e-Visa portal and select the country that issued the document you’ll travel on. Check passport validity requirements and the length of stay allowed for the purpose of your trip. If children are travelling with you, check each child’s documents separately.",
          "Planning a side trip to Kazakhstan and back? Give the consulate both entry dates and the names of the border crossings. If travelling on an e-Visa, check that the crossings accept it and that it covers the number of entries you need.",
          "Check registration at your place of stay separately. Deadlines and exemptions vary by nationality. If you need to register, ask your host before arrival who will handle it and when. The eReg portal lets you check your status and print the registration slip.",
        ],
      },
      {
        heading: "How much cash to take out of town",
        paragraphs: [
          "Kyrgyzstan’s currency is the som, abbreviated KGS. Use the National Bank’s exchange rate for an initial estimate. At an exchange office, ask how many som you’ll receive after any fees. Before leaving home, check with your bank that you can use your card for purchases and ATM withdrawals in Kyrgyzstan.",
          "Test your card with a small purchase in Bishkek. Ask for some of your cash in small notes for the market and everyday expenses. Your hotel may take cards while the dried apricot seller or your driver may prefer cash.",
          "Suppose two of you are leaving Karakol for two nights in Jyrgalan. Multiply a nightly rate per person by four, or a nightly rate per room by two if you’re sharing. Add meals that cost extra, transport both ways and a small reserve. Subtract any deposit and ask what portion of the balance you’ll need in cash.",
        ],
      },
      {
        heading: "Local SIM, eSIM or roaming?",
        paragraphs: [
          "If you only need a few days of service, check whether your home plan includes roaming in Kyrgyzstan. Take your passport to a mobile operator’s shop for a local SIM. If your phone supports eSIM, check how to activate it and whether the plan includes a local number for calls and texts. Some travel plans are data only.",
          "While you’re in town, turn off Wi-Fi, load a map over mobile data and call your host. If you’ll be using a local SIM for an extended stay, ask the operator whether you need to register your phone’s IMEI, its device identifier, and when.",
        ],
        photo: {
          ...airport,
          alt: "A stand with a SIM sign in the terminal at Manas Airport",
          caption: "Manas Airport. Save your accommodation address and agree on a pickup point before flying in case you only get connected in town.",
        },
      },
      {
        heading: "How to meet your driver without a signal",
        paragraphs: [
          "Download a map of the whole drive, including the turn to your guesthouse. Ask your host for a photo of the gate and the village name in Cyrillic. Save the picture to your phone and check that both the map and the photo open in flight mode.",
          "Agree on an unmistakable landmark and a time for the return pickup. Try ‘Saturday at 9 am on the road side of the guesthouse gate’. Decide how long to wait and what to do if either of you is late.",
        ],
      },
      {
        heading: "Before you head into the mountains",
        paragraphs: [
          "Tell your insurer the highest point of your route and what you’ll be doing. Check whether your policy covers hiking at that altitude, search and rescue, and evacuation. Write your policy number and the insurer’s assistance number on paper.",
          "Check alerts from the Ministry of Emergency Situations before setting out. Leave your itinerary, guide’s number and expected check-in time with someone you trust. Agree on what to do if they don’t hear from you. In an emergency call 112 and give your location, what happened and how many people need help. Mobile coverage can be patchy in the mountains.",
        ],
      },
    ],
    tip: "Send your host one message with your group size, dates and deposit paid. Ask for the balance in som for the whole group, including dinners and pickup from the main road. Save the reply with the address.",
    mapLabel: "Bishkek to Jyrgalan via Karakol",
    relatedLabel: "Estimate your trip costs",
  },
  fr: {
    title: "Conseils pour un premier voyage au Kirghizistan",
    description: "Vérifiez les règles d’entrée pour votre passeport, calculez le montant d’argent à transporter en som kirghize, choisissez une SIM ou eSIM et planifiez pour les étirements sans couverture téléphonique.",
    category: "Planification des voyages",
    alt: "Stalls empilés de noix et de fruits secs à Osh Bazaar à Bichkek",
    lead: "Vous sortez de l’aéroport de Manas et votre téléphone cherche toujours un signal. Où rencontrez-vous votre chauffeur ? Quelle adresse donneriez-vous si vous deviez vous rendre en ville ? J’ai d’abord écrit ces deux détails, puis je vérifie la paperasse, l’argent et la couverture téléphonique pour le reste du voyage.",
    tableTitle: "Quoi vérifier et quand",
    rows: [
      ["Avant la réservation", "Les exigences relatives à la validité du passeport, aux règles d’entrée, au séjour autorisé et à l’inscription pour chaque voyageur."],
      ["Avant de voler", "Point de rencontre, première nuit Adresse, numéro d’hôte et comment payer."],
      ["En ville", "Testez votre carte, réservez suffisamment de som pour le voyage de retour et essayez un appel à partir de votre numéro local."],
      ["Avant de partir dans les collines", "Vérifiez la prévision et la carte hors ligne. Réglez un moment pour vous enregistrer. Le numéro d’urgence est 112."],
    ],
    sections: [
      {
        heading: "Comment vérifier les règles de votre passeport",
        paragraphs: [
          "Ouvrez le vérificateur de visa sur le portail e-Visa du ministère des Affaires étrangères kirghize et sélectionnez le pays qui a délivré le document sur lequel vous voyagez. Vérifiez les exigences de validité du passeport et la durée de séjour permise pour votre voyage. Si des enfants voyagent avec vous, vérifiez séparément les documents de chaque enfant.",
          "Vous prévoyez un voyage au Kazakhstan et retour ? Indiquer au consulat les dates d’entrée et les noms des postes frontière. Si vous voyagez sur une carte électronique, vérifiez que les passages à niveau l’acceptent et qu’ils couvrent le nombre d’entrées dont vous avez besoin.",
          "Vérifiez l’inscription à votre lieu de séjour séparément. Les délais et les exemptions varient selon la nationalité. Si vous devez vous inscrire, demandez à votre hôte avant l’arrivée qui le traitera et quand. Le portail eReg vous permet de vérifier votre état et d’imprimer le feuillet d’inscription.",
        ],
      },
      {
        heading: "Combien d’argent prendre hors de la ville",
        paragraphs: [
          "Kirghizistan est la monnaie du som, abrégé KGS. Utilisez le taux de change de la Banque nationale pour une estimation initiale. Dans un bureau d’échange, demandez combien de som vous recevrez après les frais. Avant de quitter la maison, vérifiez auprès de votre banque que vous pouvez utiliser votre carte pour les achats et les retraits de guichet automatique au Kirghizistan.",
          "Testez votre carte avec un petit achat à Bichkek. Demandez une partie de votre argent en petits billets pour le marché et les dépenses quotidiennes. Votre hôtel peut prendre des cartes tandis que le vendeur d’abricot séché ou votre conducteur peut préférer de l’argent liquide.",
          "Supposons que vous quittiez Karakol deux nuits à Jyrgalan. Multipliez un tarif de nuit par personne par quatre, ou un tarif de nuit par chambre par deux si vous êtes partagez. Ajoutez des repas qui coûtent plus cher, transportez les deux façons et une petite réserve. Soustrayez tout dépôt et demandez quelle partie du solde vous aurez besoin en espèces.",
        ],
      },
      {
        heading: "SIM locale, eSIM ou roaming ?",
        paragraphs: [
          "Si vous avez seulement besoin de quelques jours de service, vérifiez si votre plan d’habitation inclut l’itinérance au Kirghizistan. Prenez votre passeport à un opérateur mobile pour une SIM locale. Si votre téléphone prend en charge eSIM, vérifiez comment l’activer et si le plan inclut un numéro local pour les appels et les SMS. Certains plans de voyage ne sont que des données.",
          "Pendant que vous êtes en ville, éteignez le Wi-Fi, chargez une carte sur les données mobiles et appelez votre hôte. Si vous utilisez une SIM locale pour un séjour prolongé, demandez à l’opérateur si vous devez enregistrer votre téléphone, son identifiant d’appareil et quand.",
        ],
        photo: {
          ...airport,
          alt: "Un stand avec une carte SIM dans le terminal de l’aéroport de Manas",
          caption: "Aéroport de Manas. Sauvegardez votre adresse d’hébergement et acceptez un point de collecte avant de voler au cas où vous ne vous connecteriez qu’en ville.",
        },
      },
      {
        heading: "Comment rencontrer votre conducteur sans signal",
        paragraphs: [
          "Téléchargez une carte de l’ensemble du lecteur, y compris le tour vers votre maison d’hôtes. Demandez à votre hôte une photo de la porte et du nom du village en cyrillique. Enregistrez l’image sur votre téléphone et vérifiez que la carte et la photo s’ouvrent en mode vol.",
          "Convenir d’un point de repère unique et d’un moment pour le ramassage de retour. Essayez ‘Samedi à 9 heures du matin sur le côté de la porte de la maison d’hôtes. Décidez combien de temps attendre et ce qu’il faut faire si l’un de vous est en retard.",
        ],
      },
      {
        heading: "Avant de vous diriger dans les montagnes",
        paragraphs: [
          "Dites à votre assureur le point le plus haut de votre itinéraire et ce que vous allez faire. Vérifiez si votre police couvre la randonnée à cette altitude, la recherche et le sauvetage, et l’évacuation. Inscrivez votre numéro de police et le numéro d’assistance de l’assureur sur papier.",
          "Vérifiez les alertes du ministère des situations d’urgence avant de vous présenter. Laissez votre itinéraire, le numéro de guide et le temps d’enregistrement prévu avec quelqu’un en qui vous avez confiance. D’accord sur ce qu’il faut faire s’ils n’ont pas de nouvelles de vous. Dans un appel d’urgence 112 et donner votre emplacement, ce qui s’est passé et combien de personnes ont besoin d’aide. La couverture mobile peut être inégale dans les montagnes.",
        ],
      },
    ],
    tip: "Envoyez à votre hôte un message avec votre taille de groupe, dates et dépôt payé. Demandez l’équilibre en som pour tout le groupe, y compris les dîners et la cueillette de la route principale. Enregistrez la réponse avec l’adresse.",
    mapLabel: "Bichkek à Jyrgalan via Karakol",
    relatedLabel: "Estimez les frais de voyage",
  },
  it: {
    title: "Consigli di viaggio Kirghizistan per il tuo primo viaggio",
    description: "Controllare le regole di entrata per il passaporto, capire quanto denaro da portare in Kyrgyz som, scegliere una SIM o eSIM e pianificare per barelle senza copertura del telefono.",
    category: "Pianificazione di viaggio",
    alt: "Stalls accatastati con noci e frutta secca a Osh Bazaar in Bishkek",
    lead: "Si esce dall'aeroporto di Manas e il telefono sta ancora cercando un segnale. Dove si incontra il suo autista? Quale indirizzo daresti un taxi se dovessi fare la tua strada in città? Scriverei prima quei due dettagli, poi controllare le carte, contanti e copertura del telefono per il resto del viaggio.",
    tableTitle: "Cosa controllare e quando",
    rows: [
      ["Prima di prenotare", "Validità del passaporto, regole di entrata, soggiorno consentito e requisiti di registrazione per ogni viaggiatore."],
      ["Prima di volare", "Punto di incontro, indirizzo della prima notte, numero dell’ospite e come pagare."],
      ["In città", "Prova la tua carta, metti da parte abbastanza som per il viaggio di ritorno e prova una chiamata dal tuo numero locale."],
      ["Prima di dirigersi verso le colline", "Controlla la mappa previsionale e offline. Impostare un tempo per il check-in. Il numero di emergenza è 112."],
    ],
    sections: [
      {
        heading: "Come controllare le regole per il passaporto",
        paragraphs: [
          "Aprire il visto checker sul portale e-Visa del Ministero degli Esteri di Kyrgyz e selezionare il paese che ha rilasciato il documento che si viaggia. Controllare i requisiti di validità del passaporto e la durata del soggiorno consentito per lo scopo del vostro viaggio. Se i bambini viaggiano con voi, controlla i documenti di ogni bambino separatamente.",
          "Stai pianificando un viaggio lato a Kazakistan e ritorno? Date al consolato sia le date di entrata che i nomi dei passaggi di confine. Se viaggiate su un e-Visa, controllate che le traversate lo accettino e che copra il numero di voci di cui avete bisogno.",
          "Controllare la registrazione al vostro luogo di soggiorno separatamente. Le scadenze e le esenzioni variano a seconda della nazionalità. Se avete bisogno di registrarsi, chiedere al vostro ospite prima dell'arrivo che si occuperà di esso e quando. Il portale eReg ti permette di controllare lo stato e stampare la scheda di registrazione.",
        ],
      },
      {
        heading: "Quanto denaro per uscire dalla città",
        paragraphs: [
          "La moneta del Kirghizistan è la sigla KGS. Utilizzare il tasso di cambio della Banca nazionale per una stima iniziale. In un ufficio di scambio, chiedere quanti som riceverete dopo qualsiasi commissione. Prima di lasciare la casa, controlla con la tua banca che puoi utilizzare la tua carta per acquisti e prelievi bancomat in Kirghizistan.",
          "Prova la tua carta con un piccolo acquisto in Bishkek. Chiedere alcuni dei vostri soldi in piccole note per il mercato e le spese quotidiane. Il vostro hotel può prendere le carte mentre il venditore di albicocche essiccato o il vostro autista può preferire contanti.",
          "Supponiamo che due di voi stiano lasciando Karakol per due notti a Jyrgalan. Moltiplicare una tariffa notturna per persona di quattro, o una tariffa notturna per camera di due se si sta condividendo. Aggiungere i pasti che costano extra, trasportare sia i modi che una piccola riserva. Sottrarre qualsiasi deposito e chiedere quale parte del saldo avrete bisogno in contanti.",
        ],
      },
      {
        heading: "SIM locale, eSIM o roaming?",
        paragraphs: [
          "Se avete bisogno di solo alcuni giorni di servizio, verificare se il vostro piano di casa include roaming in Kirghizistan. Portate il vostro passaporto in un negozio di operatori mobili per una SIM locale. Se il telefono supporta eSIM, controlla come attivarlo e se il piano include un numero locale per chiamate e testi. Alcuni piani di viaggio sono solo dati.",
          "Mentre sei in città, disattiva la connessione Wi-Fi, carica una mappa sui dati mobili e chiama il tuo host. Se si utilizza una SIM locale per un soggiorno prolungato, chiedere all'operatore se è necessario registrare IMEI del telefono, il suo identificativo del dispositivo e quando.",
        ],
        photo: {
          ...airport,
          alt: "Uno stand con segnale SIM nel terminal dell'aeroporto di Manas",
          caption: "Aeroporto di Manas. Salva il tuo indirizzo di alloggio e accetta un punto di pick-up prima di volare in caso di connessione solo in città.",
        },
      },
      {
        heading: "Come incontrare il tuo autista senza un segnale",
        paragraphs: [
          "Scarica una mappa dell'intero drive, inclusa la svolta per la vostra guesthouse. Chiedi al tuo ospite una foto del cancello e il nome del villaggio in Cirillic. Salvare l'immagine al telefono e verificare che sia la mappa che la foto siano aperti in modalità volo.",
          "Acconsentitevi su un punto di riferimento inconfondibile e un tempo per il pickup di ritorno. Provate ‘Saturday alle 9 sul lato strada della porta della pensione’. Decidi quanto tempo aspettare e cosa fare se uno di voi è in ritardo.",
        ],
      },
      {
        heading: "Prima di andare in montagna",
        paragraphs: [
          "Dite al vostro assicuratore il punto più alto del vostro percorso e quello che farete. Controllare se la vostra politica copre escursioni a quell'altitudine, ricerca e salvataggio, e l'evacuazione. Scrivi il tuo numero di politica e il numero di assistenza dell’assicuratore su carta.",
          "Controllare gli avvisi dal Ministero delle situazioni di emergenza prima di stabilirsi. Lascia il tuo itinerario, numero guida e tempo di check-in previsto con qualcuno di cui ti fidi. Acconsentitevi su cosa fare se non sentono da voi. In una chiamata di emergenza 112 e dare la vostra posizione, che è successo e quante persone hanno bisogno di aiuto. La copertura mobile può essere patchy in montagna.",
        ],
      },
    ],
    tip: "Invia il tuo messaggio con il tuo gruppo, le date e il deposito pagato. Chiedete l'equilibrio in som per l'intero gruppo, tra cui cene e pick-up dalla strada principale. Salvare la risposta con l'indirizzo.",
    mapLabel: "Bishkek a Jyrgalan via Karakol",
    relatedLabel: "Valutare i costi del viaggio",
  },
};
