import { expeditions, expeditionForPath, expeditionEditions } from "./expedition-highlights";
import tourOffers from "./travel/tour-offers.json";
import { guideDescription, guideEdition } from "@/lib/guide-edition";
import type { Metadata } from "next";
import { locales, type Locale } from "./i18n";
import { activities } from "./activities";
import { journeys } from "./journeys";
import { findGuide, travelGuides } from "./travel-guides";
import { enilchekWinterImage, enilchekWinterSlug } from "./enilchek-winter";
import { kelSuuWinterImages, kelSuuWinterSlug } from "./kel-suu-winter";
import { weekendImages } from "./winter-weekends";
import {winterOffers,winterExperiencePath} from "./winter-offers";
import { isPlaceSlug, placeSlugs } from "./place-slugs";
import { placeCopy, placeIndex, placeInfo, regions } from "./places/catalog";
import { rentalDetails } from "./rental-details";

export const siteOrigin = "https://www.kyrgyzstan360.com";
type Copy = { title: string; description: string };
type Entry = { en: Copy; ru: Copy; fr: Copy; it: Copy; image?: string; kind?: "trip" | "story" };
const entry = (enTitle: string, enDescription: string, ruTitle: string, ruDescription: string, it: Copy, fr: Copy, image?: string, kind?: Entry["kind"]): Entry => ({
  it, fr, en: { title: enTitle, description: enDescription }, ru: { title: ruTitle, description: ruDescription }, image, kind,
});

