import type { ExpeditionDay } from "./central-asia-days";

export const kyrgyzstanStages = [
  { start: 1, end: 3, ru: "От Оша до Кара-Алмы", en: "Osh to Kara-Alma", it: "Osh to Kara-Alma" },
  { start: 4, end: 6, ru: "Перевалы и юрты", en: "Passes and yurts", it: "Passi e yurts" },
  { start: 7, end: 9, ru: "От Кёль-Суу до Каракола", en: "Kel-Suu to Karakol", it: "Kel-Suu a Karakol" },
  { start: 10, end: 12, ru: "Энылчек и Бишкек", en: "Enilchek and Bishkek", it: "Enilchek e Bishkek" },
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
    it: {
      route: "Osh → Arkyt → Sary-Chelek", date: "",
      description: "Ci incontriamo a Osh, facciamo i bagagli e andiamo a nord. Oltre Tash-Kumyr ci giriamo verso Arkyt. Dal villaggio, una strada forestale sale al lago Sary-Chelek. Prima di cena camminiamo lungo la riva e guardiamo l'ultima luce muoversi attraverso le piste.",
      overnight: "Sary-Chelek area",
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
    it: {
      route: "Una giornata al lago di Sary-Chelek", date: "",
      description: "Ci dirigeremo presto all'acqua per prendere le montagne riflesse nel lago. Un sentiero forestale conduce fino a un punto di vista dove si possono vedere piccole baie che raggiungono il bosco. Dopo la nostra passeggiata passiamo il pomeriggio in acqua e mettiamo le nostre tende in un sito designato.",
      note: "All'ingresso della riserva, chiedere al ranger dove è consentito il campeggio e come registrare il vostro soggiorno.",
      overnight: "Campeggio a Sary-Chelek",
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
    it: {
      route: "Sary-Chelek → Kara-Kamysh → Kara-Alma", date: "",
      description: "Rompiamo il campo e guidiamo alla gola Kara-Kamysh. Camminiamo gli ultimi cento metri lungo il fiume, ascoltando la cascata prima che il sentiero si apre sotto le scogliere. Tornando nel veicolo, passiamo villaggi e greggi di pascolo sulla strada per i frutteti di mele e le noci di Kara-Alma.",
      overnight: "Kok Art guesthouse, Kara-Alma",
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
    it: {
      route: "Kara-Alma → Kazarman → Moldo-Ashuu → Song-Kul", date: "8-10 ore",
      description: "Partiamo presto. Oltre Kazarman ci fermiamo al Passo Kara-Goo per guardare attraverso gli strati di creste di montagna. La strada si snoda verso Moldo-Ashuu, dove gli alberi danno il via ad aprire pascoli. Ci proponiamo di raggiungere gli yurt un'ora prima del tramonto.",
      note: "La guida permette di 330-360 km. La strada mappata è di circa 280 km. Controlliamo la strada Kazarman e i passaggi prima di partire.",
      overnight: "Il campo di Yurt sul lago Song-Kul",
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
    it: {
      route: "Song-Kul → 33 Parrots Pass → Tash Rabat", date: "6–8 h",
      note: "La guida permette di 250-280 km per questo giorno. La guida varia con la posizione del vostro campo sul lago.",
      description: "Dopo la colazione con vista sul lago si sale Terskey-Torpok Pass. Dall'alto, si possono tracciare le tornanti della strada soprannominata 33 Parrots. Ci fermiamo alla cascata sottostante e continuiamo attraverso la Valle At-Bashy fino al caravanserraglio di pietra di Tash Rabat.",
      overnight: "Yurt campo vicino Tash Rabat",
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
    it: {
      route: "Tash Rabat → Naryn → Campo base Kel-Suu", date: "",
      description: "Ci riforniamo a Naryn e andiamo attraverso Ak-Muz e Bosogo agli yurts nella valle di Kok-Kiya. Le scogliere pallide si innalzano accanto alla strada mentre ci avviciniamo al campo. Emil li chiama le Dolomiti di Kyrgyz. Ci accontentiamo dei nostri yurt e facciamo luce per il lago domani.",
      note: "Organizzare un permesso di zona di confine in anticipo. Portate il vostro passaporto originale e tenete il permesso fino a quando non lasciate la zona.",
      overnight: "Campo di Yurt nella valle di Kok-Kiya",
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
    it: {
      route: "Kok-Kiya → Kel-Suu Lago → Kok-Kiya", date: "", distance: "Trail ≈ 12,5 km",
      description: "Lasciamo il veicolo al campo e seguiamo la valle a piedi o a cavallo. Sulla riva, le scogliere si avvicinano così tanto che il lago scompare intorno alla prima curva. Se il tempo e i livelli di acqua permettono, organizziamo un giro in barca prima di tornare ai nostri yurts.",
      overnight: "Seconda notte al campo Kok-Kiya",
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
    it: {
      route: "Kel-Suu → Naryn → Canyon Ak-Sai → Karakol", date: "",
      description: "Ripercorriamo il nostro percorso attraverso Ak-Muz a Naryn. Oltre Kochkor raggiungiamo la riva sud di Issyk-Kul. Ci siamo messi da parte 40–60 minuti per camminare tra le pareti rosse dei Canyon Ak-Sai, poi seguire la strada lungo il lago attraverso Bokonbaevo a Karakol.",
      note: "La guida stima 430–470 km e 8–10 ore. Il percorso dal campo mostrato sulla mappa via Naryn e i canyon è più lungo. Lasciare presto e consentire un tempo extra.",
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
    it: {
      route: "Karakol → Jeti-Oguz → I Braids della Vergine → Karakol", date: "2–4 h sul sito",
      description: "Le nostre prime tappe sono le formazioni di arenaria rossa di Seven Bulls e Cuore spezzato. Più in alto la gola parcheggiamo e seguiamo un sentiero attraverso la foresta di abete fino alla cascata di Viscere della Vergine. Permettete di circa 40–60 minuti per la salita. Torniamo a Karakol la sera.",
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
    it: {
      route: "Karakol → Chon-Ashuu → Sary-Jaz → Enilchek", date: "",
      description: "Attraversiamo il Passo Chon-Ashuu e scendono nella valle di Sary-Jaz. In Enilchek esploriamo l'ex insediamento minerario, poi continuiamo alle sorgenti calde vicino al fiume. Da qui possiamo guardare indietro alle piste che abbiamo appena guidato tra.",
      note: "Controlla che il tuo permesso di confine copra l'area di Enilchek e le date di viaggio. Porta con te il passaporto originale.",
      overnight: "Area di Enilchek",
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
    it: {
      route: "Enilchek → Sary-Jaz → Karakol", date: "",
      description: "Seguiamo il Sary-Jaz in direzione del Passo Chon-Ashuu. In questa direzione è possibile guardare le piste nude dare modo alla foresta di abete. Lasciamo il tempo per le fermate in discesa a Karakol, dove la sera è vostra.",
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
    it: {
      route: "Karakol → Issyk-Kul → Bishkek", date: "",
      description: "Passiamo la nostra ultima mattina dopo la riva di Issyk-Kul, fermandovi per un'altra vista sulle montagne attraverso il lago. Oltre Balykchy ci trasformiamo in Gola di Boom ed emergiamo nella valle di Chuy. La spedizione termina a Bishkek.",
      overnight: "Bishkek",
    },
  },
];
