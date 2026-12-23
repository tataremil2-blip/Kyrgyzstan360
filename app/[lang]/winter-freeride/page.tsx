import BackButton from "../BackButton";
import Messengers from "../Messengers";
import TripCallout from "@/app/[lang]/TripCallout";
import ReadingLinks from "../guides/ReadingLinks";
import TourPaymentNote from "../TourPaymentNote";
import SiteMark from "@/app/[lang]/SiteMark";
import TourRouteMap from "../TourRouteMap";
import {getTourRoute} from "@/lib/trip-pdf/tour-routes";
import { metadataFor } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "@/app/LocalizedLink";
import LanguageSwitcher from "@/app/LanguageSwitcher";
import HomeNavLinks from "@/app/[lang]/HomeNavLinks";
import MobileNav from "@/app/[lang]/MobileNav";
import { isLocale } from "@/lib/i18n";
import { freerideFieldPhotos, type JourneyArticleImage } from "@/lib/journeys";
import { winterClips } from "@/lib/field-clips";
import FieldClips from "../FieldClips";
import JourneyPhotoAlbum from "../journeys/[slug]/JourneyPhotoAlbum";
import WinterMedia from "./WinterMedia";
import "../phase4-home.css";
import "./winter-tour.css";

const photoAlbum: JourneyArticleImage[] = [
  ...freerideFieldPhotos,
  {
    src: "/winter/expedition/snowboard-group.jpg",
    alt: { en: "Snowboarders preparing for a descent in the Kyrgyz mountains", fr: "Snowboarders se préparant à une descente dans les montagnes kirghizes", it: "Snowboarders che si preparano per una discesa sulle montagne di Kyrgyz", ru: "Сноубордисты готовятся к спуску в горах Кыргызстана" },
  },
  {
    src: "/winter/expedition/snowboarders-slope.jpg",
    alt: { en: "Riders gathering on a snowy slope", fr: "Les cavaliers se rassemblent sur une pente enneigée", it: "Riders che si riuniscono su una pendenza nevosa", ru: "Участники экспедиции на заснеженном склоне" },
  },
  {
    src: "/winter/expedition/powder-rider.jpg",
    alt: { en: "Snowboarder riding fresh powder", fr: "Snowboarder en poudre fraîche", it: "Snowboarder in polvere fresca", ru: "Сноубордист спускается по свежему снегу" },
  },
  {
    src: "/winter/expedition/group-ski-tour.jpg",
    alt: { en: "Skiers crossing a wide winter basin", fr: "Skieurs traversant un vaste bassin hivernal", it: "Sciatori che attraversano un ampio bacino invernale", ru: "Лыжники пересекают заснеженную горную долину" },
  },
  {
    src: "/winter/expedition/ski-descent.jpg",
    alt: { en: "Skier carving through a bright mountain slope", fr: "Skieur à travers une pente de montagne lumineuse", it: "Intaglio sciistico attraverso un luminoso pendio di montagna", ru: "Лыжник спускается по солнечному горному склону" },
  },
  {
    src: "/winter/expedition/winter-panorama.jpg",
    alt: { en: "Snowy mountain panorama with a snowboard in the foreground", fr: "Panorama montagneux enneigé avec un snowboard au premier plan", it: "Panorama di montagna innevato con uno snowboard in primo piano", ru: "Зимняя панорама гор со сноубордом на переднем плане" },
  },
  {
    src: "/field/snowmobile.webp",
    alt: { en: "Two snowmobiles approach through low cloud in Jyrgalan", fr: "Deux motoneiges approchent à travers un nuage bas à Jyrgalan", it: "Due motoslitte si avvicinano attraverso la bassa nuvola in Jyrgalan", ru: "Два снегохода выезжают из тумана в Жыргалане" },
  },
  {
    src: "/winter/expedition/snowboards-by-lake.jpg",
    alt: { en: "Snowboards resting beside a frozen mountain lake", fr: "Snowboards se reposant à côté d’un lac de montagne gelé", it: "Snowboards che si riposano accanto a un lago di montagna congelato", ru: "Сноуборды на фоне замёрзшего горного озера" },
  },
  {
    src: "/winter/expedition/winter-lake-walk.jpg",
    alt: { en: "A winter walk beside Issyk-Kul with the mountains beyond", fr: "Une promenade hivernale à côté d’Issyk-Koul avec les montagnes au-delà", it: "Una passeggiata invernale accanto a Issyk-Kul con le montagne oltre", ru: "Зимняя прогулка у Иссык-Куля на фоне гор" },
  },
  {
    src: "/winter/expedition/chairlift-snow.jpg",
    alt: { en: "Chairlift rising through a snowy mountain forest", fr: "Chariot de chaise montant dans une forêt de montagne enneigée", it: "Seggiovia che sale attraverso una foresta di montagna innevata", ru: "Подъёмник проходит через заснеженный горный лес" },
  },
  {
    src: "/winter/expedition/chairlift-riders.jpg",
    alt: { en: "Riders on a chairlift above the winter forest", fr: "Des cavaliers sur un télésiège au-dessus de la forêt d’hiver", it: "Riders su una seggiovia sopra la foresta invernale", ru: "Участники экспедиции на подъёмнике над зимним лесом" },
  },
  {
    src: "/winter/expedition/snowy-forest.jpg",
    alt: { en: "Snow-covered fir trees in the mountains", fr: "Des sapins enneigés dans les montagnes", it: "Abeti coperti di neve in montagna", ru: "Заснеженные ели в горах" },
  },
  {
    src: "/winter/expedition/horseback-trail.jpg",
    alt: { en: "Horseback riders following a snowy forest trail", fr: "Des cavaliers à cheval suivant un sentier forestier enneigé", it: "I cavalieri di cavallo seguendo un sentiero bosco innevato", ru: "Всадники идут по заснеженной лесной тропе" },
  },
  {
    src: "/winter/expedition/horseback-ridge.jpg",
    alt: { en: "A horseback ride through a snowy valley", fr: "Une balade à cheval dans une vallée enneigée", it: "Un giro a cavallo attraverso una valle innevata", ru: "Конная прогулка по заснеженной долине" },
  },
  {
    src: "/winter/expedition/horseback-forest.jpg",
    alt: { en: "Horseback riders in a winter forest", fr: "Cavaliers dans une forêt d’hiver", it: "I cavalieri di cavallo in una foresta invernale", ru: "Всадники в зимнем лесу" },
  },
  {
    src: "/winter/expedition/snowmobile-crossing.jpg",
    alt: { en: "A snowmobile crossing an open winter basin", fr: "Une motoneige traversant un bassin d’hiver ouvert", it: "Una motoslitta che attraversa un bacino d'inverno aperto", ru: "Снегоход пересекает открытую зимнюю долину" },
  },
  {
    src: "/winter/expedition/powder-descent.jpg",
    alt: { en: "A rider descending a powder-covered slope", fr: "Un cavalier descendant une pente recouverte de poudre", it: "Un cavaliere che scende su una pendenza ricoperta di polvere", ru: "Участник спускается по заснеженному склону" },
  },
];
const videos = [
  { title: "Winter freeride in Kyrgyzstan", id: "CMJK4tQrscI" },
  { title: "Kyrgyzstan winter riding", id: "fc2AbHvf9TM" },
];
const itinerary = {
  en: [
    ["Day 1 — Arrival in Bishkek", [
      "Meet your guide at Manas International Airport and settle into your hotel in Bishkek. If your flight arrives late at night, we’ll arrange a room so you can rest.",
      "We’ll go over the week together and check the equipment you’ve brought for the resort and freeride days.",
    ], "Overnight: Bishkek."],
    ["Day 2 — The south shore of Issyk-Kul", [
      "We leave Bishkek for Karakol along the southern shore of Lake Issyk-Kul. We’ll stop to explore the Ak-Sai Canyons and see the red cliffs of Jeti-Oguz Gorge before reaching Karakol in the evening.",
    ], "Overnight: Karakol."],
    ["Day 3 — Karakol Ski Resort", [
      "The ski base is about 7 km from town. We take the chairlifts and start on groomed runs among the spruce trees. A few laps together help your guide see how everyone handles changes in slope and snow.",
      "We may try a short off-piste section if the group is ready and conditions allow. We save the planned snowcat ascents for the next two days.",
    ], "Overnight: Karakol."],
    ["Day 4 — Freeriding in Karakol Gorge", [
      "We head into Karakol Gorge for our first planned day of cat skiing. Your guide checks the weather, visibility and avalanche conditions before choosing terrain that suits the whole group.",
      "The starting point and number of descents can change with the snow. We return to Karakol for the night.",
    ], "Overnight: Karakol."],
    ["Day 5 — Cat skiing in Jyrgalan", [
      "We head east to Jyrgalan Valley. After a briefing and equipment check, we plan to ride up in the snowcat and ski or snowboard down with our guide.",
      "Depending on visibility and snow stability, we may ride open slopes or pick a line through the trees. On some days the last run takes us all the way back to the village.",
    ], "Overnight: Karakol or Jyrgalan, depending on logistics."],
    ["Day 6 — Ala-Too Resort and hot springs", [
      "We return to the lifts at Ala-Too Resort near Jyrgalan. We’ll choose from the groomed runs open that morning, then soak in hot springs before heading back to Karakol.",
    ], "Overnight: Karakol."],
    ["Day 7 — Horseback ride and eagle hunting demonstration", [
      "We return to Karakol Gorge on horseback for a guided ride through the winter landscape.",
      "Later, we’ll meet the berkutchi, traditional Kyrgyz eagle hunters, and watch a demonstration included in the tour price. We drive back to Bishkek for our last night.",
    ], "Overnight: Bishkek."],
    ["Day 8 — Bishkek and departure", [
      "If your flight time allows, we’ll take a short tour of Bishkek before your transfer to Manas International Airport.",
    ], ""],
  ],
  fr: [
    ["Jour 1 — Bienvenue au Kirghizistan", ["Rendez-vous à l’aéroport international Manas pour y rencontrer votre guide local et transfert à Bichkek.", "Vérifiez dans votre hôtel, détendez-vous après votre vol, et découvrez votre guide.", "Si vous arrivez tard dans la nuit, nous vous proposons un hébergement pour vous reposer avant le début de l’aventure.", "Nous discuterons de l’itinéraire, vérifierons l’équipement et nous préparerons les prochains jours de conduite."], "Nuitée : Bichkek."],
    ["Jour 2 — Bichkek, Ak-Sai Canyons, Jeti-Oguz et Karakol", ["Le matin, nous commençons notre voyage vers le lac Issyk-Koul.", "Le long de la rive sud, nous explorerons les fascinants canyons Ak-Sai et profiterons des paysages hivernaux spectaculaires du Kirghizistan.", "Nous visiterons également la célèbre gorge Jeti-Oguz, connue pour ses impressionnantes formations de roches rouges.", "Le soir, nous atteindrons Karakol et nous verrons dans notre logement."], "Nuitée : Karakol."],
    ["Jour 3 — Station de ski Karakol", ["Notre première journée complète de ski et de snowboard.", "Nous commencerons sur les pistes de ski soignées de Karakol Resort, nous nous échaufferons et évaluerons le niveau de conduite de chacun.", "Nous explorerons les pistes appropriées et, si les conditions et les compétences le permettent, vous présenterons un terrain accessible hors piste.", "Cette journée nous aide à nous préparer aux aventures freerides qui nous attendent."], "Nuitée : Karakol."],
    ["Jour 4 — Freeride dans la gorge de Karakol", ["Aujourd’hui, nous nous dirigeons vers les montagnes pour notre première journée dédiée au freeride.", "Entouré par les sommets spectaculaires du Tian Shan, Karakol Gorge offre des possibilités de randonnées en arrière-pays passionnantes.", "Notre itinéraire dépendra de la capacité du groupe, des conditions de neige, du temps et de l’évaluation de la sécurité des avalanches.", "Après une journée passionnante dans les montagnes, nous reviendrons pour un repos bien mérité."], "Nuitée : Karakol."],
    ["Jour 5 — Freeride à Jyrgalan", ["Aujourd’hui, nous découvrirons la vallée de Jyrgalan, l’une des destinations de montagne hivernales bien connues du Kirghizistan.", "Attendez-vous à des paysages spectaculaires et à une autre journée d’exploration freeride.", "Les emplacements et les itinéraires seront choisis en fonction des conditions météorologiques, de la stabilité de la neige et des conditions de sécurité."], "Nuitée : Karakol ou Jyrgalan, selon la logistique."],
    ["Jour 6 — Ala-Too Resort & Hot Springs", ["Après deux jours de freeride, nous reviendrons au ski de station et au snowboard.", "Nous passerons la journée à explorer les pistes damées de la station Ala-Too et à profiter des paysages montagneux environnants.", "Après avoir roulé, nous nous détendrons dans les sources thermales."], "Nuitée : Karakol."],
    ["Jour 7 — Équitation, spectacle de chasse à l’aigle et retour à Bichkek", ["Aujourd’hui, nous allons échanger skis et snowboards contre chevaux!", "Profitez d’une promenade à cheval guidée à travers le paysage hivernal de la gorge de Karakol.", "C’est une façon merveilleuse de découvrir les montagnes d’un point de vue différent et de découvrir une partie importante de la culture kirghize.", "Plus tard, découvrez un spectacle traditionnel de chasse à l’aigle et apprenez les anciennes compétences des chasseurs d’aigle kirghizes, connus sous le nom de berkutchi.", "Le spectacle de chasse Eagle est déjà inclus dans votre prix de visite sans frais supplémentaires.", "Après le programme, nous retournerons à Bichkek."], "Nuitée : Bichkek."],
    ["Jour 8 — Bichkek et départ", ["Si votre horaire de vol le permet, nous profiterons d’une courte visite touristique de Bichkek.", "Ensuite, nous vous transférerons à l’aéroport international de Manas.", "Le calendrier du dernier jour dépend de votre heure de vol."], ""],
  ],
  it: [
    ["Giorno 1 — Benvenuti in Kirghizistan", ["Incontra la tua guida locale all'Aeroporto Internazionale di Manas e trasferisciti a Bishkek.", "Controllate il vostro hotel, rilassatevi dopo il vostro volo e conoscete la vostra guida.", "Se arrivate tardi la notte, organizzeremo un alloggio in modo da poter riposare prima che l'avventura inizi.", "Discuteremo dell'itinerario, controlliamo le attrezzature e ci prepareremo per i prossimi giorni di guida."], "Pernottamento: Bishkek."],
    ["Giorno 2 — Bishkek, Ak-Sai Canyons, Jeti-Oguz e Karakol", ["La mattina, iniziamo il nostro viaggio verso il lago Issyk-Kul.", "Lungo la riva meridionale, esploreremo le affascinanti Canyon Ak-Sai e godremo dei paesaggi invernali del Kirghizistan.", "Visiteremo anche la famosa Gola di Jeti-Oguz, nota per le sue impressionanti formazioni di roccia rossa.", "Di sera, raggiungeremo Karakol e controlliamo il nostro alloggio."], "Pernottamento: Karakol."],
    ["Giorno 3 — Karakol Ski Resort", ["La nostra prima giornata di sci e snowboard.", "Partiremo sulle piste curate del Karakol Ski Resort, riscaldarci e valutare il livello di guida di tutti.", "Esploreremo piste adatte e, se le condizioni e le competenze permettono, vi introdurrà a terreno di fuoripista accessibile.", "Questo giorno ci aiuta a prepararci per le avventure freeride avanti."], "Pernottamento: Karakol."],
    ["Giorno 4 — Liberarsi della gola di Karakol", ["Oggi, ci dirigiamo in montagna per la nostra prima giornata dedicata al freeride.", "Circondato dalle spettacolari vette del Tian Shan, Karakol Gorge offre opportunità per l'equitazione di backcountry emozionante.", "Il nostro percorso dipenderà dalla capacità del gruppo, dalle condizioni di neve, dal tempo e dalla valutazione della sicurezza delle valanghe.", "Dopo una giornata emozionante in montagna, torneremo per un po' di riposo ben tenuto."], "Pernottamento: Karakol."],
    ["Giorno 5 — Liberazione in Jyrgalan", ["Oggi scopriremo la valle di Jyrgalan, una delle famose destinazioni invernali del Kirghizistan.", "Aspettatevi paesaggi spettacolari e un altro giorno di esplorazione freeride.", "Le posizioni e le rotte di equitazione saranno selezionate in base alle condizioni meteo, alla stabilità della neve e alla sicurezza."], "Pernottamento: Karakol o Jyrgalan, a seconda della logistica."],
    ["Giorno 6 — Ala-Too Resort & Hot Springs", ["Dopo due giorni di freeriding, torneremo allo sci di resort e allo snowboard.", "Passeremo la giornata esplorando le piste curate del Ala-Too Resort e godendo del paesaggio montano circostante.", "Dopo aver cavalcato, ci rilasseremo in sorgenti calde."], "Pernottamento: Karakol."],
    ["Giorno 7 — Equitazione di cavallo, Caccia di Aquila Mostra & Torna a Bishkek", ["Oggi, scambiamo sci e snowboard per cavalli!", "Godetevi una passeggiata guidata a cavallo attraverso il paesaggio invernale di Karakol Gorge.", "E' un modo meraviglioso per vivere le montagne da una prospettiva diversa e scoprire una parte importante della cultura di Kyrgyz.", "Successivamente, sperimentare un tradizionale Eagle Hunting Show e conoscere le antiche abilità dei cacciatori di aquile Kyrgyz, conosciuto come berkutchi.", "Il Eagle Hunting Show è già incluso nel prezzo del tour senza alcun costo aggiuntivo.", "Dopo il programma, torneremo a Bishkek."], "Pernottamento: Bishkek."],
    ["Giorno 8 — Bishkek & partenza", ["Se il vostro programma di volo permette, ci godremo un breve tour turistico di Bishkek.", "Dopo, ti trasferiremo all'aeroporto internazionale di Manas.", "L'orario finale dipende dall'orario del volo."], ""],
  ],
  ru: [
    ["День 1. Добро пожаловать в Кыргызстан", ["Встреча в международном аэропорту Манас и трансфер в Бишкек.", "Заселение в отель, отдых после перелёта и знакомство с гидом. Если вы прилетаете ночью, организуем размещение и отдых перед началом путешествия.", "Обсуждаем программу предстоящей экспедиции, проверяем снаряжение и готовимся к катанию."], "Ночёвка: Бишкек."],
    ["День 2. Бишкек — Ак-Сай — Джеты-Огуз — Каракол", ["Утром отправляемся на восток Кыргызстана, в сторону Иссык-Куля.", "По дороге посетим живописные каньоны Ак-Сай, полюбуемся зимними пейзажами южного побережья озера и заедем в знаменитое ущелье Джеты-Огуз с его красными скалами.", "К вечеру прибываем в Каракол и размещаемся в отеле или гостевом доме."], "Ночёвка: Каракол."],
    ["День 3. Горнолыжная база Каракол", ["Первый полноценный день катания.", "Начинаем с подготовленных трасс горнолыжной базы Каракол, разминаемся и оцениваем уровень катания каждого участника.", "Изучаем трассы, подбираем подходящий темп и, если позволяют подготовка группы и снежные условия, знакомимся с доступными зонами внетрассового катания.", "Это день адаптации перед настоящим горным фрирайдом."], "Ночёвка: Каракол."],
    ["День 4. Фрирайд в Каракольском ущелье", ["Отправляемся в горы на первый полноценный день фрирайда.", "Каракольское ущелье окружено величественными вершинами Тянь-Шаня и предлагает интересные возможности для внетрассового катания.", "Конкретные линии спусков выбираются с учётом уровня группы, снежных условий, погоды и оценки лавинной обстановки.", "Вечером возвращаемся на отдых."], "Ночёвка: Каракол."],
    ["День 5. Фрирайд в Жыргалане", ["Сегодня нас ждёт долина Жыргалан — один из известных районов зимних горных приключений в Кыргызстане.", "Новые склоны, снежные пейзажи и второй день организованного фрирайда.", "Выбор района катания и маршрутов зависит от состояния снега, погоды и условий безопасности."], "Ночёвка: Каракол или Жыргалан — в зависимости от организации маршрута."],
    ["День 6. Ala-Too Resort и горячие источники", ["После двух насыщенных дней фрирайда возвращаемся к катанию на лыжах и сноубордах на горнолыжном курорте.", "Проводим день на Ala-Too Resort, исследуем подготовленные трассы и наслаждаемся горными пейзажами.", "После катания отправляемся отдыхать в горячие источники."], "Ночёвка: Каракол."],
    ["День 7. Конная прогулка, Eagle Hunting Show и возвращение в Бишкек", ["Сегодня меняем лыжи и сноуборды на лошадей!", "Отправляемся на конную прогулку по живописному Каракольскому ущелью.", "Это возможность увидеть зимние горы с совершенно другой стороны и познакомиться с одной из важных традиций Кыргызстана.", "Позже организуем традиционное представление с беркутом — Eagle Hunting Show, во время которого вы познакомитесь с искусством кыргызских беркутчи.", "Eagle Hunting Show уже включено в стоимость тура и не требует дополнительной оплаты.", "После программы отправляемся обратно в Бишкек."], "Ночёвка: Бишкек."],
    ["День 8. Бишкек и трансфер в аэропорт", ["Если время вылета позволит, проведём небольшую экскурсию по Бишкеку.", "После программы организуем трансфер в международный аэропорт Манас.", "Программа последнего дня зависит от времени обратного рейса."], ""],
  ],
} as const;
const itineraryOverview = {
  en: [
    ["Day 1", "Bishkek", "Arrival, guide meeting and equipment check", "Bishkek"],
    ["Day 2", "Bishkek → Karakol", "Ak-Sai Canyons and Jeti-Oguz Gorge", "Karakol"],
    ["Day 3", "Karakol Ski Resort", "Resort riding, warm-up and group assessment", "Karakol"],
    ["Day 4", "Karakol Gorge", "Cat ski access and a dedicated freeride day", "Karakol"],
    ["Day 5", "Jyrgalan Valley", "Cat ski and freeride exploration in the mountains", "Karakol or Jyrgalan"],
    ["Day 6", "Ala-Too Resort", "Resort riding and hot springs", "Karakol"],
    ["Day 7", "Karakol Gorge → Bishkek", "Horseback riding and Eagle Hunting Show", "Bishkek"],
    ["Day 8", "Bishkek", "Airport transfer around your flight time", "—"],
  ],
  fr: [
    ["Jour 1", "Bichkek", "Arrivée, réunion de guide et vérification de l’équipement", "Bichkek"],
    ["Jour 2", "Bichkek → Karakol", "Canyons Ak-Sai et gorge de Jeti-Oguz", "M. Karakol"],
    ["Jour 3", "Station de ski Karakol", "Resort équitation, échauffement et évaluation de groupe", "M. Karakol"],
    ["Jour 4", "Gorge de Karakol", "Accès ski Cat et une journée dédiée freeride", "M. Karakol"],
    ["Jour 5", "Vallée de Jyrgalan", "Ski de chat et exploration freeride dans les montagnes", "Karakol ou Jyrgalan"],
    ["Jour 6", "Ala-Too Resort", "Resort à cheval et sources thermales", "M. Karakol"],
    ["Jour 7", "Karakol Gorges → Bichkek", "Équitation et spectacle de chasse à l’aigle", "Bichkek"],
    ["Jour 8", "Bichkek", "Transfert aéroport autour de votre temps de vol", "—"],
  ],
  it: [
    ["Giorno 1", "Bishkek", "Arrivo, guida meeting e controllo attrezzature", "Bishkek"],
    ["Giorno 2", "Bishkek → Karakol", "Canyon Ak-Sai e Gola di Jeti-Oguz", "Karakol"],
    ["Giorno 3", "Karakol Ski Resort", "Valutazione del gruppo, del riscaldamento e dell'equitazione del resort", "Karakol"],
    ["Giorno 4", "Karakol Gorge", "Accesso al Cat e giornata dedicata freeride", "Karakol"],
    ["Giorno 5", "Valle di Jyrgalan", "Sci di gatto e esplorazione freeride in montagna", "Karakol o Jyrgalan"],
    ["Giorno 6", "Ala-Too Resort", "Resort equestre e sorgenti termali", "Karakol"],
    ["Giorno 7", "Karakol Gorge → Bishkek", "Equitazione e Eagle Hunting Show", "Bishkek"],
    ["Giorno 8", "Bishkek", "Trasferimento aeroporto per il volo", "—"],
  ],
  ru: [
    ["День 1", "Бишкек", "Прилёт, встреча с гидом и проверка снаряжения", "Бишкек"],
    ["День 2", "Бишкек → Каракол", "Каньоны Ак-Сай и ущелье Джеты-Огуз", "Каракол"],
    ["День 3", "Горнолыжная база Каракол", "Катание на курорте, разминка и оценка уровня группы", "Каракол"],
    ["День 4", "Каракольское ущелье", "Cat ski и полноценный день фрирайда", "Каракол"],
    ["День 5", "Долина Жыргалан", "Cat ski и фрирайд в горах", "Каракол или Жыргалан"],
    ["День 6", "Ala-Too Resort", "Катание на курорте и горячие источники", "Каракол"],
    ["День 7", "Каракольское ущелье → Бишкек", "Конная прогулка и Eagle Hunting Show", "Бишкек"],
    ["День 8", "Бишкек", "Трансфер в аэропорт в соответствии с вылетом", "—"],
  ],
} as const;
const expeditionDates = [
  { start: "2026-12-15", end: "2026-12-22", en: "15–22 December 2026", fr: "15-22 décembre 2026", it: "15-22 dicembre 2026", ru: "15–22 декабря 2026" },
  { start: "2026-12-25", end: "2027-01-01", en: "25 December 2026 – 1 January 2027", fr: "25 décembre 2026 – 1er janvier 2027", it: "25 dicembre 2026 – 1 gennaio 2027", ru: "25 декабря 2026 – 1 января 2027" },
  { start: "2027-01-04", end: "2027-01-11", en: "4–11 January 2027", fr: "4-11 janvier 2027", it: "4-11 gennaio 2027", ru: "4–11 января 2027" },
  { start: "2027-01-14", end: "2027-01-21", en: "14–21 January 2027", fr: "14-21 janvier 2027", it: "14-21 gennaio 2027", ru: "14–21 января 2027" },
  { start: "2027-01-24", end: "2027-01-31", en: "24–31 January 2027", fr: "24-31 janvier 2027", it: "24-31 gennaio 2027", ru: "24–31 января 2027" },
  { start: "2027-02-03", end: "2027-02-10", en: "3–10 February 2027", fr: "3-10 février 2027", it: "3-10 febbraio 2027", ru: "3–10 февраля 2027" },
  { start: "2027-02-13", end: "2027-02-20", en: "13–20 February 2027", fr: "13-20 février 2027", it: "13-20 febbraio 2027", ru: "13–20 февраля 2027" },
  { start: "2027-02-23", end: "2027-03-02", en: "23 February – 2 March 2027", fr: "23 février – 2 mars 2027", it: "23 febbraio – 2 marzo 2027", ru: "23 февраля – 2 марта 2027" },
  { start: "2027-03-05", end: "2027-03-12", en: "5–12 March 2027", fr: "5-12 mars 2027", it: "5-12 marzo 2027", ru: "5–12 марта 2027" },
  { start: "2027-03-15", end: "2027-03-22", en: "15–22 March 2027", fr: "15-22 mars 2027", it: "15-22 marzo 2027", ru: "15–22 марта 2027" },
] as const;
const copy = {
  en: {
    title: "Kyrgyzstan freeride tour in Karakol and Jyrgalan",
    subtitle: "Spend eight days in Kyrgyzstan with your own ski and snowboard guide. Warm up at Karakol Ski Resort, head into the mountains for two planned days of cat skiing and finish on the slopes of Ala-Too Resort.",
    plan: "Plan your trip",
    home: "Home",
    facts: [
      ["Duration", "8 days / 7 nights"],
      ["Group", "1–3 guests"],
      ["Route", "Bishkek — Karakol — Bishkek"],
      ["Riding", "2 resort days · 2 planned cat-ski days"],
    ],
    introTitle: "Cat skiing in Jyrgalan and near Karakol",
    intro: "On a cat-ski day, you ride uphill in the passenger cabin of a tracked snowcat, then ski or snowboard down with a guide. We plan one day in Karakol Gorge and one in Jyrgalan Valley. Your guide can change the route or the day’s activity if weather, snow stability or avalanche risk makes the original plan unsuitable.",
    dayByDay: "Your eight days in Kyrgyzstan",
    video: "Watch the expedition",
    included: "What’s included",
    excluded: "Not included",
    prices: "Private tour price",
    priceNote: "This estimate covers the 8-day private trip. Your final quote depends on dates, group size and the arrangements you choose.",
    availabilityTitle: "Choose your start date",
    availabilityIntro: "Select an eight-day trip to enquire about availability.",
    availabilityNote: "Scheduled starts run from 15 December 2026 through 15 March 2027.",
    viewDates: "View scheduled starts",
    chooseDate: "Choose these dates",
    customize: "Prefer more time on the pistes?",
    customizeText: "Tell me how much time you’d like on groomed runs and how much off-piste. I can adjust the plan to your group’s experience and budget.",
    customizeStrong: "Send your dates, group size and budget for a personal itinerary and quote.",
    customButton: "Customize my winter trip",
    final: "Ready to plan your ski trip?",
    book: "Book this tour",
    gallery: "Photos from the winter expedition",
    price: "per private group",
    unsuitable: "You’ll need previous off-piste experience for this trip. We’ll discuss your skiing or snowboarding level before you travel.",
    includes: [
      "Airport pickup and departure transfer.",
      "Private transportation throughout the trip.",
      "7 nights of accommodation with breakfast.",
      "Ski and snowboard guide services.",
      "Two resort riding days.",
      "Two organized freeride days.",
      "Guided horseback riding.",
      "Traditional eagle hunting demonstration.",
      "Sightseeing stops along the route.",
    ],
    excludes: ["Lunches and dinners.", "Personal expenses.", "Personal purchases."],
  },
  fr: {
  title: "Freeride à Jyrgalan et Karakol en ski et snowboard",
  subtitle: "8 jours et 7 nuits au départ de Bichkek. Au programme, les stations de Karakol et d’Ala-Too près de Jyrgalan, puis deux journées de freeride avec montée en chenillette selon les conditions. Groupe privé de 3 personnes maximum.",
  plan: "Préparer mon voyage",
  home: "Accueil",
  facts: [
    [
      "Durée",
      "8 jours / 7 nuits"
    ],
    [
      "Groupe",
      "1 à 3 personnes"
    ],
    [
      "Itinéraire",
      "Bichkek — Karakol — Bichkek"
    ],
    [
      "Ski et snowboard",
      "2 jours en station · 2 jours de freeride en chenillette prévus"
    ]
  ],
  introTitle: "Une expédition privée en hiver",
  intro: "Vous alternerez les pistes des stations, le hors-piste et les rencontres avec les habitants. Votre guide adaptera les sorties en freeride au niveau du groupe, à la météo, à la stabilité du manteau neigeux et aux conditions de sécurité.",
  itinerary: "Huit jours en montagne",
  routeAtAGlance: "Le parcours en bref",
  routeIntro: "Retrouvez les étapes, les activités et les hébergements de chaque journée.",
  dayByDay: "Le programme détaillé",
  overnight: "Nuit à",
  itineraryNote: "L’ordre des étapes et les activités peuvent changer selon la météo, l’enneigement et les conditions de sécurité.",
  programStart: "Départ",
  programStartValue: "Aéroport international de Manas",
  programFinish: "Arrivée",
  programFinishValue: "Aéroport international de Manas",
  video: "L’expédition en vidéo",
  included: "Ce qui est inclus",
  excluded: "Non inclus",
  prices: "Tarif de l’expédition",
  priceNote: "Tarif indicatif pour ce séjour privé de 8 jours. Le devis final dépend de vos dates, de la taille de votre groupe et des prestations choisies.",
  availabilityTitle: "Choisissez votre départ",
  availabilityIntro: "Sélectionnez une date de départ pour votre séjour de 8 jours.",
  availabilityNote: "Départs prévus du 15 décembre 2026 au 15 mars 2027.",
  viewDates: "Voir les dates de départ",
  chooseDate: "Choisir ces dates",
  customize: "Un séjour à votre rythme",
  customizeText: "Nous pouvons adapter ce programme de 8 jours à votre budget, à vos dates et à votre niveau en ski ou en snowboard. Vous choisissez aussi le temps que vous souhaitez passer sur piste et en freeride.",
  customizeStrong: "Indiquez vos dates, votre budget et le nombre de participants pour recevoir une proposition personnalisée.",
  customButton: "Personnaliser mon séjour",
  final: "Prêt à partir en montagne ?",
  book: "Réserver ce circuit",
  gallery: "Photos de l’expédition",
  price: "par groupe privé",
  unsuitable: "Ce séjour demande une première expérience en freeride. Nous évaluerons votre niveau avant le départ.",
  includes: [
    "Accueil et transfert aller-retour à l’aéroport.",
    "Transport privé pendant tout le séjour.",
    "7 nuits avec petit déjeuner.",
    "Accompagnement par un guide de ski et de snowboard.",
    "Deux jours sur les pistes en station.",
    "Deux journées de freeride encadrées.",
    "Promenade à cheval avec un guide.",
    "Démonstration de chasse à l’aigle.",
    "Visites en cours de route."
  ],
  excludes: [
    "Déjeuners et dîners.",
    "Dépenses personnelles.",
    "Achats personnels."
  ]
}, it: { title: "Jyrgalan & Karakol Freeride — Sci invernale & Snowboard Expedition", subtitle: "8 giorni / 7 notti da Bishkek: Karakol Ski Resort, Ala-Too Resort vicino a Jyrgalan e due giorni di freeride cat-ski programmati. Gruppi privati fino a 3 persone.", plan: "Organizza il viaggio", home: "Home", facts: [["Durata", "8 giorni / 7 notti"], ["Gruppo", "1–3 ospiti"], ["Percorso", "Bishkek — Karakol — Bishkek"], ["Equitazione", "2 giorni di ricorso · 2 giorni di cat-ski programmati"]], introTitle: "Una spedizione invernale privata", intro: "Un viaggio invernale guidato attraverso il Kirghizistan, bilanciando lo sci e lo snowboard, l'esplorazione freeride e il tempo con la cultura locale. I piani e le rotte Freeride sono sempre selezionati in base alle capacità del gruppo, alle condizioni meteo, alla stabilità della neve e alla sicurezza.", itinerary: "Otto giorni in montagna", routeAtAGlance: "Il tuo percorso a colpo d'occhio", routeIntro: "Un piano facile da usare, dove ogni giorno ti porta, cosa succede lì e dove passi la notte.", dayByDay: "Il programma completo", overnight: "Pernottamento", itineraryNote: "Le attività di ordine e montagna possono cambiare con condizioni meteo, neve e valutazioni di sicurezza.", programStart: "Inizia", programStartValue: "Aeroporto Internazionale di Manas", programFinish: "Finitura", programFinishValue: "Aeroporto Internazionale di Manas", video: "Guarda il video della spedizione", included: "Cosa è incluso", excluded: "Non incluso", prices: "Prezzo di spedizione", priceNote: "Prezzo indicativo per questa spedizione privata di 8 giorni. Il preventivo finale dipende da date, dimensioni del gruppo e dettagli selezionati.", availabilityTitle: "Scegli la data di inizio", availabilityIntro: "Scegli una delle partenze per la spedizione di 8 giorni.", availabilityNote: "Le partenze programmate sono effettuate dal 15 dicembre 2026 al 15 marzo 2027.", viewDates: "Visualizza le partenze programmate", chooseDate: "Scegli queste date", customize: "La tua avventura, la tua strada", customizeText: "Questo itinerario di 8 giorni è solo un esempio di un'avventura invernale in Kirghizistan. Possiamo personalizzare pienamente l'esperienza per soddisfare il vostro budget, livello di guida, preferenze di viaggio, date preferite e il saldo di piste freeriding e curate.", customizeStrong: "Dicci il tuo budget, la dimensione del gruppo e le date preferite, e creeremo un itinerario personalizzato e una quotazione.", customButton: "Personalizza il mio viaggio invernale", final: "Pronti per la tua avventura invernale?", book: "Prenota questo tour", gallery: "Foto della spedizione invernale", price: "per spedizione privata", unsuitable: "Equitazione di idoneità e le competenze necessarie sono valutate prima del viaggio; questa spedizione non è progettata per principianti freeride completi.", includes: ["Trasferimento aeroporto e partenza.", "Trasporto privato durante il viaggio.", "7 notti di alloggio con colazione.", "Servizi di guida sci e snowboard.", "Due giorni di gite in resort.", "Due giorni di freeride organizzati.", "Equitazione guidata.", "Tradizionale spettacolo di caccia all'Aquila.", "Il turista si ferma lungo il percorso."], excludes: ["Pranzo e cene.", "Spese personali.", "Acquisti personali."] },
  ru: { title: "Фрирайд в Джыргалане и Караколе — зимняя экспедиция", subtitle: "8 дней / 7 ночей из Бишкека: горнолыжная база Каракол, Ала-Тоо Резорт в районе Жыргалана и два плановых дня кэтски-фрирайда. Индивидуальные группы до 3 человек.", plan: "Спланировать поездку", home: "Главная", facts: [["Продолжительность", "8 дней / 7 ночей"], ["Группа", "1–3 человека"], ["Маршрут", "Бишкек — Каракол — Бишкек"], ["Катание", "2 дня на курортах · 2 плановых дня кэтски-фрирайда"]], introTitle: "Индивидуальная зимняя экспедиция", intro: "Путешествие с гидом по Кыргызстану, где катание на лыжах и сноубордах на курортах и фрирайд сочетаются с культурными открытиями. План фрирайда и маршруты всегда выбираются с учётом уровня группы, погоды, устойчивости снега и условий безопасности.", itinerary: "Восемь дней в горах", routeAtAGlance: "Маршрут по дням", routeIntro: "Короткий и понятный план: куда мы едем, что происходит в этот день и где ночуем.", dayByDay: "Подробная программа", overnight: "Ночёвка", itineraryNote: "Порядок программы и горные активности могут меняться в зависимости от погоды, состояния снега и оценки безопасности.", programStart: "Старт", programStartValue: "Международный аэропорт Манас", programFinish: "Финиш", programFinishValue: "Международный аэропорт Манас", video: "Видео из экспедиции", included: "Что включено", excluded: "Не включено", prices: "Стоимость экспедиции", priceNote: "Ориентировочная стоимость этой 8-дневной частной экспедиции. Итоговая цена зависит от дат, состава группы и выбранных деталей.", availabilityTitle: "Выберите дату начала", availabilityIntro: "Выберите одну из запланированных дат начала 8-дневной экспедиции.", availabilityNote: "Запланированные старты: с 15 декабря 2026 года по 15 марта 2027 года.", viewDates: "Показать даты стартов", chooseDate: "Выбрать эти даты", customize: "Ваше путешествие — ваши правила", customizeText: "Эта 8-дневная программа — один из вариантов зимнего путешествия по Кыргызстану. Мы можем полностью адаптировать маршрут под ваш бюджет, уровень катания, пожелания, даты и соотношение фрирайда с подготовленными трассами.", customizeStrong: "Расскажите нам свой бюджет, количество участников и желаемые даты — мы составим индивидуальную программу и рассчитаем её стоимость.", customButton: "Создать свой зимний тур", final: "Готовы к зимнему приключению?", book: "Забронировать этот тур", gallery: "Фотографии зимней экспедиции", price: "за частную экспедицию", unsuitable: "Перед поездкой оцениваются необходимый уровень и навыки катания; эта экспедиция не предназначена для начинающих фрирайдеров.", includes: ["Встреча и трансфер в аэропорт.", "Транспортное сопровождение по маршруту.", "7 ночей проживания с завтраками.", "Услуги горнолыжного гида для лыжников и сноубордистов.", "Два дня катания на горнолыжных курортах.", "Два дня организованного фрирайда.", "Конная прогулка.", "Eagle Hunting Show.", "Посещение достопримечательностей по программе."], excludes: ["Обеды и ужины.", "Личные расходы.", "Личные покупки."] },
} as const;

