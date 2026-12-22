import { issykKulDrives } from "@/lib/road-trip-examples";
import { stopLimit } from "@/lib/travel/map-intent";

const planning = {
  en: {
    label: "Try the map without signing in",
    title: "Bishkek to Issyk-Kul by car",
    tip: "If you want to climb Burana Tower, allow extra time for the visit itself. These estimates cover driving to Cholpon-Ata on the north shore.",
    direct: "Straight to Cholpon-Ata",
    burana: "Via Burana Tower",
    open: "Open on map",
    questions: "Using KyrgyzMap on the road",
    faq: [
      ["Can I plan a trip without an account?", `Yes. Choose up to ${stopLimit} stops from the guest map, change their order and compare distances and driving times. Your first email verification unlocks the full map and the trip budget for one month.`],
      ["Can I use the Kyrgyzstan map offline?", "While you have internet, install KyrgyzMap on your phone, save your trip and download the overview map in Premium. You can then view saved places and routes offline. Reconnect to plan a new route, update your download or look up accommodation."],
      ["How do I find places to stay or camp?", "Start with your last stop before dark. Adjust the suggested nights in nearby villages and towns, or look for camping spots on the full map. Check access locally before pitching a tent."],
      ["How do I compare a rental 4×4 with a guided trip?", "Enter your group size and nights in the calculator. Compare rental, fuel, accommodation and meals with a guided jeep tour. The refundable deposit is separate. Download the itemised PDF before leaving."],
      ["Can I share my route or export a GPS track?", "Send a route link to another Premium member. For a GPS app, export the route as a GPX file. To see the places in Google My Maps, import the KML file while online."],
    ],
    rental: "Rent a 4×4 in Bishkek",
    roads: "Choosing mountain roads",
    itinerary: "Plan a 7 or 10-day trip",
  },
  fr: {
    label: "Essayer la carte sans compte",
    title: "De Bichkek à l’Issyk-Koul en voiture",
    tip: "Vous voulez monter au sommet de la tour de Bourana ? Prévoyez du temps pour la visite. Les durées ci-dessous correspondent au temps de conduite jusqu’à Cholpon-Ata, sur la rive nord.",
    direct: "Trajet direct vers Cholpon-Ata",
    burana: "Par la tour de Bourana",
    open: "Voir sur la carte",
    questions: "KyrgyzMap en voyage",
    faq: [
      ["Puis-je préparer un itinéraire sans compte ?", `Oui. Choisissez jusqu’à ${stopLimit} étapes sur la carte publique, modifiez leur ordre et comparez les distances et les temps de trajet. La première confirmation de votre adresse e-mail vous donne un mois d’accès à la carte complète et au calcul du budget.`],
      ["Comment consulter la carte du Kirghizistan hors ligne ?", "Avec une connexion, installez KyrgyzMap sur votre téléphone, enregistrez votre itinéraire et téléchargez la carte générale avec Premium. Vous pourrez consulter les lieux et trajets enregistrés hors ligne. Pour créer un trajet, actualiser la carte ou chercher un hébergement, reconnectez-vous."],
      ["Où dormir ou planter sa tente ?", "Repérez la dernière étape que vous pourrez atteindre avant la nuit. Ajustez les nuitées dans les villages et villes proposés ou cherchez des endroits où camper sur la carte complète. Sur place, vérifiez que vous pouvez y planter votre tente."],
      ["Comment comparer la location d’un 4×4 et un circuit guidé ?", "Indiquez le nombre de voyageurs et de nuits. Comparez les frais de location, de carburant, d’hébergement et de repas avec le coût d’un circuit guidé en 4×4. La caution remboursable apparaît à part. Téléchargez le détail en PDF avant le départ."],
      ["Puis-je partager mon itinéraire ou exporter une trace GPS ?", "Envoyez le lien de votre itinéraire à un autre membre Premium. Pour une application GPS, exportez la trace au format GPX. Pour voir les lieux dans Google My Maps, importez le fichier KML en ligne."],
    ],
    rental: "Louer un 4×4 à Bichkek",
    roads: "Choisir ses pistes en montagne",
    itinerary: "Itinéraires de 7 ou 10 jours",
  },
  it: {
    label: "Prova la mappa senza registrarti",
    title: "Da Bishkek al lago Issyk-Kul in auto",
    tip: "Vuoi salire sulla torre di Burana? Aggiungi il tempo della visita. Le stime qui sotto indicano solo le ore di guida fino a Cholpon-Ata, sulla sponda nord.",
    direct: "Direttamente a Cholpon-Ata",
    burana: "Con sosta alla torre di Burana",
    open: "Apri sulla mappa",
    questions: "KyrgyzMap in viaggio",
    faq: [
      ["Posso creare un itinerario senza registrarmi?", `Sì. Scegli fino a ${stopLimit} tappe sulla mappa pubblica, cambia l’ordine e confronta distanze e tempi di guida. La prima volta che confermi la tua email hai un mese di accesso alla mappa completa e al calcolatore dei costi.`],
      ["Come posso usare la mappa del Kirghizistan offline?", "Quando hai una connessione, installa KyrgyzMap sul telefono, salva il percorso e scarica la mappa generale con Premium. Potrai consultare luoghi e itinerari salvati anche offline. Per creare un percorso, aggiornare la mappa o cercare un alloggio serve internet."],
      ["Come scelgo dove dormire o montare la tenda?", "Individua l’ultima tappa che puoi raggiungere prima del buio. Modifica i pernottamenti nelle località suggerite o cerca i punti per il campeggio sulla mappa completa. Verifica sul posto se puoi piantare la tenda."],
      ["Come confronto il noleggio di un 4×4 con un tour guidato?", "Inserisci il numero di viaggiatori e di notti. Confronta le spese per noleggio, carburante, pernottamenti e pasti con il costo di un tour in fuoristrada con guida. La cauzione rimborsabile è indicata a parte. Scarica il preventivo dettagliato in PDF prima di partire."],
      ["Posso condividere il percorso o esportare la traccia GPS?", "Invia il link dell’itinerario a un altro utente Premium. Per un’app GPS esporta il percorso in formato GPX. Se vuoi vedere i luoghi su Google My Maps, importa il file KML quando hai una connessione."],
    ],
    rental: "Noleggio 4×4 a Bishkek",
    roads: "Come scegliere le piste di montagna",
    itinerary: "Itinerari di 7 o 10 giorni",
  },
} as const;

