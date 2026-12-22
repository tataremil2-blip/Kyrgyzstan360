// Emil's advice for planning a trip. These notes never assert live road status.
const permit = {
  ru: "Напишите Эмилю минимум за две недели до выезда. Для иностранных граждан он обычно оформляет пропуск на месяц. Сверьте даты и район поездки с выданным пропуском.",
  en: "Contact Emil at least two weeks before departure. He usually arranges a one-month permit for foreign visitors. Check the dates and area on your issued permit.", it: "Contatta Emil almeno due settimane prima della partenza. Di solito procura ai visitatori stranieri un permesso di un mese. Controlla date e zona sul permesso rilasciato.",
};

const kelSuu = {
  place: {ru: "Кель-Суу", en: "Kel-Suu", it: "Kel-Suu"},
  headline: {ru: "Пропуск за 40 € · заявка за 2 недели", en: "€40 permit service · apply 2 weeks ahead", it: "Servizio permessi 40 € · fai richiesta 2 settimane prima"},
  text: {
    ru: [
      "Для поездки к озеру каждому участнику нужен погранпропуск и организованное сопровождение. В 2026–2027 годах оформление через Эмиля стоит 40 €. До заказа мы подтвердим сумму в сомах. Уточните, входит ли оно в выбранный тур.",
      permit.ru,
      "Летом до начала тропы лучше ехать на полноприводном кроссовере. Даже летом бывает снег. На само озеро выезжать нельзя. Зимой не выезжайте одной машиной. Можно присоединиться к экспедиции Эмиля.",
    ],
    en: [
      "Everyone visiting the lake needs a border permit and an organised tour. Emil charges €40 to arrange the permit in 2026–2027. We’ll confirm the fee in KGS before you order. Ask whether your tour includes this service.",
      permit.en,
      "Even in summer it can snow on the approach. Emil recommends an all-wheel-drive crossover to reach the trailhead. Vehicles are prohibited on the lake. In winter, avoid travelling in a single vehicle. You can join Emil’s expedition.",
    ],
    it: [
      "Per visitare il lago, ogni persona deve avere un permesso di frontiera e partecipare a un tour organizzato. Nel 2026–2027 Emil chiede 40 € per il servizio di rilascio del permesso. Ti confermeremo la cifra in som prima dell’ordine. Chiedi se è inclusa nel tour.",
      permit.it,
      "Sulla strada può nevicare anche in estate. Emil consiglia un crossover a trazione integrale per raggiungere l’inizio del sentiero. È vietato guidare sul lago. In inverno evita di viaggiare con un solo veicolo. Puoi unirti alla spedizione di Emil.",
    ],
  },
  contact: {ru: "Уточнить пропуск или тур", en: "Ask about a permit or tour", it: "Chiedi del permesso o del tour"},
};

const enilchek = {
  place: {ru: "Чон-Ашуу и Энильчек", en: "Chon-Ashuu Pass and Enilchek", it: "Passo Chon-Ashuu ed Enilchek"},
  headline: {ru: "Погранпропуск · заявка за 2 недели", en: "Border permit · apply 2 weeks ahead", it: "Permesso di frontiera · fai richiesta 2 settimane prima"},
  text: {
    ru: [
      "Для поездки в Энильчек нужен погранпропуск. " + permit.ru,
      "По опыту Эмиля, на кроссовере можно проехать через Чон-Ашуу в любое время года, когда перевал открыт. Зимой дорогу чистят, но после снегопадов проезд могут закрыть. Проверьте обстановку перед выездом.",
      "К источникам Кара-Таш и к штольне можно подъехать на машине. Уточните у гида, где остановиться. Вход в горные выработки в программу тура не входит.",
    ],
    en: [
      "You need a border permit for Enilchek. " + permit.en,
      "In Emil’s experience, a crossover can reach the village in any season when Chon-Ashuu Pass is open. The road is cleared in winter, but snow can cause closures. Check conditions before setting out.",
      "You can drive up to Kara-Tash hot springs and the mine tunnel. Ask your guide where to stop. The tour does not include entering the mine workings.",
    ],
    it: [
      "Per Enilchek serve un permesso di frontiera. " + permit.it,
      "Secondo l’esperienza di Emil, un crossover può raggiungere il villaggio in ogni stagione quando il passo Chon-Ashuu è aperto. In inverno la strada viene sgomberata, ma dopo le nevicate può chiudere. Controlla le condizioni prima di partire.",
      "Le sorgenti termali di Kara-Tash e la galleria della miniera sono raggiungibili in auto. Chiedi alla guida dove fermarti. Il tour non prevede l’ingresso in miniera.",
    ],
  },
  contact: {ru: "Уточнить пропуск и проезд", en: "Ask about permits and access", it: "Chiedi dei permessi e dell’accesso"},
};

