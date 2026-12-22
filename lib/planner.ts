export const countries = [
  { id: "kg", ru: "Кыргызстан", en: "Kyrgyzstan", fr: "Kirghizistan", it: "Kirghizistan" },
  { id: "kz", ru: "Казахстан", en: "Kazakhstan", fr: "Kazakhstan", it: "Kazakistan" },
  { id: "uz", ru: "Узбекистан", en: "Uzbekistan", fr: "Ouzbékistan", it: "Uzbekistan" },
] as const;
export const airports = [
  { id: "bishkek", country: "kg", ru: "Бишкек — аэропорт Манас", en: "Bishkek — Manas Airport", fr: "Bichkek — Aéroport de Manas", it: "Bishkek — Aeroporto di Manas" },
  { id: "almaty", country: "kz", ru: "Алматы — аэропорт Алматы", en: "Almaty Airport", fr: "Aéroport d’Almaty", it: "Aeroporto di Almaty" },
  { id: "tashkent", country: "uz", ru: "Ташкент — аэропорт Ташкента", en: "Tashkent Airport", fr: "Aéroport de Tachkent", it: "Aeroporto di Tashkent" },
] as const;
export type CountryId = typeof countries[number]["id"];
export type AirportId = typeof airports[number]["id"];

// Concept estimates from the approved prototype, not verified travel times.
export const destinations = [
  { id: "issyk-kul", en: "Issyk-Kul", fr: "Issyk-Koul", it: "Issyk-Kul", ru: "Иссык-Куль", days: 2, country: "kg" },
  { id: "karakol", en: "Karakol", fr: "M. Karakol", it: "Karakol", ru: "Каракол", days: 2, country: "kg" },
  { id: "song-kul", en: "Song-Kul", fr: "Son-Koul", it: "Song-Kul", ru: "Сон-Куль", days: 2, country: "kg" },
  { id: "engilchek", en: "Engilchek Glacier", fr: "Glacier d’Engilchek", it: "Glacier di Engilchek", ru: "Ледник Энилчек", days: 3, country: "kg" },
  { id: "kel-suu", en: "Kel-Suu", fr: "Kel-Suu", it: "Kel-Suu", ru: "Кель-Суу", days: 2, country: "kg" },
  { id: "tash-rabat", en: "Tash-Rabat", fr: "Raconte de l’air", it: "Tash-Rabat", ru: "Таш-Рабат", days: 1, country: "kg" },
  { id: "chon-kemin", en: "Chon-Kemin", fr: "Chon-Kemin", it: "Chon-Kemin", ru: "Чон-Кемин", days: 1, country: "kg" },
  { id: "osh", en: "Osh", fr: "Osh", it: "Osh", ru: "Ош", days: 2, country: "kg" },
  { id: "altyn-arashan", en: "Altyn-Arashan", fr: "Altyn-Arashan", it: "Altyn-Arashan", ru: "Алтын-Арашан", days: 1, country: "kg" },
  {"id": "bishkek", "en": "Bishkek", fr: "Bichkek", it: "Bishkek", "ru": "Бишкек", "days": null, "country": "kg"},
  {"id": "ala-archa", "en": "Ala-Archa", fr: "Ala-Archa", it: "Ala-Archa", "ru": "Ала-Арча", "days": null, "country": "kg"},
  {"id": "burana", "en": "Burana Tower", fr: "Tour Burana", it: "Torre di Burana", "ru": "Башня Бурана", "days": null, "country": "kg"},
  {"id": "naryn", "en": "Naryn", fr: "NARYN", it: "Naryn", "ru": "Нарын", "days": null, "country": "kg"},
  {"id": "kochkor", "en": "Kochkor", fr: "Kochkor", it: "Kochkor", "ru": "Кочкор", "days": null, "country": "kg"},
  {"id": "jyrgalan", "en": "Jyrgalan", fr: "Jyrgalan", it: "Jyrgalan", "ru": "Жыргалан", "days": null, "country": "kg"},
  {"id": "seven-bulls", "en": "Seven Bulls", fr: "Sept taureaux", it: "Sette Tori", "ru": "Семь Быков", "days": null, "country": "kg"},
  {"id": "cholpon-ata", "en": "Cholpon-Ata", fr: "Cholpon-Ata", it: "Cholpon-Ata", "ru": "Чолпон-Ата", "days": null, "country": "kg"},
  {"id": "sary-chelek", "en": "Sary-Chelek", fr: "Sary-Chelek", it: "Sary-Chelek", "ru": "Сары-Челек", "days": null, "country": "kg"},
  {"id": "chunkurchak-ski", "en": "Chunkurchak Ski Resort", fr: "Station de ski Chunkurchak", it: "Chunkurchak Ski Resort", "ru": "Горнолыжная база Чункурчак", "days": null, "country": "kg"},
  {"id": "kashka-suu-ski", "en": "Kashka-Suu Ski Resort", fr: "Station de ski Kashka-Suu", it: "Kashka-Suu Ski Resort", "ru": "Горнолыжная база Кашка-Суу", "days": null, "country": "kg"},
  {"id": "too-ashuu", "en": "Too-Ashuu Pass", fr: "Pass pour les trop-Ashuu", it: "Passo Too-Ashuu", "ru": "Перевал Төө-Ашуу", "days": null, "country": "kg"},
  {"id": "sulaiman-too", "en": "Sulaiman-Too", fr: "Sulaiman-Too", it: "Sulaiman-Too", "ru": "Сулайман-Тоо", "days": null, "country": "kg"},
  {"id": "sary-mogol", "en": "Sary-Mogol", fr: "Sary-Mogol", it: "Sary-Mogol", "ru": "Сары-Могол", "days": null, "country": "kg"},
  {"id": "sary-tash", "en": "Sary-Tash", fr: "Sary-Tash", it: "Sary-Tash", "ru": "Сары-Таш", "days": null, "country": "kg"},
  {"id": "taldyk", "en": "Taldyk Pass", fr: "Le col de Taldyk", it: "Passo di Taldyk", "ru": "Перевал Талдык", "days": null, "country": "kg"},
  {"id": "arslanbob", "en": "Arslanbob", fr: "Arslanbob", it: "Arslanbob", "ru": "Арстанбап", "days": null, "country": "kg"},
  {"id": "kan-i-gut", "en": "Kan-i-Gut", fr: "- C’est un kan-i-gut.", it: "Kan-i-Gut", "ru": "Кан-и-Гут", "days": null, "country": "kg"},
  {"id": "manas-ordo", "en": "Manas Ordo", fr: "Manas Ordo", it: "Manas Ordo", "ru": "Манас Ордо", "days": null, "country": "kg"},
  {"id": "33-parrots", "en": "33 Parrots Pass", fr: "33 Perroquets Pass", it: "Passo dei 33 pappagalli", "ru": "Перевал 33 попугая", "days": null, "country": "kg"},
  {"id": "kalmak-ashuu", "en": "Kalmak-Ashuu Pass", fr: "Pass Kalmak-Ashuu", it: "Passo Kalmak-Ashuu", "ru": "Перевал Калмак-Ашуу", "days": null, "country": "kg"},
  {"id": "mels", "en": "MELS Pass", fr: "Passage de la MELS", it: "Passo MELS", "ru": "Перевал МЭЛС", "days": null, "country": "kg"},
  {"id": "tosor", "en": "Tosor Pass", fr: "Passer", it: "Passo Tosor", "ru": "Перевал Тосор", "days": null, "country": "kg"},
  {"id": "almaty-city", "en": "Almaty", fr: "Almaty", it: "Almaty", "ru": "Алматы", "days": null, "country": "kz"},
  {"id": "charyn", "en": "Charyn Canyon", fr: "Canyon Charyn", it: "Charyn Canyon", "ru": "Чарынский каньон", "days": null, "country": "kz"},
  {"id": "kolsai", "en": "Kolsai Lakes", fr: "Lacs Kolsai", it: "Laghi di Kolsai", "ru": "Кольсайские озёра", "days": null, "country": "kz"},
  {"id": "kaindy", "en": "Lake Kaindy", fr: "Lac Kaindy", it: "Lago di Kaindy", "ru": "Озеро Каинды", "days": null, "country": "kz"},
  {"id": "big-almaty-lake", "en": "Big Almaty Lake", fr: "Grand lac d’Almaty", it: "Grande lago di Almaty", "ru": "Большое Алматинское озеро", "days": null, "country": "kz"},
  {"id": "tashkent-city", "en": "Tashkent", fr: "Tachkent", it: "Tashkent", "ru": "Ташкент", "days": null, "country": "uz"},
  {"id": "samarkand", "en": "Samarkand", fr: "Samarkand", it: "Samarcanda", "ru": "Самарканд", "days": null, "country": "uz"},
  {"id": "bukhara", "en": "Bukhara", fr: "Boukhara", it: "Bukhara", "ru": "Бухара", "days": null, "country": "uz"},
  {"id": "khiva", "en": "Khiva", fr: "Khiva", it: "Khiva", "ru": "Хива", "days": null, "country": "uz"},
] as const;
export const experiences = [
  { id: "jeep", en: "4×4 Adventure", fr: "4×4 Aventure", it: "4x4 Avventura", ru: "Приключение на 4×4" },
  { id: "horses", en: "Horse Riding", fr: "Équitation", it: "Equitazione", ru: "Конные прогулки" },
  { id: "hiking", en: "Hiking", fr: "Randonnée", it: "Escursionismo", ru: "Походы в горы" },
  { id: "yurts", en: "Yurt Camping", fr: "Camping pour la Yurt", it: "Yurt Camping", ru: "Ночёвки в юртах" },
  { id: "eagles", en: "Eagle Hunting Show", fr: "Salon de chasse à l’aigle", it: "Spettacolo di caccia all'Aquila", ru: "Встреча с беркутчи" },
  { id: "springs", en: "Hot Springs", fr: "Sources chaudes", it: "Caldissime molle", ru: "Горячие источники" },
  { id: "winter", en: "Freeride & Skiing", fr: "Freeride & Ski", it: "Freeride & Skiing", ru: "Фрирайд и лыжи" },
  { id: "culture", en: "Cultural Tours", fr: "Visites culturelles", it: "Tour culturali", ru: "Культура и традиции" },
] as const;
export type DestinationId = typeof destinations[number]["id"];
export type ExperienceId = typeof experiences[number]["id"];
export function suggestedDays(ids: readonly string[]) {
  return destinations.filter((place) => ids.includes(place.id)).reduce((sum, place) => sum + (place.days ?? 0), 0);
}

