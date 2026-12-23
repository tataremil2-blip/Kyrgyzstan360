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
    return {
    city, image, title: route.title.fr,
    subtitle: `Deux jours de ski ou de snowboard, avec une halte aux sources chaudes en option. Départ de ${city} le vendredi${bishkek ? " soir" : ""}, retour tard le dimanche soir.`,
    photoAlt: bishkek ? "Télésiège au-dessus d’une forêt enneigée au Kirghizistan" : "Snowboardeur sur une pente enneigée", price: bishkek ? "17 000 KGS (≈ 194 $)" : "à partir de 26 200 KGS (≈ 300 $)",
    priceLabel: "par personne", duration: "3 jours / 2 nuits", group: "Jusqu’à 4 personnes",
    priceNote: bishkek ? "17 000 KGS (environ 194 $) par personne en dehors des fêtes. Pour le Nouvel An et les jours fériés, demandez un devis." : "À partir de 26 200 KGS (environ 300 $) par personne. Tarif à confirmer selon vos dates.",
    days: route.days.map(day => [day.title.fr, day.description.fr]),
    includes: ["Transport aller-retour et transferts dans un Lexus LX 470 4×4.", "Deux nuits d’hébergement à Karakol.", "Accompagnement de l’instructeur de planche à neige.", "Voyage en petit groupe."],
    excludes: ["Passage de l’ascenseur.", "Déjeuners et dîners.", "Sources chaudes et sauna en option."],
    extra: "Veuillez confirmer la location d’équipement, les petits déjeuners et les leçons supplémentaires lors de la réservation.",
    customTitle: "Voyages privés de ski sur demande",
    custom: bishkek ? "Départ de Bichkek pour vos dates choisies pour 3 jours ou plus, de KGS 17 000 (soit 194$) par personne pour un groupe de 4 personnes. Nous vous confirmerons l’itinéraire, les dates et le prix final." : "Des départs privés d’Almaty sont disponibles sur demande. Nous vous indiquerons les dates, la durée, l’itinéraire et le prix.",
    faq: [
      ["Puis-je voyager à d’autres dates ?", "Oui, des départs privés sont disponibles sur demande."],
      ["Les passes de télécabine sont-elles incluses ?", "Non, les cartes d’accès sont payées séparément."],
      ["Quand est-ce qu’on revient ?", "Tard le dimanche soir, selon les conditions routières."],
      ...(bishkek ? [] : [["Comment fonctionne le passage des frontières ?", "Avant le départ, nous confirmons l’itinéraire, les exigences actuelles du passage de la frontière et les documents de voyage nécessaires."]]),
    ],
    context: `Je voudrais le week-end de ski Ala-Too Resort et Karakol ${city}.`,
    customContext: `Je voudrais un voyage privé de ski Ala-Too Resort ${city}. Merci de me proposer un tarif pour ces dates.`,
    };
  }
  if (lang === "it") {
    const route = tourRoutes.find(item => item.id === slug)!;
    return {
      city, image, title: route.title.it,
      subtitle: `Due giorni sugli sci o sullo snowboard tra le montagne del Kirghizistan, con la possibilità di rilassarsi alle terme. Partiamo da ${city} venerdì${bishkek ? " sera" : ""} e rientriamo domenica in tarda serata.`,
      photoAlt: bishkek ? "Seggiovia sopra un bosco innevato in Kirghizistan" : "Snowboarder su un pendio innevato",
      price: bishkek ? "17 000 KGS (≈ $194)" : "da 26 200 KGS (≈ $300)",
      priceLabel: "a persona", duration: "3 giorni / 2 notti", group: "Fino a 4 persone",
      priceNote: bishkek ? "Nei fine settimana ordinari il prezzo è di 17 000 KGS (circa 194 USD) a persona. Per Capodanno e le altre festività, chiedici un preventivo." : "Si parte da 26 200 KGS (circa 300 USD) a persona. Il prezzo dipende dalle date e dal numero di partecipanti. Contattaci per le tariffe dei giorni festivi.",
      days: route.days.map(day => [day.title.it, day.description.it]),
      includes: ["Viaggio di andata e ritorno e trasferimenti alle piste in fuoristrada Lexus LX 470.", "Due notti in hotel a Karakol.", "Accompagnamento di un maestro di snowboard.", "Gruppo di massimo quattro persone."],
      excludes: ["Skipass.", "Pranzi e cene.", "Ingresso facoltativo alle terme o alla sauna."],
      extra: "Al momento della prenotazione chiedici informazioni sul noleggio dell’attrezzatura, sulle colazioni e sulle lezioni extra.",
      customTitle: "Tour privato nelle date che preferisci",
      custom: bishkek ? "Partiamo da Bishkek per un minimo di tre giorni. Per gruppi fino a quattro persone il prezzo parte da 17 000 KGS (circa 194 USD) a persona. Concordiamo insieme l’itinerario, le date e il prezzo finale." : "Su richiesta organizziamo un tour privato con partenza da Almaty. Concordiamo insieme le date, la durata, l’itinerario e il prezzo.",
      faq: [
        ["Posso partire in altri giorni?", "Sì, puoi richiedere un tour privato nelle date che preferisci."],
        ["Lo skipass è incluso?", "No, lo skipass si paga a parte."],
        ["Quando rientriamo?", "Domenica in tarda serata. L’orario esatto dipende dalle condizioni della strada."],
        ...(bishkek ? [] : [["Come funziona il passaggio della frontiera?", "Prima di partire confermiamo con te l’itinerario, i requisiti aggiornati per il passaggio della frontiera e i documenti necessari."]]),
      ],
      context: `Vorrei sapere in quali date è disponibile il weekend sugli sci ad Ala-Too Resort e Karakol con partenza da ${city}.`,
      customContext: `Vorrei un preventivo per un tour privato sugli sci ad Ala-Too Resort con partenza da ${city} nelle date che ho indicato.`,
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
