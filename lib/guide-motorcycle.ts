import type { TravelGuide } from "./travel-guides";

const weekend = "/map?stops=bishkek,burana,chong-kemin,bishkek";
const tower = { src: "/field/burana-steps.webp", position: "50% 45%" };

export const motorcycleGuide: TravelGuide = {
  slug: "kyrgyzstan-motorcycle-rental",
  published: "2026-12-23", updated: "2026-12-23",
  image: "/journeys/12-days/winding-mountain-road.jpeg",
  imagePosition: "50% 62%",
  map: "/map?stops=bishkek,burana,bishkek",
  related: "/rent#motorcycles",
  sources: [
    { label: "Cultural Heritage Center · Burana Tower", href: "https://artsandculture.google.com/story/PwVRxvxQ5h79rQ" },
    { label: "Motorcycle Safety Foundation · T-CLOCS", href: "https://msf-usa.org/documents/library/t-clocs-pre-ride-inspection-checklist/" },
  ],
  inquiry: {
    ru: { label: "Подобрать мотоцикл в Бишкеке", context: "Хочу взять мотоцикл в Бишкеке. Подберите, пожалуйста, вариант под мой опыт и маршрут. Уточните высоту седла, стоимость аренды, залог и наличие экипировки на мои даты." },
    en: { label: "Ask Emil about a motorcycle", context: "I’d like to rent a motorcycle in Bishkek to suit my experience and route. Could you check the seat height, total rental cost, deposit and available riding gear for my dates?" },
    fr: { label: "Demander un devis pour une moto", context: "J’aimerais louer une moto à Bichkek adaptée à mon expérience et à mon itinéraire. Pourriez-vous me préciser la hauteur de selle, le tarif total, la caution et les équipements disponibles à mes dates ?" },
    it: { label: "Chiedi un preventivo per la moto", context: "Vorrei noleggiare una moto a Bishkek adatta alla mia esperienza e al percorso che ho in mente. Mi puoi indicare altezza della sella, costo totale, cauzione e attrezzatura disponibile per le mie date?" },
  },
  ru: {
    title: "Аренда мотоцикла в Кыргызстане с выездом из Бишкека",
    description: "Как подобрать мотоцикл в Бишкеке, уточнить цену и залог, осмотреть технику и спланировать поездку к башне Бурана на день или в Чон-Кемин на выходные.",
    category: "Мотопутешествия",
    alt: "Серпантин на зелёном склоне над горной рекой в Кыргызстане",
    lead: "Когда меня просят подобрать мотоцикл в Бишкеке, я спрашиваю, на чём человек обычно ездит и где хочет провести первую ночь. Для поездки налегке к башне Бурана хватит одного дня. Если хотите вечером посидеть у реки в Чон-Кемине, давайте сразу решим, как повезёте вещи и во сколько сможете вернуть мотоцикл на следующий день.",
    tableTitle: "Что написать мне для подбора",
    rows: [
      ["Даты и время", "Когда сможете забрать мотоцикл в Бишкеке и к какому часу нужно вернуться."],
      ["Опыт", "На какой модели ездите дома, как давно выезжали на гравий с багажом."],
      ["Маршрут", "Где хотите ночевать, какие грунтовки рассматриваете и едете ли с пассажиром."],
      ["Экипировка", "Что возьмёте с собой, какие размеры нужны и понадобятся ли кофры."],
    ],
    sections: [
      {
        heading: "Куда съездить из Бишкека за один или два дня",
        paragraphs: [
          "На первый день я бы выбрал башню Бурана под Токмоком, примерно в 80 км к востоку от Бишкека. Туда и обратно получится около 160 км. У башни оставьте время на прогулку среди каменных изваяний. На обратном пути можно пообедать в Токмоке.",
          "Если есть два дня, после Бураны я бы поехал дальше в Чон-Кемин и остался там на ночь. Спросите у хозяев гостевого дома, как выглядит последний участок дороги после дождя и где оставить мотоцикл. Отправьте в прокат точку ночёвки, чтобы согласовать весь подъезд.",
        ],
        photo: { ...tower, alt: "Путешественники на наружной лестнице кирпичной башни Бурана", caption: "У подножия Бураны присмотритесь к узорам кладки. На каждом ярусе они разные." },
        map: weekend, mapLabel: "Бурана и Чон-Кемин с ночёвкой",
      },
      {
        heading: "Как узнать полную стоимость аренды",
        paragraphs: [
          "Модель, цену и наличие экипировки я уточняю по запросу на ваши даты. Попросите расчёт за весь срок с учётом времени выдачи и возврата. Проверьте, сколько километров включено, как считают перепробег и во сколько обойдутся шлем и кофры. Отдельно уточните сумму залога, способ внесения и срок возврата.",
          "До оплаты проверьте требования к вашим правам для выбранного мотоцикла. Попросите прокат письменно указать разрешённые дороги. Если предлагают страховку, уточните, на каких участках она действует, какие повреждения исключены и сколько придётся заплатить самому. Узнайте, кому звонить при поломке и кто оплачивает вывоз мотоцикла.",
        ],
      },
      {
        heading: "Что проверить при получении мотоцикла",
        paragraphs: [
          "Я бы заложил на выдачу хотя бы полчаса. Примерьте шлем и перчатки, сядьте в седло в мотоботах, проверьте, удобно ли доставать до рычагов. Вместе с сотрудником осмотрите шины и обода, проверьте давление на холодных шинах, оба тормоза, фару, стоп-сигнал и поворотники. Если что-то неисправно, попросите устранить проблему до выезда.",
          "Снимите на видео мотоцикл с обеих сторон, крупно покажите концы рычагов, зеркала и кофры. Сверьте пробег и уровень топлива. Попросите вписать все старые повреждения в акт и сохраните копию.",
        ],
      },
      {
        heading: "Когда пора возвращаться в Бишкек",
        paragraphs: [
          "Допустим, вы договорились сдать мотоцикл в 18:00. Я бы наметил возвращение в город к 17:00, чтобы успеть заправиться и пройти осмотр. Если навигатор показывает два часа до проката, выезжайте обратно до 15:00. На обед и остановки для фото отведите время отдельно.",
          "При сдаче ещё раз сверьте пробег, топливо и состояние техники. Попросите подтверждение приёма и уточните дату возврата залога.",
        ],
      },
    ],
    tip: "Вместе с маршрутом пришлите фото мотоцикла, на котором обычно ездите, с багажом. По нему сразу видно, хватит ли одной сумки на седле или стоит поискать модель с боковыми кофрами.",
    mapLabel: "К Буране и обратно на карте",
    relatedLabel: "Прокат мотоциклов в Бишкеке",
  },
  en: {
    title: "Motorcycle rental in Kyrgyzstan from Bishkek",
    description: "Renting a motorcycle in Bishkek? Compare quotes, check the bike at pickup and plan a day ride to Burana Tower or an overnight trip to Chon-Kemin.",
    category: "Motorcycle trips",
    alt: "A mountain road winding down a green slope towards a river in Kyrgyzstan",
    lead: "When someone asks me to find a rental bike in Bishkek, I ask what they ride at home and where they want to spend the first night. You can ride out to Burana Tower and back with a day pack. If you’d like an evening by the river in Chon-Kemin, let’s work out how you’ll carry your gear and when you can return the bike the next day.",
    tableTitle: "What to send me",
    rows: [
      ["Dates and times", "When you can pick up the bike in Bishkek and when you need to be back."],
      ["Riding experience", "Your usual bike and the last time you rode on gravel with luggage."],
      ["Route", "Overnight stops, any unpaved roads you have in mind and whether you’ll take a passenger."],
      ["Gear", "What you’re bringing, the sizes you’ll need and whether you want panniers."],
    ],
    sections: [
      {
        heading: "Where can I ride from Bishkek in a day or a weekend?",
        paragraphs: [
          "For a first ride I’d head to Burana Tower near Tokmok, about 80 km east of Bishkek. Allow roughly 160 km for the round trip. Take a walk among the carved stone figures by the tower and stop in Tokmok for lunch on the way back.",
          "With two days, I’d carry on from Burana to Chon-Kemin and spend the night there. Ask your guesthouse host how the last stretch holds up after rain and where you can park the bike. Send the rental company the guesthouse pin so they can check the route right up to the gate.",
        ],
        photo: { ...tower, alt: "Visitors climbing the outside stairs of the brick minaret at Burana", caption: "Look up from the foot of Burana Tower to see how the brickwork changes from one band to the next." },
        map: weekend, mapLabel: "See the overnight ride via Burana and Chon-Kemin",
      },
      {
        heading: "What will the motorcycle rental cost?",
        paragraphs: [
          "I check bikes, prices and gear on request for your dates. Ask for a total based on your exact pickup and return times. Check the distance allowance, the charge per extra kilometre and what a helmet and panniers would add. Ask separately how much the deposit is, how to pay it and when you’ll get it back.",
          "Before paying, check the licence requirements for the bike you’ve chosen. Get written confirmation of which roads the rental company allows. If insurance is offered, ask where it applies, which damage it excludes and how much you’d have to pay yourself. Find out who to call if the bike breaks down and who pays for recovery.",
        ],
      },
      {
        heading: "What should I check at pickup?",
        paragraphs: [
          "I’d allow at least half an hour. Try on the helmet and gloves, sit on the bike in your riding boots and check that you can reach the controls comfortably. With the rental staff, inspect the tyres and rims, check the tyre pressures when cold and test both brakes, the headlight, brake light and indicators. Ask for any faults to be fixed before you ride.",
          "Film both sides of the bike, including close-ups of the lever ends, mirrors and panniers. Check the odometer and fuel gauge. Have any existing damage recorded on the handover form and keep a copy.",
        ],
      },
      {
        heading: "When should I turn back?",
        paragraphs: [
          "Say you’ve agreed to return the bike at 6 pm. I’d aim to be back in Bishkek by 5 pm to leave time for fuel and the final inspection. If your navigation app shows two hours back to the rental shop, set off before 3 pm. Allow extra time for lunch and photo stops.",
          "At the shop, check the mileage, fuel level and condition of the bike together. Get a written record of the return and confirm when the deposit will be released.",
        ],
      },
    ],
    tip: "Send me a photo of your usual bike packed for a trip. It’s an easy way to see whether a tail bag will do or we should look for a bike with panniers.",
    mapLabel: "See the Burana round trip",
    relatedLabel: "Motorcycle hire in Bishkek",
  },
  fr: {
    title: "Location de moto au Kirghizistan au départ de Bichkek",
    description: "Comment louer une moto à Bichkek, comparer les devis et vérifier la moto sur place ? Mes itinéraires vers la tour de Bourana et la vallée de Chon-Kemin.",
    category: "Voyage à moto",
    alt: "Route en lacets sur un versant verdoyant qui domine une rivière au Kirghizistan",
    lead: "Quand on me demande de trouver une moto à louer à Bichkek, je pose deux questions. Sur quelle moto roulez-vous d’habitude ? Où voulez-vous dormir le premier soir ? Pour faire l’aller-retour à la tour de Bourana, vous pouvez voyager léger. Pour passer la soirée au bord de la rivière à Chon-Kemin, il faut prévoir de quoi transporter vos affaires et choisir l’heure de retour du lendemain.",
    tableTitle: "Les précisions à m’envoyer",
    rows: [
      ["Dates et horaires", "À quelle heure pouvez-vous récupérer la moto à Bichkek et quand devez-vous être de retour ?"],
      ["Expérience", "Quel modèle conduisez-vous ? Quand avez-vous roulé pour la dernière fois sur une piste en gravier avec des bagages ?"],
      ["Itinéraire", "Où comptez-vous dormir ? Quelles pistes envisagez-vous ? Roulez-vous en solo ou en duo ?"],
      ["Équipement", "Qu’apportez-vous ? Quelles tailles vous faut-il ? Souhaitez-vous des valises latérales ?"],
    ],
    sections: [
      {
        heading: "Où partir à moto pour une journée ou un week-end ?",
        paragraphs: [
          "Pour une première sortie, je vous conseille la tour de Bourana, près de Tokmok, à environ 80 km à l’est de Bichkek. Comptez à peu près 160 km aller-retour. Prenez le temps de vous promener parmi les statues de pierre au pied de la tour. Au retour, arrêtez-vous à Tokmok pour déjeuner.",
          "Avec deux jours devant moi, je poursuivrais jusqu’à Chon-Kemin pour y passer la nuit. Demandez à vos hôtes dans quel état est le chemin après la pluie et où garer la moto. Envoyez au loueur la position exacte de la maison d’hôtes pour qu’il valide aussi les derniers kilomètres.",
        ],
        photo: { ...tower, alt: "Visiteurs sur l’escalier extérieur du minaret en briques de Bourana", caption: "Au pied de la tour de Bourana, levez les yeux. Les motifs dessinés par les briques changent à chaque niveau." },
        map: weekend, mapLabel: "Voir le parcours avec une nuit à Chon-Kemin",
      },
      {
        heading: "Quel budget prévoir pour la location de la moto ?",
        paragraphs: [
          "Je vérifie sur demande les tarifs, les modèles et les équipements disponibles à vos dates. Demandez un devis pour toute la durée de la location, avec les heures exactes de départ et de retour. Vérifiez le kilométrage inclus, le prix du kilomètre supplémentaire et le coût de la location du casque et des valises. Pour la caution, faites préciser son montant, le mode de versement et le délai de restitution.",
          "Avant de payer, vérifiez les conditions de validité de votre permis pour la moto choisie. Faites-vous confirmer par écrit les routes et les pistes autorisées par le loueur. Si une assurance est proposée, demandez où elle s’applique, quels dommages sont exclus et quelle somme resterait à votre charge. Qui appeler en cas de panne et qui paie le remorquage ?",
        ],
      },
      {
        heading: "Que vérifier sur place avant de partir ?",
        paragraphs: [
          "Je prévoirais au moins une demi-heure pour la prise en main. Essayez le casque et les gants. Installez-vous au guidon avec vos bottes et vérifiez que les commandes sont à votre portée. Avec le loueur, examinez les pneus et les jantes, vérifiez la pression à froid et testez les deux freins, le phare, le feu stop et les clignotants. Faites corriger tout défaut avant de prendre la route.",
          "Filmez les deux côtés de la moto, puis les extrémités des leviers, les rétroviseurs et les valises en gros plan. Relevez le kilométrage et le niveau de carburant. Faites inscrire les dégâts existants sur la fiche d’état des lieux et gardez-en une copie.",
        ],
      },
      {
        heading: "À quelle heure reprendre la route de Bichkek ?",
        paragraphs: [
          "Si vous devez rendre la moto à 18 h, je viserais une arrivée en ville à 17 h pour avoir le temps de faire le plein et l’état des lieux. Si votre GPS indique deux heures de route jusqu’à l’agence, repartez avant 15 h. Ajoutez une marge pour le déjeuner et les pauses photo.",
          "Au retour, relevez à nouveau le kilométrage et le niveau de carburant avec le loueur. Demandez une copie de l’état des lieux de retour et faites confirmer la date de restitution de la caution.",
        ],
      },
    ],
    tip: "Envoyez-moi une photo de votre moto habituelle chargée pour le voyage. Je verrai tout de suite si un sac de selle peut suffire ou s’il vaut mieux chercher une moto équipée de valises latérales.",
    mapLabel: "Voir l’aller-retour à Bourana",
    relatedLabel: "Location de moto à Bichkek",
  },
  it: {
    title: "Noleggio moto in Kirghizistan con partenza da Bishkek",
    description: "Come noleggiare una moto a Bishkek, confrontare i preventivi e controllare la moto al ritiro. Due itinerari per la torre di Burana e la valle di Chong-Kemin.",
    category: "Viaggi in moto",
    alt: "Tornanti sul pendio verde di una valle fluviale in Kirghizistan",
    lead: "Quando mi chiedi di trovare una moto a noleggio a Bishkek, mi interessa sapere che moto guidi di solito e dove vuoi passare la prima notte. Per andare alla torre di Burana e tornare in giornata puoi viaggiare con un piccolo zaino. Se vuoi goderti la serata in riva al fiume a Chong-Kemin, vediamo insieme come sistemare i bagagli e a che ora puoi riconsegnare la moto il giorno dopo.",
    tableTitle: "Cosa scrivermi per scegliere la moto",
    rows: [
      ["Date e orari", "A che ora puoi ritirare la moto a Bishkek e quando devi rientrare?"],
      ["Esperienza", "Che moto guidi di solito? Quando hai fatto l’ultima uscita sullo sterrato con i bagagli?"],
      ["Itinerario", "Dove vuoi dormire? Quali tratti sterrati hai in mente? Viaggi con un passeggero?"],
      ["Attrezzatura", "Cosa porti da casa? Quali taglie ti servono? Ti occorrono le borse laterali?"],
    ],
    sections: [
      {
        heading: "Dove andare in moto da Bishkek in uno o due giorni?",
        paragraphs: [
          "Per la prima uscita ti consiglio la torre di Burana, vicino a Tokmok, a circa 80 km a est di Bishkek. Calcola circa 160 km fra andata e ritorno. Lasciati il tempo per una passeggiata fra le statue di pietra ai piedi della torre. Sulla via del ritorno puoi fermarti a pranzo a Tokmok.",
          "Con due giorni a disposizione, da Burana proseguirei fino a Chong-Kemin per passarci la notte. Chiedi a chi ti ospita in che condizioni è l’ultimo tratto di strada dopo la pioggia e dove puoi parcheggiare la moto. Invia la posizione esatta dell’alloggio al noleggiatore per avere conferma che puoi percorrere anche gli ultimi chilometri.",
        ],
        photo: { ...tower, alt: "Visitatori sulla scala esterna del minareto in mattoni di Burana", caption: "Dalla base della torre di Burana guarda verso l’alto. I mattoni formano un disegno diverso a ogni fascia." },
        map: weekend, mapLabel: "Vedi il percorso con una notte a Chong-Kemin",
      },
      {
        heading: "Quanto costa noleggiare una moto a Bishkek?",
        paragraphs: [
          "Verifico su richiesta prezzi, modelli e attrezzatura disponibili per le tue date. Chiedi un preventivo per l’intero periodo, specificando gli orari di ritiro e riconsegna. Controlla quanti chilometri sono compresi, quanto costa ogni chilometro in più e se c’è un supplemento per il casco e le borse. Per la cauzione chiedi l’importo, come versarla e quando ti verrà restituita.",
          "Prima di pagare, verifica i requisiti della patente per la moto scelta. Fatti confermare per iscritto dal noleggiatore quali strade e piste puoi percorrere. Se ti propongono un’assicurazione, chiedi dove è valida, quali danni esclude e quanto resta a tuo carico. In caso di guasto, chi devi chiamare e chi paga il recupero della moto?",
        ],
      },
      {
        heading: "Cosa controllare al ritiro?",
        paragraphs: [
          "Io mi terrei almeno mezz’ora per il ritiro. Prova il casco e i guanti, sali in sella con gli stivali da moto e controlla di arrivare comodamente ai comandi. Insieme al noleggiatore esamina pneumatici e cerchi, controlla la pressione a freddo e prova entrambi i freni, il faro, la luce di arresto e le frecce. Fai sistemare eventuali difetti prima di partire.",
          "Riprendi con il telefono entrambi i lati della moto, poi inquadra da vicino le estremità delle leve, gli specchietti e le borse. Annota il chilometraggio e il livello del carburante. Fai riportare gli eventuali danni già presenti sul verbale di consegna e conservane una copia.",
        ],
      },
      {
        heading: "A che ora conviene ripartire per Bishkek?",
        paragraphs: [
          "Se devi riconsegnare la moto alle 18, io punterei a rientrare in città per le 17. Così hai tempo per fare il pieno e controllare la moto insieme al noleggiatore. Se il navigatore indica due ore di strada fino all’agenzia, riparti prima delle 15. Calcola a parte il tempo per il pranzo e le soste fotografiche.",
          "Alla riconsegna, verificate di nuovo insieme i chilometri percorsi, il livello del carburante e le condizioni della moto. Chiedi una ricevuta di riconsegna e la conferma della data di restituzione della cauzione.",
        ],
      },
    ],
    tip: "Mandami una foto della moto che usi di solito, con i bagagli montati. Capirò subito se può bastarti una borsa da sella o se conviene cercare una moto con le borse laterali.",
    mapLabel: "Bishkek–Burana andata e ritorno",
    relatedLabel: "Noleggio moto a Bishkek",
  },
};
