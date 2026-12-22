import Link from "@/app/LocalizedLink";
import offers from "@/lib/travel/tour-offers.json";

const permit = [
  "Do I need a permit for Kel-Suu?",
  "Yes. Get in touch at least two weeks before departure so we can arrange a border permit for each traveller. Bring your original passport for the checkpoint on the way to Kok-Kyya.",
];

const questions = {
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

export default function JeepTourQuestions({ tour }: { tour: keyof typeof questions }) {
  const group = tour === "group";
  return (
    <section className="k360-container gt-section jeep-faq" id="faq" aria-labelledby="jeep-faq-title">
      <div>
        <p className="k360-kicker">Before you book</p>
        <h2 id="jeep-faq-title">{group ? "Joining a group" : "Planning a private tour"}</h2>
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
        <Link href="/guides/kel-suu-kok-kiya">Kel-Suu permits and the walk from camp →</Link>
        {group ? <>
          <Link href="/guides/song-kul-lake">A night in a yurt at Song-Kul →</Link>
          <Link href="/tours/individual">Prefer your own dates? See the 6-day private tour →</Link>
        </> : <>
          <Link href="/guides/kyrgyzstan-self-drive-or-guided">Self-drive or hire a guide? →</Link>
          <Link href="/tours/group">Travelling solo? See the 7-day group tour →</Link>
        </>}
      </div>
    </section>
  );
}