import catalog from "../data/routes/catalog.json";
import tours from "./trip-pdf/tour-routes.json";
import selfDrive from "./travel/self-drive-loop.json";

const sampleDays = [6, 7, 8, 10, 12] as const;
export function isSampleDuration(value: unknown): value is typeof sampleDays[number] {
  return sampleDays.some(days => days === value);
}
export const plannerStorageKey = "kyrgyzstan360-trip-draft-v1";
export const interests = ["mountains", "lakes", "culture", "horses", "winter"] as const;
export type Interest = (typeof interests)[number];
export type TripDraft = {
  version: 1;
  freeText: string;
  aiItinerary: Array<{ day: number; title: string; placeId: string; activities: string[]; overnightPlaceId: string | null }>;
  arrivalAirport: AirportId | "";
  departureAirport: AirportId | "";
  countries: CountryId[];
  month: string;
  startDate: string;
  endDate: string;
  days: typeof sampleDays[number];
  guests: number;
  budget: string;
  interests: Interest[];
  pace: "relaxed" | "balanced" | "active";
  transport: "driver" | "selfdrive" | "discuss";
  comfort: "mixed" | "hotels" | "camping";
  showResult: boolean;
  destinations: DestinationId[];
  experiences: ExperienceId[];
};
export const defaultTripDraft: TripDraft = { version: 1, freeText: "", aiItinerary: [], arrivalAirport: "", departureAirport: "", countries: ["kg"], month: "", startDate: "", endDate: "", days: 8, guests: 2, budget: "", interests: ["mountains", "lakes"], pace: "balanced", transport: "driver", comfort: "mixed", showResult: false, destinations: ["issyk-kul", "kel-suu", "altyn-arashan"], experiences: ["jeep", "hiking"] };
const legacyBudgetValues = { undecided: "", under1500: "1500", "1500to2500": "2000", over2500: "2500" } as const;
type LegacyBudgetKey = keyof typeof legacyBudgetValues;
function isLegacyBudgetKey(value: string): value is LegacyBudgetKey {
  return Object.hasOwn(legacyBudgetValues, value);
}
export function parseTripDraft(raw: string | null): TripDraft {
  try {
    const value = JSON.parse(raw ?? "null");
    if (!value || value.version !== 1) return { ...defaultTripDraft };
    const rawBudget = typeof value.budget === "string" ? value.budget : "";
    return {
      version: 1,
      freeText: typeof value.freeText === "string" ? value.freeText.slice(0, 4000) : "",
      aiItinerary: Array.isArray(value.aiItinerary) ? value.aiItinerary.filter((item: unknown) => Boolean(item && typeof item === "object" && typeof (item as { day?: unknown }).day === "number" && typeof (item as { title?: unknown }).title === "string" && typeof (item as { placeId?: unknown }).placeId === "string" && Array.isArray((item as { activities?: unknown }).activities))).slice(0, 31) : [],
      arrivalAirport: airports.some((item) => item.id === value.arrivalAirport) ? value.arrivalAirport : "",
      departureAirport: airports.some((item) => item.id === value.departureAirport) ? value.departureAirport : "",
      countries: Array.isArray(value.countries) ? countries.filter((item) => value.countries.includes(item.id)).map((item) => item.id) : ["kg"],
      destinations: Array.isArray(value.destinations) ? destinations.filter((item) => value.destinations.includes(item.id) && (!Array.isArray(value.countries) || value.countries.includes(item.country))).map((item) => item.id) : (!Array.isArray(value.countries) || value.countries.includes("kg") ? [...defaultTripDraft.destinations] : []),
      experiences: Array.isArray(value.experiences) ? experiences.filter((item) => value.experiences.includes(item.id)).map((item) => item.id) : [...defaultTripDraft.experiences],
      month: typeof value.month === "string" && /^20\d{2}-(0[1-9]|1[0-2])$/.test(value.month) ? value.month : "",
      startDate: typeof value.startDate === "string" && /^20\d{2}-\d{2}-\d{2}$/.test(value.startDate) ? value.startDate : "",
      endDate: typeof value.endDate === "string" && /^20\d{2}-\d{2}-\d{2}$/.test(value.endDate) ? value.endDate : "",
      days: isSampleDuration(value.days) ? value.days : defaultTripDraft.days,
      guests: Number.isInteger(value.guests) && value.guests >= 1 && value.guests <= 16 ? value.guests : 2,
      budget: isLegacyBudgetKey(rawBudget) ? legacyBudgetValues[rawBudget] : rawBudget.slice(0, 24),
      interests: Array.isArray(value.interests) ? interests.filter((item) => value.interests.includes(item)) : [...defaultTripDraft.interests],
      pace: ["relaxed", "balanced", "active"].includes(value.pace) ? value.pace : "balanced",
      transport: ["driver", "selfdrive", "discuss"].includes(value.transport) ? value.transport : "driver",
      comfort: ["mixed", "hotels", "camping"].includes(value.comfort) ? value.comfort : "mixed",
      showResult: value.showResult === true,
    };
  } catch { return { ...defaultTripDraft }; }
}

