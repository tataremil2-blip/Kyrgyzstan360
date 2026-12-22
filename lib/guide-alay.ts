import type { TravelGuide } from "./travel-guides";

const returnDrive = "/map?stops=osh,taldyk-pass,sary-tash,sary-mogol,sary-tash,taldyk-pass,osh";
const taldyk = {
  src: "/map-photos/74266763.jpg",
  credit: {
    name: "Ninara from Helsinki, Finland", url: "https://commons.wikimedia.org/wiki/File:From_Sary_Tash_to_Osh,_Kyrgyzstan_(43463817135).jpg",
    license: "CC BY 2.0", terms: "https://creativecommons.org/licenses/by/2.0/",
  },
};

export const alayGuide: TravelGuide = {
  slug: "osh-to-alay-valley",
  published: "2026-12-20", updated: "2026-12-20",
  image: "/map-photos/23288526.jpg",
  credit: {
    name: "Nihongarden", url: "https://commons.wikimedia.org/wiki/File:The_Pamirs_with_Lenin_Peak_from_Sary-Tash.jpg",
    license: "CC BY-SA 3.0", terms: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  map: "/map?stops=osh,taldyk-pass,sary-tash,sary-mogol",
  related: "/tours/individual",
  inquiry: {
    ru: { label: "Спланировать поездку в Алай", context: "Хочу из Оша через Талдык и Сары-Таш в Сары-Могол и обратно. Помогите спланировать акклиматизацию и ночёвки, подобрать машину и уточнить условия выезда к Тулпар-Колю." },
    en: { label: "Plan my Alay Valley trip", context: "I’d like to travel from Osh over Taldyk Pass via Sary-Tash to Sary-Mogol and back. Please help with acclimatisation, accommodation, transport and the access rules for a possible side trip to Tulpar-Kol." }, fr: { label: "Planifiez mon voyage dans la vallée d’Alay", context: "J’aimerais voyager de Osh à Taldyk Pass via Sary-Tash à Sary-Mogol et retour. Veuillez vous aider à l’acclimatation, l’hébergement, le transport et les règles d’accès pour un éventuel voyage en parallèle à Tulpar-Kol." }, it: { label: "Organizza il mio viaggio in Valle d'Alay", context: "Vorrei viaggiare da Osh sopra Taldyk Pass via Sary-Tash a Sary-Mogol e indietro. Per un possibile viaggio in Tulpar-Kol, aiutate con acclimatazione, sistemazione, trasporto e regole di accesso." },
  },
  sources: [
    { label: "Visit Alay · Pamir Highway, day 1", href: "https://visitalay.com/tour/osh-to-dushanbe-pamir-highway-trip/" },
    { label: "Nomad’s Land · Sary-Mogol", href: "https://nomadsland.travel/en/before-you-go/kyrgyzstan/villages/sary-mogol-village" },
    { label: "Visit Alay · Tulpar-Kol", href: "https://visitalay.com/lenin-peak-base-camp/" },
    { label: "CDC · High-altitude travel", href: "https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html" },
    { label: "FCDO · Kyrgyzstan", href: "https://www.gov.uk/foreign-travel-advice/kyrgyzstan/safety-and-security" },
  ],
  ru: {
    title: "Из Оша в Алайскую долину через перевал Талдык",
    description: "Как доехать из Оша до Сары-Могола через Сары-Таш, где увидеть пик Ленина и что проверить перед ночёвкой на высоте около 3 000 метров.",
    category: "Юг Кыргызстана",
    alt: "Прямая дорога из Сары-Таша в сторону снежных вершин Памира",
    lead: "В Сары-Таше после серпантинов Талдыка дорога вдруг распрямляется, а за всей шириной долины видна белая стена гор. Если хотите увидеть пик Ленина, я бы поехал дальше на запад, в Сары-Могол. В ясную погоду вершину видно уже из села. Главное решение в этой поездке — на какой высоте вы будете спать.",
    tableTitle: "Из Оша в одну сторону",
    rows: [
      ["До Талдыка", "Около 172 км. Верхняя точка дороги на перевале — примерно 3 600 м."],
      ["До Сары-Таша", "Ещё 14 км. Здесь можно прерваться на обед."],
      ["До Сары-Могола", "От развилки в Сары-Таше около 34 км на запад."],
      ["Весь путь", "Около 221 км по KyrgyzMap. Заложите не меньше четырёх часов и добавьте время на обед и остановки."],
    ],
    sections: [
      {
        heading: "Сначала выберите высоту ночёвки",
        paragraphs: [
          "Сары-Могол лежит на высоте около 3 000 м. Если вы прилетели в Ош с равнины, прямая поездка с ночёвкой в селе означает резкий набор высоты. CDC советует избегать подъёма с низины на ночёвку на 2 750 м и выше за один день.",
          "Заранее обсудите с гидом, где провести две-три ночи на высоте примерно 2 450–2 750 м до поездки в Алай. Уточните высоту каждого гостевого дома и узнайте, куда можно спуститься в случае недомогания. Учтите, что обратная дорога в Ош снова поднимается на Талдык. При сомнениях обсудите маршрут с врачом до бронирования.",
        ],
      },
      {
        heading: "По Памирскому тракту до развилки в Сары-Таше",
        photo: {
          ...taldyk,
          alt: "Серпантин дороги между Ошем и Сары-Ташем на склонах Талдыка",
          caption: "На подъёме к Талдыку хорошо видно, как дорога несколько раз огибает один и тот же склон.",
        },
        paragraphs: [
          "В Оше заправьтесь, купите воду и еду в дорогу. Утром уточните у водителя обстановку на Талдыке. Даже летом наверху может выпасть снег. Если едете без машины, закажите трансфер до конкретного гостевого дома в Сары-Моголе и сразу договоритесь об обратном выезде.",
          "По дороге из Оша через Гульчу ближе к перевалу начинаются крутые повороты. Для фотографий остановитесь только там, где машина целиком поместится за пределами проезжей части. Если облака закрывают обзор, продолжайте путь до Сары-Таша, когда проезд безопасен.",
          "В Сары-Таше проверьте следующую точку в навигаторе. Дорога в Сары-Могол уходит на запад вдоль долины. Путь на юг ведёт к границе с Таджикистаном. Весь наш маршрут проходит по Кыргызстану.",
        ],
      },
      {
        heading: "Как провести утро в Сары-Моголе",
        paragraphs: [
          "Если вы уже акклиматизировались, оставьте две ночи в одном гостевом доме. В день приезда отдохните. Утром попросите хозяев показать, откуда между домами виден Заалайский хребет, и помочь найти среди снежных вершин пик Ленина. Вторая ночь даёт ещё одно утро на случай облачности.",
          "Головная боль после подъёма в сочетании с тошнотой или головокружением может быть признаком горной болезни. Скажите об этом спутникам и не поднимайтесь выше. Если состояние ухудшается, спускайтесь. Одышка в покое, спутанность сознания или шаткая походка требуют экстренной помощи и немедленного спуска с сопровождением.",
        ],
      },
      {
        heading: "Что меняется, если добавить Тулпар-Коль",
        paragraphs: [
          "От села до озера Тулпар-Коль ещё около 25 км в одну сторону, часть пути идёт по грунтовке. Для такого выезда заранее уточните состояние дороги, подходящую машину, высоту лагеря и время возвращения. В расчёт на карте этот участок не входит.",
          "Отправьте организатору точку предполагаемой остановки у озера и уточните правила въезда в погранзону для вашего гражданства. Для посещения базового лагеря пика Ленина Visit Alay указывает, что нужен погранпропуск. Попросите организатора заняться оформлением за несколько недель до выезда.",
        ],
      },
      {
        heading: "Обратно через Талдык",
        map: returnDrive, mapLabel: "Путь из Оша и обратно через Талдык",
        paragraphs: [
          "На обратном пути снова придётся подняться на перевал. Накануне узнайте у водителя прогноз и время выезда, чтобы спуститься засветло. Оставьте ночь в Оше перед перелётом. Если погода задержит вас в долине, будет легче изменить планы.",
          "На машине туда и обратно получается около 442 км. При заказе трансфера сравните цену двух отдельных поездок со стоимостью машины с водителем на все дни. Уточните, кто оплачивает его ночлег и сколько стоит дополнительный выезд к озеру.",
        ],
      },
    ],
    tip: "Попросите хозяев прислать точку ворот гостевого дома и фотографию входа. Сохраните их вместе с телефоном водителя до выезда из Оша. В горах связь может пропадать.",
    mapLabel: "Из Оша в Сары-Могол на карте",
    relatedLabel: "Как устроен индивидуальный тур",
  },
  en: {
    title: "From Osh to the Alay Valley over Taldyk Pass",
    description: "Plan the drive from Osh via Sary-Tash to Sary-Mogol, where to see Lenin Peak and how to prepare for a night at around 3,000 metres.",
    category: "Southern Kyrgyzstan",
    alt: "A straight road leading from Sary-Tash towards the snow-covered Pamir mountains",
    lead: "After the switchbacks of Taldyk Pass, the road straightens out at Sary-Tash. A wall of white peaks fills the far side of the valley. For a view of Lenin Peak, I’d turn west and carry on to Sary-Mogol. On a clear day you can see the summit from the village. The biggest decision on this drive is how high you’ll sleep.",
    tableTitle: "One way from Osh",
    rows: [
      ["To Taldyk Pass", "About 172 km. The road reaches roughly 3,600 m at the pass."],
      ["To Sary-Tash", "Another 14 km. Break for lunch in the village."],
      ["To Sary-Mogol", "About 34 km west from the junction in Sary-Tash."],
      ["Total", "About 221 km on KyrgyzMap. Allow at least four hours plus time for lunch and stops."],
    ],
    sections: [
      {
        heading: "Choose your sleeping altitude first",
        paragraphs: [
          "Sary-Mogol sits at around 3,000 m. If you’ve just flown into Osh from near sea level, driving straight up to sleep in the village is a big jump. The CDC advises against going from low elevation to a sleeping altitude of 2,750 m or higher in a single day.",
          "Ask a guide where you could spend two or three nights at roughly 2,450–2,750 m before the Alay trip. Check the elevation of each guesthouse and ask where you could descend if you felt unwell. Remember that the road back to Osh climbs over Taldyk Pass again. Discuss any concerns with a travel health professional before you book.",
        ],
      },
      {
        heading: "Along the Pamir Highway to the Sary-Tash junction",
        photo: {
          ...taldyk,
          alt: "Switchbacks on the slopes of Taldyk Pass between Osh and Sary-Tash",
          caption: "On the climb to Taldyk Pass, you can see the road winding back across the same hillside several times.",
        },
        paragraphs: [
          "Fill the tank and buy water and snacks in Osh. Check the conditions on Taldyk with a local driver that morning. Snow is possible even in summer. If you’re travelling without a car, book a transfer to your guesthouse in Sary-Mogol and arrange the return pickup at the same time.",
          "On the road out of Osh via Gulcha, the bends get tighter as you approach the pass. For photos, stop only where you can pull completely off the road. If cloud obscures the view, carry on to Sary-Tash when it’s safe to drive.",
          "Check your next stop at the junction in Sary-Tash. The road to Sary-Mogol runs west along the valley. The road south heads for the Tajik border. This trip stays entirely within Kyrgyzstan.",
        ],
      },
      {
        heading: "A morning in Sary-Mogol",
        paragraphs: [
          "Once you’re acclimatised, I’d plan two nights at the same guesthouse. Take it easy on arrival. In the morning, ask your hosts where the houses open up to a view of the Trans-Alay Range and which of the white summits is Lenin Peak. A second night gives you another morning if the clouds roll in.",
          "A headache with nausea or dizziness after gaining height can be a sign of altitude illness. Tell your companions and stop ascending. Descend if symptoms worsen. If you’re breathless at rest, confused or unsteady on your feet, get emergency medical help and descend immediately with assistance.",
        ],
      },
      {
        heading: "What a side trip to Tulpar-Kol involves",
        paragraphs: [
          "Lake Tulpar-Kol is about 25 km each way from the village, partly on dirt roads. Check the road conditions, vehicle requirements, camp elevation and return time before arranging a trip. The map distances here exclude this stretch.",
          "Send your organiser the exact spot you hope to visit near the lake and ask which border zone rules apply to your nationality. Visit Alay lists a border zone permit as a requirement for visiting Lenin Peak Base Camp. Ask your organiser to start the paperwork several weeks before departure.",
        ],
      },
      {
        heading: "Back over Taldyk Pass",
        map: returnDrive, mapLabel: "Map the round trip from Osh",
        paragraphs: [
          "You’ll climb back over the pass on the way home. Check the forecast and agree on a departure time with your driver the night before so you can come down in daylight. Keep a night in Osh before a flight to allow for weather delays in the valley.",
          "The round trip is about 442 km. Compare two separate transfers with keeping a driver for the whole trip. Check who pays for the driver’s accommodation and what an extra trip to the lake would cost.",
        ],
      },
    ],
    tip: "Ask your hosts to send a pin for the guesthouse gate and a photo of the entrance. Save both along with your driver’s number before leaving Osh. Mobile coverage can be patchy in the mountains.",
    mapLabel: "Osh to Sary-Mogol on the map",
    relatedLabel: "How a private tour works",
  },
  fr: {
    title: "D’Osh à la vallée d’Alay par le col de Taldyk",
    description: "Planifiez la route depuis Osh via Sary-Tash jusqu’à Sary-Mogol, où voir Lenin Peak et comment préparer une nuit à environ 3000 mètres.",
    category: "Kirghizistan méridional",
    alt: "Une route droite menant de Sary-Tash aux montagnes de Pamir enneigées",
    lead: "Après les retournements du col Taldyk, la route se redresse à Sary-Tash. Un mur de pics blancs remplit le côté éloigné de la vallée. Pour une vue sur Lenin Peak, I'd tourner vers l’ouest et continuer à Sary-Mogol. Le jour clair, vous pouvez voir le sommet du village. La plus grande décision sur ce disque est à quel point vous allez dormir.",
    tableTitle: "Une façon de partir d’Osh",
    rows: [
      ["Vers le col de Taldyk", "Environ 172 km. La route atteint environ 3 600 m au col."],
      ["Vers Sary-Tash", "Encore 14 km. Pause déjeuner dans le village."],
      ["À Sary-Mogol", "Environ 34 km à l’ouest de la jonction à Sary-Tash."],
      ["Total général", "Environ 221 km sur KyrgyzMap. Prévoyez au moins quatre heures plus le temps pour le déjeuner et les arrêts."],
    ],
    sections: [
      {
        heading: "Choisissez d’abord votre altitude de sommeil",
        paragraphs: [
          "Sary-Mogol est à environ 3 000 m. Si vous venez de voler à Osh depuis le niveau de la mer, conduire directement pour dormir dans le village est un grand saut. Le CDC recommande de ne pas passer de basse altitude à une altitude de sommeil de 2 750 m ou plus en une seule journée.",
          "Demandez à un guide où vous pourriez passer deux ou trois nuits à environ 2 450–2 750 m avant le voyage d’Alay. Vérifiez l’altitude de chaque maison d’hôtes et demandez où vous pourriez descendre si vous vous sentiez mal. Rappelez-vous que la route de retour à Osh grimpe encore sur Taldyk Pass. Discutez de vos préoccupations avec un professionnel de la santé avant de réserver.",
        ],
      },
      {
        heading: "Le long de la route Pamir jusqu’à la jonction Sary-Tash",
        photo: {
          ...taldyk,
          alt: "Retours sur les pentes du col Taldyk entre Osh et Sary-Tash",
          caption: "Sur la montée jusqu’au col Taldyk, vous pouvez voir la route se redescendant plusieurs fois sur le même flanc de colline.",
        },
        paragraphs: [
          "Remplissez le réservoir et achetez de l’eau et des collations à Osh. Vérifiez les conditions sur Taldyk avec un chauffeur local ce matin-là. La neige est possible même en été. Si vous voyagez sans voiture, réservez un transfert vers votre maison d’hôtes à Sary-Mogol et organisez le ramassage de retour en même temps.",
          "Sur la route d’Osh via Gulcha, les virages se resserrent à mesure que vous approchez du col. Pour les photos, arrêtez seulement là où vous pouvez tirer complètement de la route. Si le nuage masque la vue, continuez à Sary-Tash quand il est sûr de conduire.",
          "Vérifiez votre prochain arrêt à la jonction à Sary-Tash. La route vers Sary-Mogol longe la vallée à l’ouest. La route vers le sud se dirige vers la frontière tadjike. Ce voyage reste entièrement au Kirghizistan.",
        ],
      },
      {
        heading: "Une matinée à Sary-Mogol",
        paragraphs: [
          "Une fois que vous êtes acclimaté, I,d planifier deux nuits dans la même maison d’hôtes. Calme-toi à l’arrivée. Le matin, demandez à vos hôtes où les maisons s’ouvrent à une vue sur la chaîne Trans-Alay et qui des sommets blancs est Lenin Peak. Une seconde nuit vous donne un autre matin si les nuages se glissaient.",
          "Une céphalée avec nausée ou étourdissements après avoir atteint la hauteur peut être un signe de maladie d’altitude. Dites à vos compagnons et arrêtez d’ascensionner. Descendre si les symptômes s’aggravent. Si vous êtes inhalé au repos, confus ou instable sur vos pieds, obtenir une aide médicale d’urgence et descendre immédiatement avec l’aide.",
        ],
      },
      {
        heading: "Quel voyage à Tulpar-Kol implique un voyage",
        paragraphs: [
          "Le lac Tulpar-Kol est à environ 25 km de chaque chemin du village, en partie sur des routes de terre. Vérifiez les conditions routières, les exigences du véhicule, l’altitude du camp et le temps de retour avant de faire un voyage. Les distances de la carte excluent cette étirement.",
          "Envoyez à votre organisateur l’endroit exact que vous souhaitez visiter près du lac et demandez quelles règles de zone frontalière s’appliquent à votre nationalité. Visite Alay énumère un permis de zone frontalière comme une exigence pour visiter le camp de base Lenin Peak. Demandez à votre organisateur de commencer la paperasse plusieurs semaines avant le départ.",
        ],
      },
      {
        heading: "Retour sur Taldyk Pass",
        map: returnDrive, mapLabel: "Carte du voyage aller-retour depuis Osh",
        paragraphs: [
          "Tu remonteras sur le col en rentrant. Vérifiez les prévisions et convenez d’une heure de départ avec votre chauffeur la veille afin que vous puissiez descendre en plein jour. Gardez une nuit à Osh avant un vol pour permettre des retards météorologiques dans la vallée.",
          "Le trajet aller-retour est d’environ 442 km. Comparez deux transferts séparés avec un chauffeur pour tout le voyage. Vérifiez qui paie pour le logement du conducteur et ce qu’un voyage supplémentaire au lac coûterait.",
        ],
      },
    ],
    tip: "Demandez à vos hôtes d’envoyer une épingle pour la porte de la maison d’hôtes et une photo de l’entrée. Enregistrer les deux avec votre numéro de pilote, avant de quitter Osh. La couverture mobile peut être inégale dans les montagnes.",
    mapLabel: "Osh à Sary-Mogol sur la carte",
    relatedLabel: "Comment fonctionne un circuit privé",
  },
  it: {
    title: "Da Osh alla Valle Alay sopra il Passo Taldyk",
    description: "Pianificate la strada da Osh via Sary-Tash a Sary-Mogol, dove vedere il picco di Lenin e come prepararvi per una notte di circa 3.000 metri.",
    category: "Kirghizistan meridionale",
    alt: "Una strada retta che porta da Sary-Tash verso le montagne Pamir innevate",
    lead: "Dopo i ritroso di Taldyk Pass, la strada si dirige a Sary-Tash. Una parete di cime bianche riempie il lato lontano della valle. Per una vista del picco di Lenin, mi volgevo a ovest e proseguivo a Sary-Mogol. In una giornata limpida si può vedere la cima dal villaggio. La decisione più grande su questo disco è quanto alto dormirai.",
    tableTitle: "Un modo da Osh",
    rows: [
      ["A Taldyk Pass", "Circa 172 km. La strada raggiunge circa 3.600 m al passo."],
      ["A Sary-Tash", "Altri 14 km. Ripartire per pranzo nel villaggio."],
      ["A Sary-Mogol", "Circa 34 km a ovest dal bivio a Sary-Tash."],
      ["Totale", "Circa 221 km KyrgyzMap. Permettete almeno quattro ore più tempo per il pranzo e fermate."],
    ],
    sections: [
      {
        heading: "Scegli la tua altitudine dormita prima",
        paragraphs: [
          "Sary-Mogol si trova a circa 3.000 m. Se siete appena volati in Osh da vicino livello del mare, guidando dritto fino a dormire nel villaggio è un grande salto. Il CDC consiglia di andare da bassa quota a un'altitudine di sonno di 2.750 m o superiore in un solo giorno.",
          "Chiedete a una guida dove trascorrerete due o tre notti a circa 2.450–2,750 m prima del viaggio di Alay. Controlla l'altezza di ogni guesthouse e chiedi dove potresti scendere se ti sentivi in forma. Ricordate che la strada che torna a Osh sale di nuovo sul Taldyk Pass. Discutere qualsiasi preoccupazione con un professionista di salute di viaggio prima di prenotare.",
        ],
      },
      {
        heading: "Lungo la strada Pamir fino alla giunzione Sary-Tash",
        photo: {
          ...taldyk,
          alt: "Interruttori sulle pendici del Passo Taldyk tra Osh e Sary-Tash",
          caption: "Sulla salita fino al Passo Taldyk, si può vedere la strada che si snoda di nuovo attraverso la stessa collina più volte.",
        },
        paragraphs: [
          "Riempire il serbatoio e comprare acqua e snack in Osh. Controllare le condizioni su Taldyk con un autista locale quella mattina. La neve è possibile anche in estate. Se viaggiate senza auto, prenotate un trasferimento alla vostra pensione a Sary-Mogol e fate il pick-up di ritorno allo stesso tempo.",
          "Sulla strada di Osh via Gulcha, le curve si stringeno più velocemente mentre si avvicina il passaggio. Per le foto, fermati solo dove puoi tirare completamente fuori dalla strada. Se il cloud oscura la vista, portare a Sary-Tash quando è sicuro guidare.",
          "Controlla la tua prossima fermata all'incrocio a Sary-Tash. La strada per Sary-Mogol corre a ovest lungo la valle. La strada a sud si dirige verso il confine di Tajik. Questo viaggio rimane interamente all'interno del Kirghizistan.",
        ],
      },
      {
        heading: "Una mattina a Sary-Mogol",
        paragraphs: [
          "Una volta acclimatati, avrei programmato due notti presso la stessa pensione. Non ti preoccupare all'arrivo. Al mattino, chiedete ai vostri padroni di casa dove le case si aprono fino a una vista della Trans-Alay Range e che delle cime bianche è Lenin Peak. Una seconda notte ti dà un'altra mattina se le nuvole si rotolano dentro.",
          "Un mal di testa con nausea o vertigini dopo l'aumento dell'altezza può essere un segno di malattia di altitudine. Di' ai tuoi compagni di salire e di smettere di salire. Discendi se i sintomi peggiorano. Se siete senza fiato a riposo, confuso o instabile ai piedi, ottenere assistenza medica di emergenza e scendere immediatamente con assistenza.",
        ],
      },
      {
        heading: "Che viaggio laterale a Tulpar-Kol coinvolge",
        paragraphs: [
          "Il lago Tulpar-Kol dista circa 25 km a ogni distanza dal villaggio, in parte su strade sterrate. Controllare le condizioni della strada, requisiti del veicolo, elevazione del campo e tempo di ritorno prima di organizzare un viaggio. Le distanze della mappa qui escludono questo tratto.",
          "Invia al tuo organizzatore il posto esatto che si spera di visitare vicino al lago e chiedere quali regole zona di confine si applicano alla tua nazionalità. Visita Alay elenca un permesso di zona di confine come requisito per visitare il campo base Lenin Peak. Chiedi al tuo organizzatore di avviare le pratiche diverse settimane prima della partenza.",
        ],
      },
      {
        heading: "Indietro su Las Vegas",
        map: returnDrive, mapLabel: "Mappa il viaggio a piedi da Osh",
        paragraphs: [
          "Risalirai sul passaggio sulla strada di casa. Controlla le previsioni e accetta l'orario di partenza con il tuo autista la notte prima, così puoi scendere in luce. Tenere una notte in Osh prima di un volo per consentire ritardi meteo nella valle.",
          "Il giro è di circa 442 km. Confronta due trasferimenti separati con il mantenimento di un driver per l'intero viaggio. Controlla chi paga per la sistemazione del conducente e che cosa un viaggio extra per il lago costerebbe.",
        ],
      },
    ],
    tip: "Chiedi ai tuoi padroni di casa di inviare un perno per il cancello della pensione e una foto dell'ingresso. Salvare entrambi insieme al numero del vostro driver prima di lasciare Osh. La copertura mobile può essere patchy in montagna.",
    mapLabel: "Osh to Sary-Mogol sulla mappa",
    relatedLabel: "Come funziona un tour privato",
  },
};
