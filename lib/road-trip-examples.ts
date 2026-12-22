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
    en: { name: "Ala-Archa riverside walk", duration: "1 day", note: "Keep the middle of the day free for a walk by the river. Check park entry and shuttle arrangements before leaving." }, fr: { name: "Promenade à la rivière Ala-Archa", duration: "1 jour", note: "Gardez le milieu de la journée libre pour une promenade près de la rivière. Vérifiez l’entrée du parc et les arrangements de navette avant de partir." }, it: { name: "Ala-Archa passeggiata lungo il fiume", duration: "1 giorno", note: "Tenere il centro della giornata libero per una passeggiata lungo il fiume. Controllare l'ingresso del parco e le modalità di navetta prima di partire." },
  },
  {
    id: "valley", route: drive([["bishkek", "burana", "chong-kemin"], ["chong-kemin", "bishkek"]]),
    guide: "horse-riding-in-kyrgyzstan",
    ru: { name: "Бурана и Чон-Кемин", duration: "2 дня", note: "У башни Бурана сделайте первую остановку. Ночуйте в Чон-Кемине, чтобы утром успеть на конную прогулку. Договоритесь о ней накануне." },
    en: { name: "Burana and Chon-Kemin", duration: "2 days", note: "Stop at Burana Tower, then spend the night in Chon-Kemin. Arrange a ride the night before so you have the morning in the saddle." }, fr: { name: "Burana et Chon-Kemin", duration: "2 jours", note: "Arrêtez à la tour Burana, puis passez la nuit à Chon-Kemin. Faites un tour la veille, alors vous avez le matin en selle." }, it: { name: "Burana e Chon-Kemin", duration: "2 giorni", note: "Fermati alla Burana Tower, poi passa la notte a Chon-Kemin. Organizza un giro la notte prima, quindi hai la mattina in sella." },
  },
  {
    id: "lake", route: lakeDrive, guide: "kyrgyzstan-self-drive-or-guided",
    ru: { name: "К Иссык-Кулю и скалам «Семь Быков»", duration: "5 дней", note: "Первая и последняя ночёвки в Чолпон-Ате. Оставьте вещи в Караколе на две ночи и съездите налегке к красным скалам Джети-Огуза." },
    en: { name: "Issyk-Kul and the Seven Bulls", duration: "5 days", note: "Spend the first and last nights in Cholpon-Ata. Book two nights in Karakol so you can leave your bags there on the drive to the red cliffs of Jeti-Oguz." }, fr: { name: "Issyk-Koul et les Sept Bulls", duration: "5 jours", note: "Passez les premières et dernières nuits à Cholpon-Ata. Réservez deux nuits à Karakol pour que vous puissiez laisser vos bagages là-bas sur la route vers les falaises rouges de Jeti-Oguz." }, it: { name: "Issyk-Kul e i sette Bulls", duration: "5 giorni", note: "Trascorrete le prime e le ultime notti a Cholpon-Ata. Prenota due notti a Karakol in modo da poter lasciare le borse lì sulla guida per le scogliere rosse di Jeti-Oguz." },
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
