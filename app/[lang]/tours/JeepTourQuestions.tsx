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

const permitIt = [
  "Serve un permesso per il lago Kel-Suu?",
  "Sì, il lago si trova in una zona di frontiera. Scrivimi almeno due settimane prima della partenza per organizzare il permesso per ciascun viaggiatore. Al posto di controllo, prima del campo di Kok-Kyya, tieni a portata di mano il passaporto in originale.",
];

const italian = {
  group: [
    [
      "Viaggio da solo. Posso chiedere un posto?",
      "Sì, scegli la data che preferisci e indica una persona nel modulo. Partiamo quando il gruppo raggiunge almeno tre partecipanti. Prima di versare l’acconto, aspetta che ti confermi la disponibilità.",
    ],
    [
      "Cosa comprende la quota di " + offers.group.it.amount + " a persona?",
      "Sono inclusi i sei pernottamenti, i trasferimenti in 4×4 con autista-guida, il carburante, le visite culturali e l’assistenza per ottenere il permesso per Kel-Suu. I pasti in città, il trasferimento dall’aeroporto e l’eventuale notte a Bishkek prima del tour si pagano a parte.",
    ],
    [
      "Devo guidare il fuoristrada?",
      "Puoi viaggiare come passeggero per tutti e sette i giorni. Se preferisci guidare un 4×4 a noleggio, scrivilo nella richiesta. Ne parleremo insieme prima di confermare il viaggio. La quota a persona resta la stessa.",
    ],
    permitIt,
    [
      "Quanto si cammina il quarto giorno per arrivare a Kel-Suu?",
      "Dal campo di Kok-Kyya sono circa 5 km a piedi all’andata e altrettanti al ritorno. Puoi anche prenotare un cavallo o un passaggio su un camion fuoristrada. Entrambe le opzioni e il giro in barca sono a pagamento. La possibilità di uscire in barca dipende dal meteo e dal livello del lago.",
    ],
    [
      "A settembre si attraversa il passo di Tosor?",
      "Il quinto giorno scendiamo da Naryn verso la sponda sud dell’Issyk-Kul. Prima di partire verifichiamo il meteo e le condizioni della pista. Se il passo è impraticabile, concordiamo con il gruppo un percorso alternativo.",
    ],
  ],
  individual: [
    [
      "Posso scegliere le date e cambiare le tappe?",
      "Sì. Da maggio ad agosto puoi partire anche da solo, in coppia o con amici. Dimmi in quali giorni vuoi viaggiare e quanto ti piace camminare. Decideremo insieme dove fermarci più a lungo e dove pernottare.",
    ],
    [
      "Il costo indicato è per una o per due persone?",
      "Entrambe le stime sono per due persone e coprono sei giorni di viaggio, cinque notti, i pasti e due permessi. Con la guida il trasporto comprende il servizio dell’autista-guida e il carburante. In autonomia comprende il noleggio e il carburante. Al ritiro dell’auto occorre lasciare anche una cauzione rimborsabile.",
    ],
    [
      "Dove si dorme durante le cinque notti?",
      "La prima notte si dorme in una yurta sul lago Song-Kul. Al campo di Kok-Kyya puoi scegliere fra una yurta e una camera semplice. Passiamo poi una notte a Naryn, una a Tosor e una a Karakol. Se viaggi con me, mi occupo di tutte le prenotazioni.",
    ],
    permitIt,
    [
      "Si può raggiungere Kel-Suu senza fare tutta la strada a piedi?",
      "Il terzo giorno lasciamo il 4×4 al campo e attraversiamo l’altopiano a piedi per circa 5 km a tratta. Se preferisci andare a cavallo o in camion fuoristrada, avvisami in anticipo. Verificherò la disponibilità e il costo per l’andata e il ritorno. Queste opzioni si pagano a parte.",
    ],
    [
      "Posso attraversare il passo di Tosor con un 4×4 a noleggio?",
      "Prima di prenotare chiedi al noleggiatore di confermarti per iscritto che la pista è consentita. Il quarto giorno ci sono tratti ripidi e rocciosi che richiedono esperienza di guida fuoristrada. Anche con la guida attraversiamo il passo solo se le condizioni lo permettono.",
    ],
  ],
} satisfies typeof english;

