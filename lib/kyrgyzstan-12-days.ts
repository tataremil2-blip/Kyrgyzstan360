import type { ExpeditionDay } from "./central-asia-days";

export const kyrgyzstanStages = [
  { start: 1, end: 3, ru: "От Оша до Кара-Алмы", en: "Osh to Kara-Alma", fr: "D’Osh à Kara-Alma", it: "Da Osh a Kara-Alma" },
  { start: 4, end: 6, ru: "Перевалы и юрты", en: "Passes and yurts", fr: "Cols et yourtes", it: "Passi di montagna e yurte" },
  { start: 7, end: 9, ru: "От Кёль-Суу до Каракола", en: "Kel-Suu to Karakol", fr: "De Kel-Suu à Karakol", it: "Da Kel-Suu a Karakol" },
  { start: 10, end: 12, ru: "Энылчек и Бишкек", en: "Enilchek and Bishkek", fr: "Enilchek et Bichkek", it: "Enilchek e Bishkek" },
];

// The guide provides ranges for selected days, without fixed calendar dates.
export const kyrgyzstanDays: ExpeditionDay[] = [
  {
    day: 1, km: 310,
    ru: {
      route: "Ош → Аркыт → Сары-Челек", date: "",
      description: "Встречаемся в Оше, укладываем снаряжение и выезжаем на север. За Таш-Кумыром дорога сворачивает к Аркыту. От села поднимаемся через лес к озеру Сары-Челек. До ужина успеем пройтись по берегу и посмотреть, как вечерний свет ложится на склоны.",
      overnight: "Район Сары-Челека",
    },
    en: {
      route: "Osh → Arkyt → Sary-Chelek", date: "",
      description: "We meet in Osh, pack the vehicle and head north. Beyond Tash-Kumyr we turn towards Arkyt. From the village, a forest road climbs to Sary-Chelek Lake. Before dinner we walk along the shore and watch the last light move across the slopes.",
      overnight: "Sary-Chelek area",
    },
    fr: {
      route: "Osh → Arkyt → Sary-Chelek", date: "",
      description: "Nous nous retrouvons à Osh, chargeons le véhicule et prenons la route du nord. Après Tash-Kumyr, nous bifurquons vers Arkyt. Depuis le village, une route forestière monte jusqu’au lac Sary-Chelek. Avant le dîner, nous longeons la rive pour voir les derniers rayons du soleil sur les versants.",
      overnight: "Environs du lac Sary-Chelek",
    },
    it: {
      route: "Osh → Arkyt → Sary-Chelek", date: "",
      description: "Ci incontriamo a Osh, carichiamo il fuoristrada e partiamo verso nord. Dopo Tash-Kumyr svoltiamo per Arkyt. Dal villaggio una strada nel bosco sale al lago Sary-Chelek. Prima di cena passeggiamo lungo la riva e osserviamo gli ultimi raggi di sole sui pendii.",
      overnight: "Nei pressi del lago Sary-Chelek",
    },
  },
  {
    day: 2, km: null,
    ru: {
      route: "День у озера Сары-Челек", date: "",
      description: "Утром выходим к воде, пока на озере видны отражения гор. По лесной тропе поднимаемся на смотровую площадку. С высоты хорошо видно, как узкие заливы уходят в лес. После прогулки остаёмся на берегу и ставим палатки на отведённой для этого площадке.",
      note: "На въезде в заповедник уточните у егеря, где разрешена ночёвка и как зарегистрировать лагерь.",
      overnight: "Палаточный лагерь у Сары-Челека",
    },
    en: {
      route: "A day at Sary-Chelek Lake", date: "",
      description: "We head to the water early to catch the mountains reflected in the lake. A forest trail leads up to a viewpoint where you can see narrow bays reaching into the woods. After our walk we spend the afternoon by the water and pitch our tents at a designated site.",
      note: "At the reserve entrance, ask the ranger where camping is permitted and how to register your stay.",
      overnight: "Campsite at Sary-Chelek",
    },
    fr: {
      route: "Une journée au lac Sary-Chelek", date: "",
      description: "Tôt le matin, les montagnes se reflètent encore dans le lac. Nous remontons un sentier en forêt jusqu’à un belvédère qui domine les criques bordées d’arbres. Nous passons l’après-midi au bord de l’eau et plantons les tentes à l’emplacement autorisé.",
      note: "À l’entrée de la réserve, demandez au garde où camper et comment enregistrer votre séjour.",
      overnight: "Sous tente au bord du lac Sary-Chelek",
    },
    it: {
      route: "Una giornata al lago di Sary-Chelek", date: "",
      description: "Raggiungiamo la riva di buon mattino per vedere le montagne riflesse nel lago. Un sentiero nel bosco sale a un belvedere sulle strette insenature tra gli alberi. Passiamo il pomeriggio in riva al lago e montiamo le tende nell’area autorizzata.",
      note: "All’ingresso della riserva, chiedi al guardiaparco dove puoi campeggiare e come registrare il soggiorno.",
      overnight: "In tenda sul lago Sary-Chelek",
    },
  },
  {
    day: 3, km: 315,
    ru: {
      route: "Сары-Челек → Кара-Камыш → Кара-Алма", date: "",
      description: "Собираем лагерь и едем в ущелье Кара-Камыш. Последние несколько сотен метров идём пешком вдоль реки. Водопад слышно ещё до того, как тропа выводит к скалам. Возвращаемся к машине и через сёла и пастбища добираемся до яблоневых садов и ореховых лесов Кара-Алмы.",
      overnight: "Гостевой дом Kok Art, Кара-Алма",
    },
    en: {
      route: "Sary-Chelek → Kara-Kamysh → Kara-Alma", date: "",
      description: "We break camp and drive to Kara-Kamysh Gorge. We walk the last few hundred metres along the river, hearing the waterfall before the trail opens out beneath the cliffs. Back in the vehicle, we pass villages and grazing herds on the way to the apple orchards and walnut groves of Kara-Alma.",
      overnight: "Kok Art guesthouse, Kara-Alma",
    },
    fr: {
      route: "Sary-Chelek → Kara-Kamysh → Kara-Alma", date: "",
      description: "Nous levons le camp et rejoignons les gorges de Kara-Kamysh. Nous parcourons les dernières centaines de mètres à pied le long de la rivière. On entend la cascade avant même de l’apercevoir entre les rochers. Nous reprenons la route entre villages et pâturages jusqu’aux pommeraies et aux forêts de noyers de Kara-Alma.",
      overnight: "Maison d’hôtes Kok Art, Kara-Alma",
    },
    it: {
      route: "Sary-Chelek → Kara-Kamysh → Kara-Alma", date: "",
      description: "Smontiamo il campo e partiamo per la gola di Kara-Kamysh. Percorriamo a piedi le ultime centinaia di metri lungo il fiume. Si sente il fragore della cascata prima ancora di vederla tra le rocce. Riprendiamo la strada tra villaggi e pascoli fino ai meleti e ai boschi di noci di Kara-Alma.",
      overnight: "Pensione Kok Art a Kara-Alma",
    },
  },
  {
    day: 4, km: 280,
    ru: {
      route: "Кара-Алма → Казарман → Молдо-Ашуу → Сон-Куль", date: "8–10 ч",
      description: "Выезжаем пораньше. За Казарманом останавливаемся у перевала Кара-Гоо, откуда видны несколько горных хребтов сразу. Дальше поднимаемся по серпантину Молдо-Ашуу. За последними поворотами лес уступает место открытым пастбищам. Стараемся приехать к юртам за час до заката.",
      note: "В путеводителе заложено 330–360 км. На карте показан вариант около 280 км. Перед выездом уточняем, открыты ли дорога на Казарман и перевалы.",
      overnight: "Юрточный лагерь на Сон-Куле",
    },
    en: {
      route: "Kara-Alma → Kazarman → Moldo-Ashuu → Song-Kul", date: "8–10 h",
      description: "We leave early. Beyond Kazarman we stop at Kara-Goo Pass to look across the layers of mountain ridges. The road winds up Moldo-Ashuu, where the trees give way to open pastures. We aim to reach the yurts an hour before sunset.",
      note: "The guide allows 330–360 km. The mapped route is about 280 km. We check the Kazarman road and the passes before leaving.",
      overnight: "Yurt camp on Song-Kul Lake",
    },
    fr: {
      route: "Kara-Alma → Kazarman → Moldo-Ashuu → Son-Koul", date: "8-10 h",
      description: "Départ matinal. Après Kazarman, un arrêt au col de Kara-Goo permet de voir les crêtes se succéder à l’horizon. Dans les lacets du col de Moldo-Ashuu, la forêt cède la place aux pâturages. Nous essayons d’atteindre les yourtes une heure avant le coucher du soleil.",
      note: "Le guide prévoit 330 à 360 km pour cette étape. Le tracé sur la carte fait environ 280 km. Avant de partir, nous vérifions que la route de Kazarman et les cols sont ouverts.",
      overnight: "Camp de yourtes au bord du lac Son-Koul",
    },
    it: {
      route: "Kara-Alma → Kazarman → Moldo-Ashuu → Song-Kul", date: "8-10 ore",
      description: "Partiamo presto. Dopo Kazarman ci fermiamo al passo di Kara-Goo, da cui si vedono le creste delle montagne una dietro l’altra. Sui tornanti di Moldo-Ashuu i boschi lasciano spazio ai pascoli. Cerchiamo di arrivare alle yurte un’ora prima del tramonto.",
      note: "La guida indica 330–360 km per questa tappa. Il percorso sulla mappa è di circa 280 km. Prima di partire verifichiamo che la strada per Kazarman e i passi siano aperti.",
      overnight: "Campo di yurte sul lago Song-Kul",
    },
  },
  {
    day: 5, km: 230,
    ru: {
      route: "Сон-Куль → «33 попугая» → Таш-Рабат", date: "6–8 ч",
      note: "В путеводителе на этот день отведено 250–280 км. Длина переезда зависит от места ночёвки на озере.",
      description: "Завтракаем с видом на озеро и поднимаемся на перевал Терскей-Торпок. Сверху видны петли серпантина, который прозвали «33 попугая». Внизу останавливаемся у водопада. Через Ат-Башинскую долину едем к каменному караван-сараю Таш-Рабат.",
      overnight: "Юрточный лагерь у Таш-Рабата",
    },
    en: {
      route: "Song-Kul → 33 Parrots Pass → Tash Rabat", date: "6–8 h",
      note: "The guide allows 250–280 km for this day. The drive varies with the location of your lakeside camp.",
      description: "After breakfast overlooking the lake we climb Terskey-Torpok Pass. From the top, you can trace the hairpin bends of the road nicknamed 33 Parrots. We stop by the waterfall below and continue through the At-Bashy Valley to the stone caravanserai of Tash Rabat.",
      overnight: "Yurt camp near Tash Rabat",
    },
    fr: {
      route: "Son-Koul → col des 33 Perroquets → Tach Rabat", date: "6 à 8 h",
      note: "Le guide prévoit 250 à 280 km pour cette journée. La distance varie selon l’emplacement du camp au bord du lac.",
      description: "Après le petit déjeuner face au lac, nous montons au col de Terskey-Torpok. Du sommet, on distingue tous les lacets de la route surnommée « les 33 Perroquets ». Nous faisons halte à la cascade en contrebas, puis traversons la vallée d’At-Bashy jusqu’au caravansérail de pierre de Tach Rabat.",
      overnight: "Camp de yourtes près de Tach Rabat",
    },
    it: {
      route: "Song-Kul → passo dei 33 Pappagalli → Tash Rabat", date: "6–8 h",
      note: "La guida indica 250–280 km per la giornata. La distanza varia a seconda della posizione del campo sul lago.",
      description: "Dopo colazione con vista sul lago saliamo al passo di Terskey-Torpok. Dall’alto si vedono i tornanti della strada soprannominata «dei 33 Pappagalli». Ci fermiamo alla cascata sotto il passo e proseguiamo lungo la valle di At-Bashy fino al caravanserraglio in pietra di Tash Rabat.",
      overnight: "Campo di yurte vicino a Tash Rabat",
    },
  },
  {
    day: 6, km: 255,
    ru: {
      route: "Таш-Рабат → Нарын → лагерь у Кёль-Суу", date: "",
      description: "В Нарыне пополняем запасы и едем через Ак-Муз и Босого к юртам в долине Кок-Кыя. Ближе к лагерю вдоль дороги встают белые скалы. Эмиль называет их «кыргызскими Доломитами». Вечером устраиваемся в юртах, чтобы утром выйти к озеру налегке.",
      note: "Заранее оформите пропуск в пограничную зону. Возьмите оригинал паспорта и сохраните пропуск до выезда из зоны.",
      overnight: "Юрточный лагерь в долине Кок-Кыя",
    },
    en: {
      route: "Tash Rabat → Naryn → Kel-Suu base camp", date: "",
      description: "We stock up in Naryn and head through Ak-Muz and Bosogo to the yurts in the Kok-Kiya Valley. Pale cliffs rise beside the road as we approach camp. Emil calls them the Kyrgyz Dolomites. We settle into our yurts and pack light for the lake tomorrow.",
      note: "Arrange a border zone permit in advance. Bring your original passport and keep the permit until you leave the zone.",
      overnight: "Yurt camp in the Kok-Kiya Valley",
    },
    fr: {
      route: "Tach Rabat → Naryn → camp de base de Kel-Suu", date: "",
      description: "Nous faisons des provisions à Naryn, puis passons par Ak-Muz et Bosogo pour rejoindre les yourtes de la vallée de Kok-Kiya. Près du camp, la route longe de hautes falaises claires qu’Emil surnomme les Dolomites kirghizes. Une fois installés, nous préparons un sac léger pour la sortie au lac du lendemain.",
      note: "Demandez le permis d’accès à la zone frontalière à l’avance. Emportez l’original de votre passeport et gardez le permis jusqu’à la sortie de la zone.",
      overnight: "Camp de yourtes dans la vallée de Kok-Kiya",
    },
    it: {
      route: "Tash Rabat → Naryn → campo base di Kel-Suu", date: "",
      description: "Facciamo provviste a Naryn e passiamo da Ak-Muz e Bosogo per raggiungere le yurte nella valle di Kok-Kiya. Vicino al campo si alzano le pareti rocciose chiare che Emil chiama le Dolomiti del Kirghizistan. Ci sistemiamo nelle yurte e prepariamo uno zaino leggero per l’escursione al lago di domani.",
      note: "Richiedi in anticipo il permesso per la zona di confine. Porta il passaporto in originale e conserva il permesso fino all’uscita dalla zona.",
      overnight: "Campo di yurte nella valle di Kok-Kiya",
    },
  },
  {
    day: 7, km: null,
    ru: {
      route: "Кок-Кыя → озеро Кёль-Суу → Кок-Кыя", date: "", distance: "Тропа ≈ 12,5 км",
      description: "Оставляем машину в лагере. К озеру идём пешком или едем верхом по долине. У воды скалы сходятся так близко, что за поворотом уже не видно продолжения озера. Если погода и уровень воды позволяют, договариваемся о прогулке на лодке. Возвращаемся к тем же юртам.",
      overnight: "Лагерь в Кок-Кыя, вторая ночь",
    },
    en: {
      route: "Kok-Kiya → Kel-Suu Lake → Kok-Kiya", date: "", distance: "Trail ≈ 12.5 km",
      description: "We leave the vehicle at camp and follow the valley on foot or horseback. At the shore, the cliffs draw so close together that the lake disappears around the first bend. If weather and water levels allow, we arrange a boat ride before returning to our yurts.",
      overnight: "Second night at Kok-Kiya camp",
    },
    fr: {
      route: "Kok-Kiya → lac Kel-Suu → Kok-Kiya", date: "", distance: "Sentier ≈ 12,5 km",
      description: "Nous laissons le véhicule au camp et remontons la vallée à pied ou à cheval. Au bord du lac, les falaises se resserrent au point de cacher la suite du lac dès le premier coude. Si la météo et le niveau de l’eau le permettent, nous organisons une sortie en bateau avant de rejoindre nos yourtes.",
      overnight: "Deuxième nuit au camp de Kok-Kiya",
    },
    it: {
      route: "Kok-Kiya → lago Kel-Suu → Kok-Kiya", date: "", distance: "Sentiero ≈ 12,5 km",
      description: "Lasciamo il fuoristrada al campo e risaliamo la valle a piedi o a cavallo. Le pareti di roccia si avvicinano tanto che il lago scompare alla vista già alla prima curva. Se il meteo e il livello dell’acqua lo permettono, organizziamo un giro in barca prima di tornare alle yurte.",
      overnight: "Seconda notte al campo di Kok-Kiya",
    },
  },
  {
    day: 8, km: 540,
    ru: {
      route: "Кёль-Суу → Нарын → каньоны Ак-Сай → Каракол", date: "",
      description: "Возвращаемся через Ак-Муз в Нарын. За Кочкором выходим к южному берегу Иссык-Куля. У каньонов Ак-Сай оставляем 40–60 минут на прогулку между красными стенами. Дальше дорога идёт через Боконбаево вдоль озера до Каракола.",
      note: "В путеводителе указано 430–470 км и 8–10 часов. От выбранного на карте лагеря через Нарын и каньоны путь длиннее. Выезжайте пораньше и оставьте запас времени.",
      overnight: "Каракол",
    },
    en: {
      route: "Kel-Suu → Naryn → Ak-Sai Canyons → Karakol", date: "",
      description: "We retrace our route via Ak-Muz to Naryn. Beyond Kochkor we reach the south shore of Issyk-Kul. We set aside 40–60 minutes to walk between the red walls of the Ak-Sai Canyons, then follow the lakeside road through Bokonbaevo to Karakol.",
      note: "The guide estimates 430–470 km and 8–10 hours. The route from the camp shown on the map via Naryn and the canyons is longer. Leave early and allow extra time.",
      overnight: "Karakol",
    },
    fr: {
      route: "Kel-Suu → Naryn → canyons d’Ak-Sai → Karakol", date: "",
      description: "Nous repassons par Ak-Muz pour rejoindre Naryn. Après Kochkor, nous gagnons la rive sud du lac Issyk-Koul. Nous prévoyons 40 à 60 minutes de marche entre les parois rouges des canyons d’Ak-Sai, puis longeons le lac jusqu’à Karakol en passant par Bokonbaevo.",
      note: "Le guide indique 430 à 470 km et 8 à 10 heures de route. Le tracé sur la carte au départ du camp, via Naryn et les canyons, est plus long. Partez tôt et prévoyez une marge.",
      overnight: "Karakol",
    },
    it: {
      route: "Kel-Suu → Naryn → canyon di Ak-Sai → Karakol", date: "",
      description: "Torniamo a Naryn passando da Ak-Muz. Oltre Kochkor arriviamo sulla sponda meridionale del lago Issyk-Kul. Dedichiamo 40–60 minuti a una passeggiata tra le pareti rosse dei canyon di Ak-Sai, poi costeggiamo il lago fino a Karakol passando da Bokonbaevo.",
      note: "La guida stima 430–470 km e 8–10 ore. Il percorso sulla mappa dal campo a Karakol via Naryn e i canyon è più lungo. Parti presto e tieni un po’ di tempo di margine.",
      overnight: "Karakol",
    },
  },
  {
    day: 9, km: 75,
    ru: {
      route: "Каракол → Жети-Огуз → «Девичьи косы» → Каракол", date: "2–4 ч на месте",
      description: "Выезжаем к красным скалам «Семь быков» и «Разбитое сердце». Выше по ущелью меняем машину на пешую прогулку. Тропа через еловый лес ведёт к водопаду «Девичьи косы». Подъём занимает около 40–60 минут в одну сторону. Вечером возвращаемся в Каракол.",
      overnight: "Каракол",
    },
    en: {
      route: "Karakol → Jeti-Oguz → Maiden’s Braids → Karakol", date: "2–4 h on site",
      description: "Our first stops are the red sandstone formations of Seven Bulls and Broken Heart. Farther up the gorge we park and follow a trail through the spruce forest to Maiden’s Braids waterfall. Allow around 40–60 minutes for the climb. We return to Karakol in the evening.",
      overnight: "Karakol",
    },
    fr: {
      route: "Karakol → Jeti-Oguz → cascade des Tresses de la Jeune Fille → Karakol", date: "2 à 4 h sur place",
      description: "Nous nous arrêtons devant les formations de grès rouge des Sept Taureaux et du Cœur brisé. Plus haut dans les gorges, nous laissons la voiture et montons à travers la forêt d’épicéas jusqu’à la cascade des Tresses de la Jeune Fille. Comptez 40 à 60 minutes de montée. Retour à Karakol en soirée.",
      overnight: "Karakol",
    },
    it: {
      route: "Karakol → Jeti-Oguz → cascata delle Trecce della Fanciulla → Karakol", date: "2–4 h sul sito",
      description: "Ci fermiamo davanti alle formazioni di arenaria rossa dei Sette Tori e del Cuore Spezzato. Più avanti nella gola parcheggiamo e imbocchiamo il sentiero nel bosco di abeti fino alla cascata delle Trecce della Fanciulla. Per la salita servono circa 40–60 minuti. In serata rientriamo a Karakol.",
      overnight: "Karakol",
    },
  },
  {
    day: 10, km: 150,
    ru: {
      route: "Каракол → Чон-Ашуу → Сары-Джаз → Энылчек", date: "",
      description: "Через перевал Чон-Ашуу спускаемся в долину Сары-Джаз. В Энылчеке смотрим, что осталось от горняцкого посёлка, и едем к горячим источникам у реки. Отсюда видны склоны, между которыми мы только что проехали.",
      note: "Проверьте, что пропуск охватывает район Энылчека и даты поездки. Оригинал паспорта держите при себе.",
      overnight: "Район Энылчека",
    },
    en: {
      route: "Karakol → Chon-Ashuu → Sary-Jaz → Enilchek", date: "",
      description: "We cross Chon-Ashuu Pass and descend into the Sary-Jaz Valley. In Enilchek we explore the former mining settlement, then continue to the hot springs by the river. From here we can look back at the slopes we’ve just driven between.",
      note: "Check that your border permit covers the Enilchek area and travel dates. Have your original passport with you.",
      overnight: "Enilchek area",
    },
    fr: {
      route: "Karakol → Chon-Ashuu → Sary-Jaz → Enilchek", date: "",
      description: "Nous franchissons le col de Chon-Ashuu et descendons dans la vallée de Sary-Jaz. À Enilchek, nous visitons l’ancien village minier, puis rejoignons les sources chaudes au bord de la rivière. De là, on peut revoir les versants entre lesquels serpente la route que nous venons de prendre.",
      note: "Vérifiez que votre permis pour la zone frontalière couvre le secteur d’Enilchek et vos dates de voyage. Emportez l’original de votre passeport.",
      overnight: "Environs d’Enilchek",
    },
    it: {
      route: "Karakol → Chon-Ashuu → Sary-Jaz → Enilchek", date: "",
      description: "Superiamo il passo di Chon-Ashuu e scendiamo nella valle di Sary-Jaz. A Enilchek esploriamo l’antico villaggio minerario, poi raggiungiamo le sorgenti termali lungo il fiume. Da qui possiamo rivedere i pendii tra cui si snoda la strada appena percorsa.",
      note: "Controlla che il tuo permesso di confine copra l'area di Enilchek e le date di viaggio. Porta con te il passaporto originale.",
      overnight: "Dintorni di Enilchek",
    },
  },
  {
    day: 11, km: 140,
    ru: {
      route: "Энылчек → Сары-Джаз → Каракол", date: "",
      description: "Возвращаемся вдоль Сары-Джаза и снова поднимаемся на Чон-Ашуу. На обратном пути хорошо видно, как каменистые склоны сменяются еловым лесом. Оставляем время на остановки и спускаемся в Каракол. Вечер свободный.",
      overnight: "Каракол",
    },
    en: {
      route: "Enilchek → Sary-Jaz → Karakol", date: "",
      description: "We follow the Sary-Jaz back towards Chon-Ashuu Pass. In this direction you can watch the bare slopes give way to spruce forest. We leave time for stops on the descent to Karakol, where the evening is yours.",
      overnight: "Karakol",
    },
    fr: {
      route: "Enilchek → Sary-Jaz → Karakol", date: "",
      description: "Nous longeons la rivière Sary-Jaz en direction du col de Chon-Ashuu. Dans ce sens, on voit les versants dénudés céder la place aux forêts d’épicéas. Nous gardons du temps pour quelques arrêts durant la descente vers Karakol. La soirée est libre.",
      overnight: "Karakol",
    },
    it: {
      route: "Enilchek → Sary-Jaz → Karakol", date: "",
      description: "Seguiamo il corso del Sary-Jaz verso il passo di Chon-Ashuu. In questa direzione si vedono i pendii spogli lasciare spazio ai boschi di abeti. Prevediamo qualche sosta durante la discesa verso Karakol, dove la serata è libera.",
      overnight: "Karakol",
    },
  },
  {
    day: 12, km: 400,
    ru: {
      route: "Каракол → Иссык-Куль → Бишкек", date: "",
      description: "Последнее утро проводим в дороге вдоль Иссык-Куля. Останавливаемся у воды, чтобы ещё раз увидеть горы на противоположном берегу. За Балыкчы поворачиваем в Боомское ущелье и выезжаем в Чуйскую долину. В Бишкеке завершаем экспедицию.",
      overnight: "Бишкек",
    },
    en: {
      route: "Karakol → Issyk-Kul → Bishkek", date: "",
      description: "We spend our last morning following the shore of Issyk-Kul, stopping by the water for one more view of the mountains across the lake. Beyond Balykchy we turn into Boom Gorge and emerge into the Chuy Valley. The expedition ends in Bishkek.",
      overnight: "Bishkek",
    },
    fr: {
      route: "Karakol → Issyk-Koul → Bichkek", date: "",
      description: "Le dernier matin, nous longeons le lac Issyk-Koul et faisons une halte au bord de l’eau pour admirer les montagnes sur l’autre rive. Après Balykchy, nous traversons les gorges de Boom et débouchons dans la vallée de Tchouï. Le voyage se termine à Bichkek.",
      overnight: "Bichkek",
    },
    it: {
      route: "Karakol → Issyk-Kul → Bishkek", date: "",
      description: "L’ultima mattina costeggiamo il lago Issyk-Kul e ci fermiamo in riva all’acqua per un ultimo sguardo alle montagne sulla sponda opposta. Dopo Balykchy attraversiamo la gola di Boom e sbuchiamo nella valle di Chuy. Il viaggio si conclude a Bishkek.",
      overnight: "Bishkek",
    },
  },
];
