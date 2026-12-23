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
    fr: {
      title: "Sur la route des lacs du Kirghizistan entre amis",
      subtitle: "Donnez à vos amis une matinée gratuite. L’un veut monter, l’autre veut prendre une caméra jusqu’à la rive. Quel lac voulez-vous rester ?",
      photos: ["A 4×4 sur une piste de montagne", "Paysages montagneux au Kirghizistan"],
      sections: [
        { heading: "La première nuit à Son-Koul", paragraphs: [
          "Notre itinéraire privé de six jours est un point de départ utile. De Bichkek, la route traverse Kochkor et monte jusqu’à Son-Koul. Je garderais la soirée libre pour une promenade le long de la rive et le dîner dans une yourte.",
          "Si vous voulez monter, dites-le-moi avant de partir. Nous pouvons demander aux hôtes du camp des chevaux et choisir un point de rencontre avec des amis qui restent près de l’eau.",
        ] },
        { heading: "Quand un jour supplémentaire fait une différence", paragraphs: [
          "A Kok-Kiya, vous avez toujours le voyage à Kel-Suu devant vous. De notre camp il est environ cinq kilomètres par chemin. Certains amis pourraient marcher pendant que d’autres roulent. Acceptez une réunion au lac la veille.",
          "On va généralement à Naryn cet après-midi-là. Pour une journée complète au lac, je voudrais ajouter une deuxième nuit à Kok-Kiya. C’est comme ça que nous avons organisé ce voyage de Daniel d’Osh à Bichkek.",
        ] },
      ],
      ctaHeading: "Dans quel lac resteriez-vous plus longtemps ?",
      prompt: "Dites-moi votre taille de groupe, combien de jours vous avez et ce que chaque ami aimerait faire. Nous allons travailler où rester et ce que le voyage coûterait.",
      ctaLabel: "Planifiez un voyage dans les lacs",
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
    fr: {
      title: "Entre amis sur les hauts plateaux du Kirghizistan en 4×4",
      subtitle: "Seulement quelques pins séparent Son-Koul et Tash Rabat sur la carte. J’ai réservé une journée complète pour les lacets du col de MELS.",
      photos: ["A 4×4 traversant une rivière de montagne", "Des interrupteurs au-dessus d’une vallée fluviale au Kirghizistan"],
      sections: [
        { heading: "Une boucle de huit jours", paragraphs: [
          "De Bichkek, arrêtez-vous à la tour Burana et passez la première nuit à Chon-Kemin. Le lendemain, vous passerez par Kochkor et Kalmak-Ashuu Pass à Son-Koul. Le troisième soir, vous pourrez vous installer près du caravansérail en pierre à Tash Rabat.",
          "Pour Kel-Suu, I-D scindé le disque et la promenade sur deux jours. Séjournez à Kok-Kiya, visitez le lac le matin et partez pour Naryn après le déjeuner. Disposer les permis de frontière pour tout le monde à l’avance.",
        ] },
        { heading: "Avant de louer un véhicule", paragraphs: [
          "La location et le carburant sont partagés entre amis. Budget pour les lits, repas et promenades à cheval par personne. Énumérez le dépôt remboursable séparément afin que vous sachiez combien vous aurez besoin lorsque vous recueillez les clés.",
          "La route de Naryn à Issyk-Koul via Tosor Pass a besoin d’un conducteur expérimenté et d’un 4×4. Nous vérifierons l’accès avant le départ et recalculerons la distance et les arrêts de nuit si un détour est nécessaire.",
        ] },
      ],
      ctaHeading: "Quel serait le coût du disque ?",
      prompt: "Dites-moi le mois, combien d’amis viennent et qui voudrait conduire. Nous pouvons comparer les coûts de la conduite vous-même et de voyager avec un chauffeur-guide.",
      ctaLabel: "Estimez mon voyage 4×4",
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
    fr: {
      title: "KOLFEST et le camp Kyrgyzstan 360",
      subtitle: "KOLFEST est un festival international de musique et d’arts situé sur la rive sud du lac Issyk-Koul. Visitez la galerie ou essayez un atelier pendant la journée, puis allez sur les scènes pour la musique live et DJ sets après le coucher du soleil.",
      photos: ["Coucher de soleil sur le lac Issyk-Koul", "Campez parmi les rochers ocres près du Canyon de Skazka", "Des voyageurs d’Emil explorent le canyon de Skazka", "Un voyageur sur une crête au-dessus des falaises rouges d’un canyon"],
      sections: [
        { heading: "Apportez votre propre tente", paragraphs: [
          "Apportez votre tente, votre tapis de sol et votre sac de couchage. Vous pourrez louer un emplacement dans notre camp et passer le festival avec nous.",
        ] },
        { heading: "Séjournez dans une tente équipée", paragraphs: [
          "Voyagez léger. Votre séjour comprend une tente confortable, des matelas de camping épais, des sacs de couchage confortables, une table et des chaises.",
        ] },
      ],
      ctaHeading: "Envie de rejoindre notre camp ?",
      prompt: "Précisez combien vous serez, si vous apportez une tente et si vous souhaitez un transfert. Cette demande ne réserve pas de place.",
      ctaLabel: "Se renseigner sur le camp",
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
      title: "Cat skiing in Jyrgalan and Karakol",
      subtitle: "Before heading to Jyrgalan, I’d spend a day together on the pistes at Karakol. A few runs give the group a chance to find a pace that works for everyone.",
      photos: ["Skiers crossing a snowy mountain valley", "A snowboarder turning in fresh powder", ...freerideFieldPhotos.map(photo => photo.alt.en)],
      sections: [
        { heading: "What happens on a cat skiing day?", paragraphs: [
          "The first lift at Karakol Ski Resort takes you to marked runs. On a cat skiing day, you ride uphill in a tracked vehicle with your group and guide. You ski or snowboard down together through ungroomed snow.",
          "Before we set off, the guide checks everyone’s equipment and goes over how the group will travel and where to regroup. The guide chooses each descent for the conditions and the group. I’d leave the number of runs open.",
        ] },
        { heading: "Four days on snow", paragraphs: [
          "Our first day on snow is at Karakol Ski Resort. On day four we plan to head into Karakol Gorge for cat skiing. That’s a separate outing from the resort, so I confirm snowcat availability and the riding area with the local team first.",
          "On day five we head east to Jyrgalan for another planned snowcat day. Day six brings us back to the pistes at Ala-Too, with time for the hot springs afterwards. If you only have a weekend, I’d pick the two resorts.",
        ] },
        { heading: "What to tell your guide", paragraphs: [
          "Think of your last day off piste. What was the snow like? How long did you ride and where did you need a break? It helps to hear each person’s answer.",
          "We can plan a night in Karakol or Jyrgalan. The guide assesses the snow, weather and group experience before deciding whether to head out and which terrain to consider.",
          "Ask what the guide provides, what gear you need to bring or rent, and how the day changes if the snowcat can’t run. If some of you have only skied on groomed runs, tell me before booking so we can plan separate days.",
        ] },
      ],
      ctaHeading: "Would you like a day in Jyrgalan?",
      prompt: "Tell me your dates, who skis, who snowboards and how much time each person has spent off piste. We’ll check which snowcat days are possible.",
      ctaLabel: "Discuss a Jyrgalan trip",
    },
    fr: {
      title: "Le cat ski à Jyrgalan et à Karakol",
      subtitle: "Avant de partir à Jyrgalan, je vous propose de faire quelques descentes ensemble sur les pistes de Karakol. C’est le meilleur moyen de trouver un rythme qui convienne à tout le groupe.",
      photos: ["Des skieurs traversent une vallée enneigée", "Un snowboardeur en plein virage dans la poudreuse", ...freerideFieldPhotos.map(photo => photo.alt.fr)],
      sections: [
        { heading: "Comment se passe une journée de cat ski ?", paragraphs: [
          "En station à Karakol, vous prenez le télésiège pour rejoindre les pistes balisées. En cat ski, une dameuse transporte le groupe et son guide jusqu’au départ d’une descente en neige naturelle, à ski ou en snowboard.",
          "Avant le départ, le guide vérifie le matériel avec chacun et explique comment progresser en groupe et où se retrouver. Il choisit les pentes au fil de la journée. Je préfère donc laisser ouvert le nombre de descentes.",
        ] },
        { heading: "Quatre jours de glisse sur huit jours de voyage", paragraphs: [
          "Nous commençons en station à Karakol. Pour le quatrième jour du voyage, nous prévoyons une sortie en dameuse dans les gorges de Karakol. Je vérifie avec l’équipe locale la disponibilité de la machine et le secteur accessible.",
          "Le cinquième jour, direction l’est et la vallée de Jyrgalan pour une deuxième journée de cat ski si la neige et la visibilité le permettent. Le lendemain, place aux pistes d’Ala-Too puis aux sources chaudes. Si vous n’avez qu’un week-end, je vous conseille de privilégier les deux stations.",
        ] },
        { heading: "Ce que votre guide a besoin de savoir", paragraphs: [
          "Racontez-moi votre dernière sortie hors-piste. Comment était la neige ? Combien de temps avez-vous skié et quand avez-vous eu besoin de souffler ? J’aime avoir la réponse de chaque membre du groupe.",
          "Nous pouvons dormir à Karakol ou à Jyrgalan. Le guide décide du départ en fonction du manteau neigeux, de la météo et de l’expérience de chacun. Avant de réserver, demandez quel équipement est fourni, ce qu’il faut louer et quelle solution est prévue si la dameuse ne sort pas.",
        ] },
      ],
      ctaHeading: "Envie de skier à Jyrgalan ?",
      prompt: "Indiquez-moi vos dates, qui fait du ski ou du snowboard et l’expérience de chacun en hors-piste. Nous verrons quels jours prévoir pour le cat ski.",
      ctaLabel: "Préparer ma sortie avec Emil",
    },
    it: {
      title: "Catski a Jyrgalan e Karakol",
      subtitle: "Prima di partire per Jyrgalan, ti consiglio una giornata sulle piste di Karakol. Bastano poche discese insieme per trovare un ritmo che vada bene a tutti.",
      photos: ["Sciatori attraversano una valle innevata", "Uno snowboarder in curva sulla neve fresca", ...freerideFieldPhotos.map(photo => photo.alt.it)],
      sections: [
        { heading: "Come funziona il catski?", paragraphs: [
          "A Karakol prendi la seggiovia per raggiungere le piste battute. Con il catski sali in gatto delle nevi insieme alla guida e al resto del gruppo, poi scendi con gli sci o lo snowboard su neve non battuta.",
          "Prima di partire la guida controlla l’attrezzatura, spiega come muoversi in gruppo e indica i punti di ritrovo. Sceglie il pendio di volta in volta in base alle condizioni. Per questo preferisco lasciare aperto il numero di discese.",
        ] },
        { heading: "Quattro giornate sulla neve in otto giorni di viaggio", paragraphs: [
          "Cominciamo sulle piste di Karakol. Per il quarto giorno del viaggio è prevista un’uscita di catski nella gola di Karakol. Prima verifico con il gruppo locale la disponibilità del gatto delle nevi e la zona in cui si può sciare.",
          "Il quinto giorno ci spostiamo a est nella valle di Jyrgalan per una seconda uscita, se la neve e la visibilità lo consentono. Il giorno dopo torniamo in pista ad Ala-Too e chiudiamo la giornata alle terme. Se hai solo un weekend, ti consiglio i due comprensori.",
        ] },
        { heading: "Cosa raccontare alla guida", paragraphs: [
          "Ripensa all’ultima giornata di fuoripista. Com’era la neve? Quanto hai sciato e quando hai avuto bisogno di una pausa? Mi aiuta saperlo per ogni persona del gruppo.",
          "Possiamo dormire a Karakol o a Jyrgalan. La guida valuta neve, meteo ed esperienza di tutti prima di decidere se partire. Prima di prenotare, chiedi quale attrezzatura viene fornita, cosa devi noleggiare e come cambia il programma se il gatto delle nevi non può uscire.",
        ] },
      ],
      ctaHeading: "Ti piacerebbe provare il catski a Jyrgalan?",
      prompt: "Scrivimi le date, chi scia, chi usa lo snowboard e quanta esperienza avete in fuoripista. Verificheremo insieme le giornate disponibili.",
      ctaLabel: "Organizza l’uscita con Emil",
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
      subtitle: "You can share a winter trip with friends who ski. I’d start with a walk in the canyons, spend a morning on horseback near Karakol and set aside two nights in Karkyra if everyone wants to try snowmobiling.",
      photos: ["Snowy mountain panorama with a snowboard in the foreground", "Riders following a snow-covered forest trail", ...winterHorsebackPhotos.map(photo => photo.alt.en)],
      sections: [
        { heading: "Along the south shore of Issyk-Kul", paragraphs: [
          "On the drive from Bishkek to Karakol, take a detour into the Ak-Sai canyons. If photography is a priority, I’d pick one walk there and save some daylight for the red cliffs at Jeti-Oguz.",
          "Stay in Karakol and decide who wants to go up to the ski resort the next morning and who wants to explore town. Agree on a pickup time and place for each group with the driver.",
        ] },
        { heading: "A day everyone can share", paragraphs: [
          "In Karakol Gorge, we can arrange a guided horse ride. Tell me if you’ve never ridden before and how long you’d feel comfortable in the saddle. You could meet the skiers back in town for dinner.",
          "For a day together, save the ride for the morning after everyone has finished skiing. That way you can set off together without trying to match a lift closing time.",
        ] },
        { heading: "Snowmobiling and a yurt stay in Karkyra", paragraphs: [
          "When friends want a day together away from the ski lifts, I suggest Karkyra Valley. Stay in a heated yurt in Chaarkuduk Gorge and keep the day between arrival and departure free. That leaves time to ride, walk or just enjoy the snow around camp.",
          "Before we settle on dates, tell me who wants to drive and who would prefer to ride as a passenger. I’ll check what the camp can offer, how long you’ll spend on the snowmobile and what happens if the weather changes. I’ll also confirm whether the quote includes the ride.",
        ] },
        { heading: "Which winter road trip would you pick?", paragraphs: [
          "Pick Enilchek for the old mining settlement and a chance to soak in hot springs, with both nights in Karakol. Pick Kel-Suu for the drive across the high plateau from Naryn. In winter the lake can look very different from the blue water in summer photos.",
          "Both trips take three days from Bishkek and require a border permit. Allow at least two weeks for arrangements. I’ll confirm road conditions before we go.",
        ] },
      ],
      ctaHeading: "How would you spend a winter day?",
      prompt: "Tell me your dates and which activities you’d like to share, from horse riding in Karakol to a snowmobile trip in Karkyra.",
      ctaLabel: "Plan a winter route",
    },
    fr: {
      title: "Le Kirghizistan en hiver sans skier",
      subtitle: "Vous partez avec des amis qui skient ? Je commencerais par les canyons de l’Issyk-Koul, puis une matinée à cheval près de Karakol. Si tout le monde veut essayer la motoneige, gardez deux nuits pour Karkyra.",
      photos: ["Montagnes enneigées avec un snowboard au premier plan", "Des cavaliers sur un sentier forestier enneigé", ...winterHorsebackPhotos.map(photo => photo.alt.fr)],
      sections: [
        { heading: "Sur la rive sud de l’Issyk-Koul", paragraphs: [
          "Sur la route de Bichkek à Karakol, faites un détour par les canyons d’Ak-Sai. Si vous aimez la photo, limitez-vous à une balade pour arriver devant les falaises rouges de Jeti-Oguz avant la tombée du jour.",
          "Le soir à Karakol, convenez avec le chauffeur des horaires de chacun pour le lendemain. Les uns peuvent monter en station pendant que les autres découvrent la ville.",
        ] },
        { heading: "Une matinée à cheval dans les gorges de Karakol", paragraphs: [
          "Nous pouvons organiser une balade avec un guide. Si vous montez pour la première fois, dites-le-moi et précisez combien de temps vous aimeriez passer en selle. Vous pourrez retrouver les skieurs en ville pour dîner.",
          "Pour profiter de la balade ensemble, je la réserverais plutôt le lendemain de votre dernière journée de ski.",
        ] },
        { heading: "Motoneige et nuits en yourte à Karkyra", paragraphs: [
          "Pour passer une journée ensemble loin des pistes, je vous conseille la vallée de Karkyra. Passez deux nuits dans une yourte chauffée dans les gorges de Chaarkuduk. Entre les deux trajets, prenez le temps de faire une sortie en motoneige ou de vous promener autour du camp.",
          "Avant de fixer les dates, dites-moi qui souhaite conduire et qui préfère être passager. Je demanderai au camp quelles formules sont possibles, combien de temps dure la balade, si elle est comprise dans le devis et ce qui est prévu en cas de mauvais temps.",
        ] },
        { heading: "Enilchek ou le lac Kel-Suu en 4×4 ?", paragraphs: [
          "Choisissez Enilchek pour découvrir l’ancien village minier et, si les conditions le permettent, vous baigner dans les sources chaudes. Vous dormirez deux nuits à Karakol. Pour traverser les hauts plateaux depuis Naryn, prenez la direction de Kel-Suu. En hiver, le lac change complètement d’aspect.",
          "Les deux circuits durent trois jours au départ de Bichkek. Prévoyez au moins deux semaines pour organiser le voyage et obtenir le permis d’accès à la zone frontalière. Je vérifierai l’état des routes avant le départ.",
        ] },
      ],
      ctaHeading: "Qu’aimeriez-vous faire ensemble cet hiver ?",
      prompt: "Envoyez-moi vos dates et vos envies, d’une matinée à cheval près de Karakol à une sortie en motoneige à Karkyra.",
      ctaLabel: "Préparer mon séjour avec Emil",
    },
    it: {
      title: "Il Kirghizistan in inverno per chi non scia",
      subtitle: "Viaggi con amici che sciano? Comincerei con una passeggiata nei canyon dell’Issyk-Kul e una mattina a cavallo vicino a Karakol. Se vi va di provare la motoslitta insieme, tenete da parte due notti per Karkyra.",
      photos: ["Panorama innevato con uno snowboard in primo piano", "Cavalieri su un sentiero innevato nel bosco", ...winterHorsebackPhotos.map(photo => photo.alt.it)],
      sections: [
        { heading: "Lungo la sponda sud dell’Issyk-Kul", paragraphs: [
          "Sulla strada da Bishkek a Karakol fai una deviazione per i canyon di Ak-Sai. Se ami fotografare, scegli una sola passeggiata nei canyon per arrivare alle rocce rosse di Jeti-Oguz quando c’è ancora luce.",
          "La sera a Karakol concordate con l’autista gli orari e i punti di ritrovo per il giorno dopo. Così chi vuole può salire sulle piste mentre gli altri visitano la città.",
        ] },
        { heading: "Una mattina a cavallo nella gola di Karakol", paragraphs: [
          "Possiamo organizzare una passeggiata con una guida. Se è la tua prima volta a cavallo, dimmi quanto tempo vorresti stare in sella. La sera puoi ritrovare gli amici che hanno sciato per cenare in città.",
          "Se volete andare a cavallo tutti insieme, vi consiglio la mattina successiva all’ultima giornata sugli sci.",
        ] },
        { heading: "Motoslitta e notti in yurta a Karkyra", paragraphs: [
          "Per una giornata insieme lontano dalle piste, ti consiglio la valle di Karkyra. Dormi due notti in una yurta riscaldata nella gola di Chaarkuduk. Tra l’arrivo e la partenza avrai un giorno intero per un giro in motoslitta o una passeggiata nei dintorni del campo.",
          "Prima di scegliere le date, dimmi chi vorrebbe guidare e chi preferirebbe fare il passeggero. Verificherò con il campo le opzioni, la durata del giro, se è incluso nel preventivo e cosa succede in caso di maltempo.",
        ] },
        { heading: "Meglio Enilchek o il lago Kel-Suu in fuoristrada?", paragraphs: [
          "Scegli Enilchek se vuoi visitare il vecchio villaggio minerario e, se le condizioni lo permettono, fare un bagno alle sorgenti termali. Passerai due notti a Karakol. Se preferisci attraversare gli altopiani da Naryn, punta al lago Kel-Suu. In inverno il paesaggio è molto diverso dalle foto estive.",
          "Entrambi i viaggi durano tre giorni con partenza da Bishkek. Calcola almeno due settimane per organizzare il viaggio e ottenere il permesso per la zona di confine. Controllerò le condizioni delle strade prima di partire.",
        ] },
      ],
      ctaHeading: "Come vorreste trascorrere una giornata insieme?",
      prompt: "Scrivimi le date e cosa vi piacerebbe fare, dalla passeggiata a cavallo vicino a Karakol all’escursione in motoslitta a Karkyra.",
      ctaLabel: "Pianifica il viaggio con Emil",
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
    fr: {
      title: "Organiser son séjour en montagne autour du FWTQ au Kirghizistan",
      subtitle: "Commencez par confirmer le lieu et les dates avec les organisateurs de l’événement. Nous pouvons vous aider dans vos voyages et le ski pendant vos journées gratuites.",
      photos: ["Un skieur descendant une pente ensoleillée", "Un snowboarder à travers la neige fraîche"],
      sections: [
        { heading: "Que vérifier avant de réserver un transfert", paragraphs: [
          "Envoyez un lien vers l’événement FWTQ que vous avez à l’esprit et dites-moi si vous êtes en compétition ou soutien d’amis. Notez toute réunion obligatoire et le temps que vous devez être sur place. Gardez les jours de réserve dans le programme libre.",
          "Avec ces détails, nous pouvons travailler sur les heures de ramassage, où rester et combien de temps pour permettre l’emballage. Confirmer les dates de l’événement, l’inscription et l’accès au lieu avec les organisateurs.",
        ] },
        { heading: "Deux jours libres pour monter ?", paragraphs: [
          "Si Karakol correspond à vos plans de voyage, notre week-end de ski est une option. L’itinéraire est en couple samedi à Ala-Too avec dimanche à la station de ski Karakol avant la route de retour.",
          "Pour une journée de freeride à Jyrgalan, prévoyez une sortie séparée avec un guide. Inclure le nombre de coureurs et chaque personne expérience dans la neige fraîche dans votre demande.",
        ] },
      ],
      ctaHeading: "Besoin de transport et d’hébergement autour de l’événement ?",
      prompt: "Partagez votre horaire et la taille du groupe afin que nous puissions planifier le voyage. L’enregistrement FWTQ est géré séparément par les organisateurs.",
      ctaLabel: "Discutez des voyages autour de FWTQ",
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
  const galleryHeading = lang === "fr" ? "Les photos d’Emil" : lang === "it" ? "Dall’archivio fotografico di Emil" : lang === "ru" ? "Из фотоархива Эмиля" : "From Emil’s photo archive";
  return {
    ...article,
    cardTitle: article.title,
    cardSubtitle: article.subtitle,
    heroAlt: photos[0],
    galleryHeading,
    ctaParagraphs: [prompt],
    photoAlbum: {
      heading: galleryHeading,
      images: journey.galleryImages.map((src, i) => ({ src, alt: { ru: copy.ru.photos[i], en: copy.en.photos[i], fr: copy.fr.photos[i] ?? copy.en.photos[i], it: copy.it.photos[i] ?? copy.en.photos[i] } })),
    },
  };
}

type Reading = { href: string } & Record<Locale, string>;
const lakes = { href: "/guides/kel-suu-kok-kiya", en: "Getting to Kel-Suu from Kok-Kiya", fr: "Aller à Kel-Suu de Kok-Kiya", it: "Come arrivare a Kel-Suu da Kok-Kiya", ru: "Как добраться до Кёль-Суу из Кок-Кии" };
const skiing = { href: "/guides/karakol-jyrgalan-skiing", en: "Where to ride in Karakol and Jyrgalan", fr: "Où skier à Karakol et à Jyrgalan", it: "Dove sciare a Karakol e Jyrgalan", ru: "Где кататься в Караколе и Жыргалане" };
const routes = { href: "/guides/central-asia-itinerary", en: "Compare the 12-day and 25-day routes", fr: "Comparez les itinéraires de 12 jours et de 25 jours", it: "Confrontare le rotte di 12 giorni e 25 giorni", ru: "Сравнить маршруты на 12 и 25 дней" };
const winter = { href: "/winter-freeride", en: "Eight-day winter itinerary and prices", fr: "Circuit de huit jours en hiver et tarifs", it: "Viaggio di otto giorni sulla neve e prezzi", ru: "Зимняя экспедиция на восемь дней и цены" };

export const journeyReading: Record<string, Reading[]> = {
  "12-days-kyrgyzstan": [lakes, routes, { href: "/guides/song-kul-lake", ru: "Как доехать до Сон-Куля", en: "Getting to Song-Kul", fr: "Aller à Son-Koul", it: "Come arrivare a Song-Kul" }],
  "25-days-central-asia": [routes],
  "private-adventure-with-friends": [lakes, { href: "/guides/day-trips-from-bishkek", ru: "Куда поехать из Бишкека на день", en: "Day trips from Bishkek", fr: "Excursions d’une journée de Bichkek", it: "Gite di un giorno da Bishkek" },
    { href: "/tours/individual", en: "Six-day private tour and prices", fr: "Circuit privé de six jours et prix", it: "Tour privato di sei giorni e prezzi", ru: "Индивидуальный тур на шесть дней и цены" }],
  "4x4-adventure-with-friends": [
    { href: "/guides/kyrgyzstan-road-trip-cost", en: "An eight-day budget for four friends", fr: "Un budget de huit jours pour quatre amis", it: "Un budget di otto giorni per quattro amici", ru: "Смета поездки на восемь дней для четверых" },
    { href: "/tours/highland-loop", en: "A ten-day private 4×4 tour with Emil", fr: "Dix jours en 4×4 avec Emil en circuit privé", it: "Un tour privato di dieci giorni 4×4 con Emil", ru: "На внедорожнике с Эмилем на 10 дней" },
  ],
  "summer-festival-adventure": [
    { href: "/guides/issyk-kul-north-or-south", ru: "Какой берег Иссык-Куля выбрать", en: "Choosing a shore of Issyk-Kul", fr: "Choisir une rive d’Issyk-Koul", it: "Scegliere una riva di Issyk-Kul" },
    { href: "/journeys/birthday-in-kyrgyzstan", en: "A birthday by Issyk-Kul for 45 guests", fr: "Un anniversaire par Issyk-Koul pour 45 invités", it: "Un compleanno di Issyk-Kul per 45 ospiti", ru: "День рождения на Иссык-Куле для 45 гостей" },
    { href: "/journeys/colors-and-traditions", en: "Yurt stays and traditional games", fr: "Séjours en yurt et jeux traditionnels", it: "Yurt soggiorni e giochi tradizionali", ru: "Ночёвки в юртах и национальные игры" },
  ],
  "freeride-in-jyrgalan": [skiing, winter],
  "winter-adventures-kyrgyzstan": [winter, { href: "/tours/enilchek-winter-expedition", en: "A winter drive to Enilchek", fr: "Enilchek en 4×4 en hiver", it: "A Enilchek in fuoristrada in inverno", ru: "Зимняя поездка в Энильчек" }],
  "fwtq-kyrgyzstan": [skiing, { href: "/tours/ski-weekend-bishkek", en: "Ski weekend from Bishkek", fr: "Week-end de ski au départ de Bichkek", it: "Weekend sci da Bishkek", ru: "Горнолыжные выходные из Бишкека" }],
};
