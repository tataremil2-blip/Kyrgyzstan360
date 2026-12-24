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
import { connection } from "next/server";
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
    alt: { en: "Snowboarders preparing for a descent in the Kyrgyz mountains", fr: "Des snowboardeurs se préparent à descendre dans les montagnes du Kirghizistan", it: "Snowboarder pronti per la discesa tra le montagne del Kirghizistan", ru: "Сноубордисты готовятся к спуску в горах Кыргызстана" },
  },
  {
    src: "/winter/expedition/snowboarders-slope.jpg",
    alt: { en: "Riders gathering on a snowy slope", fr: "Le groupe se rassemble sur un versant enneigé", it: "Il gruppo si ritrova su un pendio innevato", ru: "Участники экспедиции на заснеженном склоне" },
  },
  {
    src: "/winter/expedition/powder-rider.jpg",
    alt: { en: "Snowboarder riding fresh powder", fr: "Un snowboardeur en pleine descente dans la poudreuse", it: "Uno snowboarder scende sulla neve fresca", ru: "Сноубордист спускается по свежему снегу" },
  },
  {
    src: "/winter/expedition/group-ski-tour.jpg",
    alt: { en: "Skiers crossing a wide winter basin", fr: "Des skieurs traversent une large combe enneigée", it: "Sciatori attraversano un’ampia conca innevata", ru: "Лыжники пересекают заснеженную горную долину" },
  },
  {
    src: "/winter/expedition/ski-descent.jpg",
    alt: { en: "Skier carving through a bright mountain slope", fr: "Un skieur enchaîne les virages sur une pente ensoleillée", it: "Uno sciatore disegna curve su un pendio al sole", ru: "Лыжник спускается по солнечному горному склону" },
  },
  {
    src: "/winter/expedition/winter-panorama.jpg",
    alt: { en: "Snowy mountain panorama with a snowboard in the foreground", fr: "Sommets enneigés et planche de snowboard au premier plan", it: "Cime innevate e una tavola da snowboard in primo piano", ru: "Зимняя панорама гор со сноубордом на переднем плане" },
  },
  {
    src: "/field/snowmobile.webp",
    alt: { en: "Two snowmobiles approach through low cloud in Jyrgalan", fr: "Deux motoneiges émergent du brouillard à Jyrgalan", it: "Due motoslitte emergono dalla nebbia a Jyrgalan", ru: "Два снегохода выезжают из тумана в Жыргалане" },
  },
  {
    src: "/winter/expedition/snowboards-by-lake.jpg",
    alt: { en: "Snowboards resting beside a frozen mountain lake", fr: "Planches de snowboard posées au bord d’un lac de montagne gelé", it: "Tavole da snowboard sulla riva di un lago alpino ghiacciato", ru: "Сноуборды на фоне замёрзшего горного озера" },
  },
  {
    src: "/winter/expedition/winter-lake-walk.jpg",
    alt: { en: "A winter walk beside Issyk-Kul with the mountains beyond", fr: "Promenade hivernale au bord du lac Issyk-Koul, face aux montagnes", it: "Passeggiata invernale sulle rive del lago Issyk-Kul con le montagne sullo sfondo", ru: "Зимняя прогулка у Иссык-Куля на фоне гор" },
  },
  {
    src: "/winter/expedition/chairlift-snow.jpg",
    alt: { en: "Chairlift rising through a snowy mountain forest", fr: "Un télésiège traverse la forêt enneigée", it: "La seggiovia sale tra gli alberi innevati", ru: "Подъёмник проходит через заснеженный горный лес" },
  },
  {
    src: "/winter/expedition/chairlift-riders.jpg",
    alt: { en: "Riders on a chairlift above the winter forest", fr: "Le groupe en télésiège au-dessus de la forêt enneigée", it: "Il gruppo in seggiovia sopra il bosco innevato", ru: "Участники экспедиции на подъёмнике над зимним лесом" },
  },
  {
    src: "/winter/expedition/snowy-forest.jpg",
    alt: { en: "Snow-covered fir trees in the mountains", fr: "Sapins enneigés en montagne", it: "Abeti carichi di neve in montagna", ru: "Заснеженные ели в горах" },
  },
  {
    src: "/winter/expedition/horseback-trail.jpg",
    alt: { en: "Horseback riders following a snowy forest trail", fr: "Balade à cheval sur un sentier forestier enneigé", it: "Passeggiata a cavallo su un sentiero innevato nel bosco", ru: "Всадники идут по заснеженной лесной тропе" },
  },
  {
    src: "/winter/expedition/horseback-ridge.jpg",
    alt: { en: "A horseback ride through a snowy valley", fr: "Balade à cheval dans une vallée enneigée", it: "Escursione a cavallo in una valle innevata", ru: "Конная прогулка по заснеженной долине" },
  },
  {
    src: "/winter/expedition/horseback-forest.jpg",
    alt: { en: "Horseback riders in a winter forest", fr: "Des cavaliers en forêt en hiver", it: "Cavalieri nel bosco d’inverno", ru: "Всадники в зимнем лесу" },
  },
  {
    src: "/winter/expedition/snowmobile-crossing.jpg",
    alt: { en: "A snowmobile crossing an open winter basin", fr: "Une motoneige traverse une vaste combe enneigée", it: "Una motoslitta attraversa un’ampia conca innevata", ru: "Снегоход пересекает открытую зимнюю долину" },
  },
  {
    src: "/winter/expedition/powder-descent.jpg",
    alt: { en: "A rider descending a powder-covered slope", fr: "Descente dans la poudreuse", it: "Discesa sulla neve fresca", ru: "Участник спускается по заснеженному склону" },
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
    ["Jour 1 — Arrivée à Bichkek", [
      "Votre guide vous accueille à l’aéroport international de Manas et vous accompagne à votre hôtel à Bichkek. Même si vous atterrissez en pleine nuit, nous prévoyons une chambre pour que vous puissiez vous reposer.",
      "Ensemble, nous passons en revue le programme de la semaine et vérifions votre matériel pour les journées en station et les sorties hors-piste.",
    ], "Nuit à Bichkek."],
    ["Jour 2 — La rive sud du lac Issyk-Koul", [
      "Nous quittons Bichkek pour rejoindre Karakol par la rive sud du lac Issyk-Koul. En chemin, nous explorons les canyons d’Ak-Sai, puis nous nous arrêtons au pied des falaises rouges des gorges de Jeti-Oguz. Nous arrivons à Karakol dans la soirée.",
    ], "Nuit à Karakol."],
    ["Jour 3 — Premières descentes à la station de Karakol", [
      "À environ 7 km de la ville, nous prenons le télésiège pour rejoindre les pistes damées qui serpentent entre les épicéas. Après quelques descentes, votre guide voit comment chacun s’adapte aux changements de pente et de neige.",
      "Si les conditions et le niveau du groupe le permettent, nous pouvons faire un court passage hors-piste. Les montées en chenillette sont prévues les deux jours suivants.",
    ], "Nuit à Karakol."],
    ["Jour 4 — Freeride dans les gorges de Karakol", [
      "Nous rejoignons les gorges de Karakol pour notre première journée de cat-ski. Avant de choisir des pentes adaptées à tout le groupe, votre guide évalue la météo, la visibilité et le risque d’avalanche.",
      "Le point de départ et le nombre de descentes dépendent de l’enneigement. En fin de journée, nous rentrons à Karakol.",
    ], "Nuit à Karakol."],
    ["Jour 5 — Cat-ski dans la vallée de Jyrgalan", [
      "Nous partons vers l’est, en direction de la vallée de Jyrgalan. Après les consignes du guide et la vérification du matériel, nous prévoyons de monter en chenillette, puis de descendre à ski ou en snowboard avec le guide.",
      "Selon la visibilité et la stabilité du manteau neigeux, nous choisissons de grandes pentes dégagées ou un itinéraire en forêt. Certains jours, la dernière descente nous ramène jusqu’au village.",
    ], "Nuit à Karakol ou à Jyrgalan selon l’organisation du séjour."],
    ["Jour 6 — Pistes d’Ala-Too Resort et sources chaudes", [
      "Près de Jyrgalan, nous retrouvons les remontées mécaniques d’Ala-Too Resort. Nous choisissons nos descentes parmi les pistes damées ouvertes ce matin-là. Après la dernière, nous profitons d’un bain dans les sources chaudes avant de rentrer à Karakol.",
    ], "Nuit à Karakol."],
    ["Jour 7 — Balade à cheval et chasse à l’aigle", [
      "Nous retournons dans les gorges enneigées de Karakol pour une balade à cheval avec un guide.",
      "Nous rencontrons ensuite les berkoutchis, les chasseurs à l’aigle kirghiz. Ils nous présentent leur savoir-faire lors d’une démonstration comprise dans le prix du séjour. Nous reprenons la route de Bichkek pour notre dernière nuit.",
    ], "Nuit à Bichkek."],
    ["Jour 8 — Bichkek et départ", [
      "Si l’horaire de votre vol le permet, nous faisons un petit tour de Bichkek avant de vous conduire à l’aéroport international de Manas.",
    ], ""],
  ],
  it: [
    ["Giorno 1 — Arrivo a Bishkek", [
      "La guida ti accoglie all’aeroporto internazionale di Manas e ti accompagna in hotel a Bishkek. Anche se atterri nel cuore della notte, ti prepariamo una camera per riposare.",
      "Rivediamo insieme il programma della settimana e controlliamo l’attrezzatura che hai portato per le giornate in pista e in fuoripista.",
    ], "Notte a Bishkek."],
    ["Giorno 2 — La sponda sud del lago Issyk-Kul", [
      "Da Bishkek raggiungiamo Karakol lungo la sponda meridionale del lago Issyk-Kul. Ci fermiamo a esplorare i canyon di Ak-Sai e ad ammirare le pareti di roccia rossa della gola di Jeti-Oguz. Arriviamo a Karakol in serata.",
    ], "Notte a Karakol."],
    ["Giorno 3 — Prime discese al Karakol Ski Resort", [
      "A circa 7 km dalla città prendiamo la seggiovia e iniziamo sulle piste battute tra gli abeti. Bastano alcune discese insieme perché la guida possa valutare come ciascuno affronta i cambi di pendenza e i diversi tipi di neve.",
      "Se il gruppo è pronto e le condizioni lo permettono, possiamo provare un breve tratto in fuoripista. Le risalite con il gatto delle nevi sono in programma nei due giorni successivi.",
    ], "Notte a Karakol."],
    ["Giorno 4 — Freeride nella gola di Karakol", [
      "Per la prima giornata di catski ci spostiamo nella gola di Karakol. La guida valuta il meteo, la visibilità e il pericolo di valanghe prima di scegliere i pendii adatti a tutto il gruppo.",
      "Il punto di partenza e il numero di discese dipendono dalle condizioni della neve. A fine giornata rientriamo a Karakol.",
    ], "Notte a Karakol."],
    ["Giorno 5 — Catski nella valle di Jyrgalan", [
      "Puntiamo a est verso la valle di Jyrgalan. Dopo le indicazioni della guida e il controllo dell’attrezzatura, il programma prevede la salita con il gatto delle nevi e la discesa con la guida, sugli sci o sullo snowboard.",
      "In base alla visibilità e alla stabilità del manto nevoso scegliamo tra ampi pendii aperti e passaggi nel bosco. A volte l’ultima discesa ci porta fino al villaggio.",
    ], "Notte a Karakol o a Jyrgalan, a seconda dell’organizzazione."],
    ["Giorno 6 — Le piste di Ala-Too Resort e le sorgenti termali", [
      "Torniamo a usare gli impianti di risalita ad Ala-Too Resort, vicino a Jyrgalan. Scegliamo tra le piste battute aperte quella mattina e, dopo l’ultima discesa, ci concediamo un bagno alle sorgenti termali prima di rientrare a Karakol.",
    ], "Notte a Karakol."],
    ["Giorno 7 — Passeggiata a cavallo e caccia con l’aquila", [
      "Torniamo nella gola di Karakol per una passeggiata guidata a cavallo tra le montagne innevate.",
      "Incontriamo poi i berkutchi, i falconieri kirghisi che praticano la caccia con l’aquila. La dimostrazione è inclusa nel prezzo del viaggio. Rientriamo a Bishkek per l’ultima notte.",
    ], "Notte a Bishkek."],
    ["Giorno 8 — Bishkek e partenza", [
      "Se l’orario del volo lo permette, facciamo un breve giro di Bishkek prima di accompagnarti all’aeroporto internazionale di Manas.",
    ], ""],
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
    ["Jour 1", "Bichkek", "Accueil par le guide et vérification du matériel", "Bichkek"],
    ["Jour 2", "Bichkek → Karakol", "Canyons d’Ak-Sai et gorges de Jeti-Oguz", "Karakol"],
    ["Jour 3", "Station de Karakol", "Échauffement sur les pistes et évaluation du niveau du groupe", "Karakol"],
    ["Jour 4", "Gorges de Karakol", "Montée en chenillette et descentes hors-piste", "Karakol"],
    ["Jour 5", "Vallée de Jyrgalan", "Cat-ski et freeride avec un guide", "Karakol ou Jyrgalan"],
    ["Jour 6", "Ala-Too Resort", "Ski en station et sources chaudes", "Karakol"],
    ["Jour 7", "Gorges de Karakol → Bichkek", "Balade à cheval et démonstration de chasse à l’aigle", "Bichkek"],
    ["Jour 8", "Bichkek", "Transfert à l’aéroport selon l’horaire du vol", "—"],
  ],
  it: [
    ["Giorno 1", "Bishkek", "Incontro con la guida e controllo dell’attrezzatura", "Bishkek"],
    ["Giorno 2", "Bishkek → Karakol", "Canyon di Ak-Sai e gola di Jeti-Oguz", "Karakol"],
    ["Giorno 3", "Karakol Ski Resort", "Riscaldamento in pista e valutazione del livello del gruppo", "Karakol"],
    ["Giorno 4", "Gola di Karakol", "Risalita con il gatto delle nevi e discese in fuoripista", "Karakol"],
    ["Giorno 5", "Valle di Jyrgalan", "Catski e freeride con la guida", "Karakol o Jyrgalan"],
    ["Giorno 6", "Ala-Too Resort", "Sci in pista e sorgenti termali", "Karakol"],
    ["Giorno 7", "Gola di Karakol → Bishkek", "Passeggiata a cavallo e dimostrazione di caccia con l’aquila", "Bishkek"],
    ["Giorno 8", "Bishkek", "Trasferimento in aeroporto in base all’orario del volo", "—"],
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
    intro: <>Your first day on the lifts in <Link href="/places/karakol">Karakol</Link> helps your guide assess the group. On days four and five we plan to ride uphill in a snowcat and ski or snowboard down with a guide, first in Karakol Gorge and then in <Link href="/places/jyrgalan">Jyrgalan Valley</Link>. Your guide may change the route or the day’s activity depending on the weather, snow stability and avalanche risk.</>,
    dayByDay: "Your eight days in Kyrgyzstan",
    video: "Watch the expedition",
    included: "What’s included",
    excluded: "Not included",
    prices: "Private tour price",
    priceNote: "The estimate covers your private group of one to three. The final quote depends on your dates, group size and itinerary. Before booking, check which lift passes, snowcat rides and equipment rentals the quote includes.",
    availabilityTitle: "Choose your start date",
    availabilityIntro: "Select an eight-day trip to enquire about availability.",
    availabilityNote: "Next scheduled trip",
    askDates: "Ask about dates for the next winter season",
    alternatives: "Shorter winter trips in Kyrgyzstan",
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
    unsuitable: "Everyone joining the snowcat days needs off-piste experience. If someone in your group has only skied or snowboarded on groomed runs, tell me before booking so we can plan more time at the resorts.",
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
    title: "Freeride au Kirghizistan, de Karakol à Jyrgalan",
    subtitle: "Huit jours au Kirghizistan avec votre guide privé de ski et de snowboard. Vous commencez sur les pistes de Karakol. Deux journées de cat-ski sont ensuite prévues en montagne, avant les dernières descentes à Ala-Too Resort.",
    plan: "Préparer mon voyage",
    home: "Accueil",
    facts: [
      ["Durée", "8 jours / 7 nuits"],
      ["Groupe privé", "1 à 3 personnes"],
      ["Itinéraire", "Bichkek — Karakol — Bichkek"],
      ["Ski et snowboard", "2 jours en station · 2 jours de cat-ski prévus"],
    ],
    introTitle: "Le cat-ski à Jyrgalan et près de Karakol",
    intro: <>La première journée sur les pistes de <Link href="/places/karakol">Karakol</Link> permet au guide d’évaluer le niveau du groupe. Les quatrième et cinquième jours, nous prévoyons de monter en dameuse et de redescendre hors-piste à ski ou en snowboard avec le guide, d’abord dans les gorges de Karakol puis dans la <Link href="/places/jyrgalan">vallée de Jyrgalan</Link>. Selon la météo, la stabilité du manteau neigeux et le risque d’avalanche, le guide peut changer d’itinéraire ou proposer une autre activité.</>,
    dayByDay: "Vos huit jours au Kirghizistan",
    video: "Le séjour en vidéo",
    included: "Le prix comprend",
    excluded: "À votre charge",
    prices: "Tarif du séjour privé",
    priceNote: "Ce tarif indicatif vaut pour le groupe entier (1 à 3 personnes). Le devis dépend de vos dates, du nombre de participants et du programme. Avant de réserver, vérifiez quels forfaits, montées en chenillette et frais de location sont inclus.",
    availabilityTitle: "Choisissez votre date de départ",
    availabilityIntro: "Sélectionnez les dates de votre séjour de huit jours pour nous demander s’il reste de la place.",
    availabilityNote: "Prochain séjour prévu",
    askDates: "Demander les dates pour l’hiver prochain",
    alternatives: "Courts séjours d’hiver au Kirghizistan",
    viewDates: "Voir les dates de départ",
    chooseDate: "Choisir ces dates",
    customize: "Envie de passer plus de temps sur les pistes ?",
    customizeText: "Dites-moi comment vous aimeriez répartir vos journées entre les pistes damées et le hors-piste. J’adapte le programme au niveau de votre groupe et à votre budget.",
    customizeStrong: "Envoyez-moi vos dates, le nombre de participants et votre budget pour recevoir un itinéraire et un devis sur mesure.",
    customButton: "Personnaliser mon séjour",
    final: "On prépare votre séjour au ski ?",
    book: "Réserver ce séjour",
    gallery: "Photos du séjour en hiver",
    price: "pour le groupe privé",
    unsuitable: "Chaque participant doit déjà avoir pratiqué le hors-piste pour les journées de cat-ski. Si l’un de vous a toujours pratiqué le ski ou le snowboard sur piste, dites-le-moi avant de réserver. Nous pourrons prévoir davantage de temps en station.",
    includes: [
      "Accueil à l’aéroport et transferts aller-retour.",
      "Transport privé pendant tout le séjour.",
      "7 nuits avec petit déjeuner.",
      "Accompagnement par un guide de ski et de snowboard.",
      "Deux journées sur les pistes en station.",
      "Deux journées de freeride encadrées.",
      "Balade à cheval avec un guide.",
      "Démonstration de chasse traditionnelle à l’aigle.",
      "Visites en cours de route.",
    ],
    excludes: ["Déjeuners et dîners.", "Dépenses personnelles.", "Achats personnels."],
  },
  it: {
    title: "Freeride in Kirghizistan, da Karakol a Jyrgalan",
    subtitle: "Otto giorni in Kirghizistan con una guida privata di sci e snowboard. Iniziamo sulle piste di Karakol, poi abbiamo in programma due giornate di catski in montagna. Per le ultime discese ci spostiamo sulle piste di Ala-Too Resort.",
    plan: "Organizza il viaggio",
    home: "Home",
    facts: [
      ["Durata", "8 giorni / 7 notti"],
      ["Gruppo privato", "Da 1 a 3 persone"],
      ["Itinerario", "Bishkek — Karakol — Bishkek"],
      ["Sci e snowboard", "2 giorni in pista · 2 giorni di catski in programma"],
    ],
    introTitle: "Il catski a Jyrgalan e nei dintorni di Karakol",
    intro: <>La prima giornata sulle piste di <Link href="/places/karakol">Karakol</Link> permette alla guida di valutare il livello del gruppo. Il quarto e il quinto giorno sono previste risalite in gatto delle nevi e discese in fuoripista con la guida, sugli sci o sullo snowboard, prima nella gola di Karakol e poi nella <Link href="/places/jyrgalan">valle di Jyrgalan</Link>. In base al meteo, alla stabilità del manto nevoso e al pericolo di valanghe, la guida può cambiare itinerario o proporre un’altra attività.</>,
    dayByDay: "I tuoi otto giorni in Kirghizistan",
    video: "Il viaggio in video",
    included: "Cosa comprende il prezzo",
    excluded: "Cosa resta a tuo carico",
    prices: "Prezzo del viaggio privato",
    priceNote: "Il prezzo indicativo vale per tutto il gruppo, da una a tre persone. Il preventivo dipende dalle date, dal numero di partecipanti e dal programma. Prima di prenotare, verifica cosa comprende per skipass, risalite in gatto delle nevi e noleggio.",
    availabilityTitle: "Scegli la data di partenza",
    availabilityIntro: "Seleziona le date del viaggio di otto giorni per chiedere la disponibilità.",
    availabilityNote: "Prossimo viaggio in programma",
    askDates: "Chiedi le date per il prossimo inverno",
    alternatives: "Viaggi invernali brevi in Kirghizistan",
    viewDates: "Vedi le date di partenza",
    chooseDate: "Scegli queste date",
    customize: "Preferisci passare più tempo in pista?",
    customizeText: "Dimmi quanto tempo vorresti dedicare alle piste battute e quanto al fuoripista. Posso adattare il programma all’esperienza del tuo gruppo e al tuo budget.",
    customizeStrong: "Mandami le date, il numero di partecipanti e il budget per ricevere un itinerario e un preventivo su misura.",
    customButton: "Personalizza il viaggio",
    final: "Organizziamo il tuo viaggio sulla neve?",
    book: "Prenota il viaggio",
    gallery: "Foto del viaggio invernale",
    price: "per l’intero gruppo privato",
    unsuitable: "Per le giornate di catski tutti devono avere esperienza in fuoripista. Se qualcuno del gruppo ha usato gli sci o lo snowboard solo sulle piste battute, dimmelo prima di prenotare. Possiamo dedicare più tempo alle piste.",
    includes: [
      "Accoglienza e trasferimenti da e per l’aeroporto.",
      "Trasporto privato per tutto il viaggio.",
      "7 pernottamenti con colazione.",
      "Accompagnamento di una guida di sci e snowboard.",
      "Due giornate sulle piste.",
      "Due giornate di freeride con la guida.",
      "Passeggiata a cavallo con guida.",
      "Dimostrazione di caccia tradizionale con l’aquila.",
      "Soste per le visite lungo il percorso.",
    ],
    excludes: ["Pranzi e cene.", "Spese personali.", "Acquisti personali."],
  },
  ru: {
    title: "Фрирайд в Кыргызстане — Каракол и Жыргалан за 8 дней",
    subtitle: "Из Бишкека едем в Каракол вдоль южного берега Иссык-Куля. Начинаем на трассах Каракола, два дня отводим на фрирайд с заброской на ратраке, а завершаем катание на курорте Ала-Тоо.",
    plan: "Спланировать поездку",
    home: "Главная",
    facts: [["Длительность", "8 дней / 7 ночей"], ["Группа", "1–3 человека"], ["Маршрут", "Бишкек — Каракол — Бишкек"], ["Катание", "2 дня на трассах · 2 дня кэт-ски по плану"]],
    introTitle: "Кэт-ски в Каракольском ущелье и Жыргалане",
    intro: <>В первый день на трассах <Link href="/places/karakol">Каракола</Link> гид оценит уровень группы. На четвёртый день тура планируем кататься в Каракольском ущелье, на пятый — в <Link href="/places/jyrgalan">долине Жыргалан</Link>. Поднимаемся в пассажирской кабине ратрака, а спускаемся с гидом на лыжах или сноубордах. Гид выбирает склон с учётом видимости, состояния снега и лавинной обстановки. Если условия не позволяют выехать, меняем программу.</>,
    dayByDay: "Подробная программа",
    video: "Видео из экспедиции",
    included: "Что включено",
    excluded: "Не включено",
    prices: "Стоимость экспедиции",
    priceNote: "Ориентировочная цена указана за всю группу до трёх человек. Итоговая стоимость зависит от дат, числа участников и программы. Перед бронированием уточните, какие ски-пассы, заброски на ратраке и услуги проката входят в расчёт.",
    availabilityTitle: "Выберите дату выезда",
    availabilityIntro: "Выберите подходящие восемь дней и отправьте запрос. Я проверю, свободны ли эти даты.",
    availabilityNote: "Ближайший заезд по плану",
    askDates: "Узнать даты на следующую зиму",
    alternatives: "Короткие зимние туры по Кыргызстану",
    viewDates: "Показать даты заездов",
    chooseDate: "Выбрать эти даты",
    customize: "Хочется больше времени на трассах?",
    customizeText: "Расскажите, кто из вашей компании уже катался вне трасс и сколько дней вы хотите провести на курорте. Подберём программу под ваш уровень.",
    customizeStrong: "Укажите даты, число участников и бюджет, чтобы я мог рассчитать стоимость.",
    customButton: "Создать свой зимний тур",
    final: "Готовы к зимнему приключению?",
    book: "Забронировать этот тур",
    gallery: "Фотографии зимней экспедиции",
    price: "за частную экспедицию",
    unsuitable: "Для кэт-ски каждому участнику нужен опыт катания вне трасс. Если кто-то из вашей компании пока катается только на подготовленных склонах, скажите об этом до бронирования. Заложим больше времени на курортах.",
    includes: ["Встреча и трансфер в аэропорт.", "Транспортное сопровождение по маршруту.", "7 ночей проживания с завтраками.", "Услуги горнолыжного гида для лыжников и сноубордистов.", "Два дня катания на горнолыжных курортах.", "Два дня организованного фрирайда.", "Конная прогулка.", "Показательное выступление беркутчи.", "Посещение достопримечательностей по программе."],
    excludes: ["Обеды и ужины.", "Личные расходы.", "Личные покупки."]
  },
} as const;