export const staticSeo: Record<string, Entry> = {
  "/kyrgyzmap": entry(
    "Kyrgyzstan Travel Map & Offline Routes | KyrgyzMap",
    "Plan a road trip on an interactive map of Kyrgyzstan. Check driving times and costs, pick overnight stops and download saved routes for offline use.",
    "Интерактивная карта Кыргызстана для путешествий | KyrgyzMap", "Выберите на карте Кыргызстана озёра, перевалы и ночёвки. Посмотрите фотографии мест, советы Эмиля и пример маршрута со сметой в PDF.",
    { title: "Mappa interattiva del Kirghizistan | KyrgyzMap", description: "Organizza un viaggio fai da te in Kirghizistan. Confronta i tempi di guida, scegli dove dormire e consulta offline gli itinerari salvati e il budget in PDF." },
    { title: "Carte interactive du Kirghizistan | KyrgyzMap", description: "Préparez votre road trip au Kirghizistan. Comparez les temps de trajet, estimez votre budget et consultez vos itinéraires enregistrés hors ligne." },
    "/kyrgyzmap-full.png",
  ),
  "/road-trip-planner": entry(
    "Kyrgyzstan Road Trip Planner for 1, 2 or 5 Days",
    "Plan a drive from Bishkek to Ala-Archa, Chong-Kemin or Issyk-Kul. Check daily driving times and overnight stops, then open the itinerary on KyrgyzMap.",
    "Планировщик маршрутов по Кыргызстану на машине", "Выберите поездку из Бишкека на 1, 2 или 5 дней. Сравните время за рулём, километраж и ночёвки по дням и откройте остановки на карте.",
    { title: "Kirghizistan in auto in 1, 2 o 5 giorni", description: "Tre itinerari da Bishkek ad Ala-Archa, a Chon-Kemin o al lago Issyk-Kul. Scopri dove dormire, quanti chilometri fare al giorno e come personalizzare la mappa." },
    { title: "Road trip au Kirghizistan en 1, 2 ou 5 jours", description: "De Bichkek à Ala-Archa, à Chon-Kemin ou au lac Issyk-Koul, comparez les temps de trajet et les étapes où dormir. Adaptez chaque itinéraire sur la carte." },
    "/journeys/12-days/route-planning.jpeg",
  ),
  "/trip-calculator": entry(
    "Kyrgyzstan Travel Cost Calculator for 2 or 4",
    "How much does a 5-day trip to Issyk-Kul cost? Compare a 4×4 rental and a driver-guide for 2 or 4 people, including fuel, meals and 4 nights.",
    "Калькулятор стоимости поездки по Кыргызстану", "Сравните аренду внедорожника и джип-тур с гидом для двоих или четверых. Пример на пять дней с расходами на дорогу, жильё, питание и отдельным залогом.",
    { title: "Quanto costa un viaggio in Kirghizistan?", description: "Calcola il costo di 5 giorni sul lago Issyk-Kul per 2 o 4 persone. Confronta noleggio 4×4 e tour con guida, con carburante, pasti e 4 notti inclusi." },
    { title: "Budget voyage au Kirghizistan à 2 ou à 4", description: "Estimez le budget par personne pour 5 jours au lac Issyk-Koul. Comparez la location d’un 4×4 et le circuit avec chauffeur-guide, repas et 4 nuits compris." },
    "/journeys/12-days/winding-mountain-road.jpeg",
  ),
  "/guides": entry("Kyrgyzstan Travel Tips from a Local Guide", "Plan your trip with Emil’s guides to ski areas, mountain lakes, hiking transfers, road trip costs and itineraries across Central Asia.", "Советы гида по путешествиям в Кыргызстане", "Эмиль Закиров объясняет, как спланировать поездку по Кыргызстану, рассчитать расходы, добраться до горных озёр и выбрать место для катания.", { title: "Kirghizistan Consigli di viaggio da una guida locale", description: "Organizza il tuo viaggio con le guide di Emil per le aree sciistiche, i laghi di montagna, i trasferimenti escursionistici, i costi di viaggio e gli itinerari in tutta l’Asia Centrale." }, { title: "Voyage au Kirghizistan, les conseils d’un guide local", description: "Planifiez votre voyage avec Emil, des guides de domaines skiables, des lacs de montagne, des transferts de randonnée, des coûts de voyage et des itinéraires à travers l’Asie centrale." }, "/journeys/12-days/hero-mountain-road.jpeg"),
  "": entry("Kyrgyzstan Tours & Private Adventures", "Explore Kyrgyzstan and Central Asia with local guides: private road trips, mountain experiences and tailor-made itineraries.", "Туры по Кыргызстану и Центральной Азии", "Авторские путешествия с местными гидами: индивидуальные маршруты, горные приключения и джип-туры.", { title: "Kirghizistan Tours & avventure private", description: "Esplora il Kirghizistan e l'Asia Centrale con le guide locali: viaggi su strada privati, esperienze di montagna e itinerari su misura." }, { title: "Circuits et voyages sur mesure au Kirghizistan", description: "Explorez le Kirghizistan et l’Asie centrale avec des guides locaux : road trips privés, expériences de montagne et itinéraires sur mesure." }, "/hero-kyrgyzstan.jpg"),
  "/about-emil": entry("Emil Zakirov — Local Adventure Guide", "Meet Emil Zakirov, founder of Kyrgyzstan360, and discover his journey into mountain travel and guiding across Central Asia.", "Эмиль Закиров — гид по Кыргызстану", "Познакомьтесь с основателем Kyrgyzstan360, его историей и подходом к путешествиям по горам и дорогам Центральной Азии.", { title: "Emil Zakirov — Guida all'avventura locale", description: "Incontra Emil Zakirov, fondatore di Kyrgyzstan360, e scopri il suo viaggio in montagna e guida in tutta l'Asia centrale." }, { title: "Emil Zakirov, guide au Kirghizistan", description: "Voici Emil Zakirov, fondateur de Kyrgyzstan360, et découvrez son voyage en montagne et guidez à travers l’Asie centrale." }, "/founder-kyrgyzstan.jpg"),
  "/guide-book": entry("Kyrgyzstan Travel Guide 2027 (PDF)", guideDescription.en, "Путеводитель по Кыргызстану 2027", guideDescription.ru, { title: "Guida di viaggio in Kirghizistan 2027 (PDF)", description: guideDescription.it }, { title: "Guide de voyage au Kirghizistan 2027 (PDF)", description: guideDescription.fr }, "/guide-2027.webp"),
  "/journeys": entry("Travel Stories from Kyrgyzstan & Central Asia", "Discover real journeys, expedition stories and ideas for exploring Kyrgyzstan and Central Asia.", "Истории путешествий по Кыргызстану и Центральной Азии", "Реальные экспедиции, истории с дороги и идеи для будущих путешествий по Кыргызстану и Центральной Азии.", { title: "Storie di viaggio dal Kirghizistan & Asia Centrale", description: "Scoprite i veri viaggi, le storie di spedizioni e le idee per esplorare il Kirghizistan e l'Asia Centrale." }, { title: "Récits de voyage au Kirghizistan et en Asie centrale", description: "Découvrez de véritables voyages, des histoires d’expédition et des idées pour explorer le Kirghizistan et l’Asie centrale." }),
  "/tours": entry("Summer and Winter Tours in Kyrgyzstan & Central Asia", "Compare private and group trips, from a ski weekend in Kyrgyzstan to a 25-day summer expedition across four countries. See prices, dates and itineraries.", "Летние и зимние туры по Кыргызстану и Центральной Азии", "Сравните летние и зимние туры, от выходных в горах Кыргызстана до экспедиции на 25 дней по четырём странам. Программы, даты и цены.", { title: "Tour in Kirghizistan e Asia centrale – Privati e di gruppo", description: "Confronta itinerari, prezzi e date dei tour in Kirghizistan. Dai viaggi in 4×4 di 6 o 7 giorni ai weekend sulla neve e ai circuiti in Asia centrale." }, { title: "Circuits au Kirghizistan et en Asie centrale", description: "Comparez nos circuits en 4×4 au départ de Bichkek, nos séjours au ski et nos voyages en Asie centrale. Retrouvez les dates, les prix et les étapes de chaque circuit." }, "/journeys/25-days/central-asia-river-crossing.jpg"),
  "/trips": entry("Kyrgyzstan Trip Ideas & Itineraries", "Explore mountains, lakes and winter adventure formats; choose a starting point for your own Kyrgyzstan itinerary.", "Идеи путешествий и маршруты по Кыргызстану", "Горы, озёра и зимние приключения: выберите основу для индивидуального маршрута по Кыргызстану.", { title: "Idee di viaggio Kirghizistan & Itinerari", description: "Esplora montagne, laghi e formati di avventura invernale; scegli un punto di partenza per il tuo itinerario Kirghizistan." }, { title: "Idées de voyage et itinéraires du Kirghizistan", description: "Explorez les montagnes, les lacs et les formats d’aventure hivernale; choisissez un point de départ pour votre propre itinéraire au Kirghizistan." }),
  "/rent": entry(
    "Self-Drive 4×4 Rental in Bishkek, Kyrgyzstan",
    "Request a quote for a Toyota Land Cruiser 100 or Lexus LX 470 in Bishkek. Compare costs, deposits and routes. Ask about motorcycles and hiking gear.",
    "Аренда внедорожников 4×4 в Бишкеке, Кыргызстан", "Сравните Toyota Land Cruiser 100 и Lexus LX 470 для поездки из Бишкека. Узнайте стоимость и залог на свои даты. Также доступны мотоциклы и снаряжение.",
    { title: "Noleggio 4×4 a Bishkek, Kirghizistan", description: "Cerchi un fuoristrada senza conducente? Richiedi un preventivo per Toyota Land Cruiser 100 o Lexus LX 470. Verifica cauzione e piste consentite." },
    { title: "Location de 4×4 à Bichkek au Kirghizistan", description: "Louez un 4×4 sans chauffeur au départ de Bichkek. Demandez un devis pour un Land Cruiser 100 ou un Lexus LX 470. Location de moto et matériel de randonnée." },
    "/journeys/25-days/central-asia-river-road-4x4.jpg",
  ),
  "/plan-your-trip": entry("Plan Your Trip to Kyrgyzstan", "Tell us your dates, interests and group size. Our local team will help plan a journey around you.", "Спланируйте поездку по Кыргызстану", "Расскажите о датах, интересах и составе группы — местная команда поможет подобрать маршрут.", { title: "Organizza il tuo viaggio in Kirghizistan", description: "Dicci le tue date, interessi e dimensioni del gruppo. Il nostro team locale ti aiuterà a pianificare un viaggio intorno." }, { title: "Planifiez votre voyage au Kirghizistan", description: "Dites-nous vos dates, vos intérêts et votre taille de groupe. Notre équipe locale vous aidera à planifier un voyage autour de vous." }),
  "/winter-freeride": entry("8-Day Kyrgyzstan Cat Skiing & Freeride Tour", "Join a private trip from Bishkek with two resort days and two planned cat skiing days in Karakol Gorge and Jyrgalan. See the route, dates and price.", "Фрирайд и кэт-ски в Караколе и Жыргалане за 8 дней", "Зимний тур из Бишкека для лыжников и сноубордистов с опытом. Два дня катания на курортах и два запланированных выезда на ратраке. Даты и цена за группу.", { title: "Catski e freeride in Kirghizistan in 8 giorni", description: "Parti da Bishkek per sciare a Karakol e ad Ala-Too. In programma due giornate di catski nella gola di Karakol e a Jyrgalan. Itinerario, date e prezzi." }, { title: "Cat ski et freeride au Kirghizistan en 8 jours", description: "Depuis Bichkek, combinez les pistes de Karakol et d’Ala-Too avec deux journées de cat ski prévues à Karakol et Jyrgalan. Programme, dates et prix." }, "/winter/expedition/group-ski-tour.jpg", "trip"),
  "/legal": entry("Legal Information", "Information about Kyrgyzstan360, tour booking, payment and cancellation policies.", "Юридическая информация", "Информация о Kyrgyzstan360, бронировании туров, оплате и правилах отмены.", { title: "Informazioni legali", description: "Informazioni su Kyrgyzstan360, prenotazione tour, pagamento e cancellazione politiche." }, { title: "Informations juridiques", description: "Informations sur Kyrgyzstan360, réservation de tour, le paiement et les conditions d’annulation." }),
  "/privacy": entry("Privacy Policy", "Learn how Kyrgyzstan360 handles personal information and protects visitor privacy.", "Политика конфиденциальности", "Узнайте, как Kyrgyzstan360 обрабатывает персональные данные и защищает конфиденциальность посетителей.", { title: "Informativa sulla privacy", description: "Scopri come Kyrgyzstan360 gestisce le informazioni personali e protegge la privacy dei visitatori." }, { title: "Politique de confidentialité", description: "Apprenez comment Kyrgyzstan360 traite les renseignements personnels et protège la vie privée des visiteurs." }),
  "/terms": entry("Booking & Travel Terms", "Read the terms and conditions for booking and participating in Kyrgyzstan360 travel experiences.", "Условия бронирования и путешествий", "Правила бронирования и участия в путешествиях Kyrgyzstan360.", { title: "Termini di prenotazione e di viaggio", description: "Leggi i termini e le condizioni per la prenotazione e partecipando Kyrgyzstan360 esperienze di viaggio." }, { title: "Conditions de réservation et de voyage", description: "Lire les termes et conditions de réservation et de participation Kyrgyzstan360 expérience de voyage." }),
  "/cookies": entry("Cookie Policy", "Learn about cookies and privacy choices on the Kyrgyzstan360 website.", "Политика файлов cookie", "Информация об использовании файлов cookie и настройках конфиденциальности сайта Kyrgyzstan360.", { title: "Informativa sui cookie", description: "Scopri i cookie e le scelte sulla privacy Kyrgyzstan360 sito web." }, { title: "Politique relative aux cookies", description: "Découvrez les cookies et les choix de confidentialité sur le Kyrgyzstan360 site Web." }),
};

