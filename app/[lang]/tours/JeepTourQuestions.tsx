import Link from "@/app/LocalizedLink";
import offers from "@/lib/travel/tour-offers.json";

const permit = [
  "Do I need a permit for Kel-Suu?",
  "Yes. Get in touch at least two weeks before departure so we can arrange a border permit for each traveller. Bring your original passport for the checkpoint on the way to Kok-Kyya.",
];

const english = {
  group: [
    [
      "Can I join the group on my own?",
      "Yes. Choose a departure and request one seat. We run the trip with at least three guests in total. I’ll check the numbers for your dates and confirm availability before you pay a deposit.",
    ],
    [
      "What does the " + offers.group.en.amount + " cover?",
      "The price is per person for seven days. It covers six nights, 4×4 transport, fuel, a driver-guide, cultural stops and help with border permits. Allow extra for meals in town, airport transfers and any night in Bishkek before the trip.",
    ],
    [
      "Do I have to drive?",
      "You can ride with a local driver-guide the whole way. If you’d like to drive a rental 4×4, mention it when you enquire so we can discuss the arrangements. The seat price stays the same.",
    ],
    permit,
    [
      "How much walking is there on day four?",
      "From camp in Kok-Kyya, it’s about 5 km each way to Kel-Suu. You can also ask about a horse or a local truck. Both cost extra, as does a boat ride on the lake if the weather and water level allow.",
    ],
    [
      "Will we cross Tosor Pass in September?",
      "That depends on the road and weather. We set aside day five for the drive from Naryn to the south shore of Issyk-Kul. We’ll check conditions and agree on the route with the group before we leave Naryn.",
    ],
  ],
  individual: [
    [
      "Can I choose the dates and change the route?",
      "Yes. I run this trip from May to August for solo travellers, couples and private groups. Tell me your dates and which walks matter most to you. We can adjust the stops and overnight stays around the time you have.",
    ],
    [
      "Is the six-day estimate per person or for two?",
      "Each total is for two people travelling together. Both budgets allow for five nights, six days of meals and two permits. The guided estimate includes a driver-guide and fuel. The self-drive estimate covers rental and fuel, with a refundable deposit due separately.",
    ],
    [
      "Where do we sleep on the five nights?",
      "We start in a lakeside yurt at Song-Kul. For the second night in Kok-Kyya you can ask for a yurt or a simple room at camp. We then spend one night each in Naryn, Tosor and Karakol. I arrange all five stays on the guided trip.",
    ],
    permit,
    [
      "Can I get to Kel-Suu without hiking the whole way?",
      "Yes. On day three we leave the jeep at camp. The walk across the plateau is about 5 km each way. If you’d prefer a horse or a local truck, tell me in advance so we can check costs and arrange the return journey.",
    ],
    [
      "Can I take a rental 4×4 over Tosor Pass?",
      "Ask the rental company to confirm that it allows this specific crossing. Day four involves steep, rocky tracks and calls for mountain driving experience. We only take the pass when conditions allow, even on a guided trip.",
    ],
  ],
};

const permitFr = [
  "Faut-il un permis pour le lac Kel-Suu ?",
  "Oui, le lac se trouve en zone frontalière. Contactez-moi au moins deux semaines avant le départ pour organiser les permis de chaque voyageur. Gardez l’original de votre passeport à portée de main pour le contrôle avant le camp de Kok-Kyya.",
];