export async function generateMetadata({ params }: PageProps<"/[lang]/winter-freeride">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return metadataFor(lang, "/winter-freeride");
}

export default async function WinterFreeride({ params }: PageProps<"/[lang]/winter-freeride">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = copy[lang];

  // Use the departure city’s date at request time, not the deployment date or the traveller’s zone.
  await connection();
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Bishkek" }).format(new Date());
  const upcoming = expeditionDates.filter(date => date.start >= today);
  const plan = (travelers?: number, custom = false, dates = "") => ({ pathname: "/plan-your-trip", query: { source: "winter-freeride-8-days", duration: "8", ...(travelers ? { travelers: String(travelers) } : {}), ...(dates ? { dates } : {}), trip: custom ? (lang === "fr" ? "Je souhaite organiser un séjour sur mesure à Karakol et à Jyrgalan selon nos dates, notre budget, la taille de notre groupe et le temps souhaité sur piste et hors-piste." : lang === "it" ? "Vorrei organizzare un viaggio su misura a Karakol e Jyrgalan in base alle date, al budget, al numero di partecipanti e al tempo da dedicare alla pista e al fuoripista." : lang === "ru" ? "Хочу индивидуальный зимний тур: бюджет, даты, количество участников и соотношение фрирайда и курортного катания." : "I would like a custom winter trip: budget, dates, group size, and preferred mix of freeride and resort riding.") : (lang === "fr" ? "Je souhaite réserver le séjour freeride de 8 jours à Karakol et à Jyrgalan, au Kirghizistan." : lang === "it" ? "Vorrei prenotare il viaggio freeride di 8 giorni a Karakol e Jyrgalan, in Kirghizistan." : lang === "ru" ? "Хочу забронировать 8-дневную зимнюю горнолыжную экспедицию по Кыргызстану." : "I would like to book the 8-day Winter Ski & Snowboard Expedition.") } });
  return <main className="winter-page journey-detail--article">
    <header className="k360-header winter-site-header"><Link className="k360-brand" href="/"><SiteMark/></Link><nav className="k360-desktop-nav" aria-label={lang === "fr" ? "Navigation principale" : lang === "it" ? "Navigazione principale" : lang === "ru" ? "Главное меню" : "Primary navigation"}><HomeNavLinks /><Messengers compact /><LanguageSwitcher inline /><Link className="k360-header-cta" href="/plan-your-trip">{t.plan}</Link></nav><div className="k360-mobile-actions"><LanguageSwitcher inline /><MobileNav className="k360-mobile-menu"><nav aria-label={lang === "fr" ? "Menu mobile" : lang === "it" ? "Menu per dispositivi mobili" : lang === "ru" ? "Мобильное меню" : "Mobile navigation"}><HomeNavLinks /><Link className="k360-mobile-menu-cta" href="/plan-your-trip">{t.plan}</Link><Messengers /></nav></MobileNav></div></header>
    <div className="winter-shell"><nav className="winter-breadcrumbs" aria-label={lang === "fr" ? "Fil d’Ariane" : lang === "it" ? "Percorso di navigazione" : lang === "ru" ? "Хлебные крошки" : "Breadcrumbs"}><BackButton inline /><span>/</span><Link href="/">{t.home}</Link><span>/</span><span>{t.title}</span></nav><header className="winter-heading"><h1>{t.title}</h1><p>{t.subtitle}</p><dl>{t.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></header><figure className="winter-hero"><Image src="/winter/expedition/group-ski-tour.jpg" alt={lang === "fr" ? "Un groupe de skieurs traverse une combe enneigée au Kirghizistan" : lang === "it" ? "Un gruppo di sciatori attraversa una conca innevata in Kirghizistan" : lang === "ru" ? "Группа райдеров на заснеженном склоне" : "A group of riders on a snowy mountainside"} fill priority sizes="(max-width: 800px) calc(100vw - 34px), 1160px" /></figure></div>
    <TourRouteMap route={getTourRoute("winter-freeride")!} lang={lang} />
    <article className="winter-content">
      <section className="winter-overview"><h2>{t.introTitle}</h2><p>{t.intro}</p><p className="winter-suitability">{t.unsuitable}</p></section>
      <section>
        <h2>{t.dayByDay}</h2>
        <ol className="winter-itinerary">{itinerary[lang].map(([heading, paragraphs, overnight], index) => { const overview = itineraryOverview[lang][index]; return <li key={heading}><details open={index === 0}><summary><span className="winter-detail-day">{overview[0]}</span><span className="winter-detail-summary"><strong>{heading.replace(/^(?:Day|Jour|Giorno) \d+ — |^День \d+\. /, "")}</strong><small>{overview[1]} · {overnight || (lang === "fr" ? "jour de départ" : lang === "it" ? "giorno di partenza" : lang === "ru" ? "день вылета" : "departure day")}</small></span><i aria-hidden="true" /></summary><div className="winter-itinerary-detail">{paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></details></li>; })}</ol>
      </section>
      <section className="winter-availability" aria-labelledby="winter-availability-title">
        {upcoming.length ? <>
          <div className="winter-availability-heading">
            <div>
              <span className="winter-section-kicker">{lang === "fr" ? "DÉPARTS · HIVER 2026/27" : lang === "it" ? "PARTENZE · INVERNO 2026/27" : lang === "ru" ? "ЗАЕЗДЫ · ЗИМА 2026/27" : "START DATES · WINTER 2026/27"}</span>
              <h2 id="winter-availability-title">{t.availabilityTitle}</h2>
              <p>{t.availabilityIntro}</p>
            </div>
            <span className="winter-availability-note">{t.availabilityNote}<br /><strong>{upcoming[0][lang]}</strong></span>
          </div>
          <details className="winter-availability-details">
            <summary><span>{t.viewDates}</span><i aria-hidden="true" /></summary>
            <ul className="winter-calendar">
              {upcoming.map(date => (
                <li key={date.start}>
                  <Link className="winter-calendar-card" href={plan(undefined, false, `${date.start} — ${date.end}`)}>
                    <strong>{date[lang]}</strong>
                    <small>{lang === "fr" ? "8 jours" : lang === "it" ? "8 giorni" : lang === "ru" ? "8 дней" : "8 days"}</small>
                    <span className="winter-calendar-cta">{t.chooseDate}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        </> : <div className="winter-availability-heading">
          <h2 id="winter-availability-title">{t.askDates}</h2>
          <Link className="k360-secondary-button" href={plan(undefined, true)}>{t.customButton}</Link>
        </div>}
      </section>
      <section className="winter-riding-notes" aria-labelledby="riding-notes">
          <h2 id="riding-notes">{lang === "fr" ? "Avant de faire vos bagages" : lang === "it" ? "Prima di preparare i bagagli" : lang === "ru" ? "Что обсудить с гидом до выезда" : "Before you pack"}</h2>
          {lang === "ru" ? <>
            <p><strong>Вспомните последний выезд за пределы трасс.</strong> Где катались, какой был снег, что далось трудно? Это поможет мне подобрать спуски для всей группы. Посмотрите, как прошёл <Link href="/journeys/freeride-in-jyrgalan">мой день фрирайда в Жыргалане</Link>.</p>
            <p><strong>Сверим снаряжение.</strong> Напишите, что привезёте с собой и что хотите взять напрокат. Для фрирайда каждому нужны лавинный датчик, щуп, лопата и навыки работы с ними. Уточните у страховщика, покрывает ли полис внетрассовое катание и спасательные работы в горах.</p>
            <p><strong>Проверим, что открыто.</strong> Перед поездкой на Ала-Тоо я смотрю, <a href="https://alatooresort.kg/en/lifts/" target="_blank" rel="noopener noreferrer">какие трассы и подъёмники работают</a>. В Instagram можно посмотреть <a href="https://www.instagram.com/zakirov_emil_trvl/reel/DgxAvfMIQZ5/" target="_blank" rel="noopener noreferrer">мои спуски на Ала-Тоо</a>.</p>
            <p><Link href="/experiences/skiing-freeride#karkyra">Снегоходы в Каркыре</Link> можно заказать отдельно, если хочется провести день в горах без лыж.</p>
          </> : lang === "fr" ? <>
            <p><strong>Racontez-moi votre dernière sortie hors-piste.</strong> Où avez-vous skié, comment était la neige et quelles difficultés avez-vous rencontrées ? Vos réponses m’aident à choisir des itinéraires pour tout le groupe. Pour vous faire une idée de la journée, lisez <Link href="/journeys/freeride-in-jyrgalan">le récit de ma sortie à Jyrgalan</Link>.</p>
            <p><strong>Faites le point sur le matériel.</strong> Dites-moi ce que vous apportez et ce que vous souhaitez louer. Pour le freeride, chacun doit avoir un détecteur de victimes d’avalanche (DVA), une pelle et une sonde, et savoir s’en servir. Vérifiez auprès de votre assureur que votre contrat couvre le hors-piste et les secours en montagne.</p>
            <p><strong>Vérifiez l’ouverture des pistes.</strong> Avant de partir pour Ala-Too, je vérifie <a href="https://alatooresort.kg/en/lifts/" target="_blank" rel="noopener noreferrer">quelles pistes et remontées sont ouvertes</a>. Sur Instagram, je vous montre <a href="https://www.instagram.com/zakirov_emil_trvl/reel/Dg1iHeyoGCi/" target="_blank" rel="noopener noreferrer">mes préparatifs du matin</a> et <a href="https://www.instagram.com/zakirov_emil_trvl/reel/DgxAvfMIQZ5/" target="_blank" rel="noopener noreferrer">mes descentes à Ala-Too</a>.</p>
            <p>Envie de passer une journée en montagne sans les skis ? Je peux aussi vous proposer une <Link href="/experiences/skiing-freeride#karkyra">sortie en motoneige à Karkyra</Link>, à réserver séparément.</p>
          </> : lang === "it" ? <>
            <p><strong>Raccontami la tua ultima uscita in fuoripista.</strong> Dove hai sciato, che neve hai trovato e quali difficoltà hai incontrato? Mi aiuta a scegliere le discese adatte a tutto il gruppo. Per farti un’idea di come si svolge la giornata, leggi <Link href="/journeys/freeride-in-jyrgalan">il racconto della mia uscita a Jyrgalan</Link>.</p>
            <p><strong>Controlla l’attrezzatura.</strong> Dimmi cosa porti e cosa ti serve a noleggio. Per il freeride, verifica che tutti abbiano un apparecchio di ricerca in valanga (ARTVA), una pala e una sonda e sappiano usarli. Chiedi alla tua assicurazione se la polizza copre il fuoripista e il soccorso in montagna.</p>
            <p><strong>Verifica l’apertura degli impianti.</strong> Prima di partire per Ala-Too controllo <a href="https://alatooresort.kg/en/lifts/" target="_blank" rel="noopener noreferrer">quali piste e impianti sono aperti</a>. Su Instagram puoi vedere <a href="https://www.instagram.com/zakirov_emil_trvl/reel/Dg1iHeyoGCi/" target="_blank" rel="noopener noreferrer">come mi preparo al mattino</a> e <a href="https://www.instagram.com/zakirov_emil_trvl/reel/DgxAvfMIQZ5/" target="_blank" rel="noopener noreferrer">le mie discese ad Ala-Too</a>.</p>
            <p>Se vuoi trascorrere una giornata in montagna senza sci, chiedimi dell’<Link href="/experiences/skiing-freeride#karkyra">escursione in motoslitta a Karkyra</Link>. Si prenota a parte.</p>
          </> : <>
            <p><strong>Tell me about your last off-piste day.</strong> Where did you ride, what was the snow like and how did you find it? That helps me plan for everyone in your group. You can see how a day in the valley unfolds in <Link href="/journeys/freeride-in-jyrgalan">my Jyrgalan trip report</Link>.</p>
            <p><strong>Check your kit.</strong> Let me know what you’re bringing and what you need to rent. For the freeride days, check that everyone has an avalanche transceiver, shovel and probe and knows how to use them. Confirm with your insurer that your cover includes off-piste riding and mountain rescue.</p>
            <p><strong>Check the lifts.</strong> Before heading to Ala-Too, I check <a href="https://alatooresort.kg/en/lifts/" target="_blank" rel="noopener noreferrer">which lifts and runs are open</a>. Watch <a href="https://www.instagram.com/zakirov_emil_trvl/reel/Dg1iHeyoGCi/" target="_blank" rel="noopener noreferrer">my morning preparations</a> and <a href="https://www.instagram.com/zakirov_emil_trvl/reel/DgxAvfMIQZ5/" target="_blank" rel="noopener noreferrer">my runs at Ala-Too</a> on Instagram.</p>
            <p>For a day exploring the mountains without skis, ask about a separate <Link href="/experiences/skiing-freeride#karkyra">snowmobile tour in Karkyra</Link>.</p>
          </>}
      </section>
    </article>
    <FieldClips lang={lang} clips={winterClips} title={lang === "fr" ? "L’hiver en montagne" : lang === "it" ? "Inverno in montagna" : lang === "ru" ? "Зима в горах" : "Winter in the mountains"} />
    <WinterMedia heading={t.video} videos={lang === "fr" ? videos.map((video, i) => ({ ...video, title: i === 0 ? "Freeride au Kirghizistan" : "Ski et snowboard au Kirghizistan" })) : lang === "it" ? videos.map((video, i) => ({ ...video, title: i === 0 ? "Freeride in Kirghizistan" : "Sci e snowboard in Kirghizistan" })) : videos} reelUrl="https://www.instagram.com/reel/DVX-Z75CIWX/?utm_source=ig_embed&utm_campaign=loading" reelLabel={lang === "fr" ? "Voir la vidéo sur Instagram" : lang === "it" ? "Guarda il video su Instagram" : lang === "ru" ? "Смотреть Reel в Instagram" : "Watch the Reel on Instagram"} />
    <JourneyPhotoAlbum heading={t.gallery} images={photoAlbum} locale={lang} />
    <section className="winter-inclusions"><div className="winter-shell winter-inclusion-grid"><div><h2>{t.included}</h2><ul>{t.includes.map((item) => <li key={item}>{item}</li>)}</ul></div><div><h2>{t.excluded}</h2><ul>{t.excludes.map((item) => <li key={item}>{item}</li>)}</ul></div></div></section>
    <section className="winter-pricing"><div className="winter-shell"><h2>{t.prices}</h2><div className="winter-price-grid"><article><p>{lang === "fr" ? "8 jours · séjour privé" : lang === "it" ? "8 giorni · viaggio privato" : lang === "ru" ? "8 дней · частная экспедиция" : "8 days · private expedition"}</p><strong>196 300 KGS (≈ $2,245 / €2,090)</strong><span>{t.price}</span><Link className="k360-primary-button" href={plan()}>{t.book}</Link></article></div><p className="winter-price-note">{t.priceNote}<TourPaymentNote lang={lang}/></p></div></section>
    <section className="winter-custom"><div className="winter-shell"><h2>{t.customize}</h2><p>{t.customizeText}</p><p><strong>{t.customizeStrong}</strong></p><Link className="k360-secondary-button" href={plan(undefined, true)}>{t.customButton}</Link></div></section>
    <section className="winter-custom">
      <div className="winter-shell winter-alternatives">
        <h2>{t.alternatives}</h2>
        {lang === "fr" ? <>
          <p>Pour deux journées sur les pistes de Karakol, choisissez un week-end au ski <Link href="/tours/ski-weekend-bishkek">au départ de Bichkek</Link> ou <Link href="/tours/ski-weekend-almaty">au départ d’Almaty</Link>.</p>
          <p>Vous voyagez sans skis ? L’<Link href="/tours/enilchek-winter-expedition">expédition de trois jours dans la vallée de Sary-Jaz</Link> prévoit deux nuits à Karakol pour consacrer la deuxième journée à l’ancien village minier d’<Link href="/places/enilchek">Enilchek</Link>.</p>
          <p>Plus exigeante, l’<Link href="/tours/kel-suu-winter-expedition">expédition de trois jours depuis Bichkek via Naryn</Link> se poursuit avec deux véhicules tout-terrain vers le <Link href="/places/kel-suu">lac Kel-Suu</Link>. La neige peut imposer un demi-tour. Pour les deux circuits, contactez-nous au moins 14 jours à l’avance pour les permis d’accès à la zone frontalière.</p>
        </> : lang === "it" ? <>
          <p>Per due giornate sulle piste di Karakol, scegli un weekend sulla neve <Link href="/tours/ski-weekend-bishkek">da Bishkek</Link> o <Link href="/tours/ski-weekend-almaty">da Almaty</Link>.</p>
          <p>Viaggi senza sci? Il <Link href="/tours/enilchek-winter-expedition">tour di tre giorni nella valle di Sary-Jaz</Link> prevede due notti a Karakol per dedicare il secondo giorno all’ex villaggio minerario di <Link href="/places/enilchek">Enilchek</Link>.</p>
          <p>Per un viaggio più impegnativo scegli la <Link href="/tours/kel-suu-winter-expedition">spedizione di tre giorni da Bishkek via Naryn</Link>. Da Naryn si prosegue con due fuoristrada verso il <Link href="/places/kel-suu">lago Kel-Suu</Link>. La neve può costringerci a tornare indietro. Per entrambi i viaggi contattaci almeno 14 giorni prima per i permessi di accesso alla zona di confine.</p>
        </> : lang === "ru" ? <>
          <p>Чтобы провести два дня на трассах Каракола, выбирайте горнолыжные выходные <Link href="/tours/ski-weekend-bishkek">из Бишкека</Link> или <Link href="/tours/ski-weekend-almaty">из Алматы</Link>.</p>
          <p>Едете без лыж? В <Link href="/tours/enilchek-winter-expedition">трёхдневной экспедиции по долине Сары-Джаз</Link> обе ночи проведём в Караколе, а второй день посвятим поездке в бывший шахтёрский посёлок <Link href="/places/enilchek">Энильчек</Link>.</p>
          <p>Более сложный вариант — <Link href="/tours/kel-suu-winter-expedition">три дня из Бишкека через Нарын</Link>. От Нарына едем на двух внедорожниках к <Link href="/places/kel-suu">озеру Кёль-Суу</Link>. Из-за снега иногда приходится разворачиваться раньше. Для обеих экспедиций нужны погранпропуска. Напишите нам минимум за 14 дней до поездки.</p>
        </> : <>
          <p>For two days on the pistes at Karakol, choose a ski weekend <Link href="/tours/ski-weekend-bishkek">from Bishkek</Link> or <Link href="/tours/ski-weekend-almaty">from Almaty</Link>.</p>
          <p>Travelling without skis? Stay two nights in Karakol to explore the former mining village of <Link href="/places/enilchek">Enilchek</Link> on a <Link href="/tours/enilchek-winter-expedition">three-day trip through the Sary-Jaz Valley</Link>.</p>
          <p>For a more demanding trip, the <Link href="/tours/kel-suu-winter-expedition">three-day expedition from Bishkek via Naryn</Link> uses two 4×4s to approach <Link href="/places/kel-suu">Lake Kel-Suu</Link>. Snow can cut the journey short. For either expedition, contact us at least 14 days ahead for border permits.</p>
        </>}
      </div>
    </section>
    <ReadingLinks lang={lang} items={["snow"]} />
    <TripCallout heading={t.final} links={[
      { label: t.book, href: plan() },
      { label: t.customButton, href: plan(undefined, true), variant: "secondary" },
    ]} />
  </main>;
}