function tourCopy(lang: "fr" | "it", key: keyof typeof expeditions) {
  const { title, description } = expeditionEditions[lang][key];
  return { title, description };
}

export const tourSeo: Record<string, Entry> = {
  "central-asia-25-days": entry(
    expeditions["central-asia-25-days"].title, expeditions["central-asia-25-days"].description,
    "Тур по Центральной Азии на 25 дней из Ташкента в Алматы",
    "Узбекистан, Таджикистан, Кыргызстан и Казахстан с Эмилем. Карта, программа на 25 дней, ночёвки и стоимость индивидуальной экспедиции для группы до четырёх человек.",
    tourCopy("it", "central-asia-25-days"), tourCopy("fr", "central-asia-25-days"),
    "/journeys/25-days/central-asia-tiled-arch-orange.jpg", "trip",
  ),
  "osh-to-bishkek": entry(
    expeditions["osh-to-bishkek"].title, expeditions["osh-to-bishkek"].description,
    "Джип-тур из Оша в Бишкек за 12 дней",
    "Из Оша через Сары-Челек и Сон-Куль к Кёль-Суу и горячим источникам Энылчека. Карта, программа на 12 дней, все 11 ночёвок и стоимость тура для вашей группы.",
    tourCopy("it", "osh-to-bishkek"), tourCopy("fr", "osh-to-bishkek"),
    "/journeys/12-days/camp-by-lake.jpeg", "trip",
  ),
  "highland-loop": entry("10-Day Private 4×4 Tour of Kyrgyzstan", "Ride through Chon-Kemin, visit Tash Rabat, take a boat on Kel-Suu and explore Enilchek and Karkyra. See all ten days and nine overnight stops on the map.", "Большое путешествие по Кыргызстану на джипе за 10 дней", "Из Бишкека через Сон-Куль и Таш-Рабат к Кель-Суу, Энильчеку и Каркыре. Катер входит в стоимость. Программа на 10 дней, карта и девять ночёвок.", { title: "Tour privato di 10 giorni 4×4 del Kirghizistan", description: "Attraversate Chon-Kemin, visitate Tash Rabat, prendete una barca su Kel-Suu e esplorate Enilchek e Karkyra. Vedi tutti i dieci giorni e nove fermate pernottate sulla mappa." }, { title: "10 jours de visite privée 4×4 du Kirghizistan", description: "Parcourez Chon-Kemin, visitez Tash Rabat, prenez un bateau sur Kel-Suu et explorez Enilchek et Karkyra. Voir les dix jours et neuf arrêts de nuit sur la carte." }, "/journeys/12-days/son-kul-lake.jpeg", "trip"),
  [enilchekWinterSlug]: entry("Enilchek Winter 4×4 Tour from Bishkek", "Visit the former mining town of Enilchek via Karakol and Sary-Jaz Valley on a three-day trip. See Emil’s winter video, hot springs and border permit advice.", "Зимний джип-тур в Энильчек из Бишкека", "Три дня на внедорожнике через Каракол и долину Сары-Джаз к шахтёрскому посёлку Энильчек. Видео зимней поездки, горячие источники и сроки оформления пропуска.", { title: "Enilchek in inverno in 4×4 da Bishkek", description: "Tre giorni tra Karakol, la valle di Sary-Jaz e il villaggio minerario di Enilchek. Guarda il video di Emil e scopri come organizzare la visita e il permesso." }, { title: "Enilchek en hiver en 4×4 depuis Bichkek", description: "Trois jours par Karakol et la vallée de Sary-Jaz pour découvrir le village minier d’Enilchek. Vidéo d’Emil, sources chaudes et permis frontalier." }, enilchekWinterImage, "trip"),
  [kelSuuWinterSlug]: entry("Kel-Suu Lake in Winter | 3-Day 4×4 Tour", "Travel from Bishkek to Kel-Suu Lake via Naryn with two vehicles, a guide and a mechanic. Check the winter itinerary, border permit timing and group price.", "Зимняя экспедиция на замёрзшее озеро Кель-Суу", "Экстремальный джип-тур из Бишкека на 3 дня через Нарын: две машины, гид и механик. От 262 300 KGS (≈ $3,000) за экспедицию, бронирование за 14 дней.", { title: "Lago Kel-Suu in inverno in 4×4 da Bishkek", description: "Tre giorni da Bishkek al lago Kel-Suu via Naryn, con due fuoristrada, guida e meccanico. Scopri il prezzo per il gruppo e i tempi per il permesso." }, { title: "Lac Kel-Suu en hiver en 4×4 depuis Bichkek", description: "Rejoignez Kel-Suu par Naryn en trois jours, avec deux 4×4, un guide et un mécanicien. Consultez l’itinéraire, le tarif et les délais du permis frontalier." }, kelSuuWinterImages.lake, "trip"),
  "ski-weekend-bishkek": entry("Karakol Ski Weekend from Bishkek | Ala-Too", "Leave Bishkek on Friday evening for a ski weekend at Ala-Too and Karakol. Includes two nights and transfers from KGS 17,000 per person. Lift passes cost extra.", "Ала-Тоо Резорт и Каракол — тур из Бишкека", "Горнолыжный тур на выходные из Бишкека: два дня катания, проживание, трансфер. 17 000 сом (≈ $194) с человека; праздничные даты уточняйте.", { title: "Weekend sulla neve a Karakol da Bishkek", description: "Partenza il venerdì sera per due notti a Karakol e due giorni di sci ad Ala-Too e Karakol. Da 17.000 KGS a persona, trasferimenti inclusi e skipass esclusi." }, { title: "Week-end de ski à Karakol depuis Bichkek", description: "Départ le vendredi soir pour deux nuits à Karakol et deux jours de ski à Ala-Too et Karakol. Dès 17 000 KGS par personne, transferts inclus, hors forfaits." }, weekendImages["ski-weekend-bishkek"], "trip"),
  "ski-weekend-almaty": entry("Almaty to Karakol Ski Weekend | Ala-Too", "Plan a ski trip from Almaty to Kyrgyzstan. See the border crossing plan, two nights in Karakol and weekend skiing at Ala-Too and Karakol from KGS 26,200.", "Горнолыжный тур из Алматы в Каракол и Ала-Тоо Резорт", "Два дня катания в Кыргызстане с выездом из Алматы, проживанием и трансфером. От 26 200 KGS (≈ $300) с человека.", { title: "Weekend di sci da Almaty a Karakol", description: "Scia ad Ala-Too e Karakol in Kirghizistan con partenza da Almaty. Scopri come funziona il passaggio di frontiera e cosa include il prezzo da 26.200 KGS." }, { title: "Week-end de ski à Karakol depuis Almaty", description: "Depuis Almaty, skiez à Ala-Too et à Karakol au Kirghizistan. Deux nuits sur place, transferts et organisation du passage de la frontière. Dès 26 200 KGS." }, weekendImages["ski-weekend-almaty"], "trip"),
  individual: entry("6-Day Private Jeep Tour in Kyrgyzstan", "Choose your dates for a 4×4 trip from Bishkek to Song-Kul, Kel-Suu and Issyk-Kul. Compare guided and self-drive costs for two, including five nights.", "Индивидуальные туры по Кыргызстану с гидом", "Составьте личный маршрут: горные озёра, юрты, поездки на внедорожнике и приключения в вашем темпе.", { title: "Tour privato in 4×4 in Kirghizistan – 6 giorni", description: "Da Bishkek ai laghi Song-Kul, Kel-Suu e Issyk-Kul in 6 giorni. Scegli le date e confronta i costi per due persone con autista-guida o con un 4×4 a noleggio." }, { title: "Circuit privé en 4×4 au Kirghizistan – 6 jours", description: "De Bichkek aux lacs Son-Koul, Kel-Suu et Issyk-Koul, choisissez vos dates et comparez le budget pour deux avec chauffeur-guide ou en 4×4 de location." }, "/journeys/25-days/central-asia-highland-road.jpg", "trip"),
  group: entry("7-Day Group Jeep Tour in Kyrgyzstan", `Join a 4×4 tour from Bishkek to Song-Kul, Tash Rabat and Kel-Suu for ${tourOffers.group.en.amount} per person. See 2027 dates, six overnight stops and what’s included.`, "Групповой джип-тур по Кыргызстану на 7 дней", `Из Бишкека на Сон-Куль, в Таш-Рабат и к озеру Кель-Суу. ${tourOffers.group.ru.amount} с человека, шесть ночей включены. Маршрут по дням и даты выездов в 2027 году.`, { title: "Tour di gruppo in 4×4 in Kirghizistan – 7 giorni", description: `Da Bishkek a Song-Kul, Tash Rabat e Kel-Suu. ${tourOffers.group.it.amount} a persona per 7 giorni e 6 notti. Scegli una partenza del 2027 e richiedi un posto.` }, { title: "Kirghizistan en 4×4 – 7 jours en groupe", description: `Partez de Bichkek pour le Son-Koul, Tach Rabat et le lac Kel-Suu. ${tourOffers.group.fr.amount} par personne, six nuits incluses. Consultez les départs de 2027.` }, "/journeys/25-days/central-asia-river-crossing.jpg", "trip"),
  "extreme-group": entry("Adventure & Extreme Group Tours in Kyrgyzstan", "Discover challenging mountain routes and remote landscapes with experienced local support.", "Экстремальные групповые туры по Кыргызстану", "Откройте удалённые горные маршруты и приключения с поддержкой опытной местной команды.", { title: "Tour di gruppo Adventure & Extreme in Kirghizistan", description: "Scopri le vie di montagna difficili e i paesaggi remoti con un supporto locale esperto." }, { title: "Voyages d’aventure en groupe au Kirghizistan", description: "Découvrez les routes de montagne et les paysages reculés avec un soutien local expérimenté." }, "/journeys/25-days/central-asia-highland-road.jpg", "trip"),
};

