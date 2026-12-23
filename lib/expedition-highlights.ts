// The same ordered places label the English summer tour stages and the itinerary in JSON-LD.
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

export function expeditionForPath(path: string) {
  for (const key of Object.keys(expeditions) as ExpeditionSlug[]) {
    const trip = expeditions[key];
    const tourPath = "/tours/" + key;
    const journalPath = "/journeys/" + trip.journey;
    if (path === journalPath || path === tourPath) {
      return { trip, tourPath, journalPath, journal: path === journalPath };
    }
  }
}
