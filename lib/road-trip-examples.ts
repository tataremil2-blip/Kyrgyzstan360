import metrics from "./travel/road-metrics.json";
import { defaultRates } from "./trip-budget/default-rates";
import { calculateBudget } from "./trip-budget/engine";
import { tourBudgetDefaults } from "./trip-budget/schedule";

// The public examples use the same directed road legs and pricing engine as
// KyrgyzMap. Only aggregate example totals are passed to the browser.
function drive(days: string[][]) {
  const legs = days.map((stops, i) => {
    if (stops.length < 2 || (i && days[i - 1].at(-1) !== stops[0])) throw new Error("Discontinuous example");
    let meters = 0, seconds = 0;
    for (const [j, to] of stops.slice(1).entries()) {
      const key = stops[j] + "/" + to;
      const reverse = to + "/" + stops[j];
      const segment = metrics[key as keyof typeof metrics] ?? metrics[reverse as keyof typeof metrics];
      if (!segment) throw new Error("Missing road segment " + key);
      meters += segment[0];
      seconds += segment[1];
    }
    return { stops, meters, seconds };
  });
  const ids = days.flatMap((day, i) => i ? day.slice(1) : day);
  const meters = legs.reduce((sum, day) => sum + day.meters, 0);
  return { ids, legs, meters, intent: "stops=" + ids.join(",") };
}

// Offer both options explicitly. The map must never insert Burana on a direct trip.
export const issykKulDrives = {
  direct: drive([["bishkek", "cholpon-ata"]]),
  burana: drive([["bishkek", "burana", "cholpon-ata"]]),
};

// Out and back along the north shore. Keep the planner and budget on this same route.
export const lakeDrive = drive([
  ["bishkek", "cholpon-ata"], ["cholpon-ata", "karakol"],
  ["karakol", "seven-bulls", "karakol"],
  ["karakol", "cholpon-ata"], ["cholpon-ata", "bishkek"],
]);