type Bilingual = { en: string; fr: string; it: string; ru: string };
export type ExampleDay = { title: Bilingual; description: Bilingual; stay: Bilingual };
function catalogExample(routeId: string): ExampleDay[] {
  const source = catalog.routes.find((item) => item.id === routeId);
  if (!source) throw new Error(`Missing sample route: ${routeId}`);
  return source.days.map((day) => ({
    title: day.title,
    description: day.description,
    stay: day.overnightLabel ?? catalog.places.find((place) => place.id === day.overnightPlaceId)?.name ?? { en: "To be confirmed / departure", fr: "À confirmer / départ", it: "Da confermare / partenza", ru: "Уточняется / отъезд" },
  }));
}
const route = catalogExample("private-6");
// A deterministic preview, not an AI-generated or availability-checked itinerary.
export function exampleItinerary(days: TripDraft["days"]): ExampleDay[] {
  if (days === 7) return catalogExample("group-7");
  if (days === 8 || days === 10) {
    const loop = days === 8 ? selfDrive : tours.find(tour => tour.id === "highland-loop");
    if (loop?.days.length !== days) throw new Error("Missing sample route for " + days + " days");
    return loop.days.map(({ title, description, overnight }) => ({ title, description, stay: overnight }));
  }
  const result: ExampleDay[] = [];
  let extra = days - route.length;
  route.forEach((day, index) => {
    result.push(day);
    const count = index === 0 && days === 12 ? 2 : index < 5 && extra > 0 ? 1 : 0;
    for (let i = 0; i < count && extra > 0; i++, extra--) {
      result.push({ title: day.stay, stay: day.stay, description: { en: "An extra day in the area. Walks, rest and local experiences will be selected together with you.", fr: "Une journée de plus dans la région. Des promenades, du repos et des expériences locales seront sélectionnées avec vous.", it: "Una giornata in più nella zona. Passeggiate, riposo e esperienze locali saranno selezionati insieme a voi.", ru: "Дополнительный день в этом районе. Прогулки, отдых и местные занятия подберём вместе с вами." } });
    }
  });
  return result;
}