type Props = { lang: keyof typeof planning };

export function CompareDrives({ lang }: Props) {
  const copy = planning[lang];
  return (
    <section className="ky-drives" id="try-map" aria-labelledby="ky-drives-title">
      <div>
        <span className="ky-label">{copy.label}</span>
        <h2 id="ky-drives-title">{copy.title}</h2>
        <p>{copy.tip}</p>
      </div>
      {(["direct", "burana"] as const).map(key => {
        const drive = issykKulDrives[key];
        const minutes = Math.round(drive.legs[0].seconds / 60);
        const km = (drive.meters / 1000).toLocaleString(lang, { maximumFractionDigits: 1 });
        const duration = Math.floor(minutes / 60) + " h" + (minutes % 60 ? " " + minutes % 60 + " min" : "");
        return (
          <a key={key} href={`/${lang}/map?${drive.intent}`}>
            <strong>{copy[key]}</strong>
            <span>{km} km · ≈ {duration}</span>
            <span>{copy.open} <span aria-hidden="true">→</span></span>
          </a>
        );
      })}
    </section>
  );
}

export function MapQuestions({ lang }: Props) {
  const copy = planning[lang];
  return (
    <section className="ky-questions" id="faq" aria-labelledby="ky-questions-title">
      <h2 id="ky-questions-title">{copy.questions}</h2>
      <div>
        {copy.faq.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
        <div className="ky-actions">
          <a className="k360-text-link" href={`/${lang}/rent`}>{copy.rental} →</a>
          <a className="k360-text-link" href={`/${lang}/guides/kyrgyzstan-4x4-routes`}>{copy.roads} →</a>
          <a className="k360-text-link" href={`/${lang}/guides/kyrgyzstan-itinerary-7-or-10-days`}>{copy.itinerary} →</a>
        </div>
      </div>
    </section>
  );
}
