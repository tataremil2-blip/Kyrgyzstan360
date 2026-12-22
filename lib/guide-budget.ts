import type { TravelGuide } from "./travel-guides";

export const budgetGuide: TravelGuide = {
  published: "2026-12-20", updated: "2026-12-20",
  inquiry: {
    ru: { label: "Узнать стоимость тура на 8 дней", context: "Прошу рассчитать 8-дневную поездку на внедорожнике через Сон-Куль и Кёль-Суу с водителем для нашей группы." },
    en: { label: "Get a quote for the 8-day trip", context: "Please quote the 8-day 4×4 trip via Song-Kul and Kel-Suu with a driver for our group." }, fr: { label: "Obtenez une soumission pour le voyage de 8 jours", context: "Veuillez citer le voyage de 8 jours 4×4 via Son-Koul et Kel-Suu avec un chauffeur pour notre groupe." }, it: { label: "Richiedi un preventivo per il viaggio di 8 giorni", context: "Vi preghiamo di citare il viaggio di 8 giorni 4×4 via Song-Kul e Kel-Suu con un driver per il nostro gruppo." },
  },
  slug: "kyrgyzstan-road-trip-cost",
  image: "/field/mountain-bend.webp",
  imagePosition: "50% 58%",
  map: "/map?tour=highland-loop&tool=budget",
  related: "/tours/highland-loop",
  ru: {
    title: "Сколько стоит поездка по Кыргызстану на машине на 8 дней",
    description: "Сколько потратят четверо на маршруте из Бишкека через Сон-Куль и Кёль-Суу? Считаем расходы за восемь дней, семь ночёвок и залог за машину.",
    category: "Бюджет поездки",
    alt: "Внедорожники на повороте горной дороги среди снега",
    lead: "Если ехать вчетвером на одном арендованном внедорожнике, в нашем примере на человека выходит около 909 долларов за восемь дней. При получении машины группе ещё понадобятся 700 долларов на возвратный залог.",
    tableTitle: "Пример расчёта на четверых в KyrgyzMap",
    rows: [
      ["Маршрут из Бишкека и обратно", "1 726 км"],
      ["На всю группу с залогом", "4 334,54 USD"],
      ["Возвратный залог за машину", "700 USD"],
      ["Расходы после полного возврата залога", "3 634,54 USD"],
      ["На человека за поездку", "≈ 908,64 USD"],
      ["На человека в день", "≈ 113,58 USD"],
    ],
    sections: [
      {
        heading: "Как разделить расходы на машину",
        paragraphs: [
          "Если вы скидываетесь поровну, каждый добавляет к расходам 175 долларов на залог. Договоритесь, кто оставит залог в прокате и как раздаст деньги, когда их вернут. Тогда будет проще понять, сколько собрать перед выездом.",
          "После полного возврата залога из 4 334,54 доллара вычитаем 700. Остаётся 3 634,54 доллара. Делим эту сумму на четверых, а затем на восемь дней. Получаем в среднем 113,58 доллара в день с человека.",
        ],
      },
      {
        heading: "Почему на карте получается разная сумма",
        paragraphs: [
          "Попробуйте поставить на карте только основные точки. В нашем варианте с 12 остановками получилось 1 668 км и 3 621,26 доллара после возврата залога. В готовом маршруте мы отдельно отметили Нарын, Каджи-Сай и возвращение в Каракол после Алтын-Арашана. Так прибавилось около 58 км и 13,28 доллара на всю компанию.",
          "Проверьте, как вы доберётесь от машины до озера Кёль-Суу. По нашим ориентирам, четыре лошади по 50 долларов обойдутся в 200 долларов. Местный транспорт на группу стоит около 150. Уточните цены в лагере и проверьте, какой вариант уже включён в расчёт.",
        ],
      },
      {
        heading: "Где заложить ещё одну ночь",
        paragraphs: [
          "Первые четыре ночи мы проводим в Чон-Кемине, на Сон-Куле, в Таш-Рабате и в Кок-Кие. Дальше ночуем в Нарыне, Каджи-Сае и Караколе. Если хозяева берут плату с человека, умножьте среднюю цену за ночь на 7 ночей и на 4 гостей.",
          "Хотите провести у Кёль-Суу целый день? Продлите поездку до девяти дней и добавьте вторую ночь в Кок-Кие в разделе «Даты и ночёвки». К расходам на жильё прибавьте ещё сутки аренды машины и питание для четверых.",
        ],
      },
      {
        heading: "Как сравнить поездку с гидом",
        paragraphs: [
          "Оставьте те же даты и число туристов. Переключитесь на «Джип-тур с гидом». В этом режиме в смету входят работа водителя, его проживание, питание и пробег джипа. Сравните итог с расходами после возврата залога. Окончательную цену тура Эмиль подтвердит по запросу.",
        ],
      },
    ],
    tip: "Перед бронированием уточните у хозяев, включён ли ужин в цену юрты. Если он уже оплачен, учтите это в расходах на еду. Скачайте PDF со сметой и сверьте её с попутчиками.",
    relatedLabel: "Другой вариант с гидом на 10 дней",
    mapLabel: "Калькулятор для 10-дневного маршрута",
  },
  en: {
    title: "How much does an 8-day road trip in Kyrgyzstan cost?",
    description: "How four travellers split the cost of a rental 4×4, seven nights and a refundable deposit on a road trip from Bishkek to Song-Kul and Kel-Suu.",
    category: "Trip budget",
    alt: "Two 4×4s rounding a bend on a snowy mountainside",
    lead: "Four people sharing one rental 4×4 would spend about $909 each on this eight-day loop. In our example, the group also needs $700 for a refundable deposit when picking up the car.",
    tableTitle: "A KyrgyzMap estimate for four travellers",
    rows: [
      ["Round trip from Bishkek", "1,726 km"],
      ["Group total including deposit", "$4,334.54"],
      ["Refundable deposit for one vehicle", "$700"],
      ["Group expenses after a full refund", "$3,634.54"],
      ["Per person for the trip", "≈ $908.64"],
      ["Per person per day", "≈ $113.58"],
    ],
    sections: [
      {
        heading: "How to split the rental deposit",
        paragraphs: [
          "If you split everything equally, set aside an extra $175 each. Agree on who will pay the deposit at the rental desk and how they’ll return everyone’s share once the refund comes through.",
          "Subtract the full $700 deposit from $4,334.54 and you get $3,634.54 in trip expenses. Divide by four travellers and then by eight days for a daily average of $113.58 each.",
        ],
      },
      {
        heading: "Why the stops you pin matter",
        paragraphs: [
          "Our first map had just 12 stops. It came to 1,668 km and $3,621.26 after the refund. In the full itinerary we also marked Naryn, Kaji-Sai and the return to Karakol after Altyn Arashan. Those changes added about 58 km and $13.28 for the whole group.",
          "One choice at Kel-Suu can make a bigger difference. At around $50 per rider, four horses cost $200. A local transfer for the group costs roughly $150. Check the prices at camp and see which option you’ve already included in the calculator.",
        ],
      },
      {
        heading: "Where to add an extra night",
        paragraphs: [
          "We spend the first four nights in Chon-Kemin, at Song-Kul, at Tash Rabat and in Kok-Kiya. We then stay in Naryn, Kaji-Sai and Karakol. If your hosts charge per guest, multiply the average nightly rate by seven nights and four guests.",
          "Want a full day at Kel-Suu? Under “Dates & stays”, extend the trip to nine days and add a second night in Kok-Kiya. Alongside that extra night’s accommodation, allow for one more day of car hire and meals for four.",
        ],
      },
      {
        heading: "How to compare a guided trip",
        paragraphs: [
          "Keep the same dates and group size and switch to “Guided jeep tour”. The estimate now covers the driver’s time, meals and accommodation as well as vehicle mileage. Compare that figure with your self-drive total after the deposit refund. Emil will confirm the tour price on request.",
        ],
      },
    ],
    tip: "Ask your yurt host whether dinner is included. If it is, adjust your food budget so you only count it once. Download the PDF estimate and check it with your travel companions.",
    relatedLabel: "A 10-day alternative with a guide",
    mapLabel: "Estimate the 10-day alternative on the map",
  },
  fr: {
    title: "Combien coûte un voyage de 8 jours en voiture au Kirghizistan ?",
    description: "Comment quatre voyageurs ont divisé le coût d’une location 4×4, sept nuits et un dépôt remboursable lors d’un voyage en voiture de Bichkek à Son-Koul et Kel-Suu.",
    category: "Budget des voyages",
    alt: "Deux 4×4s arrondissant un virage sur une montagne enneigée",
    lead: "Quatre personnes partageant une location 4×4 dépenseraient environ 909 $ chacune sur cette boucle de huit jours. Dans notre exemple, le groupe a également besoin de 700 $ pour un dépôt remboursable lors de la prise de la voiture.",
    tableTitle: "A KyrgyzMap pour quatre voyageurs",
    rows: [
      ["A/R de Bichkek", "1,726 km"],
      ["Total du groupe, y compris le dépôt", "$4,334.54"],
      ["Dépôt remboursable pour un véhicule", "$700"],
      ["Frais de groupe après remboursement intégral", "$3,634.54"],
      ["Par personne pour le voyage", "≈ $908.64"],
      ["Par personne et par jour", "≈ $113.58"],
    ],
    sections: [
      {
        heading: "Comment diviser le dépôt de location",
        paragraphs: [
          "Si vous partagez tout également, réservez 175 $ de plus chacun. D’accord sur qui versera le dépôt au bureau de location et comment ils retourneront chacun, partagez une fois le remboursement arrive.",
          "Soustrayez le montant total de 700 $ de 4 334,54 $ et vous obtenez 3 634,54 $ en frais de voyage. Diviser par quatre voyageurs, puis par huit jours, pour une moyenne quotidienne de 113,58 $ chacun.",
        ],
      },
      {
        heading: "Pourquoi tu t'arrêtes ?",
        paragraphs: [
          "Notre première carte n’a eu que 12 arrêts. Il s’est établi à 1668 km et 3621.26 $ après le remboursement. Dans l’itinéraire complet, nous avons également marqué Naryn, Kaji-Sai et le retour à Karakol après Altyn Arashan. Ces changements ont ajouté environ 58 km et 13,28 $ pour l’ensemble du groupe.",
          "Un choix chez Kel-Suu peut faire une plus grande différence. À environ 50 $ par cavalier, quatre chevaux coûtent 200 $. Un transfert local pour le groupe coûte environ 150 $. Vérifiez les prix au camp et voyez quelle option vous avez déjà inclus dans la calculatrice.",
        ],
      },
      {
        heading: "Où ajouter une nuit supplémentaire",
        paragraphs: [
          "Nous passons les quatre premières nuits à Chon-Kemin, à Son-Koul, à Tash Rabat et à Kok-Kiya. Nous restons ensuite à Naryn, Kaji-Sai et Karakol. Si vos hôtes facturent par invité, multipliez le tarif moyen par nuit par sept nuits et quatre invités.",
          "Tu veux une journée complète à Kel-Suu ? Sous -Dates et séjours, prolonger le voyage à neuf jours et ajouter une deuxième nuit à Kok-Kiya. En plus de cette nuit supplémentaire, permettre un jour de plus de location de voiture et de repas pour quatre.",
        ],
      },
      {
        heading: "Comment comparer un voyage guidé",
        paragraphs: [
          "Gardez les mêmes dates et la même taille de groupe et passez à -Jeep guided tour. Le montant prévu couvre désormais le temps, les repas et le logement du conducteur ainsi que le kilométrage du véhicule. Comparez ce chiffre avec votre total auto-drive après le remboursement du dépôt. Emil confirmera le prix du tour sur demande.",
        ],
      },
    ],
    tip: "Demandez à votre hôte de yourte si le dîner est inclus. Si c’est le cas, ajustez votre budget alimentaire pour que vous ne le comptiez qu’une seule fois. Téléchargez l’estimation au format PDF et vérifiez-la auprès de vos compagnons de voyage.",
    relatedLabel: "Une alternative de 10 jours avec un guide",
    mapLabel: "Estimer l’alternative de 10 jours sur la carte",
  },
  it: {
    title: "Quanto costa un viaggio di 8 giorni in Kirghizistan?",
    description: "Come quattro viaggiatori hanno diviso il costo di un noleggio 4×4, sette notti e un deposito rimborsabile su un viaggio di strada da Bishkek a Song-Kul e Kel-Suu.",
    category: "Bilancio di viaggio",
    alt: "Due 4×4 arrotondano una curva su una montagna innevata",
    lead: "Quattro persone che condividono un noleggio 4×4 spenderebbero circa $909 ciascuno su questo anello di otto giorni. Nel nostro esempio, il gruppo ha anche bisogno di $700 per un deposito rimborsabile quando si raccoglie la macchina.",
    tableTitle: "A KyrgyzMap stima per quattro viaggiatori",
    rows: [
      ["Viaggio tondo da Bishkek", "1,726 km"],
      ["Gruppo totale compreso deposito", "$4,334.54"],
      ["Deposito rimborsabile per un veicolo", "$700"],
      ["Spese di gruppo dopo un rimborso completo", "$3,634.54"],
      ["Per persona per il viaggio", "≈ $908.64"],
      ["Per persona al giorno", "≈ $113.58"],
    ],
    sections: [
      {
        heading: "Come dividere il deposito di affitto",
        paragraphs: [
          "Se dividete tutto allo stesso modo, mettete da parte un extra di $175 ciascuno. Acconsenti a chi pagherà il deposito presso il banco di noleggio e come restituiranno la quota di tutti una volta che il rimborso verrà.",
          "Sottrarre il deposito completo $700 da $4,334.54 e si ottiene $3,634.54 in spese di viaggio. Dividere da quattro viaggiatori e poi per otto giorni per una media giornaliera di $113.58 ciascuno.",
        ],
      },
      {
        heading: "Perché le fermate si pernotano la materia",
        paragraphs: [
          "La nostra prima mappa aveva solo 12 fermate. Venne a 1.668 km e $3,621.26 dopo il rimborso. Nel percorso completo abbiamo segnato anche Naryn, Kaji-Sai e il ritorno a Karakol dopo Altyn Arashan. Tali modifiche hanno aggiunto circa 58 km e 13.28 dollari per l'intero gruppo.",
          "Una scelta a Kel-Suu può fare una differenza più grande. A circa $50 per il pilota, quattro cavalli costano $200. Un trasferimento locale per il gruppo costa circa 150 dollari. Controlla i prezzi al campo e vedi quale opzione hai già incluso nella calcolatrice.",
        ],
      },
      {
        heading: "Dove aggiungere una notte in più",
        paragraphs: [
          "Passiamo le prime quattro notti a Chon-Kemin, a Song-Kul, a Tash Rabat e a Kok-Kiya. Allora rimaniamo a Naryn, Kaji-Sai e Karakol. Se i vostri ospiti pagano per ospite, moltiplicare il tasso di notte medio per sette notti e quattro ospiti.",
          "Vuoi una giornata intera a Kel-Suu? Sotto “Dates & stays”, prolungare il viaggio a nove giorni e aggiungere una seconda notte a Kok-Kiya. Accanto a quella notte in più alloggio, permettono di un altro giorno di noleggio auto e pasti per quattro.",
        ],
      },
      {
        heading: "Come confrontare un viaggio guidato",
        paragraphs: [
          "Mantenere le stesse date e dimensione del gruppo e passare a “Guided jeep tour”. La stima ora copre il tempo del conducente, i pasti e la sistemazione, nonché il chilometraggio del veicolo. Confrontare quella cifra con il vostro auto-drive totale dopo il rimborso del deposito. Emil confermerà il prezzo del tour su richiesta.",
        ],
      },
    ],
    tip: "Chiedi al tuo ospite se la cena è inclusa. Se è così, regolare il budget alimentare in modo da contarlo solo una volta. Scarica la stima PDF e controllala con i tuoi compagni di viaggio.",
    relatedLabel: "Un'alternativa di 10 giorni con una guida",
    mapLabel: "Stimare l'alternativa di 10 giorni sulla mappa",
  },
};
