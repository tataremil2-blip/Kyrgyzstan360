import type { Activity, Rates } from "./types";

// Server seed. The estimate exposes only the explicitly public fields.
function service(id: string, en: string, ru: string, it: string, fr: string, places: string[], price: number,
  unit: Activity["unit"] = "group", selected = false): Activity {
  return { id, label: { en, ru, it, fr }, places, unit, price, selected, kind: "activity" };
}

export const defaultRates: Rates = {
  version: "kg-2026-12-v1",
  fx: 87.5, perKm: 20, deposit: 700,
  cars: { sedan: 60, crossover: 100, suv: 140 },
  guide: 200, secondDriver: 150, guideStay: 70, lodging: 30, meal: 25,
  reserve: 0, profit: 0, commission: 0,
  activities: [
    service("permit", "Border permit", "Погранпропуск", "Permesso per la zona di confine", "Permis frontalier",
      ["kel-suu", "enilchek", "enilchek-hot-adit", "enilchek-hot-springs"], 45, "person", true),
    service("horse", "Horseback ride", "Конная прогулка", "Passeggiata a cavallo", "Balade à cheval", ["sonkol"], 50, "person", true),
    service("arashan-horse", "Horseback ride to Altyn Arashan", "Верхом в Алтын-Арашан", "A cavallo fino ad Altyn Arashan", "À cheval jusqu’à Altyn Arashan", ["altyn-arashan"], 100, "person"),
    service("uaz-day", "UAZ transfer · same day", "УАЗ · на один день", "Trasferimento in UAZ · rientro in giornata", "Transfert en UAZ · aller-retour le jour même", ["altyn-arashan"], 100, "group", true),
    service("uaz-night", "UAZ transfer · next day return", "УАЗ · на два дня", "Trasferimento in UAZ · rientro il giorno dopo", "Transfert en UAZ · retour le lendemain", ["altyn-arashan"], 200, "group", true),
    service("eagle", "Eagle hunting demonstration", "Шоу беркутчи", "Dimostrazione di caccia con l’aquila", "Démonstration de chasse à l’aigle", ["bokonbaevo", "eagle-hunting"], 100),
    // The existing map pin for the Ak-Suu area is the hot springs.
    service("yurt", "Yurt building", "Установка юрты", "Montaggio di una yurta", "Montage d’une yourte", ["issyk-kul-hot-springs", "karakol"], 100),
    service("felt", "Shyrdak making", "Изготовление шырдаков", "Realizzazione di un tappeto shyrdak", "Fabrication d’un chyrdak", ["kochkor", "karakol"], 50),
    service("kok-boru", "Kok boru show", "Шоу кок-бору", "Dimostrazione di kok-boru", "Démonstration de kok-borou", ["chong-kemin"], 200),
  ],
};