const russianGroup = [
  ["Можно присоединиться одному?", "Да. Выберите дату и укажите одного участника. Для выезда нужно минимум три человека. Я проверю, сколько мест осталось и набралась ли группа, до внесения предоплаты."],
  ["Что входит в " + offers.group.ru.amount + " с человека?", "Шесть ночей по маршруту, внедорожник с водителем-гидом, топливо, культурная программа и помощь с пропуском. Встречу в аэропорту и ночь в Бишкеке перед стартом можно заказать отдельно. На еду в городских кафе заложите отдельный бюджет."],
  ["Обязательно ли вести машину?", "Можно всю поездку ехать пассажиром. Если хотите сами сесть за руль арендованного внедорожника, укажите это в заявке. Обсудим условия до бронирования. Цена места не меняется."],
  ["Когда оформлять пропуск на Кель-Суу?", "Свяжитесь со мной хотя бы за две недели до выезда, чтобы мы успели оформить пропуск для каждого участника. Для пограничного контроля возьмите с собой оригинал паспорта."],
  ["Сколько идти пешком до озера?", "На четвёртый день от лагеря в Кок-Кые до Кель-Суу около 5 км в одну сторону. Можно заранее попросить лошадь или место в грузовике. Эти варианты и прогулка на лодке оплачиваются отдельно. Выход на воду зависит от погоды и уровня озера."],
  ["Поедем ли мы через перевал Тосор в сентябре?", "Перед выездом из Нарына проверим погоду и состояние дороги. Если перевал закрыт, согласуем с группой другой путь к южному берегу Иссык-Куля."],
];

type JeepQuestionsProps =
  | { tour: "group"; lang: "ru" | "en" | "fr" | "it" }
  | { tour: "individual"; lang: "en" | "fr" | "it" };

export default function JeepTourQuestions({ tour, lang }: JeepQuestionsProps) {
  const group = tour === "group";
  const t = (en: string, fr: string, it: string, ru: string) => ({ en, fr, it, ru })[lang];
  const questions = lang === "ru" ? russianGroup : { en: english, fr: french, it: italian }[lang][tour];
  const heading = group
    ? t("Joining a group", "Rejoindre le groupe", "Unirsi al gruppo", "Как присоединиться к группе")
    : t("Planning a private tour", "Préparer votre circuit privé", "Organizzare il tour privato", "Индивидуальный тур");
  return (
    <section className="k360-container gt-section jeep-faq" id="faq" aria-labelledby="jeep-faq-title">
      <div>
        <p className="k360-kicker">{t("Before you book", "Avant de réserver", "Prima di prenotare", "До бронирования")}</p>
        <h2 id="jeep-faq-title">{heading}</h2>
      </div>
      <div className="jeep-faq-list">
        {questions.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
      <div className="jeep-faq-links">
        <Link href="/guides/kel-suu-kok-kiya">{t("Kel-Suu permits and the walk from camp", "Permis et randonnée jusqu’au lac Kel-Suu", "Permesso ed escursione al lago Kel-Suu", "Пропуск и пеший маршрут до Кель-Суу")} →</Link>
        {group ? <>
          <Link href="/guides/song-kul-lake">{t("A night in a yurt at Song-Kul", "Dormir sous la yourte au Son-Koul", "Una notte in yurta sul lago Song-Kul", "Ночёвка в юрте на Сон-Куле")} →</Link>
          <Link href="/tours/individual">{t("Prefer your own dates? See the 6-day private tour", "Choisir ses dates pour un circuit privé de 6 jours", "Scegli le date del tour privato di 6 giorni", "Индивидуальный тур на 6 дней в свои даты")} →</Link>
          <Link href="/guides/kyrgyzstan-self-drive-or-guided">{t("Compare a guided trip with driving yourself", "Comparer un circuit guidé et un voyage en autonomie", "Confronta viaggio con guida e in autonomia", "Сравнить поездку с гидом и за рулём")} →</Link>
        </> : <>
          <Link href="/guides/kyrgyzstan-self-drive-or-guided">{t("Self-drive or hire a guide?", "Conduire soi-même ou partir avec un guide ?", "Meglio guidare da soli o partire con una guida?", "За рулём или с гидом?")} →</Link>
          <Link href="/tours/group">{t("Travelling solo? See the 7-day group tour", "Rejoindre le circuit de 7 jours en groupe", "Unisciti al tour di gruppo di 7 giorni", "Групповой тур на семь дней")} →</Link>
        </>}
        {(lang === "fr" || lang === "it") && <Link href={"/map?tour=" + tour} prefetch={false}>
          {lang === "it" ? "Apri l’itinerario in KyrgyzMap · GPX con Premium" : "Ouvrir le circuit dans KyrgyzMap · GPX avec Premium"} →
        </Link>}
      </div>
    </section>
  );
}
