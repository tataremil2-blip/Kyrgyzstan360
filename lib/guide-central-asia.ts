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
    description: "Comparez les itinéraires d’Osh à Bichkek et de Tachkent à Almaty. Quel temps prévoir à Kel-Suu, dans les villes de la route de la soie et avant le vol retour ?",
    category: "Asie centrale",
    alt: "Voyageurs sur le pont d’un navire échoué dans le sable de la mer d’Aral",
    lead: "Où aimeriez-vous vous réveiller le septième jour ? Au Kirghizistan, vous laissez vos affaires dans la yourte pour remonter la vallée à pied jusqu’au lac Kel-Suu. Sur le circuit qui traverse quatre pays, vous prenez le petit déjeuner à Khiva. Il reste le temps d’une dernière balade dans la vieille ville avant de rejoindre les forteresses du Khorezm en plein désert.",
    tableTitle: "Les grandes étapes des deux circuits",
    rows: [
      ["12 jours au Kirghizistan", "Osh → Sary-Chelek → Son-Koul → Kel-Suu → Karakol → Bichkek"],
      ["25 jours dans quatre pays", "Tachkent → Monts Fan → Samarcande → Mouïnak → Osh → Karakol → Almaty"],
    ],
    sections: [
      {
        heading: "Combien de temps souhaitez-vous passer au bord des lacs ?",
        paragraphs: [
          "Si vous rêvez de vous réveiller au bord d’un lac de montagne, je vous conseille les 12 jours d’Osh à Bichkek. Le deuxième jour, à Sary-Chelek, un sentier en forêt surplombe les criques du lac. Quand Daniel et moi y avons campé, il a plu toute la nuit. Au réveil, depuis la tente, on voyait les montagnes se refléter dans l’eau.",
          "Pour Kel-Suu, nous avons passé deux nuits dans la vallée de Kok-Kiya. Nous avions ainsi toute la journée pour rejoindre le lac à pied ou à cheval. Sur le circuit de 25 jours, on fait l’aller-retour depuis Naryn dans la journée. Comptez alors environ 300 km de route et 10 km de marche au total.",
        ],
      },
      {
        heading: "Que voit-on pendant les dix premiers jours en Asie centrale ?",
        paragraphs: [
          "Le 8 octobre 2026, j’ai accueilli une famille de quatre personnes à Tachkent. Après les Sept Lacs du Tadjikistan, nous étions de retour en Ouzbékistan le quatrième jour, à temps pour une promenade le soir à Samarcande. Le départ pour Boukhara était prévu le lendemain après-midi, puis celui pour Khiva le surlendemain. Si vous souhaitez consacrer une journée entière à Samarcande, prévoyez une deuxième nuit sur place.",
          "Dormir deux nuits à Noukous permet de consacrer le huitième jour aux bateaux échoués à Mouïnak, sur le fond asséché de la mer d’Aral. Vous retrouvez le même hôtel le soir. Le lendemain matin, vous avez le temps de visiter le musée Savitsky avant la longue route vers Navoï.",
        ],
      },
      {
        heading: "Quelles dates vérifier avant de réserver les vols ?",
        paragraphs: [
          "Le douzième jour au Kirghizistan, on longe le lac Issyk-Koul de Karakol à Bichkek. Sur le circuit de 25 jours, après Karakol, il reste à découvrir les lacs Kolsai et le canyon de Charyn au Kazakhstan. Nous avons gardé le 24ᵉ jour libre à Almaty en cas de retard. Si tout se passe comme prévu, vous aurez la journée pour visiter la ville avant votre vol retour.",
        ],
      },
    ],
    tip: "Choisissez deux matins où vous savez exactement où vous aimeriez vous réveiller. Pour chacun, regardez où vous dormirez la veille et combien de temps durera le trajet suivant. Vous verrez vite où ajouter une nuit.",
    relatedLabel: "Carte du voyage de Daniel en 12 jours d’Osh à Bichkek",
    mapLabel: "Carte du voyage en famille de 25 jours de Tachkent à Almaty",
  },
  it: {
    title: "12 giorni in Kirghizistan o 25 giorni in Asia centrale?",
    description: "Confronta gli itinerari da Osh a Bishkek e da Tashkent ad Almaty. Quanto tempo resta per Kel-Suu, le città della Via della Seta e l’ultima tappa prima del volo?",
    category: "Asia centrale",
    alt: "Viaggiatori sul ponte di una nave arenata sulla sabbia del lago d’Aral",
    lead: "Dove vorresti svegliarti il settimo giorno? In Kirghizistan lasci i bagagli nella yurta e risali la valle a piedi verso il lago Kel-Suu. Nel viaggio che attraversa quattro Paesi fai colazione a Khiva e hai tempo per un’ultima passeggiata nel centro storico prima di partire per le fortezze del Khorezm, nel deserto.",
    tableTitle: "Le tappe dei due itinerari",
    rows: [
      ["12 giorni in Kirghizistan", "Osh → Sary-Chelek → Song-Kul → Kel-Suu → Karakol → Bishkek"],
      ["25 giorni in quattro Paesi", "Tashkent → Monti Fann → Samarcanda → Muynak → Osh → Karakol → Almaty"],
    ],
    sections: [
      {
        heading: "Quanto tempo vuoi dedicare ai laghi?",
        paragraphs: [
          "Se sogni di svegliarti in riva a un lago di montagna, ti consiglio i 12 giorni da Osh a Bishkek. Il secondo giorno, a Sary-Chelek, un sentiero nel bosco ti porta sopra le strette insenature del lago. Quando io e Daniel abbiamo piantato la tenda qui, ha piovuto tutta la notte. Al mattino, dalla tenda si vedevano le montagne riflesse nell’acqua.",
          "Per visitare Kel-Suu abbiamo dormito due notti nella valle di Kok-Kiya. Così avevamo un’intera giornata per raggiungere il lago a piedi o a cavallo. Nel tour di 25 giorni si parte da Naryn e si torna in città la sera stessa. In tutto sono circa 300 km in auto e 10 km a piedi in un giorno.",
        ],
      },
      {
        heading: "Cosa si visita nei primi dieci giorni in Asia centrale?",
        paragraphs: [
          "L’8 ottobre 2026 ho accolto a Tashkent una famiglia di quattro persone. Dopo i Sette Laghi in Tagikistan, il quarto giorno siamo rientrati in Uzbekistan per una passeggiata serale a Samarcanda. La partenza per Bukhara era prevista per il pomeriggio successivo e quella per Khiva per il giorno dopo. Se vuoi dedicare un’intera giornata a Samarcanda, fermati una seconda notte.",
          "Con due notti a Nukus puoi dedicare l’ottavo giorno alle navi arenate a Muynak, sul fondo prosciugato del lago d’Aral. La sera torni nello stesso albergo e la mattina dopo hai tempo per visitare il museo Savitsky prima del lungo viaggio verso Navoi.",
        ],
      },
      {
        heading: "Quali date controllare prima di prenotare i voli?",
        paragraphs: [
          "Il dodicesimo giorno in Kirghizistan si rientra da Karakol a Bishkek costeggiando il lago Issyk-Kul. Nel tour di 25 giorni, dopo Karakol, ti aspettano ancora i laghi Kolsai e il canyon di Charyn in Kazakistan. Ad Almaty abbiamo tenuto libero il 24º giorno per eventuali ritardi. Se arrivi in orario, puoi dedicare la giornata alla città prima del volo di ritorno.",
        ],
      },
    ],
    tip: "Scegli due mattine in cui sai già dove vorresti svegliarti. Per ciascuna controlla dove dormirai la sera prima e quanto durerà lo spostamento successivo. Capirai subito dove conviene fermarti una notte in più.",
    relatedLabel: "Mappa dei 12 giorni di Daniel da Osh a Bishkek",
    mapLabel: "Mappa del viaggio in famiglia di 25 giorni da Tashkent ad Almaty",
  },
};
