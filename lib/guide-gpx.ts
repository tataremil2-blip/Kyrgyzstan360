import type { TravelGuide } from "./travel-guides";

const toNaryn = "/map?stops=kochkor,kalmak-ashuu-pass,sonkol,33-parrots-pass,naryn";
const returnToKochkor = "/map?stops=kochkor,kalmak-ashuu-pass,sonkol,kalmak-ashuu-pass,kochkor";
const camp = { src: "/field/song-kul-yurts-poster.webp", position: "50% 49%" };

export const gpxGuide: TravelGuide = {
  slug: "kyrgyzstan-4x4-gpx",
  published: "2026-12-23",
  updated: "2026-12-23",
  inquiry: {
    ru: {
      label: "Обсудить дорогу на Сон-Куль с Эмилем",
      context: "Планирую на внедорожнике подняться из Кочкора на Сон-Куль через Калмак-Ашуу и спуститься к Нарыну через «33 попугая». Помогите выбрать подъезд к лагерю и запасной маршрут на мои даты.",
    },
    en: {
      label: "Ask Emil about the road to Song-Kul",
      context: "I’m planning to drive a 4×4 from Kochkor to Song-Kul over Kalmak-Ashuu, then take the 33 Parrots Pass towards Naryn. Could you help me plan the approach to camp and a backup route for my dates?",
    },
    fr: {
      label: "Parler de la route du Son-Koul avec Emil",
      context: "Je prévois de monter en 4×4 de Kochkor au Son-Koul par le col de Kalmak-Ashuu, puis de rejoindre Naryn par les 33 Perroquets. Pouvez-vous m’aider à prévoir l’accès au camp et un itinéraire de repli pour mes dates ?",
    },
    it: {
      label: "Chiedi a Emil come raggiungere il Song-Kul",
      context: "Vorrei salire in 4×4 da Kochkor al Song-Kul passando per il Kalmak-Ashuu e poi scendere verso Naryn dal passo dei 33 Pappagalli. Mi aiuti a scegliere la strada per il campo e un percorso alternativo per le mie date?",
    },
  },
  image: "/journeys/12-days/route-planning.jpeg",
  imagePosition: "50% 36%",
  map: toNaryn,
  related: "/kyrgyzmap",
  sources: [
    { label: "OsmAnd · GPX", href: "https://osmand.net/docs/user/personal/tracks/manage-tracks/#import" },
    { label: "OsmAnd · Offline maps", href: "https://osmand.net/docs/user/start-with/download-maps/" },
    { label: "Central Asia Guide · Song-Kul", href: "https://central-asia.guide/kyrgyzstan/destinations-kg/naryn/song-kul/" },
    { label: "GOV.UK · Kyrgyzstan", href: "https://www.gov.uk/foreign-travel-advice/kyrgyzstan/safety-and-security" },
  ],
  ru: {
    title: "GPX для поездки на внедорожнике по Кыргызстану",
    description: "Соберите в KyrgyzMap маршрут из Кочкора через Сон-Куль в Нарын. Покажу, как скачать GPX, проверить треки на телефоне без сети и сохранить копию для правок.",
    category: "Маршруты 4×4",
    alt: "Два путешественника сверяют маршрут по бумажной карте на капоте внедорожника в горах Кыргызстана",
    lead: "На Сон-Куле я первым делом смотрю, где свернуть к юртам. На этом маршруте между меткой озера и линией дороги около 280 метров по прямой. За рулём я хочу знать, где настоящий съезд. Вот как я проверяю его и весь путь до Нарына ещё в Кочкоре.",
    tableTitle: "Два летних дня за рулём 4×4",
    rows: [
      ["День 1 · около 125 км", "Кочкор → перевал Калмак-Ашуу → Сон-Куль. Ночь в юрте."],
      ["День 2 · около 114 км", "Сон-Куль → перевал «33 попугая» → Нарын."],
      ["Расчёт KyrgyzMap", "Расстояния по дорогам между метками. Заезд к вашей юрте посчитайте отдельно."],
      ["В файле GPX", "У этого маршрута пять пронумерованных точек и четыре отдельных трека."],
    ],
    mapLabel: "Открыть пять точек на карте",
    relatedLabel: "Возможности KyrgyzMap Premium",
    sections: [
      {
        heading: "Как сохранить свой маршрут в GPX",
        paragraphs: [
          "Откройте маршрут из таблицы. Все пять мест видны и гостю. Для экспорта нужны интернет и действующий доступ к KyrgyzMap Premium. При первом подтверждении почты он открывается бесплатно на один календарный месяц.",
          "В разделе «Мой маршрут» проверьте порядок остановок. На третьем месте должно быть озеро, на четвёртом — перевал «33 попугая». Если едете в другую сторону, поменяйте порядок до выгрузки.",
          "В меню карты нажмите «Установить KyrgyzMap на рабочий стол». У установленного приложения эта кнопка называется «Офлайн-карта и экспорт». В разделе «Экспорт и избранное» выберите «Маршрут · GPX». Файл называется KyrgyzMap-trip.gpx. Кнопка «Все места · GPX» выгружает каталог точек без треков.",
        ],
      },
      {
        heading: "Как проверить четыре трека на телефоне",
        paragraphs: [
          "Пока есть связь, скачайте карту Кыргызстана в приложении, которое читает GPX, например OsmAnd. В папке загрузок телефона нажмите на файл и откройте его в OsmAnd. Если приложение предложит выбрать треки, отметьте все четыре и проверьте, что импортируете и точки.",
          "Отключите Wi-Fi и мобильные данные, закройте приложение и откройте снова. Приблизьте оба перевала. Проверьте, что видны и дороги на самой карте, и линия вашего пути вплоть до Нарына. Если после озера линия пропала, посмотрите, включены ли третий и четвёртый треки.",
        ],
      },
      {
        heading: "Почему линия дороги не доходит до метки озера",
        photo: {
          ...camp,
          alt: "Закат над Сон-Кулем между двумя юртами",
          caption: "До выезда из Кочкора попросите хозяев прислать координаты съезда и самого лагеря.",
        },
        paragraphs: [
          "Второй трек заканчивается на дороге, а третий начинается там же. Метка Сон-Куля стоит чуть в стороне. В GPX попадают только известные участки дороги. Пунктирный подход к точке остаётся за пределами трека.",
          "Уточните у хозяев, где повернуть, и сохраните их координаты отдельно в навигаторе. Если на другом участке видны только точки, не соединяйте их прямой на местности. Спросите, кто сегодня проезжал там на машине.",
        ],
      },
      {
        heading: "Что взять с собой на случай перемены погоды",
        paragraphs: [
          "Перед подъёмом уточните у местных водителей, открыты ли оба перевала. Если спуск через «33 попугая» под вопросом, заранее сохраните второй GPX с возвращением в Кочкор через Калмак-Ашуу. Утром снова уточните проезд. Если состояние дороги неизвестно, отложите выезд.",
          "В KyrgyzMap нажмите «Сохранить на телефоне». Эта копия остаётся в текущем браузере. Если установили KyrgyzMap, откройте и сохраните маршрут в самом приложении, затем выберите «Скачать офлайн-карту Кыргызстана». Проверьте срок действия, после правок нажмите «Обновить карту». Без сети доступны обзорная карта и сохранённые поездки. Чтобы построить новый путь или снова выгрузить GPX, понадобится связь.",
        ],
        map: returnToKochkor,
        mapLabel: "Открыть вариант с возвращением в Кочкор",
      },
      {
        heading: "Как потом изменить поездку в KyrgyzMap",
        paragraphs: [
          "Для этого в разделе «Мой маршрут» нажмите «Скачать файл». Сохраните файл с окончанием .kyrgyzmap.json. В нём будут порядок остановок и указанные ночёвки. На другом телефоне войдите в полную карту и в том же разделе нажмите «Загрузить из файла».",
          "GPX останется у вас и после окончания доступа. Он подходит для навигатора. Для восстановления поездки в KyrgyzMap нужен именно файл JSON. Загрузить туда GPX или PDF нельзя.",
        ],
      },
    ],
    tip: "Оба GPX скачиваются под одним именем. Первую копию я бы сразу назвал «Сон-Куль — Нарын.gpx», вторую — «Сон-Куль — обратно в Кочкор.gpx». На берегу останется выбрать нужную дорогу.",
  },
  en: {
    title: "Kyrgyzstan by 4×4 — a GPX route via Song-Kul",
    description: "Plan a 4×4 drive from Kochkor to Naryn via Song-Kul. Export your own GPX from KyrgyzMap, check all four tracks offline and keep an editable copy of the trip.",
    category: "4×4 routes",
    alt: "Two travellers checking a paper map on the bonnet of a 4×4 in the mountains of Kyrgyzstan",
    lead: "The first thing I look for at Song-Kul is the turn-off to the yurts. On this trip the lake pin sits about 280 metres from the road line as the crow flies. Where do you actually turn? I like to have that answer and the next day’s route to Naryn on my phone before I leave Kochkor.",
    tableTitle: "Two summer days in a 4×4",
    rows: [
      ["Day 1 · about 125 km", "Kochkor → Kalmak-Ashuu Pass → Song-Kul. Spend the night in a yurt."],
      ["Day 2 · about 114 km", "Song-Kul → 33 Parrots Pass → Naryn."],
      ["KyrgyzMap distances", "These follow the mapped roads between stops. Allow extra distance for the drive into camp."],
      ["Inside this GPX", "Five numbered waypoints and four separate tracks."],
    ],
    mapLabel: "Open all five stops on the map",
    relatedLabel: "Explore KyrgyzMap Premium",
    sections: [
      {
        heading: "How to export your own GPX route",
        paragraphs: [
          "Open the five stops using the map link above. Guests can see them all. Exporting takes an internet connection and active KyrgyzMap Premium access. The first time you verify your email, you get one calendar month of Premium free.",
          "Open “My route” and check the order. Song-Kul should be stop three and the 33 Parrots Pass stop four. If you’re driving in the opposite direction, reorder the stops before you export.",
          "In the map menu, tap “Add KyrgyzMap to your home screen”. In the installed app the same button reads “Offline map and export”. Scroll to “Export and favourites” and select “Route · GPX” to save KyrgyzMap-trip.gpx. The “All places · GPX” option exports a collection of points without any tracks between them.",
        ],
      },
      {
        heading: "Check the four tracks on your phone",
        paragraphs: [
          "While you have internet, download the map of Kyrgyzstan in a GPS app that reads GPX, such as OsmAnd. Tap the file in your phone’s downloads and open it in OsmAnd. If you’re asked which tracks to import, select all four and check that the waypoints are coming through too.",
          "Switch off Wi-Fi and mobile data. Close the app, reopen it and zoom in on both passes. Can you see the roads on the underlying map and your track all the way to Naryn? If the line disappears after the lake, check that tracks three and four are visible.",
        ],
      },
      {
        heading: "Why the track stops short of the lake pin",
        photo: {
          ...camp,
          alt: "The sun setting over Song-Kul between two yurts",
          caption: "Before leaving Kochkor, ask your host for two pins, one for the turn-off and one for the camp.",
        },
        paragraphs: [
          "Track two ends on the road and track three starts at the same spot. The Song-Kul pin is a little way off to one side. KyrgyzMap exports the road sections it has mapped. The dashed approach to the pin stays out of the GPX track.",
          "Save your host’s directions and coordinates separately in your GPS app. If you see a gap between two other waypoints, resist the temptation to drive a straight line between them. Ask locally who has driven that section today.",
        ],
      },
      {
        heading: "Keep a second route for a change in the weather",
        paragraphs: [
          "Ask local drivers whether both passes are open before you head up. If the descent over the 33 Parrots Pass looks uncertain, I’d also save a GPX for the return to Kochkor over Kalmak-Ashuu. Check again in the morning. If you can’t confirm the road is passable, wait.",
          "In KyrgyzMap, “Save on phone” keeps the trip in that browser. If you install KyrgyzMap, open and save the trip inside the app, then tap “Download offline map”. Check the expiry date and use “Update map” after any edits. The offline view shows an overview map and saved trips. You’ll need internet to calculate a new route or export another GPX.",
        ],
        map: returnToKochkor,
        mapLabel: "Open the return route to Kochkor",
      },
      {
        heading: "How to reopen the trip for editing",
        paragraphs: [
          "Under “My route”, select “Download file” and keep the file ending in .kyrgyzmap.json. It saves the order of your stops and any overnight stays you’ve entered. On another phone, sign in to the full map and choose “Open from file” under “My route”.",
          "The GPX stays on your device even after Premium expires. Use it in your GPS app. KyrgyzMap can only restore the trip from its own JSON file. It can’t import a GPX or PDF here.",
        ],
      },
    ],
    tip: "Both GPX downloads have the same default name. I’d rename the first one Song-Kul to Naryn.gpx and the second Song-Kul back to Kochkor.gpx. That way you can pick the right file at the lake without opening both.",
  },
  fr: {
    title: "Kirghizistan en 4x4 — trace GPX de Kochkor à Naryn",
    description: "De Kochkor à Naryn par le Son-Koul en 4×4. Exportez votre fichier GPX depuis KyrgyzMap, vérifiez les quatre traces hors ligne et gardez une copie modifiable.",
    category: "Itinéraires 4×4",
    alt: "Deux voyageurs étudient une carte sur le capot d’un 4×4 dans les montagnes du Kirghizistan",
    lead: "Au Son-Koul, je cherche d’abord où quitter la piste pour rejoindre les yourtes. Sur cet itinéraire, le repère du lac se trouve à environ 280 mètres du tracé à vol d’oiseau. Où faut-il tourner ? Avant de quitter Kochkor, je veux avoir la réponse sur mon téléphone, ainsi que l’itinéraire du lendemain jusqu’à Naryn.",
    tableTitle: "Deux jours en 4×4 en été",
    rows: [
      ["Jour 1 · environ 125 km", "Kochkor → col de Kalmak-Ashuu → Son-Koul. Nuit en yourte."],
      ["Jour 2 · environ 114 km", "Son-Koul → col des 33 Perroquets → Naryn."],
      ["Distances sur KyrgyzMap", "Le calcul suit les routes cartographiées entre les étapes. Ajoutez le trajet jusqu’au camp."],
      ["Dans ce fichier GPX", "Cinq points de passage numérotés et quatre traces distinctes."],
    ],
    mapLabel: "Voir les cinq étapes sur la carte",
    relatedLabel: "Découvrir KyrgyzMap Premium",
    sections: [
      {
        heading: "Comment exporter votre itinéraire au format GPX",
        paragraphs: [
          "Ouvrez l’itinéraire à l’aide du bouton ci-dessus. Les cinq étapes sont visibles sans compte. Pour exporter le GPX, il faut une connexion internet et un accès actif à KyrgyzMap Premium. La première confirmation de votre adresse e-mail vous donne droit à un mois calendaire gratuit.",
          "Dans « Mon itinéraire », vérifiez l’ordre des étapes. Le Son-Koul vient en troisième position et le col des 33 Perroquets en quatrième. Si vous roulez dans l’autre sens, inversez l’ordre des étapes avant l’export.",
          "Dans le menu de la carte, touchez « Ajouter KyrgyzMap à l’écran d’accueil ». Dans l’application installée, ce bouton s’appelle « Carte hors ligne et export ». Descendez jusqu’à « Export et favoris » et choisissez « Itinéraire · GPX » pour télécharger KyrgyzMap-trip.gpx. L’option « Tous les lieux · GPX » donne les points du catalogue sans les traces qui les relient.",
        ],
      },
      {
        heading: "Tester les quatre traces sur votre téléphone",
        paragraphs: [
          "Tant que vous avez du réseau, téléchargez la carte du Kirghizistan dans une application GPS qui lit les fichiers GPX, par exemple OsmAnd. Depuis le dossier des téléchargements de votre téléphone, ouvrez le fichier dans OsmAnd. Si l’application vous demande quelles traces importer, sélectionnez les quatre et vérifiez que les points de passage sont inclus.",
          "Coupez le Wi-Fi et les données mobiles. Fermez l’application, rouvrez-la et zoomez sur les deux cols. Voyez-vous à la fois les routes du fond de carte et votre tracé jusqu’à Naryn ? Si le trait disparaît après le lac, vérifiez que les traces 3 et 4 sont bien affichées.",
        ],
      },
      {
        heading: "Pourquoi la trace s’arrête avant le repère du lac",
        photo: {
          ...camp,
          alt: "Coucher de soleil sur le Son-Koul entre deux yourtes",
          caption: "Avant de quitter Kochkor, demandez à votre hôte les coordonnées du camp et celles de l’embranchement qui y mène.",
        },
        paragraphs: [
          "La deuxième trace s’arrête sur la piste. La troisième repart du même endroit, un peu à l’écart du repère du Son-Koul. KyrgyzMap exporte uniquement les tronçons cartographiés. Le dernier bout en pointillé vers le repère ne figure donc pas dans la trace GPX.",
          "Enregistrez à part les indications de votre hôte dans votre application GPS. Si le tracé s’interrompt ailleurs, évitez de rejoindre le point suivant en ligne droite. Demandez sur place qui a emprunté cette piste le jour même.",
        ],
      },
      {
        heading: "Prévoir un autre chemin si le temps change",
        paragraphs: [
          "Avant de monter, renseignez-vous auprès des conducteurs sur l’ouverture des deux cols. Si la descente par les 33 Perroquets est incertaine, je vous conseille de garder aussi le GPX du retour vers Kochkor par Kalmak-Ashuu. Vérifiez à nouveau l’état de la piste le matin. Dans le doute, reportez le départ.",
          "Dans KyrgyzMap, « Enregistrer sur le téléphone » conserve votre itinéraire dans le navigateur utilisé. Si vous installez KyrgyzMap, ouvrez et enregistrez le trajet dans l’application, puis touchez « Télécharger la carte hors ligne ». Vérifiez la date d’expiration et choisissez « Mettre à jour la carte » après chaque modification. Hors ligne, vous pouvez consulter la carte d’ensemble et vos itinéraires enregistrés. Il faut une connexion pour calculer un autre trajet ou exporter un nouveau GPX.",
        ],
        map: returnToKochkor,
        mapLabel: "Voir le retour à Kochkor par Kalmak-Ashuu",
      },
      {
        heading: "Comment reprendre votre itinéraire pour le modifier",
        paragraphs: [
          "Dans « Mon itinéraire », touchez « Télécharger le fichier ». Conservez le fichier qui se termine par .kyrgyzmap.json. Il contient vos étapes dans l’ordre et les nuitées que vous avez indiquées. Sur un autre téléphone, connectez-vous à la carte complète puis, dans « Mon itinéraire », choisissez « Ouvrir un fichier ».",
          "Vous gardez le GPX pour votre application GPS même après l’expiration de Premium. Pour restaurer le voyage, KyrgyzMap accepte uniquement son propre fichier JSON. Les formats GPX et PDF ne permettent pas cette opération.",
        ],
      },
    ],
    tip: "Les deux fichiers GPX portent le même nom par défaut. Je vous conseille de les renommer dès le téléchargement, par exemple « Son-Koul vers Naryn.gpx » et « Son-Koul retour Kochkor.gpx ». Au bord du lac, vous saurez tout de suite lequel ouvrir.",
  },
  it: {
    title: "Kirghizistan in 4x4 — traccia GPX da Kochkor a Naryn",
    description: "Da Kochkor a Naryn in 4×4 passando per il Song-Kul. Esporta il GPX da KyrgyzMap, verifica le quattro tracce offline e conserva una copia da modificare.",
    category: "Itinerari in 4×4",
    alt: "Due viaggiatori studiano la carta sul cofano di un fuoristrada tra le montagne del Kirghizistan",
    lead: "Al Song-Kul la prima cosa che cerco è il bivio per le yurte. In questo itinerario il segnaposto del lago è a circa 280 metri in linea d’aria dal tracciato della strada. Dove si svolta? Prima di lasciare Kochkor voglio avere sul telefono sia la risposta sia il percorso del giorno dopo fino a Naryn.",
    tableTitle: "Due giorni d’estate in fuoristrada",
    rows: [
      ["Giorno 1 · circa 125 km", "Kochkor → passo Kalmak-Ashuu → Song-Kul. Notte in yurta."],
      ["Giorno 2 · circa 114 km", "Song-Kul → passo dei 33 Pappagalli → Naryn."],
      ["Distanze su KyrgyzMap", "Il calcolo segue le strade mappate tra le tappe. Aggiungi il tragitto fino al campo."],
      ["Nel file GPX", "Cinque punti di passaggio numerati e quattro tracce separate."],
    ],
    mapLabel: "Apri le cinque tappe sulla mappa",
    relatedLabel: "Scopri KyrgyzMap Premium",
    sections: [
      {
        heading: "Come esportare il percorso in formato GPX",
        paragraphs: [
          "Apri l’itinerario con il pulsante qui sopra. Tutte e cinque le tappe sono visibili anche senza account. Per esportare il GPX ti servono una connessione e un accesso attivo a KyrgyzMap Premium. Alla prima conferma dell’indirizzo email, Premium è gratuito per un mese di calendario.",
          "Apri «Il mio itinerario» e controlla l’ordine delle tappe. Il Song-Kul è la terza tappa, il passo dei 33 Pappagalli la quarta. Se viaggi in senso opposto, inverti l’ordine prima di esportare il file.",
          "Nel menu della mappa tocca «Aggiungi KyrgyzMap alla schermata Home». Nell’app installata il pulsante si chiama «Mappa offline ed esportazione». Scorri fino a «Esportazione e preferiti» e scegli «Itinerario · GPX» per scaricare KyrgyzMap-trip.gpx. Con «Tutti i luoghi · GPX» scarichi i punti del catalogo senza le tracce che li collegano.",
        ],
      },
      {
        heading: "Come controllare le quattro tracce sul telefono",
        paragraphs: [
          "Finché hai campo, scarica la mappa del Kirghizistan in un’app GPS che legga i GPX, per esempio OsmAnd. Dalla cartella dei download del telefono apri il file con OsmAnd. Se l’app ti chiede quali tracce importare, selezionale tutte e quattro e verifica che siano inclusi anche i punti di passaggio.",
          "Disattiva il Wi-Fi e i dati mobili. Chiudi l’app, riaprila e ingrandisci la mappa in corrispondenza di entrambi i passi. Vedi le strade sulla mappa di base e il tuo tracciato fino a Naryn? Se la linea sparisce dopo il lago, controlla che le tracce 3 e 4 siano visibili.",
        ],
      },
      {
        heading: "Perché la traccia si ferma prima del segnaposto del lago",
        photo: {
          ...camp,
          alt: "Tramonto sul Song-Kul tra due yurte",
          caption: "Prima di partire da Kochkor chiedi a chi ti ospita le coordinate del campo e quelle del bivio per raggiungerlo.",
        },
        paragraphs: [
          "La seconda traccia termina sulla strada e la terza riparte dallo stesso punto, a una certa distanza dal segnaposto del Song-Kul. KyrgyzMap esporta solo i tratti di strada mappati. Il tratteggio che li collega al segnaposto resta fuori dalla traccia GPX.",
          "Salva a parte nel navigatore le indicazioni e le coordinate che ti ha inviato chi gestisce il campo. Se altrove manca un tratto, evita di puntare in linea retta verso la tappa successiva. Chiedi sul posto chi ha percorso quella strada in giornata.",
        ],
      },
      {
        heading: "Un percorso alternativo se cambia il tempo",
        paragraphs: [
          "Prima di salire chiedi agli automobilisti del posto se entrambi i passi sono aperti. Se hai dubbi sulla discesa dai 33 Pappagalli, ti consiglio di salvare anche il GPX per tornare a Kochkor dal Kalmak-Ashuu. Ricontrolla le condizioni al mattino. Se non hai conferma che la strada sia percorribile, rimanda la partenza.",
          "In KyrgyzMap, «Salva sul telefono» conserva il viaggio nel browser che stai usando. Se installi KyrgyzMap, apri e salva il percorso nell’app, poi tocca «Scarica mappa offline». Controlla la data di scadenza e dopo ogni modifica scegli «Aggiorna mappa». Senza rete puoi consultare la mappa generale e gli itinerari salvati. Per calcolare un nuovo percorso o esportare un altro GPX serve una connessione.",
        ],
        map: returnToKochkor,
        mapLabel: "Vedi il ritorno a Kochkor dal Kalmak-Ashuu",
      },
      {
        heading: "Come riaprire l’itinerario per modificarlo",
        paragraphs: [
          "In «Il mio itinerario» tocca «Scarica file» e conserva il file che termina in .kyrgyzmap.json. Contiene le tappe in ordine e i pernottamenti che hai indicato. Su un altro telefono accedi alla mappa completa e scegli «Apri da file» in «Il mio itinerario».",
          "Il GPX rimane a tua disposizione per il navigatore anche quando scade Premium. Per ripristinare il viaggio in KyrgyzMap serve il file JSON creato dalla mappa. Qui non si possono importare GPX o PDF.",
        ],
      },
    ],
    tip: "I due file GPX hanno lo stesso nome predefinito. Appena li scarichi ti consiglio di rinominarli «Song-Kul verso Naryn.gpx» e «Song-Kul ritorno a Kochkor.gpx». In riva al lago saprai subito quale aprire.",
  },
};
