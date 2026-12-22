import type { Locale } from "./i18n";
import type { TravelGuide } from "./travel-guides";

type ArticleLink = [label: string, href: string];
type Scene = Pick<TravelGuide, "credit"> & {
  src: string;
  caption: string;
  position?: string;
};

export type Article = {
  alt: string;
  position?: string;
  companion?: { src: string; alt: string };
  action: string;
  contact: string;
  message?: string;
  guidebook: string;
  sections: {
    heading: string;
    paragraphs: string[];
    links?: ArticleLink[];
    scene?: Scene;
  }[];
  more: ArticleLink[];
  sources?: ArticleLink[];
};

export function experienceArticle(slug: string, lang: Locale, previewGuidebook = false): Article | undefined {
  const t = (ru: string, en: string, it = en) => lang === "it" ? it : lang === "ru" ? ru : en;

  if (slug === "mountains-hiking") return {
    alt: t("Река между еловыми склонами Алтын-Арашана", "A river winding through the forests of Altyn Arashan", "Un fiume che si snoda attraverso le foreste di Altyn Arashan"),
    action: t("Подобрать пеший маршрут", "Plan a hike", "Organizza un’escursione"),
    contact: t(
      "Сколько дней вы хотите идти и какой подъём для вас привычен? Я составлю маршрут или подскажу, с кем пойти в горы. У меня можно взять напрокат треккинговые палки, рюкзак и палатку. Напишите даты и количество человек.",
      "Tell me how many days you have and how much climbing you’re used to. I can plan a route or suggest a local trekking operator. I also rent out hiking poles, backpacks and tents. Send me your dates and group size.", "Dimmi quanti giorni hai e quanto ti sei abituato a salire. Posso pianificare un percorso o suggerire un operatore di trekking locale. Escludo anche pali da trekking, zaini e tende. Mandami le tue date e le dimensioni del gruppo.",
    ),
    message: t("поход в Кыргызстане и аренда снаряжения", "a hike in Kyrgyzstan and gear rental", "un'escursione in Kirghizistan e noleggio attrezzatura"),
    guidebook: previewGuidebook ? t(
      "В гайдбуке есть маршрут через Ала-Куль на четыре дня с местами для ночёвок и контактами водителей для заброски. Для тех, кто едет один, я собрал и недорогие групповые поездки из Бишкека на 2–4 дня.",
      "My guidebook includes a four-day trek via Ala-Kul, with overnight stops and contacts for trailhead transfers. If you’re travelling solo, you’ll also find affordable group trips from Bishkek lasting two to four days.", "La mia guida include un trekking di quattro giorni via Ala-Kul, con fermate di notte e contatti per i trasferimenti in pista. Se viaggi da solo, troverai anche viaggi di gruppo convenienti da Bishkek della durata di due a quattro giorni.",
    ) : t(
      "Если едете один, сравните стоимость отдельной машины с местом в сборной группе из Бишкека. В гайдбуке я собрал контакты организаторов недорогих поездок на 2–4 дня. Для следующего издания готовлю описания троп и контакты водителей для заброски.",
      "Travelling solo? Compare a private transfer with a seat on a shared trip from Bishkek. My guidebook lists operators running affordable two to four-day trips. I’m preparing trail notes and mountain transfer contacts for the next edition.", "Viaggiare da solo? Confronta un transfer privato con un posto a sedere in un viaggio condiviso da Bishkek. La mia guida elenca gli operatori che eseguono viaggi convenienti da due a quattro giorni. Sto preparando note di trail e contatti di trasferimento di montagna per la prossima edizione.",
    ),
    sections: [
      {
        heading: t("На день из Бишкека", "A day out of Bishkek", "Una giornata fuori Bishkek"),
        paragraphs: [
          t("Горы занимают около 94% территории Кыргызстана. Даже из столицы можно за один день выбраться к подножию Тянь-Шаня и вернуться к ужину.", "Mountains cover about 94% of Kyrgyzstan. Even from the capital, you can spend a day in the foothills of the Tian Shan and be back for dinner.", "Le montagne coprono circa il 94% del Kirghizistan. Anche dalla capitale, si può trascorrere una giornata ai piedi del Tian Shan e tornare a cena."),
          t("В Ала-Арче начните с тропы вдоль реки. Здесь легко выбрать, сколько идти. Заранее решите, во сколько повернёте обратно, и оставьте время на обед у воды. Подъём к водопаду Ак-Сай требует больше сил и времени.", "In Ala-Archa, take the riverside trail. Set a turnaround time and leave room for a picnic by the water. If you’d like more of a climb, allow extra time and energy for the path to Ak-Sai waterfall.", "A Ala-Archa, prendere la pista del fiume. Impostare un tempo di svolta e lasciare spazio per un picnic vicino all'acqua. Se volete più di una salita, permettete un tempo e un’energia extra per il sentiero verso la cascata Ak-Sai."),
        ],
        links: [[t("Ала-Арча на карте", "Ala-Archa on the map", "Ala-Archa sulla mappa"), "/map?place=alaarcha"]],
      },
      {
        heading: t("Четыре дня через озеро Ала-Куль", "Four days via Ala-Kul Lake", "Quattro giorni via Ala-Kul Lake"),
        paragraphs: [
          t("Из Каракольского ущелья тропа поднимается к лагерю «Сирота». Дальше идите к озеру Ала-Куль. С перевала видно сразу и бирюзовую воду, и ледник на дальнем берегу. На другой стороне спуск идёт по долине Кельдике в Алтын-Арашан. Здесь можно переночевать у горячих источников и утром спуститься в Ак-Суу.", "From Karakol Gorge the trail climbs to Sirota camp, then on to Ala-Kul. From the pass you can see both the turquoise lake and the glacier at its far end. Descend through the Keldike valley into Altyn Arashan. Spend a night near the hot springs and head down to Ak-Suu in the morning.", "Da Karakol Gorge il sentiero sale al campo Sirota, poi a Ala-Kul. Dal passo si può vedere sia il lago turchese che il ghiacciaio alla sua estremità. Scendere attraverso la valle Keldike in Altyn Arashan. Trascorrete una notte vicino alle sorgenti calde e dirigetevi verso Ak-Suu al mattino."),
          t("Можно идти и от Алтын-Арашана к озеру. С этой стороны вас ждёт крутой подъём на перевал. Я бы оставил время на акклиматизацию ещё до старта. Даже летом на высоте бывает снег. Узнайте в Караколе о состоянии тропы и при сомнениях идите с горным гидом.", "You can also approach the lake from Altyn Arashan, with a steep climb to the pass from that side. Allow time to acclimatise before setting out. Snow can linger into summer. Check trail conditions in Karakol and go with a mountain guide if unsure.", "Si può anche avvicinarsi al lago da Altyn Arashan, con una ripida salita al passo da quel lato. Lasciare il tempo di acclimatizzare prima di impostare. La neve può indugiare in estate. Controllare le condizioni del sentiero in Karakol e andare con una guida di montagna se non sicuro."),
        ],
        links: [[t("Как добраться до Алтын-Арашана", "Getting to Altyn Arashan", "Come arrivare a Altyn Arashan"), "/guides/altyn-arashan-from-karakol"]],
      },
      {
        heading: t("Как сократить подход и где ночевать", "Shortening the approach and finding a bed", "Ammortizzare l'approccio e trovare un letto"),
        paragraphs: [
          t("Из Каракола можно заказать заброску на УАЗе или ГАЗ-66 до второго моста в Каракольском ущелье либо в Алтын-Арашан. Это разные стороны перевала. Покажите водителю свой трек и договоритесь, где он встретит вас на обратном пути. К самому озеру идут пешком.", "From Karakol, book a UAZ or GAZ-66 to the second bridge in Karakol Gorge or into Altyn Arashan. These are opposite sides of the pass. Show the driver your track and agree on a pickup point for the return. The lake itself is reached on foot.", "Da Karakol, prenota un UAZ o GAZ-66 al secondo ponte in gola di Karakol o in Altyn Arashan. Questi sono lati opposti del passo. Mostra al conducente la tua traccia e accetta un punto di pick-up per il ritorno. Il lago stesso è raggiunto a piedi."),
          t("Летом на популярных тропах работают юрточные и палаточные лагеря. В «Сироте» можно заказать ночлег и еду. Уточните даты работы, наличие мест и ужин до выхода. На переход возьмите запас еды и воды.", "Seasonal yurt and tent camps open along popular trails in summer. Sirota offers accommodation and meals. Confirm opening dates, beds and dinner before you set off, and carry extra food and water for the crossing.", "I campi di yurt stagionali e di tenda si aprono lungo i sentieri più popolari in estate. Sirota offre alloggio e pasti. Confermare le date di apertura, i letti e la cena prima di partire e portare cibo e acqua extra per l'attraversamento."),
        ],
      },
      {
        heading: t("Карта, которая работает без связи", "A map that works offline", "Una mappa che funziona offline"),
        paragraphs: [
          t("Я пользуюсь MAPS.ME. Дома скачайте карту нужного района и отметьте начало тропы, лагерь и место встречи с водителем. Включите авиарежим и проверьте, что видите весь путь. Сверьте его со свежим треком и советами местного гида, особенно перед перевалом.", "I use MAPS.ME. Download the area in advance and save the trailhead, camp and pickup point. Switch to airplane mode to check that the whole route is visible. Cross-check the trail with a recent track and local advice, especially before a pass.", "Io uso MAPS.ME. Scaricate l'area in anticipo e salvate il sentiero, il campo e il punto di pick-up. Passare alla modalità aereo per verificare che l'intero percorso sia visibile. Controllare il sentiero con una pista recente e consigli locali, soprattutto prima di un passaggio."),
        ],
        links: [["MAPS.ME", "https://maps.me/app/"]],
      },
      {
        heading: t("Где купить или взять снаряжение", "Buying or renting gear", "Comprare o noleggiare attrezzatura"),
        paragraphs: [
          t("В Бишкеке я бы начал с трёх спортивных магазинов ниже. Отдельные товары Decathlon можно заказать через местного продавца. Уточните срок доставки до поездки. Если палатка, палки или рюкзак нужны на несколько дней, напишите мне в WhatsApp или Telegram об аренде.", "In Bishkek I’d start with the three outdoor shops below. A local retailer also takes orders for some Decathlon products. Check delivery times before travelling. If you only need a tent, poles or a pack for a few days, message me on WhatsApp or Telegram about renting them.", "A Bishkek inizierei con i tre negozi all'aperto qui sotto. Un rivenditore locale prende anche ordini per alcuni prodotti Decathlon. Controllare i tempi di consegna prima di viaggiare. Se hai bisogno di una tenda, pali o un pacco per qualche giorno, mandami su WhatsApp o Telegram per noleggiarli."),
        ],
        links: [
          ["Gergert Sport", "https://gergert.kg/tourism"],
          ["Sport Expert", "https://sportexpert.kg/catalog/turizm/"],
          [t("Тритон", "Triton", "Triton"), "https://triton.kg/vse-dlya-turizma"],
          [t("Decathlon под заказ", "Decathlon by special order", "Decathlon per ordine speciale"), "https://login.kg/decathlon-forclaz-mt100-8573829"],
          [t("Спросить об аренде", "Ask about rentals", "Chiedere di affitti"), "#contact-emil"],
        ],
      },
      {
        heading: t("Пик Ленина и Хан-Тенгри", "Lenin Peak and Khan Tengri", "Lenin Peak e Khan Tengri"),
        paragraphs: [
          t("Из Кыргызстана стартуют и альпинистские экспедиции. На пик Ленина выезжают из Оша через Ачык-Таш, а на Хан-Тенгри идут в том числе со стороны ледника Южный Иныльчек. Для восхождения нужны высотный опыт, акклиматизация, специальное снаряжение и отдельный план экспедиции.", "Kyrgyzstan is also a starting point for mountaineering expeditions. Teams heading to Lenin Peak travel from Osh via Achik-Tash. One approach to Khan Tengri is from the South Inylchek Glacier. These climbs require altitude experience, acclimatisation, technical equipment and a dedicated expedition plan.", "Il Kirghizistan è anche un punto di partenza per le spedizioni alpinistiche. Le squadre che si dirigeranno a Lenin Peak viaggiano da Osh via Achik-Tash. Un approccio al Khan Tengri è del ghiacciaio dell'Inylchek del Sud. Queste salite richiedono esperienza di altitudine, acclimatazione, attrezzature tecniche e un piano di spedizione dedicato."),
        ],
      },
    ],
    more: [[t("Другие пешие маршруты", "More hikes in Kyrgyzstan", "Altre escursioni in Kirghizistan"), "/guides/hiking-in-kyrgyzstan"]],
    sources: [
      [t("Горы Кыргызстана", "Kyrgyzstan’s mountains", "Le montagne del Kirghizistan"), "https://mountain.gov.kg/"],
      ["Destination Karakol", "https://destinationkarakol.com/what-to-do/trekking/"],
      ["CBT Karakol", "https://www.cbtkarakol.com/faq"],
    ],
  };

  if (slug === "horse-riding-nomadic-life") return {
    alt: t("Всадник едет вдоль замёрзшей реки в заснеженном ущелье", "A rider follows a frozen river through a snowy gorge", "Un cavaliere segue un fiume ghiacciato attraverso una gola innevata"),
    position: "72% 50%",
    action: t("Запланировать прогулку", "Plan a horse ride", "Pianifica un giro a cavallo"),
    contact: t("Напишите, когда приедете, кто в группе уже ездил верхом и сколько времени хотите провести в седле. Подберём лошадей, проводника и маршрут под ваш опыт.", "Tell me when you’re coming, who has ridden before and how long you’d like to spend in the saddle. We’ll match the horses, guide and trail to your experience.", "Dimmi quando vieni, che ha cavalcato prima e quanto tempo vorresti spendere in sella. Abbinamo ai cavalli, guida e sentiero per la vostra esperienza."),
    guidebook: previewGuidebook ? t(
      "Хотите освоиться в седле до поездки в горы? В гайдбуке я собрал четыре варианта занятий в Бишкеке и окрестностях. По контактам из книги можно напрямую договориться об уроке с тренером.",
      "Want to feel comfortable in the saddle before heading into the mountains? My guidebook lists four options for lessons in and around Bishkek, with contact details for riding schools and instructors.", "Vuoi sentirti a tuo agio in sella prima di andare in montagna? La mia guida elenca quattro opzioni per le lezioni a Bishkek e dintorni, con i dettagli di contatto per le scuole di guida e gli istruttori.",
    ) : t(
      "В гайдбуке можно подобрать маршрут и ночёвки рядом с горами. Для следующего издания я собираю контакты конных школ под Бишкеком и проводников для прогулок.",
      "Use my guidebook to plan your route and where to stay near the mountains. I’m collecting contacts for riding schools outside Bishkek and local trail guides for the next edition.", "Usa la mia guida per pianificare il tuo percorso e dove stare vicino alle montagne. Sto raccogliendo contatti per le scuole di guida al di fuori di Bishkek e guide locali per la prossima edizione.",
    ),
    sections: [
      {
        heading: t("Лошадь в кыргызской семье", "Horses in Kyrgyz families", "Cavalli in famiglie Kyrgyz"),
        paragraphs: [
          t("Когда семьи переходили с зимних стоянок на летние пастбища, лошади помогали перевозить вещи, собирать стада и навещать родных в соседней долине. От выносливости коня зависело, как пройдёт весь переход. Во многих семьях к нему и сегодня относятся как к другу.", "As families moved from winter settlements to summer pastures, horses carried belongings, helped herd livestock and made visits to relatives in the next valley possible. A whole journey depended on a horse’s stamina. For many families a horse is still a friend.", "Mentre le famiglie si spostavano dagli insediamenti invernali ai pascoli estivi, i cavalli portavano beni, aiutavano il bestiame e facevano visita ai parenti nella valle successiva possibile. Un intero viaggio dipendeva dalla resistenza di un cavallo. Per molte famiglie un cavallo è ancora un amico."),
          t("На джайлоо обратите внимание, как проводник подбирает седло, проверяет подпругу и даёт лошади отдохнуть. Если приедете пораньше, попросите показать, как её готовят к выходу. С этого я бы и начал знакомство.", "On a summer pasture, watch how the guide fits the saddle, checks the girth and gives the horse time to rest. Come a little early and ask to see how the horse is prepared for the ride. That’s where I’d start.", "In un pascolo estivo, guarda come la guida si adatta alla sella, controlla la circonferenza e dà il tempo di riposo del cavallo. Vieni un po' presto e chiedi di vedere come il cavallo è preparato per il viaggio. È lì che inizio."),
        ],
      },
      {
        heading: t("Мой первый выбор — Каракольское ущелье", "My first choice is Karakol Gorge", "La mia prima scelta è Karakol Gorge"),
        paragraphs: [
          t("Попросите проводника выбрать короткий отрезок вдоль реки с остановкой у елей. Если впервые сели в седло, можно пройти часть пути шагом и тем же путём вернуться. Зимой особенно красиво после снегопада. Спросите на месте, где тропа открыта и нет наледи.", "Ask your guide for a short riverside ride with a stop by the spruce trees. On your first ride, follow the trail at a walk and return the same way. I especially recommend winter, just after fresh snow. Check with your guide which paths are open and free of ice.", "Chiedi alla tua guida un breve giro lungo il fiume con una sosta vicino agli alberi di abete rosso. Al primo giro, seguire il sentiero a una passeggiata e tornare allo stesso modo. Consiglio soprattutto l'inverno, subito dopo la neve fresca. Controllate con la vostra guida quali percorsi sono aperti e privi di ghiaccio."),
        ],
        scene: {
          src: "/field/horses-in-snow.webp", position: "50% 55%",
          caption: t("Зимой в ущелье. Тропа идёт вдоль воды среди елей.", "A winter ride between the river and the spruce trees.", "Un giro invernale tra il fiume e gli alberi di abete rosso."),
        },
      },
      {
        heading: t("Второй маршрут — в Алтын-Арашан", "My second pick is Altyn Arashan", "La mia seconda scelta è Altyn Arashan"),
        paragraphs: [
          t("Если вы уже уверенно держитесь в седле, поднимитесь со стороны Ак-Суу к горячим источникам. По дороге лес сменяется открытой долиной. Путь длиннее, встречаются крутые каменистые участки. Заранее решите с проводником, остаётесь ли на ночь и как будете возвращаться.", "If you already feel steady in the saddle, ride up from Ak-Suu towards the hot springs. The forest gives way to an open valley. It’s a longer ride with steep, rocky stretches. Agree with your guide whether to stay overnight and how to get back.", "Se ti senti già stabile in sella, sali da Ak-Suu verso le sorgenti calde. La foresta cede il passo ad una valle aperta. E’ un giro più lungo con tratti ripidi e rocciosi. Acconsentitevi con la vostra guida se rimanere per la notte e come tornare."),
        ],
        links: [[t("Долина и горячие источники", "The valley and its hot springs", "La valle e le sue sorgenti calde"), "/guides/altyn-arashan-from-karakol"]],
      },
      {
        heading: t("Сколько стоит прогулка", "What to budget", "Cosa fare per il bilancio"),
        paragraphs: [
          t("В популярных ущельях и у многих юрточных лагерей можно договориться о прогулке на месте. Мой ориентир — около 50 USD с человека. Цена зависит от продолжительности и маршрута. До выезда уточните, включены ли работа проводника, шлем и дорога до старта.", "Many popular gorges and yurt camps offer rides locally. I’d budget around USD 50 per person. The price varies with the route and duration. Ask whether it includes a guide, helmet and transport to the start.", "Molti gole popolari e campi di yurt offrono corse localmente. Io direi circa USD 50 a persona. Il prezzo varia con la rotta e la durata. Chiedi se include una guida, un casco e un trasporto all'inizio."),
          t("Если хотите сначала поучиться, начните с занятия в конной школе рядом с Бишкеком. Попробуйте под присмотром инструктора самостоятельно остановить лошадь, повернуть и снова тронуться шагом.", "For practice before heading into the mountains, book a riding lesson near Bishkek. Work with an instructor on stopping, turning and setting off again at a walk.", "Per praticare prima di andare in montagna, prenota una lezione di equitazione vicino a Bishkek. Lavorare con un istruttore per fermarsi, spegnersi e riattivare a piedi."),
        ],
      },
    ],
    more: [[t("Ещё места для конных прогулок", "More places to ride", "Altri luoghi da visitare"), "/guides/horse-riding-in-kyrgyzstan"]],
  };

  if (slug === "4x4-expeditions") return {
    alt: t("Внедорожник на грунтовой дороге среди заснеженных склонов", "A 4×4 on a dirt road between snow-dusted hills", "A 4×4 su una strada sterrata tra colline innevate"),
    action: t("Обсудить джип-тур", "Plan a jeep tour", "Pianifica un tour in jeep"),
    contact: t("Напишите, сколько вас, в каком месяце хотите поехать и где мечтаете побывать. Подскажу, какой перевал выбрать, где ночевать и что оставить на случай непогоды.", "Tell me your group size, month of travel and must-see places. I’ll suggest a pass, overnight stops and a backup route for bad weather.", "Dimmi la tua dimensione del gruppo, il mese di viaggio e i luoghi da non perdere. Suggerirò un passaggio, fermate di notte e un percorso di backup per il maltempo."),
    guidebook: previewGuidebook ? t(
      "В гайдбуке есть контакты пяти прокатов и список вопросов перед внесением залога. Проверьте, по каким дорогам можно ехать, что покрывает страховка и кто поможет в случае поломки в горах.",
      "My guidebook lists five rental companies and the questions I’d ask before paying a deposit. Check which roads you can take, what the insurance covers and who can help if you break down in the mountains.", "La mia guida elenca cinque società di noleggio e le domande che avrei chiesto prima di pagare un deposito. Controllare quali strade si può prendere, che le copertine di assicurazione e che possono aiutare se si rompe in montagna.",
    ) : t(
      "В гайдбуке я разбил поездки по дням, чтобы вы могли оценить расходы на машину и ночёвки. В следующем издании добавлю контакты прокатов и вопросы, которые стоит задать до внесения залога.",
      "My guidebook breaks down each itinerary by day so you can budget for the vehicle and overnight stays. The next edition will include rental contacts and questions to ask before putting down a deposit.", "La mia guida si interrompe ogni itinerario di giorno in modo da poter budget per il veicolo e pernottamenti. La prossima edizione comprenderà contatti di noleggio e domande da porre prima di mettere giù un deposito.",
    ),
    sections: [
      {
        heading: t("Где пригодится полный привод", "When a 4×4 makes a difference", "Quando un 4×4 fa la differenza"),
        paragraphs: [
          t("На асфальте вокруг Иссык-Куля обычной легковой машины часто достаточно. Другая история начинается на подъёме к высокогорному озеру или в долине, где после дождя колею размыло водой. На грунтовке высокий клиренс помогает пройти каменистые участки, а полный привод помогает тронуться на рыхлом подъёме.", "A regular car is often enough on the paved roads around Issyk-Kul. The approach to a high lake or a valley after heavy rain is another matter. Ground clearance helps on rocky tracks and four-wheel drive helps you pull away on loose climbs.", "Una macchina regolare è spesso abbastanza sulle strade asfaltate intorno a Issyk-Kul. L'approccio ad un lago alto o a una valle dopo la pioggia pesante è un'altra questione. La distanza di terra aiuta su piste rocciose e trazione a quattro ruote ti aiuta a tirare via su salite sciolte."),
          t("В горах я считаю дорогу в часах. На камнях и серпантинах даже короткий по карте перегон может занять полдня. Выбирайте машину под самую трудную часть пути и проверяйте, открыт ли перевал.", "In the mountains I measure a drive in hours. A short stretch on the map can take half a day on rocky switchbacks. Choose a vehicle for the hardest section and check whether the pass is open.", "In montagna misuro un'auto in ore. Un breve tratto sulla mappa può richiedere mezza giornata sui sostituti rocciosi. Scegli un veicolo per la sezione più difficile e controlla se il pass è aperto."),
        ],
        scene: {
          src: "/field/flock-on-the-road.webp",
          caption: t("Иногда на горной дороге приходится ждать, пока пройдёт вся отара.", "Sometimes we stop on a mountain road to let a whole flock pass.", "A volte ci fermiamo su una strada di montagna per lasciare che un intero gregge passi."),
        },
      },
      {
        heading: t("Индивидуально с гидом", "A private trip with a guide", "Un viaggio privato con una guida"),
        paragraphs: [
          t("Если хочется дольше погулять в каньонах или встретить рассвет у юрты, поедем вашей компанией. За шесть дней мы проедем от Бишкека к Сон-Кулю и Кёль-Суу, а затем вернёмся вдоль Иссык-Куля. Подберём темп, прогулки и ночёвки вместе.", "For time to explore the canyons or catch sunrise by your yurt, travel with just your own party. Our six-day route runs from Bishkek to Song-Kul and Kel-Suu and back via Issyk-Kul. We’ll choose the pace, walks and overnight stops together.", "Per il tempo di esplorare i canyon o prendere l'alba dal vostro yurt, viaggiare con la vostra festa. Il nostro percorso di sei giorni va da Bishkek a Song-Kul e Kel-Suu e torna attraverso Issyk-Kul. Sceglieremo il ritmo, le passeggiate e le fermate di notte insieme."),
        ],
        links: [[t("Индивидуальный джип-тур", "Private jeep tour", "Tour privato di jeep"), "/tours/individual"]],
      },
      {
        heading: t("Групповой джип-тур", "A group jeep tour", "Un tour di jeep di gruppo"),
        paragraphs: [
          t("Можно забронировать одно место и присоединиться к группе от трёх человек. За семь дней доберёмся до караван-сарая Таш-Рабат, побываем у озера Кёль-Суу и на южном берегу Иссык-Куля. Едем на комфортабельных внедорожниках. Даты и условия участия есть в программе.", "Book one seat and join a group of three or more. Over seven days we’ll visit Tash Rabat caravanserai, Kel-Suu Lake and the south shore of Issyk-Kul in comfortable 4×4s. See the programme for dates and booking details.", "Prenota un posto e unisciti a un gruppo di tre o più. Oltre sette giorni visiteremo Tash Rabat caravanserai, Kel-Suu Lake e la riva sud di Issyk-Kul in confortevole 4×4s. Consulta il programma per date e dettagli di prenotazione."),
        ],
        links: [[t("Программа и даты заездов", "Group tour dates and itinerary", "Date del tour di gruppo e itinerario"), "/tours/group"]],
      },
      {
        heading: t("Если берёте внедорожник напрокат", "If you rent your own 4×4", "Se noleggiate il vostro 4×4"),
        paragraphs: [
          t("Сначала отправьте прокату маршрут со всеми перевалами. Попросите письменно подтвердить разрешённые участки. Например, в некоторых договорах запрещён проезд в Алтын-Арашан и через перевал Тосор даже на внедорожнике.", "Send the rental company your route, including every pass, and get the permitted roads in writing. Some rental agreements exclude the road to Altyn Arashan and Tosor Pass even for a 4×4.", "Invia alla società di noleggio il tuo percorso, inclusi ogni passaggio, e ottieni le strade consentite per iscritto. Alcuni accordi di noleggio escludono la strada per Altyn Arashan e Tosor Pass anche per un 4×4."),
          t("Я смотрю, как обслуживают машины, и проверяю шины, запаску и домкрат. В договоре ищу размер франшизы и исключения из страховки. Повреждения шин, стёкол и днища могут остаться за ваш счёт.", "I ask about maintenance and check the tyres, spare wheel and jack. Read the insurance excess and exclusions. Tyre, windscreen and underbody damage may be at your expense.", "Chiedo manutenzione e controllo pneumatici, ruota di scorta e jack. Leggere l'eccesso di assicurazione e le esclusioni. Pneumatico, parabrezza e danni sottocorpo possono essere a vostra spese."),
          t("Попросите объяснить, что произойдёт при поломке в вашей долине. Кто приедет, во сколько обойдётся эвакуация, привезут ли другую машину и до какой точки? Сохраните номер техпомощи офлайн.", "Ask what happens if you break down in the valley you plan to visit. Who will come, what will recovery cost and how far will they bring a replacement vehicle? Save the assistance number offline.", "Chiedi cosa succede se ti rompi nella valle che hai intenzione di visitare. Chi verrà, che cosa sarà il costo di recupero e quanto lontano porterà un veicolo sostitutivo? Salvare il numero di assistenza offline."),
        ],
        links: [[t("Как проверить договор аренды", "Checking a rental agreement", "Verificare un contratto di noleggio"), "/guides/kyrgyzstan-car-rental"]],
      },
    ],
    more: [[t("Маршруты для 4×4", "More 4×4 routes", "Più 4×4 percorsi"), "/guides/kyrgyzstan-4x4-routes"]],
  };

  if (slug === "silk-road-culture") return {
    alt: t("Лучница в национальном костюме на горном пастбище", "An archer in traditional dress on a mountain pasture", "Un arciere in abito tradizionale su un pascolo di montagna"),
    companion: {
      src: "/field/burana-steps.webp",
      alt: t("Путешественники поднимаются по винтовой лестнице башни Бурана", "Travellers climbing the spiral staircase at Burana Tower", "I viaggiatori scalano la scala a chiocciola alla Torre di Burana"),
    },
    action: t("Спланировать поездку", "Plan a cultural trip", "Organizza un viaggio culturale"),
    contact: t("Хотите увидеть, как собирают юрту, или попробовать вырезать узор для шырдака? Напишите, что интересно вашей семье. Я уточню, когда мастера смогут нас принять.", "Would you like to help put up a yurt or cut a felt pattern for a shyrdak? Tell me what your family is curious about and I’ll check when the makers can welcome us.", "Vuoi aiutare a mettere su un yurt o tagliare un modello di feltro per una shyrdak? Dimmi di cosa è curioso la tua famiglia e controllerò quando i produttori possono accoglierci."),
    guidebook: previewGuidebook ? t(
      "Хотите увидеть, как собирают юрту, или попробовать свои силы в работе с войлоком? В гайдбуке я объясняю, с кем договориться о встрече с мастерами и что уточнить перед поездкой.",
      "Would you like to see how a yurt goes up or try your hand at felting? My guidebook explains who to contact to arrange a visit with the makers and what to ask before you go.", "Vuoi vedere come si alza un'urta o provare la mano a sentirti? La mia guida spiega chi contattare per organizzare una visita con i produttori e cosa chiedere prima di andare.",
    ) : t(
      "В гайдбуке я собрал места, которые удобно объединить в одну поездку. В полной версии KyrgyzMap ищите маршрут «Как рождается юрта» и музей войлока в Кочкоре. О встрече с мастерами договоритесь заранее.",
      "My guidebook helps you combine places in one trip. In the full version of KyrgyzMap, look for “Inside a yurt maker’s workshop” and the felt museum in Kochkor. Arrange a visit with the makers in advance.", "La mia guida ti aiuta a combinare posti in un viaggio. Nella versione completa di KyrgyzMap, cercare “Inside a yurt maker’s workshop” e il museo feltro a Kochkor. Organizza una visita con i produttori in anticipo.",
    ),
    sections: [
      {
        heading: t("Почему дом переезжал вместе с семьёй", "Why the family home moved too", "Perché la casa di famiglia si è spostata troppo"),
        paragraphs: [
          t("Кыргызы — тюркский народ Центральной Азии. В горах жизнь скотоводческих семей подчинялась смене пастбищ. Летом стада уводили наверх, на джайлоо, где ещё оставалась сочная трава. К холодам возвращались ниже, к зимовьям.", "The Kyrgyz are a Turkic people of Central Asia. For herding families, life in the mountains followed the pastures. In summer they took their herds up to the jailoo, where the grass was still green. As the cold returned they moved down to their winter settlements.", "Il Kyrgyz è un popolo turco dell'Asia centrale. Per le famiglie che si ergono, la vita in montagna ha seguito i pascoli. In estate portarono le mandrie fino al carcere, dove l'erba era ancora verde. Mentre il freddo ritornava si spostarono verso i loro insediamenti invernali."),
          t("Такой семье нужен был дом, который можно разобрать и перевезти. У юрты складываются решётчатые стены, а плотный войлок удерживает тепло. Сегодня большинство семей живёт в городах и сёлах. Летом чабаны по-прежнему ставят юрты на пастбищах, а по праздникам их собирают и во дворах.", "Families needed a home they could pack up and carry. A yurt’s lattice walls fold down, and thick felt holds in warmth. Most families now live in towns and villages. Shepherds still put up yurts on summer pastures, and families sometimes raise one in a courtyard for a celebration.", "Le famiglie avevano bisogno di una casa che potevano fare i bagagli e portare. Le pareti reticolari di un yurt si piegano, e il feltro spesso tiene in calore. La maggior parte delle famiglie ora vivono in città e villaggi. I pastori ancora mettono su yurts su pascoli estivi, e le famiglie a volte sollevano uno in un cortile per una celebrazione."),
        ],
        scene: {
          src: "/map-photos/97437089.jpg",
          caption: t("У Кызыл-Туу разбирают юрту. Под войлоком видны решётка и жерди крыши.", "A yurt being taken down near Kyzyl-Tuu reveals the wall lattice and roof poles.", "Un yurt che viene abbattuto vicino Kyzyl-Tuu rivela lattice parete e pali tetto."),
          credit: { name: "Adam Harangozó", url: "https://commons.wikimedia.org/wiki/File:Dismantling_a_Yurt_at_Lake_Tuz-Kol_at_Kyzyl-Tuu.jpg", license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/" },
        },
      },
      {
        heading: t("Как читать узоры на войлоке", "Reading the patterns in felt", "Leggere i modelli in feltro"),
        paragraphs: [
          t("Цвет внутри юрты дают тканые ленты, вышивка и ковры. В Кочкоре попросите мастерицу показать, как рождается шырдак. Она складывает два куска войлока разных цветов, вырезает один узор и меняет детали местами. Линия, которая на одном ковре стала рисунком, на другом образует фон.", "Woven bands, embroidery and rugs bring colour to the yurt. In Kochkor, ask a maker to show you how she makes a shyrdak. She cuts a single pattern through two colours of felt and swaps the pieces. What becomes the motif on one rug forms the background on the other.", "Le bande, i ricami e i tappeti intrecciati portano il colore all'urto. A Kochkor, chiedi a un produttore di mostrarti come fa una tirdania. Taglia un unico modello attraverso due colori di feltro e scambia i pezzi. Ciò che diventa il motivo su un tappeto forma lo sfondo sull'altro."),
          t("В завитках можно узнать бараньи рога. Спросите, как называют этот узор в семье и у кого мастерица ему научилась. Так за знакомым орнаментом открывается история нескольких поколений.", "Look for the curves of a ram’s horns. Ask what the family calls that pattern and who taught the maker to cut it. A familiar shape can tell a story spanning several generations.", "Cerca le curve delle corna di un montone. Chiedi cosa la famiglia chiama quel modello e che ha insegnato al produttore per tagliarlo. Una forma familiare può raccontare una storia che spazia da diverse generazioni."),
        ],
        scene: {
          src: "/map-photos/165522579.jpg",
          caption: t("Мастерская в Кочкоре. Присмотритесь к двум цветам одного орнамента.", "A workshop in Kochkor. Notice the two colours in a single motif.", "Un laboratorio a Kochkor. Osservate i due colori in un unico motivo."),
          credit: { name: "Adamboluu", url: "https://commons.wikimedia.org/wiki/File:Work_studio_of_a_shyrdak_maker_Ainagul_apa_in_Kochkor,_Kyrgyzstan.jpg", license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/" },
        },
      },
      {
        heading: t("Что надевают и как встречают первые шаги", "What people wear and how they celebrate first steps", "Quali persone indossano e come celebrano i primi passi"),
        paragraphs: [
          t("Белый войлочный головной убор с четырьмя клиньями называется ак калпак. Его носят мужчины. На торжествах можно увидеть и элечек — женский головной убор, для которого длинную полосу ткани укладывают слой за слоем. Способ намотки меняется от региона к региону.", "The white felt hat made of four panels is the men’s ak kalpak. At celebrations you may also see an elechek, a woman’s headdress formed by wrapping a long strip of cloth in layers. The wrapping style varies by region.", "Il cappello in feltro bianco realizzato in quattro pannelli è il kalpak ak uomo. A celebrazioni si può anche vedere un elechek, un copricapo di una donna formato da avvolgere una lunga striscia di stoffa in strati. Lo stile avvolgente varia per regione."),
          t("Один из семейных обрядов, тушоо кесүү, посвящён первым шагам ребёнка. Ему символически связывают ножки чёрно-белой нитью и устраивают забег для детей. Победитель разрезает путы, а малышу желают лёгкого пути.", "Families may mark a child’s first steps with tushoo kesuu. A black-and-white cord loosely ties the toddler’s ankles. Children race towards the toddler, and the winner cuts the cord as the family wishes the little one a good path through life.", "Le famiglie possono segnare i primi passi di un bambino con tushoo kesuu. Un cavo nero e bianco lega allentatamente le caviglie del bambino. I bambini si dirigono verso il bambino, e il vincitore taglia il cordone come la famiglia desidera che il piccolo un buon percorso attraverso la vita."),
        ],
        scene: {
          src: "/field/embroidered-sleeve.webp",
          caption: t("На светлом рукаве особенно хорошо видны завитки вышивки. Сравните их с узором на войлоке.", "The dark stitching stands out against the pale sleeve. Compare its curves with the felt patterns above.", "La cucitura scura si distingue contro la manica pallida. Confronta le sue curve con i modelli di feltro sopra."),
        },
      },
      {
        heading: t("Города Шёлкового пути и монастыри", "Silk Road towns and monasteries", "Silk Road città e monasteri"),
        paragraphs: [
          t("Пока в горах меняли пастбища, в Чуйской долине росли торговые города Великого шёлкового пути. Начните с башни Бурана близ Токмока. Это минарет средневекового Баласагуна. В соседнем Ак-Бешиме, на месте Суяба, археологи нашли следы буддийских храмов и христианской церкви.", "As herders moved between pastures, Silk Road trading towns grew in the Chuy Valley. Start at Burana Tower near Tokmok, the minaret of medieval Balasagun. At nearby Ak-Beshim, the site of Suyab, archaeologists uncovered Buddhist temples and a Christian church.", "Mentre i pastori si spostavano tra pascoli, le città commerciali di Silk Road crebbero nella valle del Chuy. Iniziare alla Burana Tower vicino a Tokmok, il minareto di Balasagun medievale. Nella vicina Ak-Beshim, il sito di Suyab, gli archeologi hanno scoperto templi buddisti e una chiesa cristiana."),
          t("На Иссык-Куле есть следы более поздней монастырской истории. В Ак-Булуне, на Светлом Мысу, в XIX веке основали Свято-Троицкий мужской монастырь. Сегодня к месту бывшего монастыря приезжают паломники.", "Lake Issyk-Kul has a later monastic history. The Holy Trinity Monastery was founded in the 19th century at Ak-Bulun, also known as Svetly Mys. Pilgrims still visit the former monastery site.", "Il lago Issyk-Kul ha una storia monastica successiva. Il Monastero della Santissima Trinità è stato fondato nel XIX secolo ad Ak-Bulun, noto anche come Svetly Mys. I pellegrini visitano ancora l'ex sito del monastero."),
        ],
        scene: {
          src: "/map-photos/143150939.jpg",
          caption: t("Башня Бурана и каменные изваяния в Чуйской долине.", "Burana Tower and stone figures in the Chuy Valley.", "Torre di Burana e figure in pietra nella valle del Chuy."),
          credit: { name: "Bgag", url: "https://commons.wikimedia.org/wiki/File:Burana_Tower,_Kyrgyzstan_01.jpg", license: "CC0", terms: "https://creativecommons.org/publicdomain/zero/1.0/" },
        },
        links: [[t("Башня Бурана на карте", "Burana Tower on the map", "Burana Tower sulla mappa"), "/map?place=burana"]],
      },
      {
        heading: t("Услышать «Манас», прочитать Айтматова", "Listen to Manas, read Aitmatov", "Ascolta Manas, leggi Aitmatov"),
        paragraphs: [
          t("Если увидите в программе праздника выступление манасчы, останьтесь послушать. В эпосе «Манас» сказитель голосом и жестами ведёт слушателей от разговора героев к целой битве. Даже без перевода можно уловить, как меняется ритм рассказа.", "If a manaschi is performing at a festival, stay to listen. With changes of voice and gesture, the storyteller moves from a conversation to a battle in the epic of Manas. Even without a translation you can follow the changing rhythms.", "Se un manaschi si esibisce in un festival, restate a ascoltare. Con i cambiamenti di voce e di gesto, il narratore si muove da una conversazione a una battaglia nell'epica di Manas. Anche senza una traduzione è possibile seguire i ritmi mutevoli."),
          t("В дорогу на Иссык-Куль я советую взять «Белый пароход» Чингиза Айтматова. В этой повести мальчик смотрит на озеро с гор и слушает дедову легенду о Рогатой матери-оленихе. А «Джамиля» переносит читателя в кыргызское село военных лет.", "For the road to Issyk-Kul, take Chingiz Aitmatov’s The White Ship. A boy looks down at the lake from the mountains and listens to his grandfather’s legend of the Horned Mother Deer. Aitmatov’s Jamilia takes you into a Kyrgyz village during the Second World War.", "Per la strada per Issyk-Kul, prendere Chingiz Aitmatov La nave bianca. Un ragazzo guarda giù al lago dalle montagne e ascolta la leggenda di suo nonno del cervo arrapato madre. Jamilia di Aitmatov vi porta in un villaggio di Kyrgyz durante la seconda guerra mondiale."),
        ],
      },
      {
        heading: t("Көк бөрү и Всемирные игры кочевников", "Kok boru and the World Nomad Games", "Kok boru e il World Nomad Games"),
        paragraphs: [
          t("В көк бөрү две команды всадников борются за улак и стараются забросить его в тайказан соперника. Следите за тем, кто скачет рядом с игроком с улаком. Именно он часто освобождает товарищу дорогу.", "In kok boru, two teams on horseback compete for the ulak and try to throw it into their opponents’ goal, the tai kazan. Watch the rider alongside the player carrying the ulak. It’s often that teammate who opens the way to goal.", "In kok boru, due squadre a cavallo competono per l'ulak e cercano di gettarlo nel loro obiettivo avversario, il tai kazan. Guarda il pilota accanto al giocatore che porta l'ulak. Spesso è il compagno di squadra che apre la strada all'obiettivo."),
          t("В 2026 году в ущелье Кырчын прошла культурная программа Всемирных игр кочевников. Для поездки в другое время уточните расписание местных игр и фестивалей. А на южном берегу Иссык-Куля можно отдельно договориться о встрече с беркутчи, который покажет, как обучают ловчую птицу.", "In 2026, Kyrchyn Gorge hosted the cultural programme of the World Nomad Games. At other times, check the local schedule for games and festivals. On the south shore of Issyk-Kul you can also arrange a visit with a hunter to see how a golden eagle is trained.", "Nel 2026, Kyrchyn Gorge ha ospitato il programma culturale dei World Nomad Games. In altre occasioni, controlla il programma locale per i giochi e i festival. Sulla riva sud di Issyk-Kul puoi anche organizzare una visita con un cacciatore per vedere come si forma un'aquila d'oro."),
        ],
        links: [[t("Традиции беркутчи", "Eagle hunting traditions", "Tradizioni di caccia all'Aquila"), "/experiences/eagle-hunting-traditions"], [t("Сайт Игр", "Games website", "Sito web di giochi"), t("https://worldnomadgames.org/ru/news", "https://worldnomadgames.org/en/news", "https://worldnomadgames.org/en/news")]],
      },
    ],
    more: [[t("Открыть KyrgyzMap", "Explore KyrgyzMap", "Esplorare KyrgyzMap"), "/map"]],
    sources: [
      [t("Эпос «Манас»", "The Manas trilogy", "La trilogia di Manas"), "https://ich.unesco.org/en/RL/kyrgyz-epic-trilogy-manas-semetey-seytek-00876"],
      [t("Войлочные ковры", "Felt carpets", "Tappeti in feltro"), "https://ich.unesco.org/en/RL/ala-kiyiz-and-shyrdak-art-of-kyrgyz-traditional-felt-carpets-00693"],
      [t("Шёлковый путь", "Silk Roads", "Strade della seta"), "https://whc.unesco.org/en/tentativelists/5518/"],
      [t("Көк бөрү", "Kok boru", "Kok boru"), "https://ich.unesco.org/en/RL/kok-boru-traditional-horse-game-01294"],
    ],
  };

  if (slug === "water-adventures") return {
    alt: t("Солнце садится над водой у южного берега Иссык-Куля", "Sunset over the water on the south shore of Issyk-Kul", "Tramonto sopra l'acqua sulla riva sud di Issyk-Kul"),
    position: "50% 70%",
    action: t("Спланировать день на озере", "Plan a day on the lake", "Pianifica una giornata sul lago"),
    message: t("отдых на Иссык-Куле и занятия на воде", "a day on the water at Issyk-Kul", "un giorno sull'acqua a Issyk-Kul"),
    contact: t(
      "Напишите, где и когда остановитесь, сколько вас и будут ли с вами дети. Если хотите попробовать JetSurf или eFoil, расскажите, катались ли раньше. Я уточню, свободны ли доска и инструктор на ваши даты.",
      "Tell me where you’re staying, your dates, your group size and whether you’re bringing children. If you’d like to try JetSurf or eFoil, let me know if you’ve ridden before. I’ll check board and instructor availability.", "Dimmi dove stai, le tue date, le dimensioni del tuo gruppo e se stai portando dei bambini. Se volete provare JetSurf o eFoil, fatemi sapere se avete cavalcato prima. Controllo la disponibilità di bordo e istruttore.",
    ),
    guidebook: previewGuidebook ? t(
      "В гайдбуке я собрал шесть идей для отдыха на Иссык-Куле. Сравните прогулку на каяке и утро на сапе. Если хотите попробовать JetSurf или eFoil, о занятии можно договориться со мной.",
      "My guidebook covers six ways to spend time on the water at Issyk-Kul, from kayaking to a morning on a paddleboard. You can arrange a JetSurf or eFoil lesson through me.", "La mia guida copre sei modi per trascorrere del tempo sull'acqua a Issyk-Kul, dal kayak a una mattina su un paddleboard. Puoi organizzare una lezione di JetSurf o eFoil attraverso di me.",
    ) : t(
      "В гайдбуке я собрал маршруты и советы по ночёвкам. Выберите, где остановиться у озера, и посмотрите, какие ущелья и каньоны удобно посетить по пути.",
      "My guidebook includes itineraries and tips on where to spend the night. Pick a lakeside base and see which gorges and canyons you can visit on the way.", "La mia guida include itinerari e consigli su dove trascorrere la notte. Scegli una base sul lago e scopri quali gole e canyon puoi visitare sulla strada.",
    ),
    sections: [
      {
        heading: t("Пляжи Чолпон-Аты и вечерний рейс из Бостери", "Cholpon-Ata beaches and a sunset cruise from Bosteri", "Spiagge Cholpon-Ata e una crociera al tramonto da Bosteri"),
        paragraphs: [
          t("Если вы с детьми, начните с оборудованного пляжа в Чолпон-Ате. До бронирования жилья спросите, как дойти до воды, какой там заход и есть ли на пляже спасатели. Бывает, что отель стоит у самой воды, а до входа на пляж приходится идти в обход.", "With children, I’d start at a designated beach in Cholpon-Ata. Before booking a room, ask how to walk to the beach, how gently the shore slopes into the water and whether lifeguards are on duty. A hotel can look close to the lake on a map even if the beach entrance is a long walk away.", "Con i bambini, inizierei in una spiaggia designata a Cholpon-Ata. Prima di prenotare una camera, chiedi come camminare alla spiaggia, come dolcemente le pendici della riva nell'acqua e se le guardie di salvataggio sono in servizio. Un hotel può guardare vicino al lago su una mappa anche se l'ingresso della spiaggia è a lunga distanza a piedi."),
          t("В Чолпон-Ате можно договориться о прогулке на катере или выйти под парусом с капитаном. Если хочется просто посидеть на палубе и посмотреть, как меняется цвет гор, я бы выбрал вечерний рейс из Бостери. Узнайте, продают ли билеты по одному или цена указана за всё судно.", "In Cholpon-Ata you can take a motorboat trip or go sailing with a skipper. For a quiet seat on deck as the mountains change colour, I’d choose an evening cruise from Bosteri. Check whether the price is for a seat or the whole boat.", "A Cholpon-Ata potete fare un viaggio in barca a motore o andare a vela con uno skipper. Per un posto tranquillo sul ponte mentre le montagne cambiano colore, sceglierei una crociera serale da Bosteri. Verificare se il prezzo è per un posto o l'intera barca."),
        ],
        scene: {
          src: "/map-photos/70252062.jpg",
          caption: t("Паруса у Чолпон-Аты на северном берегу Иссык-Куля.", "Sailboats off Cholpon-Ata on Issyk-Kul’s north shore.", "Barche a vela al largo di Cholpon-Ata sulla riva nord di Issyk-Kul."),
          credit: { name: "Thomas Depenbusch (Depi)", url: "https://commons.wikimedia.org/wiki/File:Lake_Issyk-Kul,_Cholpon-Ata,_Kyrgyzstan_(6169500283).jpg", license: "CC BY 2.0", terms: "https://creativecommons.org/licenses/by/2.0/" },
        },
        links: [[t("Чолпон-Ата на карте", "Cholpon-Ata on the map", "Cholpon-Ata sulla mappa"), "/map?place=cholpon-ata"]],
      },
      {
        heading: t("Утро на сапе у Тосора и прогулка в каньоне", "Paddleboarding and a canyon walk near Tosor", "Paddleboarding e una passeggiata nel canyon vicino a Tosor"),
        paragraphs: [
          t("На южном берегу я бы заночевал в Каджи-Сае или Тосоре. Спросите у юрточного лагеря в Тосоре, можно ли взять сап на утро, даже если вы живёте в другом месте. Для первого раза договоритесь об уроке с инструктором.", "On the south shore I’d stay in Kadji-Sai or Tosor. Ask a yurt camp in Tosor if you can book a paddleboard for the morning, even if you’re staying elsewhere. For your first time, arrange a lesson with an instructor.", "Sulla riva sud io starei a Kadji-Sai o Tosor. Chiedete a un campo yurt a Tosor se potete prenotare un paddleboard per la mattina, anche se siete alloggiati altrove. Per la prima volta, organizzare una lezione con un istruttore."),
          t("В штиль с доски хорошо видно дно у берега. Если ветер дует от берега в озеро, отложите выход. Для такого дня у меня есть запасной план — пройтись среди рыжих гребней каньона Сказка рядом с Тосором.", "When the lake is still, you can see the stones underwater from your board. If the wind is blowing offshore, postpone the paddle. My backup plan is a walk among the rust-coloured ridges of Skazka Canyon near Tosor.", "Quando il lago è ancora, si possono vedere le pietre sott'acqua dalla vostra tavola. Se il vento soffia in mare aperto, rimandare la pagaia. Il mio piano di riserva è una passeggiata tra le creste color ruggine del Canyon Skazka vicino a Tosor."),
        ],
        scene: {
          src: "/map-photos/157039566.jpg",
          caption: t("Южный берег Иссык-Куля у каньона Сказка, вид сверху.", "An aerial view of Issyk-Kul’s south shore near Skazka Canyon.", "Una vista aerea della riva sud di Issyk-Kul vicino al Canyon di Skazka."),
          credit: { name: "Coopypasted", url: "https://commons.wikimedia.org/wiki/File:Южный_берег_Иссык-Куля_возле_каньона_Сказка-2.jpg", license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/" },
        },
      },
      {
        heading: t("На каяке по заливу Пржевальского", "Kayaking in Przhevalsk Bay near Karakol", "Kayak in Przhevalsk Bay vicino a Karakol"),
        paragraphs: [
          t("Между двумя походами из Каракола я бы оставил полдня на каяк. Один из маршрутов начинается у причала в Пристани-Пржевальске. С воды можно разглядеть те самые хребты, по которым вы вчера шли пешком.", "Between hikes from Karakol I’d set aside half a day for kayaking. One route starts by the pier at Pristan-Przhevalsk. Paddle along the shore and look back across the bay at the same ridges you were walking yesterday.", "Tra escursioni da Karakol mi sarei messo da parte mezza giornata per il kayak. Un percorso inizia dal molo a Pristan-Przhevalsk. Paddle lungo la riva e guardare indietro attraverso la baia alle stesse creste che stavi camminando ieri."),
          t("Для первой прогулки попросите гида подобрать короткий маршрут по заливу. Заранее уточните, заберут ли вас из Каракола и сколько времени вы проведёте на воде. Зимой здесь тоже проводят организованные выходы с гидом и специальным снаряжением.", "For a first outing, ask the guide for a short route around the bay. Confirm whether pickup in Karakol is included and how long you’ll spend on the water. Guided winter trips with specialist equipment are available here too.", "Per una prima gita, chiedere alla guida di un breve percorso intorno alla baia. Confermare se il pick-up a Karakol è incluso e quanto tempo spenderete sull'acqua. Qui sono disponibili anche escursioni guidate invernali con attrezzature specialistiche."),
        ],
        links: [[t("Что ещё посмотреть в Караколе", "More things to do in Karakol", "Altre cose da fare a Karakol"), "/guides/karakol-things-to-do"]],
      },
      {
        heading: t("Что попробовать, если хочется скорости", "If you’d like to pick up speed", "Se volete prendere la velocità"),
        paragraphs: [
          t("На JetSurf доску разгоняет мотор, так что ждать волну не придётся. У eFoil под доской есть подводное крыло. Когда набираете скорость, доска поднимается над водой. Если вы пока выбираете, напишите мне до поездки в Каракол. Обсудим, с чего начать и где можно провести занятие.", "JetSurf is a motorised surfboard, so you can ride without waiting for a wave. An eFoil has a submerged wing that lifts the board above the water as you gain speed. If you’re deciding between the two, message me before you get to Karakol. We’ll talk through your first lesson and where it could take place.", "JetSurf è un surfboard motorizzato, quindi puoi cavalcare senza aspettare un'onda. Un eFoil ha un'ala sommersa che solleva la tavola sopra l'acqua mentre si guadagna la velocità. Se decidi tra i due, mandami un messaggio prima di arrivare a Karakol. Parleremo attraverso la vostra prima lezione e dove potrebbe accadere."),
          t("Ещё один вариант — водные лыжи или вейкборд за катером. Для первого занятия уточните, сколько попыток входит в стоимость и как проходит инструктаж. Для гидроциклов на Иссык-Куле действуют ограничения. Кататься можно только в специально отведённых зонах вдали от купающихся.", "You can also try water skiing or wakeboarding behind a boat. For a first lesson, ask how many attempts are included and what instruction you’ll get. Jet skiing on Issyk-Kul is restricted to designated areas away from swimmers.", "Puoi anche provare sci nautico o wakeboard dietro una barca. Per una prima lezione, chiedi quanti tentativi sono inclusi e quali istruzioni avrai. Scio a getto su Issyk-Kul è limitato a zone designate lontano dai bagnanti."),
        ],
        links: [[t("Уточнить насчёт JetSurf и eFoil", "Ask about JetSurf and eFoil", "Chiedere a JetSurf e eFoil"), "#contact-emil"]],
      },
      {
        heading: t("Перед выходом на воду", "Before heading out", "Prima di uscire"),
        paragraphs: [
          t("Попросите прислать точку встречи у воды. Уточните прогноз у организатора и договоритесь о переносе на случай ветра. Для катера, сапа и каяка нужен отдельный выход за пределами пляжной зоны.", "Ask for the exact meeting point by the water. Check the forecast with the operator and agree on a backup date in case of wind. Boats, paddleboards and kayaks must launch outside the beach area.", "Chiedi il punto esatto di incontro dell'acqua. Controllare le previsioni con l'operatore e concordare su una data di backup in caso di vento. Le barche, i paddleboard e i kayak devono essere lanciati fuori dalla spiaggia."),
          t("Наденьте спасательный жилет по размеру. Если с вами дети, заранее уточните, есть ли детские жилеты и с какого возраста можно участвовать в прогулке. Во время купания постоянно присматривайте за детьми. В экстренной ситуации звоните 112.", "Wear a properly fitted life jacket. If you’re bringing children, check the minimum age for the trip and whether child-sized jackets are available. Supervise children closely while they swim. In an emergency, call 112.", "Indossare una giacca di salvataggio adeguatamente montata. Se stai portando i bambini, controlla l'età minima per il viaggio e se sono disponibili giacche di dimensioni minori. Supervise i bambini da vicino mentre nuotano. In caso di emergenza, chiama 112."),
        ],
      },
    ],
    more: [
      [t("Какой берег выбрать", "North or south shore?", "A nord o a sud?"), "/guides/issyk-kul-north-or-south"],
      [t("Из Бишкека через Чолпон-Ату в Каракол", "Bishkek to Karakol via Cholpon-Ata", "Bishkek a Karakol via Cholpon-Ata"), "/map?stops=bishkek,cholpon-ata,karakol"],
    ],
    sources: [
      [t("Правила МЧС Кыргызстана", "Kyrgyz emergency services", "Servizi di emergenza Kyrgyz"), "https://www.mchs.gov.kg/ru/news/suu-koopsuzduk-erezhelerin-eske-alynyz4272/"],
      [t("Безопасность на сапе", "Paddleboarding safety", "Sicurezza del ponteggio"), "https://rnli.org/water-safety/choose-your-activity/stand-up-paddle-boarding"],
    ],
  };

  if (slug === "eagle-hunting-traditions") return {
    alt: t("Беркут расправил крылья на перчатке всадника", "A golden eagle spreads its wings on a rider’s glove", "Un’aquila d’oro si diffonde sulle ali del cavaliere"),
    position: "50% 28%",
    action: t("Запланировать встречу", "Plan a visit", "Pianifica una visita"),
    contact: t("Напишите, в какой день вы будете на Иссык-Куле. Я уточню у беркутчи, сможем ли мы приехать на показ, и помогу встроить встречу в поездку.", "Tell me when you’ll be at Issyk-Kul. I’ll check availability with an eagle hunter and help fit a demonstration into your trip.", "Dimmi quando sarai a Issyk-Kul. Controllo la disponibilità con un cacciatore di aquile e aiuto a adattare una dimostrazione nel vostro viaggio."),
    guidebook: previewGuidebook ? t(
      "В гайдбуке есть контакты организаторов встреч с беркутчи на южном берегу Иссык-Куля. Перед поездкой уточните, на каком языке пройдёт встреча и что вам смогут показать, если поднимется ветер.",
      "My guidebook lists people who arrange visits with eagle hunters on Issyk-Kul’s south shore. Ask which language the hunter will speak and what you can still see if the wind picks up.", "Il mio libro di guida elenca le persone che organizzano visite con cacciatori di aquile sulla riva sud di Issyk-Kul. Chiedi quale lingua il cacciatore parlerà e cosa si può ancora vedere se il vento prende.",
    ) : t(
      "В гайдбуке можно выбрать маршрут по Иссык-Кулю. Для следующего издания я собираю места показов и прямые контакты, чтобы вы могли сами согласовать встречу с беркутчи.",
      "My guidebook helps you plan a route around Issyk-Kul. I’m collecting demonstration locations and booking contacts for the next edition so you can arrange a visit yourself.", "La mia guida ti aiuta a pianificare un percorso intorno a Issyk-Kul. Sto raccogliendo luoghi di dimostrazione e contatti di prenotazione per la prossima edizione in modo da poter organizzare una visita da soli.",
    ),
    sections: [
      {
        heading: t("От охоты в горах к семейному ремеслу", "From hunting in the mountains to a family craft", "Dalla caccia in montagna ad un mestiere di famiglia"),
        paragraphs: [
          t("Беркутчи — охотник, который работает с беркутом. В кыргызской традиции салбуурун охотники выходили в горы с ловчими птицами, луками и тайганами, местными борзыми. На открытом склоне всадник мог заметить добычу издалека и дать птице хороший обзор для старта.", "A bürkütchü is a hunter who works with a golden eagle. In the Kyrgyz tradition of salbuurun, hunters went into the mountains with trained birds, bows and local sighthounds called taigans. An open hillside gave the rider a view of distant movement and the bird a clear launch.", "Un bürkütchü è un cacciatore che lavora con un'aquila d'oro. Nella tradizione di Kyrgyz di salbuurun, i cacciatori si recarono in montagna con uccelli addestrati, archi e paranchi locali chiamati taigan. Una collina aperta ha dato al pilota una vista di movimento lontano e l'uccello un lancio chiaro."),
          t("Знания передавались в семьях. В XX веке у ремесла стало меньше последователей. Сегодня на южном берегу Иссык-Куля мастера из Боконбаево и объединение «Салбуурун» возрождают традицию через занятия с молодёжью, состязания и показы для гостей.", "Families passed the skills down, but fewer people took up the craft in the 20th century. Today, hunters in Bokonbaevo and the Salbuurun Federation on the south shore of Issyk-Kul are reviving it through training, competitions and demonstrations.", "Le famiglie hanno superato le competenze, ma meno persone hanno preso l'artigianato nel 20 ° secolo. Oggi, i cacciatori a Bokonbaevo e la Federazione Salbuurun sulla riva sud di Issyk-Kul lo stanno rivivendo attraverso la formazione, le competizioni e le dimostrazioni."),
        ],
      },
      {
        heading: t("Как беркут учится возвращаться", "How the eagle learns to return", "Come l'aquila impara a tornare"),
        paragraphs: [
          t("Сначала птица привыкает к голосу человека и к опоре на толстой кожаной перчатке. Потом учится перелетать к хозяину с небольшого расстояния. Постепенно расстояние увеличивают и вводят в тренировку приманку.", "The bird first gets used to the handler’s voice and to perching on a thick leather glove. It learns to fly back over a short distance. The handler gradually increases the distance and introduces a lure.", "L'uccello si abitua per la prima volta alla voce del manubrio e perching su un guanto di pelle denso. Impara a volare indietro su una breve distanza. Il maniglione aumenta gradualmente la distanza e introduce un richiamo."),
          t("У каждого беркута свой характер. Расспросите мастера, как он кормит птицу, по каким признакам даёт ей отдохнуть и почему иногда отменяет полёт. Из этих деталей понятно, сколько ежедневной заботы требует обучение.", "Each eagle has its own temperament. Ask how the hunter feeds the bird, how he knows when it needs rest and why he sometimes calls off a flight. These details reveal the daily care behind the training.", "Ogni aquila ha il suo temperamento. Chiedi come il cacciatore nutre l'uccello, come sa quando ha bisogno di riposo e perché a volte chiama fuori un volo. Questi dettagli rivelano la cura quotidiana dietro l'allenamento."),
        ],
        scene: {
          src: "/journeys/25-days/central-asia-eagle-hunter.jpg", position: "50% 55%",
          caption: t("Наши гости знакомятся с беркутчи во время экспедиции.", "Our guests meet an eagle hunter during an expedition.", "I nostri ospiti incontrano un cacciatore di aquile durante una spedizione."),
        },
      },
      {
        heading: t("Как проходит встреча в Боконбаево", "A visit near Bokonbaevo", "Una visita vicino a Bokonbaevo"),
        paragraphs: [
          t("В наших поездках по южному берегу мы заранее договариваемся о встрече. Мастер показывает снаряжение и объясняет, как беркут выбирает момент для броска. Если погода и состояние птицы позволяют, можно увидеть полёт к приманке, которую тянут по земле.", "On our south shore trips we arrange the visit in advance. The hunter shows his equipment and explains how the eagle times its approach. If the bird is ready and conditions allow, you can watch it fly towards a lure drawn along the ground.", "Nelle nostre gite a sud organizziamo la visita in anticipo. Il cacciatore mostra le sue attrezzature e spiega come l'aquila si avvicina. Se l'uccello è pronto e le condizioni permettono, si può guardare volare verso un richiamo disegnato lungo il terreno."),
          t("Перед съёмкой спросите разрешения. Беркутчи подскажет, где встать для фотографии с птицей. При самостоятельной поездке уточните точку встречи, язык рассказа и формат показа заранее. Время полёта зависит от ветра.", "Ask before taking pictures. The handler will show you where to stand for a photo with the eagle. If you’re travelling independently, agree on the exact meeting point, language and format in advance. Flight times depend on the wind.", "Chiedi prima di scattare foto. Il gestore vi mostrerà dove stare per una foto con l'aquila. Se viaggi in modo indipendente, concorda sul punto di incontro esatto, la lingua e il formato in anticipo. I tempi di volo dipendono dal vento."),
        ],
        scene: {
          src: "/field/bird-in-flight.webp",
          caption: t("Во время показа ловчая птица летит низко над землёй рядом со всадником.", "A trained bird of prey flies low beside the rider during a demonstration.", "Un uccello addestrato di preda vola basso accanto al pilota durante una dimostrazione."),
        },
        links: [
          [t("Групповой тур с показом", "Group trip with a demonstration", "Gita di gruppo con una dimostrazione"), "/tours/group"],
          [t("Экспедиция на 10 дней", "Ten-day expedition", "Spedizione di dieci giorni"), "/tours/highland-loop"],
        ],
      },
    ],
    more: [[t("Культура Кыргызстана", "Kyrgyz culture", "Cultura di Kirghiziz"), "/experiences/silk-road-culture"]],
  };
}
