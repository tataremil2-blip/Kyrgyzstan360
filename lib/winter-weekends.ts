import type { Locale } from "./i18n";
import tourRoutes from "./trip-pdf/tour-routes.json";

export const weekendSlugs = ["ski-weekend-bishkek", "ski-weekend-almaty"] as const;
export type WeekendSlug = typeof weekendSlugs[number];
export function isWeekendSlug(slug: string): slug is WeekendSlug {
  return weekendSlugs.some(value => value === slug);
}

export const weekendImages: Record<WeekendSlug, string> = {
  "ski-weekend-bishkek": "/winter/expedition/chairlift-snow.jpg",
  "ski-weekend-almaty": "/winter/expedition/snowboarders-slope.jpg",
};

export function weekendCopy(slug: WeekendSlug, lang: Locale) {
  const bishkek = slug === "ski-weekend-bishkek";
  const city = bishkek ? (lang === "ru" ? "Бишкек" : lang === "fr" ? "Bichkek" : "Bishkek") : (lang === "ru" ? "Алматы" : "Almaty");
  const from = bishkek ? "Бишкека" : "Алматы";
  const image = weekendImages[slug];
  if (lang === "fr") {
    const route = tourRoutes.find(item => item.id === slug)!;
    const depart = bishkek ? "de Bichkek" : "d’Almaty";
    return {
      city, image, title: route.title.fr,
      subtitle: bishkek
        ? "Départ de Bichkek le vendredi soir pour deux nuits à Karakol. Le samedi, on skie à Ala-Too, près de Jyrgalan. Le dimanche, on profite des pistes de Karakol avant de reprendre la route."
        : "Le vendredi, nous quittons Almaty pour deux nuits à Karakol. Après une journée à Ala-Too le samedi, on skie à Karakol le dimanche. L’heure de la dernière descente dépend des horaires du poste-frontière.",
      photoAlt: bishkek ? "Télésiège au-dessus d’une forêt enneigée au Kirghizistan" : "Snowboardeurs sur une pente enneigée",
      price: bishkek ? "17 000 KGS (≈ 194 $)" : "à partir de 26 200 KGS (≈ 300 $)",
      priceLabel: "par personne", duration: "3 jours / 2 nuits", group: "Jusqu’à 4 personnes",
      priceNote: bishkek
        ? "Le week-end coûte 17 000 KGS (environ 194 $) par personne hors jours fériés et Nouvel An. Pour ces dates, demandez-nous un devis."
        : "À partir de 26 200 KGS (environ 300 $) par personne. Le tarif dépend des dates et du nombre de participants. Pour les fêtes, demandez-nous un devis.",
      days: route.days.map(day => [day.title.fr, day.description.fr]),
      includes: ["Trajet aller-retour et transferts vers les deux stations en 4×4 Lexus LX 470.", "Deux nuits à l’hôtel à Karakol.", "Accompagnement par un moniteur de snowboard.", "Groupe de quatre personnes maximum."],
      excludes: ["Forfaits de ski.", "Déjeuners et dîners.", "Entrée aux sources chaudes ou au sauna, si vous le souhaitez."],
      extra: "Au moment de réserver, demandez-nous ce qui est prévu pour les petits déjeuners, la location du matériel et les cours supplémentaires.",
      customTitle: "Un séjour privé aux dates de votre choix",
      custom: bishkek
        ? "Au départ de Bichkek, prévoyez au moins trois jours. Pour un groupe de quatre personnes maximum, le tarif commence à 17 000 KGS (environ 194 $) par personne. Nous fixons ensemble les dates et l’itinéraire avant de vous confirmer le prix."
        : "Pour un départ privé d’Almaty, indiquez-nous vos dates et le nombre de jours dont vous disposez. Nous vous proposerons un itinéraire et un devis.",
      faq: [
        ["Où passe-t-on les deux nuits ?", "À Karakol, dans le même hôtel. Le samedi, vous pouvez y laisser vos bagages pendant la journée à Ala-Too, près de Jyrgalan."],
        ["Y a-t-il du cat-ski au programme ?", "Ce week-end se déroule sur les pistes des deux stations, à ski ou en snowboard. Pour du hors-piste avec un guide et des montées en chenillette, consultez notre séjour freeride de huit jours."],
        ["Peut-on partir en semaine ?", "Oui, nous pouvons organiser un séjour privé à d’autres dates sur demande."],
        ["Les forfaits de ski sont-ils compris ?", "Les forfaits des deux stations se règlent séparément."],
        ["À quelle heure rentre-t-on le dimanche ?", bishkek
          ? "Le retour à Bichkek est prévu en fin de soirée. Si vous avez une correspondance, prévoyez une marge pour les aléas de la route en hiver."
          : "Nous prévoyons d’arriver à Almaty en fin de soirée. Le temps passé sur les pistes le dimanche dépend des horaires du poste-frontière et du temps d’attente à prévoir."],
        ...(bishkek ? [] : [["Quels documents faut-il pour franchir la frontière ?", "Avant le départ, nous vérifions avec vous l’itinéraire, les formalités en vigueur et les documents de voyage nécessaires."]]),
      ],
      context: `Quelles sont les disponibilités pour le week-end de ski à Ala-Too Resort et à Karakol au départ ${depart} ?`,
      customContext: `Je souhaite un devis pour un séjour privé au ski à Ala-Too Resort au départ ${depart}, aux dates indiquées.`,
    };
  }
  if (lang === "it") {
    const route = tourRoutes.find(item => item.id === slug)!;
    return {
      city, image, title: route.title.it,
      subtitle: bishkek
        ? "Partiamo da Bishkek venerdì sera e dormiamo due notti a Karakol. Sabato sciamo ad Ala-Too, vicino a Jyrgalan. Domenica ci aspettano le piste di Karakol prima del rientro."
        : "Venerdì partiamo da Almaty per Karakol, dove trascorriamo due notti. Sabato sciamo ad Ala-Too e domenica a Karakol. Decidiamo a che ora fare l’ultima discesa in base agli orari del valico di frontiera.",
      photoAlt: bishkek ? "Seggiovia sopra un bosco innevato in Kirghizistan" : "Snowboarder su un pendio innevato",
      price: bishkek ? "17 000 KGS (≈ $194)" : "da 26 200 KGS (≈ $300)",
      priceLabel: "a persona", duration: "3 giorni / 2 notti", group: "Fino a 4 persone",
      priceNote: bishkek
        ? "Il weekend costa 17 000 KGS (circa 194 USD) a persona. Per Capodanno e le altre festività chiedici un preventivo."
        : "Da 26 200 KGS (circa 300 USD) a persona. Il prezzo dipende dalle date e dal numero di partecipanti. Per le festività chiedici un preventivo.",
      days: route.days.map(day => [day.title.it, day.description.it]),
      includes: ["Viaggio di andata e ritorno e trasferimenti alle piste in fuoristrada Lexus LX 470.", "Due notti in hotel a Karakol.", "Accompagnamento di un maestro di snowboard.", "Gruppo di massimo quattro persone."],
      excludes: ["Skipass.", "Pranzi e cene.", "Ingresso facoltativo alle terme o alla sauna."],
      extra: "Al momento della prenotazione chiedici informazioni sul noleggio dell’attrezzatura, sulle colazioni e sulle lezioni extra.",
      customTitle: "Un viaggio privato nelle date che preferisci",
      custom: bishkek
        ? "Partiamo da Bishkek per un minimo di tre giorni. Per gruppi fino a quattro persone il prezzo parte da 17 000 KGS (circa 194 USD) a persona. Concordiamo insieme l’itinerario, le date e il prezzo finale."
        : "Per un viaggio privato da Almaty, indicaci le date e quanti giorni hai a disposizione. Ti proporremo un itinerario e un preventivo.",
      faq: [
        ["Dove dormiamo?", "Trascorriamo entrambe le notti nello stesso hotel a Karakol. Sabato puoi lasciare i bagagli in hotel mentre andiamo ad Ala-Too, vicino a Jyrgalan."],
        ["Il weekend prevede il catski?", "In questi due giorni si scia o si fa snowboard sulle piste dei due comprensori. Per il fuoripista con guida e risalita in gatto delle nevi, dai un’occhiata al nostro viaggio freeride di otto giorni."],
        ["Posso partire in altri giorni?", "Sì, puoi richiedere un viaggio privato nelle date che preferisci."],
        ["Lo skipass è incluso?", "Gli skipass di entrambe le stazioni si pagano a parte."],
        ["A che ora si rientra domenica?", bishkek
          ? "L’arrivo a Bishkek è previsto in tarda serata. Se devi prendere un altro mezzo, tieni un po’ di margine per eventuali rallentamenti sulle strade in inverno."
          : "Prevediamo di arrivare ad Almaty in tarda serata. Il tempo a disposizione per sciare domenica dipende dagli orari del valico e dalle possibili code alla frontiera."],
        ...(bishkek ? [] : [["Come funziona il passaggio della frontiera?", "Prima di partire verifichiamo insieme l’itinerario, le condizioni di ingresso in vigore e i documenti necessari."]]),
      ],
      context: `Vorrei sapere in quali date è disponibile il weekend sugli sci ad Ala-Too Resort e Karakol con partenza da ${city}.`,
      customContext: `Vorrei un preventivo per un viaggio privato sugli sci ad Ala-Too Resort con partenza da ${city} nelle date indicate.`,
    };
  }
  const price = bishkek ? (lang === "ru" ? "17 000 сом (≈ $194)" : "KGS 17,000 (≈ $194)") : (lang === "ru" ? "от 26 200 KGS (≈ $300)" : "from 26 200 KGS (≈ $300)");
  if (lang === "ru") return {
    city, image, price, title: `Ала-Тоо Резорт и Каракол — горнолыжный тур из ${from}`,
    subtitle: `Два дня катания на лыжах и сноуборде, горы и горячие источники. Выезд из ${from} в пятницу${bishkek ? " вечером" : ""}, возвращение в воскресенье ночью.`,
    photoAlt: bishkek ? "Подъёмник среди снежного леса в Кыргызстане" : "Сноубордисты на заснеженном горном склоне",
    priceLabel: "за человека", duration: "3 дня / 2 ночи", group: "До 4 человек",
    priceNote: bishkek ? "Цена на обычные выходные — 17 000 сом (≈ $194) с человека. На праздничные и новогодние даты стоимость уточняйте." : "Цена от 26 200 KGS (≈ $300) с человека. Итоговая стоимость зависит от дат и состава группы; на праздничные даты уточняйте.",
    days: [
      ["Пятница — дорога в Каракол", bishkek ? "Вечером выезжаем из Бишкека, приезжаем в Каракол и размещаемся в гостинице." : "Время выезда из Алматы согласуем заранее с учётом графика выбранного КПП. В Караколе заселяемся в гостиницу."],
      ["Суббота — Ala-Too Resort", "Полноценный день катания на новом курорте в районе Жыргалана. Вечером по желанию отдыхаем в горячих источниках или бане."],
      ["Воскресенье — горнолыжная база Каракол", bishkek ? "Второй день катания на базе Каракол. После катания выезжаем обратно и возвращаемся в Бишкек ночью. Время зависит от дороги и условий поездки." : "Катаемся на базе Каракол. Время выезда выбираем по графику КПП, оставляя запас на дорогу и очередь на границе. В Алматы возвращаемся ночью."],
    ],
    includes: ["Трансфер туда и обратно и поездки до курортов на комфортном внедорожнике Lexus LX 470.", "Проживание в Караколе (2 ночи).", "Сопровождение сноуборд-инструктора.", "Небольшая группа."],
    excludes: ["Ски-пассы.", "Обеды и ужины.", "Горячие источники и баня — по желанию, отдельно."],
    extra: "Аренду снаряжения, завтраки и дополнительные занятия уточняйте при бронировании.",
    customTitle: "Индивидуальный тур в любые даты",
    custom: bishkek ? "Выезд из Бишкека по запросу, от 3 дней, от 17 000 сом (≈ $194) с человека при группе до 4 человек. Маршрут, даты и итоговую цену согласуем индивидуально." : "Можем организовать индивидуальный выезд из Алматы по запросу. Даты, продолжительность, маршрут и цену согласуем отдельно.",
    faq: [
      ["Можно ли поехать в другие дни?", "Да, индивидуальный выезд возможен по запросу."],
      ["Включены ли ски-пассы?", "Нет, ски-пассы оплачиваются отдельно."],
      ["Когда возвращаемся?", "В воскресенье ночью; точное время зависит от дорожных условий."],
      ...(bishkek ? [] : [["Как проходит поездка через границу?", "Перед выездом согласуем маршрут, актуальные условия пересечения границы и необходимые документы."]]),
    ],
    context: `Хочу горнолыжный тур на Ала-Тоо Резорт и Каракол из ${from} на выходные.`,
    customContext: `Хочу индивидуальный горнолыжный тур на Ала-Тоо Резорт из ${from}. Уточните стоимость на мои даты.`,
  };
  return {
    city, image, price, title: `Ala-Too Resort & Karakol Ski Weekend from ${city}`,
    subtitle: bishkek
      ? "Leave Bishkek on Friday evening and spend two nights in Karakol. Ski Ala-Too on Saturday and Karakol Ski Resort on Sunday before the drive home."
      : "Travel from Almaty to Karakol on Friday. Spend Saturday at Ala-Too and ski in Karakol on Sunday, with time set aside for the border crossing on the way home.",
    photoAlt: bishkek ? "Chairlift above a snow-covered forest in Kyrgyzstan" : "Snowboarders on a snowy mountain slope",
    priceLabel: "per person", duration: "3 days / 2 nights", group: "Up to 4 guests",
    priceNote: bishkek ? "Regular weekends: KGS 17,000 (≈ $194) per person. Please ask for a quote for public holidays and New Year dates." : "From 26 200 KGS (≈ $300) per person. The final price depends on dates and group size; please ask for holiday rates.",
    days: [
      ["Friday — travel to Karakol", bishkek ? "Leave Bishkek in the evening, arrive in Karakol and check into your hotel." : "We confirm the departure time from Almaty in advance based on the opening hours of the chosen border crossing. Check into your hotel in Karakol."],
      ["Saturday — Ala-Too Resort", "Spend a full day skiing or snowboarding at the resort near Jyrgalan. Relax at optional hot springs or a sauna in the evening."],
      ["Sunday — Karakol Ski Resort", bishkek ? "A second riding day at Karakol Ski Resort. After riding, return to Bishkek, arriving late on Sunday night, subject to road and travel conditions." : "Ski at Karakol Ski Resort. We plan the return journey around border opening hours, allowing time for the drive and queues. Expect to reach Almaty late on Sunday."],
    ],
    includes: ["Round-trip transport and resort transfers in a comfortable Lexus LX 470 4×4.", "Two nights of accommodation in Karakol.", "Snowboard instructor accompaniment.", "Small-group travel."],
    excludes: ["Lift passes.", "Lunches and dinners.", "Optional hot springs and sauna."],
    extra: "Please confirm equipment rental, breakfasts and additional lessons when booking.",
    customTitle: "Private ski trips on request",
    custom: bishkek ? "Depart from Bishkek on your chosen dates for 3 days or more, from KGS 17,000 (≈ $194) per person for a group of up to 4 guests. We will confirm the route, dates and final price with you." : "Private departures from Almaty are available on request. We will agree the dates, duration, route and price with you.",
    faq: [
      ["Where do we stay?", "Both nights are in Karakol. You can leave your luggage at the hotel on Saturday while we drive to Ala-Too Resort near Jyrgalan."],
      ["Is this a cat skiing trip?", "This weekend is for skiing and snowboarding on resort runs. For guided snowcat days, look at our eight-day freeride itinerary."],
      ["Can I travel on other dates?", "Yes, private departures are available on request."],
      ["Are lift passes included?", "No, lift passes are paid separately."],
      ["When do we get back?", bishkek
        ? "We expect to reach Bishkek late on Sunday. Allow extra time for winter road conditions if you have a connection."
        : "Plan for a late Sunday arrival in Almaty. We set the departure time from the slopes around the border crossing hours, so the time available for skiing on Sunday can vary."],
      ...(bishkek ? [] : [["How does the border crossing work?", "Before departure, we confirm the route, current crossing requirements and necessary travel documents."]]),
    ],
    context: `I would like the Ala-Too Resort and Karakol ski weekend from ${city}.`,
    customContext: `I would like a private Ala-Too Resort ski trip from ${city}. Please quote my preferred dates.`,
  };
}