export async function generateMetadata({ params }: PageProps<"/[lang]/winter-freeride">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return metadataFor(lang, "/winter-freeride");
}

export default async function WinterFreeride({ params }: PageProps<"/[lang]/winter-freeride">) {
  const { lang } = await params; if (!isLocale(lang)) notFound(); const t = copy[lang];
  const plan = (travelers?: number, custom = false, dates = "") => ({ pathname: "/plan-your-trip", query: { source: "winter-freeride-8-days", duration: "8", ...(travelers ? { travelers: String(travelers) } : {}), ...(dates ? { dates } : {}), trip: custom ? (lang === "fr" ? "Je voudrais un voyage d’hiver personnalisé: budget, dates, taille du groupe, et mélange préféré de freeride et de villégiature." : lang === "it" ? "Vorrei un viaggio invernale personalizzato: budget, date, dimensione del gruppo, e mix preferito di freeride e gita di resort." : lang === "ru" ? "Хочу индивидуальный зимний тур: бюджет, даты, количество участников и соотношение фрирайда и курортного катания." : "I would like a custom winter trip: budget, dates, group size, and preferred mix of freeride and resort riding.") : (lang === "fr" ? "Je voudrais réserver la 8-day Winter Ski & Snowboard Expédition." : lang === "it" ? "Vorrei prenotare la 8 giorni di Winter Ski & Snowboard Expedition." : lang === "ru" ? "Хочу забронировать 8-дневную зимнюю горнолыжную экспедицию по Кыргызстану." : "I would like to book the 8-day Winter Ski & Snowboard Expedition.") } });
  return <main className="winter-page journey-detail--article">
    <header className="k360-header winter-site-header"><Link className="k360-brand" href="/"><SiteMark/></Link><nav className="k360-desktop-nav" aria-label="Primary navigation"><HomeNavLinks /><Messengers compact /><LanguageSwitcher inline /><Link className="k360-header-cta" href="/plan-your-trip">{t.plan}</Link></nav><div className="k360-mobile-actions"><LanguageSwitcher inline /><MobileNav className="k360-mobile-menu"><nav aria-label="Mobile navigation"><HomeNavLinks /><Link className="k360-mobile-menu-cta" href="/plan-your-trip">{t.plan}</Link><Messengers /></nav></MobileNav></div></header>
    <div className="winter-shell"><nav className="winter-breadcrumbs" aria-label="Breadcrumbs"><BackButton inline /><span>/</span><Link href="/">{t.home}</Link><span>/</span><span>{t.title}</span></nav><header className="winter-heading"><h1>{t.title}</h1><p>{t.subtitle}</p><dl>{t.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></header><figure className="winter-hero"><Image src="/winter/expedition/group-ski-tour.jpg" alt={lang === "fr" ? "Un groupe de coureurs sur une montagne enneigée" : lang === "it" ? "Un gruppo di cavalieri su una montagna innevata" : lang === "ru" ? "Группа райдеров на заснеженном склоне" : "A group of riders on a snowy mountainside"} fill priority sizes="(max-width: 800px) calc(100vw - 34px), 1160px" /></figure></div>
    <TourRouteMap route={getTourRoute("winter-freeride")!} lang={lang} />
    <article className="winter-content">
      <section><h2>{t.introTitle}</h2><p>{t.intro}</p><p className="winter-suitability">{t.unsuitable}</p></section>
      <section>
        <h2>{t.dayByDay}</h2>
        <ol className="winter-itinerary">{itinerary[lang].map(([heading, paragraphs, overnight], index) => { const overview = itineraryOverview[lang][index]; return <li key={heading}><details open={index === 0}><summary><span className="winter-detail-day">{overview[0]}</span><span className="winter-detail-summary"><strong>{heading.replace(/^Day \d+ — |^День \d+\. /, "")}</strong><small>{overview[1]} · {overnight || (lang === "fr" ? "jour de départ" : lang === "it" ? "giorno di partenza" : lang === "ru" ? "день вылета" : "departure day")}</small></span><i aria-hidden="true" /></summary><div className="winter-itinerary-detail">{paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></details></li>; })}</ol>
      </section>
      <section className="winter-availability" aria-labelledby="winter-availability-title"><div className="winter-availability-heading"><div><span className="winter-section-kicker">{lang === "fr" ? "DATES DE DÉBUT · Hiver 2026/27" : lang === "it" ? "DIRITTI DI START · INTERNO 2026/27" : lang === "ru" ? "СТАРТЫ · ЗИМА 2026/27" : "START DATES · WINTER 2026/27"}</span><h2 id="winter-availability-title">{t.availabilityTitle}</h2><p>{t.availabilityIntro}</p></div><span className="winter-availability-note">{t.availabilityNote}</span></div><details className="winter-availability-details"><summary><span>{t.viewDates}</span><i aria-hidden="true" /></summary><div className="winter-calendar" role="list">{expeditionDates.map((date) => <Link key={date.start} className="winter-calendar-card" role="listitem" href={plan(undefined, false, `${date.start} — ${date.end}`)}><strong>{date[lang]}</strong><small>{lang === "fr" ? "8 jours" : lang === "it" ? "8 giorni" : lang === "ru" ? "8 дней" : "8 days"}</small><span className="winter-calendar-cta">{t.chooseDate}</span></Link>)}</div></details></section>
      {lang === "en" && (
        <section className="winter-riding-notes" aria-labelledby="riding-notes">
          <h2 id="riding-notes">Before you pack</h2>
          <p><strong>Tell me about your last off-piste day.</strong> Where did you ride, what was the snow like and how did you find it? That helps me plan for everyone in your group. You can see how a day in the valley unfolds in <Link href="/journeys/freeride-in-jyrgalan">my Jyrgalan trip report</Link>.</p>
          <p><strong>Check your kit.</strong> Let me know what you’re bringing and what you need to rent. For the freeride days, check that everyone has an avalanche transceiver, shovel and probe and knows how to use them. Confirm with your insurer that your cover includes off-piste riding and mountain rescue.</p>
          <p><strong>Check the lifts.</strong> Before heading to Ala-Too, I check <a href="https://alatooresort.kg/en/lifts/" target="_blank" rel="noopener noreferrer">which lifts and runs are open</a>. Watch <a href="https://www.instagram.com/zakirov_emil_trvl/reel/Dg1iHeyoGCi/" target="_blank" rel="noopener noreferrer">my morning preparations</a> and <a href="https://www.instagram.com/zakirov_emil_trvl/reel/DgxAvfMIQZ5/" target="_blank" rel="noopener noreferrer">my runs at Ala-Too</a> on Instagram.</p>
          <p>For a day exploring the mountains without skis, ask about a separate <Link href="/experiences/skiing-freeride#karkyra">snowmobile tour in Karkyra</Link>.</p>
        </section>
      )}
    </article>
    <FieldClips lang={lang} clips={winterClips} title={lang === "fr" ? "L’hiver dans les montagnes" : lang === "it" ? "Inverno in montagna" : lang === "ru" ? "Зима в горах" : "Winter in the mountains"} />
    <WinterMedia heading={t.video} videos={lang === "fr" ? videos.map((video, i) => ({ ...video, title: i === 0 ? "Freeride au Kirghizistan" : "Ski et snowboard au Kirghizistan" })) : videos} reelUrl="https://www.instagram.com/reel/DVX-Z75CIWX/?utm_source=ig_embed&utm_campaign=loading" reelLabel={lang === "fr" ? "Regardez la bobine sur Instagram" : lang === "it" ? "Guarda il mulinello su Instagram" : lang === "ru" ? "Смотреть Reel в Instagram" : "Watch the Reel on Instagram"} />
    <JourneyPhotoAlbum heading={t.gallery} images={photoAlbum} locale={lang} />
    <section className="winter-inclusions"><div className="winter-shell winter-inclusion-grid"><div><h2>{t.included}</h2><ul>{t.includes.map((item) => <li key={item}>{item}</li>)}</ul></div><div><h2>{t.excluded}</h2><ul>{t.excludes.map((item) => <li key={item}>{item}</li>)}</ul></div></div></section>
    <section className="winter-pricing"><div className="winter-shell"><h2>{t.prices}</h2><div className="winter-price-grid"><article><p>{lang === "fr" ? "8 jours · expédition privée" : lang === "it" ? "8 giorni · spedizione privata" : lang === "ru" ? "8 дней · частная экспедиция" : "8 days · private expedition"}</p><strong>196 300 KGS (≈ $2,245 / €2,090)</strong><span>{t.price}</span><Link className="k360-primary-button" href={plan()}>{t.book}</Link></article></div><p className="winter-price-note">{t.priceNote}<TourPaymentNote lang={lang}/></p></div></section>
    <section className="winter-custom"><div className="winter-shell"><h2>{t.customize}</h2><p>{t.customizeText}</p><p><strong>{t.customizeStrong}</strong></p><Link className="k360-secondary-button" href={plan(undefined, true)}>{t.customButton}</Link></div></section>
    <section className="winter-custom"><div className="winter-shell"><h2>{lang === "fr" ? "Week-end ski" : lang === "it" ? "Settimana di sci" : lang === "ru" ? "Горнолыжные выходные" : "Ski weekends"}</h2><p><Link className="k360-secondary-button" href="/tours/ski-weekend-bishkek">{lang === "fr" ? "Visite de Bichkek" : lang === "it" ? "Tour da Bishkek" : lang === "ru" ? "Тур из Бишкека" : "Tour from Bishkek"}</Link></p><p><Link className="k360-secondary-button" href="/tours/ski-weekend-almaty">{lang === "fr" ? "Visite d’Almaty" : lang === "it" ? "Tour da Almaty" : lang === "ru" ? "Тур из Алматы" : "Tour from Almaty"}</Link></p></div></section>
    <ReadingLinks lang={lang} items={["snow"]} />
    <TripCallout heading={t.final} links={[
      { label: t.book, href: plan() },
      { label: t.customButton, href: plan(undefined, true), variant: "secondary" },
    ]} />
  </main>;
}
