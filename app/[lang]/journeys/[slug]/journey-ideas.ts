import type { Locale } from "@/lib/i18n";
import { freerideFieldPhotos, winterHorsebackPhotos, type Journey } from "@/lib/journeys";

type Article = NonNullable<Journey["article"]>[Locale];
type Idea = Pick<Article, "title" | "subtitle" | "sections" | "ctaHeading" | "ctaLabel"> & {
  photos: [string, string, ...string[]];
  prompt: string;
};

// Only the full articles have an account of a particular trip. These suggestions
// use the published itineraries and archive photos, not invented guest stories.
const ideas: Record<string, Record<Locale, Idea>> = {
  "private-adventure-with-friends": {
    ru: {
      title: "С друзьями к озёрам Кыргызстана",
      subtitle: "Представьте, что у вас появилось свободное утро. Кто-то из друзей хочет в седло, кто-то — к воде с камерой. На каком озере вы бы задержались?",
      photos: ["Внедорожник на высокогорной дороге", "Горный пейзаж Кыргызстана"],
      sections: [
        { heading: "Первая ночь на Сон-Куле", paragraphs: [
          "За основу можно взять наш шестидневный маршрут из Бишкека. После Кочкора дорога поднимается к Сон-Кулю. Здесь я бы оставил вечер для прогулки вдоль берега и ужина в юрте.",
          "Если мечтаете о конной прогулке, скажите об этом до выезда. Можно попросить хозяев лагеря подобрать лошадей и договориться, где встретиться с друзьями, которые останутся у озера.",
        ] },
        { heading: "Где пригодится лишний день", paragraphs: [
          "В Кок-Кие до воды ещё нужно добраться. От нашего лагеря до Кёль-Суу около пяти километров в одну сторону. Часть компании может пойти пешком, а остальные — поехать верхом. Время встречи у озера лучше согласовать накануне.",
          "По обычной программе после прогулки едем в Нарын. Если хочется провести у озера целый день, я бы предложил вторую ночь в Кок-Кие. Именно так мы спланировали этот участок в поездке с Даниэлем из Оша в Бишкек.",
        ] },
      ],
      ctaHeading: "На каком озере вы бы остались подольше?",
      prompt: "Напишите, сколько вас, сколько дней есть на поездку и что каждый хочет успеть. Подберём ночёвки и посчитаем стоимость для вашей компании.",
      ctaLabel: "Обсудить поездку к озёрам",
    },
    en: {
      title: "A road trip to Kyrgyzstan’s lakes with friends",
      subtitle: "Give your friends a free morning. One wants to ride, another wants to take a camera down to the shore. Which lake would you linger at?",
      photos: ["A 4×4 on a highland track", "Mountain scenery in Kyrgyzstan"],
      sections: [
        { heading: "The first night at Song-Kul", paragraphs: [
          "Our six-day private itinerary is a useful starting point. From Bishkek, the road leads through Kochkor and climbs to Song-Kul. I’d keep the evening free for a walk along the shore and dinner in a yurt.",
          "If you’d like to ride, tell me before we leave. We can ask the camp hosts about horses and pick a meeting point with friends staying by the water.",
        ] },
        { heading: "Where an extra day makes a difference", paragraphs: [
          "At Kok-Kiya you still have the journey to Kel-Suu ahead of you. From our camp it’s about five kilometres each way. Some friends might hike while others ride. Agree on a time to meet at the lake the night before.",
          "We usually drive to Naryn that afternoon. For a full day at the lake, I’d add a second night in Kok-Kiya. That’s how we arranged this stretch on Daniel’s trip from Osh to Bishkek.",
        ] },
      ],
      ctaHeading: "Which lake would you stay longer at?",
      prompt: "Tell me your group size, how many days you have and what each friend would love to do. We’ll work out where to stay and what the trip would cost.",
      ctaLabel: "Plan a trip to the lakes",
    },
    it: {
      title: "Una gita in strada ai laghi del Kirghizistan con gli amici",
      subtitle: "Date ai vostri amici una mattinata libera. Uno vuole cavalcare, un altro vuole portare una telecamera giù alla riva. A quale lago soggiorneresti?",
      photos: ["A 4×4 su una pista di alto livello", "Paesaggio montano in Kirghizistan"],
      sections: [
        { heading: "La prima notte a Song-Kul", paragraphs: [
          "Il nostro itinerario privato di sei giorni è un punto di partenza utile. Da Bishkek, la strada conduce attraverso Kochkor e sale a Song-Kul. Tengo la serata libera per una passeggiata lungo la riva e la cena in una yurt.",
          "Se volete cavalcare, ditemi prima di partire. Possiamo chiedere ai padroni di casa di campo sui cavalli e scegliere un punto di incontro con gli amici che soggiornano in acqua.",
        ] },
        { heading: "Dove un giorno in più fa la differenza", paragraphs: [
          "A Kok-Kiya hai ancora il viaggio verso Kel-Suu davanti a te. Dal nostro campo si trovano circa cinque chilometri a ogni modo. Alcuni amici potrebbero fare un giro mentre altri cavalcano. Acconsentitevi di incontrarvi al lago la sera prima.",
          "Di solito andiamo a Naryn quel pomeriggio. Per una giornata piena al lago, aggiungerei una seconda notte a Kok-Kiya. Ecco come abbiamo organizzato questo tratto sul viaggio di Daniel da Osh a Bishkek.",
        ] },
      ],
      ctaHeading: "A quale lago staresti più a lungo?",
      prompt: "Dimmi la tua dimensione del gruppo, quanti giorni hai e cosa farebbe l'amico. Ci lavoreremo dove rimanere e che cosa il viaggio costerebbe.",
      ctaLabel: "Organizza un viaggio ai laghi",
    },
  },
  "4x4-adventure-with-friends": {
    ru: {
      title: "На внедорожнике с друзьями по высокогорью Кыргызстана",
      subtitle: "На карте от Сон-Куля до Таш-Рабата всего несколько меток. На серпантинах перевала МЭЛС под этот отрезок я бы оставил целый день.",
      photos: ["Внедорожник пересекает горную реку", "Серпантин над речной долиной в горах Кыргызстана"],
      sections: [
        { heading: "Как разложить кольцо на восемь дней", paragraphs: [
          "Из Бишкека можно заехать к башне Бурана и переночевать в Чон-Кемине. На второй день через Кочкор и перевал Калмак-Ашуу выйдете к Сон-Кулю. Третью ночь удобно провести у каменного караван-сарая Таш-Рабат.",
          "Дальше предлагаю разделить подъезд к Кёль-Суу и саму прогулку. Вечером остановитесь в долине Кок-Кия, утром отправляйтесь к озеру, а после обеда — в Нарын. Пограничные пропуска для всей компании нужно оформить заранее.",
        ] },
        { heading: "Что посчитать до аренды машины", paragraphs: [
          "В смете разделите аренду и топливо на всю компанию. Проживание, питание и поездки верхом посчитайте отдельно для каждого. Возвратный залог за машину покажите отдельной строкой, чтобы понять, сколько денег понадобится при получении ключей.",
          "На участке от Нарына к Иссык-Кулю через Тосор нужен подготовленный внедорожник и опытный водитель. Перед выездом уточним проезд. Если перевал закрыт, пересчитаем километраж и ночёвки для объезда.",
        ] },
      ],
      ctaHeading: "Сколько будет стоить ваш джип-тур?",
      prompt: "Укажите месяц, число участников и хотите ли вы вести машину сами. Обсудим дорогу и сравним расходы с вариантом поездки с водителем-гидом.",
      ctaLabel: "Рассчитать поездку на 4×4",
    },
    en: {
      title: "A 4×4 trip through Kyrgyzstan’s highlands with friends",
      subtitle: "Only a few pins separate Song-Kul and Tash Rabat on the map. I’d set aside a full day for the switchbacks over MELS Pass.",
      photos: ["A 4×4 crossing a mountain river", "Switchbacks above a river valley in Kyrgyzstan"],
      sections: [
        { heading: "Breaking up an eight-day loop", paragraphs: [
          "From Bishkek, stop at Burana Tower and spend the first night in Chon-Kemin. The next day takes you through Kochkor and over Kalmak-Ashuu Pass to Song-Kul. By the third evening you can settle in near the stone caravanserai at Tash Rabat.",
          "For Kel-Suu, I’d split the drive and the walk across two days. Stay in Kok-Kiya, visit the lake in the morning and head for Naryn after lunch. Arrange border permits for everyone in advance.",
        ] },
        { heading: "Before you hire a vehicle", paragraphs: [
          "Split the rental and fuel between friends. Budget for beds, meals and horse rides per person. List the refundable deposit separately so you know how much you’ll need when you collect the keys.",
          "The route from Naryn to Issyk-Kul via Tosor Pass needs an experienced driver and a properly equipped 4×4. We’ll check access before departure and recalculate the distance and overnight stops if a detour is needed.",
        ] },
      ],
      ctaHeading: "What would the drive cost your group?",
      prompt: "Tell me the month, how many friends are coming and who would like to drive. We can compare the costs of driving yourselves and travelling with a driver-guide.",
      ctaLabel: "Estimate my 4×4 trip",
    },
    it: {
      title: "Un viaggio 4×4 attraverso le alte sfere del Kirghizistan con gli amici",
      subtitle: "Solo pochi perni separano Song-Kul e Tash Rabat sulla mappa. Mi sarei messo da parte una giornata intera per i riscontri sul MELS Pass.",
      photos: ["Un 4×4 attraversa un fiume di montagna", "Interruttori sopra una valle del fiume in Kirghizistan"],
      sections: [
        { heading: "Rompere un anello di otto giorni", paragraphs: [
          "Da Bishkek, fermati alla Burana Tower e trascorre la prima notte a Chon-Kemin. Il giorno dopo ti porterà attraverso Kochkor e sopra Kalmak-Ashuu Pass a Song-Kul. Alla terza sera si può accontentare nei pressi del caravanserraglio in pietra a Tash Rabat.",
          "Per Kel-Suu, avrei diviso la trazione e la passeggiata attraverso due giorni. Soggiorna a Kok-Kiya, visita il lago al mattino e vai a Naryn dopo pranzo. Organizzare i permessi di frontiera per tutti in anticipo.",
        ] },
        { heading: "Prima di noleggiare un veicolo", paragraphs: [
          "Spaccare il noleggio e il carburante tra amici. Bilancio per letti, pasti e gite a cavallo a persona. Elenca il deposito rimborsabile separatamente in modo da sapere quanto avrete bisogno quando si raccoglie le chiavi.",
          "Il percorso da Naryn a Issyk-Kul via Tosor Pass ha bisogno di un pilota esperto e di un 4×4 adeguatamente attrezzato. Controlleremo l'accesso prima della partenza e ricalcolo la distanza e la notte si ferma se è necessario un deviazione.",
        ] },
      ],
      ctaHeading: "Cosa costerebbe il tuo gruppo?",
      prompt: "Dimmi il mese, quanti amici stanno arrivando e chi vorrebbe guidare. Possiamo confrontare i costi di guida e viaggiare con una guida.",
      ctaLabel: "Stimare il mio viaggio 4×4",
    },
  },
  "summer-festival-adventure": {
    ru: {
      title: "KOLFEST и лагерь Kyrgyzstan 360",
      subtitle: "KOLFEST — международный фестиваль музыки и искусства на южном берегу Иссык-Куля. Днём можно заглянуть в галерею или на мастер-класс, а на закате отправиться к сцене слушать живую музыку и танцевать под диджейские сеты.",
      photos: ["Солнце садится над Иссык-Кулем", "Лагерь среди рыжих скал у каньона Сказка", "Гости Эмиля на прогулке по каньону Сказка", "Путешественник на гребне над красными скалами каньона"],
      sections: [
        { heading: "Место под свою палатку", paragraphs: [
          "Если у вас есть всё для ночёвки, можно будет оплатить только место в лагере. Берите палатку, каремат и спальник и присоединяйтесь к нам.",
        ] },
        { heading: "Палатка со снаряжением", paragraphs: [
          "Приезжайте налегке. В комплект входят проживание в комфортной палатке, мягкие карематы, удобные спальные мешки, стол и стулья.",
        ] },
      ],
      ctaHeading: "Хотите к нам в лагерь?",
      prompt: "Напишите, сколько вас будет, приедете ли со своей палаткой и нужен ли вам трансфер. Это предварительный запрос, место за вами пока не закрепляется.",
      ctaLabel: "Спросить о лагере",
    },
    en: {
      title: "KOLFEST and the Kyrgyzstan 360 camp",
      subtitle: "KOLFEST is an international music and arts festival on the south shore of Lake Issyk-Kul. Visit the gallery or try a workshop during the day, then head to the stages for live music and DJ sets after sunset.",
      photos: ["Sunset over Lake Issyk-Kul", "Camp among the ochre rocks near Skazka Canyon", "Emil’s guests exploring Skazka Canyon", "A traveller on a ridge above the red cliffs of a canyon"],
      sections: [
        { heading: "Bring your own tent", paragraphs: [
          "Pack your tent, sleeping mat and sleeping bag. You’ll be able to pay for a pitch in our shared camp and spend the festival with us.",
        ] },
        { heading: "Stay in an equipped tent", paragraphs: [
          "Travel light. Your stay includes a comfortable tent, cushioned sleeping mats, cosy sleeping bags, a table and chairs.",
        ] },
      ],
      ctaHeading: "Want to join our camp?",
      prompt: "Tell us how many people are coming, whether you’ll bring a tent and if you need a transfer. This is an enquiry only. It won’t reserve a spot.",
      ctaLabel: "Ask about the camp",
    },
    it: {
      title: "KOLFEST e il campo Kyrgyzstan 360",
      subtitle: "KOLFEST è un festival internazionale di musica e arti sulla riva sud del lago Issyk-Kul. Di giorno visita la galleria o partecipa a un laboratorio. Dopo il tramonto, i palchi si animano con concerti e DJ set.",
      photos: ["Tramonto sul lago Issyk-Kul", "Campo tra le rocce di ocra vicino Skazka Canyon", "Gli ospiti di Emil esplorano Skazka Canyon", "Un viaggiatore su una cresta sopra le scogliere rosse di un canyon"],
      sections: [
        { heading: "Porta la tua tenda", paragraphs: [
          "Porta tenda, materassino e sacco a pelo. Puoi prenotare una piazzola nel nostro campo e vivere il festival insieme a noi.",
        ] },
        { heading: "Scegli una tenda attrezzata", paragraphs: [
          "Troverai una tenda confortevole già pronta, materassini morbidi, sacchi a pelo, un tavolo e sedie.",
        ] },
      ],
      ctaHeading: "Vuoi unirti al nostro campo?",
      prompt: "Dicci quante persone siete, se portate la vostra tenda e se vi serve un trasferimento. La richiesta di informazioni non riserva un posto.",
      ctaLabel: "Chiedi del campo",
    },
  },
  "freeride-in-jyrgalan": {
    ru: {
      title: "Фрирайд в Жыргалане с выездом из Каракола",
      subtitle: "До выезда в Жыргалан стоит провести день вместе на трассах Каракола. За несколько спусков станет понятнее, какой ритм подходит всей группе.",
      photos: ["Лыжники пересекают заснеженную горную долину", "Сноубордист делает поворот в свежем снегу", ...freerideFieldPhotos.map(photo => photo.alt.ru)],
      sections: [
        { heading: "Четыре дня на снегу", paragraphs: [
          "В нашей восьмидневной зимней программе первый день катания проходит на базе Каракол. Следом планируем два выезда с ратраком. Один день отводим на Каракольское ущелье, другой — на долину Жыргалан.",
          "После Жыргалана возвращаемся на подготовленные трассы Ала-Тоо. Вечером можно поехать на горячие источники. Если на катание есть только выходные, я бы выбрал два курорта и оставил фрирайд для отдельной поездки.",
        ] },
        { heading: "О чём поговорить с гидом", paragraphs: [
          "Вспомните последний день вне трасс. Какой был снег? Как долго вы катались и на каком участке пришлось остановиться? Полезно услышать ответ каждого участника.",
          "Ночёвку можно планировать в Караколе или в Жыргалане. Конкретный склон и возможность выезда гид оценивает с учётом состояния снега, погоды и подготовки группы.",
        ] },
      ],
      ctaHeading: "Хочется провести день в Жыргалане?",
      prompt: "Напишите, кто катается на лыжах, кто на сноуборде и какой у каждого опыт вне трасс. Обсудим подходящую программу.",
      ctaLabel: "Обсудить фрирайд в Жыргалане",
    },
    en: {
      title: "Freeriding in Jyrgalan from Karakol",
      subtitle: "Before heading to Jyrgalan, I’d spend a day together on the pistes at Karakol. A few runs give the group a chance to find a pace that works for everyone.",
      photos: ["Skiers crossing a snowy mountain valley", "A snowboarder turning in fresh powder", ...freerideFieldPhotos.map(photo => photo.alt.en)],
      sections: [
        { heading: "Four days on snow", paragraphs: [
          "Our eight-day winter itinerary starts the riding at Karakol Ski Resort. Next come two planned snowcat days, one in Karakol Gorge and one in the Jyrgalan Valley.",
          "After Jyrgalan we’re back on the groomed runs at Ala-Too, with time for the hot springs afterwards. If you only have a weekend on snow, I’d pick the two resorts and save freeriding for a separate trip.",
        ] },
        { heading: "What to tell your guide", paragraphs: [
          "Think of your last day off piste. What was the snow like? How long did you ride and where did you need a break? It helps to hear each person’s answer.",
          "We can plan a night in Karakol or Jyrgalan. The guide assesses the snow, weather and group experience before deciding whether to head out and which terrain to consider.",
        ] },
      ],
      ctaHeading: "Would you like a day in Jyrgalan?",
      prompt: "Tell me who skis, who snowboards and how much off-piste experience each person has. We’ll discuss which itinerary fits.",
      ctaLabel: "Discuss a Jyrgalan trip",
    },
    it: {
      title: "Freeriding in Jyrgalan da Karakol",
      subtitle: "Prima di andare a Jyrgalan, trascorrerei una giornata insieme sulle piste a Karakol. Alcune piste danno al gruppo la possibilità di trovare un ritmo che funziona per tutti.",
      photos: ["Sciatori che attraversano una valle di montagna innevata", "Uno snowboarder in curva sulla neve fresca", ...freerideFieldPhotos.map(photo => photo.alt.it)],
      sections: [
        { heading: "Quattro giorni sulla neve", paragraphs: [
          "Il nostro itinerario invernale di otto giorni inizia la guida al Karakol Ski Resort. Prossimo arriva due giorni di pupazzo di neve programmati, uno in Karakol Gorge e uno nella valle di Jyrgalan.",
          "Dopo Jyrgalan siamo tornati sulle piste curate a Ala-Too, con il tempo per le sorgenti calde dopo. Se hai solo un fine settimana sulla neve, sceglierei i due resort e risparmiare freeriding per un viaggio separato.",
        ] },
        { heading: "Cosa dire alla tua guida", paragraphs: [
          "Pensa al tuo ultimo giorno di riposo. Com'era la neve? Da quanto sei andato in macchina e dove ti serviva una pausa? Aiuta a sentire la risposta di ogni persona.",
          "Possiamo organizzare una notte a Karakol o Jyrgalan. La guida valuta l'esperienza neve, meteo e gruppo prima di decidere se dirigersi e quale terreno da considerare.",
        ] },
      ],
      ctaHeading: "Ti piacerebbe un giorno a Jyrgalan?",
      prompt: "Dimmi chi sci, chi snowboard e quanta esperienza di fuoripista ha ogni persona. Discuteremo quale itinerario si adatta.",
      ctaLabel: "Discutere un viaggio Jyrgalan",
    },
  },
  "winter-adventures-kyrgyzstan": {
    ru: {
      title: "Зимний Кыргызстан для тех, кто не катается на лыжах",
      subtitle: "Что делать в Караколе, пока друзья на склоне? Один день можно провести в седле, а ещё по дороге к городу остановиться у красных скал над снегом.",
      photos: ["Заснеженные горы и сноуборд на переднем плане", "Всадники на заснеженной лесной тропе", ...winterHorsebackPhotos.map(photo => photo.alt.ru)],
      sections: [
        { heading: "По южному берегу Иссык-Куля", paragraphs: [
          "По пути из Бишкека в Каракол можно свернуть в каньоны Ак-Сая. Если хочется больше времени для фотографий, я бы выбрал одну прогулку и оставил запас на светлое время у скал Джети-Огуза.",
          "Вечером удобно остановиться в Караколе. Здесь можно договориться, кто утром поедет на базу, а кто останется в городе. Заранее согласуйте время и место встречи с водителем для каждой части компании.",
        ] },
        { heading: "День, который можно провести вместе", paragraphs: [
          "В зимней программе есть конная прогулка с сопровождающим по Каракольскому ущелью. Скажите, кто впервые садится в седло. От этого зависит, какой длины прогулку предложат местные проводники.",
          "Если хочется целиком посвятить выходные дороге, рассмотрите трёхдневную поездку из Бишкека через Каракол в Энильчек. Для неё заранее уточним пропуска и состояние перевала.",
        ] },
      ],
      ctaHeading: "Какую зиму вы хотите увидеть?",
      prompt: "Расскажите, сколько человек едет и кто хочет кататься, гулять или фотографировать. Подберём общие остановки и раздельные выезды.",
      ctaLabel: "Собрать зимний маршрут",
    },
    en: {
      title: "Winter in Kyrgyzstan for non-skiers",
      subtitle: "What can you do while your friends are on the slopes in Karakol? Spend a morning on horseback and look for red rocks rising above the snow on the drive into town.",
      photos: ["Snowy mountain panorama with a snowboard in the foreground", "Riders following a snow-covered forest trail", ...winterHorsebackPhotos.map(photo => photo.alt.en)],
      sections: [
        { heading: "Along the south shore of Issyk-Kul", paragraphs: [
          "On the drive from Bishkek to Karakol, take a detour into the Ak-Sai canyons. If photography is a priority, I’d pick one walk there and save some daylight for the red cliffs at Jeti-Oguz.",
          "Stay in Karakol and decide who wants to go up to the ski resort the next morning and who wants to explore town. Agree on a pickup time and place for each group with the driver.",
        ] },
        { heading: "A day everyone can share", paragraphs: [
          "Our winter programme includes a guided horse ride through Karakol Gorge. Mention anyone who’s never ridden before so the local guides can suggest a suitable length for the ride.",
          "If you’d rather spend a long weekend on the road, consider a three-day trip from Bishkek via Karakol to Enilchek. We’ll check permits and conditions on the pass in advance.",
        ] },
      ],
      ctaHeading: "How would you spend a winter day?",
      prompt: "Tell me how many people are coming and who wants to ski, walk or take photos. We can plan shared stops and separate outings.",
      ctaLabel: "Plan a winter route",
    },
    it: {
      title: "Inverno in Kirghizistan per non-skiers",
      subtitle: "Cosa puoi fare mentre i tuoi amici sono sulle piste di Karakol? Passare una mattina a cavallo e cercare rocce rosse che si alzano sopra la neve sulla guida in città.",
      photos: ["Panorama di montagna innevato con uno snowboard in primo piano", "Sciatori su un sentiero innevato nel bosco", ...winterHorsebackPhotos.map(photo => photo.alt.it)],
      sections: [
        { heading: "Lungo la riva sud di Issyk-Kul", paragraphs: [
          "Sulla strada da Bishkek a Karakol, prendere una deviazione nei canyon Ak-Sai. Se la fotografia è una priorità, sceglierei una passeggiata lì e salvare un po 'di luce per le scogliere rosse a Jeti-Oguz.",
          "Soggiorna a Karakol e decidi chi vuole andare al comprensorio sciistico la mattina successiva e chi vuole esplorare la città. Acconsentitevi di un tempo di pick-up e di un posto per ogni gruppo con il conducente.",
        ] },
        { heading: "Un giorno tutti possono condividere", paragraphs: [
          "Il nostro programma invernale comprende una guida di cavallo attraverso la gola di Karakol. Menzione chiunque non sia mai guidato prima così le guide locali possono suggerire una lunghezza adatta per il giro.",
          "Se preferite trascorrere un lungo weekend sulla strada, considerate un viaggio di tre giorni da Bishkek via Karakol a Enilchek. Controlleremo permessi e condizioni sul pass in anticipo.",
        ] },
      ],
      ctaHeading: "Come passerai una giornata invernale?",
      prompt: "Dimmi quante persone stanno arrivando e chi vuole sciare, camminare o scattare foto. Possiamo pianificare fermate condivise e uscite separate.",
      ctaLabel: "Pianifica un percorso invernale",
    },
  },
  "fwtq-kyrgyzstan": {
    ru: {
      title: "FWTQ в Кыргызстане и поездка в горы",
      subtitle: "Если вы планируете поездку вокруг соревнований, сначала сверьте даты и место у организаторов. Здесь можно обсудить дорогу и катание в свободные дни.",
      photos: ["Лыжник на освещённом солнцем горном склоне", "Сноубордист в свежем снегу"],
      sections: [
        { heading: "С чего начать планирование", paragraphs: [
          "Пришлите ссылку на выбранный этап FWTQ и укажите, едете ли вы как участник или поддерживаете друзей. Отметьте обязательные встречи и время, к которому нужно быть на месте. Если в расписании есть резервный день, оставьте его свободным.",
          "По этим данным можно подобрать трансфер, решить, где удобнее ночевать, и оставить время на сборы. Даты этапа, регистрацию и условия доступа на площадку уточняйте у организаторов соревнований.",
        ] },
        { heading: "Если осталось два свободных дня", paragraphs: [
          "Если вам по пути в Каракол, можно взять за основу наши горнолыжные выходные. В субботу по программе катаемся на Ала-Тоо, в воскресенье — на базе Каракол. После катания отправляемся в обратный путь.",
          "Для выезда вне трасс в Жыргалан понадобится отдельный план с гидом. В заявке укажите, сколько человек хочет кататься и какой у каждого опыт на целине.",
        ] },
      ],
      ctaHeading: "Нужны трансфер и проживание в дни соревнований?",
      prompt: "Пришлите расписание и число участников. Обсудим логистику поездки. Регистрация на FWTQ оформляется отдельно у организаторов.",
      ctaLabel: "Обсудить поездку на FWTQ",
    },
    en: {
      title: "Planning a mountain trip around FWTQ in Kyrgyzstan",
      subtitle: "Start by confirming the venue and dates with the event organisers. We can help with travel arrangements and skiing on your free days.",
      photos: ["A skier descending a sunlit slope", "A snowboarder riding through fresh snow"],
      sections: [
        { heading: "What to check before booking a transfer", paragraphs: [
          "Send a link to the FWTQ event you have in mind and tell me whether you’re competing or supporting friends. Mark any compulsory meetings and the time you need to be on site. Keep any reserve days in the schedule free.",
          "With those details we can work out pickup times, where to stay and how long to allow for packing gear. Confirm event dates, registration and access to the venue with the organisers.",
        ] },
        { heading: "Two days free to ride?", paragraphs: [
          "If Karakol fits your travel plans, our ski weekend is one option. The itinerary pairs Saturday at Ala-Too with Sunday at Karakol Ski Resort before the return drive.",
          "For a freeride day in Jyrgalan, plan a separate outing with a guide. Include the number of riders and each person’s experience in fresh snow in your enquiry.",
        ] },
      ],
      ctaHeading: "Need transport and accommodation around the event?",
      prompt: "Share your schedule and group size so we can plan the travel. FWTQ registration is handled separately by the organisers.",
      ctaLabel: "Discuss travel around FWTQ",
    },
    it: {
      title: "Pianifica un viaggio di montagna intorno a FWTQ in Kirghizistan",
      subtitle: "Inizia confermando la sede e le date con gli organizzatori dell'evento. Possiamo aiutare con le modalità di viaggio e sciare nei vostri giorni liberi.",
      photos: ["Uno sciatore che scende su una pista illuminata", "Uno snowboarder che cavalca la neve fresca"],
      sections: [
        { heading: "Cosa controllare prima di prenotare un trasferimento", paragraphs: [
          "Invia un link all’evento FWTQ che hai in mente e dimmi se sei in competizione o a supporto degli amici. Segna qualsiasi riunione obbligatoria e il tempo necessario per essere in loco. Tenere qualsiasi giorno di riserva nel programma libero.",
          "Con quei dettagli possiamo elaborare i tempi di pick-up, dove rimanere e quanto tempo permettere di imballaggio. Conferma le date dell'evento, la registrazione e l'accesso alla sede con gli organizzatori.",
        ] },
        { heading: "Due giorni liberi di cavalcare?", paragraphs: [
          "Se Karakol si adatta ai tuoi piani di viaggio, il nostro weekend di sci è un'opzione. L'itinerario si abbina sabato ad Ala-Too con domenica al Karakol Ski Resort prima del ritorno.",
          "Per una giornata di freeride a Jyrgalan, pianificare un outing separato con una guida. Includere il numero di piloti e l'esperienza di ogni persona in neve fresca nella vostra richiesta.",
        ] },
      ],
      ctaHeading: "Hai bisogno di trasporto e alloggio per l'evento?",
      prompt: "Condividi il tuo programma e le dimensioni del gruppo in modo da poter pianificare il viaggio. La registrazione FWTQ viene gestita separatamente dagli organizzatori.",
      ctaLabel: "I discuti viaggiano intorno a FWTQ",
    },
  },
};

