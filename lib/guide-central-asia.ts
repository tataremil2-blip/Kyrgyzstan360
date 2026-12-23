import type { TravelGuide } from './travel-guides';

export const centralAsiaGuide: TravelGuide = {
  published: "2026-12-20", updated: "2026-12-20",
  inquiry: {
    ru: { label: "Подобрать маршрут по Центральной Азии", context: "Помогите выбрать между поездкой по Кыргызстану на 12 дней и экспедицией по Центральной Азии на 25 дней." },
    en: { label: "Plan my Central Asia itinerary", context: "Please help me choose between 12 days in Kyrgyzstan and the 25-day Central Asia expedition." }, fr: { label: "Planifiez mon itinéraire pour l’Asie centrale", context: "Aidez-moi à choisir entre 12 jours au Kirghizistan et l’expédition de 25 jours en Asie centrale." }, it: { label: "Organizza il mio itinerario in Asia Centrale", context: "Aiutami a scegliere tra 12 giorni in Kirghizistan e la spedizione dell'Asia Centrale di 25 giorni." },
  },
  slug: 'central-asia-itinerary',
  image: '/journeys/25-days/central-asia-aral-ship-desert.jpg',
  map: '/journeys/25-days-central-asia#program',
  related: '/journeys/12-days-kyrgyzstan#program',
  ru: {
    title: '12 дней в Кыргызстане или 25 дней по Центральной Азии?',
    description: 'Сравните поездку из Оша в Бишкек и экспедицию из Ташкента в Алматы. Где провести две ночи у озера и сколько дней оставить на города Шёлкового пути.',
    category: 'Центральная Азия',
    alt: 'Путешественники на палубе корабля среди песков на высохшем дне Аральского моря',
    lead: 'Где вам хочется проснуться на седьмой день отпуска? В поездке по Кыргызстану вы оставите вещи в юрте и пойдёте по долине к Кёль-Суу. В экспедиции по четырём странам вы позавтракаете в Хиве и успеете ещё раз пройтись по старому городу до выезда к крепостям Хорезма.',
    tableTitle: 'Два маршрута и их основные остановки',
    rows: [
      ['12 дней в Кыргызстане', 'Ош → Сары-Челек → Сон-Куль → Кёль-Суу → Каракол → Бишкек'],
      ['25 дней в четырёх странах', 'Ташкент → Фанские горы → Самарканд → Муйнак → Ош → Каракол → Алматы'],
    ],
    sections: [
      {
        heading: 'Сколько времени хочется провести у воды?',
        paragraphs: [
          'Если мечтаете проснуться у горного озера, я бы выбрал 12 дней от Оша до Бишкека. На второй день у Сары-Челека можно подняться по лесной тропе и рассмотреть сверху узкие заливы. Когда мы с Даниэлем поставили здесь палатку, всю ночь шёл дождь. К утру небо прояснилось, и прямо от палатки мы увидели отражение гор в озере.',
          'Для Кёль-Суу мы оставили две ночи в долине Кок-Кыя. Между ними получился целый день на прогулку пешком или верхом. В программе на 25 дней выезд к тому же озеру занимает один день из Нарына с возвращением в город. На этот день приходится около 300 км дороги и ещё около 10 км пешком.',
        ],
      },
      {
        heading: 'Что помещается в первые десять дней экспедиции',
        paragraphs: [
          'Вечером 8 октября 2026 года я встретил в Ташкенте семью из четырёх человек. Первые дни мы отвели на Фанские горы и Семь озёр в Таджикистане. На вечер четвёртого дня запланировали возвращение в Узбекистан и прогулку по Самарканду. Уже на следующий день после обеда нас ждала дорога в Бухару, ещё через день — в Хиву. Если хотите провести в Самарканде целый день, добавьте там вторую ночь.',
          'Для поездки к кораблям на высохшем дне Аральского моря удобно провести две ночи в Нукусе. На восьмой день можно съездить в Муйнак и вернуться в тот же отель. Утром девятого дня в программе музей Савицкого и длинный переезд в Навои.',
        ],
      },
      {
        heading: 'Какие даты проверить перед покупкой билетов',
        paragraphs: [
          'В поездке по Кыргызстану последний день отведён на дорогу из Каракола в Бишкек вдоль Иссык-Куля. В экспедиции после Каракола ещё предстоят Кольсайские озёра и Чарынский каньон в Казахстане. В Алматы мы оставили 24-й день в запасе перед вылетом. Если приедете вовремя, день можно провести в городе.',
        ],
      },
    ],
    tip: 'Отметьте в календаре два утра, когда хочется проснуться в конкретном месте. Проверьте, где вы ночуете накануне и сколько часов займёт следующий переезд. Так будет видно, где стоит задержаться ещё на ночь.',
    relatedLabel: '12 дней от Оша до Бишкека',
    mapLabel: '25 дней от Ташкента до Алматы',
  },
  en: {
    title: 'A trip to Central Asia in 25 days or 12 days in Kyrgyzstan?',
    description: 'Compare the Osh to Bishkek and Tashkent to Almaty routes. See how much time you get at Kel-Suu, in the Silk Road cities and before your flight home.',
    category: 'Central Asia',
    alt: 'Travellers on the deck of a ship surrounded by sand on the dry bed of the Aral Sea',
    lead: 'Where would you like to wake up on day seven? In Kyrgyzstan, you leave your bags in a yurt and walk up the valley towards Kel-Suu. On our four-country trip, you have breakfast in Khiva and one last stroll through the old town before heading out to the desert fortresses of Khorezm.',
    tableTitle: 'How the two routes compare',
    rows: [
      ['12 days in Kyrgyzstan', 'Osh → Sary-Chelek → Song-Kul → Kel-Suu → Karakol → Bishkek'],
      ['25 days in four countries', 'Tashkent → Fann Mountains → Samarkand → Muynak → Osh → Karakol → Almaty'],
    ],
    sections: [
      {
        heading: 'How long would you like to spend by the water?',
        paragraphs: [
          'If you want to wake up beside a mountain lake, I’d choose the 12 days from Osh to Bishkek. On day two at Sary-Chelek, a forest trail takes you above the narrow bays. When Daniel and I camped here, it rained all night. By morning we could see the mountains reflected in the lake from our tent.',
          'At Kel-Suu we spent two nights in the Kok-Kiya Valley, giving us a whole day to reach the lake on foot or horseback. The 25-day itinerary visits the same lake on a day trip from Naryn. That means roughly 300 km of driving and a 10 km round-trip walk in one day.',
        ],
      },
      {
        heading: 'What fits into the first ten days of the expedition?',
        paragraphs: [
          'On 8 October 2026 I met a family of four in Tashkent. Our plan took us to the Seven Lakes in Tajikistan and back to Uzbekistan for an evening walk in Samarkand on day four. We scheduled the drive to Bukhara for the following afternoon and Khiva for the day after that. For a full day to explore Samarkand, add a second night there.',
          'Two nights in Nukus make it easy to spend day eight visiting the ships on the dry bed of the Aral Sea at Muynak. You come back to the same hotel and have the next morning for the Savitsky Museum before the long drive to Navoi.',
        ],
      },
      {
        heading: 'Which dates matter when booking flights?',
        paragraphs: [
          'Day 12 in Kyrgyzstan takes you from Karakol to Bishkek along Issyk-Kul. On the longer trip, Kazakhstan’s Kolsai Lakes and Charyn Canyon still lie ahead after Karakol. We kept day 24 free in Almaty to allow for delays. Arrive on schedule and you get a day to explore the city before flying home.',
        ],
      },
    ],
    tip: 'Pick two mornings when you know exactly where you want to wake up. Check where you’ll sleep the night before and how long the next drive takes. That’s a good way to spot where an extra night would help.',
    relatedLabel: 'Daniel’s 12-day route map from Osh to Bishkek',
    mapLabel: 'A family’s 25-day route map from Tashkent to Almaty',
  },
  fr: {
    title: "12 jours au Kirghizistan ou 25 jours en Asie centrale ?",
    description: "Comparez les routes Osh à Bichkek et Tachkent à Almaty. Voyez combien de temps vous obtenez à Kel-Suu, dans les villes de la Route de la Soie et avant votre vol de retour.",
    category: "Asie centrale",
    alt: "Voyageurs sur le pont d’un navire entouré de sable sur le lit sec de la mer d’Aral",
    lead: "Où voulez-vous vous réveiller le 7ème jour ? Au Kirghizistan, vous laissez vos bagages dans une yourte et vous montez la vallée en direction de Kel-Suu. Lors de notre voyage à quatre pays, vous prendrez le petit déjeuner à Khiva et une dernière promenade dans la vieille ville avant de vous rendre aux forteresses désertiques de Khorezm.",
    tableTitle: "Comment les deux itinéraires se comparent",
    rows: [
      ["12 jours au Kirghizistan", "Osh → Sary-Chelek → Son-Koul → Kel-Suu → Karakol → Bichkek"],
      ["25 jours dans quatre pays", "Tachkent → Montagnes de Fann → Samarkand → Muynak → Osh → Karakol → Almaty"],
    ],
    sections: [
      {
        heading: "Combien de temps voulez-vous passer près de l’eau ?",
        paragraphs: [
          "Si vous voulez vous réveiller près d’un lac de montagne, je choisirais les 12 jours de Osh à Bichkek. Le deuxième jour à Sary-Chelek, un sentier forestier vous emmène au-dessus des baies étroites. Quand Daniel et moi avons campé ici, il a plu toute la nuit. Le matin, nous pouvions voir les montagnes reflétées dans le lac de notre tente.",
          "À Kel-Suu, nous avons passé deux nuits dans la vallée de Kok-Kiya, nous donnant une journée entière pour atteindre le lac à pied ou à cheval. L’itinéraire de 25 jours visite le même lac lors d’une excursion d’une journée de Naryn. Cela signifie environ 300 km de conduite et 10 km de marche en une journée.",
        ],
      },
      {
        heading: "Qu’est-ce qui s’inscrit dans les dix premiers jours de l’expédition ?",
        paragraphs: [
          "Le 8 octobre 2026, j’ai rencontré une famille de quatre personnes à Tachkent. Notre plan nous a conduits aux sept lacs du Tadjikistan et de retour en Ouzbékistan pour une promenade en soirée à Samarkand le quatrième jour. Nous avons programmé la route à Boukhara pour l’après-midi suivant et Khiva pour le lendemain. Pour une journée complète pour explorer Samarkand, ajoutez une deuxième nuit là.",
          "Deux nuits à Nukus rendent facile de passer la journée huit à visiter les bateaux sur le lit sec de la mer d’Aral à Muynak. Vous revenez dans le même hôtel et avez le lendemain matin pour le musée Savitsky avant la longue route vers Navoi.",
        ],
      },
      {
        heading: "Quelles sont les dates importantes pour la réservation des vols ?",
        paragraphs: [
          "Le 12ème jour au Kirghizistan vous emmène de Karakol à Bichkek le long d’Issyk-Koul. Sur le long voyage, les lacs Kolsai et Charyn Canyon du Kazakhstan sont toujours en tête après Karakol. Nous avons gardé la 24e journée libre à Almaty pour permettre des retards. Arrivez à temps et vous aurez une journée pour explorer la ville avant de rentrer chez vous.",
        ],
      },
    ],
    tip: "Choisissez deux matins quand vous savez exactement où vous voulez vous réveiller. Vérifiez où vous dormirez la nuit avant et combien de temps le prochain trajet prend. C’est une bonne façon de repérer où une nuit supplémentaire aiderait.",
    relatedLabel: "12 jours de Osh à Bichkek",
    mapLabel: "25 jours de Tachkent à Almaty",
  },
  it: {
    title: "Un viaggio in Asia centrale in 25 giorni o 12 giorni in Kirghizistan?",
    description: "Confronta le rotte Osh to Bishkek e Tashkent verso Almaty. Scopri quanto tempo si arriva a Kel-Suu, nelle città della Silk Road e prima del volo di casa.",
    category: "Asia centrale",
    alt: "Viaggiatori sul ponte di una nave circondata da sabbia sul letto asciutto del Mare d'Aral",
    lead: "Dove vorresti svegliarti il giorno 7? In Kirghizistan, lasciate le vostre borse in una yurt e camminate sulla valle verso Kel-Suu. Durante il nostro viaggio di quattro paesi, avete la colazione a Khiva e un'ultima passeggiata attraverso il centro storico prima di dirigersi verso le fortezze del deserto di Khorezm.",
    tableTitle: "Come confrontare i due percorsi",
    rows: [
      ["12 giorni in Kirghizistan", 'Osh → Sary-Chelek → Song-Kul → Kel-Suu → Karakol → Bishkek'],
      ["25 giorni in quattro paesi", 'Tashkent → Fann Mountains → Samarkand → Muynak → Osh → Karakol → Almaty'],
    ],
    sections: [
      {
        heading: "Quanto tempo volete spendere per l'acqua?",
        paragraphs: [
          "Se volete svegliarvi accanto a un lago di montagna, sceglierei i 12 giorni da Osh a Bishkek. Il giorno due a Sary-Chelek, un sentiero forestale vi porta sopra le strette baie. Quando io e Daniel ci siamo accampati qui, pioveva tutta la notte. Al mattino si vedevano le montagne riflesse nel lago dalla nostra tenda.",
          "A Kel-Suu abbiamo trascorso due notti nella valle di Kok-Kiya, dandoci un'intera giornata per raggiungere il lago a piedi o a cavallo. L'itinerario di 25 giorni visita lo stesso lago in un viaggio di un giorno da Naryn. Ciò significa circa 300 km di guida e una passeggiata di 10 km in un giorno.",
        ],
      },
      {
        heading: "Cosa si inserisce nei primi dieci giorni della spedizione?",
        paragraphs: [
          "L'8 ottobre 2026 incontrai una famiglia di quattro a Tashkent. Il nostro piano ci ha portato ai sette laghi del Tagikistan e di nuovo in Uzbekistan per una passeggiata serale a Samarkand il giorno quattro. Abbiamo programmato la strada per Bukhara per il pomeriggio seguente e Khiva per il giorno dopo. Per una giornata intera per esplorare Samarkand, aggiungere una seconda notte lì.",
          "Due notti a Nukus rendono facile passare il giorno otto visitando le navi sul letto asciutto del Mare d'Aral a Muynak. Tornate allo stesso hotel e avrete la mattina successiva per il Savitsky Museum prima del lungo viaggio verso Navoi.",
        ],
      },
      {
        heading: "Quali date sono le date per prenotare i voli?",
        paragraphs: [
          "Giorno 12 in Kirghizistan vi porta da Karakol a Bishkek lungo Issyk-Kul. Durante il viaggio più lungo, i laghi Kolsai del Kazakistan e Charyn Canyon si trovano ancora avanti dopo Karakol. Abbiamo tenuto il giorno 24 libero in Almaty per consentire ritardi. Arrivo in orario e si ottiene un giorno per esplorare la città prima di volare a casa.",
        ],
      },
    ],
    tip: "Scegli due mattine quando sai esattamente dove vuoi svegliarti. Controllare dove dormire la notte prima e quanto tempo il prossimo drive richiede. Questo è un buon modo per individuare dove una notte in più sarebbe di aiuto.",
    relatedLabel: "12 giorni da Osh a Bishkek",
    mapLabel: "25 giorni da Tashkent a Almaty",
  },
};
