// The same ordered places label the summer tour stages and the itinerary in JSON-LD.
export const expeditions = {
  "osh-to-bishkek": {
    journey: "12-days-kyrgyzstan",
    title: "12-Day Kyrgyzstan Jeep Tour from Osh to Bishkek",
    description: "Plan a private 12-day jeep tour in Kyrgyzstan. See the route from Osh to Bishkek, 11 overnight stays, a full day at Kel-Suu and the estimate for your group.",
    storyTitle: "12 Days in Kyrgyzstan from Osh to Bishkek",
    storyDescription: "Follow Daniel and Emil’s road trip through Kyrgyzstan. See where they camped at Sary-Chelek and why they spent two nights near Kel-Suu, with a daily map.",
    stages: [
      ["Osh", "Sary-Chelek", "Kara-Alma"],
      ["Song-Kul", "Tash Rabat", "Kok-Kiya"],
      ["Kel-Suu", "Karakol", "Jeti-Oguz"],
      ["Enilchek", "Issyk-Kul", "Bishkek"],
    ],
    questions: [
      ["How much of the trip is spent driving?", "The main drive is about 2,700 km. The longest stretch is day 8, about 540 km from the Kel-Suu area to Karakol via Naryn. We stay in Karakol for two nights, so the next day is a much shorter outing to Jeti-Oguz."],
      ["Can I get to Kel-Suu without hiking the whole way?", "We leave the 4×4 at our yurt camp in Kok-Kiya. You can walk or ask me to arrange horses for day 7. Staying a second night at camp gives us the day for the lake. A boat ride depends on the weather and water level."],
      ["Where do we sleep in the mountains?", "The second night is in a tent at Sary-Chelek. We plan yurt stays at Song-Kul, near Tash Rabat and in Kok-Kiya. Tell me how comfortable you are with camping when you ask for a quote."],
    ],
  },
  "central-asia-25-days": {
    journey: "25-days-central-asia",
    title: "25-Day Private Central Asia Tour in 4 Countries",
    description: "Travel from Tashkent to Almaty through Uzbekistan, Tajikistan, Kyrgyzstan and Kazakhstan. See the daily route and a private tour estimate for up to four.",
    storyTitle: "25 Days in Central Asia from Tashkent to Almaty",
    storyDescription: "Emil’s four-country road trip with a family of four. Follow the day-by-day map from Tashkent to the Seven Lakes, Samarkand, Kyrgyzstan and Almaty.",
    stages: [
      ["Tashkent", "Seven Lakes", "Samarkand"],
      ["Bukhara", "Khiva", "Muynak", "Tashkent"],
      ["Osh", "Song-Kul", "Kel-Suu"],
      ["Issyk-Kul", "Karakol", "Altyn-Arashan"],
      ["Saty", "Charyn Canyon", "Almaty"],
    ],
    questions: [
      ["Which countries do we visit, and in what order?", "We start in Uzbekistan, cross into Tajikistan for the Fann Mountains and return to Uzbekistan for Samarkand, Bukhara and Khiva. From Tashkent we continue to Osh in Kyrgyzstan, then cross into Kazakhstan for the last four days."],
      ["How long are the driving days?", "The longest planned drive is about 700 km from Nukus to Navoi on day 9. The next day covers about 570 km to Tashkent. If you prefer shorter drives, tell me before you book flights so we can discuss extra time or a different route."],
      ["How much walking is involved at Kel-Suu?", "We plan a day trip from Naryn on day 15. From the yurt camps it’s about 5 km on foot to the lake and another 5 km back. The outing depends on the road and weather. We spend both nights in Naryn."],
      ["Why keep a day free in Almaty?", "Day 24 gives us room for delays on the mountain roads. If we arrive on schedule, we can explore Almaty before the airport transfer on day 25."],
    ],
  },
} as const;

export type ExpeditionSlug = keyof typeof expeditions;

type LocalText = {
  title: string;
  description: string;
  storyTitle: string;
  storyDescription: string;
  stages: readonly (readonly string[])[];
  questions: readonly (readonly [string, string])[];
};