const journeyFallback: Record<string, Entry> = {
  "private-adventure-with-friends": entry("A Private Trip to Song-Kul and Kel-Suu with Friends", "Plan a trip to Kyrgyzstan’s lakes with friends. Combine riding and hiking, spend a night in a yurt and decide where to add an extra day.", "С друзьями на Сон-Куль и Кёль-Суу", "Идея поездки по Кыргызстану для компании друзей. Где переночевать в юрте, прокатиться верхом и провести целый день у озера.", { title: "Un viaggio privato a Song-Kul e Kel-Suu con gli amici", description: "Organizza un viaggio ai laghi del Kirghizistan con gli amici. Combinate l'equitazione e l'escursionismo, trascorrete una notte in una yurt e decidete dove aggiungere una giornata in più." }, { title: "Un voyage privé à Son-Koul et Kel-Suu avec des amis", description: "Planifiez un voyage au Kirghizistan, lacs avec des amis. Combinez la randonnée et l’équitation, passez une nuit dans une yourte et décidez où ajouter une journée supplémentaire." }),
  "4x4-adventure-with-friends": entry("Kyrgyzstan by 4×4 with Friends", "Plan an eight-day highland loop from Bishkek. See where to spend the night, allow time for mountain passes and split the costs of a 4×4.", "Джип-путешествие с друзьями по Кыргызстану", "Как распределить восемь дней в горах, где ночевать по дороге к Кёль-Суу и как разделить расходы на внедорожник между друзьями.", { title: "Kirghizistan di 4×4 con gli amici", description: "Pianifica un anello di otto giorni di alta terra da Bishkek. Vedere dove trascorrere la notte, consentire il tempo per i passi di montagna e dividere i costi di un 4×4." }, { title: "Le Kirghizistan en 4×4 avec des amis", description: "Prévoyez une boucle de huit jours de Bichkek. Voir où passer la nuit, laisser du temps pour les cols de montagne et diviser les coûts d’un 4×4." }),
  "summer-festival-adventure": entry(
    "KOLFEST 2027 at Issyk-Kul | Kyrgyzstan 360 Camp",
    "Join our 40-person camp on the south shore of Issyk-Kul for KOLFEST, 16–18 July 2027. Bring your own tent or use our gear. Festival transfers available.",
    "KOLFEST 2027 на Иссык-Куле и лагерь Kyrgyzstan 360",
    "16–18 июля 2027 года на южном берегу Иссык-Куля пройдёт KOLFEST. Готовим лагерь на 40 человек с местами под свои палатки, готовыми комплектами и трансфером.", { title: "KOLFEST 2027 a Issyk-Kul | Kyrgyzstan 360 Camp", description: "Entra nel nostro campo da 40 persone sulla riva sud di Issyk-Kul per KOLFEST, 16-18 luglio 2027. Portate la vostra tenda o usate la nostra attrezzatura. Trasferimenti di festival disponibili." }, { title: "KOLFEST 2027 à Issyk-Koul | Camp Kyrgyzstan 360", description: "Rejoignez notre camp de 40 personnes sur la rive sud d’Issyk-Koul pour KOLFEST, 16-18 juillet 2027. Apportez votre propre tente ou utilisez notre équipement. Transferts de festivals disponibles." },
  ),
  "freeride-in-jyrgalan": entry("Cat Skiing in Jyrgalan and Karakol", "How does a snowcat day work? Compare off-piste skiing in Jyrgalan and Karakol Gorge with resort days and learn what to ask your guide before booking.", "Фрирайд в Жыргалане с выездом из Каракола", "Как совместить катание на трассах Каракола с выездом в Жыргалан, где переночевать и что обсудить с гидом до поездки.", { title: "Catski a Jyrgalan e Karakol", description: "Come si svolge una giornata di catski? Confronta il fuoripista con risalita in gatto delle nevi a Jyrgalan e Karakol con lo sci in pista." }, { title: "Le cat ski à Jyrgalan et à Karakol", description: "Comment se déroule une sortie en dameuse ? Comparez le hors-piste à Jyrgalan et dans les gorges de Karakol avec le ski en station. Les conseils d’Emil." }),
  "winter-adventures-kyrgyzstan": entry("Kyrgyzstan in Winter for Non-Skiers", "Plan a winter trip with snowmobiling in Karkyra, a horse ride near Karakol or a 4×4 tour to Enilchek or Kel-Suu. See how to plan around friends who ski.", "Зима в Кыргызстане для тех, кто не катается на лыжах", "Каньоны Ак-Сая, скалы Джети-Огуза и прогулка верхом в Каракольском ущелье. Идеи для зимней поездки в компании лыжников.", { title: "Il Kirghizistan in inverno per chi non scia", description: "Cosa fare mentre gli amici sciano? Prova la motoslitta a Karkyra, vai a cavallo a Karakol o viaggia in fuoristrada fino a Enilchek o al lago Kel-Suu." }, { title: "Le Kirghizistan en hiver sans skier", description: "Que faire au Kirghizistan si vos amis skient ? Essayez la motoneige à Karkyra, une balade à cheval à Karakol ou une sortie en 4×4 à Enilchek ou Kel-Suu." }),
  "fwtq-kyrgyzstan": entry("Planning Travel Around FWTQ in Kyrgyzstan", "Plan transfers, accommodation and free days around your FWTQ schedule. Check dates, event registration and venue access with the organisers.", "Как спланировать поездку на FWTQ в Кыргызстане", "Что уточнить у организаторов соревнований, как выбрать ночёвки и трансфер и где покататься в свободные дни рядом с Караколом.", { title: "Pianificazione di viaggi intorno a FWTQ in Kirghizistan", description: "Pianifica trasferimenti, alloggio e giorni liberi intorno al tuo programma FWTQ. Date di controllo, registrazione eventi e accesso alle sedi con gli organizzatori." }, { title: "Planification des voyages autour de la FWTQ au Kirghizistan", description: "Planifiez des transferts, un hébergement et des jours gratuits autour de votre horaire FWTQ. Vérifier les dates, l’inscription à l’événement et l’accès au lieu avec les organisateurs." }),
};

