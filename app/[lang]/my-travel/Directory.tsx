export default function Directory({lang}:{lang:"ru" | "en" | "it" | "fr"}) {
  const ru=lang==="ru";
  const t=(en:string,ruText:string, it: string, fr: string)=>lang === "ru" ? ruText : lang === "fr" ? fr : lang === "it" ? it : en;
  const water="996557444225";
  const taxi="https://karakoltour.kg/index.php/ru/transfer/uslugi-uaz";
  const call=ru?"996555434753":"996555837225";
  const items=[
    {
      place:t("Karakol","Каракол", "Karakol", "Karakol"),title:t("Enduro day ride","День на эндуро", "Giornata di enduro", "Journée d’enduro"),
      company:"@enduro_rental_karakol",source:"https://www.instagram.com/enduro_rental_karakol/",
      detail:t("Send the rental team your date, riding experience and group size. Ask about a guide, gear and fuel for the day.","Напишите в прокат дату, опыт и число участников. Уточните, можно ли взять гида на день и входят ли экипировка и бензин.", "Comunica al noleggiatore la data, la tua esperienza di guida e il numero di partecipanti. Chiedi informazioni su guida, attrezzatura e carburante per la giornata.", "Indiquez au loueur votre date, votre niveau et la taille du groupe. Renseignez-vous sur le guide, l’équipement et le carburant pour la journée."),
      link:t("Contact on Instagram","Написать в Instagram", "Contatta su Instagram", "Contacter sur Instagram")
    },{
      place:t("Bishkek","Бишкек", "Bishkek", "Bichkek"),title:t("Enduro in the foothills","Эндуро в предгорьях", "Enduro ai piedi delle montagne", "Enduro au pied des montagnes"),
      company:"Enduro.kg",source:"https://www.enduro.kg/",wa:"996559013131",
      detail:t("Request a motorcycle and a day route from Bishkek. Confirm guide availability, deposit and return time.","Попросите подобрать мотоцикл и маршрут на день из Бишкека. Уточните, есть ли сопровождение, какой залог и во сколько вернуть технику.", "Richiedi una moto e un itinerario in giornata da Bishkek. Verifica la disponibilità di una guida, la cauzione e l’orario di riconsegna.", "Demandez une moto et un itinéraire à la journée au départ de Bichkek. Vérifiez la disponibilité du guide, la caution et l’heure de retour.")
    },{
      place:t("Bishkek · Kegeti","Бишкек · Кегеты", "Bishkek · Kegeti", "Bichkek · Kegeti"),title:t("ATV day trip","Дневной тур на квадроциклах", "Escursione in quad in giornata", "Journée en quad"),
      company:"Extrem ATV KG · Meiman",help:"996550993993",source:"https://meiman.kg/en/tours/atv-adventure-kegeti",
      detail:t("A guided day in Kegeti Gorge. Confirm the meeting point on the Bishkek ring road and whether the quote is per person or per ATV.","Поездка с гидами в ущелье Кегеты. Уточните место сбора на объездной Бишкека и расчёт цены за человека или за квадроцикл.", "Una giornata con guida nella gola di Kegeti. Conferma il punto d’incontro sulla tangenziale di Bishkek e chiedi se la tariffa è a persona o per quad.", "Une journée avec guide dans les gorges de Kegeti. Confirmez le rendez-vous sur le périphérique de Bichkek et vérifiez si le tarif est par personne ou par quad."),
      link:t("Tour and booking","Программа и бронь", "Tour e prenotazione", "Circuit et réservation")
    },{
      place:t("Karakol","Каракол", "Karakol", "Karakol"),title:"E-foil",company:"Kyrgyzstan360",wa:water,
      detail:t("Tell Emil if this is your first ride. Ask for the meeting pin, lesson length and the wind policy.","Сообщите Эмилю, катались ли вы раньше. Попросите точку встречи у воды, уточните длительность занятия и условия переноса из-за ветра.", "Di’ a Emil se è la tua prima volta. Chiedi la posizione del punto d’incontro, la durata della lezione e cosa succede in caso di vento.", "Dites à Emil si vous débutez. Demandez le point de rendez-vous, la durée de la séance et les conditions en cas de vent.")
    },{
      place:t("Karakol","Каракол", "Karakol", "Karakol"),title:"JetSurf",company:"Kyrgyzstan360",wa:water,
      detail:t("Ask Emil whether a board is available for your dates and where to meet. Availability is subject to confirmation.","Уточните у Эмиля, есть ли доска на ваши даты и где проходит катание. Наличие по запросу.", "Chiedi a Emil se c’è una tavola disponibile per le tue date e dove incontrarvi. La disponibilità va confermata.", "Demandez à Emil si une planche est disponible à vos dates et où le retrouver. La réservation reste à confirmer.")
    },{
      place:t("Bokonbaevo","Боконбаево", "Bokonbaevo", "Bokonbaevo"),title:t("Eagle hunting demonstration","Показ охоты с беркутом", "Dimostrazione di caccia con l’aquila", "Démonstration de chasse à l’aigle"),
      company:"Solto Holidays",wa:"996702116582",source:"https://soltoholidays.kg/en/eagle-hunting",
      detail:t("Meet a local eagle hunter. Agree on the demonstration format, group price, language and exact location outside the village.","Встреча с беркутчи за селом. Заранее согласуйте формат показа, цену для всей группы, язык и место встречи.", "Incontra un falconiere locale. Concorda il tipo di dimostrazione, il prezzo per il gruppo, la lingua e il punto esatto fuori dal villaggio.", "Rencontrez un fauconnier local. Précisez le déroulement de la démonstration, le prix du groupe, la langue et le lieu de rendez-vous en dehors du village.")
    },{
      place:t("Kyzyl-Tuu","Кызыл-Туу", "Kyzyl-Tuu", "Kyzyl-Tuu"),title:t("Build a yurt with a local maker","Сборка юрты с мастером", "Monta una yurta con un artigiano locale", "Monter une yourte avec un artisan local"),
      company:"Yurt Nomad",phone:"996700411011",source:"https://www.youtube.com/watch?v=CS9wZH1prJU",
      detail:t("Ask for a hands-on workshop. Confirm whether you will help assemble the frame and put on the felt covering.","Попросите мастер-класс с участием гостей. Уточните, сможете ли вы собрать каркас и накрыть юрту войлоком.", "Chiedi un laboratorio pratico. Verifica se potrai montare la struttura e posare la copertura in feltro.", "Demandez un atelier pratique. Vérifiez si vous pourrez participer au montage de l’ossature et à la pose du feutre.")
    },{
      place:t("Chon-Kemin · Song-Köl","Чон-Кемин · Сон-Куль", "Chon-Kemin · Song-Köl", "Chon-Kemin · Son-Koul"),title:t("Kok-boru exhibition match","Показательная игра в кок-бору", "Partita dimostrativa di kok-boru", "Match de démonstration de kok-borou"),
      company:"Solto Holidays",wa:"996702116582",source:"https://soltoholidays.kg/en/kokboru/show",
      detail:t("Arrange the players and field in advance. Ask about the format, cost for the group and seasonal dates at Song-Köl.","Команды и поле бронируйте заранее. Узнайте формат игры, стоимость на группу и сезонные даты на Сон-Куле.", "Organizza in anticipo la squadra e il campo. Chiedi come si svolge la partita, il costo per il gruppo e le date disponibili a Song-Köl.", "Réservez le terrain et mobilisez les joueurs à l’avance. Renseignez-vous sur le déroulement du match, le tarif de groupe et les dates de la saison à Son-Koul.")
    },{
      place:t("From Karakol","Из Каракола", "Da Karakol", "Au départ de Karakol"),title:t("4×4 taxi to Altyn Arashan","Такси в Алтын-Арашан", "Taxi 4×4 per Altyn Arashan", "Taxi 4×4 vers Altyn Arashan"),
      company:"Karakol Tour",source:taxi,wa:"996556421742",
      detail:t("Request a UAZ to the springs. Give your headcount, luggage and return date. Confirm the price for the vehicle and waiting time.","Закажите УАЗ до источников. Укажите число пассажиров, багаж и дату возвращения. Согласуйте стоимость машины и ожидания.", "Prenota un UAZ per le sorgenti. Indica numero di passeggeri, bagagli e data di rientro. Conferma il prezzo per veicolo e i tempi di attesa.", "Demandez un UAZ pour les sources. Précisez le nombre de passagers, les bagages et la date de retour. Confirmez le tarif du véhicule et le temps d’attente.")
    },{
      place:t("From Karakol","Из Каракола", "Da Karakol", "Au départ de Karakol"),title:t("Taxi to Karakol Gorge","Такси в Каракольское ущелье", "Taxi per la gola di Karakol", "Taxi vers les gorges de Karakol"),
      company:"Karakol Tour",source:taxi,wa:"996556421742",
      detail:t("Ask how far the vehicle can go towards the alpine camp on your dates. Agree on the pickup point and time for your return.","Скажите, что нужен подъезд к альплагерю. Уточните, докуда проедет машина в ваши даты, где и когда водитель заберёт вас обратно.", "Chiedi fin dove può arrivare il mezzo in direzione del campo alpino nelle date del viaggio. Concorda il punto e l’orario del rientro.", "Demandez jusqu’où le véhicule peut monter vers le camp alpin à vos dates. Convenez du lieu et de l’heure du rendez-vous pour le retour.")
    },{
      place:t("Karakol Gorge","Каракольское ущелье", "Gola di Karakol", "Gorges de Karakol"),title:t("How to rent a horse","Как арендовать лошадь", "Come noleggiare un cavallo", "Comment louer un cheval"),
      company:"Karakol Tour",source:"https://www.karakoltour.kg/index.php/en/horseback-riding",phone:call,
      detail:t("1. Give the date, number of riders and experience. 2. Choose an hourly ride or a full day with a guide. 3. Confirm price per horse, guide fee, helmets, transfer and meeting point.","1. Назовите дату, число всадников и опыт каждого. 2. Выберите прогулку на несколько часов или на день с проводником. 3. Уточните цену за лошадь, оплату конюха, наличие шлемов, трансфер и точку встречи.", "1. Indica data, numero di cavalieri ed esperienza. 2. Scegli una passeggiata a ore o una giornata intera con guida. 3. Verifica il prezzo per cavallo, il costo della guida, i caschi, il trasferimento e il punto d’incontro.", "1. Indiquez la date, le nombre de cavaliers et leur niveau. 2. Choisissez une promenade à l’heure ou une journée avec guide. 3. Confirmez le prix par cheval, les frais de guide, les casques, le transfert et le rendez-vous.")
    }
  ];
  return <section>
    <h2>{t("Local contacts","Контакты и развлечения", "Contatti locali", "Contacts locaux")}</h2>
    <p>{t("Contact the organiser directly. Confirm your date, price and meeting point before you travel.","Свяжитесь с организатором напрямую. До поездки подтвердите дату, стоимость и точку встречи.", "Contatta direttamente chi organizza l’attività. Conferma data, prezzo e punto d’incontro prima di partire.", "Contactez directement l’organisateur. Confirmez la date, le prix et le lieu de rendez-vous avant le départ.")}</p>
    <div className="mt-cards">{items.map(item=>{
      const number=item.wa||item.phone;
      const message=t("Hello! Could you confirm availability and price for ","Здравствуйте! Подскажите, пожалуйста, доступные даты и стоимость. Интересует ", "Buongiorno! Potreste confermarmi disponibilità e prezzo per ", "Bonjour ! Pouvez-vous confirmer la disponibilité et le prix pour ")+item.title+" · "+item.place+".";
      return <article key={item.title}>
        <div className="mt-meta">{item.place}</div>
        <h3>{item.title}</h3>
        <p>{item.detail}</p>
        <div className="mt-provider">{item.source?<a href={item.source} target="_blank" rel="noopener noreferrer">{item.company} ↗</a>:item.company}
        {item.help&&<a href={"tel:+"+item.help}>{t("Meiman support","Поддержка Meiman", "Assistenza Meiman", "Assistance Meiman")} · +996 550 993 993</a>}
        {number&&<a href={"tel:+"+number}>+{number.replace(/(\d{3})(\d{3})(\d{3})(\d{3})/,"$1 $2 $3 $4")}</a>}</div>
        <a className="mt-link" href={item.wa?"https://wa.me/"+item.wa+"?text="+encodeURIComponent(message):item.phone?"tel:+"+item.phone:item.source}
          target={item.phone?undefined:"_blank"} rel="noopener noreferrer">{item.wa?"WhatsApp":item.phone?t("Call","Позвонить", "Chiama", "Appeler"):item.link} ↗</a>
      </article>;
    })}</div>
  </section>;
}