export const sampleDrives = [
  {
    id: "river", route: drive([["bishkek", "alaarcha", "bishkek"]]),
    guide: "day-trips-from-bishkek",
    ru: { name: "Вдоль реки в Ала-Арче", duration: "1 день", note: "Оставьте середину дня на прогулку вдоль реки. Перед выездом уточните порядок въезда и пересадки на парковый транспорт." },
    en: {
      duration: "1 day",
      name: "A day trip to Ala-Archa",
      note: "My pick if you have one free day and want to keep your room in Bishkek.",
      days: ["Check park entry and shuttle arrangements before you leave. Set aside midday for the riverside walk and return to Bishkek for dinner."],
    },
    fr: {
      duration: "1 jour",
      name: "Une journée à Ala-Archa",
      note: "C’est la sortie que je conseille si vous avez une journée libre et souhaitez garder votre chambre à Bichkek.",
      days: ["Vérifiez les conditions d’accès au parc et les horaires de la navette. Gardez le milieu de journée pour la balade au bord de la rivière et rentrez dîner à Bichkek."],
    },
    it: {
      duration: "1 giorno",
      name: "Una giornata ad Ala-Archa",
      note: "È la gita che consiglio se hai un solo giorno libero e vuoi tenere la tua camera a Bishkek.",
      days: ["Controlla le modalità di accesso al parco e gli orari della navetta. Dedica le ore centrali alla passeggiata lungo il fiume e rientra a Bishkek per cena."],
    },
  },
  {
    id: "valley", route: drive([["bishkek", "burana", "chong-kemin"], ["chong-kemin", "bishkek"]]),
    guide: "horse-riding-in-kyrgyzstan",
    ru: { name: "Бурана и Чон-Кемин", duration: "2 дня", note: "У башни Бурана сделайте первую остановку. Ночуйте в Чон-Кемине, чтобы утром успеть на конную прогулку. Договоритесь о ней накануне." },
    en: {
      duration: "2 days",
      name: "Burana Tower and Chong-Kemin",
      note: "One night in the valley gives you a full morning for a horse ride before the drive back.",
      days: [
        "Stop at Burana Tower on the way out. Stay in Chong-Kemin and agree on a meeting place for tomorrow’s ride with your guide.",
        "Ride after breakfast, then head straight back to Bishkek. You’ll skip the detour to the tower on the way home.",
      ],
    },
    fr: {
      duration: "2 jours",
      name: "La tour de Bourana et Chon-Kemin",
      note: "Une nuit dans la vallée vous laisse toute la matinée pour une balade à cheval avant le retour.",
      days: [
        "Arrêtez-vous à la tour de Bourana à l’aller. Passez la nuit à Chon-Kemin et fixez avec votre guide le lieu du rendez-vous pour le lendemain.",
        "Partez à cheval après le petit déjeuner, puis rentrez directement à Bichkek sans refaire le détour par la tour.",
      ],
    },
    it: {
      duration: "2 giorni",
      name: "La torre di Burana e Chong-Kemin",
      note: "Dormendo una notte nella valle avrai tutta la mattina per una passeggiata a cavallo prima del rientro.",
      days: [
        "Fermati alla torre di Burana all’andata. Pernotta a Chong-Kemin e concorda con la guida il punto di ritrovo per la mattina seguente.",
        "Parti a cavallo dopo colazione, poi torna direttamente a Bishkek senza ripetere la deviazione per la torre.",
      ],
    },
  },
  {
    id: "lake", route: lakeDrive, guide: "kyrgyzstan-self-drive-or-guided",
    ru: { name: "К Иссык-Кулю и скалам «Семь Быков»", duration: "5 дней", note: "Первая и последняя ночёвки в Чолпон-Ате. Оставьте вещи в Караколе на две ночи и съездите налегке к красным скалам Джети-Огуза." },
    en: {
      duration: "5 days",
      name: "Five days on the north shore of Issyk-Kul",
      note: "Follow the same shore out and back. Split the four nights between two towns so you can unpack in Karakol for the trip to the Seven Bulls.",
      days: [
        "Drive straight to Cholpon-Ata. Spend the afternoon by the lake and stay here for the first night.",
        "Follow the shore east to Karakol. Check in for two nights and explore the town on foot.",
        "Leave your bags in Karakol. Walk beneath the red cliffs of Jeti-Oguz and return to the same room.",
        "Head west to Cholpon-Ata for your last night. Save the afternoon for a lakeside stop you missed on the way out.",
        "Return to Bishkek. Leave time for fuel and the rental handover if you’re returning the car today.",
      ],
    },
    fr: {
      duration: "5 jours",
      name: "Cinq jours sur la rive nord du lac Issyk-Koul",
      note: "L’aller et le retour se font par la même rive. Répartissez les quatre nuits entre deux villes pour partir aux Sept Taureaux sans vos bagages.",
      days: [
        "Rejoignez directement Cholpon-Ata. Profitez du lac l’après-midi et passez votre première nuit sur place.",
        "Longez le lac vers l’est jusqu’à Karakol. Installez-vous pour deux nuits et découvrez la ville à pied.",
        "Laissez vos bagages à Karakol. Promenez-vous au pied des falaises rouges de Jeti-Oguz et retrouvez votre chambre le soir.",
        "Revenez vers l’ouest pour une dernière nuit à Cholpon-Ata. Profitez de l’après-midi pour explorer un coin du lac repéré à l’aller.",
        "Rentrez à Bichkek. Si vous rendez la voiture aujourd’hui, prévoyez le temps de faire le plein et l’état des lieux.",
      ],
    },
    it: {
      duration: "5 giorni",
      name: "Cinque giorni sulla sponda nord del lago Issyk-Kul",
      note: "Percorrerai la stessa sponda all’andata e al ritorno. Dividi le quattro notti tra due città per visitare i Sette Tori senza portarti dietro i bagagli.",
      days: [
        "Vai direttamente a Cholpon-Ata. Trascorri il pomeriggio in riva al lago e fermati qui per la prima notte.",
        "Costeggia il lago verso est fino a Karakol. Sistemati per due notti e visita la città a piedi.",
        "Lascia i bagagli a Karakol. Passeggia ai piedi delle rocce rosse di Jeti-Oguz e rientra nella stessa camera per la notte.",
        "Torna verso ovest per l’ultima notte a Cholpon-Ata. Nel pomeriggio fermati in un punto del lago che ti era piaciuto all’andata.",
        "Rientra a Bishkek. Se riconsegni l’auto in giornata, calcola il tempo per fare il pieno e controllare il veicolo con il noleggiatore.",
      ],
    },
  },
];

export function exampleBudget(travelers: 2 | 4) {
  const bill = calculateBudget(lakeDrive.ids, lakeDrive.meters, {
    days: lakeDrive.legs.length, travelers, car: "suv",
  }, defaultRates);
  const { rent, fuel, lodging, meals, deposit, self, budget, guided, guidedTransport } = bill;
  if (self === null || budget === null || guided === null || guidedTransport === null || fuel === null)
    throw new Error("Incomplete comparison");
  return { rent, fuel, lodging, meals, deposit, self, budget, guided, guidedTransport };
}

/** Public illustration, using the same road measurements and budget engine as KyrgyzMap. */
export function privateTourExample(days: { ids: string[] }[]) {
  const { ids, meters, legs } = drive(days.map(day => day.ids));
  const bill = calculateBudget(ids, meters, tourBudgetDefaults("individual", ids, days), defaultRates);
  const { guided, self, fuel, guidedTransport, rent, lodging, meals, deposit, activities, rates } = bill;
  if (self === null || guided === null || fuel === null || guidedTransport === null)
    throw new Error("Incomplete private tour example");
  return {
    travelers: bill.travelers, km: Math.round(meters / 1000), dayKm: legs.map(leg => Math.round(leg.meters / 1000)),
    guided, self, guidedTransport, rent, fuel, lodging, meals, deposit, activities, fx: rates.fx,
  };
}