const winterJourneys = new Set(["/journeys/freeride-in-jyrgalan", "/journeys/winter-adventures-kyrgyzstan"]);
const winterItineraries: Record<string, string[]> = {
  "/tours/ski-weekend-bishkek": ["Bishkek", "Karakol", "Ala-Too Resort", "Karakol Ski Resort", "Bishkek"],
  "/tours/ski-weekend-almaty": ["Almaty", "Karakol", "Ala-Too Resort", "Karakol Ski Resort", "Almaty"],
  "/winter-freeride": ["Bishkek", "Issyk-Kul", "Karakol Ski Resort", "Karakol Gorge", "Jyrgalan Valley", "Ala-Too Resort", "Karakol Gorge", "Bishkek"],
  ["/tours/" + enilchekWinterSlug]: ["Bishkek", "Karakol", "Sary-Jaz Valley", "Enilchek", "Karakol", "Bishkek"],
  ["/tours/" + kelSuuWinterSlug]: ["Bishkek", "Naryn", "Kel-Suu Lake", "Naryn", "Bishkek"],
};

const russianWinterPlaces: Record<string, string> = {
  Bishkek: "Бишкек", Almaty: "Алматы", Karakol: "Каракол", "Issyk-Kul": "Иссык-Куль",
  "Karakol Gorge": "Каракольское ущелье", "Jyrgalan Valley": "Долина Жыргалан",
  "Karakol Ski Resort": "Горнолыжная база Каракол", "Ala-Too Resort": "Ала-Тоо Резорт",
  "Sary-Jaz Valley": "Долина Сары-Джаз", Enilchek: "Энильчек", Naryn: "Нарын", "Kel-Suu Lake": "Озеро Кель-Суу",
};

