import type { TravelGuide } from "./travel-guides";

const lakeshore = { src: "/field/issyk-kul-evening.webp", position: "50% 72%" };
const overnightStop = "/map?place=kochkor";

export const summerYurtGuide: TravelGuide = {
  slug: "song-kul-yurt-packing-list",
  packingList: true,
  published: "2026-12-23",
  updated: "2026-12-23",
  image: "/field/song-kul-yurts-poster.webp",
  imagePosition: "50% 49%",
  map: "/map?stops=bokonbaevo,kochkor,kalmak-ashuu-pass,sonkol",
  related: "/guides/song-kul-lake",
  sources: [
    { label: "Ak-Sai Travel · Son-Kul Yurt Camp", href: "https://ak-sai.com/camps/yurt-camps/son-kul-yurt-camp/" },
    { label: "ASHU Travel · FAQ", href: "https://ashu-travel.com/en/attention/" },
  ],
  inquiry: {
    ru: {
      label: "Подобрать юрту с Эмилем",
      context: "Летом 2027 года хотим после Иссык-Куля переночевать в юрте на Сон-Куле. Помогите подобрать лагерь на наши даты и уточнить, что там дают для сна и что привезти с собой.",
    },
    en: {
      label: "Ask Emil to help choose a yurt",
      context: "We’d like to stay in a yurt at Song-Kul after visiting Issyk-Kul in summer 2027. Could you suggest a camp for our dates and help us check what bedding is provided and what to bring?",
    },
    fr: {
      label: "Choisir une yourte avec Emil",
      context: "Après l’Issyk-Koul, nous aimerions passer une nuit en yourte au Son-Koul à l’été 2027. Pouvez-vous nous conseiller un camp pour nos dates et vérifier quelle literie est fournie et ce qu’il faut apporter ?",
    },
    it: {
      label: "Chiedi a Emil di consigliarti una yurta",
      context: "Dopo la tappa sul lago Issyk-Kul vorremmo dormire in yurta al Song-Kul nell’estate 2027. Ci aiuti a scegliere un campo per le nostre date e a verificare cosa troveremo per la notte e cosa portare?",
    },
  },
  ru: {
    title: "Что взять на ночь в юрте на Сон-Куле летом",
    category: "Ночёвка в горах",
    description: "Список вещей для первой ночи на Сон-Куле летом 2027 года. Как решить, брать ли спальник, где зарядить телефон и что спросить у хозяев до выезда с Иссык-Куля.",
    alt: "Между двумя белыми юртами видно, как солнце садится за Сон-Кулем",
    lead: "На берегу Иссык-Куля после купания трудно представить, что завтра к ужину захочется надеть шапку. А на Сон-Куле, на высоте 3 016 м, даже летом под утро бывает около нуля. Если собираетесь сюда летом 2027 года, я бы ещё у воды сложил вещи на одну ночь в небольшой рюкзак.",
    tableTitle: "Что положить в рюкзак",
    rows: [
      ["На прогулку до ужина", "Флиску, тёплую куртку, ветровку от дождя, шапку и закрытую обувь."],
      ["На ночь", "Сухое термобельё и пару тёплых носков только для сна."],
      ["Для умывания", "Зубную щётку, пасту и небольшое быстросохнущее полотенце."],
      ["В наружный карман", "Налобный фонарь, заряженный пауэрбанк и подходящий к телефону кабель."],
      ["После ответа из лагеря", "Спальник, если постель не входит в бронь или вам нужно дополнительное тепло."],
    ],
    sections: [
      {
        heading: "Что оставить под рукой после пляжа",
        photo: {
          ...lakeshore,
          alt: "Оранжевый закат отражается в волнах Иссык-Куля",
          caption: "В последний вечер на Иссык-Куле разложите вещи для пляжа и для сна по разным пакетам.",
        },
        paragraphs: [
          "Влажное полотенце и купальные вещи я убираю отдельно. Термобельё с носками складываю в непромокаемый пакет. Если по дороге попадём под дождь, в юрте будет во что переодеться.",
          "Куртку оставьте рядом с собой в машине. На перевале Калмак-Ашуу вы наверняка захотите выйти на пару минут ради фотографии. Искать в этот момент свой чемодан под сумками всей группы неудобно.",
        ],
      },
      {
        heading: "Нужен ли свой спальник",
        paragraphs: [
          "Сначала узнайте, что приготовят для каждого гостя. Например, Ak-Sai указывает в описании своего лагеря кровати, бельё, подушки и одеяла или спальники. Если хозяева подтвердили, что тёплая постель будет у каждого и вам этого достаточно, свой спальник можно оставить дома.",
          "Если вы быстро мёрзнете, спросите, до какого часа топят печь. В юртах, где останавливаются группы ASHU Travel, печь разжигают к ночи, а к утру она остывает. Дополнительных одеял там может не оказаться. В таком случае я бы взял свой спальник или заранее договорился об аренде.",
        ],
      },
      {
        heading: "Где зарядить телефон и как найти юрту в темноте",
        paragraphs: [
          "У Ak-Sai в юртах есть розетки. ASHU Travel предупреждает, что на их маршруте зарядить телефон можно в общей столовой и места у розетки может не хватить. Перед выездом зарядите и телефон, и пауэрбанк.",
          "Засветло пройдите от юрты до туалета и обратно, если он на улице. На обратном пути посмотрите, чем ваша юрта отличается от соседних. Перед сном положите фонарь в ботинок у входа. Так вы и в темноте будете знать, где его искать.",
        ],
      },
      {
        heading: "Что написать хозяевам перед поездкой",
        paragraphs: [
          "«Здравствуйте! Мы приедем [дата], нас [число гостей]. Что будет на каждом спальном месте? Нужны ли свои спальники? До какого часа в юрте тепло? Где и когда можно зарядить телефон? Пришлите, пожалуйста, точку лагеря и время ужина».",
          "Если едете сами с южного берега через Боконбаево, сохраните ответ и точку лагеря на телефоне. В Кочкоре ещё раз уточните проезд через перевал. Если дорогу закрыли, можно переночевать в гостевом доме в Кочкоре и утром связаться с хозяевами.",
          "В поездке с гидом отправьте эти вопросы ему. Заодно уточните, где вы получите багаж, если от машины к юртам нужно идти пешком. Так вы будете знать, что взять в маленький рюкзак ещё до посадки.",
        ],
        map: overnightStop,
        mapLabel: "Посмотреть Кочкор на карте",
      },
    ],
    tip: "Если хотите выйти на рассвете, положите шапку и куртку рядом с постелью с вечера. Так вы успеете к первому свету и не разбудите соседей шуршанием пакетов.",
    mapLabel: "Из Боконбаево на Сон-Куль",
    relatedLabel: "Как выбрать подъезд и лагерь на Сон-Куле",
  },
  en: {
    title: "What to pack for a summer night in a yurt at Song-Kul",
    category: "Mountain stays",
    description: "Packing for a yurt stay at Song-Kul in summer 2027? Find out when to bring a sleeping bag and what to ask your hosts about heating and charging your phone.",
    alt: "The sun setting over Song-Kul between two white yurts",
    lead: "After a swim in Issyk-Kul, it’s hard to imagine pulling on a woolly hat for dinner the next day. Up at Song-Kul, at 3,016 metres, temperatures can drop close to freezing by dawn even in summer. If you’re making the trip in summer 2027, I’d pack a small overnight bag while you’re still down by the water.",
    tableTitle: "My overnight packing list",
    rows: [
      ["For a walk before dinner", "A fleece, warm jacket, waterproof shell, warm hat and closed shoes."],
      ["For bed", "Dry thermal layers and a pair of warm socks just for sleeping."],
      ["To wash up", "Toothbrush, toothpaste and a small quick-drying towel."],
      ["In an outside pocket", "A head torch, a fully charged power bank and the right cable for your phone."],
      ["Once the camp replies", "A sleeping bag if bedding isn’t included or you need extra warmth."],
    ],
    sections: [
      {
        heading: "What to keep within reach after a day at the beach",
        photo: {
          ...lakeshore,
          alt: "An orange sunset reflected in the ripples on Issyk-Kul",
          caption: "On your last evening at Issyk-Kul, pack your beach gear and night clothes separately.",
        },
        paragraphs: [
          "I put damp swimwear and the beach towel in their own bag. My thermals and socks go in a dry bag. That way, even if we get caught in the rain on the way up, I have a dry change of clothes for the yurt.",
          "Keep your jacket beside you in the car. When you stop for a photo on Kalmak-Ashuu Pass, the last thing you’ll want to do is dig through everyone’s luggage to find it.",
        ],
      },
      {
        heading: "Do you need a sleeping bag at Song-Kul?",
        paragraphs: [
          "Ask what’s provided for each guest. Ak-Sai lists beds, sheets, pillows and blankets or sleeping bags at its camp. If your hosts confirm warm bedding for everyone and that’s enough for you, you can leave your sleeping bag at home.",
          "If you sleep cold, ask how long the stove stays warm. In the yurts used by ASHU Travel, staff light it at bedtime and the fire dies down overnight. Spare blankets may be hard to come by. In that case, I’d bring a sleeping bag or arrange to rent one in advance.",
        ],
      },
      {
        heading: "Charging your phone and finding your way back after dark",
        paragraphs: [
          "Ak-Sai has sockets in the yurts. ASHU Travel says the charging point on its trips is in the communal dining area and can be busy. Charge both your phone and your power bank before setting off.",
          "If the toilets are outside, walk there and back in daylight. On the way back, look for a detail that sets your yurt apart from its neighbours. Try tucking your head torch into a boot by the door before bed. You’ll know where to find it in the dark.",
        ],
      },
      {
        heading: "A message to send your hosts",
        paragraphs: [
          "“Hello! There are [number] of us arriving on [date]. What bedding is provided for each person? Should we bring sleeping bags? How long does the yurt stay warm? Where and when can we charge our phones? Could you send a map pin for the camp and let us know what time dinner is?”",
          "If you’re driving from the south shore via Bokonbaevo, save the reply and the camp pin on your phone. Check the pass with your hosts again in Kochkor. If it’s closed, you could spend the night at a guesthouse in town and check back in the morning.",
          "On a guided trip, send the questions to your guide. If the last stretch is on foot, ask where you’ll next have access to your main luggage. That helps you decide what goes in your daypack before you get into the car.",
        ],
        map: overnightStop,
        mapLabel: "Find Kochkor on the map",
      },
    ],
    tip: "Going out at sunrise? Put your hat and jacket beside the bed the night before. You’ll catch the first light without waking everyone up by rummaging through bags.",
    mapLabel: "Bokonbaevo to Song-Kul by road",
    relatedLabel: "Choosing a route and camp at Song-Kul",
  },
  fr: {
    title: "Que mettre dans son sac pour une nuit en yourte au Son-Koul en été ?",
    category: "Nuit en montagne",
    description: "Votre première nuit en yourte au Son-Koul à l’été 2027. Quels vêtements emporter, quand prévoir un sac de couchage et où recharger son téléphone ?",
    alt: "Le soleil se couche sur le Son-Koul entre deux yourtes blanches",
    lead: "Après une baignade dans l’Issyk-Koul, difficile d’imaginer qu’on aura envie de mettre un bonnet pour aller dîner le lendemain. Au Son-Koul, à 3 016 m d’altitude, la température peut frôler zéro au petit matin, même en été. Si vous partez à l’été 2027, je vous conseille de préparer un petit sac pour la nuit dès la veille, au bord de l’Issyk-Koul.",
    tableTitle: "Dans mon sac pour une nuit",
    rows: [
      ["Pour la balade avant le dîner", "Une polaire, une veste chaude, un coupe-vent imperméable, un bonnet et des chaussures fermées."],
      ["Pour dormir", "Des sous-vêtements thermiques bien secs et une paire de chaussettes chaudes réservée à la nuit."],
      ["Pour la toilette", "Une brosse à dents, du dentifrice et une petite serviette qui sèche vite."],
      ["Dans la poche extérieure", "Une lampe frontale, une batterie externe chargée et le câble de votre téléphone."],
      ["Selon la réponse du camp", "Un sac de couchage si la literie n’est pas comprise ou si vous êtes frileux."],
    ],
    sections: [
      {
        heading: "Que garder à portée de main en quittant la plage ?",
        photo: {
          ...lakeshore,
          alt: "Reflets orangés du soleil couchant sur les vaguelettes de l’Issyk-Koul",
          caption: "Le dernier soir à l’Issyk-Koul, séparez vos affaires de plage de vos vêtements pour la nuit.",
        },
        paragraphs: [
          "Je range à part le maillot et la serviette de plage encore humides. Je glisse mes sous-vêtements thermiques et mes chaussettes dans un sac étanche. Même si la pluie nous surprend en chemin, j’ai de quoi me changer au sec en arrivant à la yourte.",
          "Gardez votre veste à côté de vous en voiture. Au col de Kalmak-Achou, vous aurez sans doute envie de descendre prendre une photo. Autant éviter de devoir sortir tous les bagages pour retrouver votre veste.",
        ],
      },
      {
        heading: "Faut-il emporter son sac de couchage au Son-Koul ?",
        paragraphs: [
          "Demandez ce qui est prévu pour chaque personne. Dans son camp, Ak-Sai annonce des lits avec draps, oreillers et couvertures ou sacs de couchage. Si vos hôtes confirment que chacun aura de quoi dormir au chaud et que cela vous suffit, vous pouvez laisser votre sac de couchage chez vous.",
          "Si vous êtes frileux, demandez jusqu’à quelle heure le poêle chauffe. Dans les yourtes où séjournent les groupes d’ASHU Travel, le personnel allume le feu au coucher et il s’éteint dans la nuit. Il n’y a pas toujours de couvertures en plus. Dans ce cas, j’emporterais un sac de couchage ou j’en réserverais un en location avant de partir.",
        ],
      },
      {
        heading: "Recharger son téléphone et retrouver sa yourte dans le noir",
        paragraphs: [
          "Chez Ak-Sai, les yourtes disposent de prises. ASHU Travel précise que sur ses circuits, les prises de la salle à manger commune sont parfois toutes occupées. Pensez à recharger votre téléphone et votre batterie externe avant de prendre la route.",
          "Si les toilettes sont dehors, faites l’aller-retour de jour. Au retour, repérez un détail qui distingue votre yourte de celles d’à côté. Le soir, glissez votre frontale dans une de vos chaussures à l’entrée. Vous la retrouverez même dans le noir.",
        ],
      },
      {
        heading: "Un message à envoyer à vos hôtes",
        paragraphs: [
          "« Bonjour ! Nous serons [nombre] et nous arriverons le [date]. Quelle literie est prévue pour chacun ? Faut-il apporter nos sacs de couchage ? Jusqu’à quelle heure fait-il chaud dans la yourte ? Où et quand peut-on recharger nos téléphones ? Pourriez-vous nous envoyer la position du camp et nous préciser l’heure du dîner ? »",
          "Si vous conduisez depuis la rive sud en passant par Bokonbaïevo, enregistrez la réponse et la position du camp sur votre téléphone. À Kotchkor, demandez à vos hôtes si le col est toujours praticable. S’il est fermé, vous pouvez passer la nuit dans une maison d’hôtes à Kotchkor et rappeler le matin.",
          "Si vous voyagez avec un guide, adressez-lui ces questions. Si la dernière partie du trajet se fait à pied, demandez-lui où vous retrouverez vos bagages. Vous saurez quoi mettre dans votre petit sac avant de monter en voiture.",
        ],
        map: overnightStop,
        mapLabel: "Voir Kotchkor sur la carte",
      },
    ],
    tip: "Vous comptez sortir au lever du soleil ? Posez votre bonnet et votre veste près du lit la veille. Vous profiterez des premières lueurs du jour sans réveiller vos voisins en fouillant dans vos sacs.",
    mapLabel: "De Bokonbaïevo au Son-Koul",
    relatedLabel: "Choisir sa route et son camp au Son-Koul",
  },
  it: {
    title: "Cosa portare per una notte in yurta al Song-Kul in estate",
    category: "Dormire in montagna",
    description: "Cosa mettere nello zaino per dormire in yurta al Song-Kul nell’estate 2027. Quando serve il sacco a pelo, dove ricaricare il telefono e cosa chiedere al campo.",
    alt: "Il sole tramonta sul lago Song-Kul tra due yurte bianche",
    lead: "Dopo un bagno nell’Issyk-Kul è difficile immaginare di aver voglia di mettersi il berretto per andare a cena la sera dopo. Al Song-Kul, a 3.016 metri di quota, verso l’alba la temperatura può sfiorare lo zero anche in estate. Se programmi il viaggio per l’estate 2027, ti consiglio di preparare lo zaino per la notte già la sera prima, sulle rive dell’Issyk-Kul.",
    tableTitle: "Cosa metto nello zaino per una notte",
    rows: [
      ["Per una passeggiata prima di cena", "Un pile, una giacca calda, un guscio impermeabile, un berretto e scarpe chiuse."],
      ["Per dormire", "Intimo termico asciutto e un paio di calze calde da usare solo di notte."],
      ["Per lavarsi", "Spazzolino, dentifricio e un piccolo asciugamano ad asciugatura rapida."],
      ["Nella tasca esterna", "Una torcia frontale, un power bank carico e il cavo del telefono."],
      ["In base alla risposta del campo", "Un sacco a pelo se la biancheria da letto non è inclusa o se soffri il freddo."],
    ],
    sections: [
      {
        heading: "Cosa tenere a portata di mano quando lasci la spiaggia",
        photo: {
          ...lakeshore,
          alt: "I riflessi arancioni del tramonto sull’acqua increspata dell’Issyk-Kul",
          caption: "L’ultima sera all’Issyk-Kul, separa le cose da spiaggia dai vestiti per la notte.",
        },
        paragraphs: [
          "Metto da parte il costume e il telo da spiaggia ancora umidi. L’intimo termico e le calze vanno in una sacca impermeabile. Così, anche se lungo la strada ci sorprende la pioggia, in yurta ho un cambio asciutto.",
          "Tieni la giacca accanto a te in macchina. Al passo Kalmak-Ashuu ti verrà voglia di scendere per fare una foto. È il momento meno adatto per andare a cercarla sotto i bagagli di tutto il gruppo.",
        ],
      },
      {
        heading: "Serve il sacco a pelo al Song-Kul?",
        paragraphs: [
          "Chiedi cosa troverà ogni ospite sul proprio letto. Al campo di Ak-Sai, per esempio, sono previsti letti, lenzuola, cuscini e coperte o sacchi a pelo. Se chi ti ospita conferma che ognuno avrà il necessario per dormire al caldo e per te è sufficiente, puoi lasciare il sacco a pelo a casa.",
          "Se soffri il freddo, chiedi fino a che ora la stufa scalda la yurta. Nelle yurte dove pernottano i gruppi di ASHU Travel, il personale accende la stufa prima di andare a dormire e il fuoco si spegne durante la notte. Le coperte di scorta possono mancare. In questo caso porterei un sacco a pelo oppure ne prenoterei uno a noleggio.",
        ],
      },
      {
        heading: "Ricaricare il telefono e ritrovare la yurta al buio",
        paragraphs: [
          "Ak-Sai offre prese di corrente nelle yurte. ASHU Travel avverte che nelle sue tappe al lago le prese della sala da pranzo comune possono essere tutte occupate. Prima di partire, ricarica sia il telefono sia il power bank.",
          "Se i bagni sono all’esterno, fai il tragitto di andata e ritorno con la luce del giorno. Al ritorno cerca un dettaglio che distingua la tua yurta dalle altre. La sera infila la frontale in una scarpa all’ingresso, così la ritrovi anche al buio.",
        ],
      },
      {
        heading: "Un messaggio da inviare a chi ti ospita",
        paragraphs: [
          "«Buongiorno! Saremo in [numero di persone] e arriveremo il [data]. Cosa troveremo su ciascun letto? Dobbiamo portare i sacchi a pelo? Fino a che ora resta calda la yurta? Dove e quando possiamo ricaricare i telefoni? Potete mandarci la posizione del campo e dirci a che ora si cena?»",
          "Se guidi dalla riva sud passando per Bokonbaevo, salva sul telefono la risposta e la posizione del campo. A Kochkor, chiedi ancora una volta se il passo è transitabile. Se è chiuso, puoi pernottare in una pensione a Kochkor e risentire i gestori del campo la mattina dopo.",
          "Se viaggi con una guida, puoi fare a lei queste domande. Se l’ultimo tratto è a piedi, chiedi anche dove ritroverai il bagaglio principale. Saprai così cosa tenere nello zaino prima di salire in macchina.",
        ],
        map: overnightStop,
        mapLabel: "Vedi Kochkor sulla mappa",
      },
    ],
    tip: "Vuoi uscire all’alba? Lascia il berretto e la giacca accanto al letto la sera prima. Potrai goderti la prima luce del giorno senza svegliare gli altri frugando nei bagagli.",
    mapLabel: "Da Bokonbaevo al Song-Kul",
    relatedLabel: "Come scegliere la strada e il campo al Song-Kul",
  },
};