export const expeditionEditions = {
  en: expeditions,
  fr: {
    "osh-to-bishkek": {
      title: "Circuit privé de 12 jours au Kirghizistan en 4×4",
      description: "D’Osh à Bichkek avec Emil, dormez sous la tente à Sary-Chelek et passez une journée à Kel-Suu. Carte, 11 nuits et budget pour votre groupe.",
      storyTitle: "12 jours au Kirghizistan, d’Osh à Bichkek",
      storyDescription: "Daniel rêvait de camper au bord d’un lac. Je raconte notre périple de Sary-Chelek à Kel-Suu, avec les photos et la carte de nos 12 étapes.",
      stages: [
        ["Osh", "Sary-Chelek", "Kara-Alma"],
        ["Son-Koul", "Tach Rabat", "Kok-Kiya"],
        ["Kel-Suu", "Karakol", "Jeti-Oguz"],
        ["Enilchek", "Issyk-Koul", "Bichkek"],
      ],
      questions: [
        ["Quelle est la plus longue journée de route ?", "Le huitième jour, nous parcourons environ 540 km de la vallée de Kok-Kiya à Karakol, en passant par Naryn. Nous dormons deux nuits à Karakol. Le lendemain, nous partons pour une courte excursion dans les gorges de Jeti-Oguz."],
        ["Peut-on rejoindre le lac Kel-Suu à cheval ?", "Oui, je peux organiser la balade au départ du camp de yourtes de Kok-Kiya. Nous y laissons le 4×4 et continuons à pied ou à cheval. Avec deux nuits au camp, nous avons toute la septième journée pour le lac. La sortie en bateau dépend du temps et du niveau de l’eau."],
        ["Combien de nuits passe-t-on sous la tente ?", "Une seule, la deuxième, au bord du lac Sary-Chelek. Nous prévoyons aussi des nuits sous la yourte à Son-Koul, près de Tach Rabat et dans la vallée de Kok-Kiya. Si vous hésitez à camper, parlons-en au moment du devis."],
      ],
    },
    "central-asia-25-days": {
      title: "Asie centrale en 25 jours – circuit privé dans 4 pays",
      description: "De Tachkent à Almaty par l’Ouzbékistan, le Tadjikistan, le Kirghizistan et le Kazakhstan. Itinéraire jour par jour et tarif pour une à quatre personnes.",
      storyTitle: "25 jours en Asie centrale, de Tachkent à Almaty",
      storyDescription: "Des Sept Lacs à Samarcande, puis jusqu’à Almaty, j’ai accompagné une famille à travers quatre pays. Retrouvez notre carnet de route, nos photos et la carte.",
      stages: [
        ["Tachkent", "Sept Lacs", "Samarcande"],
        ["Boukhara", "Khiva", "Mouynak", "Tachkent"],
        ["Osh", "Son-Koul", "Kel-Suu"],
        ["Issyk-Koul", "Karakol", "Altyn-Arashan"],
        ["Saty", "Canyon de Charyn", "Almaty"],
      ],
      questions: [
        ["Dans quel ordre visite-t-on les quatre pays ?", "Nous partons de Tachkent, en Ouzbékistan, et passons au Tadjikistan pour les monts Fan. De retour en Ouzbékistan, nous visitons Samarcande, Boukhara et Khiva. Nous rejoignons ensuite Osh, au Kirghizistan, et passons les quatre derniers jours au Kazakhstan."],
        ["Peut-on raccourcir les longues étapes ?", "Le neuvième jour, il y a environ 700 km entre Noukous et Navoï. Le lendemain, il reste près de 570 km jusqu’à Tachkent. Avant de réserver vos vols, nous pouvons voir ensemble s’il vaut mieux ajouter une journée ou modifier le trajet."],
        ["Combien de temps faut-il prévoir pour Kel-Suu ?", "Nous consacrons le quinzième jour au lac, entre deux nuits à Naryn. Depuis le camp de yourtes, comptez environ 5 km de marche à l’aller et autant au retour. La sortie dépend de la météo et de l’état de la piste."],
        ["Pourquoi garder une journée libre à Almaty ?", "Le jour 24 nous laisse une marge en cas de retard sur les routes de montagne. Si tout se passe comme prévu, nous en profitons pour visiter Almaty avant le transfert à l’aéroport le lendemain."],
      ],
    },
  },
  it: {
    "osh-to-bishkek": {
      title: "Kirghizistan in 4×4 – tour privato di 12 giorni",
      description: "Da Osh a Bishkek con Emil, tra i laghi Sary-Chelek, Song-Kul e Kel-Suu. Consulta la mappa, le tappe, gli 11 pernottamenti e il costo per il gruppo.",
      storyTitle: "12 giorni in Kirghizistan, da Osh a Bishkek",
      storyDescription: "Daniel voleva dormire in riva a un lago. Nel diario del nostro viaggio trovi la notte in tenda a Sary-Chelek, le due notti a Kok-Kiya e la mappa delle tappe.",
      stages: [
        ["Osh", "Sary-Chelek", "Kara-Alma"],
        ["Song-Kul", "Tash Rabat", "Kok-Kiya"],
        ["Kel-Suu", "Karakol", "Jeti-Oguz"],
        ["Enilchek", "Issyk-Kul", "Bishkek"],
      ],
      questions: [
        ["Qual è la tappa più lunga in fuoristrada?", "L’ottavo giorno percorriamo circa 540 km dalla valle di Kok-Kiya a Karakol, passando per Naryn. A Karakol ci fermiamo due notti, così il giorno dopo abbiamo solo un breve tragitto per raggiungere la gola di Jeti-Oguz."],
        ["Si può raggiungere il lago Kel-Suu a cavallo?", "Sì, posso organizzare la cavalcata dal campo di yurte di Kok-Kiya. Qui lasciamo il fuoristrada e proseguiamo a piedi o a cavallo. Le due notti al campo ci permettono di dedicare tutto il settimo giorno al lago. La gita in barca dipende dal meteo e dal livello dell’acqua."],
        ["Quante notti si dorme in tenda?", "Una sola, la seconda, sulle rive del lago Sary-Chelek. Sono previsti anche pernottamenti in yurta a Song-Kul, vicino a Tash Rabat e nella valle di Kok-Kiya. Se avete dubbi sul campeggio, possiamo parlarne quando mi chiedete il preventivo."],
      ],
    },
    "central-asia-25-days": {
      title: "Asia centrale in 25 giorni – tour privato di 4 Paesi",
      description: "Da Tashkent ad Almaty attraverso Uzbekistan, Tagikistan, Kirghizistan e Kazakistan. Programma giorno per giorno e costo per un gruppo fino a quattro persone.",
      storyTitle: "25 giorni in Asia centrale, da Tashkent ad Almaty",
      storyDescription: "Ho accompagnato una famiglia dai Sette Laghi a Samarcanda e sulle montagne del Kirghizistan. Il diario di 25 giorni in quattro Paesi, con foto e mappa.",
      stages: [
        ["Tashkent", "Sette Laghi", "Samarcanda"],
        ["Bukhara", "Khiva", "Muynak", "Tashkent"],
        ["Osh", "Song-Kul", "Kel-Suu"],
        ["Issyk-Kul", "Karakol", "Altyn-Arashan"],
        ["Saty", "Canyon di Charyn", "Almaty"],
      ],
      questions: [
        ["In quale ordine si visitano i quattro Paesi?", "Partiamo da Tashkent, in Uzbekistan, e passiamo in Tagikistan per i monti Fann. Rientriamo in Uzbekistan per visitare Samarcanda, Bukhara e Khiva. Da Tashkent proseguiamo per Osh, in Kirghizistan, e trascorriamo gli ultimi quattro giorni in Kazakistan."],
        ["Si possono accorciare i trasferimenti più lunghi?", "Il nono giorno percorriamo circa 700 km da Nukus a Navoi. Il giorno dopo ci aspettano altri 570 km circa fino a Tashkent. Prima di prenotare i voli possiamo valutare insieme se aggiungere una giornata o cambiare percorso."],
        ["Quanto si cammina per arrivare a Kel-Suu?", "Il quindicesimo giorno partiamo da Naryn e rientriamo in città la sera. Dal campo di yurte al lago si cammina per circa 5 km all’andata e altrettanti al ritorno. L’escursione dipende dal meteo e dalle condizioni della pista."],
        ["Perché c’è un giorno libero ad Almaty?", "Il ventiquattresimo giorno ci lascia un margine in caso di ritardi sulle strade di montagna. Se arriviamo come previsto, possiamo visitare Almaty prima del trasferimento in aeroporto del giorno successivo."],
      ],
    },
  },
} as const satisfies Record<"en" | "fr" | "it", Record<ExpeditionSlug, LocalText>>;

export function expeditionForPath(path: string, locale: keyof typeof expeditionEditions = "en") {
  for (const key of Object.keys(expeditions) as ExpeditionSlug[]) {
    const trip = { ...expeditionEditions[locale][key], journey: expeditions[key].journey };
    const tourPath = "/tours/" + key;
    const journalPath = "/journeys/" + trip.journey;
    if (path === journalPath || path === tourPath) {
      return { trip, key, tourPath, journalPath, journal: path === journalPath };
    }
  }
}