const kegen = {
  place: {ru: "Кеген — Каркыра", en: "Kegen–Karkyra", it: "Kegen–Karkyra"},
  checkpoint: true,
  headline: {ru: "До 17:00 по Бишкеку · зимой 4×4", en: "Before 17:00 Bishkek time · 4×4 in winter", it: "Prima delle 17:00, ora di Bishkek · 4×4 in inverno"},
  text: {
    ru: [
      "На пути между Алматы и Караколом Эмиль рекомендует пройти границу до 17:00 по Бишкеку (16:00 по Алматы). Оставьте запас на очередь. Перед выездом проверьте часы работы обеих сторон на вашу дату.",
      "Зимой выбирайте для этого маршрута только полноприводный внедорожник 4×4.",
    ],
    en: [
      "Between Almaty and Karakol, Emil recommends completing the crossing before 17:00 Bishkek time (16:00 in Almaty). Allow time for queues. Check both checkpoints’ opening hours for your travel date.",
      "In winter, use a 4×4 off-road vehicle for this route.",
    ],
    it: [
      "Tra Almaty e Karakol, Emil consiglia di passare la frontiera prima delle 17:00, ora di Bishkek (16:00 ad Almaty). Calcola il tempo per la coda. Verifica gli orari di entrambi i posti di frontiera per la data del viaggio.",
      "In inverno scegli un fuoristrada 4×4 per questo itinerario.",
    ],
  },
};

const songKul = {
  place: {ru: "Сон-Куль", en: "Song-Kul", it: "Song-Kul"},
  headline: {ru: "Лучше летом · зимой по согласованию", en: "Best in summer · winter by arrangement", it: "Ideale in estate · in inverno su richiesta"},
  text: {
    ru: [
      "Эмиль рекомендует лето. Для поездки с мая по ноябрь заранее уточните, какой перевал открыт. В мае снег ещё может лежать на дороге, а осенью отдельные подъезды закрываются уже в октябре.",
      "Зимой дороги к озеру обычно не чистят. Не планируйте самостоятельный проезд. Эмиль может организовать выезд на двух машинах, если позволят условия.",
    ],
    en: [
      "Emil recommends summer. For trips from May through November, check which pass is open. Snow can linger into May and some approaches close as early as October.",
      "The roads are usually not cleared in winter. Avoid driving independently. Emil can arrange a two-vehicle expedition if conditions allow.",
    ],
    it: [
      "Emil consiglia l’estate. Da maggio a novembre verifica quali passi sono aperti. A maggio può esserci ancora neve e alcune strade chiudono già a ottobre.",
      "In inverno di solito le strade non vengono sgomberate. Evita di guidare in autonomia. Se le condizioni lo permettono, Emil può organizzare una spedizione con due veicoli.",
    ],
  },
  contact: {ru: "Обсудить поездку на Сон-Куль", en: "Plan a Song-Kul trip", it: "Pianifica un viaggio a Song-Kul"},
  seasonalTrip: true,
};

const tosor = {
  place: {ru: "Перевал Тосор", en: "Tosor Pass", it: "Passo Tosor"},
  headline: {ru: "Май–август · подготовленный 4×4", en: "May–August · equipped 4×4", it: "Maggio–agosto · 4×4 attrezzato"},
  text: {
    ru: [
      "Эмиль рекомендует пересекать Тосор летом и рассматривает даты только с мая по август. В мае часто лежит снег. Перед выездом из Нарына подтвердите проезд с местным гидом, иначе выбирайте объезд.",
      "Нужны подготовленный внедорожник 4×4 и опыт езды по бездорожью. На легковой машине или низком кроссовере выбирайте другой путь.",
    ],
    en: [
      "Emil recommends a summer crossing of Tosor Pass and only considers May to August. Snow is common in May. Confirm passage with a local guide before leaving Naryn or take another route.",
      "You need a properly equipped 4×4 and off-road driving experience. Choose another route if you have a passenger car or a low-clearance crossover.",
    ],
    it: [
      "Emil consiglia di attraversare il passo Tosor in estate e prende in considerazione solo le date da maggio ad agosto. A maggio spesso c’è neve. Prima di lasciare Naryn conferma la percorribilità con una guida locale o scegli un’altra strada.",
      "Servono un 4×4 attrezzato ed esperienza di guida fuoristrada. Con un’auto normale o un crossover basso scegli un’altra strada.",
    ],
  },
};

/** @typedef {{ru:string,en:string,it:string}} Copy
 * @typedef {{place:Copy,headline:Copy,text:{ru:string[],en:string[],it:string[]},contact?:Copy,seasonalTrip?:boolean,checkpoint?:boolean}} Advice */
/** @type {Map<string,Advice>} */
const places = new Map([
  ["kel-suu", kelSuu], ["sonkol", songKul], ["kegen-border", kegen], ["tosor-pass", tosor],
  ["enilchek", enilchek], ["enilchek-hot-adit", enilchek], ["enilchek-hot-springs", enilchek],
]);

/** Include each area once, in travel order, even on a return journey.
 * @param {string[]} ids */
export function guideAdvice(ids) {
  /** @type {Set<Advice>} */
  const notes = new Set();
  for (const id of ids) {
    const note = places.get(id);
    if (note) notes.add(note);
  }
  return [...notes];
}
