import type { Activity, Rates } from "./types";

// Server seed. The estimate exposes only the explicitly public fields.
function service(id: string, en: string, ru: string, it: string, places: string[], price: number,
  unit: Activity["unit"] = "group", selected = false): Activity {
  return { id, label: { en, ru, it }, places, unit, price, selected, kind: "activity" };
}

export const defaultRates: Rates = {
  version: "kg-2026-12-v1",
  fx: 87.5, perKm: 20, deposit: 700,
  cars: { sedan: 60, crossover: 100, suv: 140 },
  guide: 200, secondDriver: 150, guideStay: 70, lodging: 30, meal: 25,
  reserve: 0, profit: 0, commission: 0,
  activities: [
    service("permit", "Border permit", "Погранпропуск", "Permesso per la zona di confine",
      ["kel-suu", "enilchek", "enilchek-hot-adit", "enilchek-hot-springs"], 45, "person", true),
    service("horse", "Horseback ride", "Конная прогулка", "Passeggiata a cavallo", ["sonkol"], 50, "person", true),
    service("arashan-horse", "Horseback ride to Altyn Arashan", "Верхом в Алтын-Арашан", "A cavallo fino ad Altyn Arashan", ["altyn-arashan"], 100, "person"),
    service("uaz-day", "UAZ transfer · same day", "УАЗ · на один день", "Trasferimento in UAZ · rientro in giornata", ["altyn-arashan"], 100, "group", true),
    service("uaz-night", "UAZ transfer · next day return", "УАЗ · на два дня", "Trasferimento in UAZ · rientro il giorno dopo", ["altyn-arashan"], 200, "group", true),
    service("eagle", "Eagle hunting demonstration", "Шоу беркутчи", "Dimostrazione di caccia con l’aquila", ["bokonbaevo"], 100),
    // The existing map pin for the Ak-Suu area is the hot springs.
    service("yurt", "Yurt building", "Установка юрты", "Montaggio di una yurta", ["issyk-kul-hot-springs", "karakol"], 100),
    service("felt", "Shyrdak making", "Изготовление шырдаков", "Realizzazione di un tappeto shyrdak", ["kochkor", "karakol"], 50),
    service("kok-boru", "Kok boru show", "Шоу кок-бору", "Dimostrazione di kok-boru", ["chong-kemin"], 200),
  ],
};