export const plannerCopy = {
  en: {
    back: "All adventures", eyebrow: "YOUR KYRGYZSTAN, YOUR WAY", title: "Every great trip", accent: "starts with you.", intro: "Tell us what you love. Explore an example route, then shape the real journey with a local.",
    details: "The essentials", detailsHint: "A few details to start with. You can change everything later.", month: "When would you like to travel?", flexible: "Dates are flexible", days: "Time on the road", dayUnit: "days", guests: "Travellers", budget: "Budget per person, USD", budgetHint: "For the trip on the ground, excluding international flights. This is your preference, not a quote.",
    preferences: "Make it your own", interests: "What brings you here?", interestHint: "Choose one or more.", mountains: "Mountains & hiking", lakes: "Lakes & landscapes", culture: "Culture & local life", horses: "Horseback riding", winter: "Winter & freeride", pace: "Your pace", relaxed: "Slow & easy", balanced: "A little of everything", active: "More adventure", transport: "How you travel", driver: "With a local driver", selfdrive: "Drive a rented 4×4", discuss: "Help me choose", comfort: "Where you stay", mixed: "Guesthouses & yurts", hotels: "Comfortable hotels", camping: "More camping", undecided: "Help me estimate", under1500: "Under $1,500", '1500to2500': "$1,500–2,500", over2500: "Over $2,500",
    preview: "See an example route", validation: "Please select at least one interest.", reset: "Clear my choices", saved: "Your choices stay in this browser when local storage is available, including when you switch languages.", resetDone: "Your choices have been reset.",
    emptyTitle: "A journey with room for you.", emptyText: "High lakes, mountain roads, local stories. Start with your preferences and see how a day-by-day programme could look.", emptyTag: "DESIGNED AROUND YOUR CURIOSITY", imageAlt: "A jeep journey through the mountains of Kyrgyzstan",
    resultTag: "EXAMPLE PROGRAMME", resultTitle: "Your journey starts to take shape.", exampleNotice: "This is a sample high-lake route, not an AI-generated plan or a booking. It reflects the selected length; dates, interests, budget, road access and accommodation still need a personal review.", winterNotice: "For winter travel, we will propose a different route. High-lake access is seasonal; this example is not a winter itinerary.", selected: "Your preferences", day: "Day", overnight: "Area for the night", edit: "Change my choices", estimate: "Final price on request", estimateText: "We will confirm the route, services, availability and cost before you book.", inquiry: "Let's plan the real trip", inquiryText: "Leave your contacts. Your preferences and the example route will be included in the request.", send: "Discuss my trip", close: "Close trip inquiry", note: "No payment or booking is made at this stage.",
    clearConfirm: "Clear the saved choices?", confirmClear: "Clear", cancel: "Keep my choices", months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  },
  fr: {
    back: "Toutes les aventures", eyebrow: "Ton kyrgyzstan, ton chemin", title: "Chaque grand voyage", accent: "Commence par toi.", intro: "Dites-nous ce que vous aimez. Explorez un itinéraire exemple, puis façonnez le véritable voyage avec un local.",
    details: "L’essentiel", detailsHint: "Quelques détails pour commencer. Tu pourras tout changer plus tard.", month: "Quand voulez-vous voyager ?", flexible: "Les dates sont flexibles", days: "Temps sur la route", dayUnit: "jours", guests: "Gens du voyage", budget: "Budget par personne, USD", budgetHint: "Pour le voyage au sol, à l’exclusion des vols internationaux. C’est votre préférence, pas une citation.",
    preferences: "Faites-en votre propre", interests: "Qu’est-ce qui vous amène ici ?", interestHint: "Choisissez un ou plusieurs.", mountains: "Montagnes & randonnées", lakes: "Lacs et paysages", culture: "Culture et vie locale", horses: "Équitation", winter: "Hiver & freeride", pace: "Votre rythme", relaxed: "Lent & facile", balanced: "Un peu de tout", active: "Plus d’aventure", transport: "Comment voyager", driver: "Avec un chauffeur local", selfdrive: "Conduire une location 4×4", discuss: "Aide-moi à choisir", comfort: "Où tu restes", mixed: "Hôtels & yourtes", hotels: "Hôtels confortables", camping: "Plus de camping", undecided: "Aide-moi à estimer", under1500: "Moins de 1 500 $", '1500to2500': "$1,500–2,500", over2500: "Plus de 2 500 $",
    preview: "Voir un exemple d’itinéraire", validation: "Veuillez sélectionner au moins un intérêt.", reset: "Effacer mes choix", saved: "Vos choix restent dans ce navigateur lorsque le stockage local est disponible, y compris lorsque vous changez de langue.", resetDone: "Vos choix ont été réinitialisés.",
    emptyTitle: "Un voyage avec de la place pour vous.", emptyText: "Grands lacs, routes de montagne, histoires locales. Commencez par vos préférences et voyez comment un programme quotidien pourrait paraître.", emptyTag: "DESIGNÉ A L’APRÈS DE VOTRE CURIOSITE", imageAlt: "Un voyage en jeep à travers les montagnes du Kirghizistan",
    resultTag: "PROGRAMME EXEMPLE", resultTitle: "Votre voyage commence à prendre forme.", exampleNotice: "Il s’agit d’un exemple de route à haute altitude, pas d’un plan généré par l’IA ou d’une réservation. Il reflète la longueur choisie; les dates, les intérêts, le budget, l’accès routier et l’hébergement doivent encore être examinés personnellement.", winterNotice: "Pour les voyages d’hiver, nous vous proposons un itinéraire différent. L’accès aux lacs est saisonnier; cet exemple n’est pas un itinéraire d’hiver.", selected: "Vos préférences", day: "Jour", overnight: "Zone pour la nuit", edit: "Change mes choix", estimate: "Prix final sur demande", estimateText: "Nous confirmerons l’itinéraire, les services, la disponibilité et le coût avant de réserver.", inquiry: "Préparons le vrai voyage", inquiryText: "Laissez vos contacts. Vos préférences et l’itinéraire de l’exemple seront inclus dans la demande.", send: "Discutez de mon voyage", close: "Demande de renseignements sur le voyage", note: "Aucun paiement ni réservation n’est effectué à ce stade.",
    clearConfirm: "Effacer les choix sauvegardés ?", confirmClear: "Effacer", cancel: "Garde mes choix", months: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"],
  },
  it: {
    back: "Tutte le avventure", eyebrow: "Il tuo KYRGYZSTAN, il tuo lavoro", title: "Ogni grande viaggio", accent: "inizia con te.", intro: "Dicci cosa ami. Esplora un percorso di esempio, poi modella il vero viaggio con un locale.",
    details: "Gli elementi essenziali", detailsHint: "Alcuni dettagli per iniziare. Puoi cambiare tutto dopo.", month: "Quando vuoi viaggiare?", flexible: "Le date sono flessibili", days: "Tempo sulla strada", dayUnit: "giorni", guests: "Viaggiatori", budget: "Bilancio a persona, USD", budgetHint: "Per il viaggio a terra, esclusi i voli internazionali. Questa è la vostra preferenza, non una citazione.",
    preferences: "Fai come vuoi", interests: "Cosa ti porta qui?", interestHint: "Scegli uno o più.", mountains: "Montagne e escursioni", lakes: "Laghi e paesaggi", culture: "Cultura e vita locale", horses: "Equitazione", winter: "Inverno &amp; freeride", pace: "Il tuo ritmo", relaxed: "Lentamente e facile", balanced: "Un po' di tutto", active: "Più avventura", transport: "Come viaggiare", driver: "Con un autista locale", selfdrive: "Guidare un noleggio 4×4", discuss: "Aiutami a scegliere", comfort: "Dove stai", mixed: "Pensioni e alberghi", hotels: "Hotel confortevoli", camping: "Più campeggio", undecided: "Aiutami a stimare", under1500: "Sotto i 1.500 dollari.", '1500to2500': "$1,500–2,500", over2500: "Oltre 2500 dollari.",
    preview: "Vedere un percorso di esempio", validation: "Si prega di selezionare almeno un interesse.", reset: "Libera le mie scelte", saved: "Le tue scelte rimangono in questo browser quando è disponibile lo storage locale, anche quando si passano le lingue.", resetDone: "Le tue scelte sono state reimpostate.",
    emptyTitle: "Un viaggio con la stanza per voi.", emptyText: "Laghi alti, strade di montagna, storie locali. Inizia con le tue preferenze e vedi come potrebbe apparire un programma di giorno per giorno.", emptyTag: "PROGETTATO ALLA TUA CURIOSITÀ", imageAlt: "Un viaggio di jeep attraverso le montagne del Kirghizistan",
    resultTag: "PROGRAMMA ESEMPI", resultTitle: "Il vostro viaggio inizia a prendere forma.", exampleNotice: "Si tratta di un percorso di alto livello di campione, non di un piano generato dall'IA o di una prenotazione. Esso riflette la lunghezza selezionata; date, interessi, budget, accesso stradale e alloggio hanno ancora bisogno di una recensione personale.", winterNotice: "Per i viaggi invernali, proponiamo un percorso diverso. L'accesso ad alto livello è stagionale; questo esempio non è un itinerario invernale.", selected: "Le tue preferenze", day: "Giorno", overnight: "Area per la notte", edit: "Cambia le mie scelte", estimate: "Prezzo finale su richiesta", estimateText: "Confermeremo il percorso, i servizi, la disponibilità e il costo prima di prenotare.", inquiry: "Organizziamo il vero viaggio", inquiryText: "Lascia i tuoi contatti. Le preferenze e la via di esempio saranno incluse nella richiesta.", send: "Discutere il mio viaggio", close: "Chiudere la richiesta di viaggio", note: "Non è effettuato alcun pagamento o prenotazione in questa fase.",
    clearConfirm: "Cancellare le scelte salvate?", confirmClear: "Cancellazione", cancel: "Tieni le mie scelte", months: ["Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno", "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre"],
  },
  ru: {
    back: "Все путешествия", eyebrow: "ВАШ КЫРГЫЗСТАН — ВАШ ВЫБОР", title: "Хорошая поездка", accent: "начинается с вас.", intro: "Расскажите, что вам интересно. Посмотрите пример маршрута и создайте настоящее путешествие вместе с местным гидом.",
    details: "Главное о поездке", detailsHint: "Несколько деталей для начала. Позже всё можно изменить.", month: "Когда хотите поехать?", flexible: "Даты пока не определены", days: "Время в пути", dayUnit: "дней", guests: "Путешественники", budget: "Бюджет на человека, USD", budgetHint: "На поездку без международных перелётов. Это ваше пожелание, а не расчёт стоимости.",
    preferences: "По вашим правилам", interests: "Что вам интересно?", interestHint: "Выберите один или несколько вариантов.", mountains: "Горы и походы", lakes: "Озёра и пейзажи", culture: "Культура и местная жизнь", horses: "Конные прогулки", winter: "Зима и фрирайд", pace: "Темп путешествия", relaxed: "Спокойно и неспешно", balanced: "Всего понемногу", active: "Больше приключений", transport: "Как передвигаться", driver: "С местным водителем", selfdrive: "За рулём арендованного 4×4", discuss: "Помогите выбрать", comfort: "Где останавливаться", mixed: "Гостевые дома и юрты", hotels: "Комфортабельные отели", camping: "Больше палаточных ночёвок", undecided: "Помогите оценить", under1500: "До 1 500 $", '1500to2500': "1 500–2 500 $", over2500: "Более 2 500 $",
    preview: "Посмотреть пример маршрута", validation: "Выберите хотя бы один интерес.", reset: "Сбросить выбор", saved: "Если доступно локальное хранение, пожелания сохраняются в этом браузере, в том числе при смене языка.", resetDone: "Ваши пожелания сброшены.",
    emptyTitle: "Путешествие, в котором есть место вам.", emptyText: "Горные озёра, дороги и местные истории. Начните с пожеланий и посмотрите, как может выглядеть программа по дням.", emptyTag: "НАЧНИТЕ С ЛЮБОПЫТСТВА", imageAlt: "Путешествие на внедорожнике по горам Кыргызстана",
    resultTag: "ПРИМЕР ПРОГРАММЫ", resultTitle: "Поездка обретает форму.", exampleNotice: "Это пример маршрута к горным озёрам, а не программа от ИИ и не бронирование. Он учитывает выбранную длительность; даты, интересы, бюджет, доступность дорог и проживание нужно обсудить отдельно.", winterNotice: "Для зимней поездки предложим другой маршрут. Доступ к горным озёрам зависит от сезона; этот пример не является зимней программой.", selected: "Ваши пожелания", day: "День", overnight: "Район ночёвки", edit: "Изменить пожелания", estimate: "Итоговая стоимость — по запросу", estimateText: "До бронирования подтвердим маршрут, услуги, наличие мест и цену.", inquiry: "Спланируем настоящую поездку", inquiryText: "Оставьте контакты. В заявку войдут ваши пожелания и пример маршрута.", send: "Обсудить мою поездку", close: "Закрыть заявку на поездку", note: "На этом этапе нет оплаты или бронирования.",
    clearConfirm: "Сбросить сохранённые пожелания?", confirmClear: "Сбросить", cancel: "Оставить пожелания", months: ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"],
  },
};