const french = {
  group: [
    [
      "Je voyage en solo. Puis-je demander une seule place ?",
      "Oui. Choisissez une date et indiquez une personne dans votre demande. Le circuit part dès que le groupe compte trois voyageurs. Je vous confirme les disponibilités avant le versement de l’acompte.",
    ],
    [
      "Que comprend le tarif de " + offers.group.fr.amount + " par personne ?",
      "Il couvre les six nuits du programme, le transport en 4×4 avec chauffeur-guide, le carburant, les visites culturelles et l’aide aux démarches pour le permis. Prévoyez un budget supplémentaire pour les repas en ville, le transfert depuis l’aéroport et la nuit à Bichkek avant le départ.",
    ],
    [
      "Dois-je conduire le 4×4 ?",
      "Vous pouvez rester passager pendant les sept jours. Si vous souhaitez prendre le volant d’un 4×4 de location, précisez-le dans votre demande. Nous verrons ensemble comment l’organiser. Le prix par personne reste le même.",
    ],
    permitFr,
    [
      "Quelle distance faut-il parcourir à pied le quatrième jour ?",
      "Depuis le camp de Kok-Kyya, comptez environ 5 km à l’aller et autant au retour. Vous pouvez aussi réserver un cheval ou une place dans un camion tout-terrain. Ces options et la balade en bateau sont en supplément. La sortie sur le lac dépend de la météo et du niveau de l’eau.",
    ],
    [
      "Le col de Tosor est-il accessible en septembre ?",
      "Tout dépend de la météo et de l’état de la piste. Nous consacrons le cinquième jour à la traversée entre Naryn et la rive sud de l’Issyk-Koul. Avant de quitter Naryn, nous vérifions les conditions et décidons du trajet avec le groupe.",
    ],
  ],
  individual: [
    [
      "Puis-je choisir mes dates et adapter les étapes ?",
      "Oui. De mai à août, je vous accompagne en solo, en couple ou avec vos proches. Indiquez-moi vos dates et les balades qui vous font envie. Nous choisirons ensemble les étapes où prendre le temps de marcher et les lieux où dormir.",
    ],
    [
      "Le budget indiqué correspond-il à une ou deux personnes ?",
      "Chaque estimation donne le total pour deux voyageurs sur six jours. Les deux budgets comprennent cinq nuits, les repas et deux permis. Avec un guide, le transport inclut ses services et le carburant. En autonomie, le calcul inclut la location et le carburant. La caution remboursable est à prévoir en plus.",
    ],
    [
      "Où passe-t-on les cinq nuits du circuit ?",
      "La première nuit se passe sous la yourte au bord du Son-Koul. À Kok-Kyya, vous pouvez choisir une yourte ou une chambre simple au camp. Nous passons ensuite une nuit à Naryn, une à Tosor et une à Karakol. Si vous partez avec moi, je réserve les cinq hébergements.",
    ],
    permitFr,
    [
      "Peut-on rejoindre Kel-Suu sans faire tout le trajet à pied ?",
      "Le troisième jour, nous laissons le 4×4 au camp. Le sentier traverse le plateau sur environ 5 km dans chaque sens. Si vous préférez y aller à cheval ou en camion tout-terrain, prévenez-moi pour que je vérifie les tarifs et les possibilités de retour. Ces options sont en supplément.",
    ],
    [
      "Puis-je franchir le col de Tosor avec un 4×4 de location ?",
      "Demandez au loueur si votre contrat autorise cette piste. Le quatrième jour, les pentes raides et les passages rocheux demandent de l’expérience en conduite tout-terrain. Même avec un chauffeur-guide, nous n’empruntons le col que si les conditions le permettent.",
    ],
  ],
} satisfies typeof english;

export default function JeepTourQuestions({ tour, lang }: { tour: keyof typeof english; lang: "en" | "fr" }) {
  const group = tour === "group";
  const fr = lang === "fr";
  const questions = fr ? french : english;
  const heading = group
    ? (fr ? "Rejoindre le groupe" : "Joining a group")
    : (fr ? "Préparer votre circuit privé" : "Planning a private tour");
  return (
    <section className="k360-container gt-section jeep-faq" id="faq" aria-labelledby="jeep-faq-title">
      <div>
        <p className="k360-kicker">{fr ? "Avant de réserver" : "Before you book"}</p>
        <h2 id="jeep-faq-title">{heading}</h2>
      </div>
      <div className="jeep-faq-list">
        {questions[tour].map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
      <div className="jeep-faq-links">
        <Link href="/guides/kel-suu-kok-kiya">{fr ? "Permis et randonnée jusqu’au lac Kel-Suu" : "Kel-Suu permits and the walk from camp"} →</Link>
        {group ? <>
          <Link href="/guides/song-kul-lake">{fr ? "Dormir sous la yourte au Son-Koul" : "A night in a yurt at Song-Kul"} →</Link>
          <Link href="/tours/individual">{fr ? "Choisir ses dates pour un circuit privé de 6 jours" : "Prefer your own dates? See the 6-day private tour"} →</Link>
        </> : <>
          <Link href="/guides/kyrgyzstan-self-drive-or-guided">{fr ? "Conduire soi-même ou partir avec un guide ?" : "Self-drive or hire a guide?"} →</Link>
          <Link href="/tours/group">{fr ? "Rejoindre le circuit de 7 jours en groupe" : "Travelling solo? See the 7-day group tour"} →</Link>
        </>}
        {fr && <Link href={"/map?tour=" + tour} prefetch={false}>Ouvrir le circuit dans KyrgyzMap · GPX avec Premium →</Link>}
      </div>
    </section>
  );
}