export function journeyIdea(journey: Journey, lang: Locale): Article | undefined {
  const copy = ideas[journey.slug];
  if (!copy) return;
  const { photos, prompt, ...article } = copy[lang];
  const galleryHeading = lang === "it" ? "Dall’archivio fotografico di Emil" : lang === "ru" ? "Из фотоархива Эмиля" : "From Emil’s photo archive";
  return {
    ...article,
    cardTitle: article.title,
    cardSubtitle: article.subtitle,
    heroAlt: photos[0],
    galleryHeading,
    ctaParagraphs: [prompt],
    photoAlbum: {
      heading: galleryHeading,
      images: journey.galleryImages.map((src, i) => ({ src, alt: { ru: copy.ru.photos[i], en: copy.en.photos[i], it: copy.en.photos[i] } })),
    },
  };
}

type Reading = { href: string } & Record<Locale, string>;
const lakes = { href: "/guides/kel-suu-kok-kiya", en: "Getting to Kel-Suu from Kok-Kiya", it: "Come arrivare a Kel-Suu da Kok-Kiya", ru: "Как добраться до Кёль-Суу из Кок-Кии" };
const skiing = { href: "/guides/karakol-jyrgalan-skiing", en: "Where to ride in Karakol and Jyrgalan", it: "Dove andare a Karakol e Jyrgalan", ru: "Где кататься в Караколе и Жыргалане" };
const routes = { href: "/guides/central-asia-itinerary", en: "Compare the 12-day and 25-day routes", it: "Confrontare le rotte di 12 giorni e 25 giorni", ru: "Сравнить маршруты на 12 и 25 дней" };
const winter = { href: "/winter-freeride", en: "Eight-day winter itinerary and prices", it: "Itinerario invernale di otto giorni e prezzi", ru: "Зимняя экспедиция на восемь дней и цены" };

