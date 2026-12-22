import type { PDFFont, PDFPage, RGB } from "pdf-lib";
import type { BudgetInput, Copy, Estimate, OvernightStop, StayDay } from "../trip-budget/types";
import { overnightStops } from "../trip-budget/overnights";
import { bookingSearch } from "../trip-budget/booking";
import { stayLabels } from "../trip-budget/stay-labels";
import catalog from "./catalog.json";

export type TripBudget = { input: BudgetInput; estimate: Estimate };
type Layout = {
  font: PDFFont; heading: (title: string) => PDFPage;
  link: (uri: string, x: number, y: number, w: number, h: number) => void;
  ink: RGB; pine: RGB; soft: RGB; muted: RGB; white: RGB; paper: RGB;
};
type Line = { label: string; calculation: string; amount: number | null };
const places: Record<string, Copy> = {...catalog.points, ...catalog.tourOnly};
const cents = (amount: number) => Math.round(amount * 100);
const round = (amount: number) => cents(amount) / 100;

// Only public quote data reaches the renderer. The calculator remains the
// authority for every subtotal, including mileage, exemptions and the deposit.
export function renderBudget(layout: Layout, budget: TripBudget, lang: "ru" | "en" | "it" | "fr", ids: string[], days?: StayDay[]) {
  const { font, heading, ink, pine, soft, muted, white, paper } = layout;
  const { input, estimate: q } = budget;
  const { rates } = q;
  const guided = input.mode === "guided";
  const onRequest = guided && q.guidedCars === null;
  const kgs = input.currency === "KGS";
  const t = (en: string, ru: string, it = en, fr = en) => lang === "fr" ? fr : lang === "it" ? it : lang === "ru" ? ru : en;
  const unit = kgs ? t("KGS", "сом", "KGS", "KGS") : "USD";
  const fmt = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 });
  const km = (n: number) => new Intl.NumberFormat(lang, { maximumFractionDigits: 3 }).format(n) + t(" km", " км", " km", " km");
  const display = (usd: number) => kgs ? usd * rates.fx : usd;
  const money = (usd: number) => fmt.format(display(usd)) + " " + unit;
  const travellers = (n: number) => n + t(n === 1 ? " person" : " people", " чел.", n === 1 ? " persona" : " persone", n === 1 ? " personne" : " personnes");
  const perPerson = (n: number, price: number) => travellers(n) + " × " + money(price);
  const duration = q.days + t(q.days === 1 ? " day" : " days", " дн.", q.days === 1 ? " giorno" : " giorni", q.days === 1 ? " jour" : " jours");
  const nights = q.nights + t(q.nights === 1 ? " night" : " nights", " ноч.", q.nights === 1 ? " notte" : " notti", q.nights === 1 ? " nuit" : " nuits");
  const durationText = [duration, nights, [input.start, input.end].filter(Boolean).join(" – ")].filter(Boolean).join("   /   ");
  const total = guided ? q.guided : q.budget;
  const costs = guided ? q.guided : q.self;
  const room = input.room ?? rates.lodging;
  const meal = input.meal ?? rates.meal;
  const guests = input.stayCount ?? q.travelers, diners = input.foodCount ?? q.travelers;
  const rows: Line[] = [];
  const add = (label: string, calculation: string, amount: number | null) =>
    rows.push({ label, calculation, amount });
  const drive = guided ? q.guidedKm : q.driveKm;
  const distance = drive === null ? t("Mileage pending", "Пробег уточняется", "Km da confermare", "Distance à confirmer") : km(drive);
  const mileage = guided && drive !== null && q.guidedCars !== 1 ? distance + t(" per vehicle", " на машину", " per veicolo", " par véhicule") : distance;
  const excluded = t("Excluded", "Не включено", "Escluso", "Non inclus");
  const group = t("Per group", "За группу", "Per gruppo", "Par groupe");
  const vehicle = guided ? q.guidedTransport : round(q.rent + q.insurance);
  if (guided) {
    // Quote the bundled service. Never itemise the operator's staff expenses.
    const label = onRequest ? t("Guided transport", "Транспорт с гидом", "Trasporto con guida", "Transport avec guide")
      : q.guidedCars === 1 ? t("Car with driver-guide", "Авто с водителем-гидом", "Auto con autista e guida", "Voiture avec chauffeur-guide")
      : t("Jeeps, driver-guide and second driver", "Джипы, водитель-гид и второй водитель", "Due fuoristrada, guida e secondo autista", "4×4, chauffeur-guide et second chauffeur");
    add(label, duration + " · " + mileage + t(" · fuel included", " · топливо включено", " · carburante incluso", " · carburant compris"), vehicle);
  } else {
    const car = { sedan: t("sedan","легковая", "Berlina", "berline"), crossover: t("crossover","кроссовер", "crossover", "crossover"),
      suv: "4×4", custom: t("custom rate","свой тариф", "tariffa personalizzata", "tarif personnalisé") }[input.car ?? "suv"];
    add(t("Rental","Аренда", "Noleggio", "Location") + " · " + car, duration + " × " + money(round(q.rent / q.days)), q.rent);
    if (q.insurance) add(t("Insurance", "Страховка", "Assicurazione", "Assurance"), duration + " × " + money(input.insurance!), q.insurance);
    if (q.delivery) add(t("Delivery & return", "Выдача и возврат", "Consegna e riconsegna", "Livraison et restitution"), t("Once per trip","Один раз за поездку", "Una volta per viaggio", "Une fois par voyage"), q.delivery);
    add(t("Fuel", "Топливо", "Carburante", "Carburant"), distance + " × " + fmt.format(rates.perKm) + t(" KGS/km", " сом/км", " KGS/km", " KGS/km") +
      (kgs ? "" : " ÷ " + fmt.format(rates.fx)), q.fuel);
    if (input.limit) {
      const over = q.excessKm === null ? distance : km(q.excessKm) + " × " + money(input.excess ?? 0);
      add(t("Excess mileage", "Сверх лимита", "Km eccedenti", "Kilométrage hors forfait"), over + t(" · allowance ", " · лимит ", " · km inclusi ", " · forfait ") + km(input.limit * q.days), q.excess);
    }
  }
  if (q.nights) add(t("Accommodation", "Проживание", "Alloggio", "Hébergement"),
    input.lodging === false ? excluded : nights + " × " + perPerson(guests, room), q.lodging);
  add(t("Meals", "Питание", "Pasti", "Repas"), input.food === false ? excluded : duration + " × " + perPerson(diners, meal), q.meals);
  for (const item of q.items) {
    if (!item.enabled) continue;
    const venue = item.id === "permit" ? t("Whole route", "Весь маршрут", "Percorso intero", "Tout l’itinéraire") : places[item.place][lang];
    const charge = item.unit === "person" ? perPerson(item.count, item.price) : money(item.price) + t(" per group", " за группу", " per gruppo", " par groupe");
    add(item.label[lang], venue + " · " + charge, item.amount);
  }
  if (input.arashan === "walk" && ids.includes("altyn-arashan"))
    add(places["altyn-arashan"][lang], t("On foot", "Пешком", "A piedi", "À pied"), 0);
  if (input.ticket) add(t("Extra tickets", "Доп. билеты", "Biglietti extra", "Billets supplémentaires"), perPerson(q.travelers, input.ticket), round(input.ticket * q.travelers));
  if (input.entry) add(t("Group fees", "Сборы на группу", "Tasse di gruppo", "Frais de groupe"), group, input.entry);

  let page: PDFPage, y = 0;
  const width = (s: string, size: number) => font.widthOfTextAtSize(s, size);
  function text(s: string, x: number, baseline: number, size = 11, color = ink, space = 527, right = false) {
    const fit = Math.min(size, space / Math.max(width(s, 1), 1));
    page.drawText(s, { x: right ? x - width(s, fit) : x, y: baseline, font, size: fit, color });
  }
  function bar(top: number, height: number, color: RGB) {
    page.drawRectangle({ x: 34, y: top - height, width: 527, height, color });
  }
  function lines(s: string, size: number, space: number) {
    if (width(s, size) <= space) return [s];
    const result: string[] = [];
    let line = "";
    for (const word of s.split(" ")) {
      if (line && width(line + " " + word, size) > space) { result.push(line); line = ""; }
      if (width(word, size) <= space) {
        line += (line ? " " : "") + word;
        continue;
      }
      for (const char of word) {
        if (line && width(line + char, size) > space) { result.push(line); line = ""; }
        line += char;
      }
    }
    if (line) result.push(line);
    return result;
  }
  const quoted = t("Trip estimate", "Смета поездки", "Preventivo di viaggio", "Budget prévisionnel");
  const kind = guided ? t("Guided jeep tour", "Джип-тур с гидом", "Tour in fuoristrada con guida", "Circuit en 4×4 avec guide") : t("Self-drive", "Самостоятельная поездка", "In autonomia", "En autonomie");
  const transport = !guided ? t("1 rental car", "1 арендованная машина", "1 auto a noleggio", "1 voiture de location")
    : onRequest ? t("Transport on request", "Транспорт по запросу", "Trasporti su richiesta", "Transport sur demande")
    : q.guidedCars === 1 ? t("1 jeep with driver", "1 джип с водителем", "1 jeep con conducente", "1 véhicule 4×4 avec chauffeur")
    : t("2 jeeps with drivers", "2 джипа с водителями", "2 jeep con autista", "2 véhicules 4×4 avec chauffeurs");
  const party = travellers(q.travelers) + " · " + transport;
  const pending = onRequest ? t("On request", "По запросу", "Su richiesta", "Sur demande") : t("To confirm", "Уточняется", "Per confermare", "À confirmer");
  const fxNote = t("Calculator exchange rate", "Курс калькулятора", "Cambio applicato", "Taux de change du calculateur") + " · 1 USD = " +
    fmt.format(rates.fx) + t(" KGS", " сом", " KGS", " KGS");
  const headingText = guided ? t("Group total", "Всего за группу", "Totale per il gruppo", "Total du groupe") : t("Budget incl. deposit", "Бюджет с залогом", "Totale con cauzione", "Caution comprise");
  function summaryPage(first: boolean) {
    page = heading(quoted);
    y = 727;
    if (first) {
      bar(y, 85, pine);
      text(kind, 48, y - 24, 14, white, 267);
      text(party, 48, y - 45, 11, white, 267);
      text(durationText, 48, y - 65, 10.5, white, 267);
      text(headingText, 547, y - 30, 11, soft, 213, true);
      text(total === null ? pending : money(total), 547, y - 59, 20, white, 213, true);
      y -= 105;
    }
    bar(y, 27, soft);
    text(t("Expense", "Расходы", "Spese", "Dépense"), 44, y - 18, 10, pine);
    text(t("How it’s calculated", "Как считаем", "Come si calcola", "Calcul"), 211, y - 18, 10, pine);
    text(t("Amount", "Сумма", "Importo", "Montant") + " · " + unit, 551, y - 18, 10, pine, 113, true);
    y -= 27;
  }
  summaryPage(true);
  for (const [i, row] of rows.entries()) {
    const label = lines(row.label, 11, 154);
    const calculation = lines(row.calculation, 10.5, 213);
    const height = 17 + 14 * Math.max(label.length, calculation.length);
    if (y < 54 + height + (i === rows.length - 1 ? (guided ? 145 : 210) : 0)) summaryPage(false);
    if (i % 2) bar(y, height, paper);
    label.forEach((line, j) => text(line, 44, y - 19 - j * 14, 11, ink, 154));
    calculation.forEach((line, j) => text(line, 211, y - 19 - j * 14, 10.5, muted, 213));
    text(row.amount === null ? pending : fmt.format(display(row.amount)), 551, y - 19, 11, ink, 115, true);
    y -= height;
    bar(y, 0.7, soft);
  }
  function subtotal(label: string, value: number | null, highlighted = false) {
    if (highlighted) bar(y, 33, soft);
    text(label, 44, y - 21, 11.5, pine, 305);
    text(value === null ? pending : money(value), 551, y - 21, 12, pine, 185, true);
    y -= 33;
  }
  if (!guided) {
    subtotal(t("Trip expenses after refund", "Расходы после возврата залога", "Spese di viaggio dopo il rimborso", "Coût après restitution de la caution"), costs);
    subtotal(t("Refundable deposit", "Возвратный залог", "Cauzione rimborsabile", "Caution remboursable"), q.deposit);
  }
  subtotal(headingText, total, true);
  y -= 19;
  function note(s: string) {
    const copy = lines(s, 10.5, 525);
    if (y < 47 + copy.length * 14) { page = heading(quoted); y = 711; }
    copy.forEach(line => { text(line, 34, y, 10.5, muted); y -= 14; });
    y -= 6;
  }
  if (onRequest) note(t("For groups of 11 or more, please request a quote for transport and the full trip.",
    "Для групп от 11 человек стоимость транспорта и всей поездки рассчитываем по запросу.", "Per gruppi di 11 o più, si prega di richiedere un preventivo per il trasporto e il viaggio completo.", "À partir de 11 voyageurs, demandez un devis pour le transport et l’ensemble du voyage."));
  if (!guided && q.travelers > 5) note(t("This estimate includes one rental car. Please check that everyone and their luggage will fit.",
    "В смете учтена аренда одной машины. Уточните, хватит ли места для всех пассажиров и багажа.", "Il preventivo comprende una sola auto a noleggio. Verifica che ci sia posto per tutti i passeggeri e i bagagli.", "Ce budget prévoit une seule voiture de location. Vérifiez qu’il y a assez de place pour tous les voyageurs et leurs bagages."));
  if (q.roadKm === null && !onRequest) note(t("Some road distances are missing. We can confirm the total once all driving sections are measured.",
    "Пробег известен не для всех участков. Итоговую стоимость сможем уточнить после расчёта всех дорог.", "Mancano alcune distanze. Possiamo confermare il totale una volta che tutte le sezioni di guida sono misurate.", "Certaines distances routières manquent. Nous pourrons confirmer le total une fois tous les tronçons mesurés."));
  if (q.roadKm !== null && (input.detourKm || (guided && (input.pickupKm || input.returnKm)))) {
    const distances = [t("Route", "Маршрут", "Percorso", "Itinéraire") + " " + km(q.roadKm)];
    if (input.detourKm) distances.push(t("detours", "заезды", "deviazioni", "détours") + " " + km(input.detourKm));
    if (guided && input.pickupKm) distances.push(t("pickup", "подача", "consegna", "prise en charge") + " " + km(input.pickupKm));
    if (guided && input.returnKm) distances.push(t("return", "возврат", "riconsegna", "retour") + " " + km(input.returnKm));
    note(distances.join(" + ") + " = " + mileage);
  }
  note(fxNote + ". " + t("Amounts are estimates. Conversion and rounding can cause small differences.",
    "Суммы ориентировочные. При пересчёте валют возможна небольшая разница из-за округления.", "Gli importi sono stime. Conversione e arrotondazione possono causare piccole differenze.", "Montants indicatifs. La conversion et les arrondis peuvent entraîner de légers écarts."));
  if (q.stays?.via.some(stop => stop.count && stop.km > 0 && stop.label)) {
    note(t("Town data · GeoNames (geonames.org, CC BY 4.0, adapted)",
      "Данные о населённых пунктах · GeoNames (geonames.org, CC BY 4.0, адаптировано)", "Dati della città · GeoNames (geonames.org, CC BY 4.0, adattato)", "Localités · GeoNames (geonames.org, CC BY 4.0, données adaptées)"));
  }

  // Recurring costs only. Mileage and once-per-trip fees are not distributed
  // over arbitrary dates, especially when a location is visited more than once.
  if (!q.nights) return;
  const stops = q.stays
    ? stayLabels(ids, q.stays, lang, id => places[id][lang], "table").visits.flatMap(({label, nights, key, town}) => {
      const place = town ?? places[key]?.en;
      return Array<OvernightStop>(nights).fill({label, booking: place ? bookingSearch(key, place) : undefined});
    })
    : overnightStops(ids, input, q.nights, lang, days);
  // Allocate a single bundled price evenly for planning. Taking the difference
  // of cumulative cents ensures even a fractional daily average sums exactly.
  const vehicleThrough = (day: number) => Math.round(cents(vehicle ?? 0) * day / q.days);
  const stayDay = input.lodging === false ? 0 : round(room * guests);
  const foodDay = input.food === false ? 0 : round(meal * diners);
  const dailyTotal = vehicle === null ? null : round(q.lodging + q.meals + vehicle);
  const dates = new Intl.DateTimeFormat(lang, { timeZone: "UTC", day: "2-digit", month: "short" });
  const date = (day: number) => input.start ? dates.format(Date.parse(input.start) + day * 86400000) : "";
  const amount = (usd: number) => fmt.format(display(usd));
  const stopWidth = 141;
  const title = t("Daily expenses", "Расходы по дням", "Spese giornaliere", "Dépenses quotidiennes");
  function dailyPage() {
    page = heading(title);
    const currencyLabel = t("Group costs in ", "На группу, ", "Costi di gruppo ", "Coût du groupe en ") + unit;
    text(party + "   /   " + durationText, 34, 718, 11, muted, 515 - width(currencyLabel, 11));
    text(currencyLabel, 561, 718, 11, pine, 175, true);
    y = 698;
    bar(y, 29, soft);
    text(t("Day", "День", "Giorno", "Jour"), 44, y - 19, 10, pine);
    const alongRoad = q.stays?.via.some(stop => stop.count && stop.km > 0);
    text(alongRoad ? t("Overnight · km from start", "Где ночуем · км от старта", "Pernottamento · km percorsi", "Nuitée · km depuis le départ") :
      t("Overnight stop", "Где ночуем", "Pernottamento", "Nuitée"), 101, y - 19, 10, pine, stopWidth);
    text(t("Stay", "Жильё", "Alloggio", "Hébergement"), 304, y - 19, 10, pine, 56, true);
    text(t("Meals", "Питание", "Pasti", "Repas"), 376, y - 19, 10, pine, 65, true);
    text(guided ? t("Transport", "Транспорт", "Trasporti", "Transport") : t("Car", "Авто", "Auto", "Voiture"), 451, y - 19, 10, pine, 65, true);
    text(t("Subtotal", "За день", "Totale parziale", "Sous-total"), 551, y - 19, 10, pine, 89, true);
    y -= 29;
  }
  dailyPage();
  for (let i = 0; i < q.days; i++) {
    const last = i === q.nights;
    const stop = last ? null : stops[i];
    const stay = last ? t("End of trip", "Конец поездки", "Fine del viaggio", "Fin du voyage") : stop?.label ?? t("To be chosen", "Место не выбрано", "Da scegliere", "À choisir");
    const labels = lines(stay.replace(/ (km|км)$/, "\u00a0$1"), 10.5, stopWidth);
    const booking = stop?.booking?.startsWith("https://www.booking.com/") ? stop.booking : undefined;
    const content = labels.length + (booking ? 1 : 0);
    const height = Math.max(input.start ? 43 : 35, 12 + content * 14);
    if (y < 55 + height + (i === q.days - 1 ? 216 : 0)) dailyPage();
    if (i % 2) bar(y, height, paper);
    const mid = y - height / 2 - 3;
    text(String(i + 1).padStart(2, "0"), 44, mid + (input.start ? 6 : 0), 11.5, pine);
    if (input.start) text(date(i), 44, mid - 8, 9, muted, 53);
    const first = mid + (content - 1) * 7;
    labels.forEach((line, j) => text(line, 101, first - j * 14, 10.5, ink, stopWidth));
    if (booking) {
      const caption = t("Find stays on Booking.com ↗", "Жильё на Booking.com ↗", "Cerca un alloggio su Booking.com ↗", "Hébergements sur Booking.com ↗");
      const baseline = first - labels.length * 14;
      text(caption, 101, baseline, 9.5, pine, stopWidth);
      layout.link(booking, 99, baseline - 5, stopWidth + 3, 16);
    }
    text(last || input.lodging === false ? "—" : amount(stayDay), 304, mid, 10.5, ink, 55, true);
    text(input.food === false ? "—" : amount(foodDay), 376, mid, 10.5, ink, 64, true);
    const carDay = (vehicleThrough(i + 1) - vehicleThrough(i)) / 100;
    text(vehicle === null ? pending : amount(carDay), 451, mid, 10.5, ink, 66, true);
    text(vehicle === null ? pending : amount(round((last ? 0 : stayDay) + foodDay + carDay)), 551, mid, 11, pine, 90, true);
    y -= height;
    bar(y, 0.7, soft);
  }
  subtotal(t("Daily costs for the whole trip", "Ежедневные расходы за всю поездку", "Costi giornalieri per l'intero viaggio", "Total des dépenses quotidiennes"), dailyTotal, true);
  subtotal(t("Other trip expenses", "Остальные расходы по смете", "Altre spese di viaggio", "Autres dépenses du voyage"),
    guided ? round(q.activities + q.tickets) : costs === null || dailyTotal === null ? null : round(costs - dailyTotal));
  if (!guided) subtotal(t("Refundable deposit", "Возвратный залог", "Cauzione rimborsabile", "Caution remboursable"), q.deposit);
  subtotal(headingText, total, true);
  y -= 20;
  if (input.lodging !== false)
    note(t("Each overnight stay", "Каждая ночёвка", "Ogni pernottamento", "Chaque nuitée") + " · " + perPerson(guests, room) + " = " + money(stayDay) +
      ". " + t("The same rate applies at every stop.", "Для всех остановок использована одна ставка.", "La stessa tariffa si applica a ogni tappa.", "Même tarif à chaque étape."));
  if (onRequest) return;
  note(guided ? t("For planning, we split transport costs, including fuel, evenly across the trip.",
    "Для планирования бюджета мы распределили стоимость транспорта с топливом поровну по дням.", "Per la stima giornaliera, il costo del trasporto con carburante è ripartito in parti uguali tra i giorni di viaggio.", "Pour estimer le budget, nous répartissons les frais de transport, carburant inclus, à parts égales sur les jours du voyage.") :
    t("The car column covers rental and any insurance. Mileage and one-off costs are listed in the estimate.",
      "В графе «Авто» учтены аренда и выбранная страховка. Расходы на пробег и разовые услуги указаны в смете.", "La colonna Auto include il noleggio e l’eventuale assicurazione. Le spese una tantum e i costi chilometrici sono indicati nel preventivo.", "La colonne Voiture comprend la location et l’assurance éventuelle. Le kilométrage et les frais ponctuels figurent dans le budget."));
}
