import type { Locale } from "./i18n";

type RentalCopy = {
  title: string;
  description: string;
  alt: string;
  intro: string;
  checklistTitle: string;
  checklist: [string, string][];
  faq: [string, string][];
  example: string;
  guideLabel: string;
};

type RentalDetail = Record<Locale, RentalCopy> & {
  category: "moto" | "gear";
  image: string;
  guide: string;
};

export const rentalDetails = {
  "/rent/motorcycles": {
    category: "moto",
    image: "/rent-service-camp.jpg",
    guide: "/guides/kyrgyzstan-motorcycle-rental",
    ru: {
      title: "Аренда мотоцикла в Бишкеке",
      description: "Запросите стоимость проката мотоцикла в Бишкеке. Эмиль уточнит модели, высоту седла, наличие шлема и кофров, залог и условия для вашего маршрута.",
      alt: "Иллюстрация горного лагеря с мотоциклами на берегу озера",
      intro: "Едете налегке к башне Бурана или с багажом на несколько дней по Кыргызстану? Пришлите мне даты и маршрут. Я узнаю в местных прокатах, какие мотоциклы свободны и во сколько обойдётся аренда на весь срок.",
      checklistTitle: "Как подобрать мотоцикл",
      checklist: [
        ["Посадка", "Напишите, на чём вы обычно ездите и какая высота седла вам удобна."],
        ["Дороги", "Перечислите места ночёвок и грунтовые участки. Расскажите, как часто ездите по гравию с багажом."],
        ["Пассажир и багаж", "Укажите, едете ли вдвоём на одном мотоцикле, понадобятся ли кофры и какие размеры шлемов уточнить."],
      ],
      faq: [
        ["Как узнать полную стоимость проката?", "Укажите время получения и возврата в Бишкеке. Попросите отдельно указать аренду за весь срок, доплату за экипировку и лишние километры, а также сумму залога и срок его возврата."],
        ["Можно ли выбрать конкретную модель?", "Напишите, какой мотоцикл вы ищете. Модель и высоту седла уточним на ваши даты. Если предложат замену, сравните посадку и крепления для багажа."],
        ["Как согласовать поездку по грунтовке?", "Отметьте на карте нужный участок, включая подъезд к месту ночёвки. До оплаты попросите прокат письменно подтвердить маршрут и уточните условия страховки и эвакуации."],
      ],
      example: "С 12 по 13 июля хочу съездить из Бишкека в Чон-Кемин. Еду один, по гравию езжу редко. Шлем свой, нужен кофр. Сколько будет стоить аренда с возвратом в 18:00?",
      guideLabel: "Осмотр мотоцикла и маршруты на один или два дня",
    },
    en: {
      title: "Motorcycle rental in Bishkek, Kyrgyzstan",
      description: "Request a motorcycle rental quote in Bishkek. Emil checks available bikes, seat height, helmets, panniers and the deposit for your dates and route.",
      alt: "Illustration of motorcycles parked at a lakeside mountain camp",
      intro: "Riding out to Burana Tower for the day or packing for a week on gravel? Send me your dates and route. I’ll check which bikes local rental companies have available and what each would cost for the full trip.",
      checklistTitle: "Which bike fits your ride?",
      checklist: [
        ["Fit", "Tell me what you ride at home and the seat height you find comfortable."],
        ["Roads", "List your overnight stops and any unpaved sections. How often do you ride gravel with a loaded bike?"],
        ["Passenger and luggage", "Mention a pillion passenger, the bags you’re bringing and any panniers or helmet sizes you’d like me to check."],
      ],
      faq: [
        ["How do I get a full rental price?", "Include pickup and return times in Bishkek. Ask for the whole rental period, gear and extra mileage to be priced separately. Check the deposit amount and when you’ll get it back."],
        ["Can I ask for a specific motorcycle?", "Yes. Send the model you have in mind. I’ll check availability and seat height for your dates. If the shop suggests an alternative, compare the riding position and luggage mounts."],
        ["Can I take the bike on unpaved roads?", "Mark the tracks on your map, including the last stretch to each overnight stop. Ask the rental company to approve those sections in writing and confirm insurance and recovery terms before you pay."],
      ],
      example: "I’m riding solo from Bishkek to Chon-Kemin on 12–13 July. I rarely ride gravel. I have a helmet but need a top box. What would the rental cost if I return the bike at 6 pm?",
      guideLabel: "Bike inspection checklist and rides for a day or a weekend",
    },
    fr: {
      title: "Location de moto à Bichkek au Kirghizistan",
      description: "Demandez un devis de location de moto à Bichkek. Emil vérifie les modèles disponibles, la hauteur de selle, les casques, les valises et la caution.",
      alt: "Illustration de motos devant un campement au bord d’un lac de montagne",
      intro: "Une journée à la tour de Bourana ou une semaine sur les pistes avec vos bagages ? Envoyez-moi vos dates et votre itinéraire. Je demanderai aux loueurs de Bichkek quelles motos sont disponibles et à quel tarif pour tout le séjour.",
      checklistTitle: "Quelle moto vous convient ?",
      checklist: [
        ["Position de conduite", "Précisez votre moto habituelle et la hauteur de selle qui vous convient."],
        ["Routes et pistes", "Indiquez vos étapes et les tronçons non goudronnés. Avez-vous l’habitude de rouler sur le gravier avec une moto chargée ?"],
        ["Passager et bagages", "Précisez si vous roulez en duo, si vous avez besoin de valises et quelles tailles de casque il faut prévoir."],
      ],
      faq: [
        ["Comment connaître le coût total ?", "Précisez les heures de retrait et de retour à Bichkek. Demandez le tarif pour toute la période, le prix des accessoires et du kilomètre supplémentaire, ainsi que le montant de la caution et le délai de restitution."],
        ["Puis-je demander un modèle précis ?", "Oui. Indiquez le modèle souhaité. Je vérifierai la disponibilité et la hauteur de selle. Si le loueur propose une autre moto, comparez la position de conduite et les fixations des bagages."],
        ["Le loueur autorise-t-il les pistes ?", "Tracez les tronçons concernés sur la carte, y compris l’accès à chaque hébergement. Avant de payer, demandez un accord écrit au loueur et vérifiez les conditions d’assurance et de dépannage."],
      ],
      example: "Je pars en solo de Bichkek à Tchon-Kémine les 12 et 13 juillet. Je roule rarement sur le gravier. J’apporte mon casque et il me faut un top-case. Quel serait le tarif avec un retour à 18 h ?",
      guideLabel: "Vérifier la moto et choisir une balade d’un ou deux jours",
    },
    it: {
      title: "Noleggio moto a Bishkek in Kirghizistan",
      description: "Chiedi un preventivo per il noleggio moto a Bishkek. Emil verifica i modelli disponibili, l’altezza della sella, i caschi, le valigie e la cauzione.",
      alt: "Illustrazione di moto parcheggiate in un campo sulle rive di un lago di montagna",
      intro: "Una giornata alla torre di Burana o una settimana sugli sterrati con i bagagli? Mandami le date e l’itinerario. Chiederò ai noleggiatori di Bishkek quali moto sono disponibili e quanto costano per l’intero periodo.",
      checklistTitle: "Quale moto fa per te?",
      checklist: [
        ["Posizione di guida", "Dimmi che moto guidi di solito e a quale altezza della sella ti trovi bene."],
        ["Strade e piste", "Indica dove dormirai e quali sterrati vuoi percorrere. Quanto spesso guidi sulla ghiaia con la moto carica?"],
        ["Passeggero e bagagli", "Scrivimi se viaggi in coppia sulla stessa moto, se ti servono le valigie e quali taglie di casco devo verificare."],
      ],
      faq: [
        ["Come posso sapere il costo totale?", "Indica gli orari di ritiro e riconsegna a Bishkek. Chiedi il prezzo per l’intero periodo e il costo di accessori e chilometri extra. Verifica a parte la cauzione e i tempi di restituzione."],
        ["Posso chiedere un modello preciso?", "Sì, indicami il modello che cerchi. Verificherò disponibilità e altezza della sella. Se ti propongono un’alternativa, confronta la posizione di guida e gli attacchi per le valigie."],
        ["Posso percorrere strade sterrate?", "Segna sulla mappa gli sterrati, compreso l’ultimo tratto per arrivare a ciascun alloggio. Prima di pagare, chiedi al noleggiatore un’autorizzazione scritta e verifica le condizioni di assicurazione e soccorso."],
      ],
      example: "Il 12 e 13 luglio vorrei andare da Bishkek a Chon-Kemin. Viaggio in solitaria e guido di rado sulla ghiaia. Porto il casco ma mi serve un bauletto. Quanto costa il noleggio con riconsegna alle 18?",
      guideLabel: "Controlli al ritiro e itinerari di uno o due giorni",
    },
  },
  "/rent/camping-gear": {
    category: "gear",
    image: "/field/ala-archa-camp.webp",
    guide: "/guides/ala-kul-trek-karakol",
    ru: {
      title: "Аренда туристического снаряжения в Бишкеке",
      description: "Нужна палатка, спальник, рюкзак или треккинговые палки в Бишкеке? Пришлите даты похода и список вещей. Эмиль уточнит наличие и стоимость проката.",
      alt: "Оранжевая палатка у скал в ущелье Ала-Арча",
      intro: "На прогулку в Ала-Арче вам могут понадобиться только палки. Для похода к Ала-Кулю с ночёвками список будет длиннее. Напишите, что у вас уже есть. Я уточню в прокатах Бишкека, что можно взять на ваши даты и сколько это стоит.",
      checklistTitle: "Что взять напрокат для похода",
      checklist: [
        ["Палатка", "Сколько человек будут спать вместе? Если понесёте палатку в рюкзаке, попросите уточнить вес с дугами и колышками."],
        ["Спальники", "Укажите рост каждого участника и места ночёвок. Попросите уточнить длину и температуру комфорта каждого спальника."],
        ["Рюкзаки и треккинговые палки", "Напишите, какой объём рюкзака нужен, сколько пар палок взять и на какой рост их отрегулировать."],
      ],
      faq: [
        ["Можно запросить одну вещь?", "Да, укажите только то, чего не хватает, и количество. Например, если везёте свою палатку и коврики, можно запросить два спальника."],
        ["За какие дни рассчитывают стоимость?", "Сообщите даты получения и возврата в Бишкеке с учётом дороги до начала тропы и обратно. Попросите прокат расписать цену по каждой позиции и отдельно указать залог."],
        ["Что проверить при получении?", "Разложите палатку и сверьте комплект дуг, колышков и оттяжек. Проверьте молнии спальников, застёжки рюкзаков и фиксаторы палок. Согласуйте, как вернуть вещи, если в последний день будет дождь."],
      ],
      example: "Нас двое, идём на Ала-Куль. Нужны двухместная палатка и два спальника на рост 165 и 185 см. Коврики свои. Сколько весит палатка и сколько стоит аренда, если забрать вещи в Бишкеке 10 августа и вернуть 16-го?",
      guideLabel: "Поход на Ала-Куль за четыре дня с ночёвками",
    },
    en: {
      title: "Camping and trekking gear rental in Bishkek",
      description: "Ask about renting tents, sleeping bags, backpacks and trekking poles in Bishkek. Send your hiking dates and kit list for availability and an itemised quote.",
      alt: "Orange tent beside a rock face in Ala Archa Gorge",
      intro: "You might only need poles for a day in Ala Archa. Camping on the trail to Ala-Kul takes a longer packing list. Tell me what you’re bringing and I’ll check local rental shops in Bishkek for the missing pieces and their prices.",
      checklistTitle: "What to rent for your trek",
      checklist: [
        ["Tent", "How many people will share it? If you’re carrying it on foot, ask for the packed weight including poles and pegs."],
        ["Sleeping bags", "List each person’s height and your planned camps. Ask for the length and comfort temperature of each available bag."],
        ["Backpacks and trekking poles", "Tell me the pack capacity you want, how many pairs of poles you need and the height of each walker."],
      ],
      faq: [
        ["Can I request just one item?", "Yes. List only what’s missing and the quantity. If you’re bringing a tent and sleeping mats, for example, ask for just the sleeping bags."],
        ["Which days count towards the price?", "Give your pickup and return dates in Bishkek, allowing for travel to and from the trailhead. Ask the shop to quote each item for that whole period and list any deposit separately."],
        ["What should I check at pickup?", "Pitch the tent and count the poles, pegs and guy lines. Try the sleeping bag zips, pack buckles and pole locks. Agree on how to return wet gear if it rains on the last day."],
      ],
      example: "Two of us are hiking to Ala-Kul. We’d like a two-person tent and sleeping bags for heights of 165 and 185 cm. We have mats. What’s the tent’s packed weight and the total cost for pickup in Bishkek on 10 August and return on 16 August?",
      guideLabel: "Where to camp on the four-day Ala-Kul trek",
    },
    fr: {
      title: "Location de matériel de randonnée et de camping à Bichkek",
      description: "Tente, sac de couchage, sac à dos ou bâtons à Bichkek ? Envoyez vos dates et votre liste à Emil pour connaître les disponibilités et les tarifs de location.",
      alt: "Tente orange au pied d’une paroi rocheuse dans les gorges d’Ala-Archa",
      intro: "Pour une journée à Ala-Archa, il vous manque peut-être juste des bâtons. Pour bivouaquer en chemin vers le lac Ala-Kul, la liste s’allonge. Dites-moi ce que vous emportez. Je vérifierai les disponibilités et les tarifs auprès des loueurs de Bichkek.",
      checklistTitle: "Quel matériel louer pour votre trek ?",
      checklist: [
        ["Tente", "Combien de personnes dormiront ensemble ? Si vous portez la tente, demandez son poids total avec les arceaux et les sardines."],
        ["Sacs de couchage", "Indiquez la taille de chacun et les lieux de bivouac prévus. Demandez la longueur et la température de confort de chaque sac."],
        ["Sacs à dos et bâtons", "Précisez le volume souhaité pour chaque sac, le nombre de paires de bâtons et la taille des marcheurs."],
      ],
      faq: [
        ["Puis-je demander un seul article ?", "Oui, indiquez simplement ce qui vous manque et en quelle quantité. Si vous avez déjà la tente et les matelas, vous pouvez demander uniquement des sacs de couchage."],
        ["Quels jours le loueur facture-t-il ?", "Précisez les dates de retrait et de retour à Bichkek en tenant compte des trajets jusqu’au sentier et du retour. Demandez le prix par article pour toute la période et le montant de la caution à part."],
        ["Que vérifier au retrait du matériel ?", "Montez la tente et comptez les arceaux, les sardines et les haubans. Testez les fermetures des duvets, les boucles des sacs à dos et les verrous des bâtons. Demandez comment rendre le matériel mouillé en cas de pluie le dernier jour."],
      ],
      example: "Nous partons à deux au lac Ala-Kul. Il nous faut une tente deux places et deux sacs de couchage pour 1,65 m et 1,85 m. Nous avons des matelas. Quel est le poids de la tente et le prix total pour un retrait à Bichkek le 10 août et un retour le 16 ?",
      guideLabel: "Où bivouaquer pendant les quatre jours du trek d’Ala-Kul ?",
    },
    it: {
      title: "Noleggio attrezzatura da trekking e campeggio a Bishkek",
      description: "Cerchi tende, sacchi a pelo, zaini o bastoncini da trekking a Bishkek? Invia le date e la lista a Emil per conoscere disponibilità e prezzi del noleggio.",
      alt: "Tenda arancione ai piedi di una parete rocciosa nella gola di Ala Archa",
      intro: "Per una giornata ad Ala Archa potrebbero servirti solo i bastoncini. Per dormire in tenda lungo il sentiero per Ala-Kul la lista si allunga. Dimmi cosa porti con te e chiederò ai noleggiatori di Bishkek disponibilità e prezzi di ciò che ti manca.",
      checklistTitle: "Cosa noleggiare per il trekking",
      checklist: [
        ["Tenda", "Quante persone dormiranno insieme? Se trasporti la tenda nello zaino, chiedi quanto pesa con paleria e picchetti."],
        ["Sacchi a pelo", "Indica l’altezza di ogni persona e dove prevedi di pernottare. Chiedi lunghezza e temperatura di comfort di ogni sacco a pelo."],
        ["Zaini e bastoncini", "Specifica la capacità degli zaini, il numero di paia di bastoncini e l’altezza di chi li userà."],
      ],
      faq: [
        ["Posso chiedere un solo articolo?", "Sì, elenca solo ciò che ti manca e in quale quantità. Se porti la tenda e i materassini, ad esempio, puoi chiedere solo i sacchi a pelo."],
        ["Come si calcolano i giorni di noleggio?", "Indica le date di ritiro e riconsegna a Bishkek, tenendo conto dei trasferimenti da e per il sentiero. Chiedi il costo di ogni articolo per l’intero periodo e l’importo della cauzione a parte."],
        ["Cosa devo controllare al ritiro?", "Monta la tenda e conta i pali, i picchetti e i tiranti. Prova le cerniere dei sacchi a pelo, le fibbie degli zaini e i blocchi dei bastoncini. Chiedi come riconsegnare il materiale bagnato se piove l’ultimo giorno."],
      ],
      example: "Andiamo ad Ala-Kul in due. Ci servono una tenda da due posti e due sacchi a pelo per persone alte 165 e 185 cm. Abbiamo i materassini. Quanto pesa la tenda e quanto costa il noleggio con ritiro a Bishkek il 10 agosto e riconsegna il 16?",
      guideLabel: "Dove piantare la tenda nei quattro giorni di trekking ad Ala-Kul",
    },
  },
} satisfies Record<string, RentalDetail>;
