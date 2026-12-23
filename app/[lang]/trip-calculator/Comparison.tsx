"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { exampleBudget } from "@/lib/road-trip-examples";

type Example = ReturnType<typeof exampleBudget>;

export default function Comparison({ lang, samples }: { lang: Locale; samples: Record<2 | 4, Example> }) {
  const [people, setPeople] = useState<2 | 4>(2);
  const ru = lang === "ru";
  const amount = new Intl.NumberFormat(ru ? "ru-RU" : lang === "fr" ? "fr-FR" : lang === "it" ? "it-IT" : "en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const money = (value: number) => amount.format(value);
  const bill = samples[people];
  const rows = [
    [ru ? "Аренда 4×4" : lang === "fr" ? "Location d’un 4×4" : lang === "it" ? "Noleggio 4×4" : "4×4 rental", money(bill.rent), "—"],
    [ru ? "Топливо" : lang === "fr" ? "Carburant" : lang === "it" ? "Carburante" : "Fuel", money(bill.fuel), ru ? "Включено" : lang === "fr" ? "Inclus" : lang === "it" ? "Incluso" : "Included"],
    [ru ? "Джип с гидом" : lang === "fr" ? "4×4 avec guide" : lang === "it" ? "Fuoristrada con guida" : "Jeep with guide", "—", money(bill.guidedTransport)],
    [ru ? "Жильё · 4 ночи" : lang === "fr" ? "Hébergement · 4 nuits" : lang === "it" ? "Pernottamenti · 4 notti" : "Stays · 4 nights", money(bill.lodging), money(bill.lodging)],
    [ru ? "Еда · 5 дней" : lang === "fr" ? "Repas · 5 jours" : lang === "it" ? "Pasti · 5 giorni" : "Meals · 5 days", money(bill.meals), money(bill.meals)],
  ];
  return <section className="cost-card" aria-labelledby="party">
    <div className="cost-select">
      <h2 id="party">{ru ? "Сколько вас?" : lang === "fr" ? "Détail du budget" : lang === "it" ? "Dettaglio dei costi" : "Cost breakdown"}</h2>
      <div role="group" aria-labelledby="party">
        {([2, 4] as const).map(n => <button key={n} type="button" aria-pressed={people === n} onClick={() => setPeople(n)}>
          {ru ? (n === 2 ? "Двое" : "Четверо") : lang === "fr" ? n + " personnes" : lang === "it" ? n + " persone" : n + " people"}</button>)}
      </div>
    </div>
    <table>
      <caption className="sr-only">{ru ? "Сравнение расходов в долларах США" : lang === "fr" ? "Coûts en dollars américains" : lang === "it" ? "Costi in dollari statunitensi" : "Costs in US dollars"}</caption>
      <thead><tr><th scope="col">USD</th><th scope="col">{ru ? "Прокат" : lang === "fr" ? "En autonomie" : lang === "it" ? "In autonomia" : "Self-drive"}</th><th scope="col">{ru ? "С гидом" : lang === "fr" ? "Avec guide" : lang === "it" ? "Con guida" : "Guided"}</th></tr></thead>
      <tbody>{rows.map(([name, self, guided]) => <tr key={name}>
        <th scope="row">{name}</th><td>{self}</td><td>{guided}</td>
      </tr>)}</tbody>
      <tfoot>
        <tr><th scope="row">{ru ? "За всех" : lang === "fr" ? "Total" : lang === "it" ? "Totale" : "Total"}</th><td>{money(bill.self)}</td><td>{money(bill.guided)}</td></tr>
        <tr><th scope="row">{ru ? "На человека" : lang === "fr" ? "Par personne" : lang === "it" ? "A persona" : "Per person"}</th><td>{money(bill.self / people)}</td><td>{money(bill.guided / people)}</td></tr>
      </tfoot>
    </table>
    <p aria-live="polite" aria-atomic="true" className="cost-delta">{ru
      ? "С гидом дороже на " + money((bill.guided - bill.self) / people) + " USD с человека."
      : lang === "fr" ? "Le circuit avec chauffeur-guide revient à " + money((bill.guided - bill.self) / people) + " $ de plus par personne." : lang === "it" ? "Il tour guidato costa " + money((bill.guided - bill.self) / people) + " $ in più a persona." : "The guided trip costs $" + money((bill.guided - bill.self) / people) + " more per person."}</p>
    <p className="cost-fine">{ru
      ? "При аренде понадобится " + money(bill.budget) + " USD с учётом залога " + bill.deposit + " USD. В расходах выше считаем, что залог вернули целиком."
      : lang === "fr" ? "Prévoyez " + money(bill.budget) + " $ pour le voyage en autonomie, dont une caution de " + bill.deposit + " $. Les totaux ci-dessus supposent une restitution intégrale de la caution." : lang === "it" ? "Per il viaggio in autonomia prevedi " + money(bill.budget) + " $, inclusa una cauzione di " + bill.deposit + " $. I totali sopra indicati presuppongono il rimborso dell’intera cauzione." : "Allow $" + money(bill.budget) + " for the self-drive trip including a $" + bill.deposit + " deposit. The totals above assume a full refund."}</p>
  </section>;
}
