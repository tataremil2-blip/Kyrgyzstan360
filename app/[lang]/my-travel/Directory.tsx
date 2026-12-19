export default function Directory({lang}:{lang:"ru"|"en"}) {
  const ru=lang==="ru";
  const t=(en:string,ruText:string)=>ru?ruText:en;
  const water="996557444225";
  const taxi="https://karakoltour.kg/index.php/ru/transfer/uslugi-uaz";
  const call=ru?"996555434753":"996555837225";
  const items=[
    {
      place:t("Karakol","Каракол"),title:t("Enduro day ride","День на эндуро"),
      company:"@enduro_rental_karakol",source:"https://www.instagram.com/enduro_rental_karakol/",
      detail:t("Send the rental team your date, riding experience and group size. Ask about a guide, gear and fuel for the day.","Напишите в прокат дату, опыт и число участников. Уточните, можно ли взять гида на день и входят ли экипировка и бензин."),
      link:t("Contact on Instagram","Написать в Instagram")
    },{
      place:t("Bishkek","Бишкек"),title:t("Enduro in the foothills","Эндуро в предгорьях"),
      company:"Enduro.kg",source:"https://www.enduro.kg/",wa:"996559013131",
      detail:t("Request a motorcycle and a day route from Bishkek. Confirm guide availability, deposit and return time.","Попросите подобрать мотоцикл и маршрут на день из Бишкека. Уточните, есть ли сопровождение, какой залог и во сколько вернуть технику.")
    },{
      place:t("Bishkek · Kegeti","Бишкек · Кегеты"),title:t("ATV day trip","Дневной тур на квадроциклах"),
      company:"Extrem ATV KG · Meiman",help:"996550993993",source:"https://meiman.kg/en/tours/atv-adventure-kegeti",
      detail:t("A guided day in Kegeti Gorge. Confirm the meeting point on the Bishkek ring road and whether the quote is per person or per ATV.","Поездка с гидами в ущелье Кегеты. Уточните место сбора на объездной Бишкека и расчёт цены за человека или за квадроцикл."),
      link:t("Tour and booking","Программа и бронь")
    },{
      place:t("Karakol","Каракол"),title:"E-foil",company:"Kyrgyzstan360",wa:water,
      detail:t("Tell Emil if this is your first ride. Ask for the meeting pin, lesson length and the wind policy.","Сообщите Эмилю, катались ли вы раньше. Попросите точку встречи у воды, уточните длительность занятия и условия переноса из-за ветра.")
    },{
      place:t("Karakol","Каракол"),title:"JetSurf",company:"Kyrgyzstan360",wa:water,
      detail:t("Ask Emil whether a board is available for your dates and where to meet. Availability is subject to confirmation.","Уточните у Эмиля, есть ли доска на ваши даты и где проходит катание. Наличие по запросу.")
    },{
      place:t("Bokonbaevo","Боконбаево"),title:t("Eagle hunting demonstration","Показ охоты с беркутом"),
      company:"Solto Holidays",wa:"996702116582",source:"https://soltoholidays.kg/en/eagle-hunting",
      detail:t("Meet a local eagle hunter. Agree on the demonstration format, group price, language and exact location outside the village.","Встреча с беркутчи за селом. Заранее согласуйте формат показа, цену для всей группы, язык и место встречи.")
    },{
      place:t("Kyzyl-Tuu","Кызыл-Туу"),title:t("Build a yurt with a local maker","Сборка юрты с мастером"),
      company:"Yurt Nomad",phone:"996700411011",source:"https://www.youtube.com/watch?v=CS9wZH1prJU",
      detail:t("Ask for a hands-on workshop. Confirm whether you will help assemble the frame and put on the felt covering.","Попросите мастер-класс с участием гостей. Уточните, сможете ли вы собрать каркас и накрыть юрту войлоком.")
    },{
      place:t("Chon-Kemin · Song-Köl","Чон-Кемин · Сон-Куль"),title:t("Kok-boru exhibition match","Показательная игра в кок-бору"),
      company:"Solto Holidays",wa:"996702116582",source:"https://soltoholidays.kg/en/kokboru/show",
      detail:t("Arrange the players and field in advance. Ask about the format, cost for the group and seasonal dates at Song-Köl.","Команды и поле бронируйте заранее. Узнайте формат игры, стоимость на группу и сезонные даты на Сон-Куле.")
    },{
      place:t("From Karakol","Из Каракола"),title:t("4×4 taxi to Altyn Arashan","Такси в Алтын-Арашан"),
      company:"Karakol Tour",source:taxi,wa:"996556421742",
      detail:t("Request a UAZ to the springs. Give your headcount, luggage and return date. Confirm the price for the vehicle and waiting time.","Закажите УАЗ до источников. Укажите число пассажиров, багаж и дату возвращения. Согласуйте стоимость машины и ожидания.")
    },{
      place:t("From Karakol","Из Каракола"),title:t("Taxi to Karakol Gorge","Такси в Каракольское ущелье"),
      company:"Karakol Tour",source:taxi,wa:"996556421742",
      detail:t("Ask how far the vehicle can go towards the alpine camp on your dates. Agree on the pickup point and time for your return.","Скажите, что нужен подъезд к альплагерю. Уточните, докуда проедет машина в ваши даты, где и когда водитель заберёт вас обратно.")
    },{
      place:t("Karakol Gorge","Каракольское ущелье"),title:t("How to rent a horse","Как арендовать лошадь"),
      company:"Karakol Tour",source:"https://www.karakoltour.kg/index.php/en/horseback-riding",phone:call,
      detail:t("1. Give the date, number of riders and experience. 2. Choose an hourly ride or a full day with a guide. 3. Confirm price per horse, guide fee, helmets, transfer and meeting point.","1. Назовите дату, число всадников и опыт каждого. 2. Выберите прогулку на несколько часов или на день с проводником. 3. Уточните цену за лошадь, оплату конюха, наличие шлемов, трансфер и точку встречи.")
    }
  ];
  return <section>
    <h2>{t("Local contacts","Контакты и развлечения")}</h2>
    <p>{t("Contact the organiser directly. Confirm your date, price and meeting point before you travel.","Свяжитесь с организатором напрямую. До поездки подтвердите дату, стоимость и точку встречи.")}</p>
    <div className="mt-cards">{items.map(item=>{
      const number=item.wa||item.phone;
      const message=t("Hello! Could you confirm availability and price for ","Здравствуйте! Подскажите, пожалуйста, доступные даты и стоимость. Интересует ")+item.title+" · "+item.place+".";
      return <article key={item.title}>
        <div className="mt-meta">{item.place}</div>
        <h3>{item.title}</h3>
        <p>{item.detail}</p>
        <div className="mt-provider">{item.source?<a href={item.source} target="_blank" rel="noopener noreferrer">{item.company} ↗</a>:item.company}
        {item.help&&<a href={"tel:+"+item.help}>{t("Meiman support","Поддержка Meiman")} · +996 550 993 993</a>}
        {number&&<a href={"tel:+"+number}>+{number.replace(/(\d{3})(\d{3})(\d{3})(\d{3})/,"$1 $2 $3 $4")}</a>}</div>
        <a className="mt-link" href={item.wa?"https://wa.me/"+item.wa+"?text="+encodeURIComponent(message):item.phone?"tel:+"+item.phone:item.source}
          target={item.phone?undefined:"_blank"} rel="noopener noreferrer">{item.wa?"WhatsApp":item.phone?t("Call","Позвонить"):item.link} ↗</a>
      </article>;
    })}</div>
  </section>;
}
