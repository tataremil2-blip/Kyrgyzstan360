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
  published: "2026-12-20", updated: "2026-12-23",
  inquiry: {
    ru: { label: "Спланировать первую поездку", context: "Планирую первую поездку в Кыргызстан из Бишкека через Иссык-Куль в Каракол. Помогите выбрать ночёвки, организовать встречу по прилёте и рассчитать расходы на дорогу и проживание." },
    en: { label: "Plan my first trip", context: "I’m planning my first trip to Kyrgyzstan, from Bishkek via Issyk-Kul to Karakol. Please suggest overnight stops, help arrange an airport pickup and estimate transport and accommodation costs." },
    fr: { label: "Préparer mon premier voyage", context: "Pour mon premier voyage au Kirghizistan, je voudrais aller de Bichkek à Karakol par le lac Issyk-Koul. Pourriez-vous me conseiller des étapes pour la nuit, organiser un accueil à l’aéroport et estimer le budget de transport et d’hébergement ?" },
    it: { label: "Organizza il mio primo viaggio", context: "Sto organizzando il mio primo viaggio in Kirghizistan, da Bishkek a Karakol passando per l’Issyk-Kul. Mi aiuti a scegliere dove dormire, organizzare il trasferimento dall’aeroporto e stimare le spese di trasporto e alloggio?" },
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
    { label: "Минцифры КР · Hotel registration", href: "https://digital.gov.kg/chavo-rig/mogut-li-oteli-i-gostiniczy-zaregistrirovat-inostrannogo-grazhdanina/" },
    { label: "Пограничная служба КР · Border areas", href: "https://digitalborder.gps.gov.kg/ru/home/actual-information/019e9d0d-0648-7e12-b9db-6afbb4519f79" },
    { label: "CBT Naryn · Kel-Suu", href: "https://www.cbt-naryn.com/permits.html" },
    { label: "НБКР · Exchange rates", href: "https://www.nbkr.kg/index1.jsp?item=1562&lang=eng" },
    { label: "O! · SIM & eSIM", href: "https://o.kg/en/chastnym-klientam/sim-card-registration/" },
    { label: "Destination Karakol · Travel information", href: "https://destinationkarakol.com/plan-your-trip/travel-information/" },
    { label: "МЧС КР · 112", href: "https://www.mchs.gov.kg/ru/" },
    { label: "FCDO · Mountain safety", href: "https://www.gov.uk/foreign-travel-advice/kyrgyzstan/safety-and-security" },
  ],
  ru: {
    title: "Виза в Кыргызстан, регистрация и пропуск на Кель-Суу",
    description: "Как проверить въезд по своему паспорту, узнать, нужна ли регистрация, и подготовить пропуск на Кель-Суу. Сколько сомов взять и как выбрать SIM-карту.",
    category: "Первая поездка",
    alt: "Прилавки с орехами и сухофруктами на Ошском базаре в Бишкеке",
    lead: "Двум гостям с одинаковыми билетами могут понадобиться разные документы. Перед поездкой я советую каждому проверить условия въезда и срок регистрации по месту пребывания. Если после Нарына вы едете к Кель-Суу, добавьте в список ещё один документ — пропуск в погранзону.",
    tableTitle: "Что проверить и когда",
    rows: [
      ["До покупки билетов", "Срок действия паспорта, визовый режим, допустимую продолжительность поездки и условия регистрации."],
      ["При выборе маршрута", "Для Кель-Суу уточните, кто и к какой дате оформит пограничный пропуск."],
      ["До вылета", "Место встречи, адрес первой ночёвки, телефон хозяев и способ оплаты."],
      ["В городе", "Работает ли карта, хватает ли сомов до возвращения и можно ли позвонить с местного номера."],
      ["Перед выездом в горы", "Прогноз, офлайн-карту и время, когда вас ждут на связи. Экстренный номер — 112."],
    ],
    sections: [
      {
        heading: "Нужна ли виза в Кыргызстан с моим паспортом?",
        paragraphs: [
          "На портале e-Visa МИД Кыргызстана откройте «Do I need visa?». Выберите страну, выдавшую документ, с которым поедете, и найдите свой тип паспорта. Сверьте цель поездки, требования к сроку действия документа и допустимую продолжительность пребывания. Для детей проверьте условия отдельно.",
          "Если планируете заехать в Казахстан и вернуться, уточните в консульстве Кыргызстана условия повторного въезда с учётом обеих дат. Для электронной визы проверьте, подходят ли выбранные пункты пропуска и хватает ли разрешённых въездов.",
        ],
      },
      {
        heading: "Кто оформляет регистрацию по месту пребывания?",
        paragraphs: [
          "Даже при безвизовом въезде проверьте, есть ли для граждан вашей страны освобождение от регистрации и на весь ли срок поездки оно действует. Если не уверены, до вылета уточните срок регистрации в консульстве Кыргызстана.",
          "Отель может выступить принимающей стороной. Я бы спросил ещё до бронирования, оформят ли регистрацию для каждого гостя, если она потребуется, и когда выдадут подтверждение. Особенно важно договориться заранее, если утром после прилёта вы уже уезжаете в горы. На портале eReg можно проверить статус и распечатать регистрационный талон.",
        ],
      },
      {
        heading: "Как подготовить пропуск к озеру Кель-Суу",
        paragraphs: [
          "По дороге из Нарына через долину Кок-Кыя к Кель-Суу вы въезжаете в погранзону рядом с Китаем, оставаясь в Кыргызстане. Для посещения озера нужен отдельный пропуск. Забронированная юрта сама по себе права на проезд не даёт.",
          "До оплаты ночлега сверьте с организатором или CBT Naryn даты поездки, район действия пропуска, срок оформления и место получения. Уточните, включены ли все участники, в каком виде предъявлять разрешение и какие документы взять на контроль. Если перенесли поездку, проверьте новые даты до выезда из Нарына.",
          "Для первого вопроса по маршруту достаточно дат, числа гостей и названий мест. Паспортные данные и копии документов через форму заявки на тур не отправляйте.",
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
    title: "Kyrgyzstan visa checks, registration and the Kel-Suu permit",
    description: "Check entry rules for your passport, local registration and the Kel-Suu border permit. Plan for your first trip with tips on cash, SIM cards and airport pickup.",
    category: "First trip",
    alt: "Stalls piled with nuts and dried fruit at Osh Bazaar in Bishkek",
    lead: "Two people on the same flight can have different entry requirements. I suggest each traveller check the rules for their passport and find out when they need to register their stay. If you’re heading to Lake Kel-Suu from Naryn, add a border zone permit to the list.",
    tableTitle: "What to check and when",
    rows: [
      ["Before booking", "Passport validity, visa requirements, permitted stay and registration rules."],
      ["When planning the route", "For Kel-Suu, confirm who will arrange the border permit and when it will be ready."],
      ["Before flying", "Meeting point, first night’s address, host’s number and how to pay."],
      ["In town", "Test your card, set aside enough som for the return trip and try a call from your local number."],
      ["Before heading into the hills", "Check the forecast and offline map. Set a time to check in. The emergency number is 112."],
    ],
    sections: [
      {
        heading: "Do I need a visa for Kyrgyzstan?",
        paragraphs: [
          "Open the visa checker on the Kyrgyz Foreign Ministry’s e-Visa portal. Select the country that issued the document you’ll travel on and find your passport type. Check the purpose of travel, passport validity requirements and how long you can stay. Check the rules for each child separately.",
          "Planning a side trip to Kazakhstan and back? Ask the Kyrgyz consulate about re-entry, giving both arrival dates. If travelling on an e-Visa, check that your border crossings accept it and that it covers the number of entries you need.",
        ],
      },
      {
        heading: "Who registers my stay in Kyrgyzstan?",
        paragraphs: [
          "Even if you can enter visa-free, check whether your nationality qualifies for a registration exemption and whether it covers your entire stay. If in doubt, confirm the deadline with the Kyrgyz consulate before you fly.",
          "A hotel can act as your host for registration. Before booking, ask whether the hotel will register everyone who needs it and when you’ll get confirmation. This matters if you leave for the mountains the morning after you arrive. You can check your status and print the registration slip on the eReg portal.",
        ],
      },
      {
        heading: "How to arrange a border permit for Lake Kel-Suu",
        paragraphs: [
          "The road from Naryn through the Kok-Kyya Valley to Kel-Suu enters a restricted zone near China. You stay in Kyrgyzstan, but visiting the lake requires a separate border permit. A yurt booking alone won’t get you through the checkpoint.",
          "Before paying for accommodation, check the dates and area covered, processing time and collection point with your organiser or CBT Naryn. Ask whether everyone in your group is covered, how to present the permit and which documents to bring to the checkpoint. If you change dates, check the permit again before leaving Naryn.",
          "For an initial route enquiry, your travel dates, group size and destinations are enough. Keep passport details and document scans out of the tour enquiry form.",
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
    title: "Visa au Kirghizistan, enregistrement et permis pour Kel-Suu",
    description: "Vérifiez les formalités d’entrée, l’enregistrement du séjour et le permis pour Kel-Suu. Préparez votre arrivée, vos paiements en soms et votre carte SIM.",
    category: "Premier voyage",
    alt: "Étals de noix et de fruits secs au bazar d’Och à Bichkek",
    lead: "Deux passagers du même vol peuvent avoir des formalités différentes à accomplir. Je conseille à chacun de vérifier les conditions d’entrée qui s’appliquent à son passeport et le délai pour faire enregistrer son séjour. Si vous rejoignez le lac Kel-Suu depuis Naryn, prévoyez aussi un permis d’accès à la zone frontalière.",
    tableTitle: "Les vérifications avant le départ et sur place",
    rows: [
      ["Avant de réserver", "Validité du passeport, visa éventuel, durée de séjour autorisée et règles d’enregistrement."],
      ["En préparant le circuit", "Pour Kel-Suu, demandez qui s’occupe du permis et quand il sera prêt."],
      ["Avant le vol", "Lieu de rendez-vous, adresse de la première nuit, numéro de votre hôte et moyens de paiement."],
      ["En ville", "Essayez votre carte bancaire, gardez assez de soms pour le retour et passez un appel avec votre numéro local."],
      ["Avant de partir en montagne", "Consultez la météo et vérifiez la carte hors ligne. Convenez d’une heure pour donner de vos nouvelles. En cas d’urgence, appelez le 112."],
    ],
    sections: [
      {
        heading: "Faut-il un visa pour le Kirghizistan avec mon passeport ?",
        paragraphs: [
          "Sur le portail e-Visa du ministère kirghiz des Affaires étrangères, ouvrez la rubrique « Do I need visa? ». Sélectionnez le pays qui a délivré votre document de voyage et repérez votre type de passeport. Vérifiez le motif du séjour, la durée de validité exigée pour le passeport et le nombre de jours autorisés. Faites la même vérification pour chaque enfant.",
          "Vous comptez passer au Kazakhstan avant de revenir au Kirghizistan ? Indiquez vos deux dates d’entrée au consulat du Kirghizistan pour vérifier les conditions du retour. Avec un visa électronique, assurez-vous que les postes-frontières choisis l’acceptent et que le nombre d’entrées autorisées suffit.",
        ],
      },
      {
        heading: "Qui se charge de l’enregistrement du séjour ?",
        paragraphs: [
          "Même si vous êtes dispensé de visa, vérifiez si votre nationalité vous donne droit à une dispense d’enregistrement et si elle couvre tout le séjour. En cas de doute, faites-vous préciser le délai par le consulat avant le départ.",
          "Votre hôtel peut déposer la demande. Avant de réserver, demandez si le personnel s’en chargera pour chaque voyageur concerné et quand vous recevrez le justificatif, surtout si vous partez en montagne dès le lendemain. Le portail eReg permet de vérifier l’état de l’enregistrement et d’imprimer l’attestation.",
        ],
      },
      {
        heading: "Comment obtenir le permis pour le lac Kel-Suu ?",
        paragraphs: [
          "Depuis Naryn, la route du lac traverse la vallée de Kok-Kyya et pénètre dans une zone frontalière près de la Chine. Vous restez au Kirghizistan, mais il faut un permis spécifique pour visiter Kel-Suu. La réservation d’une yourte seule ne permet pas de franchir le poste de contrôle.",
          "Avant de payer la nuitée, vérifiez avec votre organisateur ou CBT Naryn les dates et le secteur couverts, le délai de délivrance et le lieu de retrait. Demandez si tous les membres du groupe sont couverts, sous quelle forme présenter le permis et quels documents emporter. En cas de changement de dates, vérifiez à nouveau sa validité avant de quitter Naryn.",
          "Pour une première demande, indiquez vos dates, le nombre de voyageurs et les étapes envisagées. Évitez de joindre un numéro ou une copie de passeport au formulaire de voyage.",
        ],
      },
      {
        heading: "Combien de soms emporter en quittant la ville ?",
        paragraphs: [
          "La monnaie locale est le som kirghiz (KGS). Le cours de la Banque nationale vous donnera un ordre de grandeur. Au bureau de change, demandez le montant final en soms, frais déduits. Avant de partir, vérifiez auprès de votre banque si votre carte permet de payer et de retirer de l’argent au Kirghizistan.",
          "À Bichkek, réglez un petit achat par carte pour faire un essai. Demandez aussi de petites coupures pour le marché et les trajets. Votre hôtel accepte peut-être la carte, mais le marchand d’abricots secs ou votre chauffeur peut préférer les espèces.",
          "Vous partez à deux de Karakol pour deux nuits à Jyrgalan ? Multipliez le tarif par nuit par quatre si le prix est par personne, par deux s’il est pour la chambre double. Ajoutez les repas en supplément, l’aller-retour et une petite réserve. Déduisez l’acompte et demandez quelle part du solde régler en espèces.",
        ],
      },
      {
        heading: "Carte SIM locale, eSIM ou forfait habituel ?",
        paragraphs: [
          "Pour quelques jours, regardez si votre forfait couvre le Kirghizistan. Pour une carte SIM locale, emportez votre passeport en boutique. Si votre téléphone accepte l’eSIM, renseignez-vous sur l’activation et la possibilité d’appeler et d’envoyer des SMS avec un numéro local. Certains forfaits de voyage donnent uniquement accès à Internet.",
          "En ville, désactivez le Wi-Fi, ouvrez la carte avec les données mobiles et appelez votre hôte. Si vous utilisez longtemps une SIM locale, demandez à l’opérateur s’il faut enregistrer le numéro IMEI de votre téléphone et dans quel délai.",
        ],
        photo: {
          ...airport,
          alt: "Comptoir portant une enseigne SIM dans le terminal de l’aéroport de Manas",
          caption: "À l’aéroport de Manas, la connexion peut prendre du temps. Enregistrez votre adresse et convenez du lieu de rendez-vous avant le vol.",
        },
      },
      {
        heading: "Comment retrouver votre chauffeur sans réseau ?",
        paragraphs: [
          "Téléchargez la carte de tout le trajet, y compris la bifurcation vers la maison d’hôtes. Demandez une photo du portail et le nom du village en cyrillique. Passez en mode avion pour vérifier que la carte et la photo s’ouvrent.",
          "Pour le retour, convenez d’un repère précis et d’une heure, par exemple « samedi à 9 h devant le portail de la maison d’hôtes, côté route ». Précisez combien de temps attendre et quoi faire en cas de retard.",
        ],
      },
      {
        heading: "Que vérifier avant de partir en montagne ?",
        paragraphs: [
          "Indiquez à votre assureur l’altitude maximale et l’activité prévue. Demandez si la randonnée à cette altitude, les recherches, les secours et l’évacuation sont couverts. Notez sur papier votre numéro de contrat et le téléphone de l’assistance.",
          "Consultez les alertes du ministère des Situations d’urgence. Confiez à un proche votre itinéraire, le numéro du guide et l’heure à laquelle vous donnerez de vos nouvelles. Décidez ensemble de la marche à suivre sans nouvelles. En cas d’urgence, appelez le 112 et précisez où vous êtes, ce qui s’est passé et combien de personnes ont besoin d’aide. Le réseau peut disparaître en montagne.",
        ],
      },
    ],
    tip: "Envoyez à votre hôte vos dates, le nombre de voyageurs et le montant déjà versé. Demandez le solde en soms pour tout le groupe, dîners et transfert depuis la route principale compris. Gardez la réponse avec l’adresse.",
    mapLabel: "De Bichkek à Jyrgalan par Karakol",
    relatedLabel: "Estimer le budget du voyage",
  },
  it: {
    title: "Visto per il Kirghizistan, registrazione e permesso per il Kel-Suu",
    description: "Verifica i requisiti d’ingresso, la registrazione del soggiorno e il permesso per il Kel-Suu. Organizza l’arrivo, i pagamenti in som e la SIM locale.",
    category: "Primo viaggio",
    alt: "Banchi di noci e frutta secca al bazar di Osh a Bishkek",
    lead: "Due persone sullo stesso volo possono avere bisogno di documenti diversi. Consiglio a ciascuno di controllare le condizioni d’ingresso per il proprio passaporto e i termini per registrare il soggiorno. Se da Naryn prosegui verso il lago Kel-Suu, aggiungi alla lista il permesso per la zona di confine.",
    tableTitle: "Cosa controllare e quando",
    rows: [
      ["Prima di prenotare", "Validità del passaporto, eventuale visto, durata consentita del soggiorno e regole di registrazione."],
      ["Quando scegli le tappe", "Per il Kel-Suu chiedi chi si occupa del permesso e quando sarà pronto."],
      ["Prima del volo", "Punto d’incontro, indirizzo della prima notte, numero di chi ti ospita e modalità di pagamento."],
      ["In città", "Prova la carta, metti da parte abbastanza som per il ritorno e fai una chiamata dal numero locale."],
      ["Prima di andare in montagna", "Controlla il meteo e la mappa offline. Concorda un orario per dare tue notizie. Per le emergenze chiama il 112."],
    ],
    sections: [
      {
        heading: "Serve il visto per il Kirghizistan con il mio passaporto?",
        paragraphs: [
          "Sul portale e-Visa del Ministero degli Esteri kirghiso apri la sezione «Do I need visa?». Seleziona il Paese che ha rilasciato il documento con cui viaggerai e cerca il tipo di passaporto. Controlla il motivo del viaggio, la validità minima richiesta per il documento e la durata del soggiorno consentita. Ripeti la verifica per ogni bambino.",
          "Vuoi fare una tappa in Kazakistan e poi rientrare in Kirghizistan? Comunica entrambe le date d’ingresso al consolato kirghiso per verificare le condizioni di rientro. Se hai un visto elettronico, controlla che i valichi scelti lo accettino e che il numero di ingressi autorizzati sia sufficiente.",
        ],
      },
      {
        heading: "Chi si occupa della registrazione del soggiorno?",
        paragraphs: [
          "Anche se puoi entrare senza visto, verifica se la tua cittadinanza dà diritto all’esenzione dalla registrazione e se questa copre tutto il soggiorno. In caso di dubbi, chiedi al consolato di confermare la scadenza prima di partire.",
          "L’albergo può presentare la domanda. Prima di prenotare chiedi se provvederà per ogni viaggiatore tenuto a registrarsi e quando riceverai la conferma, soprattutto se la mattina successiva parti per la montagna. Sul portale eReg puoi controllare lo stato della registrazione e stampare la ricevuta.",
        ],
      },
      {
        heading: "Come ottenere il permesso per il lago Kel-Suu",
        paragraphs: [
          "La strada da Naryn al lago attraversa la valle di Kok-Kyya ed entra in una zona di confine vicina alla Cina. Resti in Kirghizistan, ma per visitare il Kel-Suu serve un permesso specifico. La sola prenotazione di una yurta non basta per superare il posto di controllo.",
          "Prima di pagare il pernottamento, verifica con l’organizzatore o con CBT Naryn le date e la zona coperte, i tempi di rilascio e il luogo di ritiro. Chiedi se il permesso copre tutti i partecipanti, in quale formato presentarlo e quali documenti portare al controllo. Se cambi le date, ricontrolla la validità prima di lasciare Naryn.",
          "Per un primo contatto bastano le date, il numero di persone e le tappe desiderate. Evita di inserire nel modulo di richiesta i dati o le copie dei passaporti.",
        ],
      },
      {
        heading: "Quanti som portare fuori città?",
        paragraphs: [
          "La moneta locale è il som kirghiso (KGS). Per un primo calcolo usa il tasso della Banca nazionale. All’ufficio di cambio chiedi quanti som riceverai al netto delle commissioni. Prima di partire, verifica con la tua banca se puoi pagare con la carta e prelevare agli sportelli in Kirghizistan.",
          "A Bishkek prova a pagare un piccolo acquisto con la carta e procurati banconote di piccolo taglio per il mercato e i trasporti. L’albergo può accettare la carta, mentre il venditore di albicocche secche o il tuo autista potrebbero preferire i contanti.",
          "Partite in due da Karakol per due notti a Jyrgalan? Moltiplica la tariffa a notte per quattro se il prezzo è a persona, per due se è per la camera doppia. Aggiungi i pasti extra, il viaggio di andata e ritorno e una piccola riserva. Sottrai l’acconto e chiedi quanto del saldo dovrai pagare in contanti.",
        ],
      },
      {
        heading: "SIM locale, eSIM o roaming?",
        paragraphs: [
          "Se resti pochi giorni, controlla se il tuo piano include il roaming in Kirghizistan. Per acquistare una SIM locale porta il passaporto in un negozio dell’operatore. Se il telefono supporta l’eSIM, chiedi come attivarla e se la tariffa include un numero locale per chiamate e SMS. Alcune offerte per viaggiatori includono solo il traffico dati.",
          "In città disattiva il Wi-Fi, apri la mappa con i dati mobili e chiama chi ti ospita. Se usi a lungo una SIM locale, chiedi all’operatore se devi registrare il codice IMEI del telefono ed entro quando.",
        ],
        photo: {
          ...airport,
          alt: "Banco con l’insegna SIM nel terminal dell’aeroporto di Manas",
          caption: "All’aeroporto di Manas potresti essere ancora senza rete. Salva l’indirizzo dell’alloggio e concorda il punto d’incontro prima del volo.",
        },
      },
      {
        heading: "Come trovare l’autista senza campo",
        paragraphs: [
          "Scarica la mappa dell’intero tragitto, compreso il bivio per la pensione. Chiedi una foto del cancello e il nome del paese in cirillico. Attiva la modalità aereo e verifica di riuscire ad aprire sia la mappa sia la foto.",
          "Per il ritorno concorda un punto preciso e un orario, per esempio «sabato alle 9 davanti al cancello della pensione, sul lato della strada». Decidete quanto aspettare e come comportarvi se uno dei due è in ritardo.",
        ],
      },
      {
        heading: "Cosa controllare prima di andare in montagna",
        paragraphs: [
          "Comunica alla compagnia assicurativa la quota massima del percorso e l’attività prevista. Chiedi se la polizza copre le escursioni a quella quota, le operazioni di ricerca e soccorso e l’evacuazione. Annota su carta il numero di polizza e il telefono dell’assistenza.",
          "Controlla gli avvisi del Ministero delle Situazioni di Emergenza. Lascia a una persona di fiducia l’itinerario, il numero della guida e l’ora in cui darai tue notizie. Concordate cosa fare se non riesci a farti sentire. In caso di emergenza chiama il 112 e indica dove ti trovi, cosa è successo e quante persone hanno bisogno di aiuto. In montagna il segnale può mancare.",
        ],
      },
    ],
    tip: "Scrivi a chi ti ospita indicando le date, il numero di persone e l’acconto versato. Chiedi il saldo in som per tutto il gruppo, cene e trasferimento dalla strada principale compresi. Salva la risposta insieme all’indirizzo.",
    mapLabel: "Da Bishkek a Jyrgalan passando per Karakol",
    relatedLabel: "Calcola le spese di viaggio",
  },
};
