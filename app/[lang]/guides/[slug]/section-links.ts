import type { Locale } from "@/lib/i18n";

// Keys match the one-based #part-N anchors, shared by all four editions.
type SectionLink = { href: string; label: Record<Locale, string> };
export const sectionLinks: Record<string, Partial<Record<number, SectionLink>>> = {
  "day-trips-from-bishkek": {
    1: { href: "/guides/kyrgyzstan-travel-safety#part-3", label: {
      en: "When to turn back on the Ak-Sai waterfall trail",
      ru: "Когда пора повернуть назад на тропе к водопаду Ак-Сай",
      fr: "Quand faire demi-tour sur le sentier de la cascade d’Ak-Saï",
      it: "Quando tornare indietro sul sentiero per la cascata di Ak-Sai",
    } },
    9: { href: "/guides/kyrgyzstan-14-day-itinerary", label: {
      en: "Start a two-week road trip with Burana and Chong-Kemin",
      ru: "Две недели на машине с остановками у Бураны и в Чон-Кемине",
      fr: "Deux semaines en voiture en passant par Bourana et Tchon-Kemin",
      it: "Due settimane in auto passando per Burana e Chong-Kemin",
    } },
    10: { href: "/rent/motorcycles", label: {
      en: "Motorcycle rental in Bishkek for a weekend in Chon-Kemin",
      ru: "Аренда мотоцикла в Бишкеке для поездки в Чон-Кемин",
      fr: "Louer une moto à Bichkek pour un week-end à Chon-Kemin",
      it: "Noleggiare una moto a Bishkek per un weekend a Chon-Kemin",
    } },
  },
  "kyrgyzstan-car-rental": {
    1: { href: "/guides/kyrgyzstan-14-day-itinerary", label: {
      en: "Check the mileage and overnight stops for a 14-day road trip",
      ru: "Километраж и ночёвки на маршруте из Бишкека на 14 дней",
      fr: "Kilométrage et nuits d’étape pour 14 jours en voiture",
      it: "Chilometri e pernottamenti per un viaggio in auto di 14 giorni",
    } },
  },
  "song-kul-lake": {
    2: { href: "/rent", label: {
      en: "Compare 4×4 rentals in Bishkek and check which roads are allowed",
      ru: "Уточнить условия аренды внедорожника для поездки на Сон-Куль",
      fr: "Comparer les 4×4 à louer à Bichkek et vérifier les pistes autorisées",
      it: "Confronta i 4×4 a noleggio a Bishkek e verifica le piste consentite",
    } },
    3: { href: "/guides/kyrgyzstan-nomadic-life", label: {
      en: "How to arrange a night with a herding family at Song-Kul",
      ru: "Как договориться о ночлеге в семье на берегу Сон-Куля",
      fr: "Comment passer une nuit chez des éleveurs au Son-Koul",
      it: "Come organizzare una notte con una famiglia di pastori al Song-Kul",
    } },
  },
  "best-places-in-kyrgyzstan": {
    3: { href: "/guides/kyrgyzstan-nomadic-life", label: {
      en: "Four days from the workshops of Kyzyl-Tuu and Kochkor to Song-Kul",
      ru: "От мастерских Кызыл-Туу и Кочкора до Сон-Куля за четыре дня",
      fr: "Quatre jours des ateliers de Kyzyl-Tou et de Kotchkor au Son-Koul",
      it: "Quattro giorni dai laboratori di Kyzyl-Tuu e Kochkor al Song-Kul",
    } },
    4: { href: "/guides/kyrgyzstan-may-or-september#part-2", label: {
      en: "Five days in May from Osh to the waterfall in Arslanbob",
      ru: "Из Оша к водопаду в Арсланбобе за пять дней в мае",
      fr: "Cinq jours en mai, d’Osh à la cascade d’Arslanbob",
      it: "Cinque giorni a maggio da Osh alla cascata di Arslanbob",
    } },
  },
  "issyk-kul-north-or-south": {
    4: { href: "/guides/kyrgyzstan-may-or-september#part-3", label: {
      en: "A five-day September loop with two nights in Karakol",
      ru: "Вокруг Иссык-Куля в сентябре за пять дней с двумя ночами в Караколе",
      fr: "Le tour du lac en cinq jours en septembre avec deux nuits à Karakol",
      it: "Il giro del lago in cinque giorni a settembre con due notti a Karakol",
    } },
  },
  "ala-kul-trek-karakol": {
    3: { href: "/rent/camping-gear", label: {
      en: "Rent a tent and sleeping bags in Bishkek before heading to Karakol",
      ru: "Взять палатку и спальники напрокат в Бишкеке до выезда в Каракол",
      fr: "Louer une tente et des sacs de couchage à Bichkek avant de partir pour Karakol",
      it: "Noleggiare tenda e sacchi a pelo a Bishkek prima di partire per Karakol",
    } },
  },
  "hiking-in-kyrgyzstan": {
    2: { href: "/rent/camping-gear", label: {
      en: "Rent trekking poles and backpacks in Bishkek",
      ru: "Прокат треккинговых палок и рюкзаков в Бишкеке",
      fr: "Louer des bâtons et des sacs à dos à Bichkek",
      it: "Noleggiare bastoncini da trekking e zaini a Bishkek",
    } },
    4: { href: "/guides/kyrgyzstan-travel-safety#part-4", label: {
      en: "What to tell your host before heading out of phone range",
      ru: "Какое сообщение оставить хозяевам перед выходом из зоны связи",
      fr: "Quel message laisser à vos hôtes avant de perdre le réseau",
      it: "Cosa dire a chi ti ospita prima di perdere il segnale",
    } },
  },
  "kyrgyzstan-self-drive-or-guided": {
    3: { href: "/rent", label: {
      en: "Compare 4×4 rental rates and deposits in Bishkek",
      ru: "Уточнить стоимость аренды внедорожника и размер залога в Бишкеке",
      fr: "Comparer les tarifs et les cautions des 4×4 à louer à Bichkek",
      it: "Confronta tariffe e cauzioni dei 4×4 a noleggio a Bishkek",
    } },
    6: { href: "/tours/group#departures", label: {
      en: "See dates for the seven-day group jeep tour from Bishkek",
      ru: "Даты группового джип-тура из Бишкека на семь дней",
      fr: "Départs de Bichkek pour le circuit de groupe de sept jours en 4×4",
      it: "Date del tour di gruppo di sette giorni in 4×4 da Bishkek",
    } },
  },
  "best-time-to-visit-kyrgyzstan": {
    6: { href: "/winter-freeride", label: {
      en: "See the eight-day freeride and cat skiing trip in Karakol and Jyrgalan",
      ru: "Фрирайд и кэт-ски в Караколе и Жыргалане за восемь дней",
      fr: "Huit jours de voyage avec freeride et cat-ski à Karakol et Jyrgalan",
      it: "Otto giorni in montagna con freeride e catski a Karakol e Jyrgalan",
    } },
  },
  "kyrgyzstan-14-day-itinerary": {
    1: { href: "/guides/kyrgyzstan-car-rental#part-3", label: {
      en: "What to check about insurance and the deposit before pickup",
      ru: "Что уточнить о страховке и залоге до получения машины",
      fr: "Assurance et caution à vérifier avant de prendre la voiture",
      it: "Cosa verificare su assicurazione e cauzione prima del ritiro",
    } },
    3: { href: "/guides/kyrgyzstan-nomadic-life", label: {
      en: "Add a yurt workshop and a visit to the felt makers in Kochkor",
      ru: "Как заехать в юрточную мастерскую и к мастерицам Кочкора",
      fr: "Ajouter une visite aux artisans de la yourte et du feutre",
      it: "Aggiungi una visita agli artigiani delle yurte e del feltro",
    } },
  },
  "kyrgyzstan-may-or-september": {
    3: { href: "/rent", label: {
      en: "Check rental availability in Bishkek for the drive around Issyk-Kul",
      ru: "Уточнить наличие машин в Бишкеке для поездки вокруг Иссык-Куля",
      fr: "Louer une voiture à Bichkek pour faire le tour de l’Issyk-Koul",
      it: "Noleggia un’auto a Bishkek per il giro dell’Issyk-Kul",
    } },
  },
  "kyrgyzstan-nomadic-life": {
    1: { href: "/kyrgyzmap", label: {
      en: "See what KyrgyzMap can show you offline",
      ru: "Что можно посмотреть в KyrgyzMap без связи",
      fr: "Que peut-on consulter hors ligne avec KyrgyzMap ?",
      it: "Cosa puoi consultare offline con KyrgyzMap",
    } },
  },
  "kyrgyzstan-travel-safety": {
    2: { href: "/road-trip-planner", label: {
      en: "Compare daily driving times on three routes from Bishkek",
      ru: "Сравнить время в пути по дням на трёх маршрутах из Бишкека",
      fr: "Comparer les temps de conduite par jour sur trois circuits depuis Bichkek",
      it: "Confronta le ore di guida al giorno per tre itinerari da Bishkek",
    } },
  },
};
