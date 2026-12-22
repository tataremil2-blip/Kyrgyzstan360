import type { TravelGuide } from "./travel-guides";

const photoCredit = {name: "Bgag", url: "https://commons.wikimedia.org/wiki/File:Burana_Tower,_Kyrgyzstan_01.jpg", license: "CC0", terms: "https://creativecommons.org/publicdomain/zero/1.0/"};

const chunkurchak = "/map?stops=bishkek,chunkurchak-ski-base,bishkek";
const kashkaSuu = "/map?stops=bishkek,kashka-suu-ski-base,bishkek";
const weekend = "/map?stops=bishkek,burana,chong-kemin,bishkek";

export const bishkekGuide: TravelGuide = {
  slug: "day-trips-from-bishkek",
  published: "2026-12-20", updated: "2026-12-20",
  image: "/map-photos/165383683.jpg",
  credit: { name: "SimPilotAdamT", url: "https://commons.wikimedia.org/wiki/File:Ala_Archa_Nature_Park_facing_South_2025-05-10.jpg", license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/" },
  map: "/map?stops=bishkek,alaarcha,bishkek",
  related: "/tours/individual",
  inquiry: {
    ru: { label: "Подобрать поездку из Бишкека", context: "Хочу выехать из Бишкека на день или на выходные. Помогите выбрать маршрут по сезону и рассчитать стоимость поездки с возвращением в город." },
    en: { label: "Plan a trip from Bishkek", context: "I have a day or a weekend in Bishkek. Please suggest a trip that suits the season and quote for our group, including the return to the city." }, it: { label: "Organizza un viaggio da Bishkek", context: "Ho un giorno o un weekend a Bishkek. Si prega di suggerire un viaggio che si adatta alla stagione e cita per il nostro gruppo, compreso il ritorno alla città." },
  },
  sources: [
    { label: "Ala-Archa", href: "https://alaarchapark.com/ru/visit" },
    { label: "Chunkurchak", href: "https://chunkurchak.kg/about" },
    { label: "Kashka-Suu", href: "https://www.kashka-suu.kg/" },
    { label: "Hiking.kg · Chuy", href: "https://hiking.kg/en/chuy" },
    { label: "UNESCO · Burana", href: "https://whc.unesco.org/en/list/1442/maps" },
    { label: "CBT Chon-Kemin", href: "https://cbtkyrgyzstan.kg/cbt-groups/chon-kemin/" },
    { label: "МЧС КР · Emergency alerts", href: "https://www.mchs.gov.kg/ru/" },
  ],
  ru: {
    title: "10 мест рядом с Бишкеком на один день или выходные",
    category: "Поездки из Бишкека",
    description: "Куда поехать из Бишкека на день или два. Сравните прогулки в Ала-Арче и Кегети, поход к Коль-Тору, лыжные базы и выходные с ночёвкой в Чон-Кемине.",
    alt: "Каменистое русло реки, еловый лес и снежные вершины в ущелье Ала-Арча",
    lead: "Если в Бишкеке у вас всего один свободный день, мой выбор — Ала-Арча. Пройдитесь вдоль реки. Прямо из долины видно, как за тёмными елями поднимаются снежные вершины. А если есть время на ночёвку, я бы поехал на восток, к башне Бурана и в Чон-Кемин.",
    tableTitle: "Как выбрать выезд",
    rows: [
      ["Спокойная прогулка", "Ала-Арча или Аламедин. Длину прогулки можно выбрать на месте."],
      ["К водопаду", "В Кегети короткий подход от дороги. В Иссык-Ате около часа пешком в одну сторону."],
      ["День в походе", "Летом — Коль-Тор. В сухую погоду — красные каньоны Конорчека."],
      ["День на лыжах", "Чункурчак или Кашка-Суу. Заранее проверьте, какие трассы открыты."],
      ["С ночёвкой", "Бурана и Чон-Кемин. По KyrgyzMap около 310 км за два дня с возвращением в Бишкек."],
    ],
    sections: [
      { heading: "1. Ала-Арча и прогулка вдоль реки", paragraphs: [
        "Выезжайте утром, чтобы не торопиться на обратном пути. В парке начните с прогулки вдоль русла и оставьте время на обед с видом на горы. Если решите подняться к водопаду Ак-Сай, отведите на тропу отдельную часть дня и уточните её состояние у сотрудников парка.",
        "На карте отмечено начало троп у альплагеря. Бензиновые и дизельные машины оставляют у КПП. Дальше посетителей везёт электротранспорт парка. В декабре 2026 года по опубликованному тарифу билет для взрослого стоит 250 сомов. На двоих это 500 сомов, включая поездку на внутреннем транспорте. Дорогу из города и обратно, парковку и питание считайте отдельно.",
      ] },
      { heading: "2. Аламединское ущелье", paragraphs: [
        "Примерно в 35 км от Бишкека начинается широкая долина с пастбищами. Сюда стоит приехать с утра, пока солнце освещает склоны. Для короткой прогулки держитесь долины реки. Если хотите дойти до водопада Теке-Тор, закладывайте около двух часов только на путь туда и оставьте запас на возвращение.",
      ] },
      { heading: "3. Иссык-Ата и горячие источники", paragraphs: [
        "За водопадом отправляйтесь в ущелье над санаторием. Каскады находятся на разных берегах, а мост — в посёлке. Выберите один берег ещё у старта и вернитесь тем же путём. Если хотите после прогулки заглянуть в термальный бассейн, заранее уточните часы посещения для гостей без путёвки.",
      ] },
      { heading: "4. Водопад Кегети", paragraphs: [
        "Удобный вариант, когда хочется увидеть водопад, а на долгий подъём нет времени. В конце пути асфальт сменяется грунтовкой. Если подъезд открыт, от дороги до водопада остаётся около 200 метров. Возьмите обувь с цепкой подошвой, у самой воды камни скользкие.",
      ] },
      { heading: "5. Озеро Коль-Тор в ущелье Кегети", paragraphs: [
        "У озера и водопада разные подъезды. К бирюзовому Коль-Тору я бы выделил целый летний день, лучше в июле или августе. На подъём через еловый лес и спуск отведите 7–8 часов, плюс дорога из Бишкека и обратно. Набор высоты около километра. Выезжайте рано и перед походом проверьте местные предупреждения и состояние тропы.",
      ] },
      { heading: "6. Красные каньоны Конорчека", paragraphs: [
        "На дороге к Иссык-Кулю, у Красного моста в Боомском ущелье, начинается пеший путь по узкому руслу. Дальше открываются красные башни из песчаника. Отведите на выезд день. При прогнозе дождя или вскоре после ливня отложите прогулку из-за риска внезапного паводка в каньоне.",
      ] },
      { heading: "7. Чункурчак для первого дня на лыжах", paragraphs: [
        "Для первого занятия выберите учебный склон и заранее договоритесь с инструктором. Если можете приехать в будни, сэкономите на подъёмниках. В сезоне 2026/27 взрослый ски-пасс на день стоит 1 700 сомов в будни и 2 000 в выходные и праздники. Для двух взрослых разница составит 600 сомов. Отдельно проверьте стоимость электронной карты, проката и урока.",
      ], map: chunkurchak, mapLabel: "Из Бишкека в Чункурчак и обратно" },
      { heading: "8. Кашка-Суу у дороги в Ала-Арчу", paragraphs: [
        "На Кашка-Суу можно провести день на склоне и остаться в гостинице у подъёмника. Поворот на базу находится перед въездом в парк Ала-Арча. Последние четыре километра идут по грунтовой дороге. После снегопада уточните у базы, расчистили ли подъезд и работает ли кресельная дорога.",
      ], map: kashkaSuu, mapLabel: "Посмотреть подъезд к Кашка-Суу" },
      { heading: "9. Башня Бурана под Токмоком",
        photo: {
          src: "/map-photos/143150939.jpg", position: "50% 65%", credit: photoCredit,
          alt: "Башня Бурана и каменные изваяния на фоне гор",
          caption: "Вокруг башни сохранилось целое поле каменных изваяний. Оставьте время и на них.",
        },
        paragraphs: [
        "От Бишкека до Бураны по нашей карте около 80 км. Оставьте время обойти кирпичный минарет, рассмотреть каменные изваяния и проследить очертания древнего Баласагуна по остаткам городских стен. Если хотите вернуться к вечеру, после прогулки можно пообедать в Токмоке. Если у вас два дня, продолжайте путь в Чон-Кемин.",
      ] },
      { heading: "10. Долина Чон-Кемин с ночёвкой", paragraphs: [
        "В первый день после Бураны до села Шабдан остаётся около 90 км. К ужину приезжайте в гостевой дом и попросите хозяев организовать на утро прогулку верхом. Расскажите, кто из вас впервые в седле, и согласуйте длину маршрута и цену за человека.",
        "Во второй день после прогулки по лугам и обеда выезжайте в Бишкек. На карте метка стоит в Шабдане. Попросите хозяев прислать точку вашего дома и уточните, входят ли ужин и завтрак в стоимость ночёвки.",
      ], map: weekend, mapLabel: "Бурана и Чон-Кемин на два дня" },
    ],
    tip: "Если нанимаете машину на день, сразу договоритесь о месте и времени встречи на обратном пути. Попросите назвать цену за весь выезд с ожиданием у тропы, чтобы сравнить предложения водителей на одинаковых условиях.",
    mapLabel: "В Ала-Арчу из Бишкека",
    relatedLabel: "Индивидуальный тур на 6 дней",
  },
  en: {
    title: "10 places to visit on day trips and weekends from Bishkek",
    category: "Trips from Bishkek",
    description: "Choose a day trip from Bishkek to Ala-Archa, Kegeti or a ski resort, hike to Kol-Tor Lake or spend a weekend exploring Burana Tower and Chon-Kemin.",
    alt: "A rocky riverbed, spruce forests and snow-covered peaks in Ala-Archa Gorge",
    lead: "With one free day in Bishkek, I’d head straight to Ala-Archa and walk along the river. You can see the snow peaks rising above the dark spruce trees right from the valley floor. With a night to spare, I’d go east to Burana Tower and stay in Chon-Kemin.",
    tableTitle: "Choose your trip",
    rows: [
      ["An easy walk", "Ala-Archa or Alamedin. Decide how far to walk once you’re there."],
      ["A waterfall", "Kegeti is a short walk from the road. At Issyk-Ata, allow about an hour on foot each way."],
      ["A full day out", "Hike to Kol-Tor in summer or explore the red canyons of Konorchek in dry weather."],
      ["A day on skis", "Choose Chunkurchak or Kashka-Suu. Check which runs are open before leaving."],
      ["An overnight trip", "Burana and Chon-Kemin. KyrgyzMap puts the two-day round trip at about 310 km."],
    ],
    sections: [
      { heading: "1. A riverside walk in Ala-Archa National Park", paragraphs: [
        "Get an early start so you can take your time on the way back. Follow the river upstream and stop for lunch with a view of the mountains. If you’re keen to climb to Ak-Sai Waterfall, set aside extra time for the hike and check trail conditions with park staff.",
        "The pin on the map marks the trailhead at the mountain camp. Leave petrol and diesel cars at the entrance and take the park’s electric shuttle. As of December 2026, the published admission fee is 250 KGS per adult. That’s 500 KGS for two, including the shuttle. Budget separately for transport to and from the entrance, parking and food.",
      ] },
      { heading: "2. Alamedin Gorge", paragraphs: [
        "About 35 km from Bishkek, the mountains open into a broad valley of pastures. Come in the morning while the sun still lights the slopes. For a short walk, follow the river along the valley floor. If you’re heading to Teke-Tor Waterfall, allow around two hours to reach it and leave plenty of time for the walk back.",
      ] },
      { heading: "3. Issyk-Ata Gorge and hot springs", paragraphs: [
        "Walk upstream from the spa village to see a waterfall. There are cascades on opposite sides of the river, with the bridge back in the village. Pick one bank before you leave and return along the same path. If you’d like a soak afterwards, ask when the thermal pool is open to day visitors.",
      ] },
      { heading: "4. Kegeti Waterfall", paragraphs: [
        "This is the waterfall I’d pick if you have little time for a climb. The paved road gives way to a dirt track towards the end of the drive. When the approach road is open, the falls are about 200 metres from the roadside. Wear shoes with good grip for the wet rocks near the water.",
      ] },
      { heading: "5. Kol-Tor Lake in Kegeti Gorge", paragraphs: [
        "The roads to the lake and the waterfall split in the gorge. Give the turquoise lake a full summer day of its own, ideally in July or August. The round-trip hike through the spruce forest takes roughly 7–8 hours, plus the drive from Bishkek and back. Expect around 1,000 metres of ascent. Start early and check local alerts and trail conditions before setting off.",
      ] },
      { heading: "6. The red canyons of Konorchek", paragraphs: [
        "On the road towards Issyk-Kul, the trail starts near the Red Bridge in Boom Gorge. A narrow streambed leads to red sandstone towers. Set aside a full day for the trip. Postpone the hike if rain is forecast or there’s been a recent downpour. Flash floods can sweep through the narrow passages.",
      ] },
      { heading: "7. A first day on skis at Chunkurchak", paragraphs: [
        "For a first lesson, book an instructor in advance and start on the nursery slope. Coming midweek saves money. For the 2026/27 season, a full-day adult lift pass costs 1,700 KGS on weekdays and 2,000 KGS on weekends and public holidays. That’s a saving of 600 KGS for two adults. Check prices for the lift card, equipment hire and lessons separately.",
      ], map: chunkurchak, mapLabel: "Map a return trip to Chunkurchak" },
      { heading: "8. Kashka-Suu on the road to Ala-Archa", paragraphs: [
        "At Kashka-Suu you can spend the day on the slopes and stay at the hotel by the lift. Turn off before the entrance to Ala-Archa National Park. The last four kilometres are on a dirt road. After snowfall, check with the resort that the road has been cleared and the chairlift is running.",
      ], map: kashkaSuu, mapLabel: "See the drive to Kashka-Suu" },
      { heading: "9. Burana Tower near Tokmok",
        photo: {
          src: "/map-photos/143150939.jpg", position: "50% 65%", credit: photoCredit,
          alt: "Burana Tower and stone figures against a mountain backdrop",
          caption: "Allow time to walk among the stone figures in the grounds of Burana Tower.",
        },
        paragraphs: [
        "Our map puts Burana about 80 km from Bishkek. Walk around the brick minaret, look closely at the carved stone figures and trace the outline of ancient Balasagun in the remains of its walls. For a day trip, stop for lunch in Tokmok on the way back. With a weekend free, continue east to Chon-Kemin.",
      ] },
      { heading: "10. An overnight stay in Chon-Kemin Valley", paragraphs: [
        "On day one, it’s roughly another 90 km from Burana to the village of Shabdan. Arrive at your guesthouse in time for dinner and ask your hosts about a horse ride the next morning. Tell them if anyone is new to riding and agree on the length of the ride and the price per person.",
        "On day two, ride through the meadows and head back to Bishkek after lunch. The map pin marks Shabdan village. Ask your hosts to send you their exact location and confirm whether dinner and breakfast are included in the room rate.",
      ], map: weekend, mapLabel: "Map a weekend in Burana and Chon-Kemin" },
    ],
    tip: "If you’re hiring a driver for the day, agree on a meeting point and pickup time before you start walking. Ask for a round-trip quote that includes waiting time at the trailhead so you can compare prices fairly.",
    mapLabel: "Map the trip to Ala-Archa",
    relatedLabel: "See the six-day private tour",
  },
  it: {
    title: "10 posti da visitare in gite e weekend da Bishkek",
    category: "Viaggi da Bishkek",
    description: "Scegli una gita di un giorno da Bishkek a Ala-Archa, Kegeti o una stazione sciistica, escursioni a Kol-Tor Lake o trascorrere un weekend alla scoperta di Burana Tower e Chon-Kemin.",
    alt: "Un fiume roccioso, foreste di abete rosso e cime ricoperte di neve in Ala-Archa Gorge",
    lead: "Con una giornata libera a Bishkek, mi dirigevo direttamente verso Ala-Archa e camminavo lungo il fiume. Si possono vedere le cime della neve che si innalzano sopra gli alberi di abete scuro proprio dal fondovalle. Con una notte di ricambio, andrei ad est fino alla Burana Tower e starei a Chon-Kemin.",
    tableTitle: "Scegli il tuo viaggio",
    rows: [
      ["Una passeggiata facile", "Ala-Archa o Alamedin. Decidi quanto lontano camminare una volta che sei lì."],
      ["Una cascata", "Kegeti si trova a pochi passi dalla strada. A Issyk-Ata, permettete circa un'ora a piedi ogni strada."],
      ["Una giornata intera", "Imbarcatevi a Kol-Tor in estate o esplorate i canyon rossi di Konorchek in tempo secco."],
      ["Una giornata sugli sci", "Scegli Chunkurchak o Kashka-Suu. Controllare quali piste sono aperte prima di partire."],
      ["Un viaggio di notte", "Burana e Chon-Kemin. KyrgyzMap mette il viaggio di due giorni a circa 310 km."],
    ],
    sections: [
      { heading: "1. Una passeggiata lungo il fiume nel Parco Nazionale di Ala-Archa", paragraphs: [
        "Inizia presto, così puoi prenderti il tempo per tornare indietro. Seguire il fiume a monte e fermarsi a pranzo con vista sulle montagne. Se siete desiderosi di salire fino all’Ak-Sai Waterfall, mettetevi da parte il tempo supplementare per l’escursione e verificate le condizioni del sentiero con il personale del parco.",
        "Il perno sulla mappa segna il sentiero al campo di montagna. Lasciare auto a benzina e diesel all'ingresso e prendere la navetta elettrica del parco. A partire dal dicembre 2026, la tassa di ammissione pubblicata è di 250 KGS per adulto. Sono 500 KGS per due, tra cui la navetta. Bilancio separatamente per il trasporto da e per l'ingresso, parcheggio e cibo.",
      ] },
      { heading: "2. Gola di Alamedin", paragraphs: [
        "A circa 35 km da Bishkek, le montagne si aprono in un'ampia valle di pascoli. Vieni al mattino mentre il sole illumina ancora le piste. Per una breve passeggiata, seguire il fiume lungo il fondovalle. Se stai andando a Teke-Tor Waterfall, permetti di raggiungere circa due ore e lascia molto tempo per la passeggiata indietro.",
      ] },
      { heading: "3. Issyk-Ata Gorge e sorgenti calde", paragraphs: [
        "Camminare a monte dal villaggio termale per vedere una cascata. Ci sono cascate sui lati opposti del fiume, con il ponte di nuovo nel villaggio. Scegli una banca prima di partire e torna lungo lo stesso percorso. Se volete un bagno dopo, chiedete quando la piscina termale è aperta ai visitatori di giorno.",
      ] },
      { heading: "4. Cascata di Kegeti", paragraphs: [
        "Questa è la cascata che sceglierei se avete poco tempo per una salita. La strada asfaltata dà il via ad una pista sterrata verso la fine del drive. Quando la strada di avvicinamento è aperta, le cascate si trovano a circa 200 metri dalla strada. Indossare scarpe con buona presa per le rocce bagnate vicino all'acqua.",
      ] },
      { heading: "5. Kol-Tor Lago a Kegeti Gorge", paragraphs: [
        "Le strade per il lago e la cascata si dividono nella gola. Dare al lago turchese una giornata piena estate propria, idealmente in luglio o agosto. L'escursione in pista attraverso la foresta di abete richiede circa 7-8 ore, più la guida da Bishkek e ritorno. Aspettatevi circa 1.000 metri di salita. Iniziare presto e controllare gli avvisi locali e le condizioni del percorso prima di partire.",
      ] },
      { heading: "6. I canyon rossi di Konorchek", paragraphs: [
        "Sulla strada verso Issyk-Kul, il sentiero inizia vicino al Ponte Rosso nella Gola di Boom. Un piccolo ruscello porta a torri di arenaria rossa. Preparatevi una giornata intera per il viaggio. Postifica l’escursione se la pioggia è prevista o c’è stato un recente downpour. Le inondazioni flash possono attraversare i passaggi stretti.",
      ] },
      { heading: "7. Un primo giorno sugli sci a Chunkurchak", paragraphs: [
        "Per una prima lezione, prenotate un istruttore in anticipo e iniziate sul pendio dei vivai. Arrivare a metà settimana risparmia soldi. Per la stagione 2026/27, un biglietto per adulti di un giorno intero costa 1.700 KGS nei giorni feriali e 2.000 KGS nei fine settimana e nei giorni festivi. Questo è un risparmio di 600 KGS per due adulti. Verificare i prezzi per la carta di sollevamento, noleggio attrezzature e lezioni separatamente.",
      ], map: chunkurchak, mapLabel: "Mappa un viaggio di ritorno a Chunkurchak" },
      { heading: "8. Kashka-Suu sulla strada per Ala-Archa", paragraphs: [
        "A Kashka-Suu potrete trascorrere la giornata sulle piste e soggiornare in hotel vicino all'ascensore. Spegnete prima dell'ingresso al Parco Nazionale Ala-Archa. Gli ultimi quattro chilometri sono su una strada sterrata. Dopo la nevicata, controllare con la località che la strada è stata sgomberata e la seggiovia è in esecuzione.",
      ], map: kashkaSuu, mapLabel: "Vedi il viaggio a Kashka-Suu" },
      { heading: "9. Burana Tower vicino a Tokmok",
        photo: {
          src: "/map-photos/143150939.jpg", position: "50% 65%", credit: photoCredit,
          alt: "Burana Torre e figure in pietra su uno sfondo di montagna",
          caption: "Lasciare il tempo di camminare tra le figure di pietra nel terreno della Torre di Burana.",
        },
        paragraphs: [
        "La nostra mappa mette Burana a circa 80 km da Bishkek. Camminare intorno al minareto di mattoni, guardare a stretto contatto con le figure in pietra scolpite e tracciare il profilo dell'antica Balasagun nei resti delle sue pareti. Per un viaggio di un giorno, fermati a pranzo a Tokmok sulla strada del ritorno. Con un week-end gratuito, continuare a est a Chon-Kemin.",
      ] },
      { heading: "10. Un pernottamento in Chon-Kemin Valley", paragraphs: [
        "Il primo giorno, è circa un altro 90 km da Burana al villaggio di Shabdan. Arrivo alla vostra pensione in tempo per la cena e chiedere ai vostri ospiti circa un giro a cavallo la mattina successiva. Dite loro se qualcuno è nuovo a cavalcare e concordare sulla lunghezza del giro e il prezzo per persona.",
        "Il giorno due, cavalcare i prati e tornare a Bishkek dopo pranzo. Il perno della mappa segna il villaggio di Shabdan. Chiedi ai tuoi ospiti di inviarti la loro esatta posizione e confermare se la cena e la colazione sono inclusi nella tariffa della camera.",
      ], map: weekend, mapLabel: "Mappa un weekend a Burana e Chon-Kemin" },
    ],
    tip: "Se si sta assumendo un driver per il giorno, concordare su un punto di incontro e il tempo di pick-up prima di iniziare a camminare. Chiedere un preventivo con andata e ritorno che include il tempo di attesa alla pista in modo da poter confrontare i prezzi abbastanza.",
    mapLabel: "Mappa del viaggio a Ala-Archa",
    relatedLabel: "Visita il tour privato di sei giorni",
  },
};