function winterPlace(name: string, locale: Locale) {
  if (locale === "ru") return russianWinterPlaces[name] ?? name;
  if (locale === "fr" && name === "Bishkek") return "Bichkek";
  if (locale === "fr" && name === "Issyk-Kul") return "Issyk-Koul";
  const names: Record<string, [string, string]> = {
    "Karakol Gorge": ["Gorges de Karakol", "Gola di Karakol"],
    "Karakol Ski Resort": ["Station de ski de Karakol", "Comprensorio sciistico di Karakol"],
    "Jyrgalan Valley": ["Vallée de Jyrgalan", "Valle di Jyrgalan"],
    "Sary-Jaz Valley": ["Vallée de Sary-Jaz", "Valle di Sary-Jaz"],
    "Kel-Suu Lake": ["Lac Kel-Suu", "Lago Kel-Suu"],
  };
  return names[name]?.[locale === "fr" ? 0 : 1] ?? name;
}

export function publicSeoEntries(): Record<string, Entry> {
  return {
    ...staticSeo,
    ...rentalDetails,
    "/places": { ...placeIndex, image: placeInfo["kel-suu"].image },
    ...Object.fromEntries(placeSlugs.map(slug => [
      "/places/" + slug, { ...placeCopy[slug], image: placeInfo[slug].image } satisfies Entry,
    ])),
    ...Object.fromEntries(travelGuides.map(g => ["/guides/" + g.slug,
      entry(g.en.title, g.en.description, g.ru.title, g.ru.description, g.it, g.fr, g.image, "story")])),
    ...Object.fromEntries(Object.entries(tourSeo).map(([slug, data]) => ["/tours/" + slug, data])),
    ...Object.fromEntries(activities.map(a => ["/experiences/" + a.slug, entry(
      "/experiences/" + a.slug === winterExperiencePath ? "Kyrgyzstan Winter Tours | Skiing & Snowmobiling" : a.en.title + " in Kyrgyzstan",
      "/experiences/" + a.slug === winterExperiencePath
        ? "Compare Karakol ski holidays, cat skiing in Jyrgalan, snowmobile tours in Karkyra and winter 4×4 trips to Enilchek and Kel-Suu. See routes and prices."
        : a.en.summary,
      "/experiences/" + a.slug === winterExperiencePath ? "Зимние туры по Кыргызстану — лыжи, снегоходы и джипы" : a.ru.title + " в Кыргызстане",
      "/experiences/" + a.slug === winterExperiencePath
        ? "Сравните лыжные выходные в Караколе, кэт-ски в Жыргалане, снегоходы в Каркыре и зимние джип-туры в Энильчек и на Кель-Суу. Программы и цены."
        : a.ru.summary,
      "/experiences/" + a.slug === winterExperiencePath
        ? { title: "Kirghizistan in inverno | Sci e motoslitta", description: "Confronta i weekend di sci a Karakol, il catski a Jyrgalan, le escursioni in motoslitta a Karkyra e i tour in 4×4 a Enilchek e Kel-Suu. Percorsi e prezzi." }
        : { title: a.it.title + " in Kirghizistan", description: a.it.summary },
      "/experiences/" + a.slug === winterExperiencePath
        ? { title: "Kirghizistan en hiver | Ski et motoneige", description: "Comparez le ski à Karakol, le cat ski à Jyrgalan, la motoneige à Karkyra et les circuits en 4×4 à Enilchek et au lac Kel-Suu. Itinéraires et tarifs." }
        : { title: a.fr.title + " au Kirghizistan", description: a.fr.summary },
      a.image)])),
    ...Object.fromEntries(journeys.map(j => {
      const fallback = journeyFallback[j.slug];
      const expedition = expeditionForPath("/journeys/" + j.slug);
      if (!j.article && !fallback) throw new Error("Missing localized journey SEO: " + j.slug);
      function storyCopy(lang: Locale) {
        if (expedition && lang !== "ru") {
          const item = expeditionEditions[lang][expedition.key];
          return { title: item.storyTitle, description: item.storyDescription };
        }
        const article = j.article?.[lang];
        return article ? { title: article.title, description: article.subtitle } : fallback[lang];
      }
      return ["/journeys/" + j.slug, {
        fr: storyCopy("fr"), it: storyCopy("it"), en: storyCopy("en"), ru: storyCopy("ru"),
        image: j.coverImage, kind: j.article ? "story" : undefined,
      } satisfies Entry];
    })),
  };
}
export function canonical(locale: Locale, path: string) { return siteOrigin + "/" + locale + path; }
export function languageAlternates(path: string) { return { en: canonical("en", path), ru: canonical("ru", path), it: canonical("it", path), fr: canonical("fr", path), "x-default": canonical("en", path) }; }
export function publicUrls() { return Object.keys(publicSeoEntries()).flatMap(path => locales.map(locale => ({ url: canonical(locale, path), alternates: { languages: languageAlternates(path) } }))); }
const socialLocales = { en: "en_US", ru: "ru_RU", it: "it_IT", fr: "fr_FR" };
export function metadataFor(locale: Locale, path: string): Metadata {
  const data = publicSeoEntries()[path];
  if (!data) throw new Error("Unknown SEO path: " + path);
  const copy = data[locale], url = canonical(locale, path);
  const image = new URL(path === "/guide-book" ? guideEdition(locale).cover : data.image ?? "/hero-kyrgyzstan.jpg", siteOrigin).href;
  return { metadataBase: new URL(siteOrigin), title: copy.title + " | Kyrgyzstan360", description: copy.description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: { type: data.kind === "story" || (locale !== "ru" && winterJourneys.has(path)) ? "article" : "website", siteName: "Kyrgyzstan360", url, title: copy.title, description: copy.description, locale: socialLocales[locale], alternateLocale: locales.filter(l => l !== locale).map(l => socialLocales[l]), images: [{ url: image }] },
    twitter: { card: "summary_large_image", title: copy.title, description: copy.description, images: [image] },
    ...(process.env.VERCEL_ENV === "preview" ? { robots: { index: false, follow: false } } : {}),
  };
}
export function siteSchema() {
  return { "@context": "https://schema.org", "@graph": [
    {
      "@type": "TravelAgency", "@id": siteOrigin + "/#organization", name: "Kyrgyzstan360",
      alternateName: "Kyrgyzstan 360 adventures", url: siteOrigin, telephone: "+996557444225",
      sameAs: ["https://www.instagram.com/kyrgyzstan_360_adventures/", "https://tourist.com/p/135330/kyrgyzstan360_adventures"],
      areaServed: { "@type": "Country", name: "Kyrgyzstan" }, founder: { "@id": siteOrigin + "/#emil" },
    },
    {
      "@type": "Person", "@id": siteOrigin + "/#emil", name: "Emil Zakirov", url: canonical("en", "/about-emil"),
      image: siteOrigin + "/founder-kyrgyzstan.jpg", sameAs: ["https://www.instagram.com/zakirov_emil_trvl"],
    },
    { "@type": "WebSite", "@id": siteOrigin + "/#website", name: "Kyrgyzstan360", url: siteOrigin, inLanguage: locales, publisher: { "@id": siteOrigin + "/#organization" } },
  ] };
}
export function pageSchema(locale: Locale, path: string) {
  const entries = publicSeoEntries(), data = entries[path], copy = data[locale], url = canonical(locale, path);
  const place = path.startsWith("/places/") ? path.slice("/places/".length) : "";
  const guide = path.startsWith("/guides/") ? findGuide(path.slice("/guides/".length)) : undefined;
  const expedition = locale === "ru" ? undefined : expeditionForPath(path, locale);
  const winterStops = winterItineraries[path];
  const winterStory = locale !== "ru" && winterJourneys.has(path);
  const itinerary = expedition?.trip.stages.flat() ?? (
    locale === "en" ? winterStops : winterStops?.map(name => winterPlace(name, locale))
  );
  const parent = expedition ? (expedition.journal ? "/journeys" : "/tours")
    : winterStops ? winterExperiencePath : winterStory ? "/journeys"
    : Object.hasOwn(rentalDetails, path) ? "/rent"
    : place ? "/places" : guide ? "/guides" : path === "/tours/group" || path === "/tours/individual" ? "/tours" : undefined;
  const collection = ["/tours", "/guides", "/journeys", "/places"].includes(path) || path === winterExperiencePath;
  const graph: Record<string, unknown>[] = [
    { "@type": collection ? "CollectionPage" : "WebPage", "@id": url + "#webpage", url, name: copy.title, description: copy.description, inLanguage: locale, isPartOf: { "@id": siteOrigin + "/#website" } },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: { en: "Home", ru: "Главная", it: "Home", fr: "Accueil" }[locale], item: canonical(locale, "") },
      ...(parent ? [{ "@type": "ListItem", position: 2, name: entries[parent][locale].title, item: canonical(locale, parent) }] : []),
      { "@type": "ListItem", position: parent ? 3 : 2, name: copy.title, item: url },
    ] },
  ];
  if (Object.hasOwn(rentalDetails, path)) {
    graph[0].mainEntity = { "@id": url + "#rental" };
    graph.push({
      "@type": "Service", "@id": url + "#rental", name: copy.title, description: copy.description, url,
      provider: { "@id": siteOrigin + "/#organization" }, areaServed: { "@type": "Country", name: "Kyrgyzstan" },
      mainEntityOfPage: { "@id": url + "#webpage" },
    });
  }
  if (path === "/places") graph.push({
    "@type": "ItemList", name: copy.title,
    itemListElement: regions.flatMap(region => region.places).map((slug, index) => ({
      "@type": "ListItem", position: index + 1, name: placeCopy[slug][locale].name, url: canonical(locale, "/places/" + slug),
    })),
  });
  if (isPlaceSlug(place)) {
    const info = placeInfo[place];
    graph[0].mainEntity = { "@id": url + "#place" };
    graph[0].relatedLink = [canonical(locale, "/guides/" + info.guide), canonical(locale, info.tour)];
    graph.push({
      "@type": "TouristAttraction", "@id": url + "#place", name: placeCopy[place][locale].name,
      url, description: copy.description, image: new URL(info.image, siteOrigin).href,
      mainEntityOfPage: { "@id": url + "#webpage" },
    });
  }
  if (path === "/guide-book" && locale !== "ru") {
    const edition = guideEdition(locale);
    graph.push({
      "@type": "Book", "@id": url + "#book", name: copy.title, description: copy.description, url,
      mainEntityOfPage: { "@id": url + "#webpage" }, author: { "@id": siteOrigin + "/#emil" },
      inLanguage: locale, bookFormat: "https://schema.org/EBook", encodingFormat: "application/pdf",
      numberOfPages: edition.pages, image: new URL(edition.cover, siteOrigin).href,
    });
  }
  if (path === "/guides") graph.push({
    "@type": "ItemList", name: copy.title,
    itemListElement: travelGuides.map((item, i) => ({
      "@type": "ListItem", position: i + 1, name: item[locale].title, url: canonical(locale, "/guides/" + item.slug),
    })),
  });
  if(path===winterExperiencePath) graph.push({"@type":"ItemList",name:copy.title,itemListElement:winterOffers(locale).map((offer,i)=>({"@type":"ListItem",position:i+1,name:offer.title,url:canonical(locale,offer.href)}))});
  if (winterStops || winterStory) graph[0].relatedLink = canonical(locale, winterExperiencePath);
  if (expedition) {
    graph[0].relatedLink = canonical(locale, expedition.journal ? expedition.tourPath : expedition.journalPath);
  }
  if (data.kind === "trip") graph.push({
    "@type": "TouristTrip", name: copy.title, description: copy.description, url,
    provider: { "@id": siteOrigin + "/#organization" }, inLanguage: locale,
    ...(itinerary ? {
      "@id": url + "#trip", mainEntityOfPage: { "@id": url + "#webpage" },
      image: new URL(data.image!, siteOrigin).href,
      itinerary: {
        "@type": "ItemList", itemListOrder: "https://schema.org/ItemListOrderAscending",
        itemListElement: itinerary.map((name, i) => ({
          "@type": "ListItem", position: i + 1, item: { "@type": "Place", name },
        })),
      },
    } : {}),
  });
  if (data.kind === "story" || winterStory) graph.push({
    "@type": "Article", headline: expedition ? journeys.find(j => j.slug === expedition.trip.journey)?.article?.[locale].title ?? copy.title : copy.title,
    description: copy.description, url,
    ...(expedition ? { author: { "@id": siteOrigin + "/#emil" }, genre: locale === "fr" ? "Carnet de voyage" : locale === "it" ? "Diario di viaggio" : "Travel journal" } : {}),
    mainEntityOfPage: { "@id": url + "#webpage" }, inLanguage: locale,
    publisher: { "@id": siteOrigin + "/#organization" },
    ...(winterStory ? { author: { "@id": siteOrigin + "/#emil" } } : {}),
    ...(guide ? { author: { "@id": siteOrigin + "/#emil" }, datePublished: guide.published, dateModified: guide.updated } : {}),
    ...(data.image ? { image: new URL(data.image, siteOrigin).href } : {}),
  });
  return { "@context": "https://schema.org", "@graph": graph };
}