export const journeyReading: Record<string, Reading[]> = {
  "12-days-kyrgyzstan": [lakes, routes, { href: "/guides/song-kul-lake", ru: "Как доехать до Сон-Куля", en: "Getting to Song-Kul", it: "Come arrivare a Song-Kul" }],
  "25-days-central-asia": [routes],
  "private-adventure-with-friends": [lakes, { href: "/guides/day-trips-from-bishkek", ru: "Куда поехать из Бишкека на день", en: "Day trips from Bishkek", it: "Gite di un giorno da Bishkek" },
    { href: "/tours/individual", en: "Six-day private tour and prices", it: "Tour privato di sei giorni e prezzi", ru: "Индивидуальный тур на шесть дней и цены" }],
  "4x4-adventure-with-friends": [
    { href: "/guides/kyrgyzstan-road-trip-cost", en: "An eight-day budget for four friends", it: "Un budget di otto giorni per quattro amici", ru: "Смета поездки на восемь дней для четверых" },
    { href: "/tours/highland-loop", en: "A ten-day private 4×4 tour with Emil", it: "Un tour privato di dieci giorni 4×4 con Emil", ru: "На внедорожнике с Эмилем на 10 дней" },
  ],
  "summer-festival-adventure": [
    { href: "/guides/issyk-kul-north-or-south", ru: "Какой берег Иссык-Куля выбрать", en: "Choosing a shore of Issyk-Kul", it: "Scegliere una riva di Issyk-Kul" },
    { href: "/journeys/birthday-in-kyrgyzstan", en: "A birthday by Issyk-Kul for 45 guests", it: "Un compleanno di Issyk-Kul per 45 ospiti", ru: "День рождения на Иссык-Куле для 45 гостей" },
    { href: "/journeys/colors-and-traditions", en: "Yurt stays and traditional games", it: "Yurt soggiorni e giochi tradizionali", ru: "Ночёвки в юртах и национальные игры" },
  ],
  "freeride-in-jyrgalan": [skiing, winter],
  "winter-adventures-kyrgyzstan": [winter, { href: "/tours/enilchek-winter-expedition", en: "A winter drive to Enilchek", it: "Un viaggio invernale a Enilchek", ru: "Зимняя поездка в Энильчек" }],
  "fwtq-kyrgyzstan": [skiing, { href: "/tours/ski-weekend-bishkek", en: "Ski weekend from Bishkek", it: "Weekend sci da Bishkek", ru: "Горнолыжные выходные из Бишкека" }],
};
