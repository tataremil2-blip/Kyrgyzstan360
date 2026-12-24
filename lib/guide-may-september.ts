import type { TravelGuide } from "./travel-guides";

const mayLoop = "/map?stops=osh,sulaiman-too,arslanbob,osh";
const waterfall = {
  src: "/map-photos/62308490.jpg",
  position: "50% 59%",
  credit: {
    name: "Kondephy",
    url: "https://commons.wikimedia.org/wiki/File:Arslanbob_Small_Waterfall.jpg",
    license: "CC BY-SA 4.0",
    terms: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
};
const cliffs = { src: "/field/seven-bulls.webp", position: "50% 51%" };

export const shoulderGuide: TravelGuide = {
  slug: "kyrgyzstan-may-or-september",
  published: "2026-12-23",
  updated: "2026-12-24",
  image: "/field/jeti-oguz-forest.webp",
  imagePosition: "50% 71%",
  map: "/map?stops=bishkek,cholpon-ata,karakol,seven-bulls,bokonbaevo,bishkek",
  related: "/road-trip-planner",
  sources: [
    { label: "UNESCO · Sulaiman-Too", href: "https://whc.unesco.org/en/list/1230/" },
    { label: "Jalal-Abad · Arslanbob", href: "https://www.jalal-abadobl.gov.kg/en/tourism/places/arstanbap-walnut-forest" },
    { label: "Destination Karakol · Seasons", href: "https://destinationkarakol.com/plan-your-trip/when-to-visit/" },
    { label: "Destination Karakol · Ashlyan-Fuu", href: "https://destinationkarakol.com/directory/listing/saidas-ashlyan-fuu/" },
    { label: "Destination Karakol · Museums", href: "https://destinationkarakol.com/what-to-do/attractions-museums/" },
    { label: "Кыргызгидромет · Kyrgyzhydromet", href: "https://www.meteo.kg/" },
  ],
  inquiry: {
    ru: {
      label: "Сравнить даты с Эмилем",
      context: "Выбираю между поездкой в Арсланбоб из Оша в мае 2027 года и кольцом вокруг Иссык-Куля из Бишкека в сентябре. Помогите уложиться в пять дней и подобрать ночлег по пути.",
    },
    en: {
      label: "Compare dates with Emil",
      context: "I’m considering Arslanbob from Osh in May 2027 or a loop around Issyk-Kul from Bishkek in September. Could you help me plan five days and find places to stay?",
    },
    fr: {
      label: "Comparer les dates avec Emil",
      context: "J’hésite entre un séjour à Arslanbob au départ d’Och en mai 2027 et le tour de l’Issyk-Koul depuis Bichkek en septembre. Pourriez-vous m’aider à organiser cinq jours et à choisir les hébergements ?",
    },
    it: {
      label: "Confronta le date con Emil",
      context: "Sono indeciso tra Arslanbob con partenza da Osh a maggio 2027 e il giro dell’Issyk-Kul da Bishkek a settembre. Mi aiuti a organizzare cinque giorni e a scegliere dove dormire?",
    },
  },
  ru: {
    title: "Кыргызстан в мае или сентябре 2027 года — куда поехать на пять дней?",
    description: "В мае из Оша к водопадам Арсланбоба, в сентябре из Бишкека вокруг Иссык-Куля. Сравните время за рулём, четыре ночёвки и варианты на случай дождя.",
    category: "Весна и осень",
    alt: "Дорога в тени высоких елей в ущелье Джети-Огуз",
    lead: "Если хочется погулять под ореховыми деревьями и попробовать ошский плов, я бы выбрал май на юге. Если мечтаете за одну поездку увидеть оба берега Иссык-Куля и красные скалы Джети-Огуза, берите сентябрь. В этом варианте за рулём проведёте примерно на восемь часов больше.",
    tableTitle: "Пять дней и четыре ночи",
    rows: [
      ["Май из Оша", "Около 364 км и 6 ч 30 мин в пути. Ночёвки по порядку — Ош, две в Арсланбобе, Ош."],
      ["Сентябрь из Бишкека", "Около 855 км и 14 ч 15 мин в пути. Ночёвки — Чолпон-Ата, две в Караколе, Боконбаево."],
      ["Как я считаю", "KyrgyzMap считает время между точками без остановок. До стартового города нужно добраться отдельно."],
    ],
    sections: [
      {
        heading: "Какой месяц выбрать, если важны прогулки",
        paragraphs: [
          "В мае в Арсланбоб я бы ехал за весенней зеленью и шумом воды. За сбором орехов сюда приезжают в сентябре и октябре. Если хотите посмотреть, как проходит сбор, заранее договоритесь с местной семьёй.",
          "В сентябре в окрестностях Каракола я люблю искать кадр, где внизу ещё зелёные ели, а выше уже виден снег. Когда пожелтеют лиственные деревья, по календарю не угадаешь. Поэтому на востоке озера я оставляю два утра.",
        ],
      },
      {
        heading: "Май. Из Оша к Малому водопаду в Арсланбобе",
        paragraphs: [
          "День 1 проведите в Оше. В ясную погоду поднимитесь по открытой тропе на Сулайман-Тоо и посмотрите, как город обступает гору. Сюда приходят паломники, поэтому перед съёмкой людей спросите разрешения.",
          "На 2-й день после завтрака отправляйтесь в Арсланбоб. У хозяев гостевого дома узнайте, по какой тропе сейчас лучше идти к Малому водопаду. Если сухо, сходите к нему после обеда. На 3-й день попросите местного проводника показать дорогу через ореховый лес. Вторая ночь в селе позволит вернуться к ужину без спешки.",
          "На 4-й день у вас есть ещё одно утро для прогулки, если накануне шёл дождь. После обеда возвращайтесь в Ош. На 5-й день я бы оставил рынок и обед с ошским пловом. Если в первый день вершину затянуло облаками, сходите на Сулайман-Тоо сегодня.",
        ],
        photo: { ...waterfall, alt: "Малый водопад стекает по скалам в Арсланбобе", caption: "В гостевом доме уточните, что хотите дойти именно до Малого водопада. К Большому ведёт другая тропа." },
        map: mayLoop,
        mapLabel: "Майский маршрут из Оша и обратно",
      },
      {
        heading: "Сентябрь. Вокруг Иссык-Куля с двумя ночами в Караколе",
        paragraphs: [
          "В 1-й день выезжайте из Бишкека к северному берегу озера. До Чолпон-Аты около четырёх часов за рулём. Оставьте вечер для прогулки у воды. На 2-й день продолжайте путь в Каракол. Если успеете к обеду, попробуйте холодное ашлян-фу у Саиды на рынке «Бугу».",
          "На 3-й день я бы оставил машину у гостевого дома и прошёл пешком от деревянного Троицкого собора до Дунганской мечети. Если хочется целый день провести в горах, перенесите на сегодня выезд к «Семи быкам» и вернитесь ночевать в Каракол.",
          "По основному плану на 4-й день заезжаем к «Семи быкам» в Джети-Огузе, затем едем вдоль южного берега в Боконбаево. Если были у скал вчера, поезжайте сразу к озеру. В 5-й день до Бишкека остаётся около четырёх часов чистого хода.",
        ],
        photo: { ...cliffs, alt: "Красные скалы «Семь быков» в Джети-Огузе", caption: "От Каракола до «Семи быков» около 31 км. Отдельная поездка туда и обратно займёт примерно 1 ч 20 мин за рулём." },
      },
      {
        heading: "Что поменять, если погода испортится",
        paragraphs: [
          "После ливня в Арсланбобе уточните состояние тропы у проводника. Если она размыта, перенесите прогулку и спросите хозяев, можно ли вместе приготовить ужин. В дождливый день в Караколе я бы заглянул в краеведческий музей, предварительно проверив часы работы.",
          "Оба маршрута обходятся без перевала Калмак-Ашуу. На Сон-Куль я бы выделил дополнительные дни и перед выездом уточнил состояние дороги и даты работы юрточного лагеря. В начале мая и в конце сентября особенно важно иметь запасной ночлег внизу.",
        ],
      },
    ],
    tip: "Пришлите мне город прилёта и время обратного рейса. Если из пяти дней два уходят на перелёты, я бы остался в одном регионе и сократил число переездов.",
    mapLabel: "Сентябрьское кольцо из Бишкека",
    relatedLabel: "Составить свой маршрут",
  },
  en: {
    title: "Kyrgyzstan in May or September 2027? Two five-day itineraries",
    description: "Walk in the walnut forests of Arslanbob from Osh in May or drive around Issyk-Kul from Bishkek in September. Compare driving times, overnight stops and rainy-day plans.",
    category: "Spring and autumn",
    alt: "A road winding through tall spruce trees in Jeti-Oguz Gorge",
    lead: "For walks under walnut trees and a plate of Osh plov, I’d go south in May. To see both shores of Issyk-Kul and the red cliffs of Jeti-Oguz in one trip, I’d choose September. The lake circuit adds almost eight hours behind the wheel.",
    tableTitle: "Five days and four nights",
    rows: [
      ["May from Osh", "About 364 km and 6 hr 30 min of driving. One night in Osh, two in Arslanbob and one back in Osh."],
      ["September from Bishkek", "About 855 km and 14 hr 15 min of driving. One night in Cholpon-Ata, two in Karakol and one in Bokonbaevo."],
      ["Allow extra time", "KyrgyzMap estimates driving time between stops. Add breaks and travel to your starting city."],
    ],
    sections: [
      {
        heading: "Which month would I choose for walks?",
        paragraphs: [
          "In May I’d go to Arslanbob for the fresh green canopy and the sound of water. The walnut harvest comes in September and October. If you’d like to see it, arrange a visit with a local family in advance.",
          "In September near Karakol, I look for the spot where green spruce trees frame the first snow on the peaks. The other trees turn gold at different times each year. I give myself two mornings at the eastern end of the lake.",
        ],
      },
      {
        heading: "May from Osh to the Small Waterfall in Arslanbob",
        paragraphs: [
          "Spend day 1 in Osh. On a clear day, follow an open trail up Sulaiman-Too and see how the city wraps around the mountain. Pilgrims come here to pray, so ask before photographing people.",
          "On day 2, leave for Arslanbob after breakfast. Ask your hosts which path to the Small Waterfall is in good shape. If it’s dry, go after lunch. On day 3, ask a local guide to take you through the walnut forest. With a second night in the village you can take your time getting back for dinner.",
          "Day 4 gives you another morning for a walk if it rained the day before. Drive back to Osh after lunch. On day 5, I’d browse the market and try the local plov, a rice dish cooked in a large cauldron. If the mountain was in cloud on your first day, this is your second chance to climb Sulaiman-Too.",
        ],
        photo: { ...waterfall, alt: "The Small Waterfall spilling over rocks in Arslanbob", caption: "Tell your hosts you’re looking for the Small Waterfall. The Big Waterfall has a separate trail." },
        map: mayLoop,
        mapLabel: "See the May round trip from Osh",
      },
      {
        heading: "September around Issyk-Kul with two nights in Karakol",
        paragraphs: [
          "On day 1, drive from Bishkek to Cholpon-Ata on the north shore. It’s about four hours behind the wheel, leaving the evening for a lakeside stroll. Continue to Karakol on day 2. If you arrive by lunchtime, try a bowl of cold ashlyan-fu noodles at Saida’s stall in Bugu Bazaar.",
          "On day 3, I’d leave the car at the guesthouse and walk from the wooden Holy Trinity Cathedral to the Dungan Mosque. If you want a full day in the mountains, bring the Seven Bulls outing forward to today and return to Karakol for the night.",
          "The route on the map takes you to the Seven Bulls in Jeti-Oguz on day 4, then west along the south shore to Bokonbaevo. If you saw the cliffs yesterday, head straight for the lakeshore. On day 5, allow about four hours of driving back to Bishkek.",
        ],
        photo: { ...cliffs, alt: "The red sandstone ridges of the Seven Bulls in Jeti-Oguz", caption: "The Seven Bulls are about 31 km from Karakol. A separate round trip adds up to about 1 hr 20 min of driving." },
      },
      {
        heading: "How to adjust the route if the weather turns",
        paragraphs: [
          "After heavy rain in Arslanbob, check the path with a local guide. If it’s washed out, postpone the walk and ask your hosts if you can help cook dinner. In Karakol, I’d check opening hours at the local history museum and spend a rainy afternoon there.",
          "Both routes avoid the Kalmak-Ashuu Pass. For Song-Kul, I’d add a couple of days and check the road and yurt camp dates before setting off. Keep a lower-altitude overnight option in mind, especially in early May and late September.",
        ],
      },
    ],
    tip: "Send me your arrival city and return flight time. If flights take up two of your five days, I’d stick to one area and cut down on the driving.",
    mapLabel: "See the September loop from Bishkek",
    relatedLabel: "Plan your own route",
  },
  fr: {
    title: "Le Kirghizistan en mai ou en septembre 2027 ? Deux circuits de cinq jours",
    description: "En mai, cap sur la forêt de noyers d’Arslanbob depuis Och. En septembre, tour de l’Issyk-Koul depuis Bichkek. Comparez les temps de route, les nuitées et les balades.",
    category: "Printemps et automne",
    alt: "Route à l’ombre des grands épicéas dans les gorges de Jeti-Oguz",
    lead: "Pour marcher sous les noyers et goûter au plov d’Och, je choisirais le sud en mai. Si vous rêvez de voir les deux rives de l’Issyk-Koul et les falaises rouges de Jeti-Oguz, je vous conseille septembre. Prévoyez près de huit heures de conduite en plus pour faire le tour du lac.",
    tableTitle: "Cinq jours et quatre nuits",
    rows: [
      ["En mai au départ d’Och", "Environ 364 km et 6 h 30 de route. Une nuit à Och, deux à Arslanbob et la dernière à Och."],
      ["En septembre au départ de Bichkek", "Environ 855 km et 14 h 15 de route. Une nuit à Tcholpon-Ata, deux à Karakol et une à Bokonbaevo."],
      ["Temps à ajouter", "KyrgyzMap estime les temps de conduite entre les étapes. Ajoutez les pauses et le trajet jusqu’à la ville de départ."],
    ],
    sections: [
      {
        heading: "Quel mois choisir pour les balades ?",
        paragraphs: [
          "En mai, j’irais à Arslanbob pour le vert tendre des feuillages et le bruit des cascades. La récolte des noix a lieu en septembre et en octobre. Si vous souhaitez y assister, prenez contact avec une famille sur place avant de venir.",
          "En septembre, près de Karakol, je guette la première neige sur les sommets pour les photographier à travers les branches des épicéas. Les feuillus prennent leurs couleurs d’automne à des dates qui varient d’une année à l’autre. Je garde deux matinées à l’est du lac.",
        ],
      },
      {
        heading: "En mai, d’Och à la petite cascade d’Arslanbob",
        paragraphs: [
          "Consacrez le premier jour à Och. Par temps clair, prenez un sentier ouvert au public pour monter sur le mont Soulaïman-Too et voir la ville s’étendre tout autour. Des pèlerins y viennent prier. Demandez leur accord avant de les photographier.",
          "Le deuxième jour, partez pour Arslanbob après le petit déjeuner. Demandez à vos hôtes quel sentier emprunter pour rejoindre la petite cascade. Si le terrain est sec, allez-y après le déjeuner. Le troisième jour, explorez la forêt de noyers avec un guide du village. Avec une deuxième nuit sur place, vous aurez tout le temps de rentrer pour le dîner.",
          "Gardez la matinée du quatrième jour pour une promenade si la pluie vous en a empêché la veille. Rentrez à Och après le déjeuner. Le cinquième jour, je vous conseille un tour au marché, puis un plov, spécialité de riz cuite dans un grand chaudron. Si le sommet était dans les nuages à votre arrivée, profitez de ce dernier jour pour monter sur le Soulaïman-Too.",
        ],
        photo: { ...waterfall, alt: "La petite cascade d’Arslanbob sur la paroi rocheuse", caption: "Précisez à vos hôtes que vous cherchez la petite cascade. Un autre sentier mène à la grande." },
        map: mayLoop,
        mapLabel: "Voir le circuit de mai au départ d’Och",
      },
      {
        heading: "En septembre, le tour de l’Issyk-Koul avec deux nuits à Karakol",
        paragraphs: [
          "Le premier jour, comptez environ quatre heures de route de Bichkek à Tcholpon-Ata, sur la rive nord. Gardez la soirée pour une balade au bord de l’eau. Le lendemain, rejoignez Karakol. Si vous arrivez pour le déjeuner, goûtez à l’achlyan-fou, un plat de nouilles froides, chez Saïda au bazar Bougou.",
          "Le troisième jour, je laisserais la voiture à la maison d’hôtes pour aller à pied de la cathédrale en bois de la Sainte-Trinité à la mosquée doungane. Si vous préférez une journée entière en montagne, avancez la sortie aux Sept Taureaux et rentrez dormir à Karakol.",
          "L’itinéraire sur la carte prévoit un arrêt aux Sept Taureaux de Jeti-Oguz le quatrième jour, puis longe la rive sud jusqu’à Bokonbaevo. Si vous avez déjà vu les falaises, rejoignez directement le lac. Le cinquième jour, il reste environ quatre heures de conduite jusqu’à Bichkek.",
        ],
        photo: { ...cliffs, alt: "Les falaises rouges des Sept Taureaux à Jeti-Oguz", caption: "Les Sept Taureaux se trouvent à environ 31 km de Karakol. Comptez 1 h 20 de conduite pour l’aller-retour." },
      },
      {
        heading: "Comment adapter le programme si le temps change ?",
        paragraphs: [
          "Après une forte pluie à Arslanbob, renseignez-vous auprès d’un guide sur l’état du sentier. Si l’eau a emporté une partie du chemin, reportez la balade et proposez à vos hôtes de préparer le dîner avec eux. À Karakol, je passerais l’après-midi au musée d’histoire locale après avoir vérifié les horaires.",
          "Aucun des deux circuits ne passe par le col de Kalmak-Achou. Pour aller au Son-Koul, je prévoirais deux jours de plus. Vérifiez l’état de la route et les dates d’ouverture du camp de yourtes avant de partir. Repérez un hébergement plus bas, surtout début mai et fin septembre.",
        ],
      },
    ],
    tip: "Indiquez-moi votre ville d’arrivée et l’heure de votre vol retour. Si les vols prennent deux jours sur cinq, je vous conseillerai de rester dans une seule région et de réduire les trajets.",
    mapLabel: "Voir la boucle de septembre depuis Bichkek",
    relatedLabel: "Créer mon itinéraire",
  },
  it: {
    title: "Kirghizistan a maggio o a settembre 2027? Due itinerari di cinque giorni",
    description: "A maggio da Osh ai boschi di noci di Arslanbob, a settembre da Bishkek intorno all’Issyk-Kul. Confronta ore di guida, pernottamenti e alternative in caso di pioggia.",
    category: "Primavera e autunno",
    alt: "Strada all’ombra degli abeti nella gola di Jeti-Oguz",
    lead: "Per camminare sotto i noci e assaggiare il plov di Osh sceglierei il sud a maggio. Se vuoi vedere entrambe le sponde dell’Issyk-Kul e le rocce rosse di Jeti-Oguz, ti consiglio settembre. Per il giro del lago metti in conto quasi otto ore in più al volante.",
    tableTitle: "Cinque giorni e quattro notti",
    rows: [
      ["Maggio da Osh", "Circa 364 km e 6 ore e 30 minuti di guida. Una notte a Osh, due ad Arslanbob e l’ultima a Osh."],
      ["Settembre da Bishkek", "Circa 855 km e 14 ore e 15 minuti di guida. Una notte a Cholpon-Ata, due a Karakol e una a Bokonbaevo."],
      ["Tempo da aggiungere", "KyrgyzMap stima i tempi di guida tra le tappe. Aggiungi le soste e il viaggio per raggiungere la città di partenza."],
    ],
    sections: [
      {
        heading: "Quale mese scegliere per le passeggiate?",
        paragraphs: [
          "A maggio andrei ad Arslanbob per il verde delle prime foglie e il rumore delle cascate. La raccolta delle noci si svolge tra settembre e ottobre. Se vuoi assistere, mettiti d’accordo in anticipo con una famiglia del posto.",
          "A settembre, nei dintorni di Karakol, cerco un punto da cui fotografare la prima neve sulle cime tra i rami degli abeti. Gli alberi a foglia caduca si tingono d’oro in momenti diversi ogni anno. Per questo mi tengo libere due mattine all’estremità orientale del lago.",
        ],
      },
      {
        heading: "A maggio da Osh alla cascata piccola di Arslanbob",
        paragraphs: [
          "Dedica il primo giorno a Osh. Se il cielo è limpido, sali sul monte Sulaiman-Too lungo uno dei sentieri aperti ai visitatori per vedere come la città si sviluppa attorno alla montagna. Qui vengono a pregare i pellegrini. Chiedi il permesso prima di fotografarli.",
          "Il secondo giorno parti per Arslanbob dopo colazione. Chiedi a chi ti ospita quale sentiero conviene prendere per la cascata piccola. Se il terreno è asciutto, vacci dopo pranzo. Il terzo giorno fatti accompagnare da una guida locale nel bosco di noci. Con una seconda notte in paese puoi rientrare con calma per cena.",
          "Se ha piovuto il giorno prima, hai ancora la mattina del quarto giorno per una passeggiata. Torna a Osh dopo pranzo. Il quinto giorno farei un giro al mercato e assaggerei il plov, il piatto di riso cotto in un grande calderone. Se all’arrivo le nuvole coprivano la cima, oggi puoi salire sul Sulaiman-Too.",
        ],
        photo: { ...waterfall, alt: "La cascata piccola di Arslanbob scende lungo la parete rocciosa", caption: "Specifica che vuoi raggiungere la cascata piccola. Per quella grande si prende un altro sentiero." },
        map: mayLoop,
        mapLabel: "Vedi il percorso di maggio da Osh",
      },
      {
        heading: "A settembre intorno all’Issyk-Kul con due notti a Karakol",
        paragraphs: [
          "Il primo giorno da Bishkek a Cholpon-Ata, sulla sponda nord, calcola circa quattro ore al volante. Tieni libera la sera per una passeggiata sul lago. Il secondo giorno prosegui per Karakol. Se arrivi per pranzo, prova l’ashlyan-fu, un piatto di tagliolini freddi, al banco di Saida nel bazar di Bugu.",
          "Il terzo giorno lascerei l’auto alla pensione per passeggiare dalla cattedrale in legno della Santissima Trinità alla moschea dungana. Se preferisci trascorrere un giorno intero in montagna, anticipa l’escursione ai Sette Tori e torna a dormire a Karakol.",
          "Il percorso sulla mappa prevede la sosta ai Sette Tori di Jeti-Oguz il quarto giorno, poi segue la sponda sud fino a Bokonbaevo. Se hai già visto le rocce, vai direttamente al lago. Il quinto giorno restano circa quattro ore di guida per tornare a Bishkek.",
        ],
        photo: { ...cliffs, alt: "Le rocce rosse dei Sette Tori a Jeti-Oguz", caption: "I Sette Tori distano circa 31 km da Karakol. Per l’andata e il ritorno calcola un’ora e venti di guida." },
      },
      {
        heading: "Come cambiare programma se arriva il maltempo",
        paragraphs: [
          "Dopo un acquazzone ad Arslanbob, chiedi a una guida com’è il sentiero. Se l’acqua lo ha danneggiato, rimanda la passeggiata e chiedi alla famiglia che ti ospita se puoi preparare la cena insieme a loro. A Karakol controllerei gli orari del museo di storia locale per passarci un pomeriggio di pioggia.",
          "Entrambi gli itinerari evitano il passo Kalmak-Ashuu. Per raggiungere il Song-Kul aggiungerei un paio di giorni. Prima di partire verifica le condizioni della strada e le date di apertura del campo di yurte. Cerca anche un alloggio di riserva a valle, soprattutto a inizio maggio e a fine settembre.",
        ],
      },
    ],
    tip: "Mandami la città in cui arrivi e l’orario del volo di ritorno. Se i voli occupano due dei cinque giorni, ti consiglio di restare in una sola zona e ridurre gli spostamenti.",
    mapLabel: "Vedi il giro di settembre da Bishkek",
    relatedLabel: "Crea il tuo itinerario",
  },
};
