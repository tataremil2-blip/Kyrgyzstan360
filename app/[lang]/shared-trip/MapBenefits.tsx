import type {Locale} from "@/lib/i18n";

const benefits=[
  {
    icon:"M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
    ru:["Все остановки","Фото, описания и точные координаты мест."],
    en:["Every stop","Photos, descriptions and exact locations."],
    it:["Tutte le tappe","Foto, descrizioni e coordinate precise."],
    fr:["Toutes les étapes","Photos, descriptions et coordonnées précises."],
  },
  {
    icon:"M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18m-14 4h3m4 0h3m-10 3h3",
    ru:["Программа по дням","Что посмотреть и в каком порядке ехать."],
    en:["Day-by-day plan","What to see each day and in what order."],
    it:["Programma giorno per giorno","Cosa vedere e in quale ordine."],
    fr:["Programme jour par jour","Que visiter chaque jour et dans quel ordre."],
  },
  {
    icon:"M3 5v15m18 0v-8a3 3 0 0 0-3-3h-6v7m-9 0h18M9 11a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
    ru:["Ночёвки по пути","Места для ночлега и ссылки на Booking.com."],
    en:["Overnight stays","Where to stay, with links to Booking.com."],
    it:["Dove dormire","Località in cui pernottare e link a Booking.com."],
    fr:["Où dormir","Lieux où passer la nuit et liens vers Booking.com."],
  },
  {
    icon:"M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM8 7h8m-8 5h.1m3.9 0h.1m3.9 0h.1M8 16h.1m3.9 0h.1m3.9 0h.1",
    ru:["Калькулятор поездки","Сравните расходы на аренду авто и джип-тур с гидом."],
    en:["Trip calculator","Compare a rental car with a guided 4×4 tour."],
    it:["Budget di viaggio","Confronta i costi del noleggio auto e del tour in 4×4 con guida."],
    fr:["Budget du voyage","Comparez le coût de la location de voiture et du circuit guidé en 4×4."],
  },
  {
    icon:"m2 20 8-15 5 9 2-4 5 10ZM7 11l3 2 3-2m3-7h5m-2.5-2.5v5",
    ru:["Секретные места Эмиля","Найдите смотровые площадки и тихие места для кемпинга."],
    en:["Emil’s hidden gems","Find scenic viewpoints and quiet camping spots."],
    it:["I luoghi segreti di Emil","Scopri punti panoramici e angoli tranquilli per il campeggio."],
    fr:["Les coins secrets d’Emil","Repérez des points de vue et des endroits tranquilles où camper."],
  },
  {
    icon:"M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5M12 3v12m-5-5 5 5 5-5",
    ru:["Карта без интернета","Смотрите сохранённые места и маршруты без связи."],
    en:["Offline map","View saved places and routes without a signal."],
    it:["Mappa offline","Consulta luoghi e percorsi salvati anche senza rete."],
    fr:["Carte hors ligne","Consultez vos lieux et itinéraires enregistrés sans réseau."],
  },
  {
    icon:"M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-9ZM13 3v7h7M8 14h8m-8 3h5",
    ru:["Маршрут и смета в PDF","Скачайте план поездки и разбивку расходов."],
    en:["Itinerary and budget in PDF","Download your travel plan and cost breakdown."],
    it:["Itinerario e preventivo in PDF","Scarica il programma e il dettaglio delle spese."],
    fr:["Itinéraire et budget en PDF","Téléchargez le programme et le détail des frais."],
  },
  {
    icon:"M14 5 19 10M4 20l5-1 12-12a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L5 15ZM13 21h8",
    ru:["Своя версия маршрута","Меняйте остановки и сохраняйте копию на устройстве."],
    en:["Make the trip your own","Change stops and save a copy on your device."],
    it:["Il viaggio su misura","Modifica le tappe e salva una copia sul dispositivo."],
    fr:["Un voyage à votre rythme","Modifiez les étapes et gardez une copie sur votre appareil."],
  },
];

export default function MapBenefits({lang}:{lang:Locale}) {
  return <ul id="shared-features">{benefits.map(item=>{
    const [title,detail]=item[lang];
    return <li key={title}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={item.icon}/></svg>
      <div><strong>{title}</strong><span>{detail}</span></div>
    </li>;
  })}</ul>;
}
