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
    en: { name: "Ala-Archa riverside walk", duration: "1 day", note: "Keep the middle of the day free for a walk by the river. Check park entry and shuttle arrangements before leaving." }, fr: { name: "Au bord de la rivière à Ala-Archa", duration: "1 jour", note: "Réservez le milieu de la journée à une balade au bord de la rivière. Avant de partir, vérifiez les conditions d’accès au parc et les horaires de la navette." }, it: { name: "Lungo il fiume ad Ala-Archa", duration: "1 giorno", note: "Tieni libere le ore centrali della giornata per una passeggiata lungo il fiume. Prima di partire, controlla le modalità di accesso al parco e gli orari della navetta." },
  },
  {
    id: "valley", route: drive([["bishkek", "burana", "chong-kemin"], ["chong-kemin", "bishkek"]]),
    guide: "horse-riding-in-kyrgyzstan",
    ru: { name: "Бурана и Чон-Кемин", duration: "2 дня", note: "У башни Бурана сделайте первую остановку. Ночуйте в Чон-Кемине, чтобы утром успеть на конную прогулку. Договоритесь о ней накануне." },
    en: { name: "Burana and Chon-Kemin", duration: "2 days", note: "Stop at Burana Tower, then spend the night in Chon-Kemin. Arrange a ride the night before so you have the morning in the saddle." }, fr: { name: "Burana et Chon-Kemin", duration: "2 jours", note: "Faites une halte à la tour de Bourana, puis passez la nuit à Chon-Kemin. Réservez la veille une balade à cheval pour le lendemain matin." }, it: { name: "Burana e Chon-Kemin", duration: "2 giorni", note: "Fermati alla torre di Burana e pernotta a Chon-Kemin. Prenota la sera prima una passeggiata a cavallo per la mattina successiva." },
  },
  {
    id: "lake", route: lakeDrive, guide: "kyrgyzstan-self-drive-or-guided",
    ru: { name: "К Иссык-Кулю и скалам «Семь Быков»", duration: "5 дней", note: "Первая и последняя ночёвки в Чолпон-Ате. Оставьте вещи в Караколе на две ночи и съездите налегке к красным скалам Джети-Огуза." },
    en: { name: "Issyk-Kul and the Seven Bulls", duration: "5 days", note: "Spend the first and last nights in Cholpon-Ata. Book two nights in Karakol so you can leave your bags there on the drive to the red cliffs of Jeti-Oguz." }, fr: { name: "Le lac Issyk-Koul et les Sept Taureaux", duration: "5 jours", note: "Passez la première et la dernière nuit à Cholpon-Ata. Entre les deux, réservez deux nuits à Karakol pour aller voir les falaises rouges de Jeti-Oguz sans vos bagages." }, it: { name: "Il lago Issyk-Kul e i Sette Tori", duration: "5 giorni", note: "Dormi a Cholpon-Ata la prima e l’ultima notte. Prenota le due notti centrali a Karakol, così potrai lasciare lì i bagagli per l’escursione alle rocce rosse di Jeti-Oguz." },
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
