const ru = {
  home: "Главная", places: "Достопримечательности", crumbs: "Навигация", regions: "Выбор района",
  heading: "25 мест по совету Эмиля", base: "Откуда ехать", season: "Когда ехать", duration: "Сколько времени",
  map: "На карте", enquire: "Обсудить поездку", request: "Хочу включить в поездку это место",
  route: "Как добраться", plans: "Что посмотреть на месте", advice: "Совет Эмиля", onward: "Куда дальше",
  guide: "Подробнее в статье", tour: "С гидом", next: "Ещё одно место", rent: "Аренда в Бишкеке",
  gear: "Аренда снаряжения", winter: "Зимой", winterTours: "Сравнить зимние туры по Кыргызстану",
  video: "Из поездок Эмиля", silent: "Без звука", reel: "Зимний Энильчек в Instagram Эмиля",
  access: "Идёт реставрация", notice: "Сообщение об ограничениях", all: "Все места", read: "Места из статьи",
  cta: "Спланируем поездку вместе?", invite: "Напишите, когда приедете и сколько дней у вас есть. Помогу соединить места в маршрут с удобными переездами.",
};
type Labels = Record<keyof typeof ru, string>;
const en: Labels = {
  home: "Home", places: "Places to visit", crumbs: "Breadcrumbs", regions: "Choose an area",
  heading: "25 places chosen by Emil", base: "Start from", season: "When to go", duration: "Time to allow",
  map: "View map", enquire: "Plan with Emil", request: "I’d like to include this place in my trip",
  route: "How to get there", plans: "What to do there", advice: "Emil’s tip", onward: "Where to go next",
  guide: "Further reading", tour: "With a guide", next: "Another stop", rent: "Rentals in Bishkek",
  gear: "Trekking gear rental", winter: "In winter", winterTours: "Compare winter tours in Kyrgyzstan",
  video: "From Emil’s trips", silent: "No sound", reel: "Winter in Enilchek on Emil’s Instagram",
  access: "Restoration in progress", notice: "Read the access notice", all: "All places", read: "Places in this guide",
  cta: "Planning a trip?", invite: "Tell me when you’re arriving and how many days you have. I’ll help you fit the stops together and leave enough time for the roads.",
};
const fr: Labels = {
  home: "Accueil", places: "Lieux à visiter", crumbs: "Fil d’Ariane", regions: "Choisir une région",
  heading: "25 lieux choisis par Emil", base: "Point de départ", season: "Quand partir", duration: "Durée à prévoir",
  map: "Voir la carte", enquire: "Écrire à Emil", request: "J’aimerais inclure cette étape dans mon voyage",
  route: "Comment s’y rendre", plans: "Que faire sur place ?", advice: "Le conseil d’Emil", onward: "Poursuivre le voyage",
  guide: "À lire aussi", tour: "Avec un guide", next: "Une autre étape", rent: "Location à Bichkek",
  gear: "Location de matériel de randonnée", winter: "En hiver", winterTours: "Comparer les circuits d’hiver au Kirghizistan",
  video: "Les voyages d’Emil", silent: "Sans son", reel: "L’hiver à Enilchek sur le compte Instagram d’Emil",
  access: "Restauration en cours", notice: "Consulter les restrictions d’accès", all: "Tous les lieux", read: "Lieux de cet article",
  cta: "On prépare le voyage ensemble ?", invite: "Indiquez-moi votre date d’arrivée et la durée de votre séjour. Je vous aiderai à relier les étapes en tenant compte du temps de trajet.",
};
const it: Labels = {
  home: "Home", places: "Luoghi da visitare", crumbs: "Percorso di navigazione", regions: "Scegli la zona",
  heading: "25 luoghi scelti da Emil", base: "Partenza", season: "Quando andare", duration: "Tempo da prevedere",
  map: "Vedi la mappa", enquire: "Scrivi a Emil", request: "Vorrei includere questa tappa nel mio viaggio",
  route: "Come arrivare", plans: "Cosa fare sul posto", advice: "Il consiglio di Emil", onward: "Dove andare dopo",
  guide: "Per approfondire", tour: "Con una guida", next: "Un’altra tappa", rent: "Noleggio a Bishkek",
  gear: "Noleggio attrezzatura da trekking", winter: "In inverno", winterTours: "Confronta i tour invernali in Kirghizistan",
  video: "Dai viaggi di Emil", silent: "Senza audio", reel: "Enilchek in inverno su Instagram con Emil",
  access: "Restauro in corso", notice: "Leggi l’avviso sulle restrizioni", all: "Tutti i luoghi", read: "Luoghi in questo articolo",
  cta: "Organizziamo il viaggio insieme?", invite: "Dimmi quando arrivi e quanti giorni hai a disposizione. Ti aiuterò a collegare le tappe tenendo conto dei tempi di percorrenza.",
};
export const labels = { ru, en, fr, it };
